(()=>{var Gc=0,hl=1,Wc=2;var rr=1,Xc=2,bs=3,Jn=0,Ue=1,Se=2,Yi=0,Es=1,ul=2,dl=3,fl=4,Ca=5;var Zi=100,qc=101,Yc=102,Zc=103,Jc=104,$c=200,Ia=201,Kc=202,Qc=203,pl=204,ar=205,jc=206,th=207,eh=208,nh=209,ih=210,sh=211,rh=212,ah=213,oh=214,Kr=0,Qr=1,jr=2,xs=3,ta=4,ea=5,na=6,ia=7,ml=0,lh=1,ch=2,Mn=0,gl=1,xl=2,_l=3,vl=4,yl=5,Ml=6,Sl=7;var bl=300,ai=301,wi=302,Ji=303,or=304,xi=1e3,Vn=1001,sa=1002,ge=1003,Pa=1004;var El=1005;var we=1006,hh=1007;var oi=1008;var on=1009,Tl=1010,wl=1011,Ts=1012,La=1013,pn=1014,mn=1015,gn=1016,Da=1017,Na=1018,$i=1020,Al=35902,Rl=35899,Cl=1021,Il=1022,xn=1023,Wn=1026,$n=1027,Ua=1028,Fa=1029,Ai=1030,Oa=1031;var Ba=1033,lr=33776,cr=33777,hr=33778,ur=33779,za=35840,ka=35841,Ha=35842,Va=35843,Ga=36196,Wa=37492,Xa=37496,qa=37488,Ya=37489,dr=37490,Za=37491,Ja=37808,$a=37809,Ka=37810,Qa=37811,ja=37812,to=37813,eo=37814,no=37815,io=37816,so=37817,ro=37818,ao=37819,oo=37820,lo=37821,co=36492,ho=36494,uo=36495,fo=36283,po=36284,fr=36285,mo=36286;var Vs=2300,ra=2301,Jr=2302,il=2303,sl=2400,rl=2401,al=2402;var uh=3200;var go=0,dh=1,li="",Ie="srgb",Gs="srgb-linear",Ws="linear",re="srgb";var $r=7680;var fh=519,ph=512,mh=513,gh=514,pr=515,xh=516,_h=517,Pl=518,Ll=519,vh=35044,Ki=35048;var Dl="300 es",yn=2e3,_s=2001;function Cu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Iu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Iu.Float16Array=Float16Array);function Pu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yh(){let i=Xs("canvas");return i.style.display="block",i}var mc={},vs=null;function Nl(...i){let t="THREE."+i.shift();vs?vs("log",t,...i):console.log(t,...i)}function Mh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=Mh(i);let t="THREE."+i.shift();if(vs)vs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Dt(...i){i=Mh(i);let t="THREE."+i.shift();if(vs)vs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gn(...i){let t=i.join(" ");t in mc||(mc[t]=!0,Ut(...i))}function Sh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var bh={[Kr]:Kr,[jr]:na,[ta]:ta,[xs]:ea,[Qr]:Qr,[na]:jr,[ia]:ia,[ea]:xs},Xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Do=Math.PI/180,aa=180/Math.PI;function mr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Lu(i,t){return(i%t+t)%t}function No(i,t,e){return(1-e)*i+e*t}function xo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ul(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Du(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Nu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ul(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let c=n[s+0],h=n[s+1],p=n[s+2],x=n[s+3],m=r[a+0],_=r[a+1],M=r[a+2],C=r[a+3];if(x!==C||c!==m||h!==_||p!==M){let d=c*m+h*_+p*M+x*C;d<0&&(m=-m,_=-_,M=-M,C=-C,d=-d);let u=1-l;if(d<.9995){let g=Math.acos(d),v=Math.sin(g);u=Math.sin(u*g)/v,l=Math.sin(l*g)/v,c=c*u+m*l,h=h*u+_*l,p=p*u+M*l,x=x*u+C*l}else{c=c*u+m*l,h=h*u+_*l,p=p*u+M*l,x=x*u+C*l;let g=1/Math.sqrt(c*c+h*h+p*p+x*x);c*=g,h*=g,p*=g,x*=g}}t[e]=c,t[e+1]=h,t[e+2]=p,t[e+3]=x}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],c=n[s+1],h=n[s+2],p=n[s+3],x=r[a],m=r[a+1],_=r[a+2],M=r[a+3];return t[e]=l*M+p*x+c*_-h*m,t[e+1]=c*M+p*m+h*x-l*_,t[e+2]=h*M+p*_+l*m-c*x,t[e+3]=p*M-l*x-c*m-h*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,h=l(n/2),p=l(s/2),x=l(r/2),m=c(n/2),_=c(s/2),M=c(r/2);switch(a){case"XYZ":this._x=m*p*x+h*_*M,this._y=h*_*x-m*p*M,this._z=h*p*M+m*_*x,this._w=h*p*x-m*_*M;break;case"YXZ":this._x=m*p*x+h*_*M,this._y=h*_*x-m*p*M,this._z=h*p*M-m*_*x,this._w=h*p*x+m*_*M;break;case"ZXY":this._x=m*p*x-h*_*M,this._y=h*_*x+m*p*M,this._z=h*p*M+m*_*x,this._w=h*p*x-m*_*M;break;case"ZYX":this._x=m*p*x-h*_*M,this._y=h*_*x+m*p*M,this._z=h*p*M-m*_*x,this._w=h*p*x+m*_*M;break;case"YZX":this._x=m*p*x+h*_*M,this._y=h*_*x+m*p*M,this._z=h*p*M-m*_*x,this._w=h*p*x-m*_*M;break;case"XZY":this._x=m*p*x-h*_*M,this._y=h*_*x-m*p*M,this._z=h*p*M+m*_*x,this._w=h*p*x+m*_*M;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],c=e[9],h=e[2],p=e[6],x=e[10],m=n+l+x;if(m>0){let _=.5/Math.sqrt(m+1);this._w=.25/_,this._x=(p-c)*_,this._y=(r-h)*_,this._z=(a-s)*_}else if(n>l&&n>x){let _=2*Math.sqrt(1+n-l-x);this._w=(p-c)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+h)/_}else if(l>x){let _=2*Math.sqrt(1+l-n-x);this._w=(r-h)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(c+p)/_}else{let _=2*Math.sqrt(1+x-n-l);this._w=(a-s)/_,this._x=(r+h)/_,this._y=(c+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,c=e._y,h=e._z,p=e._w;return this._x=n*p+a*l+s*h-r*c,this._y=s*p+a*c+r*l-n*h,this._z=r*p+a*h+n*c-s*l,this._w=a*p-n*l-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let h=Math.acos(l),p=Math.sin(h);c=Math.sin(c*h)/p,e=Math.sin(e*h)/p,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,c=t.w,h=2*(a*s-l*n),p=2*(l*e-r*s),x=2*(r*n-a*e);return this.x=e+c*h+a*x-l*p,this.y=n+c*p+l*h-r*x,this.z=s+c*x+r*p-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uo.copy(this).projectOnVector(t),this.sub(Uo)}reflect(t){return this.sub(Uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uo=new Y,gc=new ye,Ot=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,h)}set(t,e,n,s,r,a,l,c,h){let p=this.elements;return p[0]=t,p[1]=s,p[2]=l,p[3]=e,p[4]=r,p[5]=c,p[6]=n,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],c=n[6],h=n[1],p=n[4],x=n[7],m=n[2],_=n[5],M=n[8],C=s[0],d=s[3],u=s[6],g=s[1],v=s[4],S=s[7],T=s[2],f=s[5],o=s[8];return r[0]=a*C+l*g+c*T,r[3]=a*d+l*v+c*f,r[6]=a*u+l*S+c*o,r[1]=h*C+p*g+x*T,r[4]=h*d+p*v+x*f,r[7]=h*u+p*S+x*o,r[2]=m*C+_*g+M*T,r[5]=m*d+_*v+M*f,r[8]=m*u+_*S+M*o,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],h=t[7],p=t[8];return e*a*p-e*l*h-n*r*p+n*l*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],h=t[7],p=t[8],x=p*a-l*h,m=l*c-p*r,_=h*r-a*c,M=e*x+n*m+s*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/M;return t[0]=x*C,t[1]=(s*h-p*n)*C,t[2]=(l*n-s*a)*C,t[3]=m*C,t[4]=(p*e-s*c)*C,t[5]=(s*r-l*e)*C,t[6]=_*C,t[7]=(n*c-h*e)*C,t[8]=(a*e-n*r)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*l)+a+t,-s*h,s*c,-s*(-h*a+c*l)+l+e,0,0,1),this}scale(t,e){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fo.makeScale(t,e)),this}rotate(t){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fo.makeRotation(-t)),this}translate(t,e){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fo=new Ot,xc=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_c=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uu(){let i={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===re&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===re&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Ws:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gs]:{primaries:t,whitePoint:n,transfer:Ws,toXYZ:xc,fromXYZ:_c,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:re,toXYZ:xc,fromXYZ:_c,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}var Yt=Uu();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ns===void 0&&(ns=Xs("canvas")),ns.width=t.width,ns.height=t.height;let s=ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fu=0,ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=mr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Oo(s[a].image)):r.push(Oo(s[a]))}else r=Oo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Ou=0,Bo=new Y,Ve=class i extends Xn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=we,a=oi,l=xn,c=on,h=i.DEFAULT_ANISOTROPY,p=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=mr(),this.name="",this.source=new ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bo).x}get height(){return this.source.getSize(Bo).y}get depth(){return this.source.getSize(Bo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xi:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xi:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=bl;Ve.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],p=c[4],x=c[8],m=c[1],_=c[5],M=c[9],C=c[2],d=c[6],u=c[10];if(Math.abs(p-m)<.01&&Math.abs(x-C)<.01&&Math.abs(M-d)<.01){if(Math.abs(p+m)<.1&&Math.abs(x+C)<.1&&Math.abs(M+d)<.1&&Math.abs(h+_+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(h+1)/2,S=(_+1)/2,T=(u+1)/2,f=(p+m)/4,o=(x+C)/4,y=(M+d)/4;return v>S&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=f/n,r=o/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=f/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=o/r,s=y/r),this.set(n,s,r,e),this}let g=Math.sqrt((d-M)*(d-M)+(x-C)*(x-C)+(m-p)*(m-p));return Math.abs(g)<.001&&(g=1),this.x=(d-M)/g,this.y=(x-C)/g,this.z=(m-p)/g,this.w=Math.acos((h+_+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},la=class extends Xn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:we,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ve({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:we,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ys(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends la{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ki=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ca=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ge,this.minFilter=ge,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,c,h,p,x,m,_,M,C,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,h,p,x,m,_,M,C,d)}set(t,e,n,s,r,a,l,c,h,p,x,m,_,M,C,d){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=a,u[9]=l,u[13]=c,u[2]=h,u[6]=p,u[10]=x,u[14]=m,u[3]=_,u[7]=M,u[11]=C,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),r=1/is.setFromMatrixColumn(t,1).length(),a=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),h=Math.sin(s),p=Math.cos(r),x=Math.sin(r);if(t.order==="XYZ"){let m=a*p,_=a*x,M=l*p,C=l*x;e[0]=c*p,e[4]=-c*x,e[8]=h,e[1]=_+M*h,e[5]=m-C*h,e[9]=-l*c,e[2]=C-m*h,e[6]=M+_*h,e[10]=a*c}else if(t.order==="YXZ"){let m=c*p,_=c*x,M=h*p,C=h*x;e[0]=m+C*l,e[4]=M*l-_,e[8]=a*h,e[1]=a*x,e[5]=a*p,e[9]=-l,e[2]=_*l-M,e[6]=C+m*l,e[10]=a*c}else if(t.order==="ZXY"){let m=c*p,_=c*x,M=h*p,C=h*x;e[0]=m-C*l,e[4]=-a*x,e[8]=M+_*l,e[1]=_+M*l,e[5]=a*p,e[9]=C-m*l,e[2]=-a*h,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let m=a*p,_=a*x,M=l*p,C=l*x;e[0]=c*p,e[4]=M*h-_,e[8]=m*h+C,e[1]=c*x,e[5]=C*h+m,e[9]=_*h-M,e[2]=-h,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let m=a*c,_=a*h,M=l*c,C=l*h;e[0]=c*p,e[4]=C-m*x,e[8]=M*x+_,e[1]=x,e[5]=a*p,e[9]=-l*p,e[2]=-h*p,e[6]=_*x+M,e[10]=m-C*x}else if(t.order==="XZY"){let m=a*c,_=a*h,M=l*c,C=l*h;e[0]=c*p,e[4]=-x,e[8]=h*p,e[1]=m*x+C,e[5]=a*p,e[9]=_*x-M,e[2]=M*x-_,e[6]=l*p,e[10]=C*x+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bu,t,zu)}lookAt(t,e,n){let s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),fi.crossVectors(n,hn),fi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),fi.crossVectors(n,hn)),fi.normalize(),br.crossVectors(hn,fi),s[0]=fi.x,s[4]=br.x,s[8]=hn.x,s[1]=fi.y,s[5]=br.y,s[9]=hn.y,s[2]=fi.z,s[6]=br.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],c=n[8],h=n[12],p=n[1],x=n[5],m=n[9],_=n[13],M=n[2],C=n[6],d=n[10],u=n[14],g=n[3],v=n[7],S=n[11],T=n[15],f=s[0],o=s[4],y=s[8],w=s[12],b=s[1],L=s[5],D=s[9],P=s[13],I=s[2],U=s[6],F=s[10],k=s[14],B=s[3],V=s[7],J=s[11],it=s[15];return r[0]=a*f+l*b+c*I+h*B,r[4]=a*o+l*L+c*U+h*V,r[8]=a*y+l*D+c*F+h*J,r[12]=a*w+l*P+c*k+h*it,r[1]=p*f+x*b+m*I+_*B,r[5]=p*o+x*L+m*U+_*V,r[9]=p*y+x*D+m*F+_*J,r[13]=p*w+x*P+m*k+_*it,r[2]=M*f+C*b+d*I+u*B,r[6]=M*o+C*L+d*U+u*V,r[10]=M*y+C*D+d*F+u*J,r[14]=M*w+C*P+d*k+u*it,r[3]=g*f+v*b+S*I+T*B,r[7]=g*o+v*L+S*U+T*V,r[11]=g*y+v*D+S*F+T*J,r[15]=g*w+v*P+S*k+T*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],c=t[9],h=t[13],p=t[2],x=t[6],m=t[10],_=t[14],M=t[3],C=t[7],d=t[11],u=t[15],g=c*_-h*m,v=l*_-h*x,S=l*m-c*x,T=a*_-h*p,f=a*m-c*p,o=a*x-l*p;return e*(C*g-d*v+u*S)-n*(M*g-d*T+u*f)+s*(M*v-C*T+u*o)-r*(M*S-C*f+d*o)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],p=t[10];return e*(a*p-l*h)-n*(r*p-l*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],h=t[7],p=t[8],x=t[9],m=t[10],_=t[11],M=t[12],C=t[13],d=t[14],u=t[15],g=e*l-n*a,v=e*c-s*a,S=e*h-r*a,T=n*c-s*l,f=n*h-r*l,o=s*h-r*c,y=p*C-x*M,w=p*d-m*M,b=p*u-_*M,L=x*d-m*C,D=x*u-_*C,P=m*u-_*d,I=g*P-v*D+S*L+T*b-f*w+o*y;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return t[0]=(l*P-c*D+h*L)*U,t[1]=(s*D-n*P-r*L)*U,t[2]=(C*o-d*f+u*T)*U,t[3]=(m*f-x*o-_*T)*U,t[4]=(c*b-a*P-h*w)*U,t[5]=(e*P-s*b+r*w)*U,t[6]=(d*S-M*o-u*v)*U,t[7]=(p*o-m*S+_*v)*U,t[8]=(a*D-l*b+h*y)*U,t[9]=(n*b-e*D-r*y)*U,t[10]=(M*f-C*S+u*g)*U,t[11]=(x*S-p*f-_*g)*U,t[12]=(l*w-a*L-c*y)*U,t[13]=(e*L-n*w+s*y)*U,t[14]=(C*v-M*T-d*g)*U,t[15]=(p*T-x*v+m*g)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,c=t.z,h=r*a,p=r*l;return this.set(h*a+n,h*l-s*c,h*c+s*l,0,h*l+s*c,p*l+n,p*c-s*a,0,h*c-s*l,p*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,h=r+r,p=a+a,x=l+l,m=r*h,_=r*p,M=r*x,C=a*p,d=a*x,u=l*x,g=c*h,v=c*p,S=c*x,T=n.x,f=n.y,o=n.z;return s[0]=(1-(C+u))*T,s[1]=(_+S)*T,s[2]=(M-v)*T,s[3]=0,s[4]=(_-S)*f,s[5]=(1-(m+u))*f,s[6]=(d+g)*f,s[7]=0,s[8]=(M+v)*o,s[9]=(d-g)*o,s[10]=(1-(m+C))*o,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=is.set(s[0],s[1],s[2]).length(),l=is.set(s[4],s[5],s[6]).length(),c=is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),An.copy(this);let h=1/a,p=1/l,x=1/c;return An.elements[0]*=h,An.elements[1]*=h,An.elements[2]*=h,An.elements[4]*=p,An.elements[5]*=p,An.elements[6]*=p,An.elements[8]*=x,An.elements[9]*=x,An.elements[10]*=x,e.setFromRotationMatrix(An),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,a,l=yn,c=!1){let h=this.elements,p=2*r/(e-t),x=2*r/(n-s),m=(e+t)/(e-t),_=(n+s)/(n-s),M,C;if(c)M=r/(a-r),C=a*r/(a-r);else if(l===yn)M=-(a+r)/(a-r),C=-2*a*r/(a-r);else if(l===_s)M=-a/(a-r),C=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=x,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=M,h[14]=C,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=yn,c=!1){let h=this.elements,p=2/(e-t),x=2/(n-s),m=-(e+t)/(e-t),_=-(n+s)/(n-s),M,C;if(c)M=1/(a-r),C=a/(a-r);else if(l===yn)M=-2/(a-r),C=-(a+r)/(a-r);else if(l===_s)M=-1/(a-r),C=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=x,h[9]=0,h[13]=_,h[2]=0,h[6]=0,h[10]=M,h[14]=C,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},is=new Y,An=new Wt,Bu=new Y(0,0,0),zu=new Y(1,1,1),fi=new Y,br=new Y,hn=new Y,vc=new Wt,yc=new ye,an=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],c=s[1],h=s[5],p=s[9],x=s[2],m=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,_),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-x,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-x,_),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(m,_),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-x,r)):(this._x=0,this._y=Math.atan2(l,_));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-p,_),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yc.setFromEuler(this),this.setFromQuaternion(yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ku=0,Mc=new Y,ss=new ye,ti=new Wt,Er=new Y,Fs=new Y,Hu=new Y,Vu=new ye,Sc=new Y(1,0,0),bc=new Y(0,1,0),Ec=new Y(0,0,1),Tc={type:"added"},Gu={type:"removed"},rs={type:"childadded",child:null},zo={type:"childremoved",child:null},ko=!0,Ho=!0,Ne=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Y,e=new an,n=new ye,s=new Y(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Ot}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=ko,this.matrixWorldAutoUpdate=Ho,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(Sc,t)}rotateY(t){return this.rotateOnAxis(bc,t)}rotateZ(t){return this.rotateOnAxis(Ec,t)}translateOnAxis(t,e){return Mc.copy(t).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sc,t)}translateY(t){return this.translateOnAxis(bc,t)}translateZ(t){return this.translateOnAxis(Ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Er.copy(t):Er.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Fs,Er,this.up):ti.lookAt(Er,Fs,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(ti),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tc),rs.child=t,this.dispatchEvent(rs),rs.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gu),zo.child=t,this.dispatchEvent(zo),zo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tc),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,Hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,p=c.length;h<p;h++){let x=c[h];r(t.shapes,x)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),h=a(t.textures),p=a(t.images),x=a(t.shapes),m=a(t.skeletons),_=a(t.animations),M=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),x.length>0&&(n.shapes=x),m.length>0&&(n.skeletons=m),_.length>0&&(n.animations=_),M.length>0&&(n.nodes=M)}return n.object=s,n;function a(l){let c=[];for(let h in l){let p=l[h];delete p.metadata,c.push(p)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ko}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ko=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ho}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ho=t}};Ne.DEFAULT_UP=new Y(0,1,0);var nn=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wu={type:"move"},Ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let C of t.hand.values()){let d=e.getJointPose(C,n),u=this._getHandJoint(h,C);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let p=h.joints["index-finger-tip"],x=h.joints["thumb-tip"],m=p.position.distanceTo(x.position),_=.02,M=.005;h.inputState.pinching&&m>_+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&m<=_-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Wu)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Ui={h:0,s:0,l:0};function Vo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=Lu(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Vo(a,r,t+1/3),this.g=Vo(a,r,t),this.b=Vo(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Yt.workingToColorSpace(Ke.copy(this),t),Math.round(Zt(Ke.r*255,0,255))*65536+Math.round(Zt(Ke.g*255,0,255))*256+Math.round(Zt(Ke.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,h,p=(l+a)/2;if(l===a)c=0,h=0;else{let x=a-l;switch(h=p<=.5?x/(a+l):x/(2-a-l),a){case n:c=(s-r)/x+(s<r?6:0);break;case s:c=(r-n)/x+2;break;case r:c=(n-s)/x+4;break}c/=6}return t.h=c,t.s=h,t.l=p,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=Ie){Yt.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Ui),Rn.s===0&&(Rn.h=Ui.h),Ui.s===0&&(Ui.h=Rn.h);let n=No(Rn.h,Ui.h,e),s=No(Rn.s,Ui.s,e),r=No(Rn.l,Ui.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new Ht;Ht.NAMES=Eh;var Hi=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Cn=new Y,ei=new Y,Go=new Y,ni=new Y,as=new Y,os=new Y,wc=new Y,Wo=new Y,Xo=new Y,qo=new Y,Yo=new xe,Zo=new xe,Jo=new xe,Ys=class i{constructor(t=new Y,e=new Y,n=new Y){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cn.subVectors(s,e),ei.subVectors(n,e),Go.subVectors(t,e);let a=Cn.dot(Cn),l=Cn.dot(ei),c=Cn.dot(Go),h=ei.dot(ei),p=ei.dot(Go),x=a*h-l*l;if(x===0)return r.set(0,0,0),null;let m=1/x,_=(h*c-l*p)*m,M=(a*p-l*c)*m;return r.set(1-_-M,M,_)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,a,l,c){return this.getBarycoord(t,e,n,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(a,ni.y),c.addScaledVector(l,ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Yo.setScalar(0),Zo.setScalar(0),Jo.setScalar(0),Yo.fromBufferAttribute(t,e),Zo.fromBufferAttribute(t,n),Jo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Yo,r.x),a.addScaledVector(Zo,r.y),a.addScaledVector(Jo,r.z),a}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),ei.subVectors(t,e),Cn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Cn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;as.subVectors(s,n),os.subVectors(r,n),Wo.subVectors(t,n);let c=as.dot(Wo),h=os.dot(Wo);if(c<=0&&h<=0)return e.copy(n);Xo.subVectors(t,s);let p=as.dot(Xo),x=os.dot(Xo);if(p>=0&&x<=p)return e.copy(s);let m=c*x-p*h;if(m<=0&&c>=0&&p<=0&&c-p>0)return a=c/(c-p),e.copy(n).addScaledVector(as,a);qo.subVectors(t,r);let _=as.dot(qo),M=os.dot(qo);if(M>=0&&_<=M)return e.copy(r);let C=_*h-c*M;if(C<=0&&h>=0&&M<=0)return l=h/(h-M),e.copy(n).addScaledVector(os,l);let d=p*M-_*x;if(d<=0&&x-p>=0&&_-M>=0)return wc.subVectors(r,s),l=(x-p)/(x-p+(_-M)),e.copy(s).addScaledVector(wc,l);let u=1/(d+C+m);return a=C*u,l=m*u,e.copy(n).addScaledVector(as,a).addScaledVector(os,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qn=class{constructor(t=new Y(1/0,1/0,1/0),e=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Os),wr.subVectors(this.max,Os),ls.subVectors(t.a,Os),cs.subVectors(t.b,Os),hs.subVectors(t.c,Os),!$o(Xu,ls,cs,hs,wr)))return!1;pi.subVectors(cs,ls),mi.subVectors(hs,cs),Fi.subVectors(ls,hs);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Fi.z,Fi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Fi.z,0,-Fi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Fi.y,Fi.x,0];return $o(e,ls,cs,hs,wr)?(Ar.crossVectors(pi,mi),e=[Ar.x,Ar.y,Ar.z],$o(e,ls,cs,hs,wr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],In=new Y,Tr=new qn,ls=new Y,cs=new Y,hs=new Y,pi=new Y,mi=new Y,Fi=new Y,Os=new Y,wr=new Y,Ar=new Y,Oi=new Y,Xu=[1,0,0,0,1,0,0,0,1];function $o(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);let l=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=t.dot(Oi),h=e.dot(Oi),p=n.dot(Oi);if(Math.max(-Math.max(c,h,p),Math.min(c,h,p))>l)return!1}return!0}var Le=new Y,Rr=new kt,qu=0,ee=class extends Xn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vh,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?Ul(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Rr.fromBufferAttribute(this,e),Rr.applyMatrix3(t),this.setXY(e,Rr.x,Rr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Du(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nu(t,this.array)}};var Zs=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Js=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},Yu=new qn,Bs=new Y,Ko=new Y,_i=class{constructor(t=new Y,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);let e=Bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(Ko)),this.expandByPoint(Bs.copy(t.center).sub(Ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zu=0,vn=new Wt,Qo=new Ne,us=new Y,un=new qn,zs=new qn,kn=new Y,Cr=new Y,Ir=new Y,Me=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cu(t)?Js:Zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Qo.lookAt(t),Qo.updateMatrix(),this.applyMatrix4(Qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Cr.addVectors(this.boundingBox.min,un.min),Ir.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Cr),this.boundingBox.expandByPoint(Ir)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];zs.setFromBufferAttribute(l),this.morphTargetsRelative?(Cr.addVectors(un.min,zs.min),Ir.addVectors(un.max,zs.max),un.expandByPoint(Cr),un.expandByPoint(Ir)):(un.expandByPoint(zs.min),un.expandByPoint(zs.max))}un.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(kn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let h=0,p=l.count;h<p;h++)kn.fromBufferAttribute(l,h),c&&(us.fromBufferAttribute(t,h),kn.add(us)),s=Math.max(s,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],h=new Uint8Array(n.count);for(let w=0;w<n.count;w++)l[w]=new Y,c[w]=new Y;let p=new Y,x=new Y,m=new Y,_=new kt,M=new kt,C=new kt,d=new Y,u=new Y;function g(w,b,L){h[w]=h[b]=h[L]=1,p.fromBufferAttribute(n,w),x.fromBufferAttribute(n,b),m.fromBufferAttribute(n,L),_.fromBufferAttribute(r,w),M.fromBufferAttribute(r,b),C.fromBufferAttribute(r,L),x.sub(p),m.sub(p),M.sub(_),C.sub(_);let D=1/(M.x*C.y-C.x*M.y);isFinite(D)&&(d.copy(x).multiplyScalar(C.y).addScaledVector(m,-M.y).multiplyScalar(D),u.copy(m).multiplyScalar(M.x).addScaledVector(x,-C.x).multiplyScalar(D),l[w].add(d),l[b].add(d),l[L].add(d),c[w].add(u),c[b].add(u),c[L].add(u))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let w=0,b=v.length;w<b;++w){let L=v[w],D=L.start,P=L.count;for(let I=D,U=Math.min(t.count,D+P);I<U;I+=3)g(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let S=new Y,T=new Y,f=new Y,o=new Y;function y(w){f.fromBufferAttribute(s,w),o.copy(f);let b=l[w];S.copy(b),S.sub(f.multiplyScalar(f.dot(b))).normalize(),S.lengthSq()===0&&(Math.abs(o.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(o,S).normalize()),T.crossVectors(o,b);let D=T.dot(c[w])<0?-1:1;a.setXYZW(w,S.x,S.y,S.z,D)}for(let w=0,b=n.count;w<b;++w)h[w]&&y(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,_=n.count;m<_;m++)n.setXYZ(m,0,0,0);let s=new Y,r=new Y,a=new Y,l=new Y,c=new Y,h=new Y,p=new Y,x=new Y;if(t)for(let m=0,_=t.count;m<_;m+=3){let M=t.getX(m+0),C=t.getX(m+1),d=t.getX(m+2);s.fromBufferAttribute(e,M),r.fromBufferAttribute(e,C),a.fromBufferAttribute(e,d),p.subVectors(a,r),x.subVectors(s,r),p.cross(x),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,d),l.add(p),c.add(p),h.add(p),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(C,c.x,c.y,c.z),n.setXYZ(d,h.x,h.y,h.z)}else for(let m=0,_=e.count;m<_;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),p.subVectors(a,r),x.subVectors(s,r),p.cross(x),n.setXYZ(m+0,p.x,p.y,p.z),n.setXYZ(m+1,p.x,p.y,p.z),n.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)kn.fromBufferAttribute(t,e),kn.normalize(),t.setXYZ(e,kn.x,kn.y,kn.z)}toNonIndexed(){function t(l,c){let h=l.array,p=l.itemSize,x=l.normalized,m=new h.constructor(c.length*p),_=0,M=0;for(let C=0,d=c.length;C<d;C++){l.isInterleavedBufferAttribute?_=c[C]*l.data.stride+l.offset:_=c[C]*p;for(let u=0;u<p;u++)m[M++]=h[_++]}return new ee(m,p,x)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],h=t(c,n);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let c=[],h=r[l];for(let p=0,x=h.length;p<x;p++){let m=h[p],_=t(m,n);c.push(_)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],p=[];for(let x=0,m=h.length;x<m;x++){let _=h[x];p.push(_.toJSON(t.data))}p.length>0&&(s[c]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let p=s[h];this.setAttribute(h,p.clone(e))}let r=t.morphAttributes;for(let h in r){let p=[],x=r[h];for(let m=0,_=x.length;m<_;m++)p.push(x[m].clone(e));this.morphAttributes[h]=p}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,p=a.length;h<p;h++){let x=a[h];this.addGroup(x.start,x.count,x.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jo=new Y,Ju=new Y,$u=new Ot,Pn=class{constructor(t=new Y(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jo.subVectors(n,e).cross(Ju.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(jo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$u.getNormalMatrix(t),s=this.coplanarPoint(jo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ku=0,vi=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=mr(),this.name="",this.type="Material",this.blending=Es,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ar,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var si=new Y,tl=new Y,Pr=new Y,Lr=new Y,ha=class{constructor(t=new Y,e=new Y(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){tl.copy(t).add(e).multiplyScalar(.5),Pr.copy(e).sub(t).normalize(),Lr.copy(this.origin).sub(tl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Pr),l=Lr.dot(this.direction),c=-Lr.dot(Pr),h=Lr.lengthSq(),p=Math.abs(1-a*a),x,m,_,M;if(p>0)if(x=a*c-l,m=a*l-c,M=r*p,x>=0)if(m>=-M)if(m<=M){let C=1/p;x*=C,m*=C,_=x*(x+a*m+2*l)+m*(a*x+m+2*c)+h}else m=r,x=Math.max(0,-(a*m+l)),_=-x*x+m*(m+2*c)+h;else m=-r,x=Math.max(0,-(a*m+l)),_=-x*x+m*(m+2*c)+h;else m<=-M?(x=Math.max(0,-(-a*r+l)),m=x>0?-r:Math.min(Math.max(-r,-c),r),_=-x*x+m*(m+2*c)+h):m<=M?(x=0,m=Math.min(Math.max(-r,-c),r),_=m*(m+2*c)+h):(x=Math.max(0,-(a*r+l)),m=x>0?r:Math.min(Math.max(-r,-c),r),_=-x*x+m*(m+2*c)+h);else m=a>0?-r:r,x=Math.max(0,-(a*m+l)),_=-x*x+m*(m+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(tl).addScaledVector(Pr,m),_}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,c,h=1/this.direction.x,p=1/this.direction.y,x=1/this.direction.z,m=this.origin;return h>=0?(n=(t.min.x-m.x)*h,s=(t.max.x-m.x)*h):(n=(t.max.x-m.x)*h,s=(t.min.x-m.x)*h),p>=0?(r=(t.min.y-m.y)*p,a=(t.max.y-m.y)*p):(r=(t.max.y-m.y)*p,a=(t.min.y-m.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),x>=0?(l=(t.min.z-m.z)*x,c=(t.max.z-m.z)*x):(l=(t.max.z-m.z)*x,c=(t.min.z-m.z)*x),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,c=l.x,h=l.y,p=l.z,x=t.x-a.x,m=t.y-a.y,_=t.z-a.z,M=e.x-a.x,C=e.y-a.y,d=e.z-a.z,u=n.x-a.x,g=n.y-a.y,v=n.z-a.z,S=Math.abs(c),T=Math.abs(h),f=Math.abs(p),o,y,w,b,L,D,P,I,U,F,k,B;if(S>=T&&S>=f?(w=c,D=x,U=M,B=u,c>=0?(o=h,y=p,b=m,L=_,P=C,I=d,F=g,k=v):(o=p,y=h,b=_,L=m,P=d,I=C,F=v,k=g)):T>=f?(w=h,D=m,U=C,B=g,h>=0?(o=p,y=c,b=_,L=x,P=d,I=M,F=v,k=u):(o=c,y=p,b=x,L=_,P=M,I=d,F=u,k=v)):(w=p,D=_,U=d,B=v,p>=0?(o=c,y=h,b=x,L=m,P=M,I=C,F=u,k=g):(o=h,y=c,b=m,L=x,P=C,I=M,F=g,k=u)),w===0)return null;let V=o/w,J=y/w,it=1/w,ut=b-V*D,bt=L-J*D,Q=P-V*U,lt=I-J*U,St=F-V*B,Ct=k-J*B,vt=St*lt-Ct*Q,Pt=ut*Ct-bt*St,be=Q*bt-lt*ut;if(s){if(vt<0||Pt<0||be<0)return null}else if((vt<0||Pt<0||be<0)&&(vt>0||Pt>0||be>0))return null;let It=vt+Pt+be;if(It===0)return null;let Kt=it*(vt*D+Pt*U+be*B);return(It>0?Kt<0:Kt>0)?null:this.at(Kt/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dn=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ac=new Wt,Bi=new ha,Dr=new _i,Rc=new Y,Nr=new Y,Ur=new Y,Fr=new Y,Cc=new Y,Ic=new Y,Pc=new Y,Or=new kt,Br=new kt,zr=new kt,el=new xe,kr=new xe,Lc=new Y,Hr=new Y,oe=class extends Ne{constructor(t=new Me,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){kr.setScalar(0);for(let h=0,p=a.length;h<p;h++){let x=c[h];x!==0&&(el.fromBufferAttribute(a[h],e),l?kr.addScaledVector(el,x):kr.addScaledVector(el.sub(n),x))}n.add(kr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(Dr.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Dr,Rc)===null||Bi.origin.distanceToSquared(Rc)>(t.far-t.near)**2))&&(Ac.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,h=r.attributes.uv,p=r.attributes.uv1,x=r.attributes.normal,m=r.groups,_=r.drawRange;if(l!==null)if(Array.isArray(a))for(let M=0,C=m.length;M<C;M++){let d=m[M],u=a[d.materialIndex],g=Math.max(d.start,_.start),v=Math.min(l.count,Math.min(d.start+d.count,_.start+_.count));for(let S=g,T=v;S<T;S+=3){let f=l.getX(S),o=l.getX(S+1),y=l.getX(S+2);s=Vr(this,u,t,n,h,p,x,f,o,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let M=Math.max(0,_.start),C=Math.min(l.count,_.start+_.count);for(let d=M,u=C;d<u;d+=3){let g=l.getX(d),v=l.getX(d+1),S=l.getX(d+2);s=Vr(this,a,t,n,h,p,x,g,v,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let M=0,C=m.length;M<C;M++){let d=m[M],u=a[d.materialIndex],g=Math.max(d.start,_.start),v=Math.min(c.count,Math.min(d.start+d.count,_.start+_.count));for(let S=g,T=v;S<T;S+=3){let f=S,o=S+1,y=S+2;s=Vr(this,u,t,n,h,p,x,f,o,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let M=Math.max(0,_.start),C=Math.min(c.count,_.start+_.count);for(let d=M,u=C;d<u;d+=3){let g=d,v=d+1,S=d+2;s=Vr(this,a,t,n,h,p,x,g,v,S),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Qu(i,t,e,n,s,r,a,l){let c;if(t.side===Ue?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,t.side===Jn,l),c===null)return null;Hr.copy(l),Hr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Hr);return h<e.near||h>e.far?null:{distance:h,point:Hr.clone(),object:i}}function Vr(i,t,e,n,s,r,a,l,c,h){i.getVertexAttribute("position",l,Nr),i.getVertexAttribute("position",c,Ur),i.getVertexAttribute("position",h,Fr);let p=Qu(i,t,e,n,Nr,Ur,Fr,Lc);if(p){let x=new Y;Ys.getBarycoord(Lc,Nr,Ur,Fr,x),s&&(i.getVertexAttribute("uv",l,Or),i.getVertexAttribute("uv",c,Br),i.getVertexAttribute("uv",h,zr),p.uv=new kt().addScaledVector(Or,x.x).addScaledVector(Br,x.y).addScaledVector(zr,x.z)),r&&(i.getVertexAttribute("uv1",l,Or),i.getVertexAttribute("uv1",c,Br),i.getVertexAttribute("uv1",h,zr),p.uv1=new kt().addScaledVector(Or,x.x).addScaledVector(Br,x.y).addScaledVector(zr,x.z)),a&&(i.getVertexAttribute("normal",l,Cc),i.getVertexAttribute("normal",c,Ic),i.getVertexAttribute("normal",h,Pc),p.normal=new Y().addScaledVector(Cc,x.x).addScaledVector(Ic,x.y).addScaledVector(Pc,x.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let m={a:l,b:c,c:h,normal:new Y,materialIndex:0};Ys.getNormal(Nr,Ur,Fr,m.normal),p.face=m,p.barycoord=x}return p}var Vi=class extends Ve{constructor(t=null,e=1,n=1,s,r,a,l,c,h=ge,p=ge,x,m){super(null,a,l,c,h,p,s,r,x,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class extends ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ds=new Wt,Dc=new Wt,Gr=[],Nc=new qn,ju=new Wt,ks=new oe,Hs=new _i,Gi=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ju)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Nc.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(Nc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ds),Hs.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ds),Dc.multiplyMatrices(n,ds),ks.matrixWorld=Dc,ks.raycast(t,Gr);for(let a=0,l=Gr.length;a<l;a++){let c=Gr[a];c.instanceId=r,c.object=this,e.push(c)}Gr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(s*this.count),s,this.count,Ua,mn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zi=new _i,td=new kt(.5,.5),Wr=new Y,yi=class{constructor(t=new Pn,e=new Pn,n=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yn,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],h=r[3],p=r[4],x=r[5],m=r[6],_=r[7],M=r[8],C=r[9],d=r[10],u=r[11],g=r[12],v=r[13],S=r[14],T=r[15];if(s[0].setComponents(h-a,_-p,u-M,T-g).normalize(),s[1].setComponents(h+a,_+p,u+M,T+g).normalize(),s[2].setComponents(h+l,_+x,u+C,T+v).normalize(),s[3].setComponents(h-l,_-x,u-C,T-v).normalize(),n)s[4].setComponents(c,m,d,S).normalize(),s[5].setComponents(h-c,_-m,u-d,T-S).normalize();else if(s[4].setComponents(h-c,_-m,u-d,T-S).normalize(),e===yn)s[5].setComponents(h+c,_+m,u+d,T+S).normalize();else if(e===_s)s[5].setComponents(c,m,d,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);let e=td.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wr.x=s.normal.x>0?t.max.x:t.min.x,Wr.y=s.normal.y>0?t.max.y:t.min.y,Wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uc=new Wt,ua=class i{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Uc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new yi),n[s].setFromProjectionMatrix(Uc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var $s=class extends Ve{constructor(t=[],e=ai,n,s,r,a,l,c,h,p){super(t,e,n,s,r,a,l,c,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wi=class extends Ve{constructor(t,e,n,s,r,a,l,c,h){super(t,e,n,s,r,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ln=class extends Ve{constructor(t,e,n=pn,s,r,a,l=ge,c=ge,h,p=Wn,x=1){if(p!==Wn&&p!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:x};super(m,s,r,a,l,c,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ks=class extends Ln{constructor(t,e=pn,n=ai,s,r,a=ge,l=ge,c,h=Wn){let p={width:t,height:t,depth:1},x=[p,p,p,p,p,p];super(t,t,e,n,s,r,a,l,c,h),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qs=class extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mi=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],p=[],x=[],m=0,_=0;M("z","y","x",-1,-1,n,e,t,a,r,0),M("z","y","x",1,-1,n,e,-t,a,r,1),M("x","z","y",1,1,t,n,e,s,a,2),M("x","z","y",1,-1,t,n,-e,s,a,3),M("x","y","z",1,-1,t,e,n,s,r,4),M("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(h,3)),this.setAttribute("normal",new ae(p,3)),this.setAttribute("uv",new ae(x,2));function M(C,d,u,g,v,S,T,f,o,y,w){let b=S/o,L=T/y,D=S/2,P=T/2,I=f/2,U=o+1,F=y+1,k=0,B=0,V=new Y;for(let J=0;J<F;J++){let it=J*L-P;for(let ut=0;ut<U;ut++){let bt=ut*b-D;V[C]=bt*g,V[d]=it*v,V[u]=I,h.push(V.x,V.y,V.z),V[C]=0,V[d]=0,V[u]=f>0?1:-1,p.push(V.x,V.y,V.z),x.push(ut/o),x.push(1-J/y),k+=1}}for(let J=0;J<y;J++)for(let it=0;it<o;it++){let ut=m+it+U*J,bt=m+it+U*(J+1),Q=m+(it+1)+U*(J+1),lt=m+(it+1)+U*J;c.push(ut,bt,lt),c.push(bt,Q,lt),B+=6}l.addGroup(_,B,w),_+=B,m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var js=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],c=[],h=new Y,p=new kt;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let x=0,m=3;x<=e;x++,m+=3){let _=n+x/e*s;h.x=t*Math.cos(_),h.y=t*Math.sin(_),a.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(a[m]/t+1)/2,p.y=(a[m+1]/t+1)/2,c.push(p.x,p.y)}for(let x=1;x<=e;x++)r.push(x,x+1,0);this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Si=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let p=[],x=[],m=[],_=[],M=0,C=[],d=n/2,u=0;g(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(p),this.setAttribute("position",new ae(x,3)),this.setAttribute("normal",new ae(m,3)),this.setAttribute("uv",new ae(_,2));function g(){let S=new Y,T=new Y,f=0,o=(e-t)/n;for(let y=0;y<=r;y++){let w=[],b=y/r,L=b*(e-t)+t;for(let D=0;D<=s;D++){let P=D/s,I=P*c+l,U=Math.sin(I),F=Math.cos(I);T.x=L*U,T.y=-b*n+d,T.z=L*F,x.push(T.x,T.y,T.z),S.set(U,o,F).normalize(),m.push(S.x,S.y,S.z),_.push(P,1-b),w.push(M++)}C.push(w)}for(let y=0;y<s;y++)for(let w=0;w<r;w++){let b=C[w][y],L=C[w+1][y],D=C[w+1][y+1],P=C[w][y+1];(t>0||w!==0)&&(p.push(b,L,P),f+=3),(e>0||w!==r-1)&&(p.push(L,D,P),f+=3)}h.addGroup(u,f,0),u+=f}function v(S){let T=M,f=new kt,o=new Y,y=0,w=S===!0?t:e,b=S===!0?1:-1;for(let D=1;D<=s;D++)x.push(0,d*b,0),m.push(0,b,0),_.push(.5,.5),M++;let L=M;for(let D=0;D<=s;D++){let I=D/s*c+l,U=Math.cos(I),F=Math.sin(I);o.x=w*F,o.y=d*b,o.z=w*U,x.push(o.x,o.y,o.z),m.push(0,b,0),f.x=U*.5+.5,f.y=F*.5*b+.5,_.push(f.x,f.y),M++}for(let D=0;D<s;D++){let P=T+D,I=L+D;S===!0?p.push(I,I+1,P):p.push(I+1,I,P),y+=3}h.addGroup(u,y,S===!0?1:2),u+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var da=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),h(n),p(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(g){let v=new Y,S=new Y,T=new Y;for(let f=0;f<e.length;f+=3)_(e[f+0],v),_(e[f+1],S),_(e[f+2],T),c(v,S,T,g)}function c(g,v,S,T){let f=T+1,o=[];for(let y=0;y<=f;y++){o[y]=[];let w=g.clone().lerp(S,y/f),b=v.clone().lerp(S,y/f),L=f-y;for(let D=0;D<=L;D++)D===0&&y===f?o[y][D]=w:o[y][D]=w.clone().lerp(b,D/L)}for(let y=0;y<f;y++)for(let w=0;w<2*(f-y)-1;w++){let b=Math.floor(w/2);w%2===0?(m(o[y][b+1]),m(o[y+1][b]),m(o[y][b])):(m(o[y][b+1]),m(o[y+1][b+1]),m(o[y+1][b]))}}function h(g){let v=new Y;for(let S=0;S<r.length;S+=3)v.x=r[S+0],v.y=r[S+1],v.z=r[S+2],v.normalize().multiplyScalar(g),r[S+0]=v.x,r[S+1]=v.y,r[S+2]=v.z}function p(){let g=new Y;for(let v=0;v<r.length;v+=3){g.x=r[v+0],g.y=r[v+1],g.z=r[v+2];let S=d(g)/2/Math.PI+.5,T=u(g)/Math.PI+.5;a.push(S,1-T)}M(),x()}function x(){for(let g=0;g<a.length;g+=6){let v=a[g+0],S=a[g+2],T=a[g+4],f=Math.max(v,S,T),o=Math.min(v,S,T);f>.9&&o<.1&&(v<.2&&(a[g+0]+=1),S<.2&&(a[g+2]+=1),T<.2&&(a[g+4]+=1))}}function m(g){r.push(g.x,g.y,g.z)}function _(g,v){let S=g*3;v.x=t[S+0],v.y=t[S+1],v.z=t[S+2]}function M(){let g=new Y,v=new Y,S=new Y,T=new Y,f=new kt,o=new kt,y=new kt;for(let w=0,b=0;w<r.length;w+=9,b+=6){g.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),S.set(r[w+6],r[w+7],r[w+8]),f.set(a[b+0],a[b+1]),o.set(a[b+2],a[b+3]),y.set(a[b+4],a[b+5]),T.copy(g).add(v).add(S).divideScalar(3);let L=d(T);C(f,b+0,g,L),C(o,b+2,v,L),C(y,b+4,S,L)}}function C(g,v,S,T){T<0&&g.x===1&&(a[v]=g.x-1),S.x===0&&S.z===0&&(a[v]=T/2/Math.PI+.5)}function d(g){return Math.atan2(g.z,-g.x)}function u(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var tr=class i extends da{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Dn=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),c=Math.floor(s),h=l+1,p=c+1,x=t/l,m=e/c,_=[],M=[],C=[],d=[];for(let u=0;u<p;u++){let g=u*m-a;for(let v=0;v<h;v++){let S=v*x-r;M.push(S,-g,0),C.push(0,0,1),d.push(v/l),d.push(1-u/c)}}for(let u=0;u<c;u++)for(let g=0;g<l;g++){let v=g+h*u,S=g+h*(u+1),T=g+1+h*(u+1),f=g+1+h*u;_.push(v,S,f),_.push(S,T,f)}this.setIndex(_),this.setAttribute("position",new ae(M,3)),this.setAttribute("normal",new ae(C,3)),this.setAttribute("uv",new ae(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Xi=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),h=0,p=[],x=new Y,m=new Y,_=[],M=[],C=[],d=[];for(let u=0;u<=n;u++){let g=[],v=u/n,S=a+v*l,T=t*Math.cos(S),f=Math.sqrt(t*t-T*T),o=0;u===0&&a===0?o=.5/e:u===n&&c===Math.PI&&(o=-.5/e);for(let y=0;y<=e;y++){let w=y/e,b=s+w*r;x.x=-f*Math.cos(b),x.y=T,x.z=f*Math.sin(b),M.push(x.x,x.y,x.z),m.copy(x).normalize(),C.push(m.x,m.y,m.z),d.push(w+o,1-v),g.push(h++)}p.push(g)}for(let u=0;u<n;u++)for(let g=0;g<e;g++){let v=p[u][g+1],S=p[u][g],T=p[u+1][g],f=p[u+1][g+1];(u!==0||a>0)&&_.push(v,S,f),(u!==n-1||c<Math.PI)&&_.push(S,T,f)}this.setIndex(_),this.setAttribute("position",new ae(M,3)),this.setAttribute("normal",new ae(C,3)),this.setAttribute("uv",new ae(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Fc(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Fc(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=Qi(i[e]);for(let s in n)t[s]=n[s]}return t}function Fc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ed(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var Th={clone:Qi,merge:Qe},nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nd,this.fragmentShader=id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Wt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fa=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zn=class extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pa=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ma=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ga=class extends bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sl,endingEnd:sl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case rl:r=t,l=2*e-n;break;case al:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rl:a=t,c=2*n-e;break;case al:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,p=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(c-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,p=this._offsetPrev,x=this._offsetNext,m=this._weightPrev,_=this._weightNext,M=(n-e)/(s-e),C=M*M,d=C*M,u=-m*d+2*m*C-m*M,g=(1+m)*d+(-1.5-2*m)*C+(-.5+m)*M+1,v=(-1-_)*d+(1.5+_)*C+.5*M,S=_*d-_*C;for(let T=0;T!==l;++T)r[T]=u*a[p+T]+g*a[h+T]+v*a[c+T]+S*a[x+T];return r}},xa=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,p=(n-e)/(s-e),x=1-p;for(let m=0;m!==l;++m)r[m]=a[h+m]*x+a[c+m]*p;return r}},_a=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},va=class extends bi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,p=this.inTangents,x=this.outTangents;if(!p||!x){let M=(n-e)/(s-e),C=1-M;for(let d=0;d!==l;++d)r[d]=a[h+d]*C+a[c+d]*M;return r}let m=l*2,_=t-1;for(let M=0;M!==l;++M){let C=a[h+M],d=a[c+M],u=_*m+M*2,g=x[u],v=x[u+1],S=t*m+M*2,T=p[S],f=p[S+1],o=rd(n,e,g,T,s);r[M]=wh(o,C,v,f,d)}return r}};function wh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function sd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function rd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=wh(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=sd(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fs(e,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fs(t.times,Array),values:fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Xr(t.settings)&&(n.settings={inTangents:fs(t.settings.inTangents,Array),outTangents:fs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new va(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vs:e=this.InterpolantFactoryMethodDiscrete;break;case ra:e=this.InterpolantFactoryMethodLinear;break;case Jr:e=this.InterpolantFactoryMethodSmooth;break;case il:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return ra;case this.InterpolantFactoryMethodSmooth:return Jr;case this.InterpolantFactoryMethodBezier:return il}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Xr(this.settings)&&(Oc(this.settings.inTangents,t),Oc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Xr(this.settings)&&(Bc(this.settings.inTangents,t),Bc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){Dt("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){Dt("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(s!==void 0&&Pu(s))for(let l=0,c=s.length;l!==c;++l){let h=s[l];if(isNaN(h)){Dt("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jr,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,h=t[l],p=t[l+1];if(h!==p&&(l!==1||h!==t[0]))if(s)c=!0;else{let x=l*n,m=x-n,_=x+n;for(let M=0;M!==n;++M){let C=e[x+M];if(C!==e[m+M]||C!==e[_+M]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let x=l*n,m=a*n;for(let _=0;_!==n;++_)e[m+_]=e[x+_]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Oc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Bc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=ra;var Ei=class extends fn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Vs;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};ya.prototype.ValueTypeName="color";var Ma=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Ma.prototype.ValueTypeName="number";var Sa=class extends bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),h=t*l;for(let p=h+l;h!==p;h+=4)ye.slerpFlat(r,0,a,h-l,a,h,c);return r}},er=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends fn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Vs;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};ba.prototype.ValueTypeName="vector";var Ea=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,l),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),c?c(p):p},this.setURLModifier=function(p){return c=p,this},this.addHandler=function(p,x){return h.push(p,x),this},this.removeHandler=function(p){let x=h.indexOf(p);return x!==-1&&h.splice(x,2),this},this.getHandler=function(p){for(let x=0,m=h.length;x<m;x+=2){let _=h[x],M=h[x+1];if(_.global&&(_.lastIndex=0),_.test(p))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ah=new Ea,Ta=class{constructor(t){this.manager=t!==void 0?t:Ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=class extends Ne{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var nl=new Wt,zc=new Y,kc=new Y,Aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yi,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zc.setFromMatrixPosition(t.matrixWorld),e.position.copy(zc),kc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(nl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===_s||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},qr=new Y,Yr=new ye,Hn=new Y,nr=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(qr,Yr,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qr,Yr,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(qr,Yr,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qr,Yr,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gi=new Y,Hc=new kt,Vc=new kt,en=class extends nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return aa*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,Hc,Vc),e.subVectors(Vc,Hc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Do*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qi=class extends nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=p*this.view.offsetY,c=l-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ol=class extends Aa{constructor(){super(new qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new ol}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var sr=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ps=-90,ms=1,Ss=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(ps,ms,t,e);s.layers=this.layers,this.add(s);let r=new en(ps,ms,t,e);r.layers=this.layers,this.add(r);let a=new en(ps,ms,t,e);a.layers=this.layers,this.add(a);let l=new en(ps,ms,t,e);l.layers=this.layers,this.add(l);let c=new en(ps,ms,t,e);c.layers=this.layers,this.add(c);let h=new en(ps,ms,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,c]=e;for(let h of e)this.remove(h);if(t===yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,h,p]=this.children,x=t.getRenderTarget(),m=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=C,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(x,m,_),t.xr.enabled=M,n.texture.needsPMREMUpdate=!0}},Ra=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ol="\\[\\]\\.:\\/",ad=new RegExp("["+Ol+"]","g"),Bl="[^"+Ol+"]",od="[^"+Ol.replace("\\.","")+"]",ld=/((?:WC+[\/:])*)/.source.replace("WC",Bl),cd=/(WCOD+)?/.source.replace("WCOD",od),hd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),ud=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),dd=new RegExp("^"+ld+cd+hd+ud+"$"),fd=["material","materials","bones","map"],Zr=["__proto__","constructor","prototype"],ll=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ad,"")}static parseTrackName(t){let e=dd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zr.includes(n)||Zr.includes(e.objectIndex)||Zr.includes(s)||Zr.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===h){h=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=ll;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g0=new Float32Array(1);var cl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function zl(i,t,e,n){let s=pd(n);switch(e){case Cl:return i*t;case Ua:return i*t/s.components*s.byteLength;case Fa:return i*t/s.components*s.byteLength;case Ai:return i*t*2/s.components*s.byteLength;case Oa:return i*t*2/s.components*s.byteLength;case Il:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case Ba:return i*t*4/s.components*s.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:case Va:return Math.max(i,16)*Math.max(t,8)/4;case za:case Ha:return Math.max(i,8)*Math.max(t,8)/2;case Ga:case Wa:case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:case dr:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case co:case ho:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fo:case po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fr:case mo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pd(i){switch(i){case on:case Tl:return{byteLength:1,components:1};case Ts:case wl:case gn:return{byteLength:2,components:1};case Da:case Na:return{byteLength:2,components:4};case pn:case La:case mn:return{byteLength:4,components:1};case Al:case Rl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gd(i){let t=new WeakMap;function e(c,h){let p=c.array,x=c.usage,m=p.byteLength,_=i.createBuffer();i.bindBuffer(h,_),i.bufferData(h,p,x),c.onUploadCallback();let M;if(p instanceof Float32Array)M=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=i.HALF_FLOAT;else if(p instanceof Uint16Array)M=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=i.SHORT;else if(p instanceof Uint32Array)M=i.UNSIGNED_INT;else if(p instanceof Int32Array)M=i.INT;else if(p instanceof Int8Array)M=i.BYTE;else if(p instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:c.version,size:m}}function n(c,h,p){let x=h.array,m=h.updateRanges;if(i.bindBuffer(p,c),m.length===0)i.bufferSubData(p,0,x);else{m.sort(s);let _=0;for(let M=1;M<m.length;M++){let C=m[_],d=m[M];d.start<=C.start+C.count+1?C.count=Math.max(C.count,d.start+d.count-C.start):(++_,m[_]=d)}m.length=_+1;for(let M=0,C=m.length;M<C;M++){let d=m[M];i.bufferSubData(p,d.start*x.BYTES_PER_ELEMENT,x,d.start,d.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function l(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let x=t.get(c);(!x||x.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let p=t.get(c);if(p===void 0)t.set(c,e(c,h));else if(p.version<c.version){if(p.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,c,h),p.version=c.version}}return{get:r,remove:a,update:l}}var xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_d=`#ifdef USE_ALPHAHASH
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
#endif`,vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bd=`#ifdef USE_AOMAP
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
#endif`,Ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Td=`#ifdef USE_BATCHING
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
#endif`,wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ad=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Id=`#ifdef USE_IRIDESCENCE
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
#endif`,Pd=`#ifdef USE_BUMPMAP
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
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kd=`#define PI 3.141592653589793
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
} // validated`,Hd=`vec3 transformedNormal = objectNormal;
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
#endif`,Vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sf=`#ifdef USE_GRADIENTMAP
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
}`,rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cf=`#ifdef USE_ANISOTROPY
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
#endif`,hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pf=`PhysicalMaterial material;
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
#endif`,mf=`uniform sampler2D dfgLUT;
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
}`,gf=`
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,_f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ef=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Af=`#if defined( USE_POINTS_UV )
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
#endif`,Rf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,If=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`#ifdef USE_MORPHTARGETS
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
#endif`,Nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ff=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kf=`#ifdef USE_NORMALMAP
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
#endif`,Hf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,np=`float getShadowMask() {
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
}`,ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sp=`#ifdef USE_SKINNING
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
#endif`,rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,up=`#ifdef USE_TRANSMISSION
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
#endif`,dp=`#ifdef USE_TRANSMISSION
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_p=`uniform sampler2D t2D;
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
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`uniform float backgroundBlurriness;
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`#include <common>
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
}`,Ep=`#if DEPTH_PACKING == 3200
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
}`,Tp=`#define DISTANCE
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
}`,wp=`#define DISTANCE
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`uniform float scale;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Pp=`#include <common>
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Dp=`#define LAMBERT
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
}`,Np=`#define LAMBERT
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
}`,Up=`#define MATCAP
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
}`,Fp=`#define MATCAP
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
}`,Op=`#define NORMAL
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
}`,Bp=`#define NORMAL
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
}`,zp=`#define PHONG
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
}`,kp=`#define PHONG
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
}`,Hp=`#define STANDARD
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
}`,Vp=`#define STANDARD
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
}`,Gp=`#define TOON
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
}`,Wp=`#define TOON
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
}`,Xp=`uniform float size;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#include <common>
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
}`,Zp=`uniform vec3 color;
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
}`,Jp=`uniform float rotation;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:xd,alphahash_pars_fragment:_d,alphamap_fragment:vd,alphamap_pars_fragment:yd,alphatest_fragment:Md,alphatest_pars_fragment:Sd,aomap_fragment:bd,aomap_pars_fragment:Ed,batching_pars_vertex:Td,batching_vertex:wd,begin_vertex:Ad,beginnormal_vertex:Rd,bsdfs:Cd,iridescence_fragment:Id,bumpmap_pars_fragment:Pd,clipping_planes_fragment:Ld,clipping_planes_pars_fragment:Dd,clipping_planes_pars_vertex:Nd,clipping_planes_vertex:Ud,color_fragment:Fd,color_pars_fragment:Od,color_pars_vertex:Bd,color_vertex:zd,common:kd,defaultnormal_vertex:Hd,displacementmap_pars_vertex:Vd,displacementmap_vertex:Gd,emissivemap_fragment:Wd,emissivemap_pars_fragment:Xd,colorspace_fragment:qd,colorspace_pars_fragment:Yd,envmap_fragment:Zd,envmap_common_pars_fragment:Jd,envmap_pars_fragment:$d,envmap_pars_vertex:Kd,envmap_physical_pars_fragment:cf,envmap_vertex:Qd,fog_vertex:jd,fog_pars_vertex:tf,fog_fragment:ef,fog_pars_fragment:nf,gradientmap_pars_fragment:sf,lightmap_pars_fragment:rf,lights_lambert_fragment:af,lights_lambert_pars_fragment:of,lights_pars_begin:lf,lights_toon_fragment:hf,lights_toon_pars_fragment:uf,lights_phong_fragment:df,lights_phong_pars_fragment:ff,lights_physical_fragment:pf,lights_physical_pars_fragment:mf,lights_fragment_begin:gf,lights_fragment_maps:xf,lights_fragment_end:_f,lightprobes_pars_fragment:vf,logdepthbuf_fragment:yf,logdepthbuf_pars_fragment:Mf,logdepthbuf_pars_vertex:Sf,logdepthbuf_vertex:bf,map_fragment:Ef,map_pars_fragment:Tf,map_particle_fragment:wf,map_particle_pars_fragment:Af,metalnessmap_fragment:Rf,metalnessmap_pars_fragment:Cf,morphinstance_vertex:If,morphcolor_vertex:Pf,morphnormal_vertex:Lf,morphtarget_pars_vertex:Df,morphtarget_vertex:Nf,normal_fragment_begin:Uf,normal_fragment_maps:Ff,normal_pars_fragment:Of,normal_pars_vertex:Bf,normal_vertex:zf,normalmap_pars_fragment:kf,clearcoat_normal_fragment_begin:Hf,clearcoat_normal_fragment_maps:Vf,clearcoat_pars_fragment:Gf,iridescence_pars_fragment:Wf,opaque_fragment:Xf,packing:qf,premultiplied_alpha_fragment:Yf,project_vertex:Zf,dithering_fragment:Jf,dithering_pars_fragment:$f,roughnessmap_fragment:Kf,roughnessmap_pars_fragment:Qf,shadowmap_pars_fragment:jf,shadowmap_pars_vertex:tp,shadowmap_vertex:ep,shadowmask_pars_fragment:np,skinbase_vertex:ip,skinning_pars_vertex:sp,skinning_vertex:rp,skinnormal_vertex:ap,specularmap_fragment:op,specularmap_pars_fragment:lp,tonemapping_fragment:cp,tonemapping_pars_fragment:hp,transmission_fragment:up,transmission_pars_fragment:dp,uv_pars_fragment:fp,uv_pars_vertex:pp,uv_vertex:mp,worldpos_vertex:gp,background_vert:xp,background_frag:_p,backgroundCube_vert:vp,backgroundCube_frag:yp,cube_vert:Mp,cube_frag:Sp,depth_vert:bp,depth_frag:Ep,distance_vert:Tp,distance_frag:wp,equirect_vert:Ap,equirect_frag:Rp,linedashed_vert:Cp,linedashed_frag:Ip,meshbasic_vert:Pp,meshbasic_frag:Lp,meshlambert_vert:Dp,meshlambert_frag:Np,meshmatcap_vert:Up,meshmatcap_frag:Fp,meshnormal_vert:Op,meshnormal_frag:Bp,meshphong_vert:zp,meshphong_frag:kp,meshphysical_vert:Hp,meshphysical_frag:Vp,meshtoon_vert:Gp,meshtoon_frag:Wp,points_vert:Xp,points_frag:qp,shadow_vert:Yp,shadow_frag:Zp,sprite_vert:Jp,sprite_frag:$p},_r=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new $s(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ue,blending:Yi});r.uniforms.tEquirect.value=e;let a=new oe(s,r),l=e.minFilter;return e.minFilter===oi&&(e.minFilter=we),new Ss(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},yo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ss(1,10,null),this._boxMesh=new oe(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ai||t.mapping===wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mo(i,t,e){return new _r(i,{minFilter:oi,generateMipmaps:t,type:gn,colorSpace:Gs,depthBuffer:e})}function Rs(i,t,e){return new ze({name:i,uniforms:t,vertexShader:Vt.cube_vert,fragmentShader:e,side:Ue,blending:Yi,depthTest:!1,depthWrite:!1})}function Rh(i){return Rs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ch(i){return Rs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kp=256,Ih=256,Qp=512,Vl=class{constructor(t){this._cubeMapGenerator=new yo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(xo(6/r),16),Kp),l=Math.min(2*a,Ih),c=2/l,h=2/a,p=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Mo(a,!1,!1),n.texture.minFilter=we);let x=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=jp());let m=this._blurMaterial.uniforms;return m.envMap.value=x.texture,m.falloff.value=-.5/(p*p),m.level.value=Math.log2(x.width/l),m.sourceSize.value=l,m.radius.value=a>16?Math.ceil(4*p/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ai||t.mapping===wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xo(s),Ih),Qp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function jp(){return Rs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Qn={basic:{uniforms:Qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Qe([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Qe([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Qe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Qe([yt.points,yt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Qe([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Qe([yt.common,yt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Qe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Qe([yt.sprite,yt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:Qe([yt.common,yt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:Qe([yt.lights,yt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Qn.physical={uniforms:Qe([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var _o={r:0,b:0,g:0},tm=new Wt,$h=new Ot;$h.set(-1,0,0,0,1,0,0,0,1);function em(i,t,e,n,s,r){let a=new Ht(0),l=s===!0?0:1,c,h,p=null,x=0,m=null,_=new WeakMap,M=null;function C(T){let f=T.isScene===!0?T.background:null;if(f&&f.isTexture){let o=f.mapping;(o===ai||o===wi||o===Ji||o===or)&&T.backgroundBlurriness>0&&f.isPMREMTexture===!1?f=d(T):f=t.get(f)}return f}function d(T){let f=T.background,o=_.get(T);o===void 0&&(o={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){o.texture.removeEventListener("dispose",o.onTextureDispose),o.texture=null,o.renderTarget.dispose(),o.renderTarget=null}},_.set(T,o));let y=T.backgroundBlurriness;if(o.texture!==f||o.version!==f.pmremVersion||o.blurriness!==y){let w=f.image;if(!(w&&(f.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;M===null&&(M=new Vl(i)),o.renderTarget=M.fromTexture(f,y,o.renderTarget),o.texture!==f&&(o.texture!==null&&o.texture.removeEventListener("dispose",o.onTextureDispose),f.addEventListener("dispose",o.onTextureDispose),o.texture=f),o.version=f.pmremVersion,o.blurriness=y}return o.renderTarget.texture}function u(T){let f=!1,o=C(T);o===null?v(a,l):o&&o.isColor&&(v(o,1),f=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||f)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,f){let o=C(f);o&&o.isCubeTexture?(h===void 0&&(h=new oe(new Mi(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Qi(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=o,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tm.makeRotationFromEuler(f.backgroundRotation)).transpose(),o.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply($h),h.material.toneMapped=Yt.getTransfer(o.colorSpace)!==re,(p!==o||x!==o.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,p=o,x=o.version,m=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):o&&o.isTexture&&(c===void 0&&(c=new oe(new Dn(2,2),new ze({name:"BackgroundMaterial",uniforms:Qi(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=o,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(o.colorSpace)!==re,o.matrixAutoUpdate===!0&&o.updateMatrix(),c.material.uniforms.uvTransform.value.copy(o.matrix),(p!==o||x!==o.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,p=o,x=o.version,m=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function v(T,f){T.getRGB(_o,Fl(i)),e.buffers.color.setClear(_o.r,_o.g,_o.b,f,r)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),_=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return a},setClearColor:function(T,f=1){a.set(T),l=f,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,v(a,l)},render:u,addToRenderList:g,dispose:S}}function nm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function l(L,D,P,I,U){let F=!1,k=x(L,I,P,D);r!==k&&(r=k,h(r.object)),F=_(L,I,P,U),F&&M(L,I,P,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,S(L,D,P,I),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function h(L){return i.bindVertexArray(L)}function p(L){return i.deleteVertexArray(L)}function x(L,D,P,I){let U=I.wireframe===!0,F=n[D.id];F===void 0&&(F={},n[D.id]=F);let k=L.isInstancedMesh===!0?L.id:0,B=F[k];B===void 0&&(B={},F[k]=B);let V=B[P.id];V===void 0&&(V={},B[P.id]=V);let J=V[U];return J===void 0&&(J=m(c()),V[U]=J),J}function m(L){let D=[],P=[],I=[];for(let U=0;U<e;U++)D[U]=0,P[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:I,object:L,attributes:{},index:null}}function _(L,D,P,I){let U=r.attributes,F=D.attributes,k=0,B=P.getAttributes();for(let V in B)if(B[V].location>=0){let it=U[V],ut=F[V];if(ut===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(ut=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(ut=L.instanceColor)),it===void 0||it.attribute!==ut||ut&&it.data!==ut.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function M(L,D,P,I){let U={},F=D.attributes,k=0,B=P.getAttributes();for(let V in B)if(B[V].location>=0){let it=F[V];it===void 0&&(V==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),V==="instanceColor"&&L.instanceColor&&(it=L.instanceColor));let ut={};ut.attribute=it,it&&it.data&&(ut.data=it.data),U[V]=ut,k++}r.attributes=U,r.attributesNum=k,r.index=I}function C(){let L=r.newAttributes;for(let D=0,P=L.length;D<P;D++)L[D]=0}function d(L){u(L,0)}function u(L,D){let P=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;P[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),U[L]!==D&&(i.vertexAttribDivisor(L,D),U[L]=D)}function g(){let L=r.newAttributes,D=r.enabledAttributes;for(let P=0,I=D.length;P<I;P++)D[P]!==L[P]&&(i.disableVertexAttribArray(P),D[P]=0)}function v(L,D,P,I,U,F,k){k===!0?i.vertexAttribIPointer(L,D,P,U,F):i.vertexAttribPointer(L,D,P,I,U,F)}function S(L,D,P,I){C();let U=I.attributes,F=P.getAttributes(),k=D.defaultAttributeValues;for(let B in F){let V=F[B];if(V.location>=0){let J=U[B];if(J===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(J=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(J=L.instanceColor)),J!==void 0){let it=J.normalized,ut=J.itemSize,bt=t.get(J);if(bt===void 0)continue;let Q=bt.buffer,lt=bt.type,St=bt.bytesPerElement,Ct=lt===i.INT||lt===i.UNSIGNED_INT||J.gpuType===La;if(J.isInterleavedBufferAttribute){let vt=J.data,Pt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,be=J.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let It=0;It<V.locationSize;It++)u(V.location+It,vt.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let It=0;It<V.locationSize;It++)d(V.location+It);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let It=0;It<V.locationSize;It++)v(V.location+It,ut/V.locationSize,lt,it,Pt*St,(be+ut/V.locationSize*It)*St,Ct)}else{if(J.isInstancedBufferAttribute){for(let vt=0;vt<V.locationSize;vt++)u(V.location+vt,J.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let vt=0;vt<V.locationSize;vt++)d(V.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let vt=0;vt<V.locationSize;vt++)v(V.location+vt,ut/V.locationSize,lt,it,ut*St,ut/V.locationSize*vt*St,Ct)}}else if(k!==void 0){let it=k[B];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(V.location,it);break;case 3:i.vertexAttrib3fv(V.location,it);break;case 4:i.vertexAttrib4fv(V.location,it);break;default:i.vertexAttrib1fv(V.location,it)}}}}g()}function T(){w();for(let L in n){let D=n[L];for(let P in D){let I=D[P];for(let U in I){let F=I[U];for(let k in F)p(F[k].object),delete F[k];delete I[U]}}delete n[L]}}function f(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let P in D){let I=D[P];for(let U in I){let F=I[U];for(let k in F)p(F[k].object),delete F[k];delete I[U]}}delete n[L.id]}function o(L){for(let D in n){let P=n[D];for(let I in P){let U=P[I];if(U[L.id]===void 0)continue;let F=U[L.id];for(let k in F)p(F[k].object),delete F[k];delete U[L.id]}}}function y(L){for(let D in n){let P=n[D],I=L.isInstancedMesh===!0?L.id:0,U=P[I];if(U!==void 0){for(let F in U){let k=U[F];for(let B in k)p(k[B].object),delete k[B];delete U[F]}delete P[I],Object.keys(P).length===0&&delete n[D]}}}function w(){b(),a=!0,r!==s&&(r=s,h(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:w,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:f,releaseStatesOfObject:y,releaseStatesOfProgram:o,initAttributes:C,enableAttribute:d,disableUnusedAttributes:g}}function im(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,p){p!==0&&(i.drawArraysInstanced(n,c,h,p),e.update(h,n,p))}function l(c,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,p);let m=0;for(let _=0;_<p;_++)m+=h[_];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function sm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let o=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(o){return!(o!==xn&&n.convert(o)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(o){let y=o===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(o!==on&&o!==mn&&!y&&n.convert(o)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(o){if(o==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";o="mediump"}return o==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",p=c(h);p!==h&&(Ut("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&x===!1;e.reversedDepthBuffer===!0&&x===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&x===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),f=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:x,maxTextures:_,maxVertexTextures:M,maxTextureSize:C,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:g,maxVaryings:v,maxFragmentUniforms:S,maxSamples:T,samples:f}}function rm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Pn,l=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(x,m){let _=x.length!==0||m||n!==0||s;return s=m,n=x.length,_},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(x,m){e=p(x,m,0)},this.setState=function(x,m,_){let M=x.clippingPlanes,C=x.clipIntersection,d=x.clipShadows,u=i.get(x);if(!s||M===null||M.length===0||r&&!d)r?p(null):h();else{let g=r?0:n,v=g*4,S=u.clippingState||null;c.value=S,S=p(M,m,v,_);for(let T=0;T!==v;++T)S[T]=e[T];u.clippingState=S,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=g}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(x,m,_,M){let C=x!==null?x.length:0,d=null;if(C!==0){if(d=c.value,M!==!0||d===null){let u=_+C*4,g=m.matrixWorldInverse;l.getNormalMatrix(g),(d===null||d.length<u)&&(d=new Float32Array(u));for(let v=0,S=_;v!==C;++v,S+=4)a.copy(x[v]).applyMatrix4(g,l),a.normal.toArray(d,S),d[S+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,d}}var Ph=256,am=3,om=20,Kh=256,Qh=16,lm=3,cm=new Y,hm=new Ht,As=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=cm}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let x=c.autoClear,m=c.autoClearColor,_=c.autoClearDepth,M=c.autoClearStencil,C=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,C===null&&(t.background=c.getClearColor(hm));let d=new Ss(n,s,p);return d.position.copy(l),d.update(c,t),c.autoClear=x,c.autoClearColor=m,c.autoClearDepth=_,c.autoClearStencil=M,t.background=C,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ph,xo(t))}_fromTexture(t,e){t.mapping===ai||t.mapping===wi?this._setSize(t.image.length===0?Ph:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mo(t,!1,!1),n=Math.log2(t)-am;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=um(),this._integrationMaterial=dm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qh);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-lm)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(Kh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function um(){return Rs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kh}u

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
	`)}function dm(){return Rs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qh}},`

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
	`)}function fm(){return Rs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${om}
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
	`)}function pm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,_=!1){return m==null?null:_?a(m):r(m)}function r(m){if(m&&m.isTexture){let _=m.mapping;if(_===Ji||_===or)if(t.has(m)){let M=t.get(m).texture;return l(M,m.mapping)}else{let M=m.image;if(M&&M.height>0){let C=new _r(M.height);return C.fromEquirectangularTexture(i,m),t.set(m,C),m.addEventListener("dispose",h),l(C.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let _=m.mapping,M=_===Ji||_===or,C=_===ai||_===wi;if(M||C){let d=e.get(m),u=d!==void 0?d.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==u)return n===null&&(n=new As(i)),d=M?n.fromEquirectangular(m,d):n.fromCubemap(m,d),d.texture.pmremVersion=m.pmremVersion,e.set(m,d),d.texture;if(d!==void 0)return d.texture;{let g=m.image;return M&&g&&g.height>0||C&&g&&c(g)?(n===null&&(n=new As(i)),d=M?n.fromEquirectangular(m):n.fromCubemap(m),d.texture.pmremVersion=m.pmremVersion,e.set(m,d),m.addEventListener("dispose",p),d.texture):null}}}return m}function l(m,_){return _===Ji?m.mapping=ai:_===or&&(m.mapping=wi),m}function c(m){let _=0,M=6;for(let C=0;C<M;C++)m[C]!==void 0&&_++;return _===M}function h(m){let _=m.target;_.removeEventListener("dispose",h);let M=t.get(_);M!==void 0&&(t.delete(_),M.dispose())}function p(m){let _=m.target;_.removeEventListener("dispose",p);let M=e.get(_);M!==void 0&&(e.delete(_),M.dispose())}function x(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:x}}function mm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gn("WebGLRenderer: "+n+" extension not supported."),s}}}function gm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(M=>delete s[M]);function l(M){c(M.target)}function c(M){M.index!==null&&t.remove(M.index);for(let d in M.attributes)t.remove(M.attributes[d]);M.removeEventListener("dispose",l),delete s[M.id],a.unregister(M);let C=r.get(M);C&&(t.remove(C),r.delete(M)),n.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,e.memory.geometries--}function h(M,C){return s[C.id]!==void 0||(C.addEventListener("dispose",l),s[C.id]=new WeakRef(C),a.register(C,C.id,C),e.memory.geometries++),C}function p(M){let C=M.attributes;for(let d in C)t.update(C[d],i.ARRAY_BUFFER)}function x(M){let C=M.index,d=M.attributes.position,u=0;if(d===void 0)return;let g=C!==null?C.count:d.count-1,v=d.count>=65535?Js:Zs,S=new v(Math.ceil(g/3)*6,1),T=S.array;if(C!==null){let o=C.array;u=C.version;for(let y=0,w=0;y<g;y+=3){let b=o[y+0],L=o[y+1],D=o[y+2];T[w++]=b,T[w++]=L,T[w++]=L,T[w++]=D,T[w++]=D,T[w++]=b}}else{u=d.version;for(let o=0,y=0;o<g;o+=3){let w=o+0,b=o+1,L=o+2;T[y++]=w,T[y++]=b,T[y++]=b,T[y++]=L,T[y++]=L,T[y++]=w}}S.version=u;let f=r.get(M);f&&t.remove(f),r.set(M,S)}function m(M){let C=r.get(M);if(C){let d=M.index;d!==null&&C.version<d.version&&x(M)}else x(M);return r.get(M)}function _(){for(let M in s){let C=s[M].deref();C!==void 0&&c(C)}}return{get:h,update:p,getWireframeAttribute:m,dispose:_}}function xm(i,t,e){let n;function s(x){n=x}let r,a;function l(x){r=x.type,a=x.bytesPerElement}function c(x,m){i.drawElements(n,m,r,x*a),e.update(m,n,1)}function h(x,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,x*a,_),e.update(m,n,_))}function p(x,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,x,0,_);let C=0;for(let d=0;d<_;d++)C+=m[d];e.update(C,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=p}function _m(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function vm(i,t,e){let n=new WeakMap,s=new xe;function r(a,l,c){let h=a.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,x=p!==void 0?p.length:0,m=n.get(l);if(m===void 0||m.count!==x){let w=function(){o.dispose(),n.delete(l),l.removeEventListener("dispose",w)};m!==void 0&&m.texture.dispose();let _=l.morphAttributes.position!==void 0,M=l.morphAttributes.normal!==void 0,C=l.morphAttributes.color!==void 0,d=l.morphAttributes.position||[],u=l.morphAttributes.normal||[],g=l.morphAttributes.color||[],v=0;_===!0&&(v=1),M===!0&&(v=2),C===!0&&(v=3);let S=l.attributes.position.count*v,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let f=new Float32Array(S*T*4*x),o=new ki(f,S,T,x);o.type=mn,o.needsUpdate=!0;let y=v*4;for(let b=0;b<x;b++){let L=d[b],D=u[b],P=g[b],I=S*T*4*b;for(let U=0;U<L.count;U++){let F=U*y;_===!0&&(s.fromBufferAttribute(L,U),f[I+F+0]=s.x,f[I+F+1]=s.y,f[I+F+2]=s.z,f[I+F+3]=0),M===!0&&(s.fromBufferAttribute(D,U),f[I+F+4]=s.x,f[I+F+5]=s.y,f[I+F+6]=s.z,f[I+F+7]=0),C===!0&&(s.fromBufferAttribute(P,U),f[I+F+8]=s.x,f[I+F+9]=s.y,f[I+F+10]=s.z,f[I+F+11]=P.itemSize===4?s.w:1)}}m={count:x,texture:o,size:new kt(S,T)},n.set(l,m),l.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let C=0;C<h.length;C++)_+=h[C];let M=l.morphTargetsRelative?1:1-_;c.getUniforms().setValue(i,"morphTargetBaseInfluence",M),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function ym(i,t,e,n,s){let r=new WeakMap;function a(h){let p=s.render.frame,x=h.geometry,m=t.get(h,x);if(r.get(m)!==p&&(t.update(m),r.set(m,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==p&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,p))),h.isSkinnedMesh){let _=h.skeleton;r.get(_)!==p&&(_.update(),r.set(_,p))}return m}function l(){r=new WeakMap}function c(h){let p=h.target;p.removeEventListener("dispose",c),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:a,dispose:l}}var Mm={[gl]:"LINEAR_TONE_MAPPING",[xl]:"REINHARD_TONE_MAPPING",[_l]:"CINEON_TONE_MAPPING",[vl]:"ACES_FILMIC_TONE_MAPPING",[Ml]:"AGX_TONE_MAPPING",[Sl]:"NEUTRAL_TONE_MAPPING",[yl]:"CUSTOM_TONE_MAPPING"};function Sm(i,t,e,n,s,r){let a=new sn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,p=new Me;p.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new ae([0,2,0,0,2,0],2));let x=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new oe(p,x),_=new qi(-1,1,1,-1,0,1),M=null,C=null,d=!1,u,g=null,v=[],S=!1,T=performance.now();this.setSize=function(f,o){a.setSize(f,o),l!==null&&l.setSize(f,o),c!==null&&c.setSize(f,o);for(let y=0;y<v.length;y++){let w=v[y];w.setSize&&w.setSize(f,o)}},this.setEffects=function(f){v=f,S=v.length>0&&v[0].isRenderPass===!0;let o=a.width,y=a.height;v.length>0&&l===null&&(l=new sn(o,y,{type:gn,depthBuffer:!1,stencilBuffer:!1}),c=new sn(o,y,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&v.some(b=>b.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&h===null&&(h=new Ln(o,y),r===!0&&(h.format=$n,h.type=$i)),a.dispose(),a.depthTexture=w?h:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let b=0;b<v.length;b++){let L=v[b];L.setSize&&L.setSize(o,y),w&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(h)}},this.begin=function(f,o){if(d||f.toneMapping===Mn&&v.length===0)return!1;if(g=o,o!==null){let y=o.width,w=o.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return S===!1&&f.setRenderTarget(a),u=f.toneMapping,f.toneMapping=Mn,!0},this.hasRenderPass=function(){return S},this.end=function(f){f.toneMapping=u,d=!0;let o=performance.now(),y=(o-T)/1e3;T=o;let w=a,b=l;for(let L=0;L<v.length;L++){let D=v[L];D.enabled!==!1&&(D.render(f,b,w,y),D.needsSwap!==!1&&(w=b,b=b===l?c:l))}if(M!==f.outputColorSpace||C!==f.toneMapping){M=f.outputColorSpace,C=f.toneMapping,x.defines={},Yt.getTransfer(M)===re&&(x.defines.SRGB_TRANSFER="");let L=Mm[C];L&&(x.defines[L]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=w.texture,f.setRenderTarget(g),f.render(m,_),g=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),p.dispose(),x.dispose()}}var jh=new Ve,tu=new Ln(1,1),eu=new Ks(1),nu=new ki,iu=new ca,su=new $s,Lh=[],Dh=[],Nh=new Float32Array(16),Uh=new Float32Array(9),Fh=new Float32Array(4);function Cs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lh[s];if(r===void 0&&(r=new Float32Array(s),Lh[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bo(i,t){let e=Dh[t];e===void 0&&(e=new Int32Array(t),Dh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function Am(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Fh.set(n),i.uniformMatrix2fv(this.addr,!1,Fh),Oe(e,n)}}function Rm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Uh.set(n),i.uniformMatrix3fv(this.addr,!1,Uh),Oe(e,n)}}function Cm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Nh.set(n),i.uniformMatrix4fv(this.addr,!1,Nh),Oe(e,n)}}function Im(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function Nm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function Eo(i){return i.version===0&&(i.compareFunction=Ll,i.needsUpdate=!0),i}function Bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Eo(tu):r=jh,e.setTexture2D(t||r,s)}function zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||iu,s)}function km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Eo(eu):r=su,e.setTextureCube(t||r,s)}function Hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nu,s)}function Vm(i){switch(i){case 5126:return bm;case 35664:return Em;case 35665:return Tm;case 35666:return wm;case 35674:return Am;case 35675:return Rm;case 35676:return Cm;case 5124:case 35670:return Im;case 35667:case 35671:return Pm;case 35668:case 35672:return Lm;case 35669:case 35673:return Dm;case 5125:return Nm;case 36294:return Um;case 36295:return Fm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Hm}}function Gm(i,t){i.uniform1fv(this.addr,t)}function Wm(i,t){let e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function Xm(i,t){let e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function qm(i,t){let e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function Ym(i,t){let e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zm(i,t){let e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jm(i,t){let e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $m(i,t){i.uniform1iv(this.addr,t)}function Km(i,t){i.uniform2iv(this.addr,t)}function Qm(i,t){i.uniform3iv(this.addr,t)}function jm(i,t){i.uniform4iv(this.addr,t)}function tg(i,t){i.uniform1uiv(this.addr,t)}function eg(i,t){i.uniform2uiv(this.addr,t)}function ng(i,t){i.uniform3uiv(this.addr,t)}function ig(i,t){i.uniform4uiv(this.addr,t)}function sg(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Eo(tu):a=jh;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function rg(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||iu,r[a])}function ag(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Eo(eu):a=su;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function og(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nu,r[a])}function lg(i){switch(i){case 5126:return Gm;case 35664:return Wm;case 35665:return Xm;case 35666:return qm;case 35674:return Ym;case 35675:return Zm;case 35676:return Jm;case 5124:case 35670:return $m;case 35667:case 35671:return Km;case 35668:case 35672:return Qm;case 35669:case 35673:return jm;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}var Gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vm(e.type)}},Wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lg(e.type)}},Xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Oh(i,t){i.seq.push(t),i.map[t.id]=t}function cg(i,t,e){let n=i.name,s=n.length;for(kl.lastIndex=0;;){let r=kl.exec(n),a=kl.lastIndex,l=r[1],c=r[2]==="]",h=r[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===s){Oh(e,h===void 0?new Gl(l,i,t):new Wl(l,i,t));break}else{let x=e.map[l];x===void 0&&(x=new Xl(l),Oh(e,x)),e=x}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);cg(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Bh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hg=37297,ug=0;function dg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var zh=new Ot;function fg(i){Yt._getMatrix(zh,Yt.workingColorSpace,i);let t=`mat3( ${zh.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case Ws:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function kh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dg(i.getShaderSource(t),l)}else return r}function pg(i,t){let e=fg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mg={[gl]:"Linear",[xl]:"Reinhard",[_l]:"Cineon",[vl]:"ACESFilmic",[Ml]:"AgX",[Sl]:"Neutral",[yl]:"Custom"};function gg(i,t){let e=mg[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vo=new Y;function xg(){Yt.getLuminanceCoefficients(vo);let i=vo.x.toFixed(4),t=vo.y.toFixed(4),e=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function vg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function xr(i){return i!==""}function Hh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(Mg,Sg)}function Sg(i,t){let e=Vt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ql(e)}var bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(i){return i.replace(bg,Eg)}function Eg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Tg={[rr]:"SHADOWMAP_TYPE_PCF",[bs]:"SHADOWMAP_TYPE_VSM"};function wg(i){return Tg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ag={[wi]:"ENVMAP_MODE_REFRACTION"};function Rg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ag[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cg={[ml]:"ENVMAP_BLENDING_MULTIPLY",[lh]:"ENVMAP_BLENDING_MIX",[ch]:"ENVMAP_BLENDING_ADD"};function Ig(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cg[i.combine]||"ENVMAP_BLENDING_NONE"}function Pg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=wg(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Rg(e),x=Ig(e),m=_g(e),_=vg(r),M=s.createProgram(),C,d,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(C=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(xr).join(`
`),C.length>0&&(C+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(xr).join(`
`),d.length>0&&(d+=`
`)):(C=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),d=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMap?"#define "+x:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mn?"#define TONE_MAPPING":"",e.toneMapping!==Mn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Mn?gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,pg("linearToOutputTexel",e.outputColorSpace),xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),a=ql(a),a=Hh(a,e),a=Vh(a,e),l=ql(l),l=Hh(l,e),l=Vh(l,e),a=Gh(a),l=Gh(l),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,C=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,d=["#define varying in",e.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let g=u+C+a,v=u+d+l,S=Bh(s,s.VERTEX_SHADER,g),T=Bh(s,s.FRAGMENT_SHADER,v);s.attachShader(M,S),s.attachShader(M,T),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function f(b){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(M)||"",D=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(T)||"",I=L.trim(),U=D.trim(),F=P.trim(),k=!0,B=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,S,T);else{let V=kh(s,S,"vertex"),J=kh(s,T,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+V+`
`+J)}else I!==""?Ut("WebGLProgram: Program Info Log:",I):(U===""||F==="")&&(B=!1);B&&(b.diagnostics={runnable:k,programLog:I,vertexShader:{log:U,prefix:C},fragmentShader:{log:F,prefix:d}})}s.deleteShader(S),s.deleteShader(T),o=new ws(s,M),y=yg(s,M)}let o;this.getUniforms=function(){return o===void 0&&f(this),o};let y;this.getAttributes=function(){return y===void 0&&f(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(M,hg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=S,this.fragmentShader=T,this}var Lg=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zl(t),e.set(t,n)),n}},Zl=class{constructor(t){this.id=Lg++,this.code=t,this.usedTimes=0}};function Dg(i){return i===Ai||i===dr||i===fr}function Ng(i,t,e,n,s,r){let a=new qs,l=new Yl,c=new Set,h=[],p=new Map,x=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(o){return c.add(o),o===0?"uv":`uv${o}`}function M(o,y,w,b,L,D){let P=b.fog,I=L.geometry,U=o.isMeshStandardMaterial||o.isMeshLambertMaterial||o.isMeshPhongMaterial?b.environment:null,F=o.isMeshStandardMaterial||o.isMeshLambertMaterial&&!o.envMap||o.isMeshPhongMaterial&&!o.envMap,k=t.get(o.envMap||U,F),B=m[o.type],V=n.precision;o.precision!==null&&(V=n.getMaxPrecision(o.precision),V!==o.precision&&Ut("WebGLProgram.getParameters:",o.precision,"not supported, using",V,"instead."));let J=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,it=J!==void 0?J.length:0,ut=0;I.morphAttributes.position!==void 0&&(ut=1),I.morphAttributes.normal!==void 0&&(ut=2),I.morphAttributes.color!==void 0&&(ut=3);let bt,Q,lt,St;if(B){let gt=Qn[B];bt=gt.vertexShader,Q=gt.fragmentShader}else{bt=o.vertexShader,Q=o.fragmentShader;let gt=l.getVertexShaderStage(o),Gt=l.getFragmentShaderStage(o);l.update(o,gt,Gt),lt=gt.id,St=Gt.id}let Ct=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Pt=L.isInstancedMesh===!0,be=L.isBatchedMesh===!0,It=!!o.map,Kt=!!o.matcap,ie=!!k,zt=ie&&k.isPMREMTexture===!0,le=!!o.aoMap,ce=!!o.lightMap,We=!!o.bumpMap&&o.wireframe===!1,he=!!o.normalMap,Xe=!!o.displacementMap,Ce=!!o.emissiveMap,He=!!o.metalnessMap,qe=!!o.roughnessMap,Ye=o.anisotropy>0,H=o.clearcoat>0,rn=o.diffuseRoughness>0,se=o.dispersion>0,ue=o.retroreflectivity>0,mt=o.iridescence>0,Ee=o.sheen>0,z=o.transmission>0,X=Ye&&!!o.anisotropyMap,R=H&&!!o.clearcoatMap,E=H&&!!o.clearcoatNormalMap,W=H&&!!o.clearcoatRoughnessMap,at=rn&&!!o.diffuseRoughnessMap,et=mt&&!!o.iridescenceMap,ct=mt&&!!o.iridescenceThicknessMap,ft=Ee&&!!o.sheenColorMap,j=Ee&&!!o.sheenRoughnessMap,tt=!!o.specularMap,dt=!!o.specularColorMap,G=!!o.specularIntensityMap,N=z&&!!o.transmissionMap,$=z&&!!o.thicknessMap,st=!!o.gradientMap,ot=!!o.alphaMap,ht=o.alphaTest>0,pt=!!o.alphaHash,Et=!!o.extensions,rt=Mn;o.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(rt=i.toneMapping);let Ft=zt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,At={shaderID:B,shaderType:o.type,shaderName:o.name,vertexShader:bt,fragmentShader:Q,defines:o.defines,customVertexShaderID:lt,customFragmentShaderID:St,isRawShaderMaterial:o.isRawShaderMaterial===!0,glslVersion:o.glslVersion,precision:V,batching:be,batchingColor:be&&L._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&L.instanceColor!==null,instancingMorph:Pt&&L.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!o.alphaToCoverage,map:It,matcap:Kt,envMap:ie,envMapMode:ie&&k.mapping,envMapPMREM:zt,envMapMaxLod:zt?Ft.length-1:null,envMapSize:zt?Ft[0].width:null,aoMap:le,lightMap:ce,bumpMap:We,normalMap:he,displacementMap:Xe,emissiveMap:Ce,normalMapObjectSpace:he&&o.normalMapType===dh,normalMapTangentSpace:he&&o.normalMapType===go,packedNormalMap:he&&o.normalMapType===go&&Dg(o.normalMap.format),metalnessMap:He,roughnessMap:qe,anisotropy:Ye,anisotropyMap:X,clearcoat:H,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:rn,diffuseRoughnessMap:at,dispersion:se,retroreflection:ue,iridescence:mt,iridescenceMap:et,iridescenceThicknessMap:ct,sheen:Ee,sheenColorMap:ft,sheenRoughnessMap:j,specularMap:tt,specularColorMap:dt,specularIntensityMap:G,transmission:z,transmissionMap:N,thicknessMap:$,gradientMap:st,opaque:o.transparent===!1&&o.blending===Es&&o.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:pt,combine:o.combine,mapUv:It&&_(o.map.channel),aoMapUv:le&&_(o.aoMap.channel),lightMapUv:ce&&_(o.lightMap.channel),bumpMapUv:We&&_(o.bumpMap.channel),normalMapUv:he&&_(o.normalMap.channel),displacementMapUv:Xe&&_(o.displacementMap.channel),emissiveMapUv:Ce&&_(o.emissiveMap.channel),metalnessMapUv:He&&_(o.metalnessMap.channel),roughnessMapUv:qe&&_(o.roughnessMap.channel),anisotropyMapUv:X&&_(o.anisotropyMap.channel),clearcoatMapUv:R&&_(o.clearcoatMap.channel),clearcoatNormalMapUv:E&&_(o.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&_(o.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&_(o.diffuseRoughnessMap.channel),iridescenceMapUv:et&&_(o.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&_(o.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&_(o.sheenColorMap.channel),sheenRoughnessMapUv:j&&_(o.sheenRoughnessMap.channel),specularMapUv:tt&&_(o.specularMap.channel),specularColorMapUv:dt&&_(o.specularColorMap.channel),specularIntensityMapUv:G&&_(o.specularIntensityMap.channel),transmissionMapUv:N&&_(o.transmissionMap.channel),thicknessMapUv:$&&_(o.thicknessMap.channel),alphaMapUv:ot&&_(o.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(he||Ye),vertexNormals:!!I.attributes.normal,vertexColors:o.vertexColors,vertexAlphas:o.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(It||ot),fog:!!P,useFog:o.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:o.wireframe===!1&&(o.flatShading===!0||I.attributes.normal===void 0&&he===!1&&(o.isMeshLambertMaterial||o.isMeshPhongMaterial||o.isMeshStandardMaterial||o.isMeshPhysicalMaterial)),sizeAttenuation:o.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:vt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ut,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:o.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:It&&o.map.isVideoTexture===!0&&Yt.getTransfer(o.map.colorSpace)===re,decodeVideoTextureEmissive:Ce&&o.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(o.emissiveMap.colorSpace)===re,premultipliedAlpha:o.premultipliedAlpha,doubleSided:o.side===Se,flipSided:o.side===Ue,useDepthPacking:o.depthPacking>=0,depthPacking:o.depthPacking||0,index0AttributeName:o.index0AttributeName,extensionClipCullDistance:Et&&o.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&o.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:o.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function C(o){let y=[];if(o.shaderID?y.push(o.shaderID):(y.push(o.customVertexShaderID),y.push(o.customFragmentShaderID)),o.defines!==void 0)for(let w in o.defines)y.push(w),y.push(o.defines[w]);return o.isRawShaderMaterial===!1&&(d(y,o),u(y,o)),y.push(o.customProgramCacheKey),y.join()}function d(o,y){o.push(y.precision),o.push(y.outputColorSpace),o.push(y.envMapMode),o.push(y.envMapPMREM),o.push(y.envMapMaxLod),o.push(y.envMapSize),o.push(y.mapUv),o.push(y.alphaMapUv),o.push(y.lightMapUv),o.push(y.aoMapUv),o.push(y.bumpMapUv),o.push(y.normalMapUv),o.push(y.displacementMapUv),o.push(y.emissiveMapUv),o.push(y.metalnessMapUv),o.push(y.roughnessMapUv),o.push(y.anisotropyMapUv),o.push(y.clearcoatMapUv),o.push(y.clearcoatNormalMapUv),o.push(y.clearcoatRoughnessMapUv),o.push(y.diffuseRoughnessMapUv),o.push(y.iridescenceMapUv),o.push(y.iridescenceThicknessMapUv),o.push(y.sheenColorMapUv),o.push(y.sheenRoughnessMapUv),o.push(y.specularMapUv),o.push(y.specularColorMapUv),o.push(y.specularIntensityMapUv),o.push(y.transmissionMapUv),o.push(y.thicknessMapUv),o.push(y.combine),o.push(y.fogExp2),o.push(y.sizeAttenuation),o.push(y.morphTargetsCount),o.push(y.numSunLights),o.push(y.numDirLights),o.push(y.numPointLights),o.push(y.numSpotLights),o.push(y.numSpotLightMaps),o.push(y.numHemiLights),o.push(y.numRectAreaLights),o.push(y.numSunLightShadows),o.push(y.numDirLightShadows),o.push(y.numPointLightShadows),o.push(y.numSpotLightShadows),o.push(y.numSpotLightShadowsWithMaps),o.push(y.numLightProbeGrids),o.push(y.shadowMapType),o.push(y.toneMapping),o.push(y.numClippingPlanes),o.push(y.numClipIntersection),o.push(y.depthPacking)}function u(o,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),o.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),o.push(a.mask)}function g(o){let y=m[o.type],w;if(y){let b=Qn[y];w=Th.clone(b.uniforms)}else w=o.uniforms;return w}function v(o,y){let w=p.get(y);return w!==void 0?++w.usedTimes:(w=new Pg(i,y,o,s),h.push(w),p.set(y,w)),w}function S(o){if(--o.usedTimes===0){let y=h.indexOf(o);h[y]=h[h.length-1],h.pop(),p.delete(o.cacheKey),o.destroy()}}function T(o){l.remove(o)}function f(){l.dispose()}return{getParameters:M,getProgramCacheKey:C,getUniforms:g,acquireProgram:v,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:f}}function Ug(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Xh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(m){let _=0;return m.isInstancedMesh&&(_+=2),m.isSkinnedMesh&&(_+=1),_}function l(m,_,M,C,d,u){let g=i[t];return g===void 0?(g={id:m.id,object:m,geometry:_,material:M,materialVariant:a(m),groupOrder:C,renderOrder:m.renderOrder,z:d,group:u},i[t]=g):(g.id=m.id,g.object=m,g.geometry=_,g.material=M,g.materialVariant=a(m),g.groupOrder=C,g.renderOrder=m.renderOrder,g.z=d,g.group=u),t++,g}function c(m,_,M,C,d,u,g){g.reversedDepth===!0&&(d=-d);let v=l(m,_,M,C,d,u);M.transmission>0?n.push(v):M.transparent===!0?s.push(v):e.push(v)}function h(m,_,M,C,d,u){let g=l(m,_,M,C,d,u);M.transmission>0?n.unshift(g):M.transparent===!0?s.unshift(g):e.unshift(g)}function p(m,_){e.length>1&&e.sort(m||Fg),n.length>1&&n.sort(_||Xh),s.length>1&&s.sort(_||Xh)}function x(){for(let m=t,_=i.length;m<_;m++){let M=i[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:x,sort:p}}function Og(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new qh,i.set(n,[a])):s>=r.length?(a=new qh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Y,color:new Ht};break;case"SpotLight":e={position:new Y,direction:new Y,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Y,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Y,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[t.id]=e,e}}}function zg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var kg=0;function Hg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vg(i){let t=new Bg,e=zg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new Wt,a=new Wt;function l(h){let p=0,x=0,m=0,_=0,M=0,C=0,d=0,u=0,g=0,v=0,S=0,T=0,f=0,o=0,y=0,w=0;h.sort(Hg);for(let L=0,D=h.length;L<D;L++){let P=h[L],I=P.color,U=P.intensity,F=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ai?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)p+=I.r*U,x+=I.g*U,m+=I.b*U;else if(P.isSunLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,J=e.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[M]=J,n.sunShadowMap[M]=k;let it=V.getViewportCount();for(let ut=0;ut<it;ut++)n.sunShadowMatrix[C+ut]=V.getMatrix(ut),n.sunShadowCascade[C+ut]=V._cascadeData[ut];C+=it,M++}n.sun[_]=B,_++}else if(P.isDirectionalLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,J=e.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=P.shadow.matrix,T++}n.directional[d]=B,d++}else if(P.isSpotLight){let B=t.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(I).multiplyScalar(U),B.distance=F,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[g]=B;let V=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,V.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[g]=V.matrix,P.castShadow){let J=e.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[g]=J,n.spotShadowMap[g]=k,o++}g++}else if(P.isRectAreaLight){let B=t.get(P);B.color.copy(I).multiplyScalar(U),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[v]=B,v++}else if(P.isPointLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let V=P.shadow,J=e.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[u]=J,n.pointShadowMap[u]=k,n.pointShadowMatrix[u]=P.shadow.matrix,f++}n.point[u]=B,u++}else if(P.isHemisphereLight){let B=t.get(P);B.skyColor.copy(P.color).multiplyScalar(U),B.groundColor.copy(P.groundColor).multiplyScalar(U),n.hemi[S]=B,S++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=x,n.ambient[2]=m;let b=n.hash;(b.sunLength!==_||b.directionalLength!==d||b.pointLength!==u||b.spotLength!==g||b.rectAreaLength!==v||b.hemiLength!==S||b.numSunShadows!==M||b.numDirectionalShadows!==T||b.numPointShadows!==f||b.numSpotShadows!==o||b.numSpotMaps!==y)&&(n.sun.length=_,n.directional.length=d,n.spot.length=g,n.rectArea.length=v,n.point.length=u,n.hemi.length=S,n.sunShadow.length=M,n.sunShadowMap.length=M,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=f,n.pointShadowMap.length=f,n.pointShadowMatrix.length=f,n.spotShadow.length=o,n.spotShadowMap.length=o,n.spotLightMatrix.length=o+y-w,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=w,b.sunLength=_,b.directionalLength=d,b.pointLength=u,b.spotLength=g,b.rectAreaLength=v,b.hemiLength=S,b.numSunShadows=M,b.numDirectionalShadows=T,b.numPointShadows=f,b.numSpotShadows=o,b.numSpotMaps=y,n.version=kg++)}function c(h,p){let x=0,m=0,_=0,M=0,C=0,d=0,u=p.matrixWorldInverse;for(let g=0,v=h.length;g<v;g++){let S=h[g];if(S.isSunLight){let T=n.sun[x];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(u),x++}else if(S.isDirectionalLight){let T=n.directional[m];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),m++}else if(S.isSpotLight){let T=n.spot[M];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(u),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),M++}else if(S.isRectAreaLight){let T=n.rectArea[C];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(u),a.identity(),r.copy(S.matrixWorld),r.premultiply(u),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),C++}else if(S.isPointLight){let T=n.point[_];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(u),_++}else if(S.isHemisphereLight){let T=n.hemi[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(u),d++}}}return{setup:l,setupView:c,state:n}}function Yh(i){let t=new Vg(i),e=[],n=[],s=[];function r(x){p.camera=x,e.length=0,n.length=0,s.length=0}function a(x){x.isLightProbeGrid?s.push(x):e.push(x)}function l(x){n.push(x)}function c(){t.setup(e),s.sort((x,m)=>x.priority-m.priority||x.id-m.id)}function h(x){t.setupView(e,x)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l}}function Gg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Yh(i),t.set(s,[l])):r>=a.length?(l=new Yh(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`,qg=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Yg=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Zh=new Wt,gr=new Y,Hl=new Y;function Zg(i,t,e){let n=new yi,s=new kt,r=new kt,a=new xe,l=new pa,c=new ma,h={},p=e.maxTextureSize,x={[Jn]:Ue,[Ue]:Jn,[Se]:Se},m=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),_=m.clone();_.defines.HORIZONTAL_PASS=1;let M=new Me;M.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new oe(M,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let u=this.type;this.render=function(f,o,y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||f.length===0)return;this.type===Xc&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let w=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Yi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=u!==this.type;P&&o.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(U=>U.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,U=f.length;I<U;I++){let F=f[I],k=F.shadow;if(k===void 0){Ut("WebGLShadowMap:",F,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let B=k.getFrameExtents();s.multiply(B),r.copy(k.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/B.x),s.x=r.x*B.x,k.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/B.y),s.y=r.y*B.y,k.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===bs){if(F.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new sn(s.x,s.y,{format:Ai,type:gn,minFilter:we,magFilter:we,generateMipmaps:!1}),k.map.texture.name=F.name+".shadowMap",k.map.depthTexture=new Ln(s.x,s.y,mn),k.map.depthTexture.name=F.name+".shadowMapDepth",k.map.depthTexture.format=Wn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ge,k.map.depthTexture.magFilter=ge}else F.isPointLight?(k.map=new _r(s.x),k.map.depthTexture=new Ks(s.x,pn)):(k.map=new sn(s.x,s.y),k.map.depthTexture=new Ln(s.x,s.y,pn)),k.map.depthTexture.name=F.name+".shadowMap",k.map.depthTexture.format=Wn,this.type===rr?(k.map.depthTexture.compareFunction=V?Pl:pr,k.map.depthTexture.minFilter=we,k.map.depthTexture.magFilter=we):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=ge,k.map.depthTexture.magFilter=ge);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();F.isPointLight!==!0&&k.updateMatrices(F,y);let it=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let ut=0;ut<J;ut++){let bt=k.getCamera(ut);if(F.isPointLight){let Q=k.camera,lt=k.matrix,St=F.distance||Q.far;St!==Q.far&&(Q.far=St,Q.updateProjectionMatrix()),gr.setFromMatrixPosition(F.matrixWorld),Q.position.copy(gr),Hl.copy(Q.position),Hl.add(qg[ut]),Q.up.copy(Yg[ut]),Q.lookAt(Hl),Q.updateMatrixWorld(),lt.makeTranslation(-gr.x,-gr.y,-gr.z),Zh.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Zh,Q.coordinateSystem,Q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(k.map),i.clear());let Q=k.getViewport(ut);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),D.viewport(a)}n=k.getFrustum(ut),S(o,y,bt,F,it,this.type)}k.isPointLightShadow!==!0&&this.type===bs&&g(k,y),k.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(w,b,L)};function g(f,o){let y=t.update(C);m.defines.VSM_SAMPLES!==f.blurSamples&&(m.defines.VSM_SAMPLES=f.blurSamples,_.defines.VSM_SAMPLES=f.blurSamples,m.needsUpdate=!0,_.needsUpdate=!0),f.mapPass===null?f.mapPass=new sn(s.x,s.y,{format:Ai,type:gn}):(f.mapPass.width!==f.map.width||f.mapPass.height!==f.map.height)&&f.mapPass.setSize(f.map.width,f.map.height),m.uniforms.shadow_pass.value=f.map.depthTexture,m.uniforms.resolution.value.set(f.map.width,f.map.height),m.uniforms.radius.value=f.radius,i.setRenderTarget(f.mapPass),i.clear(),i.renderBufferDirect(o,null,y,m,C,null),_.uniforms.shadow_pass.value=f.mapPass.texture,_.uniforms.resolution.value.set(f.map.width,f.map.height),_.uniforms.radius.value=f.radius,i.setRenderTarget(f.map),i.clear(),i.renderBufferDirect(o,null,y,_,C,null)}function v(f,o,y,w){let b=null,L=y.isPointLight===!0?f.customDistanceMaterial:f.customDepthMaterial;if(L!==void 0)b=L;else if(b=y.isPointLight===!0?c:l,i.localClippingEnabled&&o.clipShadows===!0&&Array.isArray(o.clippingPlanes)&&o.clippingPlanes.length!==0||o.displacementMap&&o.displacementScale!==0||o.alphaMap&&o.alphaTest>0||o.map&&o.alphaTest>0||o.alphaToCoverage===!0){let D=b.uuid,P=o.uuid,I=h[D];I===void 0&&(I={},h[D]=I);let U=I[P];U===void 0&&(U=b.clone(),I[P]=U,o.addEventListener("dispose",T)),b=U}if(b.visible=o.visible,b.wireframe=o.wireframe,w===bs?b.side=o.shadowSide!==null?o.shadowSide:o.side:b.side=o.shadowSide!==null?o.shadowSide:x[o.side],b.alphaMap=o.alphaMap,b.alphaTest=o.alphaToCoverage===!0?.5:o.alphaTest,b.map=o.map,b.clipShadows=o.clipShadows,b.clippingPlanes=o.clippingPlanes,b.clipIntersection=o.clipIntersection,b.displacementMap=o.displacementMap,b.displacementScale=o.displacementScale,b.displacementBias=o.displacementBias,b.wireframeLinewidth=o.wireframeLinewidth,b.linewidth=o.linewidth,y.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=y}return b}function S(f,o,y,w,b,L){if(f.visible===!1)return;if(f.layers.test(b)&&(f.isMesh||f.isLine||f.isPoints)&&(f.castShadow||f.receiveShadow&&L===bs)&&(!f.frustumCulled||f.intersectsFrustum(n))){f.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,f.matrixWorld);let I=t.update(f),U=f.material;if(Array.isArray(U)){let F=I.groups;for(let k=0,B=F.length;k<B;k++){let V=F[k],J=U[V.materialIndex];if(J&&J.visible){let it=v(f,J,w,L);f.onBeforeShadow(i,f,o,y,I,it,V),i.renderBufferDirect(y,null,I,it,f,V),f.onAfterShadow(i,f,o,y,I,it,V)}}}else if(U.visible){let F=v(f,U,w,L);f.onBeforeShadow(i,f,o,y,I,F,null),i.renderBufferDirect(y,null,I,F,f,null),f.onAfterShadow(i,f,o,y,I,F,null)}}let P=f.children;for(let I=0,U=P.length;I<U;I++)S(P[I],o,y,w,b,L)}function T(f){f.target.removeEventListener("dispose",T);for(let y in h){let w=h[y],b=f.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}function Jg(i,t){function e(){let N=!1,$=new xe,st=null,ot=new xe(0,0,0,0);return{setMask:function(ht){st!==ht&&!N&&(i.colorMask(ht,ht,ht,ht),st=ht)},setLocked:function(ht){N=ht},setClear:function(ht,pt,Et,rt,Ft){Ft===!0&&(ht*=rt,pt*=rt,Et*=rt),$.set(ht,pt,Et,rt),ot.equals($)===!1&&(i.clearColor(ht,pt,Et,rt),ot.copy($))},reset:function(){N=!1,st=null,ot.set(-1,0,0,0)}}}function n(){let N=!1,$=!1,st=null,ot=null,ht=null;return{setReversed:function(pt){if($!==pt){let Et=t.get("EXT_clip_control");pt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),$=pt;let rt=ht;ht=null,this.setClear(rt)}},getReversed:function(){return $},setTest:function(pt){pt?vt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(pt){st!==pt&&!N&&(i.depthMask(pt),st=pt)},setFunc:function(pt){if($&&(pt=bh[pt]),ot!==pt){switch(pt){case Kr:i.depthFunc(i.NEVER);break;case Qr:i.depthFunc(i.ALWAYS);break;case jr:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case ta:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=pt}},setLocked:function(pt){N=pt},setClear:function(pt){ht!==pt&&(ht=pt,$&&(pt=1-pt),i.clearDepth(pt))},reset:function(){N=!1,st=null,ot=null,ht=null,$=!1}}}function s(){let N=!1,$=null,st=null,ot=null,ht=null,pt=null,Et=null,rt=null,Ft=null;return{setTest:function(At){N||(At?vt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(At){$!==At&&!N&&(i.stencilMask(At),$=At)},setFunc:function(At,gt,Gt){(st!==At||ot!==gt||ht!==Gt)&&(i.stencilFunc(At,gt,Gt),st=At,ot=gt,ht=Gt)},setOp:function(At,gt,Gt){(pt!==At||Et!==gt||rt!==Gt)&&(i.stencilOp(At,gt,Gt),pt=At,Et=gt,rt=Gt)},setLocked:function(At){N=At},setClear:function(At){Ft!==At&&(i.clearStencil(At),Ft=At)},reset:function(){N=!1,$=null,st=null,ot=null,ht=null,pt=null,Et=null,rt=null,Ft=null}}}let r=new e,a=new n,l=new s,c={},h=new WeakMap,p={},x={},m={},_=new WeakMap,M=[],C=null,d=!1,u=null,g=null,v=null,S=null,T=null,f=null,o=null,y=new Ht(0,0,0),w=0,b=!1,L=null,D=null,P=null,I=null,U=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,B=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=B>=1):V.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=B>=2);let J=null,it={},ut=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),Q=new xe().fromArray(ut),lt=new xe().fromArray(bt);function St(N,$,st,ot){let ht=new Uint8Array(4),pt=i.createTexture();i.bindTexture(N,pt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<st;Et++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D($+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return pt}let Ct={};Ct[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),vt(i.DEPTH_TEST),a.setFunc(xs),he(!1),Xe(hl),vt(i.CULL_FACE),ce(Yi);function vt(N){p[N]!==!0&&(i.enable(N),p[N]=!0)}function Pt(N){p[N]!==!1&&(i.disable(N),p[N]=!1)}function be(N,$){return N===i.FRAMEBUFFER?m[i.DRAW_FRAMEBUFFER]===$&&m[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),m[i.DRAW_FRAMEBUFFER]=$,m[i.READ_FRAMEBUFFER]=$,!0):m[N]===$?!1:(i.bindFramebuffer(N,$),m[N]=$,!0)}function It(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),m[N]||null}function Kt(N,$){let st=M,ot=!1;if(N){st=_.get($),st===void 0&&(st=[],_.set($,st));let ht=N.textures;if(st.length!==ht.length||st[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Et=ht.length;pt<Et;pt++)st[pt]=i.COLOR_ATTACHMENT0+pt;st.length=ht.length,ot=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ot=!0);ot&&i.drawBuffers(st)}function ie(N){return C!==N?(i.useProgram(N),C=N,!0):!1}let zt={[Zi]:i.FUNC_ADD,[qc]:i.FUNC_SUBTRACT,[Yc]:i.FUNC_REVERSE_SUBTRACT};zt[Zc]=i.MIN,zt[Jc]=i.MAX;let le={[$c]:i.ZERO,[Ia]:i.ONE,[Kc]:i.SRC_COLOR,[pl]:i.SRC_ALPHA,[ih]:i.SRC_ALPHA_SATURATE,[eh]:i.DST_COLOR,[jc]:i.DST_ALPHA,[Qc]:i.ONE_MINUS_SRC_COLOR,[ar]:i.ONE_MINUS_SRC_ALPHA,[nh]:i.ONE_MINUS_DST_COLOR,[th]:i.ONE_MINUS_DST_ALPHA,[sh]:i.CONSTANT_COLOR,[rh]:i.ONE_MINUS_CONSTANT_COLOR,[ah]:i.CONSTANT_ALPHA,[oh]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(N,$,st,ot,ht,pt,Et,rt,Ft,At){if(N===Yi){d===!0&&(Pt(i.BLEND),d=!1);return}if(d===!1&&(vt(i.BLEND),d=!0),N!==Ca){if(N!==u||At!==b){if((g!==Zi||T!==Zi)&&(i.blendEquation(i.FUNC_ADD),g=Zi,T=Zi),At)switch(N){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFunc(i.ONE,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Dt("WebGLState: Invalid blending: ",N);break}else switch(N){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ul:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dl:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fl:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",N);break}v=null,S=null,f=null,o=null,y.set(0,0,0),w=0,u=N,b=At}return}ht=ht||$,pt=pt||st,Et=Et||ot,($!==g||ht!==T)&&(i.blendEquationSeparate(zt[$],zt[ht]),g=$,T=ht),(st!==v||ot!==S||pt!==f||Et!==o)&&(i.blendFuncSeparate(le[st],le[ot],le[pt],le[Et]),v=st,S=ot,f=pt,o=Et),(rt.equals(y)===!1||Ft!==w)&&(i.blendColor(rt.r,rt.g,rt.b,Ft),y.copy(rt),w=Ft),u=N,b=!1}function We(N,$){N.side===Se?Pt(i.CULL_FACE):vt(i.CULL_FACE);let st=N.side===Ue;$&&(st=!st),he(st),N.blending===Es&&N.transparent===!1?ce(Yi):ce(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ot=N.stencilWrite;l.setTest(ot),ot&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),He(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(N){L!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),L=N)}function Xe(N){N!==Gc?(vt(i.CULL_FACE),N!==D&&(N===hl?i.cullFace(i.BACK):N===Wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),D=N}function Ce(N){N!==P&&(k&&i.lineWidth(N),P=N)}function He(N,$,st){N?(vt(i.POLYGON_OFFSET_FILL),(I!==$||U!==st)&&(I=$,U=st,a.getReversed()&&($=-$,st=-st),i.polygonOffset($,st))):Pt(i.POLYGON_OFFSET_FILL)}function qe(N){N?vt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function Ye(N){N===void 0&&(N=i.TEXTURE0+F-1),J!==N&&(i.activeTexture(N),J=N)}function H(N,$,st){st===void 0&&(J===null?st=i.TEXTURE0+F-1:st=J);let ot=it[st];ot===void 0&&(ot={type:void 0,texture:void 0},it[st]=ot),(ot.type!==N||ot.texture!==$)&&(J!==st&&(i.activeTexture(st),J=st),i.bindTexture(N,$||Ct[N]),ot.type=N,ot.texture=$)}function rn(){let N=it[J];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function ue(){try{i.compressedTexImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function mt(){try{i.texSubImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function Ee(){try{i.texSubImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function z(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function X(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function R(){try{i.texStorage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){Dt("WebGLState:",N)}}function at(){try{i.texImage3D(...arguments)}catch(N){Dt("WebGLState:",N)}}function et(N){return x[N]!==void 0?x[N]:i.getParameter(N)}function ct(N,$){x[N]!==$&&(i.pixelStorei(N,$),x[N]=$)}function ft(N){Q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function j(N){lt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),lt.copy(N))}function tt(N,$){let st=h.get($);st===void 0&&(st=new WeakMap,h.set($,st));let ot=st.get(N);ot===void 0&&(ot=i.getUniformBlockIndex($,N.name),i.uniformBlockBinding($,ot,ot),st.set(N,ot))}function dt(N,$,st){let ht=h.get($).get(N);c[ht]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,ht,st),c[ht]=st)}function G(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},x={},J=null,it={},m={},c={},_=new WeakMap,M=[],C=null,d=!1,u=null,g=null,v=null,S=null,T=null,f=null,o=null,y=new Ht(0,0,0),w=0,b=!1,L=null,D=null,P=null,I=null,U=null,Q.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:vt,disable:Pt,bindFramebuffer:be,getBoundFramebuffer:It,drawBuffers:Kt,useProgram:ie,setBlending:ce,setMaterial:We,setFlipSided:he,setCullFace:Xe,setLineWidth:Ce,setPolygonOffset:He,setScissorTest:qe,activeTexture:Ye,bindTexture:H,unbindTexture:rn,compressedTexImage2D:se,compressedTexImage3D:ue,texImage2D:W,texImage3D:at,pixelStorei:ct,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:dt,texStorage2D:R,texStorage3D:E,texSubImage2D:mt,texSubImage3D:Ee,compressedTexSubImage2D:z,compressedTexSubImage3D:X,scissor:ft,viewport:j,reset:G}}function $g(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new kt,p=new WeakMap,x=new Set,m,_=new WeakMap,M=new Set,C=new FinalizationRegistry(R=>M.delete(R)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(R,E){return d?new OffscreenCanvas(R,E):Xs("canvas")}function g(R,E,W){let at=1,et=X(R);if((et.width>W||et.height>W)&&(at=W/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ct=Math.floor(at*et.width),ft=Math.floor(at*et.height);m===void 0&&(m=u(ct,ft));let j=E?u(ct,ft):m;return j.width=ct,j.height=ft,j.getContext("2d").drawImage(R,0,0,ct,ft),Ut("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ct+"x"+ft+")."),j}else return"data"in R&&Ut("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function v(R){return R.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function S(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function f(R,E,W,at,et,ct=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ft;at&&(ft=t.get("EXT_texture_norm16"),ft||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=E;if(E===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8),W===i.UNSIGNED_SHORT&&ft&&(j=ft.R16_EXT),W===i.SHORT&&ft&&(j=ft.R16_SNORM_EXT)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),E===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8),W===i.UNSIGNED_SHORT&&ft&&(j=ft.RG16_EXT),W===i.SHORT&&ft&&(j=ft.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_SHORT&&ft&&(j=ft.RGB16_EXT),W===i.SHORT&&ft&&(j=ft.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),E===i.RGBA){let tt=ct?Ws:Yt.getTransfer(et);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=tt===re?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ft&&(j=ft.RGBA16_EXT),W===i.SHORT&&ft&&(j=ft.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function o(R,E){let W;return R?E===null||E===pn||E===$i?W=i.DEPTH24_STENCIL8:E===mn?W=i.DEPTH32F_STENCIL8:E===Ts&&(W=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===pn||E===$i?W=i.DEPTH_COMPONENT24:E===mn?W=i.DEPTH_COMPONENT32F:E===Ts&&(W=i.DEPTH_COMPONENT16),W}function y(R,E){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==ge&&R.minFilter!==we?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function w(R){let E=new WeakRef(R);n.get(R).__ref=E,M.add(E),C.register(R,E,E)}function b(R){let E=n.get(R).__ref;E!==void 0&&(M.delete(E),C.unregister(E))}function L(R){P(R.target)}function D(R){I(R.target)}function P(R){R.removeEventListener("dispose",L),b(R),F(R),R.isVideoTexture&&p.delete(R),R.isHTMLTexture&&x.delete(R)}function I(R){R.removeEventListener("dispose",D),b(R),B(R)}function U(){for(let R of M){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):P(E))}M.clear(),x.clear()}function F(R){let E=n.get(R);if(E.__webglInit===void 0)return;let W=R.source,at=_.get(W);if(at){let et=at[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&k(R),Object.keys(at).length===0&&_.delete(W)}n.remove(R)}function k(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let W=R.source,at=_.get(W);delete at[E.__cacheKey],a.memory.textures--}function B(R){let E=n.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&P(W),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(E.__webglFramebuffer[et]))for(let ct=0;ct<E.__webglFramebuffer[et].length;ct++)i.deleteFramebuffer(E.__webglFramebuffer[et][ct]);else i.deleteFramebuffer(E.__webglFramebuffer[et]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[et])}else{if(Array.isArray(E.__webglFramebuffer))for(let et=0;et<E.__webglFramebuffer.length;et++)i.deleteFramebuffer(E.__webglFramebuffer[et]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let et=0;et<E.__webglColorRenderbuffer.length;et++)E.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[et]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let at=R.textures;for(let et=0,ct=at.length;et<ct;et++){let ft=n.get(at[et]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(at[et])}n.remove(R)}let V=0;function J(){V=0}function it(){return V}function ut(R){V=R}function bt(){let R=V;return R>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,R}function Q(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function lt(R,E){let W=n.get(R);if(R.isVideoTexture&&Ee(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let at=R.image;if(at===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(W,R,E);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function St(R,E){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ce(W,R,E);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function Ct(R,E){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ce(W,R,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function vt(R,E){let W=n.get(R);if(R.version>0&&W.__version!==R.version){We(W,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let Pt={[xi]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[sa]:i.MIRRORED_REPEAT},be={[ge]:i.NEAREST,[Pa]:i.NEAREST_MIPMAP_NEAREST,[El]:i.NEAREST_MIPMAP_LINEAR,[we]:i.LINEAR,[hh]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},It={[ph]:i.NEVER,[Ll]:i.ALWAYS,[mh]:i.LESS,[pr]:i.LEQUAL,[gh]:i.EQUAL,[Pl]:i.GEQUAL,[xh]:i.GREATER,[_h]:i.NOTEQUAL};function Kt(R,E){let W=E.magFilter,at=E.minFilter;if(E.type===mn&&E.format!==Wn&&E.format!==$n&&t.has("OES_texture_float_linear")===!1&&((W!==ge||at!==ge&&at!==Pa)&&Gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=ge,at=at!==ge&&at!==we&&E.mipmaps.length>0?Pa:ge),i.texParameteri(R,i.TEXTURE_WRAP_S,Pt[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Pt[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Pt[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,be[W]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,be[at]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,It[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ge||E.minFilter!==El&&E.minFilter!==oi||E.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ie(R,E){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",L),w(E));let at=E.source,et=_.get(at);et===void 0&&(et={},_.set(at,et));let ct=Q(E);if(ct!==R.__cacheKey){et[ct]===void 0&&(et[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),et[ct].usedTimes++;let ft=et[R.__cacheKey];ft!==void 0&&(et[R.__cacheKey].usedTimes--,ft.usedTimes===0&&k(E)),R.__cacheKey=ct,R.__webglTexture=et[ct].texture}return W}function zt(R,E,W){return Math.floor(Math.floor(R/W)/E)}function le(R,E,W,at){let ct=R.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,at,E.data);else{ct.sort((G,N)=>G.start-N.start);let ft=0;for(let G=1;G<ct.length;G++){let N=ct[ft],$=ct[G],st=N.start+N.count,ot=zt($.start,E.width,4),ht=zt(N.start,E.width,4);$.start<=st+1&&ot===ht&&zt($.start+$.count-1,E.width,4)===ot?N.count=Math.max(N.count,$.start+$.count-N.start):(++ft,ct[ft]=$)}ct.length=ft+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let G=0,N=ct.length;G<N;G++){let $=ct[G],st=Math.floor($.start/4),ot=Math.ceil($.count/4),ht=st%E.width,pt=Math.floor(st/E.width),Et=ot,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt),e.texSubImage2D(i.TEXTURE_2D,0,ht,pt,Et,rt,W,at,E.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function ce(R,E,W){let at=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(at=i.TEXTURE_3D);let et=ie(R,E),ct=E.source;e.bindTexture(at,R.__webglTexture,i.TEXTURE0+W);let ft=n.get(ct);if(ct.version!==ft.__version||et===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let rt=Yt.getPrimaries(Yt.workingColorSpace),Ft=E.colorSpace===li?null:Yt.getPrimaries(E.colorSpace),At=E.colorSpace===li||rt===Ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let tt=g(E.image,!1,s.maxTextureSize);tt=z(E,tt);let dt=r.convert(E.format,E.colorSpace),G=r.convert(E.type),N=f(E.internalFormat,dt,G,E.normalized,E.colorSpace,E.isVideoTexture);Kt(at,E);let $,st=E.mipmaps,ot=E.isVideoTexture!==!0,ht=ft.__version===void 0||et===!0,pt=ct.dataReady,Et=y(E,tt);if(E.isDepthTexture)N=o(E.format===$n,E.type),ht&&(ot?e.texStorage2D(i.TEXTURE_2D,1,N,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,N,tt.width,tt.height,0,dt,G,null));else if(E.isDataTexture)if(st.length>0){ot&&ht&&e.texStorage2D(i.TEXTURE_2D,Et,N,st[0].width,st[0].height);for(let rt=0,Ft=st.length;rt<Ft;rt++)$=st[rt],ot?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,dt,G,$.data):e.texImage2D(i.TEXTURE_2D,rt,N,$.width,$.height,0,dt,G,$.data);E.generateMipmaps=!1}else ot?(ht&&e.texStorage2D(i.TEXTURE_2D,Et,N,tt.width,tt.height),pt&&le(E,tt,dt,G)):e.texImage2D(i.TEXTURE_2D,0,N,tt.width,tt.height,0,dt,G,tt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,N,st[0].width,st[0].height,tt.depth);for(let rt=0,Ft=st.length;rt<Ft;rt++)if($=st[rt],E.format!==xn)if(dt!==null)if(ot){if(pt)if(E.layerUpdates.size>0){let At=zl($.width,$.height,E.format,E.type);for(let gt of E.layerUpdates){let Gt=$.data.subarray(gt*At/$.data.BYTES_PER_ELEMENT,(gt+1)*At/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,gt,$.width,$.height,1,dt,Gt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,tt.depth,dt,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,N,$.width,$.height,tt.depth,0,$.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,tt.depth,dt,G,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,N,$.width,$.height,tt.depth,0,dt,G,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ot&&ht&&e.texStorage2D(i.TEXTURE_2D,Et,N,st[0].width,st[0].height);for(let rt=0,Ft=st.length;rt<Ft;rt++)$=st[rt],E.format!==xn?dt!==null?ot?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,dt,$.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,N,$.width,$.height,0,$.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,dt,G,$.data):e.texImage2D(i.TEXTURE_2D,rt,N,$.width,$.height,0,dt,G,$.data)}else if(E.isDataArrayTexture)if(ot){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,N,tt.width,tt.height,tt.depth),pt)if(E.layerUpdates.size>0){let rt=zl(tt.width,tt.height,E.format,E.type);for(let Ft of E.layerUpdates){let At=tt.data.subarray(Ft*rt/tt.data.BYTES_PER_ELEMENT,(Ft+1)*rt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ft,tt.width,tt.height,1,dt,G,At)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,dt,G,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,tt.width,tt.height,tt.depth,0,dt,G,tt.data);else if(E.isData3DTexture)ot?(ht&&e.texStorage3D(i.TEXTURE_3D,Et,N,tt.width,tt.height,tt.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,dt,G,tt.data)):e.texImage3D(i.TEXTURE_3D,0,N,tt.width,tt.height,tt.depth,0,dt,G,tt.data);else if(E.isFramebufferTexture){if(ht)if(ot)e.texStorage2D(i.TEXTURE_2D,Et,N,tt.width,tt.height);else{let rt=tt.width,Ft=tt.height;for(let At=0;At<Et;At++)e.texImage2D(i.TEXTURE_2D,At,N,rt,Ft,0,dt,G,null),rt>>=1,Ft>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==rt){rt.appendChild(tt),x.add(E),rt.onpaint=Gt=>{let Pe=Gt.changedElements;for(let Tn of x)Pe.includes(Tn.image)&&(Tn.needsUpdate=!0)},rt.requestPaint();return}let Ft;try{Ft=rt.getElementImageDefaultSize(tt)}catch(Gt){if(Gt.name!=="InvalidStateError")throw Gt;rt.requestPaint();return}let At=Math.ceil(Ft.width),gt=Math.ceil(Ft.height);if(At===0||gt===0)return;(ht||R.__width!==At||R.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=At,R.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:At,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(st.length>0){if(ot&&ht){let rt=X(st[0]);e.texStorage2D(i.TEXTURE_2D,Et,N,rt.width,rt.height)}for(let rt=0,Ft=st.length;rt<Ft;rt++)$=st[rt],ot?pt&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,dt,G,$):e.texImage2D(i.TEXTURE_2D,rt,N,dt,G,$);E.generateMipmaps=!1}else if(ot){if(ht){let rt=X(tt);e.texStorage2D(i.TEXTURE_2D,Et,N,rt.width,rt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,G,tt)}else e.texImage2D(i.TEXTURE_2D,0,N,dt,G,tt);v(E)&&E.mipmapsAutoUpdate===!0&&S(at),ft.__version=ct.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function We(R,E,W){if(E.image.length!==6)return;let at=ie(R,E),et=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let ct=n.get(et);if(et.version!==ct.__version||at===!0){e.activeTexture(i.TEXTURE0+W);let ft=Yt.getPrimaries(Yt.workingColorSpace),j=E.colorSpace===li?null:Yt.getPrimaries(E.colorSpace),tt=E.colorSpace===li||ft===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let dt=E.isCompressedTexture||E.image[0].isCompressedTexture,G=E.image[0]&&E.image[0].isDataTexture,N=[];for(let gt=0;gt<6;gt++)!dt&&!G?N[gt]=g(E.image[gt],!0,s.maxCubemapSize):N[gt]=G?E.image[gt].image:E.image[gt],N[gt]=z(E,N[gt]);let $=N[0],st=r.convert(E.format,E.colorSpace),ot=r.convert(E.type),ht=f(E.internalFormat,st,ot,E.normalized,E.colorSpace),pt=E.isVideoTexture!==!0,Et=ct.__version===void 0||at===!0,rt=et.dataReady,Ft=y(E,$);Kt(i.TEXTURE_CUBE_MAP,E);let At;if(E.isDepthTexture){if(ht=o(E.format===$n,E.type),Et)if(pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ht,$.width,$.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ht,$.width,$.height,0,st,ot,null)}else if(dt){pt&&Et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ht,$.width,$.height);for(let gt=0;gt<6;gt++){At=N[gt].mipmaps;for(let Gt=0;Gt<At.length;Gt++){let Pe=At[Gt];E.format!==xn?st!==null?pt?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,Pe.width,Pe.height,st,Pe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,ht,Pe.width,Pe.height,0,Pe.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,0,0,Pe.width,Pe.height,st,ot,Pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt,ht,Pe.width,Pe.height,0,st,ot,Pe.data)}}}else{if(At=E.mipmaps,pt&&Et){At.length>0&&Ft++;let gt=X(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,ht,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(G){pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,N[gt].width,N[gt].height,st,ot,N[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ht,N[gt].width,N[gt].height,0,st,ot,N[gt].data);for(let Gt=0;Gt<At.length;Gt++){let Tn=At[Gt].image[gt].image;pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,Tn.width,Tn.height,st,ot,Tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,ht,Tn.width,Tn.height,0,st,ot,Tn.data)}}else{pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,st,ot,N[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ht,st,ot,N[gt]);for(let Gt=0;Gt<At.length;Gt++){let Pe=At[Gt];pt?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,0,0,st,ot,Pe.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Gt+1,ht,st,ot,Pe.image[gt])}}}v(E)&&E.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ct.__version=et.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function he(R,E,W,at,et,ct){let ft=r.convert(W.format,W.colorSpace),j=r.convert(W.type),tt=f(W.internalFormat,ft,j,W.normalized,W.colorSpace),dt=n.get(E),G=n.get(W);if(G.__renderTarget=E,!dt.__hasExternalTextures){let N=Math.max(1,E.width>>ct),$=Math.max(1,E.height>>ct);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,ct,tt,N,$,E.depth,0,ft,j,null):e.texImage2D(et,ct,tt,N,$,0,ft,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),mt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,et,G.__webglTexture,0,ue(E)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,et,G.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(R,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let at=E.depthTexture,et=at&&at.isDepthTexture?at.type:null,ct=o(E.stencilBuffer,et),ft=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(E),ct,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(E),ct,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ct,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,R)}else{let at=E.textures;for(let et=0;et<at.length;et++){let ct=at[et],ft=r.convert(ct.format,ct.colorSpace),j=r.convert(ct.type),tt=f(ct.internalFormat,ft,j,ct.normalized,ct.colorSpace);mt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue(E),tt,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue(E),tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,tt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(R,E,W){let at=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(E.depthTexture);et.__renderTarget=E;let ct=at?E.depthTexture.image[0]:E.depthTexture.image;(!et.__webglTexture||ct.width!==E.width||ct.height!==E.height)&&(ct.width=E.width,ct.height=E.height,E.depthTexture.needsUpdate=!0),at?vt(E.depthTexture,0):lt(E.depthTexture,0);let ft=et.__webglTexture,j=ue(E),tt=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,dt=E.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Wn)mt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,tt,ft,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,tt,ft,0);else if(E.depthTexture.format===$n)mt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,tt,ft,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,dt,tt,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(R){let E=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let at=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),at){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=at}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let at=0;at<6;at++)Ce(E.__webglFramebuffer[at],R,at);else R.texture.mipmaps.length>0?Ce(E.__webglFramebuffer[0],R,0):Ce(E.__webglFramebuffer,R,0);else if(W){E.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[at]),E.__webglDepthbuffer[at]===void 0)E.__webglDepthbuffer[at]=i.createRenderbuffer(),Xe(E.__webglDepthbuffer[at],R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ct)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Xe(E.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(R,E,W){let at=n.get(R);E!==void 0&&he(at.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&He(R)}function Ye(R){let E=R.texture,W=n.get(R),at=n.get(E);R.addEventListener("dispose",D),w(R);let et=R.textures,ct=R.isWebGLCubeRenderTarget===!0,ft=et.length>1;if(ft||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=E.version,a.memory.textures++),ct){W.__webglFramebuffer=[];for(let j=0;j<6;j++)if(E.mipmaps.length>0){W.__webglFramebuffer[j]=[];for(let tt=0;tt<E.mipmaps.length;tt++)W.__webglFramebuffer[j][tt]=i.createFramebuffer()}else W.__webglFramebuffer[j]=i.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let j=0;j<E.mipmaps.length;j++)W.__webglFramebuffer[j]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ft)for(let j=0,tt=et.length;j<tt;j++){let dt=n.get(et[j]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&mt(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let tt=et[j];W.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[j]);let dt=r.convert(tt.format,tt.colorSpace),G=r.convert(tt.type),N=f(tt.internalFormat,dt,G,tt.normalized,tt.colorSpace,R.isXRRenderTarget===!0),$=ue(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,N,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,W.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,E);for(let j=0;j<6;j++)if(E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)he(W.__webglFramebuffer[j][tt],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else he(W.__webglFramebuffer[j],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);v(E)?S(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let j=0,tt=et.length;j<tt;j++){let dt=et[j],G=n.get(dt),N=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,G.__webglTexture),Kt(N,dt),he(W.__webglFramebuffer,R,dt,i.COLOR_ATTACHMENT0+j,N,0),v(dt)&&S(N)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,at.__webglTexture),Kt(j,E),E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)he(W.__webglFramebuffer[tt],R,E,i.COLOR_ATTACHMENT0,j,tt);else he(W.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,j,0);v(E)?S(j):E.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&He(R)}function H(R){let E=R.textures;for(let W=0,at=E.length;W<at;W++){let et=E[W];if(v(et)&&et.mipmapsAutoUpdate===!0){let ct=T(R),ft=n.get(et).__webglTexture;e.bindTexture(ct,ft),S(ct),e.unbindTexture()}}}let rn=[];function se(R){if(R.samples>0){if(mt(R)===!1){let E=R.textures,W=R.width,at=R.height,et=i.COLOR_BUFFER_BIT,ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(R),j=E.length>1;if(j)for(let dt=0;dt<E.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let dt=0;dt<E.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[dt]);let G=n.get(E[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,W,at,0,0,W,at,et,i.NEAREST),c===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&rn.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let dt=0;dt<E.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[dt]);let G=n.get(E[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,G,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ue(R){return Math.min(s.maxSamples,R.samples)}function mt(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ee(R){let E=a.render.frame;p.get(R)!==E&&(p.set(R,E),R.update())}function z(R,E){let W=R.colorSpace,at=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Gs&&W!==li&&(Yt.getTransfer(W)===re?(at!==xn||et!==on)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",W)),E}function X(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=bt,this.resetTextureUnits=J,this.getTextureUnits=it,this.setTextureUnits=ut,this.setTexture2D=lt,this.setTexture2DArray=St,this.setTexture3D=Ct,this.setTextureCube=vt,this.rebindTextures=qe,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=he,this.useMultisampledRTT=mt,this.dispose=U}function Kg(i,t){function e(n,s=li){let r,a=Yt.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Da)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Na)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Al)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tl)return i.BYTE;if(n===wl)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===pn)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===Cl)return i.ALPHA;if(n===Il)return i.RGB;if(n===xn)return i.RGBA;if(n===Wn)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===Ua)return i.RED;if(n===Fa)return i.RED_INTEGER;if(n===Ai)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===Ba)return i.RGBA_INTEGER;if(n===lr||n===cr||n===hr||n===ur)if(a===re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===ka||n===Ha||n===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===dr||n===Za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===Wa)return a===re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qa)return r.COMPRESSED_R11_EAC;if(n===Ya)return r.COMPRESSED_SIGNED_R11_EAC;if(n===dr)return r.COMPRESSED_RG11_EAC;if(n===Za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ja||n===$a||n===Ka||n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===to)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===no)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===io)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===so)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ro)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ao)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return a===re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===co||n===ho||n===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===co)return a===re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fo||n===po||n===fr||n===mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`,Jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:Qg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$l=class extends Xn{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,h=null,p=null,x=null,m=null,_=null,M=null,C=typeof XRWebGLBinding<"u",d=new Jl,u={},g=e.getContextAttributes(),v=null,S=null,T=[],f=[],o=new kt,y=null,w=null,b=new en;b.viewport=new xe;let L=new en;L.viewport=new xe;let D=[b,L],P=new Ra,I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let lt=T[Q];return lt===void 0&&(lt=new Ms,T[Q]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Q){let lt=T[Q];return lt===void 0&&(lt=new Ms,T[Q]=lt),lt.getGripSpace()},this.getHand=function(Q){let lt=T[Q];return lt===void 0&&(lt=new Ms,T[Q]=lt),lt.getHandSpace()};function F(Q){let lt=f.indexOf(Q.inputSource);if(lt===-1)return;let St=T[lt];St!==void 0&&(St.update(Q.inputSource,Q.frame,h||a),St.dispatchEvent({type:Q.type,data:Q.inputSource}))}function k(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",B);for(let Q=0;Q<T.length;Q++){let lt=f[Q];lt!==null&&(f[Q]=null,T[Q].disconnect(lt))}I=null,U=null,d.reset();for(let Q in u)delete u[Q];if(t.setRenderTarget(v),_=null,m=null,x=null,s=null,S=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(o.width,o.height,!1),w!==null){let Q=w.camera;Q.fov=w.fov,Q.zoom=w.zoom,Q.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){l=Q,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return m!==null?m:_},this.getBinding=function(){return x===null&&C&&(x=new XRWebGLBinding(s,e)),x},this.getFrame=function(){return M},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",k),s.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(o),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ct=null,vt=null;g.depth&&(vt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=g.stencil?$n:Wn,Ct=g.stencil?$i:pn);let Pt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};x=this.getBinding(),m=x.createProjectionLayer(Pt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),S=new sn(m.textureWidth,m.textureHeight,{format:xn,type:on,depthTexture:new Ln(m.textureWidth,m.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let St={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),S=new sn(_.framebufferWidth,_.framebufferHeight,{format:xn,type:on,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(l),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function B(Q){for(let lt=0;lt<Q.removed.length;lt++){let St=Q.removed[lt],Ct=f.indexOf(St);Ct>=0&&(f[Ct]=null,T[Ct].disconnect(St))}for(let lt=0;lt<Q.added.length;lt++){let St=Q.added[lt],Ct=f.indexOf(St);if(Ct===-1){for(let Pt=0;Pt<T.length;Pt++)if(Pt>=f.length){f.push(St),Ct=Pt;break}else if(f[Pt]===null){f[Pt]=St,Ct=Pt;break}if(Ct===-1)break}let vt=T[Ct];vt&&vt.connect(St)}}function V(Q,lt){lt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(lt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let lt=Q.near,St=Q.far;d.texture!==null&&(d.depthNear>0&&(lt=d.depthNear),d.depthFar>0&&(St=d.depthFar)),P.near=L.near=b.near=lt,P.far=L.far=b.far=St,(I!==P.near||U!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,U=P.far),P.layers.mask=Q.layers.mask|6,b.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Ct=Q.parent,vt=P.cameras;V(P,Ct);for(let Pt=0;Pt<vt.length;Pt++)V(vt[Pt],Ct);P.projectionMatrix.copy(b.projectionMatrix),P.projectionMatrixInverse.copy(b.projectionMatrixInverse),w===null&&Q.isPerspectiveCamera&&(w={camera:Q,fov:Q.fov,zoom:Q.zoom}),J(Q,P,Ct)};function J(Q,lt,St){St===null?Q.matrix.copy(lt.matrixWorld):(Q.matrix.copy(St.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(lt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(lt.projectionMatrix),Q.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=aa*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(m===null&&_===null))return c},this.setFoveation=function(Q){c=Q,m!==null&&(m.fixedFoveation=Q),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(P)},this.getCameraTexture=function(Q){return u[Q]};let it=null;function ut(Q,lt){if(p=lt.getViewerPose(h||a),M=lt,p!==null){let St=p.views;_!==null&&(t.setRenderTargetFramebuffer(S,_.framebuffer),t.setRenderTarget(S));let Ct=!1;St.length!==P.cameras.length&&(P.cameras.length=0,Ct=!0);for(let It=0;It<St.length;It++){let Kt=St[It],ie=null;if(_!==null)ie=_.getViewport(Kt);else{let le=x.getViewSubImage(m,Kt);ie=le.viewport,It===0&&(t.setRenderTargetTextures(S,le.colorTexture,le.depthStencilTexture),t.setRenderTarget(S))}let zt=D[It];zt===void 0&&(zt=new en,zt.layers.enable(It),zt.viewport=new xe,D[It]=zt),zt.matrix.fromArray(Kt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Kt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(ie.x,ie.y,ie.width,ie.height),It===0&&(P.matrix.copy(zt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ct===!0&&P.cameras.push(zt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&C){x=n.getBinding();let It=x.getDepthInformation(St[0]);It&&It.isValid&&It.texture&&d.init(It,s.renderState)}if(vt&&vt.includes("camera-access")&&C){t.state.unbindTexture(),x=n.getBinding();for(let It=0;It<St.length;It++){let Kt=St[It].camera;if(Kt){let ie=u[Kt];ie||(ie=new Qs,u[Kt]=ie);let zt=x.getCameraImage(Kt);ie.sourceTexture=zt}}}}for(let St=0;St<T.length;St++){let Ct=f[St],vt=T[St];Ct!==null&&vt!==void 0&&vt.update(Ct,lt,h||a)}it&&it(Q,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),M=null}let bt=new Jh;bt.setAnimationLoop(ut),this.setAnimationLoop=function(Q){it=Q},this.dispose=function(){}}},t0=new Wt,ru=new Ot;ru.set(-1,0,0,0,1,0,0,0,1);function e0(i,t){function e(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,Fl(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,g,v,S){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(d,u):u.isMeshLambertMaterial?(r(d,u),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(d,u),x(d,u)):u.isMeshPhongMaterial?(r(d,u),p(d,u),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(d,u),m(d,u),u.isMeshPhysicalMaterial&&_(d,u,S)):u.isMeshMatcapMaterial?(r(d,u),M(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),C(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(a(d,u),u.isLineDashedMaterial&&l(d,u)):u.isPointsMaterial?c(d,u,g,v):u.isSpriteMaterial?h(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,e(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===Ue&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,e(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===Ue&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,e(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,e(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let g=t.get(u),v=g.envMap,S=g.envMapRotation;v&&(d.envMap.value=v,d.envMapRotation.value.setFromMatrix4(t0.makeRotationFromEuler(S)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(ru),d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,d.aoMapTransform))}function a(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform))}function l(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function c(d,u,g,v){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*g,d.scale.value=v*.5,u.map&&(d.map.value=u.map,e(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function p(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function x(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function m(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function _(d,u,g){d.ior.value=u.ior,u.diffuseRoughness>0&&(d.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ue&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.retroreflectivity>0&&(d.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=g.texture,d.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,d.specularIntensityMapTransform))}function M(d,u){u.matcap&&(d.matcap.value=u.matcap)}function C(d,u){let g=t.get(u).light;d.referencePosition.value.setFromMatrixPosition(g.matrixWorld),d.nearDistance.value=g.shadow.camera.near,d.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n0(i,t,e,n){let s={},r={};function a(g,v){let S=v.program;n.uniformBlockBinding(g,S,s[g.id])}function l(g,v){let S=s[g.id];S===void 0&&(M(g),S=c(g),s[g.id]=S,g.addEventListener("dispose",d));let T=v.program;n.updateUBOMapping(g,T);let f=t.render.frame;r[g.id]!==f&&(h(g),r[g.id]=f)}function c(g){let v=i.createBuffer(),S=g.__size,T=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function h(g){let v=s[g.id],S=g.uniforms,T=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let f=0,o=S.length;f<o;f++){let y=S[f];if(Array.isArray(y))for(let w=0,b=y.length;w<b;w++)p(y[w],f,w,T);else p(y,f,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(g,v,S,T){if(m(g,v,S,T)===!0){let f=g.__offset,o=g.value;if(Array.isArray(o)){let y=0;for(let w=0;w<o.length;w++){let b=o[w],L=C(b,!0);x(b,g.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else x(o,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,f,g.__data)}}function x(g,v,S){typeof g=="number"||typeof g=="boolean"?v[S]=g:g.isMatrix3?(v[S]=g.elements[0],v[S+1]=g.elements[1],v[S+2]=g.elements[2],v[S+3]=0,v[S+4]=g.elements[3],v[S+5]=g.elements[4],v[S+6]=g.elements[5],v[S+7]=0,v[S+8]=g.elements[6],v[S+9]=g.elements[7],v[S+10]=g.elements[8],v[S+11]=0):ArrayBuffer.isView(g)?v.set(g.subarray(0,v.length-S),S):g.toArray(v,S)}function m(g,v,S,T){let f=g.value,o=v+"_"+S;if(Array.isArray(f)){T[o]===void 0&&(T[o]=[]);let y=T[o],w=!1;for(let b=0;b<f.length;b++)_(f[b],y,b)===!0&&(w=!0);return w}return _(f,T,o)}function _(g,v,S){if(v[S]===void 0)return typeof g=="number"||typeof g=="boolean"?v[S]=g:ArrayBuffer.isView(g)?v[S]=g.slice():v[S]=g.clone(),!0;{let T=v[S];if(typeof g=="number"||typeof g=="boolean"){if(T!==g)return v[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(T.equals(g)===!1)return T.copy(g),!0}}return!1}function M(g){let v=g.uniforms,S=0,T=16;for(let o=0,y=v.length;o<y;o++){let w=Array.isArray(v[o])?v[o]:[v[o]];for(let b=0,L=w.length;b<L;b++){let D=w[b],P=Array.isArray(D.value)?D.value:[D.value],I=Array.isArray(v[o])||Array.isArray(D.value),U=S;for(let k=0,B=P.length;k<B;k++){let V=P[k],J=C(V,I),it=S%T,ut=it%J.boundary,bt=it+ut;S+=ut,bt!==0&&T-bt<J.storage&&(S+=T-bt),k===0&&(U=S),S+=J.storage}let F=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new F((S-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let f=S%T;return f>0&&(S+=T-f),g.__size=S,g.__cache={},this}function C(g,v){let S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=16,S.storage=48):g.isMatrix4?(S.boundary=16,S.storage=64):g.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",g),v===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function d(g){let v=g.target;v.removeEventListener("dispose",d),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function u(){for(let g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:a,update:l,dispose:u}}var i0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;function s0(){return Kn===null&&(Kn=new Vi(i0,16,16,Ai,gn),Kn.name="DFG_LUT",Kn.minFilter=we,Kn.magFilter=we,Kn.wrapS=Vn,Kn.wrapT=Vn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var So=class{constructor(t={}){let{canvas:e=yh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:m=!1,outputBufferType:_=on}=t;this.isWebGLRenderer=!0;let M;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=n.getContextAttributes().alpha}else M=a;let C=_,d=new Set([Ba,Oa,Fa]),u=new Set([on,pn,Ts,$i,Da,Na]),g=new Uint32Array(4),v=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,f=null,o=[],y=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,L=!1,D=null,P=null,I=null,U=null;this._outputColorSpace=Ie;let F=0,k=0,B=null,V=-1,J=null,it=new xe,ut=new xe,bt=null,Q=new Ht(0),lt=0,St=e.width,Ct=e.height,vt=1,Pt=null,be=null,It=new xe(0,0,St,Ct),Kt=new xe(0,0,St,Ct),ie=!1,zt=new yi,le=new ua,ce=!1,We=!1,he=new Wt,Xe=new Y,Ce=new xe,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function Ye(){return B===null?vt:1}let H=n;function rn(A,O){return e.getContext(A,O)}let se,ue,mt,Ee,z,X,R,E,W,at,et,ct,ft,j,tt,dt,G,N,$,st,ot,ht,pt;try{let A={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:x};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",gt,!1),H===null){let O="webgl2";if(H=rn(O,A),H===null)throw rn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Et()}catch(A){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Dt("WebGLRenderer: "+A.message),A}function Et(){se=new mm(H),se.init(),ot=new Kg(H,se),ue=new sm(H,se,t,ot),mt=new Jg(H,se),ue.reversedDepthBuffer&&m&&mt.buffers.depth.setReversed(!0),P=H.createFramebuffer(),I=H.createFramebuffer(),U=H.createFramebuffer(),Ee=new _m(H),z=new Ug,X=new $g(H,se,mt,z,ue,ot,Ee),R=new pm(b),E=new gd(H),ht=new nm(H,E),W=new gm(H,E,Ee,ht),at=new ym(H,W,E,ht,Ee),N=new vm(H,ue,X),tt=new rm(z),et=new Ng(b,R,se,ue,ht,tt),ct=new e0(b,z),ft=new Og,j=new Gg(se),G=new em(b,R,mt,at,M,c),dt=new Zg(b,at,ue),pt=new n0(H,Ee,ue,mt),$=new im(H,se,Ee),st=new xm(H,se,Ee),Ee.programs=et.programs,b.capabilities=ue,b.extensions=se,b.properties=z,b.renderLists=ft,b.shadowMap=dt,b.state=mt,b.info=Ee}C!==on&&(w=new Sm(C,e.width,e.height,l,s,r));let rt=new $l(b,H);this.xr=rt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=se.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=se.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(A){A===void 0||A===vt||(vt=A,this.setSize(St,Ct,!1))},this.getSize=function(A){return A.set(St,Ct)},this.setSize=function(A,O,K=!0){if(rt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}St=A,Ct=O,e.width=Math.floor(A*vt),e.height=Math.floor(O*vt),K===!0&&(e.style.width=A+"px",e.style.height=O+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(St*vt,Ct*vt).floor()},this.setDrawingBufferSize=function(A,O,K){St=A,Ct=O,vt=K,e.width=Math.floor(A*K),e.height=Math.floor(O*K),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(C===on){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(it)},this.getViewport=function(A){return A.copy(It)},this.setViewport=function(A,O,K,q){A.isVector4?It.set(A.x,A.y,A.z,A.w):It.set(A,O,K,q),mt.viewport(it.copy(It).multiplyScalar(Ye()).round())},this.getScissor=function(A){return A.copy(Kt)},this.setScissor=function(A,O,K,q){A.isVector4?Kt.set(A.x,A.y,A.z,A.w):Kt.set(A,O,K,q),mt.scissor(ut.copy(Kt).multiplyScalar(Ye()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(A){mt.setScissorTest(ie=A)},this.setOpaqueSort=function(A){Pt=A},this.setTransparentSort=function(A){be=A},this.getClearColor=function(A){return A.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,K=!0){let q=0;if(A){let Z=!1;if(B!==null){let xt=B.texture.format;Z=d.has(xt)}if(Z){let xt=B.texture.type,Tt=u.has(xt),_t=G.getClearColor(),Mt=G.getClearAlpha(),Lt=_t.r,Nt=_t.g,qt=_t.b;Tt?(g[0]=Lt,g[1]=Nt,g[2]=qt,g[3]=Mt,H.clearBufferuiv(H.COLOR,0,g)):(v[0]=Lt,v[1]=Nt,v[2]=qt,v[3]=Mt,H.clearBufferiv(H.COLOR,0,v))}else q|=H.COLOR_BUFFER_BIT}O&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),w!==null&&w.dispose(),G.dispose(),ft.dispose(),j.dispose(),X.dispose(),z.dispose(),R.dispose(),at.dispose(),W.dispose(),ht.dispose(),pt.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",rc),rt.removeEventListener("sessionend",ac),Li.stop()};function Ft(A){A.preventDefault(),Nl("WebGLRenderer: Context Lost."),L=!0}function At(){Nl("WebGLRenderer: Context Restored."),L=!1;let A=Ee.autoReset,O=dt.enabled,K=dt.autoUpdate,q=dt.needsUpdate,Z=dt.type;Et(),Ee.autoReset=A,dt.enabled=O,dt.autoUpdate=K,dt.needsUpdate=q,dt.type=Z}function gt(A){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Gt(A){let O=A.target;O.removeEventListener("dispose",Gt),Pe(O)}function Pe(A){Tn(A),z.remove(A)}function Tn(A){let O=z.get(A).programs;O!==void 0&&(O.forEach(function(K){et.releaseProgram(K)}),(A.isShaderMaterial||A.isNodeMaterial)&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,K,q,Z,xt){O===null&&(O=He);let Tt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,_t=wu(A,O,K,q,Z);mt.setMaterial(q,Tt);let Mt=K.index,Lt=1;if(q.wireframe===!0){if(Mt=W.getWireframeAttribute(K),Mt===void 0)return;Lt=2}let Nt=K.drawRange,qt=K.attributes.position,Rt=Nt.start*Lt,Xt=(Nt.start+Nt.count)*Lt;xt!==null&&(Rt=Math.max(Rt,xt.start*Lt),Xt=Math.min(Xt,(xt.start+xt.count)*Lt)),Mt!==null?(Rt=Math.max(Rt,0),Xt=Math.min(Xt,Mt.count)):qt!=null&&(Rt=Math.max(Rt,0),Xt=Math.min(Xt,qt.count));let Te=Xt-Rt;if(Te<0||Te===1/0)return;ht.setup(Z,q,_t,K,Mt);let me,fe=$;if(Mt!==null&&(me=E.get(Mt),fe=st,fe.setIndex(me)),Z.isMesh)q.wireframe===!0?(mt.setLineWidth(q.wireframeLinewidth*Ye()),fe.setMode(H.LINES)):fe.setMode(H.TRIANGLES);else if(Z.isLine){let Ze=q.linewidth;Ze===void 0&&(Ze=1),mt.setLineWidth(Ze*Ye()),Z.isLineSegments?fe.setMode(H.LINES):Z.isLineLoop?fe.setMode(H.LINE_LOOP):fe.setMode(H.LINE_STRIP)}else Z.isPoints?fe.setMode(H.POINTS):Z.isSprite&&fe.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(se.get("WEBGL_multi_draw"))fe.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ze=Z._multiDrawStarts,wt=Z._multiDrawCounts,tn=Z._multiDrawCount,te=Mt?E.get(Mt).bytesPerElement:1,Di=z.get(q).currentProgram.getUniforms();for(let Je=0;Je<tn;Je++)Di.setValue(H,"_gl_DrawID",Je),fe.render(Ze[Je]/te,wt[Je])}else if(Z.isInstancedMesh)fe.renderInstances(Rt,Te,Z.count);else if(K.isInstancedBufferGeometry){let Ze=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,wt=Math.min(K.instanceCount,Ze);fe.renderInstances(Rt,Te,wt)}else fe.render(Rt,Te)};function sc(A,O,K,q){D!==null&&A.isNodeMaterial&&D.setObject(q,A),ce===!0&&tt.setState(A,K,!1),A.transparent===!0&&A.side===Se&&A.forceSinglePass===!1?(A.side=Ue,A.needsUpdate=!0,Us(A,O,q),A.side=Jn,A.needsUpdate=!0,Us(A,O,q),A.side=Se):Us(A,O,q)}this.compile=function(A,O,K=null){K===null&&(K=A),D!==null&&D.renderStart(A,O,K),f=j.get(K),f.init(O),y.push(f),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(f.pushLight(Z),Z.castShadow&&f.pushShadow(Z))}),A!==K&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(f.pushLight(Z),Z.castShadow&&f.pushShadow(Z))}),f.setupLights(),D!==null&&D.updateLights(f.state.lightsArray),We=this.localClippingEnabled,ce=tt.init(this.clippingPlanes,We),ce===!0&&tt.setGlobalState(this.clippingPlanes,O),D!==null&&dt.render(f.state.shadowsArray,K,O);let q=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let xt=Z.material;if(xt)if(Array.isArray(xt))for(let Tt=0;Tt<xt.length;Tt++){let _t=xt[Tt];sc(_t,K,O,Z),q.add(_t)}else sc(xt,K,O,Z),q.add(xt)}),f=y.pop(),D!==null&&D.renderEnd(),q},this.compileAsync=function(A,O,K=null){let q=this.compile(A,O,K);return new Promise(Z=>{function xt(){if(q.forEach(function(Tt){let Mt=z.get(Tt).currentProgram;(Mt===void 0||Mt.isReady())&&q.delete(Tt)}),q.size===0){Z(A);return}setTimeout(xt,10)}se.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Po=null;function Eu(A){Po&&Po(A)}function rc(){Li.stop()}function ac(){Li.start()}let Li=new Jh;Li.setAnimationLoop(Eu),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(A){Po=A,rt.setAnimationLoop(A),A===null?Li.stop():Li.start()},rt.addEventListener("sessionstart",rc),rt.addEventListener("sessionend",ac),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(A,O);let K=rt.enabled===!0&&rt.isPresenting===!0,q=w!==null&&(B===null||K)&&w.begin(b,B);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,O,B),f=j.get(A,y.length),f.init(O),f.state.textureUnits=X.getTextureUnits(),y.push(f),he.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?le.setFromArrayCamera(O):zt.setFromProjectionMatrix(he,yn,O.reversedDepth),We=this.localClippingEnabled,ce=tt.init(this.clippingPlanes,We),T=ft.get(A,o.length),T.init(),o.push(T),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Tt=b.xr.getDepthSensingMesh();Tt!==null&&Lo(Tt,O,-1/0,b.sortObjects)}Lo(A,O,0,b.sortObjects),T.finish(),D!==null&&D.updateLights(f.state.lightsArray),b.sortObjects===!0&&T.sort(Pt,be),qe=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,qe&&G.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),ce===!0&&tt.beginShadows();let Z=f.state.shadowsArray;if(dt.render(Z,A,O),ce===!0&&tt.endShadows(),(q&&w.hasRenderPass())===!1){let Tt=T.opaque,_t=T.transmissive;if(f.setupLights(),O.isArrayCamera){let Mt=O.cameras;if(_t.length>0)for(let Lt=0,Nt=Mt.length;Lt<Nt;Lt++){let qt=Mt[Lt];lc(Tt,_t,A,qt)}qe&&G.render(A);for(let Lt=0,Nt=Mt.length;Lt<Nt;Lt++){let qt=Mt[Lt];oc(T,A,qt,qt.viewport)}}else _t.length>0&&lc(Tt,_t,A,O),qe&&G.render(A),oc(T,A,O)}B!==null&&k===0&&(X.updateMultisampleRenderTarget(B),X.updateRenderTargetMipmap(B)),q&&w.end(b),A.isScene===!0&&A.onAfterRender(b,A,O),ht.resetDefaultState(),V=-1,J=null,y.pop(),y.length>0?(f=y[y.length-1],X.setTextureUnits(f.state.textureUnits),ce===!0&&tt.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,o.pop(),o.length>0?T=o[o.length-1]:T=null,D!==null&&D.renderEnd()};function Lo(A,O,K,q){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){let Tt=O.isArrayCamera?le:zt;if(!A.frustumCulled||A.intersectsFrustum(Tt)){q&&Ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4(he);let _t=at.update(A),Mt=A.material;Mt.visible&&T.push(A,_t,Mt,K,Ce.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Tt=O.isArrayCamera?le:zt;if(!A.frustumCulled||A.intersectsFrustum(Tt)){let _t=at.update(A),Mt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ce.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ce.copy(_t.boundingSphere.center)),Ce.applyMatrix4(A.matrixWorld).applyMatrix4(he)),Array.isArray(Mt)){let Lt=_t.groups;for(let Nt=0,qt=Lt.length;Nt<qt;Nt++){let Rt=Lt[Nt],Xt=Mt[Rt.materialIndex];Xt&&Xt.visible&&T.push(A,_t,Xt,K,Ce.z,Rt,O)}}else Mt.visible&&T.push(A,_t,Mt,K,Ce.z,null,O)}}}let xt=A.children;for(let Tt=0,_t=xt.length;Tt<_t;Tt++)Lo(xt[Tt],O,K,q)}function oc(A,O,K,q){let{opaque:Z,transmissive:xt,transparent:Tt}=A;f.setupLightsView(K),ce===!0&&tt.setGlobalState(b.clippingPlanes,K),q&&mt.viewport(it.copy(q)),Z.length>0&&Mr(Z,O,K),xt.length>0&&Mr(xt,O,K),Tt.length>0&&Mr(Tt,O,K),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function lc(A,O,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[q.id]===void 0){let Rt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");f.state.transmissionRenderTarget[q.id]=new sn(1,1,{generateMipmaps:!0,type:Rt?gn:on,minFilter:oi,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let xt=f.state.transmissionRenderTarget[q.id],Tt=q.viewport||it;xt.setSize(Tt.z*b.transmissionResolutionScale,Tt.w*b.transmissionResolutionScale);let _t=b.getRenderTarget(),Mt=b.getActiveCubeFace(),Lt=b.getActiveMipmapLevel();b.setRenderTarget(xt),b.getClearColor(Q),lt=b.getClearAlpha(),lt<1&&b.setClearColor(16777215,.5),b.clear(),qe&&G.render(K);let Nt=b.toneMapping;b.toneMapping=Mn;let qt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),ce===!0&&tt.setGlobalState(b.clippingPlanes,q),Mr(A,K,q),X.updateMultisampleRenderTarget(xt),X.updateRenderTargetMipmap(xt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let Xt=0,Te=O.length;Xt<Te;Xt++){let me=O[Xt],{object:fe,geometry:Ze,material:wt,group:tn}=me;if(wt.side===Se&&fe.layers.test(q.layers)){let te=wt.side;wt.side=Ue,wt.needsUpdate=!0,cc(fe,K,q,Ze,wt,tn),wt.side=te,wt.needsUpdate=!0,Rt=!0}}Rt===!0&&(X.updateMultisampleRenderTarget(xt),X.updateRenderTargetMipmap(xt))}b.setRenderTarget(_t,Mt,Lt),b.setClearColor(Q,lt),qt!==void 0&&(q.viewport=qt),b.toneMapping=Nt}function Mr(A,O,K){let q=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,xt=A.length;Z<xt;Z++){let Tt=A[Z],{object:_t,geometry:Mt,group:Lt}=Tt,Nt=Tt.material;Nt.allowOverride===!0&&q!==null&&(Nt=q),_t.layers.test(K.layers)&&cc(_t,O,K,Mt,Nt,Lt)}}function cc(A,O,K,q,Z,xt){D!==null&&Z.isNodeMaterial&&D.setObject(A,Z),A.onBeforeRender(b,O,K,q,Z,xt),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(b,O,K,q,A,xt),Z.transparent===!0&&Z.side===Se&&Z.forceSinglePass===!1?(Z.side=Ue,Z.needsUpdate=!0,b.renderBufferDirect(K,O,q,Z,A,xt),Z.side=Jn,Z.needsUpdate=!0,b.renderBufferDirect(K,O,q,Z,A,xt),Z.side=Se):b.renderBufferDirect(K,O,q,Z,A,xt),A.onAfterRender(b,O,K,q,Z,xt)}function hc(A){let O=0;for(let K of A)K.texture!==null&&O++;return O}function Us(A,O,K){O.isScene!==!0&&(O=He);let q=z.get(A),Z=f.state.lights,xt=f.state.shadowsArray,Tt=Z.state.version,_t=et.getParameters(A,Z.state,xt,O,K,f.state.lightProbeGridArray),Mt=et.getProgramCacheKey(_t),Lt=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let Nt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=R.get(A.envMap||q.environment,Nt),q.envMapRotation=q.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Lt===void 0&&(A.addEventListener("dispose",Gt),Lt=new Map,q.programs=Lt,q.programVariants=new Map);let qt=Lt.get(Mt);if(qt!==void 0){if(q.currentProgram===qt&&q.lightsStateVersion===Tt)return dc(A,_t),qt}else _t.uniforms=et.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,K,_t),A.onBeforeCompile(_t,b),qt=et.acquireProgram(_t,Mt),Lt.set(Mt,qt),q.uniforms=_t.uniforms;let Rt=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Rt.clippingPlanes=tt.uniform),dc(A,_t),q.needsLights=Ru(A),q.lightsStateVersion=Tt,q.needsLights&&(Rt.ambientLightColor.value=Z.state.ambient,Rt.sunLights.value=Z.state.sun,Rt.sunLightShadows.value=Z.state.sunShadow,Rt.directionalLights.value=Z.state.directional,Rt.directionalLightShadows.value=Z.state.directionalShadow,Rt.spotLights.value=Z.state.spot,Rt.spotLightShadows.value=Z.state.spotShadow,Rt.rectAreaLights.value=Z.state.rectArea,Rt.ltc_1.value=Z.state.rectAreaLTC1,Rt.ltc_2.value=Z.state.rectAreaLTC2,Rt.pointLights.value=Z.state.point,Rt.pointLightShadows.value=Z.state.pointShadow,Rt.hemisphereLights.value=Z.state.hemi,Rt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Rt.sunShadowCascade.value=Z.state.sunShadowCascade,Rt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Rt.spotLightMatrix.value=Z.state.spotLightMatrix,Rt.spotLightMap.value=Z.state.spotLightMap,Rt.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=hc(f.state.lightProbeGridArray),q.currentProgram=qt,q.uniformsList=null,qt}function Tu(A,O,K,q,Z){let xt=z.get(A),Tt=xt.currentProgram.id+","+q+","+Z,_t=xt.programVariants.get(Tt);return _t===void 0?(_t=Us(A,O,K),xt.programVariants.set(Tt,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=q,xt.toneMapping=Z),_t}function uc(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=ws.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function dc(A,O){let K=z.get(A);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function wu(A,O,K,q,Z){O.isScene!==!0&&(O=He),X.resetTextureUnits();let xt=O.fog,Tt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,_t=B===null?b.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Yt.workingColorSpace,Mt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Lt=R.get(q.envMap||Tt,Mt),Nt=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,qt=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Rt=!!K.morphAttributes.position,Xt=!!K.morphAttributes.normal,Te=!!K.morphAttributes.color,me=Mn;q.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(me=b.toneMapping);let fe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ze=fe!==void 0?fe.length:0,wt=z.get(q),tn=f.state.lights;if(ce===!0&&(We===!0||A!==J)){let _e=A===J&&q.id===V;tt.setState(q,A,_e)}let te=!1,Di=!1;q.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==tn.state.version||Z.isBatchedMesh&&wt.batching===!1||!Z.isBatchedMesh&&wt.batching===!0||Z.isBatchedMesh&&wt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&wt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&wt.instancing===!1||!Z.isInstancedMesh&&wt.instancing===!0||Z.isSkinnedMesh&&wt.skinning===!1||!Z.isSkinnedMesh&&wt.skinning===!0||Z.isInstancedMesh&&wt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&wt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&wt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&wt.instancingMorph===!1&&Z.morphTexture!==null||wt.envMap!==Lt||q.fog===!0&&wt.fog!==xt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==tt.numPlanes||wt.numIntersection!==tt.numIntersection)||wt.vertexAlphas!==Nt||wt.vertexTangents!==qt||wt.morphTargets!==Rt||wt.morphNormals!==Xt||wt.morphColors!==Te||wt.morphTargetsCount!==Ze||wt.numLightProbeGrids!==hc(f.state.lightProbeGridArray)?te=!0:(wt.outputColorSpace!==_t||wt.toneMapping!==me)&&(Di=!0):(te=!0,wt.__version=q.version);let Je=wt.currentProgram;(te===!0||Di===!0)&&(Je=Di===!0?Tu(q,O,Z,_t,me):Us(q,O,Z),D&&q.isNodeMaterial&&D.onUpdateProgram(q,Je,wt));let Sr=!1,di=!1,Ni=!1,Qt=Je.getUniforms(),Be=wt.uniforms;if(mt.useProgram(Je.program)&&(Sr=!0,di=!0,Ni=!0),q.id!==V&&(V=q.id,di=!0),Sr||J!==A){mt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Qt.setValue(H,"projectionMatrix",A.projectionMatrix),Qt.setValue(H,"viewMatrix",A.matrixWorldInverse);let De=Qt.map.cameraPosition;De!==void 0&&De.setValue(H,Xe.setFromMatrixPosition(A.matrixWorld)),ue.logarithmicDepthBuffer&&Qt.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Qt.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),J!==A&&(J=A,di=!0,Ni=!0)}if(wt.needsLights&&(tn.state.sunShadowMap.length>0&&Qt.setValue(H,"sunShadowMap",tn.state.sunShadowMap,X),tn.state.directionalShadowMap.length>0&&Qt.setValue(H,"directionalShadowMap",tn.state.directionalShadowMap,X),tn.state.spotShadowMap.length>0&&Qt.setValue(H,"spotShadowMap",tn.state.spotShadowMap,X),tn.state.pointShadowMap.length>0&&Qt.setValue(H,"pointShadowMap",tn.state.pointShadowMap,X)),Z.isSkinnedMesh){Qt.setOptional(H,Z,"bindMatrix"),Qt.setOptional(H,Z,"bindMatrixInverse");let _e=Z.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),Qt.setValue(H,"boneTexture",_e.boneTexture,X))}Z.isBatchedMesh&&(Qt.setOptional(H,Z,"batchingTexture"),Qt.setValue(H,"batchingTexture",Z._matricesTexture,X),Qt.setOptional(H,Z,"batchingIdTexture"),Qt.setValue(H,"batchingIdTexture",Z._indirectTexture,X),Qt.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Qt.setValue(H,"batchingColorTexture",Z._colorsTexture,X));let wn=K.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&N.update(Z,K,Je),(di||wt.receiveShadow!==Z.receiveShadow)&&(wt.receiveShadow=Z.receiveShadow,Qt.setValue(H,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(Be.envMapIntensity.value=O.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=s0()),di){if(Qt.setValue(H,"toneMappingExposure",b.toneMappingExposure),wt.needsLights&&Au(Be,Ni),xt&&q.fog===!0&&ct.refreshFogUniforms(Be,xt),ct.refreshMaterialUniforms(Be,q,vt,Ct,f.state.transmissionRenderTarget[A.id]),wt.needsLights&&wt.numLightProbeGrids>0){let _e=S,De=0;for(let zn of f.state.lightProbeGridArray)zn.texture!==null&&(_e.textures[De]=zn.texture,_e.min[De]=zn.boundingBox.min,_e.max[De]=zn.boundingBox.max,_e.resolution[De]=zn.resolution,_e.intensity[De]=zn.intensity,De++);for(let zn in _e)_e[zn].length=De;Be.probesSH.value=_e.textures,Be.probesMin.value=_e.min,Be.probesMax.value=_e.max,Be.probesResolution.value=_e.resolution,Be.probesIntensity.value=_e.intensity}ws.upload(H,uc(wt),Be,X)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ws.upload(H,uc(wt),Be,X),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Qt.setValue(H,"center",Z.center),Qt.setValue(H,"modelViewMatrix",Z.modelViewMatrix),Qt.setValue(H,"normalMatrix",Z.normalMatrix),Qt.setValue(H,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let _e=q.uniformsGroups;for(let De=0,zn=_e.length;De<zn;De++){let pc=_e[De];pt.update(pc,Je),pt.bind(pc,Je)}}return Je}function Au(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Ru(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(A,O,K){let q=z.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),z.get(A.texture).__webglTexture=O,z.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let K=z.get(A);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,K=0){B=A,F=O,k=K;let q=null,Z=!1,xt=!1;if(A){let _t=z.get(A);if(_t.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(H.FRAMEBUFFER,_t.__webglFramebuffer),it.copy(A.viewport),ut.copy(A.scissor),bt=A.scissorTest,mt.viewport(it),mt.scissor(ut),mt.setScissorTest(bt),V=-1;return}else if(_t.__webglFramebuffer===void 0)X.setupRenderTarget(A);else if(_t.__hasExternalTextures)X.rebindTextures(A,z.get(A.texture).__webglTexture,z.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Nt=A.depthTexture;if(_t.__boundDepthTexture!==Nt){if(Nt!==null&&z.has(Nt)&&(A.width!==Nt.image.width||A.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(A)}}let Mt=A.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(xt=!0);let Lt=z.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Lt[O])?q=Lt[O][K]:q=Lt[O],Z=!0):A.samples>0&&X.useMultisampledRTT(A)===!1?q=z.get(A).__webglMultisampledFramebuffer:Array.isArray(Lt)?q=Lt[K]:q=Lt,it.copy(A.viewport),ut.copy(A.scissor),bt=A.scissorTest}else it.copy(It).multiplyScalar(vt).round(),ut.copy(Kt).multiplyScalar(vt).round(),bt=ie;if(K!==0&&(q=P),mt.bindFramebuffer(H.FRAMEBUFFER,q)&&mt.drawBuffers(A,q),mt.viewport(it),mt.scissor(ut),mt.setScissorTest(bt),Z){let _t=z.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+O,_t.__webglTexture,K)}else if(xt){let _t=O;for(let Mt=0;Mt<A.textures.length;Mt++){let Lt=z.get(A.textures[Mt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Mt,Lt.__webglTexture,K,_t)}}else if(A!==null&&K!==0){let _t=z.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_t.__webglTexture,K)}V=-1};function fc(A){let O=z.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=ue.textureFormatReadable(A.format),O.__typeReadable=ue.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,K,q,Z,xt,Tt,_t=0){if(!(A&&A.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=z.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(Mt=Mt[Tt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Lt=mt.getBoundFramebuffer(H.READ_FRAMEBUFFER);mt.bindFramebuffer(H.READ_FRAMEBUFFER,Mt);try{let Nt=A.textures[_t],qt=Nt.format,Rt=Nt.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_t);let Xt=fc(Nt);if(Xt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-q&&K>=0&&K<=A.height-Z&&H.readPixels(O,K,q,Z,ot.convert(qt),ot.convert(Rt),xt)}finally{mt.bindFramebuffer(H.READ_FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(A,O,K,q,Z,xt,Tt,_t=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=z.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(Mt=Mt[Tt]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(O>=0&&O<=A.width-q&&K>=0&&K<=A.height-Z){let Lt=mt.getBoundFramebuffer(H.READ_FRAMEBUFFER);mt.bindFramebuffer(H.READ_FRAMEBUFFER,Mt);let Nt=A.textures[_t],qt=Nt.format,Rt=Nt.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+_t);let Xt=fc(Nt);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Te),H.bufferData(H.PIXEL_PACK_BUFFER,xt.byteLength,H.STREAM_READ),H.readPixels(O,K,q,Z,ot.convert(qt),ot.convert(Rt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(H.READ_FRAMEBUFFER,Lt);let me=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Sh(H,me,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Te),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,xt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Te),H.deleteSync(me),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,K=0){let q=Math.pow(2,-K),Z=Math.floor(A.image.width*q),xt=Math.floor(A.image.height*q),Tt=O!==null?O.x:0,_t=O!==null?O.y:0;X.setTexture2D(A,0),mt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,K,0,0,Tt,_t,Z,xt),mt.unbindTexture()},this.copyTextureToTexture=function(A,O,K=null,q=null,Z=0,xt=0){let Tt,_t,Mt,Lt,Nt,qt,Rt,Xt,Te,me=A.isCompressedTexture?A.mipmaps[xt]:A.image;if(K!==null)Tt=K.max.x-K.min.x,_t=K.max.y-K.min.y,Mt=K.isBox3?K.max.z-K.min.z:1,Lt=K.min.x,Nt=K.min.y,qt=K.isBox3?K.min.z:0;else{let Qt=Math.pow(2,-Z);Tt=Math.floor(A.width*Qt),_t=Math.floor(A.height*Qt),A.isDataArrayTexture?Mt=me.depth:A.isData3DTexture?Mt=Math.floor(me.depth*Qt):Mt=1,Lt=0,Nt=0,qt=0}q!==null?(Rt=q.x,Xt=q.y,Te=q.z):(Rt=0,Xt=0,Te=0);let fe=ot.convert(O.format),Ze=ot.convert(O.type),wt;O.isData3DTexture?(X.setTexture3D(O,0),wt=H.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(X.setTexture2DArray(O,0),wt=H.TEXTURE_2D_ARRAY):(X.setTexture2D(O,0),wt=H.TEXTURE_2D),mt.activeTexture(H.TEXTURE0),mt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,O.flipY),mt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),mt.pixelStorei(H.UNPACK_ALIGNMENT,O.unpackAlignment);let tn=mt.getParameter(H.UNPACK_ROW_LENGTH),te=mt.getParameter(H.UNPACK_IMAGE_HEIGHT),Di=mt.getParameter(H.UNPACK_SKIP_PIXELS),Je=mt.getParameter(H.UNPACK_SKIP_ROWS),Sr=mt.getParameter(H.UNPACK_SKIP_IMAGES);mt.pixelStorei(H.UNPACK_ROW_LENGTH,me.width),mt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,me.height),mt.pixelStorei(H.UNPACK_SKIP_PIXELS,Lt),mt.pixelStorei(H.UNPACK_SKIP_ROWS,Nt),mt.pixelStorei(H.UNPACK_SKIP_IMAGES,qt);let di=A.isDataArrayTexture||A.isData3DTexture,Ni=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let Qt=z.get(A),Be=z.get(O),wn=z.get(Qt.__renderTarget),_e=z.get(Be.__renderTarget);mt.bindFramebuffer(H.READ_FRAMEBUFFER,wn.__webglFramebuffer),mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let De=0;De<Mt;De++)di&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,z.get(A).__webglTexture,Z,qt+De),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,z.get(O).__webglTexture,xt,Te+De)),H.blitFramebuffer(Lt,Nt,Lt+Tt,Nt+_t,Rt,Xt,Rt+Tt,Xt+_t,H.DEPTH_BUFFER_BIT,H.NEAREST);mt.bindFramebuffer(H.READ_FRAMEBUFFER,null),mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||z.has(A)){let Qt=z.get(A),Be=z.get(O);mt.bindFramebuffer(H.READ_FRAMEBUFFER,I),mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let wn=0;wn<Mt;wn++)di?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Qt.__webglTexture,Z,qt+wn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Qt.__webglTexture,Z),Ni?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Be.__webglTexture,xt,Te+wn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Be.__webglTexture,xt),Z!==0?H.blitFramebuffer(Lt,Nt,Lt+Tt,Nt+_t,Rt,Xt,Rt+Tt,Xt+_t,H.COLOR_BUFFER_BIT,H.NEAREST):Ni?H.copyTexSubImage3D(wt,xt,Rt,Xt,Te+wn,Lt,Nt,Tt,_t):H.copyTexSubImage2D(wt,xt,Rt,Xt,Lt,Nt,Tt,_t);mt.bindFramebuffer(H.READ_FRAMEBUFFER,null),mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ni?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(wt,xt,Rt,Xt,Te,Tt,_t,Mt,fe,Ze,me.data):O.isCompressedArrayTexture?H.compressedTexSubImage3D(wt,xt,Rt,Xt,Te,me.width,me.height,Mt,fe,me.data):H.texSubImage3D(wt,xt,Rt,Xt,Te,Tt,_t,Mt,fe,Ze,me):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,xt,Rt,Xt,Tt,_t,fe,Ze,me.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,xt,Rt,Xt,me.width,me.height,fe,me.data):H.texSubImage2D(H.TEXTURE_2D,xt,Rt,Xt,Tt,_t,fe,Ze,me);mt.pixelStorei(H.UNPACK_ROW_LENGTH,tn),mt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,te),mt.pixelStorei(H.UNPACK_SKIP_PIXELS,Di),mt.pixelStorei(H.UNPACK_SKIP_ROWS,Je),mt.pixelStorei(H.UNPACK_SKIP_IMAGES,Sr),xt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&H.generateMipmap(wt),mt.unbindTexture()},this.initRenderTarget=function(A){z.get(A).__webglFramebuffer===void 0&&X.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?X.setTextureCube(A,0):A.isData3DTexture?X.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?X.setTexture2DArray(A,0):X.setTexture2D(A,0),mt.unbindTexture()},this.resetState=function(){F=0,k=0,B=null,mt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var au=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;Vt.common+=`
`+au;Vt.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var nt=(i=0,t=0,e=0)=>new Y(i,t,e),Jt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Un=(i,t,e)=>i+(t-i)*e,r0={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},lu,wo,cu,Ri=i=>{let t=lu[i],e={...t};for(let[n,[s,r,a]]of Object.entries(t.a))e[n]=new r0[s](wo,cu+r,a);return e},Ao=async i=>{let t=await fetch("assets/"+i);if(!t.ok)throw Error(i);return createImageBitmap(await t.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"})},Nn=async(i,{srgb:t=!0,repeat:e,flip:n=!1}={})=>{let s=new Ve(await Ao(i));return s.flipY=n,t&&(s.colorSpace=Ie),e&&(s.wrapS=s.wrapT=xi,s.repeat.setScalar(e)),s.anisotropy=4,s.needsUpdate=!0,s};async function Kl(i,t,e,n){let s=Object.assign(document.createElement("canvas"),{width:t,height:t}),r=s.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(t*t*4*i.length);i.forEach(([c,h,p],x)=>{r.setTransform(1,0,0,-1,0,t),r.drawImage(c,0,h,c.width,p,0,0,t,t),a.set(r.getImageData(0,0,t,t).data,x*t*t*4)});let l=new ki(a,t,t,i.length);return l.wrapS=l.wrapT=xi,l.minFilter=oi,l.magFilter=we,l.generateMipmaps=!0,l.anisotropy=4,e&&(l.colorSpace=Ie),l.needsUpdate=!0,l}var To=nt(Math.sin(-.84)*Math.cos(.62),Math.sin(.62),-Math.cos(-.84)*Math.cos(.62)),ou=`uniform highp sampler2DShadow uShade; uniform mat4 uSunM; uniform vec3 uSun,uHaze,uCam;
float lit(vec3 p){ vec4 q=uSunM*vec4(p,1.); vec3 s=q.xyz*.5+.5; if(s.x<0.||s.x>1.||s.y<0.||s.y>1.) return 1.; return texture(uShade,vec3(s.xy,s.z-.0003)); }
vec3 air(vec3 c,vec3 p){ vec3 v=p-uCam; float d=length(v), a=1.-exp(-pow(d*.021,2.)-d*.006), g=pow(max(0.,dot(v/d,uSun)),6.); return mix(c,uHaze*(.92+vec3(.55,.32,.1)*g),a); }
vec3 day(vec3 alb,vec3 n,float s){ return alb*(vec3(5.2,3.3,1.85)*.62*max(0.,dot(n,uSun))*s+mix(vec3(.2,.16,.14),vec3(.56,.55,.63),n.y*.5+.5)+uHaze*.26*max(0.,dot(n,normalize(vec3(uSun.x,0.,uSun.z))))); }
`;async function hu(i,t,e){let n=(()=>{let B=0;return V=>V.then(J=>(e(++B/19),J))})(),s=n(fetch("assets/shapes.bin").then(B=>{if(!B.ok)throw Error("shapes");return new Response(B.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()})),r=Promise.all([...Array(11).keys()].map(B=>n(Ao(`wall${B}.webp`)))),[a,l,c,h,p,x]=await Promise.all([n(Ao("rough.webp")),n(Ao("light.webp")),n(Nn("road.webp",{repeat:1})),n(Nn("sky.webp",{srgb:!1})),n(Nn("cars.webp")),n(Nn("paint.webp",{srgb:!1}))]);wo=await s;let m=new DataView(wo).getUint32(0,!0);lu=JSON.parse(new TextDecoder().decode(new Uint8Array(wo,4,m))),cu=4+m+(4-m%4)%4;let _=Ri("env"),M=2048,C=new sn(M,M,{depthTexture:new Ln(M,M,pn),minFilter:ge,magFilter:ge});C.depthTexture.compareFunction=pr,C.depthTexture.minFilter=C.depthTexture.magFilter=we;let d=new qi(-27,27,19,-19,1,110);d.position.copy(To).multiplyScalar(55),d.lookAt(0,0,0),d.updateMatrixWorld(),d.updateProjectionMatrix();let u={uShade:{value:C.depthTexture},uSunM:{value:new Wt().multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)},uSun:{value:To},uHaze:{value:nt(..._.haze)},uCam:{value:nt()},uT:{value:0}},g=await r,v=await Kl(g.map(B=>[B,0,B.height]),1024,!0),S=await Kl([...Array(11).keys()].map(B=>[a,B*512,512]),512,!1),T=await Kl([...Array(11).keys()].map(B=>[l,B*512,512]),256,!0);for(let B of[v,S,T])i.initTexture(B),B.image.data=null;let f=new ze({uniforms:{...u,uW:{value:v},uG:{value:S},uL:{value:T}},vertexShader:"attribute vec4 col; attribute vec3 nor; varying vec3 vP,vN,vC,vU; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*nor; vC=col.rgb*1.3; vU=vec3(uv,floor(col.a*255.+.5)); gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`precision highp sampler2DArray; precision highp sampler2DShadow; uniform sampler2DArray uW,uG,uL; varying vec3 vP,vN,vC,vU; ${ou}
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
}`}),o=new nn;t.add(o);let y=B=>(B.matrixAutoUpdate=!1,B.updateMatrix(),B),w=(B,V,J={})=>new ze({side:J.side||Jn,uniforms:{...u,...J.u},vertexShader:"uniform float uT; varying vec3 vP,vN; varying vec4 vC; varying vec2 vU; "+B,fragmentShader:`precision highp sampler2DShadow; precision highp sampler2DArray; uniform sampler2D uR,uM; uniform sampler2DArray uW; varying vec3 vP,vN; varying vec4 vC; varying vec2 vU; ${ou}
#include <common>
void main(){ vec3 c; ${V} gl_FragColor=vec4(air(c,vP),1.);
#include <colorspace_fragment>
}`});c.anisotropy=8;let b=new oe(new Dn(400,400).rotateX(-Math.PI/2),w("void main(){ vP=position; vN=vec3(0.,1.,0.); vC=vec4(1.); vU=vec2(position.x/8.,position.z/5.2)+vec2(.5,.5); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }","vec3 t=texture2D(uR,vU).rgb; c=day(t*.8,vec3(0.,1.,0.),lit(vP));",{u:{uR:{value:c}}}));b.frustumCulled=!1,o.add(y(b));let L=new oe(new Xi(1,48,32),new ze({uniforms:{uS:{value:h}},side:Ue,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*300.,1.)); }",fragmentShader:"uniform sampler2D uS; varying vec3 d; void main(){ vec3 v=normalize(d); float u=atan(v.z,v.x)/6.2831853+.5, y=clamp((degrees(asin(v.y))+11.25)/101.25,.002,.998); gl_FragColor=vec4(textureGrad(uS,vec2(u,1.-y),vec2(0.),vec2(0.)).rgb,1.); }"}));L.frustumCulled=!1,L.renderOrder=1,o.add(L),h.wrapS=xi,h.generateMipmaps=!1,h.minFilter=we;let D=new Vi(_.px,_.w,_.h,xn,gn);D.mapping=Ji,D.flipY=!1,D.minFilter=D.magFilter=we,D.needsUpdate=!0;{let B=_.w*4,V=new Uint16Array(_.px.length);for(let J=0;J<_.h;J++)V.set(_.px.subarray(J*B,J*B+B),(_.h-1-J)*B);D.image.data=V}let P=new As(i);t.environment=P.fromEquirectangular(D).texture,t.environmentIntensity=.8;let I=new ir("#ffcf9c",5.2);I.position.copy(To).multiplyScalar(10),t.add(I);let U=new Hi,F=new dn({side:Se,colorWrite:!1});U.overrideMaterial=F,U.matrixWorldAutoUpdate=!1;let k={U:u,mat:f,flat:w,cars:p,paint:x,wall:v,ground:0,solids:new Set,dirty:!0,light:I,sun:To,haze:u.uHaze.value,update(B,V){u.uT.value=B,u.uCam.value.copy(V)},shade(){if(!k.dirty)return;k.dirty=!1;let B=i.xr.enabled,V=i.getRenderTarget();i.xr.enabled=!1;let J=[...k.solids],it=J.map(ut=>ut.parent);J.forEach(ut=>{ut.parent=U}),U.children=J,i.setRenderTarget(C),i.clear(),i.render(U,d),i.setRenderTarget(V),i.xr.enabled=B,J.forEach((ut,bt)=>{ut.parent=it[bt]}),U.children=[]}};return k}async function uu(i){let t=Ri("arm"),e=Ri("hair"),n=await Nn("arm.webp"),s=await Nn("skin_n.webp",{srgb:!1,repeat:11}),r=[],a=(d,u,g)=>{let v=new Me,S=f=>{let o=new Float32Array(f);if(u)for(let y=0;y<o.length;y+=3)o[y]*=-1;return new ee(o,3)};v.setAttribute("position",S(d.pos)),v.setAttribute("normal",S(d.nor)),g?(v.setAttribute("pos2",S(d.pos2)),v.setAttribute("nor2",S(d.nor2)),v.setAttribute("uv",new ee(d.uv,2))):v.setAttribute("color",new ee(d.col,4,!0));let T=d.idx.slice();if(u)for(let f=0;f<T.length;f+=3)[T[f],T[f+1]]=[T[f+1],T[f]];return v.setIndex(new ee(T,1)),v};for(let d of[!0,!1]){let u={uHand:{value:new Wt},uArm:{value:new Wt},uFist:{value:0}},g=(T,f)=>(T.onBeforeCompile=o=>{Object.assign(o.uniforms,u),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uHand,uArm; uniform float uFist; ${f?"attribute vec3 pos2,nor2;":"varying vec3 vRoot;"}`).replace("#include <beginnormal_vertex>",`float kw=smoothstep(-.03,.075,position.z); vec3 n0=${f?"mix(nor2,normal,uFist)":"normal"}; vec3 objectNormal=normalize(mix(mat3(uHand)*n0,mat3(uArm)*n0,kw));`).replace("#include <begin_vertex>",`vec3 p0=${f?"mix(pos2,position,uFist)":"position"}; vec3 transformed=mix((uHand*vec4(p0,1.)).xyz,(uArm*vec4(p0,1.)).xyz,kw);`),f||(o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <color_fragment>","diffuseColor.rgb*=vColor.rgb*vColor.rgb;"))},T.customProgramCacheKey=()=>"arm"+f,T),v=new oe(a(t,d,!0),g(new Zn({map:n,normalMap:s,normalScale:new kt(1.3,1.3),color:"#5c5250",roughness:.62}),!0)),S=new oe(a(e,d,!1),g(new Zn({vertexColors:!0,roughness:.55,side:Se,envMapIntensity:.6}),!1));for(let T of[S,v])T.frustumCulled=!1,T.matrixAutoUpdate=!1,T.visible=!1,i.add(T);r.push({left:d,side:d?-1:1,u,skin:v,hair:S,pos:nt(0,1,-.3),quat:new ye,fist:0,want:1,knuckle:nt(),last:nt(),vel:nt(),hist:[],elbow:nt(),wrist:nt(),on:!1,rest:0})}let l=nt(0,-.035,-.17),c=nt(0,-.03,-.25),h=nt(),p=new ye,x=nt(),m=nt(),_=nt(),M=nt(),C=new an;return{L:r,update(d,u,g,v){d.fist+=Jt(d.want-d.fist,-u*9,u*9),d.u.uFist.value=d.fist,d.wrist.copy(l).negate().applyQuaternion(d.quat).add(d.pos),d.u.uHand.value.compose(d.wrist,d.quat,nt(1,1,1)),h.set(0,0,1).applyQuaternion(d.quat),C.setFromQuaternion(v,"YXZ"),x.set(d.side*.26,-.42,.12).applyAxisAngle(nt(0,1,0),C.y).add(g).sub(d.wrist).normalize(),M.copy(h).multiplyScalar(.45).addScaledVector(x,.75).normalize(),_.set(0,1,0).applyQuaternion(d.quat),m.crossVectors(_,M).normalize(),_.crossVectors(M,m),d.u.uArm.value.makeBasis(m,_,M).setPosition(d.wrist),d.elbow.copy(d.wrist).addScaledVector(M,.56),d.last.copy(d.knuckle),d.knuckle.copy(c).applyQuaternion(d.quat).add(d.wrist),d.hist.push([d.knuckle.clone(),u]),d.hist.length>4&&d.hist.shift();let S=0;for(let T=1;T<d.hist.length;T++)S+=d.hist[T][1];S>0&&d.vel.copy(d.knuckle).sub(d.hist[0][0]).divideScalar(S),d.skin.visible=d.hair.visible=d.on}}}var Ql={right:new ye().setFromRotationMatrix(new Wt().makeBasis(nt(0,0,1),nt(1,0,0),nt(0,1,0))),left:new ye().setFromRotationMatrix(new Wt().makeBasis(nt(0,0,-1),nt(-1,0,0),nt(0,1,0)))};var ne=(i,t)=>i+Math.random()*(t-i),jn=new Ne,Ro=new Wt().makeScale(0,0,0);async function du(i,t){let n=await Nn("boom.webp",{srgb:!1}),s=new Dn(1,1),r=new sr;n.generateMipmaps=!1,n.minFilter=we,r.index=s.index,r.setAttribute("position",s.attributes.position);let a=new Yn(new Float32Array(336),4),l=new Yn(new Float32Array(336),4);for(let v of[a,l])v.setUsage(Ki);r.setAttribute("iP",a),r.setAttribute("iD",l),r.instanceCount=0;let c=new oe(r,new ze({transparent:!0,depthWrite:!1,blending:Ca,blendSrc:Ia,blendDst:ar,uniforms:{uB:{value:n},...t.U},vertexShader:"attribute vec4 iP,iD; uniform vec3 uCam; varying vec2 u; varying vec4 k; varying vec3 vP; void main(){ vec3 f=normalize(uCam-iP.xyz), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); float c=cos(iD.y),s=sin(iD.y); vec2 p=mat2(c,s,-s,c)*position.xy; u=position.xy+.5; k=iD; vP=iP.xyz+(r*p.x+o*p.y)*iP.w; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`uniform sampler2D uB; uniform vec3 uHaze,uCam; varying vec2 u; varying vec4 k; varying vec3 vP;
#include <common>
vec4 fr(float i){ return texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+vec2(u.x,1.-u.y)*.96+.02)*.125); } void main(){ float i=floor(k.x); vec4 t=mix(fr(i),fr(min(63.,i+1.)),k.x-i); float a=t.a*k.z; if(a<.012) discard; float du=step(k.w,-.5); float g=t.g*max(0.,k.w); vec3 alb=mix(vec3(.03),vec3(.13,.12,.115),smoothstep(10.,50.,k.x)); alb=mix(alb,vec3(.36,.31,.26),du); vec3 c=alb*(vec3(5.2,2.9,1.3)*pow(t.r,1.3)*1.2+uHaze*(t.b*.9+.15)); c+=vec3(pow(g,1.5)*8.,pow(g,2.4)*3.2,pow(g,4.4)*1.2)+vec3(.9,.25,.04)*g*(1.-t.r)*1.2; float d=distance(vP,uCam); c=mix(c,uHaze,1.-exp(-d*.02)); gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*a,a); }`}));c.frustumCulled=!1,c.renderOrder=6,i.add(c);let h=[],p=(v,S,T)=>{let f=new Gi(S,T,v);f.frustumCulled=!1,f.instanceMatrix.setUsage(Ki);for(let o=0;o<v;o++)f.setMatrixAt(o,Ro);return f.setColorAt(0,new Ht),i.add(f),{I:f,n:v,i:0,L:[]}},x=p(110,new Si(.3,1,1,4),new dn),m=(()=>{let v=new Me;return v.setAttribute("position",new ae([-1,0,-.5,.2,.25,-.6,1,0,.1,.4,-.2,.6,-.7,.15,.5],3)),v.setIndex([0,1,4,1,3,4,1,2,3]),v.computeVertexNormals(),p(90,v,new Zn({roughness:.5,metalness:.3,side:Se}))})(),_=p(48,new Si(.6,1,1,5),new dn({color:new Ht(9,6,2.2)})),M=new Ht,C=nt(0,1,0),d=nt(),u=(v,S,T,f,o,y)=>{let w=v.i++%v.n;v.L[w]={p:S.clone(),v:T,life:f,max:f,s:o,r:nt(ne(0,6),ne(0,6),ne(0,6)),w:nt(ne(-9,9),ne(-9,9),ne(-9,9))},v.I.setColorAt(w,M.set(y)),v.I.instanceColor&&(v.I.instanceColor.needsUpdate=!0)},g=(v,S,T,f,o,y,w={})=>{h.length>=84&&h.shift(),h.push({p:v.clone(),s0:S,s1:T,f0:f,f1:o,life:y,t:-(w.wait||0),v:w.v||nt(),r:ne(0,6.28),a:w.a??1,heat:w.heat??1})};return{cloud:g,bullets:_,OFF:Ro,boom(v,S=1,T=nt()){for(let f=0;f<4;f++)g(nt(ne(-1,1),ne(-.8,1),ne(-1,1)).multiplyScalar(.16*S).add(v),.22*S,ne(.5,.75)*S,1,44,ne(1,1.5),{v:T.clone().multiplyScalar(.12).add(nt(0,.25,0)),wait:f*.03});g(v,.35*S,.55*S,0,12,.22,{heat:1.15})},burst(v,S,T,f=26,o=1){for(let y=0;y<f;y++)d.set(ne(-1,1),ne(-.7,1),ne(-1,1)).normalize(),u(x,v,d.clone().multiplyScalar(ne(1,4.5)*o).addScaledVector(S,ne(.1,.7)),ne(.25,.8),ne(.0012,.0026),new Ht(9,4.5,1.4));if(T)for(let y=0;y<f*.7;y++)d.set(ne(-1,1),ne(-.5,1),ne(-1,1)),u(m,v,d.clone().multiplyScalar(ne(.4,2)*o).addScaledVector(S,ne(.1,.8)),ne(1.2,2.6),ne(.006,.024),T[y%T.length])},dust(v,S=1,T=nt(),f=0){g(v,.18*S,ne(.5,.75)*S,20,62,ne(1.5,2.6),{v:T.clone().multiplyScalar(.2).add(nt(ne(-.06,.06),ne(.02,.14),ne(-.06,.06))),heat:-1,a:.62,wait:f})},smoke(v,S,T=1){g(v,.1*T,.34*T,18,60,1.6,{v:S.clone().multiplyScalar(.1).add(nt(0,.12,0)),heat:0,a:.75})},update(v,S){for(let f=h.length-1;f>=0;f--){let o=h[f];if(o.t+=v/o.life,o.t>=1){h.splice(f,1);continue}o.p.addScaledVector(o.v,v),o.z=o.p.distanceToSquared(S)}let T=h.filter(f=>f.t>=0).sort((f,o)=>o.z-f.z);T.forEach((f,o)=>{let y=1-(1-f.t)**2.2,w=Un(f.s0,f.s1,y),b=Jt((Math.sqrt(f.z)-w*.5)*5,.12,1);a.setXYZW(o,f.p.x,f.p.y,f.p.z,w),l.setXYZW(o,Un(f.f0,f.f1,f.t),f.r,f.a*b*Jt((1-f.t)*4),f.heat)}),r.instanceCount=T.length,a.needsUpdate=l.needsUpdate=!0,x.L.forEach((f,o)=>{if(f.life<=0)return;if(f.life-=v,f.life<=0)return x.I.setMatrixAt(o,Ro);f.v.y-=5*v,f.v.multiplyScalar(1-v*1.6),f.p.addScaledVector(f.v,v);let y=f.v.length();jn.position.copy(f.p),jn.quaternion.setFromUnitVectors(C,d.copy(f.v).divideScalar(y||1));let w=f.s*f.life/f.max;jn.scale.set(w,.006+y*.016,w),jn.updateMatrix(),x.I.setMatrixAt(o,jn.matrix)}),x.I.instanceMatrix.needsUpdate=!0,m.L.forEach((f,o)=>{if(!(f.life<=0)){if(f.life-=v,f.life<=0)return m.I.setMatrixAt(o,Ro);f.v.y-=4*v,f.v.multiplyScalar(1-v*.8),f.p.addScaledVector(f.v,v),jn.position.copy(f.p),jn.rotation.set(f.r.x+=f.w.x*v,f.r.y+=f.w.y*v,f.r.z+=f.w.z*v),jn.scale.setScalar(f.s*Math.min(1,f.life*3)),jn.updateMatrix(),m.I.setMatrixAt(o,jn.matrix)}}),m.I.instanceMatrix.needsUpdate=!0}}}var Bt,ci,Is={},Co,fu=["boom1","boom2","heli","plane","shot"],a0=Promise.all(fu.map(i=>fetch(`assets/${i}.mp3`).then(t=>t.arrayBuffer()).catch(()=>null))),Fn=(i,t=1.4)=>{let e=Bt.createPanner();return e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=t,e.rolloffFactor=1,e.connect(ci),e.move=n=>{e.positionX.value=n.x,e.positionY.value=n.y,e.positionZ.value=n.z},e.move(i),e},ln=(i,t,e,n,s,r="lowpass",a=0)=>{let l=Bt.currentTime+a,c=Bt.createBufferSource(),h=Bt.createBiquadFilter(),p=Bt.createGain();c.buffer=Co,h.type=r,h.frequency.setValueAtTime(t,l),h.frequency.exponentialRampToValueAtTime(e,l+n),p.gain.setValueAtTime(s,l),p.gain.exponentialRampToValueAtTime(.001,l+n),c.connect(h).connect(p).connect(i),c.start(l,Math.random()),c.stop(l+n)},Sn=(i,t,e,n,s,r="sine",a=0)=>{let l=Bt.currentTime+a,c=Bt.createOscillator(),h=Bt.createGain();c.type=r,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(e,l+n),h.gain.setValueAtTime(s,l),h.gain.exponentialRampToValueAtTime(.001,l+n),c.connect(h).connect(i),c.start(l),c.stop(l+n)},jl=(i,t,e,n=1,s=0)=>{if(!Is[i])return;let r=Bt.createBufferSource(),a=Bt.createGain();r.buffer=Is[i],r.playbackRate.value=n,a.gain.value=e,r.connect(a).connect(t),r.start(Bt.currentTime+s)},de={async start(){if(Bt)return Bt.resume();Bt=new AudioContext;let i=Bt.createDynamicsCompressor();ci=Bt.createGain(),ci.gain.value=.9,ci.connect(i).connect(Bt.destination),Co=Bt.createBuffer(1,Bt.sampleRate*3,Bt.sampleRate);let t=Co.getChannelData(0);for(let l=0;l<t.length;l++)t[l]=Math.random()*2-1;let e=Bt.createBufferSource(),n=Bt.createBiquadFilter(),s=Bt.createGain(),r=Bt.createOscillator(),a=Bt.createGain();e.buffer=Co,e.loop=!0,n.type="bandpass",n.frequency.value=330,n.Q.value=.5,s.gain.value=.07,r.frequency.value=.13,a.gain.value=.03,r.connect(a).connect(s.gain),e.connect(n).connect(s).connect(ci),e.start(),r.start(),(await a0).forEach((l,c)=>l&&Bt.decodeAudioData(l).then(h=>Is[fu[c]]=h,()=>{}))},ears(i,t,e){if(!Bt)return;let n=Bt.listener;n.positionX?(n.positionX.value=i.x,n.positionY.value=i.y,n.positionZ.value=i.z,n.forwardX.value=t.x,n.forwardY.value=t.y,n.forwardZ.value=t.z,n.upX.value=e.x,n.upY.value=e.y,n.upZ.value=e.z):(n.setPosition(i.x,i.y,i.z),n.setOrientation(t.x,t.y,t.z,e.x,e.y,e.z))},engine(i,t){if(!Bt||!Is[i])return null;let e=Fn(t,1.1),n=Bt.createBufferSource(),s=Bt.createGain();return n.buffer=Is[i],n.loop=!0,n.playbackRate.value=i==="plane"?1.15+Math.random()*.2:1,s.gain.value=.55,n.connect(s).connect(e),n.start(0,Math.random()*Is[i].duration),{move:(r,a)=>{e.move(r),a&&(n.playbackRate.value=a)},stop:()=>{s.gain.setTargetAtTime(0,Bt.currentTime,.05),n.stop(Bt.currentTime+.3),setTimeout(()=>e.disconnect(),500)}}},smash(i,t=1){if(!Bt)return;let e=Fn(i,3);Sn(e,150,34,.28,1.3*t),ln(e,5200,300,.3,.9*t);for(let n of[412,633,1120,1730])Sn(e,n*(1+Math.random()*.1),n*.92,.25+Math.random()*.3,.13*t,"triangle",.01);jl("boom1",e,.95*t,1.05,.03)},bump(i){if(!Bt)return;let t=Fn(i,2);Sn(t,120,50,.14,.7),ln(t,1800,300,.12,.4)},clang(i){if(!Bt)return;let t=Fn(i,1.5);Sn(t,900+Math.random()*500,500,.09,.25,"triangle"),ln(t,4e3,1200,.05,.3,"highpass")},hurt(){Bt&&(Sn(ci,95,42,.3,.8),ln(ci,700,90,.25,.6))},fall(i,t){Bt&&jl("boom2",Fn(i,9),1,.85,t)},gun(i){Bt&&jl("shot",Fn(i,2.2),.5,.95+Math.random()*.15)},woosh(i){Bt&&ln(Fn(i,1),400,1400,.16,.25,"bandpass")},step(i,t=1){if(!Bt)return;let e=Fn(i,2);Sn(e,62,30,.3,.9*t),ln(e,380,60,.22,.5*t)},crunch(i,t=1){if(!Bt)return;let e=Fn(i,1.6);ln(e,3400,500,.16,.7*t);for(let n of[310,520,870,1390])Sn(e,n*(1+Math.random()*.3),n*.55,.1+Math.random()*.16,.16*t,"square",Math.random()*.05);Sn(e,110,45,.16,.7*t),ln(e,7e3,5200,.3,.16*t,"highpass",.04)},wall(i,t=1){if(!Bt)return;let e=Fn(i,2.2);Sn(e,92,30,.34,1.2*t),ln(e,2400,160,.5,.9*t),ln(e,900,90,1.1,.5*t,"lowpass",.1);for(let n=0;n<6;n++)ln(e,1900+Math.random()*2500,500,.05,.35*t,"bandpass",.15+Math.random()*.8);ln(e,8e3,6e3,.35,.14*t,"highpass",.03)},roar(i,t=1){if(!Bt)return;let e=Fn(i,5);ln(e,260,60,3.4,1.5*t),ln(e,1300,140,2.6,.55*t),Sn(e,44,24,2.6,1.1*t)},drum(){if(Bt)for(let i=0;i<4;i++)Sn(ci,105,44,.22,.8,"sine",i*.17)},end(){Bt&&Sn(ci,220,55,1.2,.5,"triangle")}};var ke=(i,t)=>i+Math.random()*(t-i),Ps=nt(0,1,0),o0=new ye,On=nt(),je=nt(),pu=new Wt,mu=(i,t,e)=>{pu.lookAt(nt(),t,Ps),i.quaternion.setFromRotationMatrix(pu).multiply(o0.setFromAxisAngle(nt(0,0,1),e))},l0={plane:[[nt(0,.01,-.02),nt(.05,.06,.3)],[nt(0,.015,-.155),nt(.36,.07,.07)]],heli:[[nt(0,.1,0),nt(.09,.1,.22)],[nt(0,.11,.35),nt(.04,.06,.2)],[nt(0,.2,.01),nt(.3,.02,.3)]]},c0={plane:["#c9a93a","#2c6ea0","#b8b4a8","#3c3834"],heli:["#4a5320","#77786e","#23251f"]};async function gu(i,t,e,n){let s={},r={},a={plane:["body","tail","wing"],heli:["body","tail"]};for(let d of["plane","heli"]){r[d]=new Zn({map:await Nn(d+".webp"),roughness:d==="plane"?.42:.7,metalness:.08,side:Se});for(let u of a[d]){let g=Ri(`${d}_${u}`),v=new Me;v.setAttribute("position",new ee(g.pos,3)),v.setAttribute("normal",new ee(g.nor,3)),v.setAttribute("uv",new ee(g.uv,2)),v.setIndex(new ee(g.idx,1)),v.computeBoundingBox();let S=v.boundingBox.getCenter(nt());v.translate(-S.x,-S.y,-S.z),s[d+u]=[v,S]}}let l=(d,u,g)=>{let v=Object.assign(document.createElement("canvas"),{width:128,height:128}),S=v.getContext("2d");S.translate(64,64);for(let f=0;f<120;f++)S.fillStyle=`rgba(${u},${.12+.3*Math.abs(Math.cos(f/120*Math.PI*g))**10})`,S.beginPath(),S.moveTo(0,0),S.arc(0,0,63,f/120*6.2832,(f+1.1)/120*6.2832),S.fill();let T=new Wi(v);return T.colorSpace=Ie,[new js(d,28),new dn({map:T,transparent:!0,depthWrite:!1,side:Se,color:"#9a8878"})]},c=l(.098,"60,45,34",2),h=l(.49,"30,30,30",2),p=[],x=[],m=[],_={L:p,wrecks:x,bul:m},M=d=>{let u=new nn;u.userData.parts=a[d].map(v=>{let[S,T]=s[d+v],f=new oe(S,r[d]);return f.position.copy(T),f.name=v,u.add(f),f});let g=new oe(...d==="plane"?c:h);return d==="plane"?g.position.set(0,.009,-.246):(g.rotation.x=-Math.PI/2,g.position.set(0,.2,.015)),g.renderOrder=4,u.add(g),u.userData.spin=g,u},C=(d,u,g)=>{let v=nt(0,d.kind==="plane"?.04:.02,-.26).applyQuaternion(d.g.quaternion).add(d.p),S=u.clone().sub(v).normalize().multiplyScalar(g);m.push({p:v,v:S,life:5,who:d}),de.gun(v),t.cloud(v,.05,.1,2,10,.08)};return Object.assign(_,{clear(){for(let d of p)i.remove(d.g),d.snd?.stop();p.length=0,m.length=0},add(d,u,g,v=0){let S=-v+ke(-.9,.9),T=M(d),f={kind:d,g:T,p:nt(Math.sin(S)*24+g.x,ke(3.6,5),-Math.cos(S)*24+g.z),v:nt(),roll:0,t:0,mode:"come",side:Math.random()<.5?-1:1,next:ke(1,2),gone:0,hp:1,wave:u,passes:0,shy:0};return f.goal=nt(),f.v.copy(g).sub(f.p).normalize().multiplyScalar(5),p.push(f),i.add(T),f.snd=de.engine(d,f.p),this.aim(f,g),f},aim(d,u){let g=On.copy(d.p).sub(u).setY(0).normalize(),v=je.crossVectors(g,Ps);if(d.goal.copy(u).addScaledVector(g,d.kind==="plane"?.5:.84).addScaledVector(v,d.side*(d.kind==="plane"?ke(.42,.6):ke(0,.3))),d.goal.y=u.y+(d.kind==="plane"?ke(-.32,.08):ke(-.42,-.2)),d.goal.y=Math.max(.75,d.goal.y),d.off=(d.off||nt()).copy(d.goal).sub(u),d.kind==="heli"||n.solid(d.goal,.3)){let S=-1;for(let T=0;T<10;T++){let f=Math.random()*6.283,o=d.kind==="plane"?.7:.92;je.set(Math.sin(f)*o,d.off.y,-Math.cos(f)*o);let y=!n.solid(On.copy(u).add(je),.3),w=(y?2:0)+je.dot(g)*.8+Math.random()*.3;w>S&&(S=w,d.off.copy(je))}}},update(d,u,g,v,S){for(let f=p.length-1;f>=0;f--){let o=p[f],y=o.p.distanceTo(g),w=1+Math.min(1,o.wave*.07);o.t+=d,o.shy-=d,o.goal.copy(g).add(o.off);let b=On,L;if(o.kind==="plane"){if(o.mode==="come"){L=Un(1.5,5,Jt((y-1.2)/6))*(y<2?1:w),b.copy(o.goal);let P=Math.hypot(o.goal.x-o.p.x,o.goal.z-o.p.z);b.y=Un(o.goal.y,3.3,Jt((P-1.1)/2.6)),b.sub(o.p);let I=b.dot(o.v);(b.length()<.16||y<1.4&&I<0)&&(o.mode="pass",o.out=o.v.clone().normalize(),o.passT=0,de.woosh(o.p)),b.normalize().multiplyScalar(L)}else{o.passT+=d;let P=o.out;if(L=Un(1.9,9,Jt((o.passT-.35)/1.5)),b.copy(P).setY(.75+(o.p.y>3.6?-.7:0)).normalize().multiplyScalar(L),o.passT>3.2){if(o.out.applyAxisAngle(Ps,d*1.5*o.side),y>15){if(o.passes++,o.passes>2){this.drop(f),S.away(o);continue}o.mode="come",o.side*=-1,this.aim(o,g)}y>34&&(o.mode="come",this.aim(o,g))}}o.v.lerp(b,1-Math.exp(-d*(y<3?7:2.2)));let D=je.copy(o.v).cross(b).y;o.roll+=(Jt(D*.12+(o.mode==="pass"&&o.passT<.7?o.side*.45:0),-.9,.9)-o.roll)*Math.min(1,d*3),o.p.addScaledVector(o.v,d),mu(o.g,o.v,o.roll)}else{let D=o.mode==="come"?2.6:0;if(o.mode==="come")b.copy(o.p).sub(g).setY(0).normalize().multiplyScalar(D).add(g),b.y=(y>4.5?3.3:2.5)+Math.sin(u+o.side)*.15,o.hover=(o.hover||0)+(y<3.6?d:0),o.hover>2.2&&(o.mode="near",o.nearT=0,this.aim(o,g));else if(o.mode==="near")b.copy(o.goal),Math.hypot(o.goal.x-o.p.x,o.goal.z-o.p.z)>.7&&(b.y=2.3),b.x+=Math.sin(u*1.7+o.side)*.08,b.y+=Math.sin(u*2.3)*.05,o.nearT+=d,o.nearT>5&&(o.mode="back",o.backT=0,o.passes++,o.passes>2&&(o.leave=!0));else{if(b.copy(o.p).sub(g).setY(0).normalize().multiplyScalar(o.leave?40:2.6).add(g),b.y=o.leave?7:2.6,o.backT+=d,o.leave&&y>24){this.drop(f),S.away(o);continue}!o.leave&&o.backT>2&&(o.mode="come",o.hover=1.4)}b.sub(o.p);let P=b.length();b.multiplyScalar(Math.min(o.mode==="near"?1.7:4.5,P*1.4)/(P||1)),o.shy>0&&b.copy(o.v),o.v.lerp(b,1-Math.exp(-d*2.4)),o.p.addScaledVector(o.v,d),je.copy(g).sub(o.p).setY(0).normalize(),o.mode==="near"&&je.applyAxisAngle(Ps,o.side*.9),o.leave&&je.copy(o.v).setY(0);let I=o.fw||=je.clone();I.lerp(je,1-Math.exp(-d*2.5)).normalize(),mu(o.g,I,Jt(-o.v.dot(On.crossVectors(I,Ps))*.12,-.4,.4)),o.g.rotateX(Jt(-o.v.dot(I)*.05,-.35,.35))}if(o.g.position.copy(o.p),o.g.userData.spin.rotateZ(d*27),o.snd?.move(o.p,o.kind==="plane"?1.2-Jt(o.v.dot(On.copy(o.p).sub(g).normalize())*.02,-.2,.2):0),o.p.y<4.6&&n.solid(o.p,.1)){S.into(o),this.smash(f,o.p.clone(),o.v.clone(),S,null);continue}if(o.next-=d,o.next<0&&(o.kind==="plane"&&o.mode==="come"&&y>2.4&&y<6.5||o.kind==="heli"&&o.mode==="come"&&y<4)){o.burst=(o.burst||0)+1,o.next=o.burst%3?.16:ke(2.4,3.6)/w;let D=.16+.5/(1+o.wave*.25);C(o,On.copy(g).add(je.set(ke(-D,D),ke(-D-.2,D*.6),ke(-D,D))),4.6)}if(o.shy<=0&&y<2.2)for(let D of v){if(!D.on||D.rest>0)continue;let P=4,I=null;for(let k=1;k<=P&&!I;k++){let B=On.copy(D.last).lerp(D.knuckle,k/P),V=o.g.worldToLocal(je.copy(B));for(let[J,it]of l0[o.kind]){let ut=Math.max(0,Math.abs(V.x-J.x)-it.x),bt=Math.max(0,Math.abs(V.y-J.y)-it.y),Q=Math.max(0,Math.abs(V.z-J.z)-it.z);if(ut*ut+bt*bt+Q*Q<.0095){I=B.clone();break}}}if(!I)continue;let U=D.vel.length(),F=On.copy(D.vel).sub(o.v).length();if(U>1.15||U>.6&&F>2.4){D.rest=.12,this.smash(f,I,D.vel,S,D);break}o.shy=.45,D.rest=.2,o.v.addScaledVector(D.vel,.9).addScaledVector(On.copy(o.p).sub(g).normalize(),.8),de.bump(I),t.burst(I,D.vel,null,6,.5),S.touch(D);break}}let T=0;for(let f=m.length-1;f>=0;f--){let o=m[f],y=On.copy(o.p);o.life-=d,o.p.addScaledVector(o.v,d);let w=o.life<0||!!n.solid(o.p);for(let b of v)if(b.on&&!w)for(let[L,D,P]of[[b.wrist,b.knuckle,.12],[b.wrist,b.elbow,.11]]){let I=je.copy(D).sub(L),U=Jt(o.p.clone().sub(L).dot(I)/I.lengthSq());if(o.p.distanceTo(I.multiplyScalar(U).add(L))<P+.06){w=!0,t.burst(o.p,o.v.clone().multiplyScalar(-.15),null,7,.6),de.clang(o.p),S.block(b);break}}if(!w){let b=je.copy(g);b.y-=.12;let L=o.p.clone().sub(y),D=Jt(b.clone().sub(y).dot(L)/(L.lengthSq()||1));y.clone().addScaledVector(L,D).distanceTo(b)<.3&&(w=!0,S.hurt(o))}if(w){m.splice(f,1);continue}if(T<t.bullets.n){let b=_.o||=new Ne;b.position.copy(o.p),b.quaternion.setFromUnitVectors(Ps,je.copy(o.v).normalize()),b.scale.set(.006,.22,.006),b.updateMatrix(),t.bullets.I.setMatrixAt(T++,b.matrix)}}for(let f=T;f<(_.was||0);f++)t.bullets.I.setMatrixAt(f,t.OFF);_.was=T,t.bullets.I.instanceMatrix.needsUpdate=!0;for(let f=x.length-1;f>=0;f--){let o=x[f];o.t+=d,o.v.y-=2.8*d,o.main&&o.t>.12&&!o.bang&&n.solid(o.m.position,.12)&&(o.bang=1,S.wreck(o.m.position,o.v),o.v.multiplyScalar(.35)),o.m.position.addScaledVector(o.v,d),o.m.rotateOnAxis(o.ax,o.w*d),o.s-=d,o.s<0&&o.t<2.2&&(o.s=o.main?.07:.13,t.smoke(o.m.position,o.v,o.main?1.1:.7)),(!o.main&&o.t>3||o.m.position.y<.08)&&(o.main&&(t.boom(o.m.position,1.5),de.fall(o.m.position,0),S.wreck(o.m.position,o.v)),i.remove(o.m),x.splice(f,1))}},drop(d){let u=p[d];i.remove(u.g),u.snd?.stop(),p.splice(d,1)},smash(d,u,g,v,S){let T=p[d],f=T.g,o=g.clone().clampLength(1.5,7);f.updateMatrixWorld(!0);for(let y of f.userData.parts){i.attach(y);let w=y.name==="body"?1:1.25;x.push({m:y,main:y.name==="body",v:T.v.clone().multiplyScalar(.35).addScaledVector(o,w*.75).add(nt(ke(-.8,.8),ke(.6,1.7),ke(-.8,.8))),ax:nt(ke(-1,1),ke(-1,1),ke(-1,1)).normalize(),w:ke(4,10),t:0,s:0})}t.boom(On.copy(u).addScaledVector(o,.05).clone(),.85,o.clone()),t.burst(u,o,c0[T.kind],34,1),de.smash(u),this.drop(d),v.kill(T,S,g.length())}}),_}var $t=.41333,jt=.24,Ii=8,Pi=5.2,ts=5,Ds=7,bn=ts*Ii/2,En=Ds*Pi/2,h0=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ls=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)},ec=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],xu=[[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],vr=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.k=0}quad(t,e,n,s,r,a=1){for(let l=0;l<4;l++){let c=t[l],h=a*(.55+.45*Jt(c[1]/1.1));this.p.push(c[0],c[1],c[2]),this.n.push(e[0]*127,e[1]*127,e[2]*127,0),this.u.push(n[l*2],n[l*2+1]),this.c.push(Jt(s[0]*h/1.3)*255,Jt(s[1]*h/1.3)*255,Jt(s[2]*h/1.3)*255,r)}this.k++}box(t,e,n,s,r,a,l,c,h=.6,p=!1){let x=[t,s],m=[e,r],_=[n,a];ec.forEach((M,C)=>{if(C===3&&!p)return;let d=xu[C].map(g=>[x[g[0]],m[g[1]],_[g[2]]]),u=d.flatMap(g=>M[0]?[g[2]/h,g[1]/h]:M[1]?[g[0]/h,g[2]/h]:[g[0]/h,g[1]/h]);this.quad(d,M,u,l,c)})}geo(){let t=new Me;t.setAttribute("position",new ee(new Float32Array(this.p),3)),t.setAttribute("nor",new ee(new Int8Array(this.n),4,!0)),t.setAttribute("uv",new ee(new Float32Array(this.u),2)),t.setAttribute("col",new ee(new Uint8Array(this.c),4,!0));let e=new(this.k*4>65535?Uint32Array:Uint16Array)(this.k*6);for(let n=0;n<this.k;n++){let s=n*4,r=n*6;e[r]=s,e[r+1]=s+1,e[r+2]=s+2,e[r+3]=s,e[r+4]=s+2,e[r+5]=s+3}return t.setIndex(new ee(e,1)),t.computeBoundingSphere(),t}},u0=20,d0=21,Ci=(i,t,e,n)=>t>=0&&e>=0&&n>=0&&t<i.nx&&e<i.ny&&n<i.nz&&i.cells[t+i.nx*(n+i.nz*e)]===1;function tc(i,t,e){let{x:n,z:s,nx:r,ny:a,nz:l,l:c,col:h,a:p,s:x,row:m}=t,_=n+r*$t,M=s+l*$t,C=a*jt,d=t.y0||0,u=c>4?[.42,.44,.46]:[h[0]*.95,h[1]*.9,h[2]*.8],g=(T,f)=>[p,x,p+T/4,x,p+T/4,x+f/8,p,x+f/8],v=(T,f)=>[T/4,m/4+.004,(T+f)/4,m/4+.004,(T+f)/4,m/4+.246,T/4,m/4+.246];if(!t.hurt){let T=[[[n,M],[_,M],[0,0,1],r],[[_,s],[n,s],[0,0,-1],r],[[_,M],[_,s],[1,0,0],l],[[n,s],[n,M],[-1,0,0],l]];for(let[b,L,D,P]of T){i.quad([[b[0],0,b[1]],[L[0],0,L[1]],[L[0],jt,L[1]],[b[0],jt,b[1]]],D,v(p*4,P),[1,1,1],9,1.4);let I=Math.min(a,6);if(i.quad([[b[0],jt,b[1]],[L[0],jt,L[1]],[L[0],I*jt,L[1]],[b[0],I*jt,b[1]]],D,g(P,I-1),h,c),a>I){let U=g(P,a-I),F=(I-1)/8;for(let k of[1,3,5,7])U[k]+=F;i.quad([[b[0],I*jt,b[1]],[L[0],I*jt,L[1]],[L[0],C,L[1]],[b[0],C,b[1]]],D,U,h,c)}}i.quad([[n,C,M],[_,C,M],[_,C,s],[n,C,s]],[0,1,0],[n,M,_,M,_,s,n,s],[.8,.78,.75],7);let f=.03,o=.055,y=.035,w=C-.05;if(i.box(n-f,w,M-y,_+f,C+o,M+f,u,8,.6,!0),i.box(n-f,w,s-f,_+f,C+o,s+y,u,8,.6,!0),i.box(n-f,w,s+y,n+y,C+o,M-y,u,8,.6,!0),i.box(_-y,w,s+y,_+f,C+o,M-y,u,8,.6,!0),e)return;c<5&&(i.box(n-.018,jt-.012,s-.018,_+.018,jt+.02,M+.018,u,8,.6,!0),a>5&&i.box(n-.012,jt*(a-1)-.01,s-.012,_+.012,jt*(a-1)+.012,M+.012,u,8,.6,!0));for(let[b,L,D,P,I]of t.junk)i.box(b,C,L,b+D,C+I,L+P,[.62,.6,.56],8);if(t.fire&&c<5)for(let b=1;b<a-1;b++){let L=t.fire,D=t.front>0?M:s,P=t.front,I=.2,U=b*jt+.01,F=.075,k=[.1,.09,.085];i.box(L,U,Math.min(D,D+P*F),L+I,U+.008,Math.max(D,D+P*F),k,8,.6,!0);let B=D+P*F;i.box(L,U+.05,Math.min(B,B-P*.005),L+I,U+.056,Math.max(B,B-P*.005),k,8);for(let V=0;V<=4;V++)i.box(L+V*I/4-.002,U,Math.min(B,B-P*.004),L+V*I/4+.002,U+.055,Math.max(B,B-P*.004),k,8);if(b<a-2){let V=L+.03,J=L+I-.03,[it,ut]=b%2?[V,J]:[J,V],bt=D+P*.03,Q=D+P*.055;i.quad([[it,U,bt],[it,U,Q],[ut,U+jt,Q],[ut,U+jt,bt]],[0,1,0],[0,0,.1,0,.1,.1,0,.1],k,8),i.quad([[it,U,Q],[it,U,bt],[ut,U+jt,bt],[ut,U+jt,Q]],[0,-1,0],[0,0,.1,0,.1,.1,0,.1],k,8)}}return}let S=(T,f,o)=>{let y=0;for(let P=0;P<8;P++){let I=T-(P&1),U=f-(P>>1&1),F=o-(P>>2);if(I>=0&&U>=0&&F>=0&&I<r&&U<a&&F<l&&!Ci(t,I,U,F)){y=1;break}}let w=n+T*$t,b=d+f*jt,L=s+o*$t;if(!y)return[w,b,L];let D=t.id*17;return[w+(Ls(T+D,f,o)-.5)*.13,Math.max(d,b+(f?Ls(T,f+D,o+5)-.5:0)*.1),L+(Ls(T,f+9,o+D)-.5)*.13]};for(let T=0;T<a;T++)for(let f=0;f<l;f++)for(let o=0;o<r;o++)if(Ci(t,o,T,f))for(let y=0;y<6;y++){let w=ec[y],b=o+w[0],L=T+w[1],D=f+w[2];if(Ci(t,b,L,D)||L<0&&!t.y0)continue;let P=xu[y].map(U=>S(o+U[0],T+U[1],f+U[2])),I=b<0||D<0||b>=r||D>=l;if(y===2&&L>=t.full)i.quad(P,w,P.flatMap(U=>[U[0],U[2]]),[.8,.78,.75],7);else if(y===2||y===3)i.quad(P,w,P.flatMap(U=>[U[0]/$t,U[2]/$t]),[1,1,1],d0);else if(!I)i.quad(P,w,[0,0,1,0,1,1,0,1],[.35+Ls(o+t.id,T,f),Ls(T,f+t.id,o),Ls(f,o,T+t.id)],u0,1.2);else{let U=y===4?o:y===5?r-1-o:y===0?l-1-f:f,F=(Ci(t,o+(w[0]?0:1),T,f+(w[0]?1:0))?0:.12)+(Ci(t,o,T+1,f)||T===a-1?0:.15),k=T+(t.lift||0);if(k===0)i.quad(P,w,v(p*4+U,1),[1,1,1],9,1.4-F);else{let B=p+U/4,V=x+(k-1)/8;i.quad(P,w,[B,V,B+.25,V,B+.25,V+.125,B,V+.125],h,c,1-F)}if(T===a-1&&a+(t.lift||0)>=t.full){let B=P[3],V=P[2],J=.03,it=P[2][1];i.box(Math.min(B[0],V[0])-(w[0]<0?J:0),it-.05,Math.min(B[2],V[2])-(w[2]<0?J:0),Math.max(B[0],V[0])+(w[0]>0?J:0)+.001,it+.055,Math.max(B[2],V[2])+(w[2]>0?J:0)+.001,u,8,.6,!0)}}}}var f0=()=>{let i=h0(41),t=[],e=[],n=0;for(let s=-9;s<Ds+9;s++)for(let r=-6;r<ts+6;r++){let a=r>=0&&s>=0&&r<ts&&s<Ds,l=(r+.5)*Ii-bn,c=(s+.5)*Pi-En,h=Math.hypot(l,c),p={cx:l,cz:c,list:[],inside:a};if(!(h>62)){for(let x of[0,1]){let m=0;for(;m<15;){let _=2+Math.floor(i()*3);15-m-_<2&&(_=15-m);let M=i(),C=5+Math.floor(i()**1.3*6);M>.8&&_>2&&(C=11+Math.floor(i()*8)),a||(C=Math.round(6+i()*10+(M>.7?12+i()*40:0)*Jt((h-18)/20)));let d=4,u=l-7.5*$t+m*$t,g=c+(x?0:-4*$t),v=C>8?[2,3,5,6,1,2][Math.floor(i()*6)]:[0,1,2,3,4,0,1,4,5][Math.floor(i()*9)],S=.8+i()*.4,T=(i()-.5)*.1,f={id:n++,x:u,z:g,nx:_,ny:C,nz:d,full:C,l:v,col:[S*(1+T),S,S*(1-T)],a:Math.floor(i()*4)/4,s:Math.floor(i()*8)/8,row:Math.floor(i()*4),cells:null,hurt:!1,junk:[],block:p,front:x?1:-1,y0:0,fire:0};if(a){f.cells=new Uint8Array(_*C*d).fill(1);for(let o=0;o<2+i()*3;o++){let y=.08+i()*.22,w=.08+i()*.2;f.junk.push([u+.1+i()*(_*$t-y-.2),g+.1+i()*(d*$t-w-.2),y,w,.06+i()*.16])}i()<.45&&(f.fire=u+.1+i()*(_*$t-.4))}p.list.push(f),m+=_}}(a?t:e).push(p)}}return{blocks:t,outer:e}};function _u(i,t,e,n){let{blocks:s,outer:r}=f0(),a=[],l=new Set,c=new nn;i.add(c);let h=0,p=0,x=t.solids,m=u=>{let g=new vr;for(let S of u.list)S.ny&&tc(g,S);let v=g.geo();u.mesh?(u.mesh.geometry.dispose(),u.mesh.geometry=v):(u.mesh=new oe(v,e),u.mesh.matrixAutoUpdate=!1,c.add(u.mesh),x.add(u.mesh)),u.mesh.visible=g.k>0},_=()=>{p=h=0;for(let u of a)i.remove(u.m);a.length=0;for(let u of s){for(let g of u.list)g.ny=g.full,g.cells=new Uint8Array(g.nx*g.ny*g.nz).fill(1),g.hurt=!1,g.dead=!1,h+=g.cells.length;m(u)}t.dirty=!0};_();{let u={};for(let g of r){let v=Math.floor((Math.atan2(g.cx,g.cz)/Math.PI+1)*8)%16;(u[v]||=[]).push(g)}for(let g of Object.values(u)){let v=new vr;for(let T of g)for(let f of T.list)tc(v,f,Math.hypot(T.cx,T.cz)>30);let S=new oe(v.geo(),e);S.matrixAutoUpdate=!1,c.add(S),x.add(S)}}let M=(u,g,v)=>{let S=[],T=Math.floor((u-v+bn)/Ii),f=Math.floor((u+v+bn)/Ii),o=Math.floor((g-v+En)/Pi),y=Math.floor((g+v+En)/Pi);for(let w=Math.max(0,o);w<=Math.min(Ds-1,y);w++)for(let b=Math.max(0,T);b<=Math.min(ts-1,f);b++)for(let L of s[w*ts+b].list)!L.dead&&u+v>L.x&&g+v>L.z&&u-v<L.x+L.nx*$t&&g-v<L.z+L.nz*$t&&S.push(L);return S};s.sort((u,g)=>u.cz-g.cz||u.cx-g.cx);let C=(u,g,v,S)=>nt(u.x+(g+.5)*$t,(u.y0||0)+(v+.5)*jt,u.z+(S+.5)*$t),d={near:M,falls:a,blocks:s,fresh:_,share:()=>p/h,solid(u,g=0,v=0){if(u.y>4.6||Math.abs(u.x)>bn||Math.abs(u.z)>En)return null;for(let S of M(u.x,u.z,g))if(!(u.y-g>S.ny*jt))for(let T=Math.max(0,Math.floor((u.z-g-S.z)/$t));T<=Math.min(S.nz-1,Math.floor((u.z+g-S.z)/$t));T++)for(let f=Math.max(0,Math.floor((u.x-g-S.x)/$t));f<=Math.min(S.nx-1,Math.floor((u.x+g-S.x)/$t));f++)for(let o=Math.max(v,Math.floor((u.y-g)/jt));o<=Math.min(S.ny-1,Math.floor((u.y+g)/jt));o++){if(!Ci(S,f,o,T))continue;let y=Math.max(S.x+f*$t-u.x,0,u.x-S.x-(f+1)*$t),w=Math.max(S.z+T*$t-u.z,0,u.z-S.z-(T+1)*$t),b=Math.max(o*jt-u.y,0,u.y-(o+1)*jt);if(y*y+b*b+w*w<=g*g)return S}return null},hit(u,g,v,S){let T=0;for(let f of M(u.x,u.z,g)){if(u.y-g>f.ny*jt)continue;let o=0;for(let y=0;y<f.ny;y++)for(let w=0;w<f.nz;w++)for(let b=0;b<f.nx;b++){if(!Ci(f,b,y,w))continue;let L=Math.max(f.x+b*$t-u.x,0,u.x-f.x-(b+1)*$t),D=Math.max(f.z+w*$t-u.z,0,u.z-f.z-(w+1)*$t),P=Math.max(y*jt-u.y,0,u.y-(y+1)*jt);L*L+P*P+D*D>g*g||(f.cells[b+f.nx*(w+f.nz*y)]=0,o++,n.crumb(C(f,b,y,w),v,f,S))}o&&(p+=o,T+=o,f.hurt=!0,l.add(f.block),this.stand(f))}return T},stand(u){let{nx:g,ny:v,nz:S,cells:T}=u,f=g*S,o=new Uint8Array(T.length),y=[],w=v;for(let F=0;F<v;F++){let k=0;for(let B=0;B<f;B++)k+=T[F*f+B];if(k<f*.79){w=F;break}}for(let F=0;F<f;F++)T[F]&&(o[F]=1,y.push(F));for(;y.length;){let F=y.pop(),k=Math.floor(F/f),B=Math.floor(F%f/g),V=F%g;for(let[J,it,ut]of ec){let bt=k+it;if(!(bt>w)&&Ci(u,V+J,bt,B+ut)){let Q=V+J+g*(B+ut+S*bt);o[Q]||(o[Q]=1,y.push(Q))}}}let b=v,L=0;for(let F=0;F<T.length;F++)T[F]&&!o[F]&&(b=Math.min(b,Math.floor(F/f)),L++);if(!L)return this.trim(u);let D={...u,junk:[],hurt:!0,cells:new Uint8Array(f*(v-b)),ny:v-b,lift:b,full:v,y0:b*jt,src:u,v:0,tilt:0,ax:Math.random()-.5,az:Math.random()-.5,n:L},P=0,I=0,U=0;for(let F=0;F<f;F++)b&&!T[(b-1)*f+F]&&(P+=F%g-(g-1)/2,I+=Math.floor(F/g)-(S-1)/2,U++);U&&(D.ax+=I/U*.9,D.az-=P/U*.9);for(let F=b*f;F<T.length;F++)T[F]&&!o[F]&&(D.cells[F-b*f]=1,T[F]=0);if(p+=L,L<5){for(let F=0;F<D.cells.length;F++)D.cells[F]&&n.crumb(C(D,F%g,Math.floor(F/f),Math.floor(F%f/g)),nt(),u);this.trim(u);return}this.trim(u),D.m=new oe(new Me,e),D.c=nt(D.x+g*$t/2,D.y0,D.z+S*$t/2),this.shape(D),i.add(D.m),a.push(D),n.collapse(D,L)},shape(u){let g=new vr,v=u.x,S=u.z,T=u.y0;u.x=-u.nx*$t/2,u.z=-u.nz*$t/2,u.y0=1e-6,tc(g,u),u.x=v,u.z=S,u.y0=T,u.m.geometry.dispose(),u.m.geometry=g.geo()},trim(u){let g=u.nx*u.nz;for(;u.ny>0&&!u.cells.subarray((u.ny-1)*g,u.ny*g).some(v=>v);)u.ny--;u.ny||(u.dead=!0)},update(u){for(let g=a.length-1;g>=0;g--){let v=a[g],S=v.src,T=v.nx*v.nz,f=S.ny*jt;v.v+=1.9*u,v.y0-=v.v*u,v.tilt=Math.min(.3,v.tilt+u*(.05+v.v*.09));let o=Math.hypot(v.ax,v.az)||1;if(v.m.position.set(v.c.x,v.y0,v.c.z),v.m.rotation.set(v.ax/o*v.tilt,0,v.az/o*v.tilt),v.y0<f-jt*.5){for(let y=0;y<T;y++)v.cells[y]&&(y%v.nx===0||y%v.nx===v.nx-1||y<v.nx||y>=T-v.nx)&&n.crumb(nt(v.x+(y%v.nx+.5)*$t,Math.max(.06,f),v.z+(Math.floor(y/v.nx)+.5)*$t),nt((y%v.nx-(v.nx-1)/2)*.5,.5,(Math.floor(y/v.nx)-(v.nz-1)/2)*.5),S,!0);if(n.thud(nt(v.c.x,f,v.c.z),v),v.cells=v.cells.slice(T),v.ny--,v.lift++,v.y0+=jt,v.v*=.62,S.ny){let y=S.ny-1;for(let w=0;w<T;w++)S.cells[y*T+w]&&(S.cells[y*T+w]=0,p++);S.hurt=!0,d.trim(S),l.add(S.block)}if(v.ny<=0||!v.cells.some(y=>y)){i.remove(v.m),v.m.geometry.dispose(),a.splice(g,1),n.down(v);continue}d.shape(v)}}if(l.size){let g=0;for(let v of l)if(m(v),l.delete(v),++g>1)break;t.dirty=!0}}};return d}var pe=(i,t)=>i+Math.random()*(t-i),Ge=new Ne,py=new Wt().makeScale(0,0,0),vu=1/15,yr=nt(),Ns=nt(),Io=new ye,es=nt(),nc=2.6,p0=["taxi","cop","sedan","wagon","pick","amb"];var yu=["#8d2f26","#2f4c6b","#3c4a3a","#c9c2b0","#23262b","#9a8a68","#6d7f8a","#5c2b3a","#dedbd2","#a55a2a"];function Mu(i,t,e,n){let r=`attribute vec4 tint; void main(){ vec3 p=position; float k=fract(tint.a), big=tint.a; if(big>.01){ vec3 s=sin(p.yzx*6.3+tint.r*9.)*cos(p.zxy*5.1+tint.g*7.); p.y*=1.-.62*big; p.y+=s.y*.1*big*step(.3,position.y); p.xz*=1.+.1*big; p+=s*.055*big; } vec4 w=instanceMatrix*vec4(p*${vu.toFixed(5)},1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; if(big>.01) vN+=sin(position*3.7+tint.rgb*9.)*.28*big*length(instanceMatrix[0].xyz); vC=tint; vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,l=t.flat(r,"vec3 n=normalize(vN); vec3 t=texture2D(uR,vU).rgb; float m=smoothstep(.4,.7,texture2D(uM,vU).r); t=mix(t,t*vC.rgb*1.9,m); t*=1.-.35*vC.a; vec3 v=normalize(vP-uCam), r=reflect(v,n); float s=lit(vP+n*.02); c=day(t,n,s)*mix(.35,1.,smoothstep(0.,.045,vP.y)); float lum=dot(t,vec3(.33)), f=(.04+.5*pow(1.-max(0.,-dot(v,n)),4.))*(1.-.7*vC.a); vec3 sk=mix(uHaze*.8,vec3(.4,.46,.66),smoothstep(.0,.7,r.y)); sk=mix(vec3(.08,.07,.07),sk,smoothstep(-.05,.18,r.y)); sk+=vec3(20.,12.,6.)*pow(max(0.,dot(r,uSun)),160.)*s; c=mix(c,sk,f);",{u:{uR:{value:t.cars},uM:{value:t.paint}},side:Se}),c=(w,b,L)=>{let D=new Gi(w,L,b);D.frustumCulled=!1,D.instanceMatrix.setUsage(Ki);let P=new Yn(new Float32Array(b*4),4);return P.setUsage(Ki),w.setAttribute("tint",P),D.count=0,i.add(D),{I:D,t:P}},h=w=>{let b=Ri(w),L=new Me;return L.setAttribute("position",new ee(b.pos,3)),L.setAttribute("normal",new ee(b.nor,3)),L.setAttribute("uv",new ee(b.uv,2)),L},p=p0.map(w=>[c(h(`car_${w}_near`),26,l),c(h(`car_${w}_far`),52,l)]),x=(()=>{let w=[],b=[],L=[],D=(I,U,F,k,B)=>{I.index&&(I=I.toNonIndexed()),I.computeVertexNormals();let V=I.attributes.position,J=I.attributes.normal;for(let it=0;it<V.count;it++)w.push(V.getX(it)+U,V.getY(it)+F,V.getZ(it)+k),B?(yr.set(V.getX(it),V.getY(it)+.3,V.getZ(it)).normalize(),b.push(yr.x,yr.y,yr.z)):b.push(J.getX(it),J.getY(it),J.getZ(it)),L.push(B,0)};D(new Si(.1,.17,3.4,6),0,1.7,0,0);for(let[I,U,F,k]of[[0,4.7,0,1.8],[.95,3.9,.5,1.3],[-.9,4.1,-.6,1.35]])D(new tr(k,1),I,U,F,1);let P=new Me;return P.setAttribute("position",new ae(w,3)),P.setAttribute("normal",new ae(b,3)),P.setAttribute("uv",new ae(L,2)),P})(),m=c(x,170,t.flat(`attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position*${vu.toFixed(5)},1.); if(uv.x>.5) w.xyz+=sin(uT*1.3+w.xyz*4.)*.004; vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=vec4(tint.rgb,uv.x); vU=position.xz+position.y*vec2(.7,1.3); gl_Position=projectionMatrix*viewMatrix*w; }`,"vec3 n=normalize(vN); float k=fract(sin(dot(floor(vU*6.),vec2(12.99,78.23)))*43758.5), j=fract(sin(dot(floor(vU*13.),vec2(39.3,11.1)))*24634.6); if(vC.a>.5&&k*.5+j*.6<.3) discard; vec3 t=vC.a>.5?vC.rgb*(.45+.9*j):vec3(.12,.085,.06); n=normalize(n+(vec3(k,j,k*j)-.5)*.9); c=day(t,n,mix(.35,1.,lit(vP+n*.05)))+t*uHaze*.25;",{side:Se})),_=230,M=(()=>{let w=new Mi(1,1,1,2,2,2).toNonIndexed(),b=w.attributes.position;for(let L=0;L<b.count;L++){let D=b.getX(L),P=b.getY(L),I=b.getZ(L),U=F=>{let k=Math.sin(D*12.9+P*78.2+I*37.7+F)*43758.5;return k-Math.floor(k)-.5};b.setXYZ(L,D+U(1)*.32,P+U(2)*.32,I+U(3)*.32)}return w.computeVertexNormals(),w})(),C=c(M,_,t.flat("attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=tint; vU=(abs(normal.y)>.6?position.xz:abs(normal.x)>.5?position.zy:position.xy)*.22+tint.xy; gl_Position=projectionMatrix*viewMatrix*w; }","vec3 n=normalize(vN); vec3 t=texture(uW,vec3(vU,vC.a)).rgb*mix(.6,1.1,vC.z); c=day(t,n,lit(vP+n*.02))*mix(.4,1.,smoothstep(0.,.05,vP.y));",{u:{uW:{value:t.wall}}})),d=[],u=0,g=[],v=[],S={cars:g,woods:v,bits:d,held:[null,null]},T=w=>w.rgb,f=w=>{w.ns?(w.p.x=-bn+w.line*Ii+w.dir*-.27,w.a=w.dir>0?0:Math.PI):(w.p.z=-En+w.line*Pi+w.dir*.27,w.a=w.dir>0?Math.PI/2:-Math.PI/2)};S.fresh=()=>{g.length=v.length=0,d.length=0,u=0,C.I.count=0,S.held=[null,null];let w=b=>{let L=b.t??[0,2,3,4,2,0,3,2,4,1,5][Math.floor(Math.random()*11)];if(g.filter(P=>P.t===L).length>=26)return;let D=new Ht(yu[Math.floor(Math.random()*yu.length)]);g.push({v:nt(),w:nt(),q:new ye,hurt:0,st:"drive",sp:0,...b,t:L,rgb:[D.r,D.g,D.b]})};for(let b=0;b<=ts;b++)for(let L=-En+.4;L<En;L+=pe(.8,1.8))w({ns:!0,line:b,dir:Math.random()<.5?1:-1,p:nt(0,0,L),max:pe(.35,.7)});for(let b=0;b<=Ds;b++)for(let L=-bn+.4;L<bn;L+=pe(.9,2.2))w({ns:!1,line:b,dir:Math.random()<.5?1:-1,p:nt(L,0,0),max:pe(.35,.7)});for(let b of g)f(b);for(let b of e.blocks)for(let L of[-1,1])for(let D=-2.9;D<2.9;D+=.46)if(Math.random()<.3){w({st:"still",p:nt(b.cx+D,0,b.cz+L*2.04)});let P=g[g.length-1];P.a=L>0?-Math.PI/2:Math.PI/2}for(let b of g)b.a===void 0&&f(b);for(let b of e.blocks)for(let L of[-1,1])for(let D=-2.95;D<3;D+=.85)Math.random()<.55&&v.length<165&&v.push({p:nt(b.cx+D+pe(-.1,.1),0,b.cz+L*1.82),a:pe(0,6),s:pe(.55,.95),rgb:[pe(.1,.26),pe(.17,.25),pe(.03,.06)],q:new ye,v:nt(),w:nt(),st:"still"})},S.crumb=(w,b,L,D)=>{let P=D?1:2;for(let I=0;I<P;I++){let U=d[u%_]||={p:nt(),v:nt(),w:nt(),q:new ye};u++,U.p.copy(w).add(nt(pe(-.12,.12),pe(-.06,.06),pe(-.12,.12))),U.v.copy(b).multiplyScalar(pe(.3,.75)).add(nt(pe(-.5,.5),pe(.1,.9),pe(-.5,.5))),U.w.set(pe(-6,6),pe(-6,6),pe(-6,6));let F=pe(.05,.15);U.s=[F*pe(.8,1.7),F*pe(.4,.9),F*pe(.7,1.3)],U.c=[Math.random(),Math.random(),Math.random(),L.l<5&&L.l!==2&&Math.random()<.5?10:8],U.live=!0}};let o=(w,b)=>{w.hurt=Math.max(w.hurt,Jt(b*.22,.25,.8))};S.fling=(w,b)=>{(w.st==="drive"||w.st==="still")&&(w.q.setFromAxisAngle(es.set(0,1,0),w.a||0),w.p.y=Math.max(w.p.y,.03)),w.st="loose",w.v.copy(b),w.w.set(pe(-1,1),pe(-1,1),pe(-1,1)).multiplyScalar(2+b.length()*1.6),w.hot=0},S.find=(w,b,L=g)=>{let D=null,P=b;for(let I of L){if(I.gone||I.st==="held")continue;let U=yr.copy(I.p).setY(I.p.y+.04).distanceTo(w);U<P&&(P=U,D=I)}return D},S.step=(w,b)=>w.hurt<.95?(w.hurt=1,w.st=w.st==="loose"?"loose":"wreck",w.a!==void 0&&w.st==="wreck"&&w.q.setFromAxisAngle(es.set(0,1,0),w.a),!0):!1;let y=0;return S.update=(w,b,L)=>{y++;for(let P=0;P<g.length;P++){let I=g[P];if(!I.gone){if(I.st==="drive"){let U=I.dir,F=I.ns?"z":"x",k=I.ns?En:bn,B=I.want??I.max;if((P+y)%6===0){B=I.max;let V=b.x-I.p.x,J=b.z-I.p.z;(I.ns?Math.abs(V):Math.abs(J))<.4&&(I.ns?J:V)*U>-.1&&(I.ns?J:V)*U<1.3&&(B=0);for(let it of g){if(it===I||it.gone||it.st==="held")continue;let ut=I.ns?it.p.x-I.p.x:it.p.z-I.p.z,bt=(it.p[F]-I.p[F])*U;Math.abs(ut)<.16&&bt>0&&bt<.55&&it.p.y<.3&&!(it.st==="drive"&&it.ns!==I.ns&&bt<.2)&&(B=Math.min(B,it.st==="drive"&&it.ns===I.ns&&bt>.42?it.sp:0))}I.want=B}I.sp+=Jt(B-I.sp,-w*2.2,w*.5),I.p[F]+=I.sp*U*w,I.p[F]*U>k&&(I.p[F]=-k*U)}else if(I.st==="loose"){I.v.y-=nc*w,I.v.multiplyScalar(1-w*.15),I.p.addScaledVector(I.v,w);let U=I.w.length();U>.01&&I.q.premultiply(Io.setFromAxisAngle(es.copy(I.w).divideScalar(U),U*w));let F=I.v.length();if(F>.9&&!I.dud&&e.solid(Ns.copy(I.p).setY(I.p.y+.04),.1)){if(o(I,F),L.crash(I,F,!0),I.thrown&&F>1.6){I.gone=!0;continue}I.v.multiplyScalar(-.25)}if(I.p.y<.02){if(I.p.y=.02,I.v.y<-.5&&(o(I,F),L.crash(I,F,!1),I.thrown&&F>2.2)){I.gone=!0;continue}if(I.v.y=Math.abs(I.v.y)*.28,I.v.x*=.7,I.v.z*=.7,I.w.multiplyScalar(.6),F<.35){I.st="wreck",I.thrown=!1,Ns.set(0,1,0).applyQuaternion(I.q);let k=Math.abs(Ns.y)>.5?nt(0,Math.sign(Ns.y),0):Ns.clone().setY(0).normalize();I.q.premultiply(Io.setFromUnitVectors(Ns,k)),I.p.y=Math.abs(k.y)<.5?.06:k.y<0?.1*(1-I.hurt*.5):0}}(Math.abs(I.p.x)>60||Math.abs(I.p.z)>60)&&(I.gone=!0)}}}p.forEach(P=>P.forEach(I=>I.I.count=0));for(let P of g){if(P.gone)continue;let I=Math.hypot(P.p.x-b.x,P.p.z-b.z);if(I>26)continue;let U=p[P.t][I<3.2||P.st==="held"?0:1],F=U.I.count;F>=U.I.instanceMatrix.count||(Ge.position.copy(P.p),P.st==="drive"||P.st==="still"?Ge.quaternion.setFromAxisAngle(es.set(0,1,0),P.a):Ge.quaternion.copy(P.q),Ge.scale.setScalar(1),Ge.updateMatrix(),U.I.setMatrixAt(F,Ge.matrix),U.t.setXYZW(F,...P.rgb,P.hurt),U.I.count++)}p.forEach(P=>P.forEach(I=>{I.I.instanceMatrix.needsUpdate=I.t.needsUpdate=!0}));let D=0;for(let P of v)if(!P.gone){if(P.st==="loose"&&(P.v.y-=nc*w,P.p.addScaledVector(P.v,w),P.q.premultiply(Io.setFromAxisAngle(es.copy(P.w).normalize(),P.w.length()*w)),P.p.y<-.4)){P.gone=!0;continue}Math.hypot(P.p.x-b.x,P.p.z-b.z)>11||(Ge.position.copy(P.p),P.st==="loose"?Ge.quaternion.copy(P.q):Ge.quaternion.setFromAxisAngle(es.set(0,1,0),P.a),Ge.scale.setScalar(P.s),Ge.updateMatrix(),m.I.setMatrixAt(D,Ge.matrix),m.t.setXYZW(D++,...P.rgb,1))}m.I.count=D,m.I.instanceMatrix.needsUpdate=m.t.needsUpdate=!0;for(let P=0;P<d.length;P++){let I=d[P];if(!I.live)continue;I.v.y-=nc*w,I.p.addScaledVector(I.v,w);let U=I.w.length();U>.01&&I.q.premultiply(Io.setFromAxisAngle(es.copy(I.w).divideScalar(U),U*w));let F=I.s[1]*.35;I.p.y<F&&(I.p.y=F,I.v.y=Math.abs(I.v.y)*.2,I.v.x*=.6,I.v.z*=.6,I.w.multiplyScalar(.5),I.v.lengthSq()<.01&&(I.live=!1)),Ge.position.copy(I.p),Ge.quaternion.copy(I.q),Ge.scale.set(...I.s),Ge.updateMatrix(),C.I.setMatrixAt(P,Ge.matrix),C.t.setXYZW(P,...I.c)}C.I.count=d.length,C.I.instanceMatrix.needsUpdate=C.t.needsUpdate=!0},S}var _n=i=>document.getElementById(i),cn=(i,t)=>i+Math.random()*(t-i),Re=new So({antialias:!0,powerPreference:"high-performance"}),Bn=new Hi,ui=new en(74,innerWidth/innerHeight,.05,700),Ae=new nn;Re.toneMapping=Mn;Re.outputColorSpace=Ie;Re.setPixelRatio(Math.min(devicePixelRatio,1.5));Re.setSize(innerWidth,innerHeight);Re.xr.enabled=!0;Re.xr.setReferenceSpaceType("local-floor");Re.xr.setFoveation(1);Re.setClearColor("#c9a184");document.body.prepend(Re.domElement);Bn.add(Ae);Ae.add(ui);addEventListener("resize",()=>{Re.xr.isPresenting||(ui.aspect=innerWidth/innerHeight,ui.updateProjectionMatrix(),Re.setSize(innerWidth,innerHeight))});var ic=(i,t,e)=>{let n=Object.assign(document.createElement("canvas"),{width:e,height:Math.round(e*t/i)}),s=n.getContext("2d"),r=new Wi(n);r.colorSpace=Ie,r.anisotropy=4;let a=new oe(new Dn(i,t),new dn({map:r,transparent:!0,side:Se})),l="";return a.draw=(c,h)=>{c!==l&&(l=c,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n.width,n.height),s.direction="rtl",s.textAlign="center",s.textBaseline="middle",h(s,n.width,n.height),r.needsUpdate=!0)},a},hi=(i,t)=>i.font=`${t}px Secular, sans-serif`,m0=(i,t,e)=>{i.fillStyle="#3a2c25",i.fillRect(0,0,t,e),i.fillStyle="#f0e2c6",i.fillRect(t*.02,t*.02,t*.96,e-t*.04)},Su=-.42,bu=1.62;(async()=>{await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]);let i=await hu(Re,Bn,z=>_n("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.round(z*100)}%`),t=await uu(Bn),e=await du(Bn,i),n,s,r={on:!1,score:0,best:+(localStorage.getItem("kong-best2")||0),hp:100,level:0,wait:0,chain:0,chainT:0,houses:0,cars:0,air:0,head:nt(0,bu+Su,0),t:0},a=ic(.74,.44,740),l=ic(.4,.1,640),c=ic(1.2,.24,900);Bn.add(a,l,c),l.renderOrder=7,l.material.depthTest=!1,c.visible=!1,c.renderOrder=8,c.material.depthTest=!1;let h=new oe(new Xi(.2,16,12),new ze({uniforms:{a:{value:0},w:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,side:Ue,vertexShader:"varying vec3 p; void main(){ p=(modelViewMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float a,w; varying vec3 p; void main(){ float e=1.-max(0.,-normalize(p).z), k=w*smoothstep(.2,.42,e), h=a*smoothstep(.02,.45,e); gl_FragColor=vec4(.55*h,.02*h,.01*h,1.)*1.; gl_FragColor.a=max(k,h); }"}));h.renderOrder=20,h.visible=!1,Bn.add(h);let p=0,x=0,m=0,_=z=>{c.draw(z,(X,R,E)=>{hi(X,120),X.lineJoin="round",X.lineWidth=16,X.strokeStyle="#2a1712",X.strokeText(z,R/2,E/2),X.fillStyle="#ffe2ae",X.fillText(z,R/2,E/2)}),x=1.8},M=()=>(f.share()*100).toFixed(1)+"%",C=()=>a.draw([r.t,r.score,r.best].join(),(z,X,R)=>{m0(z,X,R),z.fillStyle="#3a2420",r.t?(hi(z,96),z.fillText(r.score.toLocaleString("en"),X/2,R*.22),hi(z,38),z.fillText(`\u05D1\u05EA\u05D9\u05DD ${r.houses} \xB7 \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA ${r.cars} \xB7 \u05DB\u05DC\u05D9 \u05D8\u05D9\u05E1 ${r.air}`,X/2,R*.46),z.fillText(`\u05D4\u05E8\u05E1\u05EA ${M()} \u05DE\u05D4\u05E2\u05D9\u05E8 \xB7 \u05E9\u05D9\u05D0 ${r.best.toLocaleString("en")}`,X/2,R*.62),hi(z,44),z.fillStyle="#b0402a",z.fillText("\u05D0\u05D2\u05E8\u05D5\u05E3 \u05DC\u05E9\u05DC\u05D8, \u05D5\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD",X/2,R*.84)):(hi(z,80),z.fillText("\u05D4\u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05D1\u05E2\u05D9\u05E8",X/2,R*.2),hi(z,44),z.fillText("\u05EA\u05DF \u05D0\u05D2\u05E8\u05D5\u05E3 \u05DC\u05E9\u05DC\u05D8 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC",X/2,R*.43),hi(z,32),z.fillStyle="#7a4a34",z.fillText("\u05D9\u05D3\u05D9\u05EA \u05E9\u05DE\u05D0\u05DC \u05D4\u05D5\u05DC\u05DB\u05D9\u05DD \xB7 \u05D9\u05D3\u05D9\u05EA \u05D9\u05DE\u05D9\u05DF \u05DE\u05E1\u05EA\u05D5\u05D1\u05D1\u05D9\u05DD",X/2,R*.62),z.fillText("\u05D4\u05D5\u05E8\u05E1\u05D9\u05DD \u05D1\u05EA\u05D9\u05DD, \u05D3\u05D5\u05E8\u05DB\u05D9\u05DD \u05E2\u05DC \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA",X/2,R*.75),z.fillText("\u05EA\u05D5\u05E4\u05E1\u05D9\u05DD \u05DE\u05DB\u05D5\u05E0\u05D9\u05EA \u05D5\u05D6\u05D5\u05E8\u05E7\u05D9\u05DD \u05D0\u05D5\u05EA\u05D4",X/2,R*.88))}),d=()=>l.draw([r.score,Math.ceil(r.hp),r.houses].join(),(z,X,R)=>{z.fillStyle="rgba(30,20,16,.72)",z.beginPath(),z.roundRect(4,4,X-8,R-8,34),z.fill(),z.fillStyle="#ffe9c8",hi(z,66),z.fillText(r.score.toLocaleString("en"),X*.7,R*.4),hi(z,44),z.fillText("\u05D1\u05EA\u05D9\u05DD "+r.houses,X*.27,R*.4),z.fillStyle="rgba(255,255,255,.18)",z.fillRect(X*.07,R*.72,X*.86,R*.12),z.fillStyle=r.hp>35?"#86b84e":"#e2482c",z.fillRect(X*.07+X*.86*(1-r.hp/100),R*.72,X*.86*r.hp/100,R*.12)}),u=(z,X,R)=>{let E=Re.xr.getSession();if(E&&z)for(let W of E.inputSources)W.handedness===(z.left?"left":"right")&&W.gamepad?.hapticActuators?.[0]?.pulse?.(X,R)},g=(z,X)=>t.L.forEach(R=>u(R,z,X)),v=(z,X=0)=>{r.on&&(r.score+=Math.round(z),r.hp=Math.min(100,r.hp+X))},S=z=>z.distanceTo(r.head),T=0,f=_u(Bn,i,i.mat,{crumb(z,X,R,E){n?.crumb(z,X,R,E),S(z)<14&&T<7&&(T++,e.dust(z,E?.9:.6,X)),E||v(10,.3)},collapse(z,X){de.roar(z.c,Jt(X/60,.5,1.2)),r.shake=1},thud(z,X){for(let R=0;R<5;R++)e.dust(nt(z.x+cn(-.5,.5)*X.nx*.5,Math.max(.1,z.y),z.z+cn(-.8,.8)),cn(1.2,1.9),nt(cn(-1.5,1.5),.3,cn(-1.5,1.5)),R*.05);de.wall(z,.9),S(z)<6&&g(.5,60)},down(z){z.src.scored||(z.src.scored=z.src.ny<2,z.src.scored&&(r.houses++,v(200+z.full*25,6),r.on&&(o(),_(r.chain>1?"\u05E8\u05E6\u05E3 "+r.chain:"\u05D1\u05E0\u05D9\u05D9\u05DF \u05E0\u05E4\u05DC"))));for(let X=0;X<6;X++)e.dust(nt(z.c.x+cn(-1,1),.2,z.c.z+cn(-1,1)),2.2,nt(cn(-2,2),.2,cn(-2,2)),X*.07);g(.8,160)}}),o=()=>{r.chain=r.chainT>0?r.chain+1:1,r.chainT=4,v(40*(r.chain-1))};n=Mu(Bn,i,f,e),s=await gu(Bn,e,i,f);let y=(z,X=1,R=nt())=>{e.boom(z,X,R),e.burst(z,R,["#33302c","#6a6a68","#8d2f26"],20,.7)},w=(z,X)=>{z.scored||(z.scored=!0,r.cars++,v(X,2))},b={crash(z,X,R){de.crunch(z.p,Jt(X*.4,.4,1.2)),e.burst(z.p,z.v,["#26282a","#9aa0a2"],12,.6),w(z,50),z.thrown&&X>1.6?(y(z.p.clone().setY(z.p.y+.08),.8),de.smash(z.p,.7),R&&(f.hit(z.p,.34,z.v.clone().multiplyScalar(.5)),de.wall(z.p,.8))):R&&X>2&&f.hit(z.p,.16,z.v.clone().multiplyScalar(.4))}},L=()=>{Ae.position.set(-bn+2*Ii,Su,-En+4*Pi+.2),Ae.rotation.y=0},D=nt(),P=()=>{if(s.clear(),r.t){f.fresh(),n.fresh();for(let z of f.blocks)for(let X of z.list)X.scored=!1}Object.assign(r,{on:!0,score:0,hp:100,level:0,wait:14,chain:0,chainT:0,houses:0,cars:0,air:0,t:.01}),a.visible=!1,d(),_("\u05DC\u05D4\u05E8\u05D5\u05E1!"),de.drum()},I=()=>{r.on=!1,s.clear(),r.score>r.best&&(r.best=r.score,localStorage.setItem("kong-best2",r.best)),de.end(),C(),a.visible=!0,a.position.y=3,r.lock=1.5,_("\u05E0\u05D2\u05DE\u05E8")};for(let z of t.L)z.hair.geometry.setDrawRange(0,Math.floor(z.hair.geometry.index.count/3*.65)*3);L(),n.fresh();let U={kill(z,X,R){r.air++,o(),v(z.kind==="heli"?400:300,8),r.on&&_(z.kind==="heli"?"\u05DE\u05E1\u05D5\u05E7!":"\u05DE\u05D8\u05D5\u05E1!"),u(X,1,130)},away(){},into(z){f.hit(z.p,.3,z.v.clone().multiplyScalar(.4)),de.wall(z.p)},wreck(z,X){f.hit(z,.3,X.clone().multiplyScalar(.4));let R=n.find(z,.4);R&&(n.fling(R,nt(cn(-1,1),1.6,cn(-1,1))),R.hurt=.8,w(R,50))},block(z){u(z,.35,30)},touch(z){u(z,.4,40)},hurt(){r.on&&(r.hp-=3,p=1,de.hurt(),g(.5,60))}},F=[0,1].map(z=>{let X=Re.xr.getControllerGrip(z);return X.addEventListener("connected",R=>{X.userData.side=R.data.handedness,X.userData.src=R.data}),X.addEventListener("disconnected",()=>{X.userData.side=null,X.userData.src=null}),Ae.add(X),X}),k={},B={yaw:0,pitch:-.12,punch:[0,0],on:!1,gT:0};addEventListener("mousemove",z=>{B.on&&document.pointerLockElement&&(B.yaw-=z.movementX*.0022,B.pitch=Jt(B.pitch-z.movementY*.0022,-1.3,1.2))});let V=z=>{if(B.on){if(n.held[z])return it(t.L[z],nt(0,.12,-1).applyQuaternion(bt).multiplyScalar(5.5));B.punch[z]<=0&&(B.punch[z]=1)}};Re.domElement.addEventListener("mousedown",z=>{B.on&&!document.pointerLockElement&&Re.domElement.requestPointerLock?.()?.catch?.(()=>{}),V(z.button===2?1:0)}),addEventListener("contextmenu",z=>z.preventDefault()),addEventListener("keydown",z=>{if(k[z.code]=!0,z.code==="KeyE"&&B.on){let X=n.held[1]?0:1,R=n.find(nt(0,-.75,-.7).applyEuler(new an(0,B.yaw,0)).add(r.head),.8);R&&!n.held[X]&&J(t.L[X],R)}}),addEventListener("keyup",z=>{k[z.code]=!1}),addEventListener("blur",()=>{for(let z in k)k[z]=!1});let J=(z,X)=>{n.held[z.left?0:1]=X,(X.st==="drive"||X.st==="still")&&X.q.setFromAxisAngle(nt(0,1,0),X.a),X.st="held",X.hq=z.quat.clone().invert().multiply(X.q),X.hurt=Math.max(X.hurt,.12),de.crunch(z.pos,.5),u(z,.7,60)},it=(z,X)=>{let R=z.left?0:1,E=n.held[R];E&&(n.held[R]=null,n.fling(E,X),E.thrown=X.length()>1.2,E.thrown&&de.woosh(z.pos))},ut=new an,bt=new ye,Q=new ye,lt=nt(),St=nt(),Ct=nt(),vt=nt(),Pt=nt(),be=nt(),It=nt(),Kt=nt(),ie=nt(),zt=nt(),le=nt(),ce=0,We=0,he=0,Xe=0,Ce=0,He=0,qe=!1,Ye=0,H=1,rn=new URLSearchParams(location.search).has("fps"),se=()=>{Ae.updateMatrixWorld(!0),r.head.copy(ui.position).applyMatrix4(Ae.matrixWorld),bt.copy(Ae.quaternion).multiply(ui.quaternion)},ue=(z,X)=>Math.abs(z)<bn+.3&&Math.abs(X)<En+.3&&!f.solid(zt.set(z,.52,X),.2,2)&&!f.solid(zt.set(z,1,X),.2,2),mt=z=>{se(),lt.copy(r.head),Ae.rotation.y+=z,se(),Ae.position.x+=lt.x-r.head.x,Ae.position.z+=lt.z-r.head.z;for(let X of t.L)X.hist.length=0};function Ee(z){let X=Jt((z-We)/1e3||.014,.001,.05),R=z-We;We=z,ce+=X,T=0;let E=Re.xr.isPresenting;if(E&&R<200){if(he=Un(he,R,.01),he>15.2&&ce>6&&Xe<2){Xe++,he=13;for(let G of t.L)G.hair.geometry.setDrawRange(0,Math.floor(G.hair.geometry.index.count/3*.65/2**Xe)*3)}Ce++,(He+=R)>1e3&&(r.fps=Math.round(Ce/He*1e3),Ce=He=0,rn&&_(r.fps+" / "+Xe))}let W=0,at=0,et=0;if(E){for(let G of F){let N=G.userData.src?.gamepad?.axes;if(!N)continue;let $=N[2]||0,st=N[3]||0;G.userData.side==="left"?(W=$,at=st):et=$}Math.abs(et)>.6?qe||(mt(-Math.sign(et)*Math.PI/6),qe=!0):Math.abs(et)<.3&&(qe=!1)}else ui.position.set(0,bu,0),ui.rotation.set(B.pitch,0,0),Ae.rotation.y=B.yaw,W=(k.KeyD||k.ArrowRight?1:0)-(k.KeyA||k.ArrowLeft?1:0),at=(k.KeyS||k.ArrowDown?1:0)-(k.KeyW||k.ArrowUp?1:0);se(),Ct.set(0,0,-1).applyQuaternion(bt);let ct=Math.atan2(-Ct.x,-Ct.z),ft=Math.hypot(W,at);Kt.set(0,0,0),ft>.15&&Kt.set(W,0,at).multiplyScalar(Math.min(1,ft)/ft*1.55).applyAxisAngle(nt(0,1,0),ct),It.lerp(Kt,1-Math.exp(-X*9));let j=Ae.position.x,tt=Ae.position.z;if(It.lengthSq()>1e-4){let G=r.head.x,N=r.head.z,$=!ue(G,N),st=G+It.x*X,ot=N+It.z*X;(ue(st,N)||$)&&(Ae.position.x+=It.x*X),(ue(Ae.position.x-j+G,ot)||$)&&(Ae.position.z+=It.z*X)}se(),ue(r.head.x,r.head.z)?ie.copy(r.head):ie.lengthSq()&&ie.distanceTo(r.head)<.6&&(Ae.position.x+=(ie.x-r.head.x)*.3,Ae.position.z+=(ie.z-r.head.z)*.3,se()),le.set(Ae.position.x-j,0,Ae.position.z-tt);let dt=le.length()/X;if(Ye+=le.length(),m=Un(m,E?Jt(dt/1.6)*.7:0,1-Math.exp(-X*6)),zt.set(r.head.x,.1,r.head.z),Ye>.62&&(Ye=0,de.step(zt,.8),g(.18,25),e.dust(zt.clone().add(nt(cn(-.15,.15),0,cn(-.15,.15))),.45)),dt>.15||ce<1){for(let G of n.cars)!G.gone&&G.st!=="held"&&G.hurt<.95&&Math.hypot(G.p.x-r.head.x,G.p.z-r.head.z)<.24&&G.p.y<.2&&n.step(G)&&(de.crunch(G.p),e.burst(G.p,nt(0,.5,0),["#26282a","#9aa0a2"],14,.5),g(.6,70),w(G,50));for(let G of n.woods)G.st==="still"&&Math.hypot(G.p.x-r.head.x,G.p.z-r.head.z)<.24&&(G.st="loose",G.v.set(le.x/X,.5,le.z/X),G.w.set(le.z,0,-le.x).normalize().multiplyScalar(3),G.q.setFromAxisAngle(nt(0,1,0),G.a),v(5));f.solid(zt,.2)&&(f.hit(zt,.22,nt(le.x/X,.6,le.z/X).multiplyScalar(.6)),de.wall(zt,.4))}vt.set(0,1,0).applyQuaternion(bt),Ct.set(0,0,-1).applyQuaternion(bt),de.ears(r.head,Ct,vt),i.update(ce,r.head);{let G=1;for(let N=1;N<7;N++)if(f.solid(lt.copy(r.head).addScaledVector(i.sun,N*.45))){G=.16;break}H=Un(H,G,1-Math.exp(-X*5)),i.light.intensity=5.2*H}for(let G of t.L){G.rest-=X;let N=G.left?0:1,$=n.held[N],st=!1;if(E){let Et=F.find(rt=>rt.userData.side===(G.left?"left":"right"));if(G.on=!!Et?.visible,G.on){Et.updateMatrixWorld(),G.pos.setFromMatrixPosition(Et.matrixWorld),G.quat.setFromRotationMatrix(Et.matrixWorld).multiply(G.left?Ql.left:Ql.right);let rt=Et.userData.src?.gamepad?.buttons,Ft=Math.max(rt?.[1]?.value||0,rt?.[0]?.value||0);st=Ft>.5,G.want=$?.55:Math.max(.35,Ft),!$&&G.vel.length()>1.4&&(G.want=1)}}else{G.on=B.on;let Et=B.punch[N];Et>0&&(B.punch[N]=Et-X*3.4);let rt=Et>0?Math.sin(Jt(1-Et)**.62*Math.PI):0;if(be.set(G.side*.3,-.36+Math.sin(ce*1.6+N)*.008,-.5),St.set(G.side*.04,-.04,-1),Et>.55){let Ft=1.5;for(let At of[...s.L.map(gt=>gt.p),...a.visible?[a.position]:[]]){Pt.copy(At).sub(r.head);let gt=Pt.length();gt<Ft&&Pt.normalize().dot(Ct)>.72&&(Ft=gt,B.goal=Pt.clone().multiplyScalar(Math.min(gt+.12,1.35)).applyQuaternion(bt.clone().invert()),B.gT=.35)}}(B.gT-=X)>0&&B.goal&&St.copy(B.goal),Pt.copy(be).lerp(St,rt),G.pos.copy(Pt).applyQuaternion(bt).add(r.head),ut.set(.12+rt*.1,G.side*.2+G.side*rt*.1,G.side*-1+G.side*rt*.6),G.quat.copy(bt).multiply(Q.setFromEuler(ut)),G.want=$?.5:1,st=!!$}t.update(G,X,r.head,bt),G.vel.x-=le.x/X,G.vel.z-=le.z/X;let ot=G.vel.length();if($){$.p.copy(nt(0,-.07,-.06).applyQuaternion(G.quat).add(G.pos)),$.q.copy(G.quat).multiply($.hq),$.p.sub(nt(0,.045,0).applyQuaternion($.q)),st||it(G,G.vel.clone().multiplyScalar(1.9)),G.grab=st;continue}if(st&&!G.grab&&E){let Et=n.find(G.pos,.3)||G.pos.y<.75&&n.find(lt.copy(G.pos).setY(.06),.36);if(Et){J(G,Et),G.grab=!0;continue}}if(G.grab=st,!G.on||ot<.9)continue;let ht=n.find(G.knuckle,.19);ht&&G.rest<.05&&(n.fling(ht,G.vel.clone().multiplyScalar(1.15).add(nt(0,.9,0))),ht.hurt=Math.max(ht.hurt,.45),ht.dud=!1,de.crunch(ht.p),e.burst(G.knuckle,G.vel,["#26282a","#9aa0a2"],16,.7),u(G,.9,80),w(ht,60),G.rest=.12);let pt=n.find(G.knuckle,.3,n.woods);if(pt&&pt.st==="still"&&(pt.st="loose",pt.q.setFromAxisAngle(nt(0,1,0),pt.a),pt.v.copy(G.vel).multiplyScalar(.7).add(nt(0,.6,0)),pt.w.set(G.vel.z,0,-G.vel.x).normalize().multiplyScalar(5),v(5)),G.rest<=0&&ot>1.05){for(let Et of[.5,1])if(lt.copy(G.last).lerp(G.knuckle,Et),f.solid(lt,.06)){f.hit(lt.addScaledVector(G.vel,.05/ot),Jt(.12+ot*.05,.17,.36),G.vel.clone().clampLength(0,4).multiplyScalar(.7))&&(G.rest=.1,de.wall(G.knuckle,Jt(ot*.3,.5,1.1)),e.burst(G.knuckle,G.vel.clone().multiplyScalar(-.2),["#9a8d7c","#6d4a3c","#b9c4c8"],12,.6),u(G,1,110));break}}}for(let G of n.cars)if(G.st==="loose"&&!G.gone&&G.v.lengthSq()>1){for(let N=s.L.length-1;N>=0;N--)if(s.L[N].p.distanceTo(G.p)<.36){G.gone=!0,w(G,50),y(G.p.clone(),1),s.smash(N,s.L[N].p.clone(),G.v.clone(),U,null),v(200),_("\u05D1\u05D5\u05DC!");break}}if(r.lock>0&&(r.lock-=X),a.visible&&(lt.set(Math.sin(ct)*-.82,r.head.y-.18,Math.cos(ct)*-.82).add(D.set(r.head.x,0,r.head.z)),(!r.set||a.position.distanceTo(lt)>.55)&&(r.set=lt.clone()),a.position.lerp(r.set,1-Math.exp(-X*6)),a.lookAt(r.head.x,a.position.y+.05,r.head.z),!(r.lock>0))){for(let G of t.L)if(G.on&&G.vel.length()>.8&&a.worldToLocal(Pt.copy(G.knuckle))&&Math.abs(Pt.x)<.42&&Math.abs(Pt.y)<.3&&Math.abs(Pt.z)<.13){de.smash(G.knuckle,.5),e.burst(G.knuckle,G.vel,["#f0e2c6","#3a2c25","#7a4a34"],30,.8),u(G,1,120),P();break}}r.on&&(r.t+=X,r.chainT-=X,r.level=Math.floor(r.score/2500),r.wait-=X,r.wait<=0&&r.score>300&&(s.L.length<Math.min(4,1+Math.floor(r.level*.7))&&s.add(Math.random()<.5?"heli":"plane",r.level,r.head,ct),r.wait=cn(4,8)/(1+Math.min(r.level,9)*.12))),f.update(X),n.update(X,r.head,b),s.update(X,ce,r.head,t.L,U),r.on&&r.hp<=0?(r.hp=0,d(),I()):r.on&&(r.due=(r.due||0)-X)<0&&(r.due=.15,d()),e.update(X,r.head),l.visible=r.on,lt.set(-Math.sin(ct)*.8,0,-Math.cos(ct)*.8).add(r.head),lt.y=r.head.y-.5,l.position.lerp(lt,l.position.distanceTo(lt)>1?1:1-Math.exp(-X*9)),l.lookAt(r.head),x-=X,c.visible=x>0,c.visible&&(lt.copy(Ct).setY(0).normalize().multiplyScalar(1.9).add(r.head),lt.y+=.5,c.position.lerp(lt,x>1.7?1:.12),c.lookAt(r.head),c.material.opacity=Jt(x*2)),p=Math.max(0,p-X*1.8),h.visible=p>0||m>.02,h.material.uniforms.a.value=p*.8,h.material.uniforms.w.value=m,h.position.copy(r.head),(r.sh=(r.sh||0)-X)<0&&i.dirty&&(r.sh=.12,i.shade()),Re.render(Bn,ui)}C(),d(),Re.setAnimationLoop(Ee),_n("say").textContent="\u05D0\u05EA\u05D4 \u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05E2\u05E0\u05E7\u05D9\u05EA \u05D1\u05E2\u05D9\u05E8 \u05E6\u05E4\u05D5\u05E4\u05D4. \u05D4\u05D5\u05E8\u05E1\u05D9\u05DD \u05D1\u05EA\u05D9\u05DD, \u05DE\u05D5\u05E2\u05DB\u05D9\u05DD \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA, \u05D5\u05DE\u05E4\u05D9\u05DC\u05D9\u05DD \u05DE\u05D8\u05D5\u05E1\u05D9\u05DD \u05D5\u05DE\u05E1\u05D5\u05E7\u05D9\u05DD.",_n("how").textContent="\u05D1\u05DE\u05D7\u05E9\u05D1: W A S D \u05D4\u05D5\u05DC\u05DB\u05D9\u05DD, \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DE\u05E1\u05EA\u05DB\u05DC, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05E9\u05DE\u05D0\u05DC\u05D9\u05EA \u05D5\u05D9\u05DE\u05E0\u05D9\u05EA \u05D4\u05DF \u05D4\u05D0\u05D2\u05E8\u05D5\u05E4\u05D9\u05DD, E \u05EA\u05D5\u05E4\u05E1 \u05DE\u05DB\u05D5\u05E0\u05D9\u05EA \u05D5\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D6\u05D5\u05E8\u05E7\u05EA.",_n("pc").disabled=!1,_n("pc").onclick=()=>{de.start(),B.on=!0,_n("page").hidden=!0,_n("page").style.display="none",Re.domElement.requestPointerLock?.()?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(_n("vr").hidden=!1,_n("vr").disabled=!1,_n("vr").onclick=async()=>{de.start();let z=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor"]});_n("page").style.display="none",B.on=!1,z.addEventListener("end",()=>{_n("page").style.display=""});try{z.supportedFrameRates?.includes(72)&&await z.updateTargetFrameRate(72)}catch{}await Re.xr.setSession(z)}),window.kong={tick:Ee,G:r,H:t,F:s,S:n,T:f,fx:e,r:Re,cam:ui,rig:Ae,scene:Bn,pc:B,keys:k,W:i,start:P,ev:U,sign:a,take:J,toss:it}})().catch(i=>{_n("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
