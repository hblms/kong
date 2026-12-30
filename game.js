(()=>{var Zh=0,yc=1,Jh=2;var Kr=1,$h=2,tr=3,vi=0,tn=1,Ve=2,Ss=0,er=1,Mc=2,Sc=3,bc=4,Po=5;var bs=100,Kh=101,Qh=102,jh=103,tu=104,eu=200,Lo=201,nu=202,iu=203,Ec=204,Qr=205,su=206,ru=207,au=208,ou=209,lu=210,cu=211,hu=212,uu=213,du=214,qa=0,Ya=1,Za=2,Xs=3,Ja=4,$a=5,Ka=6,Qa=7,Tc=0,fu=1,pu=2,Yn=0,wc=1,Ac=2,Rc=3,Cc=4,Ic=5,Pc=6,Lc=7;var Dc=300,Ui=301,es=302,Es=303,jr=304,Zi=1e3,fi=1001,ja=1002,Ne=1003,Do=1004;var Nc=1005;var We=1006,mu=1007;var Fi=1008;var An=1009,Uc=1010,Fc=1011,nr=1012,No=1013,Nn=1014,Un=1015,Fn=1016,Uo=1017,Fo=1018,Ts=1020,Oc=35902,Bc=35899,zc=1021,kc=1022,On=1023,mi=1026,yi=1027,Oo=1028,Bo=1029,ns=1030,zo=1031;var ko=1033,ta=33776,ea=33777,na=33778,ia=33779,Ho=35840,Vo=35841,Go=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,Zo=37488,Jo=37489,sa=37490,$o=37491,Ko=37808,Qo=37809,jo=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,al=37817,ol=37818,ll=37819,cl=37820,hl=37821,ul=36492,dl=36494,fl=36495,pl=36283,ml=36284,ra=36285,gl=36286;var Er=2300,to=2301,Wa=2302,cc=2303,hc=2400,uc=2401,dc=2402;var gu=3200;var xl=0,xu=1,Oi="",Xe="srgb",Tr="srgb-linear",wr="linear",Ie="srgb";var Xa=7680;var _u=519,vu=512,yu=513,Mu=514,aa=515,Su=516,bu=517,Hc=518,Vc=519,Eu=35044,Mi=35048;var Gc="300 es",Wn=2e3,qs=2001;function Bd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var zd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zd.Float16Array=Float16Array);function kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tu(){let i=Ar("canvas");return i.style.display="block",i}var ph={},Ys=null;function Wc(...i){let t="THREE."+i.shift();Ys?Ys("log",t,...i):console.log(t,...i)}function wu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=wu(i);let t="THREE."+i.shift();if(Ys)Ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=wu(i);let t="THREE."+i.shift();if(Ys)Ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pi(...i){let t=i.join(" ");t in ph||(ph[t]=!0,Kt(...i))}function Au(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Ru={[qa]:qa,[Za]:Ka,[Ja]:Ja,[Xs]:$a,[Ya]:Ya,[Ka]:Za,[Qa]:Qa,[$a]:Xs},gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fl=Math.PI/180,eo=180/Math.PI;function ir(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function pe(i,t,e){return Math.max(t,Math.min(e,i))}function Hd(i,t){return(i%t+t)%t}function Ol(i,t,e){return(1-e)*i+e*t}function _l(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Te=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let c=n[s+0],o=n[s+1],u=n[s+2],g=n[s+3],p=r[a+0],x=r[a+1],y=r[a+2],A=r[a+3];if(g!==A||c!==p||o!==x||u!==y){let m=c*p+o*x+u*y+g*A;m<0&&(p=-p,x=-x,y=-y,A=-A,m=-m);let h=1-l;if(m<.9995){let M=Math.acos(m),v=Math.sin(M);h=Math.sin(h*M)/v,l=Math.sin(l*M)/v,c=c*h+p*l,o=o*h+x*l,u=u*h+y*l,g=g*h+A*l}else{c=c*h+p*l,o=o*h+x*l,u=u*h+y*l,g=g*h+A*l;let M=1/Math.sqrt(c*c+o*o+u*u+g*g);c*=M,o*=M,u*=M,g*=M}}t[e]=c,t[e+1]=o,t[e+2]=u,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],u=n[s+3],g=r[a],p=r[a+1],x=r[a+2],y=r[a+3];return t[e]=l*y+u*g+c*x-o*p,t[e+1]=c*y+u*p+o*g-l*x,t[e+2]=o*y+u*x+l*p-c*g,t[e+3]=u*y-l*g-c*p-o*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,o=l(n/2),u=l(s/2),g=l(r/2),p=c(n/2),x=c(s/2),y=c(r/2);switch(a){case"XYZ":this._x=p*u*g+o*x*y,this._y=o*x*g-p*u*y,this._z=o*u*y+p*x*g,this._w=o*u*g-p*x*y;break;case"YXZ":this._x=p*u*g+o*x*y,this._y=o*x*g-p*u*y,this._z=o*u*y-p*x*g,this._w=o*u*g+p*x*y;break;case"ZXY":this._x=p*u*g-o*x*y,this._y=o*x*g+p*u*y,this._z=o*u*y+p*x*g,this._w=o*u*g-p*x*y;break;case"ZYX":this._x=p*u*g-o*x*y,this._y=o*x*g+p*u*y,this._z=o*u*y-p*x*g,this._w=o*u*g+p*x*y;break;case"YZX":this._x=p*u*g+o*x*y,this._y=o*x*g+p*u*y,this._z=o*u*y-p*x*g,this._w=o*u*g-p*x*y;break;case"XZY":this._x=p*u*g-o*x*y,this._y=o*x*g-p*u*y,this._z=o*u*y+p*x*g,this._w=o*u*g+p*x*y;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],c=e[9],o=e[2],u=e[6],g=e[10],p=n+l+g;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(u-c)*x,this._y=(r-o)*x,this._z=(a-s)*x}else if(n>l&&n>g){let x=2*Math.sqrt(1+n-l-g);this._w=(u-c)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+o)/x}else if(l>g){let x=2*Math.sqrt(1+l-n-g);this._w=(r-o)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(c+u)/x}else{let x=2*Math.sqrt(1+g-n-l);this._w=(a-s)/x,this._x=(r+o)/x,this._y=(c+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,c=e._y,o=e._z,u=e._w;return this._x=n*u+a*l+s*o-r*c,this._y=s*u+a*c+r*l-n*o,this._z=r*u+a*o+n*c-s*l,this._w=a*u-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let o=Math.acos(l),u=Math.sin(o);c=Math.sin(c*o)/u,e=Math.sin(e*o)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,c=t.w,o=2*(a*s-l*n),u=2*(l*e-r*s),g=2*(r*n-a*e);return this.x=e+c*o+a*g-l*u,this.y=n+c*u+l*o-r*g,this.z=s+c*g+r*u-a*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new X,mh=new Te,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,o)}set(t,e,n,s,r,a,l,c,o){let u=this.elements;return u[0]=t,u[1]=s,u[2]=l,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],u=n[4],g=n[7],p=n[2],x=n[5],y=n[8],A=s[0],m=s[3],h=s[6],M=s[1],v=s[4],S=s[7],b=s[2],_=s[5],f=s[8];return r[0]=a*A+l*M+c*b,r[3]=a*m+l*v+c*_,r[6]=a*h+l*S+c*f,r[1]=o*A+u*M+g*b,r[4]=o*m+u*v+g*_,r[7]=o*h+u*S+g*f,r[2]=p*A+x*M+y*b,r[5]=p*m+x*v+y*_,r[8]=p*h+x*S+y*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],u=t[8];return e*a*u-e*l*o-n*r*u+n*l*c+s*r*o-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],u=t[8],g=u*a-l*o,p=l*c-u*r,x=o*r-a*c,y=e*g+n*p+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/y;return t[0]=g*A,t[1]=(s*o-u*n)*A,t[2]=(l*n-s*a)*A,t[3]=p*A,t[4]=(u*e-s*c)*A,t[5]=(s*r-l*e)*A,t[6]=x*A,t[7]=(n*c-o*e)*A,t[8]=(a*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+t,-s*o,s*c,-s*(-o*a+c*l)+l+e,0,0,1),this}scale(t,e){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(t,e)),this}rotate(t){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zl=new ne,gh=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){let i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:gh,fromXYZ:xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:gh,fromXYZ:xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var xe=Wd();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,no=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Is===void 0&&(Is=Ar("canvas")),Is.width=t.width,Is.height=t.height;let s=Is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xd=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(kl(s[a].image)):r.push(kl(s[a]))}else r=kl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?no.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var qd=0,Hl=new X,on=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fi,s=fi,r=We,a=Fi,l=On,c=An,o=i.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=ir(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hl).x}get height(){return this.source.getSize(Hl).y}get depth(){return this.source.getSize(Hl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zi:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zi:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Dc;on.DEFAULT_ANISOTROPY=1;var Ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,o=c[0],u=c[4],g=c[8],p=c[1],x=c[5],y=c[9],A=c[2],m=c[6],h=c[10];if(Math.abs(u-p)<.01&&Math.abs(g-A)<.01&&Math.abs(y-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(g+A)<.1&&Math.abs(y+m)<.1&&Math.abs(o+x+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(o+1)/2,S=(x+1)/2,b=(h+1)/2,_=(u+p)/4,f=(g+A)/4,d=(y+m)/4;return v>S&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=_/n,r=f/n):S>b?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=_/s,r=d/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=f/r,s=d/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-y)*(m-y)+(g-A)*(g-A)+(p-u)*(p-u));return Math.abs(M)<.001&&(M=1),this.x=(m-y)/M,this.y=(g-A)/M,this.z=(p-u)/M,this.w=Math.acos((o+x+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:We,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends io{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},gs=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var so=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ce=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,c,o,u,g,p,x,y,A,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,o,u,g,p,x,y,A,m)}set(t,e,n,s,r,a,l,c,o,u,g,p,x,y,A,m){let h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=l,h[13]=c,h[2]=o,h[6]=u,h[10]=g,h[14]=p,h[3]=x,h[7]=y,h[11]=A,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),a=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),u=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let p=a*u,x=a*g,y=l*u,A=l*g;e[0]=c*u,e[4]=-c*g,e[8]=o,e[1]=x+y*o,e[5]=p-A*o,e[9]=-l*c,e[2]=A-p*o,e[6]=y+x*o,e[10]=a*c}else if(t.order==="YXZ"){let p=c*u,x=c*g,y=o*u,A=o*g;e[0]=p+A*l,e[4]=y*l-x,e[8]=a*o,e[1]=a*g,e[5]=a*u,e[9]=-l,e[2]=x*l-y,e[6]=A+p*l,e[10]=a*c}else if(t.order==="ZXY"){let p=c*u,x=c*g,y=o*u,A=o*g;e[0]=p-A*l,e[4]=-a*g,e[8]=y+x*l,e[1]=x+y*l,e[5]=a*u,e[9]=A-p*l,e[2]=-a*o,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let p=a*u,x=a*g,y=l*u,A=l*g;e[0]=c*u,e[4]=y*o-x,e[8]=p*o+A,e[1]=c*g,e[5]=A*o+p,e[9]=x*o-y,e[2]=-o,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,x=a*o,y=l*c,A=l*o;e[0]=c*u,e[4]=A-p*g,e[8]=y*g+x,e[1]=g,e[5]=a*u,e[9]=-l*u,e[2]=-o*u,e[6]=x*g+y,e[10]=p-A*g}else if(t.order==="XZY"){let p=a*c,x=a*o,y=l*c,A=l*o;e[0]=c*u,e[4]=-g,e[8]=o*u,e[1]=p*g+A,e[5]=a*u,e[9]=x*g-y,e[2]=y*g-x,e[6]=l*u,e[10]=A*g+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yd,t,Zd)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Wi.crossVectors(n,In),Wi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Wi.crossVectors(n,In)),Wi.normalize(),ga.crossVectors(In,Wi),s[0]=Wi.x,s[4]=ga.x,s[8]=In.x,s[1]=Wi.y,s[5]=ga.y,s[9]=In.y,s[2]=Wi.z,s[6]=ga.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],u=n[1],g=n[5],p=n[9],x=n[13],y=n[2],A=n[6],m=n[10],h=n[14],M=n[3],v=n[7],S=n[11],b=n[15],_=s[0],f=s[4],d=s[8],w=s[12],T=s[1],P=s[5],F=s[9],E=s[13],C=s[2],D=s[6],O=s[10],k=s[14],z=s[3],B=s[7],Y=s[11],j=s[15];return r[0]=a*_+l*T+c*C+o*z,r[4]=a*f+l*P+c*D+o*B,r[8]=a*d+l*F+c*O+o*Y,r[12]=a*w+l*E+c*k+o*j,r[1]=u*_+g*T+p*C+x*z,r[5]=u*f+g*P+p*D+x*B,r[9]=u*d+g*F+p*O+x*Y,r[13]=u*w+g*E+p*k+x*j,r[2]=y*_+A*T+m*C+h*z,r[6]=y*f+A*P+m*D+h*B,r[10]=y*d+A*F+m*O+h*Y,r[14]=y*w+A*E+m*k+h*j,r[3]=M*_+v*T+S*C+b*z,r[7]=M*f+v*P+S*D+b*B,r[11]=M*d+v*F+S*O+b*Y,r[15]=M*w+v*E+S*k+b*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],c=t[9],o=t[13],u=t[2],g=t[6],p=t[10],x=t[14],y=t[3],A=t[7],m=t[11],h=t[15],M=c*x-o*p,v=l*x-o*g,S=l*p-c*g,b=a*x-o*u,_=a*p-c*u,f=a*g-l*u;return e*(A*M-m*v+h*S)-n*(y*M-m*b+h*_)+s*(y*v-A*b+h*f)-r*(y*S-A*_+m*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],o=t[6],u=t[10];return e*(a*u-l*o)-n*(r*u-l*c)+s*(r*o-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],o=t[7],u=t[8],g=t[9],p=t[10],x=t[11],y=t[12],A=t[13],m=t[14],h=t[15],M=e*l-n*a,v=e*c-s*a,S=e*o-r*a,b=n*c-s*l,_=n*o-r*l,f=s*o-r*c,d=u*A-g*y,w=u*m-p*y,T=u*h-x*y,P=g*m-p*A,F=g*h-x*A,E=p*h-x*m,C=M*E-v*F+S*P+b*T-_*w+f*d;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return t[0]=(l*E-c*F+o*P)*D,t[1]=(s*F-n*E-r*P)*D,t[2]=(A*f-m*_+h*b)*D,t[3]=(p*_-g*f-x*b)*D,t[4]=(c*T-a*E-o*w)*D,t[5]=(e*E-s*T+r*w)*D,t[6]=(m*S-y*f-h*v)*D,t[7]=(u*f-p*S+x*v)*D,t[8]=(a*F-l*T+o*d)*D,t[9]=(n*T-e*F-r*d)*D,t[10]=(y*_-A*S+h*M)*D,t[11]=(g*S-u*_-x*M)*D,t[12]=(l*w-a*P-c*d)*D,t[13]=(e*P-n*w+s*d)*D,t[14]=(A*v-y*b-m*M)*D,t[15]=(u*b-g*v+p*M)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,c=t.z,o=r*a,u=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,u*l+n,u*c-s*a,0,o*c-s*l,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,o=r+r,u=a+a,g=l+l,p=r*o,x=r*u,y=r*g,A=a*u,m=a*g,h=l*g,M=c*o,v=c*u,S=c*g,b=n.x,_=n.y,f=n.z;return s[0]=(1-(A+h))*b,s[1]=(x+S)*b,s[2]=(y-v)*b,s[3]=0,s[4]=(x-S)*_,s[5]=(1-(p+h))*_,s[6]=(m+M)*_,s[7]=0,s[8]=(y+v)*f,s[9]=(m-M)*f,s[10]=(1-(p+A))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ps.set(s[0],s[1],s[2]).length(),l=Ps.set(s[4],s[5],s[6]).length(),c=Ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let o=1/a,u=1/l,g=1/c;return Kn.elements[0]*=o,Kn.elements[1]*=o,Kn.elements[2]*=o,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=g,Kn.elements[9]*=g,Kn.elements[10]*=g,e.setFromRotationMatrix(Kn),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,a,l=Wn,c=!1){let o=this.elements,u=2*r/(e-t),g=2*r/(n-s),p=(e+t)/(e-t),x=(n+s)/(n-s),y,A;if(c)y=r/(a-r),A=a*r/(a-r);else if(l===Wn)y=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(l===qs)y=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=u,o[4]=0,o[8]=p,o[12]=0,o[1]=0,o[5]=g,o[9]=x,o[13]=0,o[2]=0,o[6]=0,o[10]=y,o[14]=A,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Wn,c=!1){let o=this.elements,u=2/(e-t),g=2/(n-s),p=-(e+t)/(e-t),x=-(n+s)/(n-s),y,A;if(c)y=1/(a-r),A=a/(a-r);else if(l===Wn)y=-2/(a-r),A=-(a+r)/(a-r);else if(l===qs)y=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=u,o[4]=0,o[8]=0,o[12]=p,o[1]=0,o[5]=g,o[9]=0,o[13]=x,o[2]=0,o[6]=0,o[10]=y,o[14]=A,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new X,Kn=new ce,Yd=new X(0,0,0),Zd=new X(1,1,1),Wi=new X,ga=new X,In=new X,_h=new ce,vh=new Te,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],u=s[9],g=s[2],p=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,o),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pe(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,o),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _h.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_h,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vh.setFromEuler(this),this.setFromQuaternion(vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jd=0,yh=new X,Ls=new Te,Ri=new ce,xa=new X,mr=new X,$d=new X,Kd=new Te,Mh=new X(1,0,0),Sh=new X(0,1,0),bh=new X(0,0,1),Eh={type:"added"},Qd={type:"removed"},Ds={type:"childadded",child:null},Vl={type:"childremoved",child:null},Gl=!0,Wl=!0,qe=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Tn,n=new Te,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new ne}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Gl,this.matrixWorldAutoUpdate=Wl,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(Mh,t)}rotateY(t){return this.rotateOnAxis(Sh,t)}rotateZ(t){return this.rotateOnAxis(bh,t)}translateOnAxis(t,e){return yh.copy(t).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mh,t)}translateY(t){return this.translateOnAxis(Sh,t)}translateZ(t){return this.translateOnAxis(bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xa.copy(t):xa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(mr,xa,this.up):Ri.lookAt(xa,mr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(Ri),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),Vl.child=t,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eh),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,u=c.length;o<u;o++){let g=c[o];r(t.shapes,g)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),o=a(t.textures),u=a(t.images),g=a(t.shapes),p=a(t.skeletons),x=a(t.animations),y=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),u.length>0&&(n.images=u),g.length>0&&(n.shapes=g),p.length>0&&(n.skeletons=p),x.length>0&&(n.animations=x),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(l){let c=[];for(let o in l){let u=l[o];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wl=t}};qe.DEFAULT_UP=new X(0,1,0);var vn=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},jd={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(o&&t.hand){a=!0;for(let A of t.hand.values()){let m=e.getJointPose(A,n),h=this._getHandJoint(o,A);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=o.joints["index-finger-tip"],g=o.joints["thumb-tip"],p=u.position.distanceTo(g.position),x=.02,y=.005;o.inputState.pinching&&p>x+y?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!o.inputState.pinching&&p<=x-y&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function Xl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=Hd(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Xl(a,r,t+1/3),this.g=Xl(a,r,t),this.b=Xl(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=Cu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return xe.workingToColorSpace(un.copy(this),t),Math.round(pe(un.r*255,0,255))*65536+Math.round(pe(un.g*255,0,255))*256+Math.round(pe(un.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,u=(l+a)/2;if(l===a)c=0,o=0;else{let g=a-l;switch(o=u<=.5?g/(a+l):g/(2-a-l),a){case n:c=(s-r)/g+(s<r?6:0);break;case s:c=(r-n)/g+2;break;case r:c=(n-s)/g+4;break}c/=6}return t.h=c,t.s=o,t.l=u,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Xe){xe.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(hs),Qn.s===0&&(Qn.h=hs.h),hs.s===0&&(hs.h=Qn.h);let n=Ol(Qn.h,hs.h,e),s=Ol(Qn.s,hs.s,e),r=Ol(Qn.l,hs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new jt;jt.NAMES=Cu;var xs=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new X,Ci=new X,ql=new X,Ii=new X,Ns=new X,Us=new X,Th=new X,Yl=new X,Zl=new X,Jl=new X,$l=new Ue,Kl=new Ue,Ql=new Ue,Cr=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Ci.subVectors(n,e),ql.subVectors(t,e);let a=jn.dot(jn),l=jn.dot(Ci),c=jn.dot(ql),o=Ci.dot(Ci),u=Ci.dot(ql),g=a*o-l*l;if(g===0)return r.set(0,0,0),null;let p=1/g,x=(o*c-l*u)*p,y=(a*u-l*c)*p;return r.set(1-x-y,y,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,r,a,l,c){return this.getBarycoord(t,e,n,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(a,Ii.y),c.addScaledVector(l,Ii.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return $l.setScalar(0),Kl.setScalar(0),Ql.setScalar(0),$l.fromBufferAttribute(t,e),Kl.fromBufferAttribute(t,n),Ql.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($l,r.x),a.addScaledVector(Kl,r.y),a.addScaledVector(Ql,r.z),a}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Ci.subVectors(t,e),jn.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),jn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;Ns.subVectors(s,n),Us.subVectors(r,n),Yl.subVectors(t,n);let c=Ns.dot(Yl),o=Us.dot(Yl);if(c<=0&&o<=0)return e.copy(n);Zl.subVectors(t,s);let u=Ns.dot(Zl),g=Us.dot(Zl);if(u>=0&&g<=u)return e.copy(s);let p=c*g-u*o;if(p<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(n).addScaledVector(Ns,a);Jl.subVectors(t,r);let x=Ns.dot(Jl),y=Us.dot(Jl);if(y>=0&&x<=y)return e.copy(r);let A=x*o-c*y;if(A<=0&&o>=0&&y<=0)return l=o/(o-y),e.copy(n).addScaledVector(Us,l);let m=u*y-x*g;if(m<=0&&g-u>=0&&x-y>=0)return Th.subVectors(r,s),l=(g-u)/(g-u+(x-y)),e.copy(s).addScaledVector(Th,l);let h=1/(m+A+p);return a=A*h,l=p*h,e.copy(n).addScaledVector(Ns,a).addScaledVector(Us,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(t.matrixWorld),this.union(_a)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(gr),va.subVectors(this.max,gr),Fs.subVectors(t.a,gr),Os.subVectors(t.b,gr),Bs.subVectors(t.c,gr),!jl(tf,Fs,Os,Bs,va)))return!1;Xi.subVectors(Os,Fs),qi.subVectors(Bs,Os),us.subVectors(Fs,Bs);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-us.z,us.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,us.z,0,-us.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-us.y,us.x,0];return jl(e,Fs,Os,Bs,va)?(ya.crossVectors(Xi,qi),e=[ya.x,ya.y,ya.z],jl(e,Fs,Os,Bs,va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Pi=[new X,new X,new X,new X,new X,new X,new X,new X],ti=new X,_a=new xi,Fs=new X,Os=new X,Bs=new X,Xi=new X,qi=new X,us=new X,gr=new X,va=new X,ya=new X,ds=new X,tf=[1,0,0,0,1,0,0,0,1];function jl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ds.fromArray(i,r);let l=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),c=t.dot(ds),o=e.dot(ds),u=n.dot(ds);if(Math.max(-Math.max(c,o,u),Math.min(c,o,u))>l)return!1}return!0}var Qe=new X,Ma=new wt,ef=0,Ce=class extends gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ef++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Eu,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?Xc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gd(t,this.array)}};var Ir=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var _e=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},nf=new xi,xr=new X,tc=new X,Ji=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(tc)),this.expandByPoint(xr.copy(t.center).sub(tc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sf=0,Gn=new ce,ec=new qe,zs=new X,Pn=new xi,_r=new xi,ui=new X,Sa=new X,ba=new X,Pe=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bd(t)?Pr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return ec.lookAt(t),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sa.addVectors(this.boundingBox.min,Pn.min),ba.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Sa),this.boundingBox.expandByPoint(ba)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];_r.setFromBufferAttribute(l),this.morphTargetsRelative?(Sa.addVectors(Pn.min,_r.min),ba.addVectors(Pn.max,_r.max),Pn.expandByPoint(Sa),Pn.expandByPoint(ba)):(Pn.expandByPoint(_r.min),Pn.expandByPoint(_r.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ui.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ui));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let o=0,u=l.count;o<u;o++)ui.fromBufferAttribute(l,o),c&&(zs.fromBufferAttribute(t,o),ui.add(zs)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(n.count);for(let w=0;w<n.count;w++)l[w]=new X,c[w]=new X;let u=new X,g=new X,p=new X,x=new wt,y=new wt,A=new wt,m=new X,h=new X;function M(w,T,P){o[w]=o[T]=o[P]=1,u.fromBufferAttribute(n,w),g.fromBufferAttribute(n,T),p.fromBufferAttribute(n,P),x.fromBufferAttribute(r,w),y.fromBufferAttribute(r,T),A.fromBufferAttribute(r,P),g.sub(u),p.sub(u),y.sub(x),A.sub(x);let F=1/(y.x*A.y-A.x*y.y);isFinite(F)&&(m.copy(g).multiplyScalar(A.y).addScaledVector(p,-y.y).multiplyScalar(F),h.copy(p).multiplyScalar(y.x).addScaledVector(g,-A.x).multiplyScalar(F),l[w].add(m),l[T].add(m),l[P].add(m),c[w].add(h),c[T].add(h),c[P].add(h))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let w=0,T=v.length;w<T;++w){let P=v[w],F=P.start,E=P.count;for(let C=F,D=Math.min(t.count,F+E);C<D;C+=3)M(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let S=new X,b=new X,_=new X,f=new X;function d(w){_.fromBufferAttribute(s,w),f.copy(_);let T=l[w];S.copy(T),S.sub(_.multiplyScalar(_.dot(T))).normalize(),S.lengthSq()===0&&(Math.abs(f.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(f,S).normalize()),b.crossVectors(f,T);let F=b.dot(c[w])<0?-1:1;a.setXYZW(w,S.x,S.y,S.z,F)}for(let w=0,T=n.count;w<T;++w)o[w]&&d(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,x=n.count;p<x;p++)n.setXYZ(p,0,0,0);let s=new X,r=new X,a=new X,l=new X,c=new X,o=new X,u=new X,g=new X;if(t)for(let p=0,x=t.count;p<x;p+=3){let y=t.getX(p+0),A=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,A),a.fromBufferAttribute(e,m),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,A),o.fromBufferAttribute(n,m),l.add(u),c.add(u),o.add(u),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(m,o.x,o.y,o.z)}else for(let p=0,x=e.count;p<x;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ui.fromBufferAttribute(t,e),ui.normalize(),t.setXYZ(e,ui.x,ui.y,ui.z)}toNonIndexed(){function t(l,c){let o=l.array,u=l.itemSize,g=l.normalized,p=new o.constructor(c.length*u),x=0,y=0;for(let A=0,m=c.length;A<m;A++){l.isInterleavedBufferAttribute?x=c[A]*l.data.stride+l.offset:x=c[A]*u;for(let h=0;h<u;h++)p[y++]=o[x++]}return new Ce(p,u,g)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=t(c,n);e.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let u=0,g=o.length;u<g;u++){let p=o[u],x=t(p,n);c.push(x)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(t[o]=c[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let o=n[c];t.data.attributes[c]=o.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],u=[];for(let g=0,p=o.length;g<p;g++){let x=o[g];u.push(x.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let o in s){let u=s[o];this.setAttribute(o,u.clone(e))}let r=t.morphAttributes;for(let o in r){let u=[],g=r[o];for(let p=0,x=g.length;p<x;p++)u.push(g[p].clone(e));this.morphAttributes[o]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let o=0,u=a.length;o<u;o++){let g=a[o];this.addGroup(g.start,g.count,g.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nc=new X,rf=new X,af=new ne,ei=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nc.subVectors(n,e).cross(rf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(nc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||af.getNormalMatrix(t),s=this.coplanarPoint(nc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},of=0,$i=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=er,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ec,this.blendDst=Qr,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new wt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new X,ic=new X,Ea=new X,Ta=new X,ro=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ic.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Ta.copy(this.origin).sub(ic);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ea),l=Ta.dot(this.direction),c=-Ta.dot(Ea),o=Ta.lengthSq(),u=Math.abs(1-a*a),g,p,x,y;if(u>0)if(g=a*c-l,p=a*l-c,y=r*u,g>=0)if(p>=-y)if(p<=y){let A=1/u;g*=A,p*=A,x=g*(g+a*p+2*l)+p*(a*g+p+2*c)+o}else p=r,g=Math.max(0,-(a*p+l)),x=-g*g+p*(p+2*c)+o;else p=-r,g=Math.max(0,-(a*p+l)),x=-g*g+p*(p+2*c)+o;else p<=-y?(g=Math.max(0,-(-a*r+l)),p=g>0?-r:Math.min(Math.max(-r,-c),r),x=-g*g+p*(p+2*c)+o):p<=y?(g=0,p=Math.min(Math.max(-r,-c),r),x=p*(p+2*c)+o):(g=Math.max(0,-(a*r+l)),p=g>0?r:Math.min(Math.max(-r,-c),r),x=-g*g+p*(p+2*c)+o);else p=a>0?-r:r,g=Math.max(0,-(a*p+l)),x=-g*g+p*(p+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(ic).addScaledVector(Ea,p),x}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,c,o=1/this.direction.x,u=1/this.direction.y,g=1/this.direction.z,p=this.origin;return o>=0?(n=(t.min.x-p.x)*o,s=(t.max.x-p.x)*o):(n=(t.max.x-p.x)*o,s=(t.min.x-p.x)*o),u>=0?(r=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(l=(t.min.z-p.z)*g,c=(t.max.z-p.z)*g):(l=(t.max.z-p.z)*g,c=(t.min.z-p.z)*g),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,u=l.z,g=t.x-a.x,p=t.y-a.y,x=t.z-a.z,y=e.x-a.x,A=e.y-a.y,m=e.z-a.z,h=n.x-a.x,M=n.y-a.y,v=n.z-a.z,S=Math.abs(c),b=Math.abs(o),_=Math.abs(u),f,d,w,T,P,F,E,C,D,O,k,z;if(S>=b&&S>=_?(w=c,F=g,D=y,z=h,c>=0?(f=o,d=u,T=p,P=x,E=A,C=m,O=M,k=v):(f=u,d=o,T=x,P=p,E=m,C=A,O=v,k=M)):b>=_?(w=o,F=p,D=A,z=M,o>=0?(f=u,d=c,T=x,P=g,E=m,C=y,O=v,k=h):(f=c,d=u,T=g,P=x,E=y,C=m,O=h,k=v)):(w=u,F=x,D=m,z=v,u>=0?(f=c,d=o,T=g,P=p,E=y,C=A,O=h,k=M):(f=o,d=c,T=p,P=g,E=A,C=y,O=M,k=h)),w===0)return null;let B=f/w,Y=d/w,j=1/w,rt=T-B*F,ft=P-Y*F,K=E-B*D,St=C-Y*D,Lt=O-B*z,Vt=k-Y*z,vt=Lt*St-Vt*K,Gt=rt*Vt-ft*Lt,ge=K*ft-St*rt;if(s){if(vt<0||Gt<0||ge<0)return null}else if((vt<0||Gt<0||ge<0)&&(vt>0||Gt>0||ge>0))return null;let Wt=vt+Gt+ge;if(Wt===0)return null;let ie=j*(vt*F+Gt*D+ge*z);return(Wt>0?ie<0:ie>0)?null:this.at(ie/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wh=new ce,fs=new ro,wa=new Ji,Ah=new X,Aa=new X,Ra=new X,Ca=new X,Rh=new X,Ch=new X,Ih=new X,Ia=new wt,Pa=new wt,La=new wt,sc=new Ue,Da=new Ue,Ph=new X,Na=new X,we=class extends qe{constructor(t=new Pe,e=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Da.setScalar(0);for(let o=0,u=a.length;o<u;o++){let g=c[o];g!==0&&(sc.fromBufferAttribute(a[o],e),l?Da.addScaledVector(sc,g):Da.addScaledVector(sc.sub(n),g))}n.add(Da)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(wa.containsPoint(fs.origin)===!1&&(fs.intersectSphere(wa,Ah)===null||fs.origin.distanceToSquared(Ah)>(t.far-t.near)**2))&&(wh.copy(r).invert(),fs.copy(t.ray).applyMatrix4(wh),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,u=r.attributes.uv1,g=r.attributes.normal,p=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(a))for(let y=0,A=p.length;y<A;y++){let m=p[y],h=a[m.materialIndex],M=Math.max(m.start,x.start),v=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let S=M,b=v;S<b;S+=3){let _=l.getX(S),f=l.getX(S+1),d=l.getX(S+2);s=Ua(this,h,t,n,o,u,g,_,f,d),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),A=Math.min(l.count,x.start+x.count);for(let m=y,h=A;m<h;m+=3){let M=l.getX(m),v=l.getX(m+1),S=l.getX(m+2);s=Ua(this,a,t,n,o,u,g,M,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,A=p.length;y<A;y++){let m=p[y],h=a[m.materialIndex],M=Math.max(m.start,x.start),v=Math.min(c.count,Math.min(m.start+m.count,x.start+x.count));for(let S=M,b=v;S<b;S+=3){let _=S,f=S+1,d=S+2;s=Ua(this,h,t,n,o,u,g,_,f,d),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),A=Math.min(c.count,x.start+x.count);for(let m=y,h=A;m<h;m+=3){let M=m,v=m+1,S=m+2;s=Ua(this,a,t,n,o,u,g,M,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function lf(i,t,e,n,s,r,a,l){let c;if(t.side===tn?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,t.side===vi,l),c===null)return null;Na.copy(l),Na.applyMatrix4(i.matrixWorld);let o=e.ray.origin.distanceTo(Na);return o<e.near||o>e.far?null:{distance:o,point:Na.clone(),object:i}}function Ua(i,t,e,n,s,r,a,l,c,o){i.getVertexAttribute("position",l,Aa),i.getVertexAttribute("position",c,Ra),i.getVertexAttribute("position",o,Ca);let u=lf(i,t,e,n,Aa,Ra,Ca,Ph);if(u){let g=new X;Cr.getBarycoord(Ph,Aa,Ra,Ca,g),s&&(i.getVertexAttribute("uv",l,Ia),i.getVertexAttribute("uv",c,Pa),i.getVertexAttribute("uv",o,La),u.uv=new wt().addScaledVector(Ia,g.x).addScaledVector(Pa,g.y).addScaledVector(La,g.z)),r&&(i.getVertexAttribute("uv1",l,Ia),i.getVertexAttribute("uv1",c,Pa),i.getVertexAttribute("uv1",o,La),u.uv1=new wt().addScaledVector(Ia,g.x).addScaledVector(Pa,g.y).addScaledVector(La,g.z)),a&&(i.getVertexAttribute("normal",l,Rh),i.getVertexAttribute("normal",c,Ch),i.getVertexAttribute("normal",o,Ih),u.normal=new X().addScaledVector(Rh,g.x).addScaledVector(Ch,g.y).addScaledVector(Ih,g.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:l,b:c,c:o,normal:new X,materialIndex:0};Cr.getNormal(Aa,Ra,Ca,p.normal),u.face=p,u.barycoord=g}return u}var _s=class extends on{constructor(t=null,e=1,n=1,s,r,a,l,c,o=Ne,u=Ne,g,p){super(null,a,l,c,o,u,s,r,g,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new ce,Lh=new ce,Fa=[],Dh=new xi,cf=new ce,vr=new we,yr=new Ji,Ni=class extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),Dh.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(Dh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),yr.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),t.ray.intersectsSphere(yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),Lh.multiplyMatrices(n,ks),vr.matrixWorld=Lh,vr.raycast(t,Fa);for(let a=0,l=Fa.length;a<l;a++){let c=Fa[a];c.instanceId=r,c.object=this,e.push(c)}Fa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(s*this.count),s,this.count,Oo,Un));let r=this.morphTexture.source.data.data,a=0;for(let o=0;o<n.length;o++)a+=n[o];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ps=new Ji,hf=new wt(.5,.5),Oa=new X,Ki=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],o=r[3],u=r[4],g=r[5],p=r[6],x=r[7],y=r[8],A=r[9],m=r[10],h=r[11],M=r[12],v=r[13],S=r[14],b=r[15];if(s[0].setComponents(o-a,x-u,h-y,b-M).normalize(),s[1].setComponents(o+a,x+u,h+y,b+M).normalize(),s[2].setComponents(o+l,x+g,h+A,b+v).normalize(),s[3].setComponents(o-l,x-g,h-A,b-v).normalize(),n)s[4].setComponents(c,p,m,S).normalize(),s[5].setComponents(o-c,x-p,h-m,b-S).normalize();else if(s[4].setComponents(o-c,x-p,h-m,b-S).normalize(),e===Wn)s[5].setComponents(o+c,x+p,h+m,b+S).normalize();else if(e===qs)s[5].setComponents(c,p,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=hf.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Oa.x=s.normal.x>0?t.max.x:t.min.x,Oa.y=s.normal.y>0?t.max.y:t.min.y,Oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nh=new ce,ao=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix(Nh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Lr=class extends on{constructor(t=[],e=Ui,n,s,r,a,l,c,o,u){super(t,e,n,s,r,a,l,c,o,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vs=class extends on{constructor(t,e,n,s,r,a,l,c,o){super(t,e,n,s,r,a,l,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ni=class extends on{constructor(t,e,n=Nn,s,r,a,l=Ne,c=Ne,o,u=mi,g=1){if(u!==mi&&u!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:g};super(p,s,r,a,l,c,u,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Dr=class extends ni{constructor(t,e=Nn,n=Ui,s,r,a=Ne,l=Ne,c,o=mi){let u={width:t,height:t,depth:1},g=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,l,c,o),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Nr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ii=class i extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],u=[],g=[],p=0,x=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(u,3)),this.setAttribute("uv",new _e(g,2));function y(A,m,h,M,v,S,b,_,f,d,w){let T=S/f,P=b/d,F=S/2,E=b/2,C=_/2,D=f+1,O=d+1,k=0,z=0,B=new X;for(let Y=0;Y<O;Y++){let j=Y*P-E;for(let rt=0;rt<D;rt++){let ft=rt*T-F;B[A]=ft*M,B[m]=j*v,B[h]=C,o.push(B.x,B.y,B.z),B[A]=0,B[m]=0,B[h]=_>0?1:-1,u.push(B.x,B.y,B.z),g.push(rt/f),g.push(1-Y/d),k+=1}}for(let Y=0;Y<d;Y++)for(let j=0;j<f;j++){let rt=p+j+D*Y,ft=p+j+D*(Y+1),K=p+(j+1)+D*(Y+1),St=p+(j+1)+D*Y;c.push(rt,ft,St),c.push(ft,K,St),z+=6}l.addGroup(x,z,w),x+=z,p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ur=class i extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],c=[],o=new X,u=new wt;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let g=0,p=3;g<=e;g++,p+=3){let x=n+g/e*s;o.x=t*Math.cos(x),o.y=t*Math.sin(x),a.push(o.x,o.y,o.z),l.push(0,0,1),u.x=(a[p]/t+1)/2,u.y=(a[p+1]/t+1)/2,c.push(u.x,u.y)}for(let g=1;g<=e;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},dn=class i extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let o=this;s=Math.floor(s),r=Math.floor(r);let u=[],g=[],p=[],x=[],y=0,A=[],m=n/2,h=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(p,3)),this.setAttribute("uv",new _e(x,2));function M(){let S=new X,b=new X,_=0,f=(e-t)/n;for(let d=0;d<=r;d++){let w=[],T=d/r,P=T*(e-t)+t;for(let F=0;F<=s;F++){let E=F/s,C=E*c+l,D=Math.sin(C),O=Math.cos(C);b.x=P*D,b.y=-T*n+m,b.z=P*O,g.push(b.x,b.y,b.z),S.set(D,f,O).normalize(),p.push(S.x,S.y,S.z),x.push(E,1-T),w.push(y++)}A.push(w)}for(let d=0;d<s;d++)for(let w=0;w<r;w++){let T=A[w][d],P=A[w+1][d],F=A[w+1][d+1],E=A[w][d+1];(t>0||w!==0)&&(u.push(T,P,E),_+=3),(e>0||w!==r-1)&&(u.push(P,F,E),_+=3)}o.addGroup(h,_,0),h+=_}function v(S){let b=y,_=new wt,f=new X,d=0,w=S===!0?t:e,T=S===!0?1:-1;for(let F=1;F<=s;F++)g.push(0,m*T,0),p.push(0,T,0),x.push(.5,.5),y++;let P=y;for(let F=0;F<=s;F++){let C=F/s*c+l,D=Math.cos(C),O=Math.sin(C);f.x=w*O,f.y=m*T,f.z=w*D,g.push(f.x,f.y,f.z),p.push(0,T,0),_.x=D*.5+.5,_.y=O*.5*T+.5,x.push(_.x,_.y),y++}for(let F=0;F<s;F++){let E=b+F,C=P+F;S===!0?u.push(C,C+1,E):u.push(C+1,C,E),d+=3}o.addGroup(h,d,S===!0?1:2),h+=d}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fr=class i extends dn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oo=class i extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),o(n),u(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let v=new X,S=new X,b=new X;for(let _=0;_<e.length;_+=3)x(e[_+0],v),x(e[_+1],S),x(e[_+2],b),c(v,S,b,M)}function c(M,v,S,b){let _=b+1,f=[];for(let d=0;d<=_;d++){f[d]=[];let w=M.clone().lerp(S,d/_),T=v.clone().lerp(S,d/_),P=_-d;for(let F=0;F<=P;F++)F===0&&d===_?f[d][F]=w:f[d][F]=w.clone().lerp(T,F/P)}for(let d=0;d<_;d++)for(let w=0;w<2*(_-d)-1;w++){let T=Math.floor(w/2);w%2===0?(p(f[d][T+1]),p(f[d+1][T]),p(f[d][T])):(p(f[d][T+1]),p(f[d+1][T+1]),p(f[d+1][T]))}}function o(M){let v=new X;for(let S=0;S<r.length;S+=3)v.x=r[S+0],v.y=r[S+1],v.z=r[S+2],v.normalize().multiplyScalar(M),r[S+0]=v.x,r[S+1]=v.y,r[S+2]=v.z}function u(){let M=new X;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let S=m(M)/2/Math.PI+.5,b=h(M)/Math.PI+.5;a.push(S,1-b)}y(),g()}function g(){for(let M=0;M<a.length;M+=6){let v=a[M+0],S=a[M+2],b=a[M+4],_=Math.max(v,S,b),f=Math.min(v,S,b);_>.9&&f<.1&&(v<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),b<.2&&(a[M+4]+=1))}}function p(M){r.push(M.x,M.y,M.z)}function x(M,v){let S=M*3;v.x=t[S+0],v.y=t[S+1],v.z=t[S+2]}function y(){let M=new X,v=new X,S=new X,b=new X,_=new wt,f=new wt,d=new wt;for(let w=0,T=0;w<r.length;w+=9,T+=6){M.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),S.set(r[w+6],r[w+7],r[w+8]),_.set(a[T+0],a[T+1]),f.set(a[T+2],a[T+3]),d.set(a[T+4],a[T+5]),b.copy(M).add(v).add(S).divideScalar(3);let P=m(b);A(_,T+0,M,P),A(f,T+2,v,P),A(d,T+4,S,P)}}function A(M,v,S,b){b<0&&M.x===1&&(a[v]=M.x-1),S.x===0&&S.z===0&&(a[v]=b/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function h(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],p=n[s+1]-u,x=(a-u)/p;return(s+x)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),c=e||(a.isVector2?new wt:new X);return c.copy(l).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new X,s=[],r=[],a=[],l=new X,c=new ce;for(let x=0;x<=t;x++){let y=x/t;s[x]=this.getTangentAt(y,new X)}r[0]=new X,a[0]=new X;let o=Number.MAX_VALUE,u=Math.abs(s[0].x),g=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=o&&(o=u,n.set(1,0,0)),g<=o&&(o=g,n.set(0,1,0)),p<=o&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let x=1;x<=t;x++){if(r[x]=r[x-1].clone(),a[x]=a[x-1].clone(),l.crossVectors(s[x-1],s[x]),l.length()>Number.EPSILON){l.normalize();let y=Math.acos(pe(s[x-1].dot(s[x]),-1,1));r[x].applyMatrix4(c.makeRotationAxis(l,y))}a[x].crossVectors(s[x],r[x])}if(e===!0){let x=Math.acos(pe(r[0].dot(r[t]),-1,1));x/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(x=-x);for(let y=1;y<=t;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],x*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$s=class extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new wt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(l),o=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),g=Math.sin(this.aRotation),p=c-this.aX,x=o-this.aY;c=p*u-x*g+this.aX,o=p*g+x*u+this.aY}return n.set(c,o)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lo=class extends $s{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qc(){let i=0,t=0,e=0,n=0;function s(r,a,l,c){i=r,t=l,e=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,u,g){let p=(a-r)/o-(l-r)/(o+u)+(l-a)/u,x=(l-a)/u-(c-a)/(u+g)+(c-l)/g;p*=u,x*=u,s(a,l,p,x)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var Uh=new X,Fh=new X,rc=new qc,ac=new qc,oc=new qc,co=class extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,u;this.closed||l>0?o=s[(l-1)%r]:(Fh.subVectors(s[0],s[1]).add(s[0]),o=Fh);let g=s[l%r],p=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(Uh.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Uh),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,y=Math.pow(o.distanceToSquared(g),x),A=Math.pow(g.distanceToSquared(p),x),m=Math.pow(p.distanceToSquared(u),x);A<1e-4&&(A=1),y<1e-4&&(y=A),m<1e-4&&(m=A),rc.initNonuniformCatmullRom(o.x,g.x,p.x,u.x,y,A,m),ac.initNonuniformCatmullRom(o.y,g.y,p.y,u.y,y,A,m),oc.initNonuniformCatmullRom(o.z,g.z,p.z,u.z,y,A,m)}else this.curveType==="catmullrom"&&(rc.initCatmullRom(o.x,g.x,p.x,u.x,this.tension),ac.initCatmullRom(o.y,g.y,p.y,u.y,this.tension),oc.initCatmullRom(o.z,g.z,p.z,u.z,this.tension));return n.set(rc.calc(c),ac.calc(c),oc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Oh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,c=i*l;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*l+r*i+e}function uf(i,t){let e=1-i;return e*e*t}function df(i,t){return 2*(1-i)*i*t}function ff(i,t){return i*i*t}function Sr(i,t,e,n){return uf(i,t)+df(i,e)+ff(i,n)}function pf(i,t){let e=1-i;return e*e*e*t}function mf(i,t){let e=1-i;return 3*e*e*i*t}function gf(i,t){return 3*(1-i)*i*i*t}function xf(i,t){return i*i*i*t}function br(i,t,e,n,s){return pf(i,t)+mf(i,e)+gf(i,n)+xf(i,s)}var Or=class extends Ln{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(br(t,s.x,r.x,a.x,l.x),br(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ho=class extends Ln{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(br(t,s.x,r.x,a.x,l.x),br(t,s.y,r.y,a.y,l.y),br(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Br=class extends Ln{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Ln{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends Ln{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Sr(t,s.x,r.x,a.x),Sr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Ln{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Sr(t,s.x,r.x,a.x),Sr(t,s.y,r.y,a.y),Sr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],o=s[a],u=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(Oh(l,c.x,o.x,u.x,g.x),Oh(l,c.y,o.y,u.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new wt().fromArray(s))}return this}},fc=Object.freeze({__proto__:null,ArcCurve:lo,CatmullRomCurve3:co,CubicBezierCurve:Or,CubicBezierCurve3:ho,EllipseCurve:$s,LineCurve:Br,LineCurve3:uo,QuadraticBezierCurve:zr,QuadraticBezierCurve3:fo,SplineCurve:kr}),po=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],c=l.getLength(),o=c===0?0:1-a/c;return l.getPointAt(o,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(l);for(let o=0;o<c.length;o++){let u=c[o];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new fc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Hr=class extends po{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Br(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new zr(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new Or(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new kr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,c){let o=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+o,e+u,n,s,r,a,l,c),this}absellipse(t,e,n,s,r,a,l,c){let o=new $s(t,e,n,s,r,a,l,c);if(this.curves.length>0){let g=o.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(o);let u=o.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ks=class extends Hr{constructor(t){super(t),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Hr().fromJSON(s))}return this}};function _f(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Iu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,c,o;if(n&&(r=bf(i,t,r,e)),i.length>80*e){l=i[0],c=i[1];let u=l,g=c;for(let p=e;p<s;p+=e){let x=i[p],y=i[p+1];x<l&&(l=x),y<c&&(c=y),x>u&&(u=x),y>g&&(g=y)}o=Math.max(u-l,g-c),o=o!==0?32767/o:0}return Vr(r,a,e,l,c,o,0),a}function Iu(i,t,e,n,s){let r;if(s===Nf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Bh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Bh(a/n|0,i[a],i[a+1],r);return r&&Qs(r,r.next)&&(Wr(r),r=r.next),r}function ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Qs(e,e.next)||Ge(e.prev,e,e.next)===0)){if(Wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Vr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Rf(i,n,s,r);let l=i;for(;i.prev!==i.next;){let c=i.prev,o=i.next;if(r?yf(i,n,s,r):vf(i)){t.push(c.i,i.i,o.i),Wr(i),i=o.next,l=o.next;continue}if(i=o,i===l){a?a===1?(i=Mf(ys(i),t),Vr(i,t,e,n,s,r,2)):a===2&&Sf(i,t,e,n,s,r):Vr(ys(i),t,e,n,s,r,1);break}}}function vf(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,c=e.y,o=n.y,u=Math.min(s,r,a),g=Math.min(l,c,o),p=Math.max(s,r,a),x=Math.max(l,c,o),y=n.next;for(;y!==t;){if(y.x>=u&&y.x<=p&&y.y>=g&&y.y<=x&&Mr(s,l,r,c,a,o,y.x,y.y)&&Ge(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function yf(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ge(s,r,a)>=0)return!1;let l=s.x,c=r.x,o=a.x,u=s.y,g=r.y,p=a.y,x=Math.min(l,c,o),y=Math.min(u,g,p),A=Math.max(l,c,o),m=Math.max(u,g,p),h=pc(x,y,t,e,n),M=pc(A,m,t,e,n),v=i.prevZ,S=i.nextZ;for(;v&&v.z>=h&&S&&S.z<=M;){if(v.x>=x&&v.x<=A&&v.y>=y&&v.y<=m&&v!==s&&v!==a&&Mr(l,u,c,g,o,p,v.x,v.y)&&Ge(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=x&&S.x<=A&&S.y>=y&&S.y<=m&&S!==s&&S!==a&&Mr(l,u,c,g,o,p,S.x,S.y)&&Ge(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=h;){if(v.x>=x&&v.x<=A&&v.y>=y&&v.y<=m&&v!==s&&v!==a&&Mr(l,u,c,g,o,p,v.x,v.y)&&Ge(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=M;){if(S.x>=x&&S.x<=A&&S.y>=y&&S.y<=m&&S!==s&&S!==a&&Mr(l,u,c,g,o,p,S.x,S.y)&&Ge(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Mf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Qs(n,s)&&Lu(n,e,e.next,s)&&Gr(n,s)&&Gr(s,n)&&(t.push(n.i,e.i,s.i),Wr(e),Wr(e.next),e=i=s),e=e.next}while(e!==i);return ys(e)}function Sf(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Pf(a,l)){let c=Du(a,l);a=ys(a,a.next),c=ys(c,c.next),Vr(a,t,e,n,s,r,0),Vr(c,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function bf(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,c=r<a-1?t[r+1]*n:i.length,o=Iu(i,l,c,n,!1);o===o.next&&(o.steiner=!0),s.push(If(o))}s.sort(Ef);for(let r=0;r<s.length;r++)e=Tf(s[r],e);return e}function Ef(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Tf(i,t){let e=wf(i,t);if(!e)return t;let n=Du(e,i);return ys(n,n.next),ys(e,e.next)}function wf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Qs(i,e))return e;do{if(Qs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>r&&(r=g,a=e.x<e.next.x?e:e.next,g===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,c=a.x,o=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Pu(s<o?n:r,s,c,o,s<o?r:n,s,e.x,e.y)){let g=Math.abs(s-e.y)/(n-e.x);Gr(e,i)&&(g<u||g===u&&(e.x>a.x||e.x===a.x&&Af(a,e)))&&(a=e,u=g)}e=e.next}while(e!==l);return a}function Af(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function Rf(i,t,e,n){let s=i;do s.z===0&&(s.z=pc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cf(s)}function Cf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let o=0;o<e&&(l++,a=a.nextZ,!!a);o++);let c=e;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function pc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function If(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Pu(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function Mr(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&Pu(i,t,e,n,s,r,a,l)}function Pf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Lf(i,t)&&(Gr(i,t)&&Gr(t,i)&&Df(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||Qs(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Qs(i,t){return i.x===t.x&&i.y===t.y}function Lu(i,t,e,n){let s=za(Ge(i,t,e)),r=za(Ge(i,t,n)),a=za(Ge(e,n,i)),l=za(Ge(e,n,t));return!!(s!==r&&a!==l||s===0&&Ba(i,e,t)||r===0&&Ba(i,n,t)||a===0&&Ba(e,i,n)||l===0&&Ba(e,t,n))}function Ba(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function za(i){return i>0?1:i<0?-1:0}function Lf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Lu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Gr(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function Df(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Du(i,t){let e=mc(i.i,i.x,i.y),n=mc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bh(i,t,e,n){let s=mc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var gc=class{static triangulate(t,e,n=2){return _f(t,e,n)}},ms=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];zh(t),kh(n,t);let a=t.length;e.forEach(zh);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,kh(n,e[c]);let l=gc.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};function zh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Xr=class i extends Pe{constructor(t=new Ks([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,c=t.length;l<c;l++){let o=t[l];a(o)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function a(l){let c=[],o=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,x=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:x-.1,A=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,h=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Uf,v,S=!1,b,_,f,d;if(h){v=h.getSpacedPoints(u),S=!0,p=!1;let ot=h.isCatmullRomCurve3?h.closed:!1;b=h.computeFrenetFrames(u,ot),_=new X,f=new X,d=new X}p||(m=0,x=0,y=0,A=0);let w=l.extractPoints(o),T=w.shape,P=w.holes;!ms.isClockWise(T)&&(T=T.reverse());for(let ot=0,At=P.length;ot<At;ot++){let pt=P[ot];ms.isClockWise(pt)&&(P[ot]=pt.reverse())}function E(ot){let pt=10000000000000001e-36,Nt=ot[0];for(let Rt=1;Rt<=ot.length;Rt++){let te=Rt%ot.length,Ht=ot[te],he=Ht.x-Nt.x,ue=Ht.y-Nt.y,ve=he*he+ue*ue,G=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(Nt.x),Math.abs(Nt.y)),Fe=pt*G*G;if(ve<=Fe){ot.splice(te,1),Rt--;continue}Nt=Ht}}E(T),P.forEach(E);let C=P.length,D=T;for(let ot=0;ot<C;ot++){let At=P[ot];T=T.concat(At)}function O(ot,At,pt){return At||$t("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(At,pt)}let k=T.length;function z(ot,At,pt){let Nt,Rt,te,Ht=ot.x-At.x,he=ot.y-At.y,ue=pt.x-ot.x,ve=pt.y-ot.y,G=Ht*Ht+he*he,Fe=Ht*ve-he*ue;if(Math.abs(Fe)>Number.EPSILON){let le=Math.sqrt(G),Ae=Math.sqrt(ue*ue+ve*ve),mt=At.x-he/le,Qt=At.y+Ht/le,Yt=pt.x-ve/Ae,Jt=pt.y+ue/Ae,N=((Yt-mt)*ve-(Jt-Qt)*ue)/(Ht*ve-he*ue);Nt=mt+Ht*N-ot.x,Rt=Qt+he*N-ot.y;let R=Nt*Nt+Rt*Rt;if(R<=2)return new wt(Nt,Rt);te=Math.sqrt(R/2)}else{let le=!1;Ht>Number.EPSILON?ue>Number.EPSILON&&(le=!0):Ht<-Number.EPSILON?ue<-Number.EPSILON&&(le=!0):Math.sign(he)===Math.sign(ve)&&(le=!0),le?(Nt=-he,Rt=Ht,te=Math.sqrt(G)):(Nt=Ht,Rt=he,te=Math.sqrt(G/2))}return new wt(Nt/te,Rt/te)}let B=[];for(let ot=0,At=D.length,pt=At-1,Nt=ot+1;ot<At;ot++,pt++,Nt++)pt===At&&(pt=0),Nt===At&&(Nt=0),B[ot]=z(D[ot],D[pt],D[Nt]);let Y=[],j,rt=B.concat();for(let ot=0,At=C;ot<At;ot++){let pt=P[ot];j=[];for(let Nt=0,Rt=pt.length,te=Rt-1,Ht=Nt+1;Nt<Rt;Nt++,te++,Ht++)te===Rt&&(te=0),Ht===Rt&&(Ht=0),j[Nt]=z(pt[Nt],pt[te],pt[Ht]);Y.push(j),rt=rt.concat(j)}let ft;if(m===0)ft=ms.triangulateShape(D,P);else{let ot=[],At=[];for(let pt=0;pt<m;pt++){let Nt=pt/m,Rt=x*Math.cos(Nt*Math.PI/2),te=y*Math.sin(Nt*Math.PI/2)+A;for(let Ht=0,he=D.length;Ht<he;Ht++){let ue=O(D[Ht],B[Ht],te);Gt(ue.x,ue.y,-Rt),Nt===0&&ot.push(ue)}for(let Ht=0,he=C;Ht<he;Ht++){let ue=P[Ht];j=Y[Ht];let ve=[];for(let G=0,Fe=ue.length;G<Fe;G++){let le=O(ue[G],j[G],te);Gt(le.x,le.y,-Rt),Nt===0&&ve.push(le)}Nt===0&&At.push(ve)}}ft=ms.triangulateShape(ot,At)}let K=ft.length,St=y+A;for(let ot=0;ot<k;ot++){let At=p?O(T[ot],rt[ot],St):T[ot];S?(f.copy(b.normals[0]).multiplyScalar(At.x),_.copy(b.binormals[0]).multiplyScalar(At.y),d.copy(v[0]).add(f).add(_),Gt(d.x,d.y,d.z)):Gt(At.x,At.y,0)}for(let ot=1;ot<=u;ot++)for(let At=0;At<k;At++){let pt=p?O(T[At],rt[At],St):T[At];S?(f.copy(b.normals[ot]).multiplyScalar(pt.x),_.copy(b.binormals[ot]).multiplyScalar(pt.y),d.copy(v[ot]).add(f).add(_),Gt(d.x,d.y,d.z)):Gt(pt.x,pt.y,g/u*ot)}for(let ot=m-1;ot>=0;ot--){let At=ot/m,pt=x*Math.cos(At*Math.PI/2),Nt=y*Math.sin(At*Math.PI/2)+A;for(let Rt=0,te=D.length;Rt<te;Rt++){let Ht=O(D[Rt],B[Rt],Nt);Gt(Ht.x,Ht.y,g+pt)}for(let Rt=0,te=P.length;Rt<te;Rt++){let Ht=P[Rt];j=Y[Rt];for(let he=0,ue=Ht.length;he<ue;he++){let ve=O(Ht[he],j[he],Nt);S?Gt(ve.x,ve.y+v[u-1].y,v[u-1].x+pt):Gt(ve.x,ve.y,g+pt)}}}Lt(),Vt();function Lt(){let ot=s.length/3;if(p){let At=0,pt=k*At;for(let Nt=0;Nt<K;Nt++){let Rt=ft[Nt];ge(Rt[2]+pt,Rt[1]+pt,Rt[0]+pt)}At=u+m*2,pt=k*At;for(let Nt=0;Nt<K;Nt++){let Rt=ft[Nt];ge(Rt[0]+pt,Rt[1]+pt,Rt[2]+pt)}}else{for(let At=0;At<K;At++){let pt=ft[At];ge(pt[2],pt[1],pt[0])}for(let At=0;At<K;At++){let pt=ft[At];ge(pt[0]+k*u,pt[1]+k*u,pt[2]+k*u)}}n.addGroup(ot,s.length/3-ot,0)}function Vt(){let ot=s.length/3,At=0;vt(D,At),At+=D.length;for(let pt=0,Nt=P.length;pt<Nt;pt++){let Rt=P[pt];vt(Rt,At),At+=Rt.length}n.addGroup(ot,s.length/3-ot,1)}function vt(ot,At){let pt=ot.length;for(;--pt>=0;){let Nt=pt,Rt=pt-1;Rt<0&&(Rt=ot.length-1);for(let te=0,Ht=u+m*2;te<Ht;te++){let he=k*te,ue=k*(te+1),ve=At+Nt+he,G=At+Rt+he,Fe=At+Rt+ue,le=At+Nt+ue;Wt(ve,G,Fe,le)}}}function Gt(ot,At,pt){c.push(ot),c.push(At),c.push(pt)}function ge(ot,At,pt){ie(ot),ie(At),ie(pt);let Nt=s.length/3,Rt=M.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);ae(Rt[0]),ae(Rt[1]),ae(Rt[2])}function Wt(ot,At,pt,Nt){ie(ot),ie(At),ie(Nt),ie(At),ie(pt),ie(Nt);let Rt=s.length/3,te=M.generateSideWallUV(n,s,Rt-6,Rt-3,Rt-2,Rt-1);ae(te[0]),ae(te[1]),ae(te[3]),ae(te[1]),ae(te[2]),ae(te[3])}function ie(ot){s.push(c[ot*3+0]),s.push(c[ot*3+1]),s.push(c[ot*3+2])}function ae(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ff(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fc[s.type]().fromJSON(s)),new i(n,t.options)}},Uf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],l=t[n*3],c=t[n*3+1],o=t[s*3],u=t[s*3+1];return[new wt(r,a),new wt(l,c),new wt(o,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],l=t[e*3+1],c=t[e*3+2],o=t[n*3],u=t[n*3+1],g=t[n*3+2],p=t[s*3],x=t[s*3+1],y=t[s*3+2],A=t[r*3],m=t[r*3+1],h=t[r*3+2];return Math.abs(l-u)<Math.abs(a-o)?[new wt(a,1-c),new wt(o,1-g),new wt(p,1-y),new wt(A,1-h)]:[new wt(l,1-c),new wt(u,1-g),new wt(x,1-y),new wt(m,1-h)]}};function Ff(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var qr=class i extends oo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var si=class i extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),c=Math.floor(s),o=l+1,u=c+1,g=t/l,p=e/c,x=[],y=[],A=[],m=[];for(let h=0;h<u;h++){let M=h*p-a;for(let v=0;v<o;v++){let S=v*g-r;y.push(S,-M,0),A.push(0,0,1),m.push(v/l),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let M=0;M<l;M++){let v=M+o*h,S=M+o*(h+1),b=M+1+o*(h+1),_=M+1+o*h;x.push(v,S,_),x.push(S,b,_)}this.setIndex(x),this.setAttribute("position",new _e(y,3)),this.setAttribute("normal",new _e(A,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var qn=class i extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),o=0,u=[],g=new X,p=new X,x=[],y=[],A=[],m=[];for(let h=0;h<=n;h++){let M=[],v=h/n,S=a+v*l,b=t*Math.cos(S),_=Math.sqrt(t*t-b*b),f=0;h===0&&a===0?f=.5/e:h===n&&c===Math.PI&&(f=-.5/e);for(let d=0;d<=e;d++){let w=d/e,T=s+w*r;g.x=-_*Math.cos(T),g.y=b,g.z=_*Math.sin(T),y.push(g.x,g.y,g.z),p.copy(g).normalize(),A.push(p.x,p.y,p.z),m.push(w+f,1-v),M.push(o++)}u.push(M)}for(let h=0;h<n;h++)for(let M=0;M<e;M++){let v=u[h][M+1],S=u[h][M],b=u[h+1][M],_=u[h+1][M+1];(h!==0||a>0)&&x.push(v,S,_),(h!==n-1||c<Math.PI)&&x.push(S,b,_)}this.setIndex(x),this.setAttribute("position",new _e(y,3)),this.setAttribute("normal",new _e(A,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Hh(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hh(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=ws(i[e]);for(let s in n)t[s]=n[s]}return t}function Hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Of(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var Nu={clone:ws,merge:fn},Bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bf,this.fragmentShader=zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=Of(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new wt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},mo=class extends an{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_i=class extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var go=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xo=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Hs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_o=class extends Qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case uc:r=t,l=2*e-n;break;case dc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uc:a=t,c=2*n-e;break;case dc:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let o=(n-e)*.5,u=this.valueSize;this._weightPrev=o/(e-l),this._weightNext=o/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,u=this._offsetPrev,g=this._offsetNext,p=this._weightPrev,x=this._weightNext,y=(n-e)/(s-e),A=y*y,m=A*y,h=-p*m+2*p*A-p*y,M=(1+p)*m+(-1.5-2*p)*A+(-.5+p)*y+1,v=(-1-x)*m+(1.5+x)*A+.5*y,S=x*m-x*A;for(let b=0;b!==l;++b)r[b]=h*a[u+b]+M*a[o+b]+v*a[c+b]+S*a[g+b];return r}},vo=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,u=(n-e)/(s-e),g=1-u;for(let p=0;p!==l;++p)r[p]=a[o+p]*g+a[c+p]*u;return r}},yo=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mo=class extends Qi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,o=c-l,u=this.inTangents,g=this.outTangents;if(!u||!g){let y=(n-e)/(s-e),A=1-y;for(let m=0;m!==l;++m)r[m]=a[o+m]*A+a[c+m]*y;return r}let p=l*2,x=t-1;for(let y=0;y!==l;++y){let A=a[o+y],m=a[c+y],h=x*p+y*2,M=g[h],v=g[h+1],S=t*p+y*2,b=u[S],_=u[S+1],f=Hf(n,e,M,b,s);r[y]=Uu(f,A,v,_,m)}return r}};function Uu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function kf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Hf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Uu(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=kf(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hs(e,this.TimeBufferType),this.values=Hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hs(t.times,Array),values:Hs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ka(t.settings)&&(n.settings={inTangents:Hs(t.settings.inTangents,Array),outTangents:Hs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Mo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case to:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break;case cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ka(this.settings)&&(Vh(this.settings.inTangents,t),Vh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ka(this.settings)&&(Gh(this.settings.inTangents,t),Gh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){$t("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){$t("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(s!==void 0&&kd(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){$t("KeyframeTrack: Value is not a valid number.",this,l,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=t[l],u=t[l+1];if(o!==u&&(l!==1||o!==t[0]))if(s)c=!0;else{let g=l*n,p=g-n,x=g+n;for(let y=0;y!==n;++y){let A=e[g+y];if(A!==e[p+y]||A!==e[x+y]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let g=l*n,p=a*n;for(let x=0;x!==n;++x)e[p+x]=e[g+x]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)e[c+o]=e[l+o];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=to;var ji=class extends Dn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Er;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};So.prototype.ValueTypeName="color";var bo=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};bo.prototype.ValueTypeName="number";var Eo=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),o=t*l;for(let u=o+l;o!==u;o+=4)Te.slerpFlat(r,0,a,o-l,a,o,c);return r}},Yr=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Dn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Er;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};To.prototype.ValueTypeName="vector";var wo=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,g){return o.push(u,g),this},this.removeHandler=function(u){let g=o.indexOf(u);return g!==-1&&o.splice(g,2),this},this.getHandler=function(u){for(let g=0,p=o.length;g<p;g+=2){let x=o[g],y=o[g+1];if(x.global&&(x.lastIndex=0),x.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fu=new wo,Ao=class{constructor(t){this.manager=t!==void 0?t:Fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ro=class extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var lc=new ce,Wh=new X,Xh=new X,Co=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wh),Xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(lc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,o=s?s.y/r.y:0;t.coordinateSystem===qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),e.multiply(lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ha=new X,Va=new Te,di=new X,Zr=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ha,Va,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Va,di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ha,Va,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Va,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new X,qh=new wt,Yh=new wt,_n=class extends Zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-t/Yi.z)}getViewSize(t,e){return this.getViewBounds(t,qh,Yh),e.subVectors(Yh,qh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ms=class extends Zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xc=class extends Co{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends Ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new xc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var $r=class extends Pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Vs=-90,Gs=1,js=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Vs,Gs,t,e);s.layers=this.layers,this.add(s);let r=new _n(Vs,Gs,t,e);r.layers=this.layers,this.add(r);let a=new _n(Vs,Gs,t,e);a.layers=this.layers,this.add(a);let l=new _n(Vs,Gs,t,e);l.layers=this.layers,this.add(l);let c=new _n(Vs,Gs,t,e);c.layers=this.layers,this.add(c);let o=new _n(Vs,Gs,t,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,c]=e;for(let o of e)this.remove(o);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let o of e)this.add(o),o.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,u]=this.children,g=t.getRenderTarget(),p=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),n.texture.mipmapsAutoUpdate=A,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(g,p,x),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Io=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",Vf=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",Gf="[^"+Zc.replace("\\.","")+"]",Wf=/((?:WC+[\/:])*)/.source.replace("WC",Jc),Xf=/(WCOD+)?/.source.replace("WCOD",Gf),qf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),Yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),Zf=new RegExp("^"+Wf+Xf+qf+Yf+"$"),Jf=["material","materials","bones","map"],Ga=["__proto__","constructor","prototype"],_c=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vf,"")}static parseTrackName(t){let e=Zf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ga.includes(n)||Ga.includes(e.objectIndex)||Ga.includes(s)||Ga.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===o){o=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(o!==void 0){if(t[o]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let a=t[s];if(a===void 0){let o=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=_c;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e_=new Float32Array(1);var vc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function $c(i,t,e,n){let s=$f(n);switch(e){case zc:return i*t;case Oo:return i*t/s.components*s.byteLength;case Bo:return i*t/s.components*s.byteLength;case ns:return i*t*2/s.components*s.byteLength;case zo:return i*t*2/s.components*s.byteLength;case kc:return i*t*3/s.components*s.byteLength;case On:return i*t*4/s.components*s.byteLength;case ko:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vo:case Wo:return Math.max(i,16)*Math.max(t,8)/4;case Ho:case Go:return Math.max(i,8)*Math.max(t,8)/2;case Xo:case qo:case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yo:case sa:case $o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ul:case dl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ra:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $f(i){switch(i){case An:case Uc:return{byteLength:1,components:1};case nr:case Fc:case Fn:return{byteLength:2,components:1};case Uo:case Fo:return{byteLength:2,components:4};case Nn:case No:case Un:return{byteLength:4,components:1};case Oc:case Bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qf(i){let t=new WeakMap;function e(c,o){let u=c.array,g=c.usage,p=u.byteLength,x=i.createBuffer();i.bindBuffer(o,x),i.bufferData(o,u,g),c.onUploadCallback();let y;if(u instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)y=i.HALF_FLOAT;else if(u instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=i.SHORT;else if(u instanceof Uint32Array)y=i.UNSIGNED_INT;else if(u instanceof Int32Array)y=i.INT;else if(u instanceof Int8Array)y=i.BYTE;else if(u instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function n(c,o,u){let g=o.array,p=o.updateRanges;if(i.bindBuffer(u,c),p.length===0)i.bufferSubData(u,0,g);else{p.sort(s);let x=0;for(let y=1;y<p.length;y++){let A=p[x],m=p[y];m.start<=A.start+A.count+1?A.count=Math.max(A.count,m.start+m.count-A.start):(++x,p[x]=m)}p.length=x+1;for(let y=0,A=p.length;y<A;y++){let m=p[y];i.bufferSubData(u,m.start*g.BYTES_PER_ELEMENT,g,m.start,m.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(c,o){return c.start-o.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let o=t.get(c);o&&(i.deleteBuffer(o.buffer),t.delete(c))}function l(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let g=t.get(c);(!g||g.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=t.get(c);if(u===void 0)t.set(c,e(c,o));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,o),u.version=c.version}}return{get:r,remove:a,update:l}}var jf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tp=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,np=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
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
#endif`,ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,op=`#ifdef USE_BATCHING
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
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dp=`#ifdef USE_IRIDESCENCE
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
#endif`,fp=`#ifdef USE_BUMPMAP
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sp=`#define PI 3.141592653589793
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
} // validated`,bp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wp=`#ifdef USE_ANISOTROPY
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
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jp=`PhysicalMaterial material;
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
#endif`,$p=`uniform sampler2D dfgLUT;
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
}`,Kp=`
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lm=`#if defined( USE_POINTS_UV )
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
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dm=`#if defined( USE_MORPHCOLORS )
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
#endif`,fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`#ifdef USE_MORPHTARGETS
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
#endif`,mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mm=`#ifdef USE_NORMALMAP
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
#endif`,Sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Om=`float getShadowMask() {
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
}`,Bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jm=`uniform sampler2D t2D;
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform float backgroundBlurriness;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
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
}`,rg=`#if DEPTH_PACKING == 3200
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
}`,ag=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,_g=`#define NORMAL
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
}`,vg=`#define NORMAL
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
}`,yg=`#define PHONG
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
}`,Mg=`#define PHONG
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
}`,Sg=`#define STANDARD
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
}`,bg=`#define STANDARD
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
}`,Eg=`#define TOON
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
}`,Tg=`#define TOON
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
}`,wg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 color;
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
}`,Ig=`uniform float rotation;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:jf,alphahash_pars_fragment:tp,alphamap_fragment:ep,alphamap_pars_fragment:np,alphatest_fragment:ip,alphatest_pars_fragment:sp,aomap_fragment:rp,aomap_pars_fragment:ap,batching_pars_vertex:op,batching_vertex:lp,begin_vertex:cp,beginnormal_vertex:hp,bsdfs:up,iridescence_fragment:dp,bumpmap_pars_fragment:fp,clipping_planes_fragment:pp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:xp,color_fragment:_p,color_pars_fragment:vp,color_pars_vertex:yp,color_vertex:Mp,common:Sp,defaultnormal_vertex:bp,displacementmap_pars_vertex:Ep,displacementmap_vertex:Tp,emissivemap_fragment:wp,emissivemap_pars_fragment:Ap,colorspace_fragment:Rp,colorspace_pars_fragment:Cp,envmap_fragment:Ip,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Lp,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Wp,envmap_vertex:Np,fog_vertex:Up,fog_pars_vertex:Fp,fog_fragment:Op,fog_pars_fragment:Bp,gradientmap_pars_fragment:zp,lightmap_pars_fragment:kp,lights_lambert_fragment:Hp,lights_lambert_pars_fragment:Vp,lights_pars_begin:Gp,lights_toon_fragment:Xp,lights_toon_pars_fragment:qp,lights_phong_fragment:Yp,lights_phong_pars_fragment:Zp,lights_physical_fragment:Jp,lights_physical_pars_fragment:$p,lights_fragment_begin:Kp,lights_fragment_maps:Qp,lights_fragment_end:jp,lightprobes_pars_fragment:tm,logdepthbuf_fragment:em,logdepthbuf_pars_fragment:nm,logdepthbuf_pars_vertex:im,logdepthbuf_vertex:sm,map_fragment:rm,map_pars_fragment:am,map_particle_fragment:om,map_particle_pars_fragment:lm,metalnessmap_fragment:cm,metalnessmap_pars_fragment:hm,morphinstance_vertex:um,morphcolor_vertex:dm,morphnormal_vertex:fm,morphtarget_pars_vertex:pm,morphtarget_vertex:mm,normal_fragment_begin:gm,normal_fragment_maps:xm,normal_pars_fragment:_m,normal_pars_vertex:vm,normal_vertex:ym,normalmap_pars_fragment:Mm,clearcoat_normal_fragment_begin:Sm,clearcoat_normal_fragment_maps:bm,clearcoat_pars_fragment:Em,iridescence_pars_fragment:Tm,opaque_fragment:wm,packing:Am,premultiplied_alpha_fragment:Rm,project_vertex:Cm,dithering_fragment:Im,dithering_pars_fragment:Pm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Dm,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Um,shadowmap_vertex:Fm,shadowmask_pars_fragment:Om,skinbase_vertex:Bm,skinning_pars_vertex:zm,skinning_vertex:km,skinnormal_vertex:Hm,specularmap_fragment:Vm,specularmap_pars_fragment:Gm,tonemapping_fragment:Wm,tonemapping_pars_fragment:Xm,transmission_fragment:qm,transmission_pars_fragment:Ym,uv_pars_fragment:Zm,uv_pars_vertex:Jm,uv_vertex:$m,worldpos_vertex:Km,background_vert:Qm,background_frag:jm,backgroundCube_vert:tg,backgroundCube_frag:eg,cube_vert:ng,cube_frag:ig,depth_vert:sg,depth_frag:rg,distance_vert:ag,distance_frag:og,equirect_vert:lg,equirect_frag:cg,linedashed_vert:hg,linedashed_frag:ug,meshbasic_vert:dg,meshbasic_frag:fg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:xg,meshnormal_vert:_g,meshnormal_frag:vg,meshphong_vert:yg,meshphong_frag:Mg,meshphysical_vert:Sg,meshphysical_frag:bg,meshtoon_vert:Eg,meshtoon_frag:Tg,points_vert:wg,points_frag:Ag,shadow_vert:Rg,shadow_frag:Cg,sprite_vert:Ig,sprite_frag:Pg},ca=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Ss});r.uniforms.tEquirect.value=e;let a=new we(s,r),l=e.minFilter;return e.minFilter===Fi&&(e.minFilter=We),new js(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ml=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new js(1,10,null),this._boxMesh=new we(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ou(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ou(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Sl(i,t,e){return new ca(i,{minFilter:Fi,generateMipmaps:t,type:Fn,colorSpace:Tr,depthBuffer:e})}function ar(i,t,e){return new an({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:tn,blending:Ss,depthTest:!1,depthWrite:!1})}function Ou(i){return ar(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bu(i){return ar(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Lg=256,zu=256,Dg=512,jc=class{constructor(t){this._cubeMapGenerator=new Ml(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(_l(6/r),16),Lg),l=Math.min(2*a,zu),c=2/l,o=2/a,u=Math.max(Math.sqrt(Math.max(r*r-o*o/3-c*c/6,0)),.25*o);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Sl(a,!1,!1),n.texture.minFilter=We);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ng());let p=this._blurMaterial.uniforms;return p.envMap.value=g.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(g.width/l),p.sourceSize.value=l,p.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ui||t.mapping===es?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(_l(s),zu),Dg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ng(){return ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},bi={basic:{uniforms:fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:fn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:fn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new jt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:fn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:fn([Pt.points,Pt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:fn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:fn([Pt.common,Pt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:fn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:fn([Pt.sprite,Pt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:fn([Pt.common,Pt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:fn([Pt.lights,Pt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};bi.physical={uniforms:fn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var vl={r:0,b:0,g:0},Ug=new ce,rd=new ne;rd.set(-1,0,0,0,1,0,0,0,1);function Fg(i,t,e,n,s,r){let a=new jt(0),l=s===!0?0:1,c,o,u=null,g=0,p=null,x=new WeakMap,y=null;function A(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let f=_.mapping;(f===Ui||f===es||f===Es||f===jr)&&b.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(b):_=t.get(_)}return _}function m(b){let _=b.background,f=x.get(b);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},x.set(b,f));let d=b.backgroundBlurriness;if(f.texture!==_||f.version!==_.pmremVersion||f.blurriness!==d){let w=_.image;if(!(w&&(_.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;y===null&&(y=new jc(i)),f.renderTarget=y.fromTexture(_,d,f.renderTarget),f.texture!==_&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),_.addEventListener("dispose",f.onTextureDispose),f.texture=_),f.version=_.pmremVersion,f.blurriness=d}return f.renderTarget.texture}function h(b){let _=!1,f=A(b);f===null?v(a,l):f&&f.isColor&&(v(f,1),_=!0);let d=i.xr.getEnvironmentBlendMode();d==="additive"?e.buffers.color.setClear(0,0,0,1,r):d==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(b,_){let f=A(_);f&&f.isCubeTexture?(o===void 0&&(o=new we(new ii(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:ws(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(d,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=f,o.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(_.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(rd),o.material.toneMapped=xe.getTransfer(f.colorSpace)!==Ie,(u!==f||g!==f.version||p!==i.toneMapping)&&(o.material.needsUpdate=!0,u=f,g=f.version,p=i.toneMapping),o.layers.enableAll(),b.unshift(o,o.geometry,o.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new we(new si(2,2),new an({name:"BackgroundMaterial",uniforms:ws(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=xe.getTransfer(f.colorSpace)!==Ie,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||g!==f.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=f,g=f.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function v(b,_){b.getRGB(vl,Yc(i)),e.buffers.color.setClear(vl.r,vl.g,vl.b,_,r)}function S(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),x=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),l=_,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,v(a,l)},render:h,addToRenderList:M,dispose:S}}function Og(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function l(P,F,E,C,D){let O=!1,k=g(P,C,E,F);r!==k&&(r=k,o(r.object)),O=x(P,C,E,D),O&&y(P,C,E,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,S(P,F,E,C),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function o(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function g(P,F,E,C){let D=C.wireframe===!0,O=n[F.id];O===void 0&&(O={},n[F.id]=O);let k=P.isInstancedMesh===!0?P.id:0,z=O[k];z===void 0&&(z={},O[k]=z);let B=z[E.id];B===void 0&&(B={},z[E.id]=B);let Y=B[D];return Y===void 0&&(Y=p(c()),B[D]=Y),Y}function p(P){let F=[],E=[],C=[];for(let D=0;D<e;D++)F[D]=0,E[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:E,attributeDivisors:C,object:P,attributes:{},index:null}}function x(P,F,E,C){let D=r.attributes,O=F.attributes,k=0,z=E.getAttributes();for(let B in z)if(z[B].location>=0){let j=D[B],rt=O[B];if(rt===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(rt=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(rt=P.instanceColor)),j===void 0||j.attribute!==rt||rt&&j.data!==rt.data)return!0;k++}return r.attributesNum!==k||r.index!==C}function y(P,F,E,C){let D={},O=F.attributes,k=0,z=E.getAttributes();for(let B in z)if(z[B].location>=0){let j=O[B];j===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(j=P.instanceColor));let rt={};rt.attribute=j,j&&j.data&&(rt.data=j.data),D[B]=rt,k++}r.attributes=D,r.attributesNum=k,r.index=C}function A(){let P=r.newAttributes;for(let F=0,E=P.length;F<E;F++)P[F]=0}function m(P){h(P,0)}function h(P,F){let E=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;E[P]=1,C[P]===0&&(i.enableVertexAttribArray(P),C[P]=1),D[P]!==F&&(i.vertexAttribDivisor(P,F),D[P]=F)}function M(){let P=r.newAttributes,F=r.enabledAttributes;for(let E=0,C=F.length;E<C;E++)F[E]!==P[E]&&(i.disableVertexAttribArray(E),F[E]=0)}function v(P,F,E,C,D,O,k){k===!0?i.vertexAttribIPointer(P,F,E,D,O):i.vertexAttribPointer(P,F,E,C,D,O)}function S(P,F,E,C){A();let D=C.attributes,O=E.getAttributes(),k=F.defaultAttributeValues;for(let z in O){let B=O[z];if(B.location>=0){let Y=D[z];if(Y===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){let j=Y.normalized,rt=Y.itemSize,ft=t.get(Y);if(ft===void 0)continue;let K=ft.buffer,St=ft.type,Lt=ft.bytesPerElement,Vt=St===i.INT||St===i.UNSIGNED_INT||Y.gpuType===No;if(Y.isInterleavedBufferAttribute){let vt=Y.data,Gt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,ge=Y.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Wt=0;Wt<B.locationSize;Wt++)h(B.location+Wt,vt.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Wt=0;Wt<B.locationSize;Wt++)m(B.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Wt=0;Wt<B.locationSize;Wt++)v(B.location+Wt,rt/B.locationSize,St,j,Gt*Lt,(ge+rt/B.locationSize*Wt)*Lt,Vt)}else{if(Y.isInstancedBufferAttribute){for(let vt=0;vt<B.locationSize;vt++)h(B.location+vt,Y.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let vt=0;vt<B.locationSize;vt++)m(B.location+vt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let vt=0;vt<B.locationSize;vt++)v(B.location+vt,rt/B.locationSize,St,j,rt*Lt,rt/B.locationSize*vt*Lt,Vt)}}else if(k!==void 0){let j=k[z];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(B.location,j);break;case 3:i.vertexAttrib3fv(B.location,j);break;case 4:i.vertexAttrib4fv(B.location,j);break;default:i.vertexAttrib1fv(B.location,j)}}}}M()}function b(){w();for(let P in n){let F=n[P];for(let E in F){let C=F[E];for(let D in C){let O=C[D];for(let k in O)u(O[k].object),delete O[k];delete C[D]}}delete n[P]}}function _(P){if(n[P.id]===void 0)return;let F=n[P.id];for(let E in F){let C=F[E];for(let D in C){let O=C[D];for(let k in O)u(O[k].object),delete O[k];delete C[D]}}delete n[P.id]}function f(P){for(let F in n){let E=n[F];for(let C in E){let D=E[C];if(D[P.id]===void 0)continue;let O=D[P.id];for(let k in O)u(O[k].object),delete O[k];delete D[P.id]}}}function d(P){for(let F in n){let E=n[F],C=P.isInstancedMesh===!0?P.id:0,D=E[C];if(D!==void 0){for(let O in D){let k=D[O];for(let z in k)u(k[z].object),delete k[z];delete D[O]}delete E[C],Object.keys(E).length===0&&delete n[F]}}}function w(){T(),a=!0,r!==s&&(r=s,o(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:w,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:_,releaseStatesOfObject:d,releaseStatesOfProgram:f,initAttributes:A,enableAttribute:m,disableUnusedAttributes:M}}function Bg(i,t,e){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),e.update(o,n,1)}function a(c,o,u){u!==0&&(i.drawArraysInstanced(n,c,o,u),e.update(o,n,u))}function l(c,o,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,u);let p=0;for(let x=0;x<u;x++)p+=o[x];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function zg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==On&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let d=f===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==An&&f!==Un&&!d&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",u=c(o);u!==o&&(Kt("WebGLRenderer:",o,"not supported, using",u,"instead."),o=u);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:p,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:y,maxTextureSize:A,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:S,maxSamples:b,samples:_}}function kg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ei,l=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){let x=g.length!==0||p||n!==0||s;return s=p,n=g.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,p){e=u(g,p,0)},this.setState=function(g,p,x){let y=g.clippingPlanes,A=g.clipIntersection,m=g.clipShadows,h=i.get(g);if(!s||y===null||y.length===0||r&&!m)r?u(null):o();else{let M=r?0:n,v=M*4,S=h.clippingState||null;c.value=S,S=u(y,p,v,x);for(let b=0;b!==v;++b)S[b]=e[b];h.clippingState=S,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=M}};function o(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(g,p,x,y){let A=g!==null?g.length:0,m=null;if(A!==0){if(m=c.value,y!==!0||m===null){let h=x+A*4,M=p.matrixWorldInverse;l.getNormalMatrix(M),(m===null||m.length<h)&&(m=new Float32Array(h));for(let v=0,S=x;v!==A;++v,S+=4)a.copy(g[v]).applyMatrix4(M,l),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,m}}var ku=256,Hg=3,Vg=20,ad=256,od=16,Gg=3,Wg=new X,Xg=new jt,rr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ml(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=Wg}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let g=c.autoClear,p=c.autoClearColor,x=c.autoClearDepth,y=c.autoClearStencil,A=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,A===null&&(t.background=c.getClearColor(Xg));let m=new js(n,s,u);return m.position.copy(l),m.update(c,t),c.autoClear=g,c.autoClearColor=p,c.autoClearDepth=x,c.autoClearStencil=y,t.background=A,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(o,e)),this._applyPMREM(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ku,_l(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===es?this._setSize(t.image.length===0?ku:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Sl(t,!1,!1),n=Math.log2(t)-Hg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qg(),this._integrationMaterial=Yg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/od);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Gg)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(ad*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function qg(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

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
	`)}function Yg(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:od}},`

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
	`)}function Zg(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vg}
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
	`)}function Jg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,x=!1){return p==null?null:x?a(p):r(p)}function r(p){if(p&&p.isTexture){let x=p.mapping;if(x===Es||x===jr)if(t.has(p)){let y=t.get(p).texture;return l(y,p.mapping)}else{let y=p.image;if(y&&y.height>0){let A=new ca(y.height);return A.fromEquirectangularTexture(i,p),t.set(p,A),p.addEventListener("dispose",o),l(A.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let x=p.mapping,y=x===Es||x===jr,A=x===Ui||x===es;if(y||A){let m=e.get(p),h=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==h)return n===null&&(n=new rr(i)),m=y?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let M=p.image;return y&&M&&M.height>0||A&&M&&c(M)?(n===null&&(n=new rr(i)),m=y?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",u),m.texture):null}}}return p}function l(p,x){return x===Es?p.mapping=Ui:x===jr&&(p.mapping=es),p}function c(p){let x=0,y=6;for(let A=0;A<y;A++)p[A]!==void 0&&x++;return x===y}function o(p){let x=p.target;x.removeEventListener("dispose",o);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function u(p){let x=p.target;x.removeEventListener("dispose",u);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function $g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pi("WebGLRenderer: "+n+" extension not supported."),s}}}function Kg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function l(y){c(y.target)}function c(y){y.index!==null&&t.remove(y.index);for(let m in y.attributes)t.remove(y.attributes[m]);y.removeEventListener("dispose",l),delete s[y.id],a.unregister(y);let A=r.get(y);A&&(t.remove(A),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function o(y,A){return s[A.id]!==void 0||(A.addEventListener("dispose",l),s[A.id]=new WeakRef(A),a.register(A,A.id,A),e.memory.geometries++),A}function u(y){let A=y.attributes;for(let m in A)t.update(A[m],i.ARRAY_BUFFER)}function g(y){let A=y.index,m=y.attributes.position,h=0;if(m===void 0)return;let M=A!==null?A.count:m.count-1,v=m.count>=65535?Pr:Ir,S=new v(Math.ceil(M/3)*6,1),b=S.array;if(A!==null){let f=A.array;h=A.version;for(let d=0,w=0;d<M;d+=3){let T=f[d+0],P=f[d+1],F=f[d+2];b[w++]=T,b[w++]=P,b[w++]=P,b[w++]=F,b[w++]=F,b[w++]=T}}else{h=m.version;for(let f=0,d=0;f<M;f+=3){let w=f+0,T=f+1,P=f+2;b[d++]=w,b[d++]=T,b[d++]=T,b[d++]=P,b[d++]=P,b[d++]=w}}S.version=h;let _=r.get(y);_&&t.remove(_),r.set(y,S)}function p(y){let A=r.get(y);if(A){let m=y.index;m!==null&&A.version<m.version&&g(y)}else g(y);return r.get(y)}function x(){for(let y in s){let A=s[y].deref();A!==void 0&&c(A)}}return{get:o,update:u,getWireframeAttribute:p,dispose:x}}function Qg(i,t,e){let n;function s(g){n=g}let r,a;function l(g){r=g.type,a=g.bytesPerElement}function c(g,p){i.drawElements(n,p,r,g*a),e.update(p,n,1)}function o(g,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,g*a,x),e.update(p,n,x))}function u(g,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,g,0,x);let A=0;for(let m=0;m<x;m++)A+=p[m];e.update(A,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=u}function jg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t0(i,t,e){let n=new WeakMap,s=new Ue;function r(a,l,c){let o=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=u!==void 0?u.length:0,p=n.get(l);if(p===void 0||p.count!==g){let w=function(){f.dispose(),n.delete(l),l.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let x=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,A=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],h=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],v=0;x===!0&&(v=1),y===!0&&(v=2),A===!0&&(v=3);let S=l.attributes.position.count*v,b=1;S>t.maxTextureSize&&(b=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let _=new Float32Array(S*b*4*g),f=new gs(_,S,b,g);f.type=Un,f.needsUpdate=!0;let d=v*4;for(let T=0;T<g;T++){let P=m[T],F=h[T],E=M[T],C=S*b*4*T;for(let D=0;D<P.count;D++){let O=D*d;x===!0&&(s.fromBufferAttribute(P,D),_[C+O+0]=s.x,_[C+O+1]=s.y,_[C+O+2]=s.z,_[C+O+3]=0),y===!0&&(s.fromBufferAttribute(F,D),_[C+O+4]=s.x,_[C+O+5]=s.y,_[C+O+6]=s.z,_[C+O+7]=0),A===!0&&(s.fromBufferAttribute(E,D),_[C+O+8]=s.x,_[C+O+9]=s.y,_[C+O+10]=s.z,_[C+O+11]=E.itemSize===4?s.w:1)}}p={count:g,texture:f,size:new wt(S,b)},n.set(l,p),l.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let A=0;A<o.length;A++)x+=o[A];let y=l.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function e0(i,t,e,n,s){let r=new WeakMap;function a(o){let u=s.render.frame,g=o.geometry,p=t.get(o,g);if(r.get(p)!==u&&(t.update(p),r.set(p,u)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==u&&(e.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,u))),o.isSkinnedMesh){let x=o.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return p}function l(){r=new WeakMap}function c(o){let u=o.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:l}}var n0={[wc]:"LINEAR_TONE_MAPPING",[Ac]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Cc]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Lc]:"NEUTRAL_TONE_MAPPING",[Ic]:"CUSTOM_TONE_MAPPING"};function i0(i,t,e,n,s,r){let a=new yn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,u=new Pe;u.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _e([0,2,0,0,2,0],2));let g=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new we(u,g),x=new Ms(-1,1,1,-1,0,1),y=null,A=null,m=!1,h,M=null,v=[],S=!1,b=performance.now();this.setSize=function(_,f){a.setSize(_,f),l!==null&&l.setSize(_,f),c!==null&&c.setSize(_,f);for(let d=0;d<v.length;d++){let w=v[d];w.setSize&&w.setSize(_,f)}},this.setEffects=function(_){v=_,S=v.length>0&&v[0].isRenderPass===!0;let f=a.width,d=a.height;v.length>0&&l===null&&(l=new yn(f,d,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),c=new yn(f,d,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&v.some(T=>T.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&o===null&&(o=new ni(f,d),r===!0&&(o.format=yi,o.type=Ts)),a.dispose(),a.depthTexture=w?o:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let T=0;T<v.length;T++){let P=v[T];P.setSize&&P.setSize(f,d),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(o)}},this.begin=function(_,f){if(m||_.toneMapping===Yn&&v.length===0)return!1;if(M=f,f!==null){let d=f.width,w=f.height;(a.width!==d||a.height!==w)&&this.setSize(d,w)}return S===!1&&_.setRenderTarget(a),h=_.toneMapping,_.toneMapping=Yn,!0},this.hasRenderPass=function(){return S},this.end=function(_){_.toneMapping=h,m=!0;let f=performance.now(),d=(f-b)/1e3;b=f;let w=a,T=l;for(let P=0;P<v.length;P++){let F=v[P];F.enabled!==!1&&(F.render(_,T,w,d),F.needsSwap!==!1&&(w=T,T=T===l?c:l))}if(y!==_.outputColorSpace||A!==_.toneMapping){y=_.outputColorSpace,A=_.toneMapping,g.defines={},xe.getTransfer(y)===Ie&&(g.defines.SRGB_TRANSFER="");let P=n0[A];P&&(g.defines[P]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=w.texture,_.setRenderTarget(M),_.render(p,x),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),u.dispose(),g.dispose()}}var ld=new on,cd=new ni(1,1),hd=new Dr(1),ud=new gs,dd=new so,fd=new Lr,Hu=[],Vu=[],Gu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hu[s];if(r===void 0&&(r=new Float32Array(s),Hu[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function El(i,t){let e=Vu[t];e===void 0&&(e=new Int32Array(t),Vu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function a0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function l0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Xu.set(n),i.uniformMatrix2fv(this.addr,!1,Xu),nn(e,n)}}function c0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Wu.set(n),i.uniformMatrix3fv(this.addr,!1,Wu),nn(e,n)}}function h0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Gu.set(n),i.uniformMatrix4fv(this.addr,!1,Gu),nn(e,n)}}function u0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function p0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function m0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function g0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Tl(i){return i.version===0&&(i.compareFunction=Vc,i.needsUpdate=!0),i}function v0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Tl(cd):r=ld,e.setTexture2D(t||r,s)}function y0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dd,s)}function M0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tl(hd):r=fd,e.setTextureCube(t||r,s)}function S0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ud,s)}function b0(i){switch(i){case 5126:return s0;case 35664:return r0;case 35665:return a0;case 35666:return o0;case 35674:return l0;case 35675:return c0;case 35676:return h0;case 5124:case 35670:return u0;case 35667:case 35671:return d0;case 35668:case 35672:return f0;case 35669:case 35673:return p0;case 5125:return m0;case 36294:return g0;case 36295:return x0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return y0;case 35680:case 36300:case 36308:case 36293:return M0;case 36289:case 36303:case 36311:case 36292:return S0}}function E0(i,t){i.uniform1fv(this.addr,t)}function T0(i,t){let e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function w0(i,t){let e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function A0(i,t){let e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function R0(i,t){let e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function C0(i,t){let e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I0(i,t){let e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function P0(i,t){i.uniform1iv(this.addr,t)}function L0(i,t){i.uniform2iv(this.addr,t)}function D0(i,t){i.uniform3iv(this.addr,t)}function N0(i,t){i.uniform4iv(this.addr,t)}function U0(i,t){i.uniform1uiv(this.addr,t)}function F0(i,t){i.uniform2uiv(this.addr,t)}function O0(i,t){i.uniform3uiv(this.addr,t)}function B0(i,t){i.uniform4uiv(this.addr,t)}function z0(i,t,e){let n=this.cache,s=t.length,r=El(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Tl(cd):a=ld;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function k0(i,t,e){let n=this.cache,s=t.length,r=El(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||dd,r[a])}function H0(i,t,e){let n=this.cache,s=t.length,r=El(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Tl(hd):a=fd;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function V0(i,t,e){let n=this.cache,s=t.length,r=El(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ud,r[a])}function G0(i){switch(i){case 5126:return E0;case 35664:return T0;case 35665:return w0;case 35666:return A0;case 35674:return R0;case 35675:return C0;case 35676:return I0;case 5124:case 35670:return P0;case 35667:case 35671:return L0;case 35668:case 35672:return D0;case 35669:case 35673:return N0;case 5125:return U0;case 36294:return F0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return z0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return V0}}var th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b0(e.type)}},eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G0(e.type)}},nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function qu(i,t){i.seq.push(t),i.map[t.id]=t}function W0(i,t,e){let n=i.name,s=n.length;for(Kc.lastIndex=0;;){let r=Kc.exec(n),a=Kc.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){qu(e,o===void 0?new th(l,i,t):new eh(l,i,t));break}else{let g=e.map[l];g===void 0&&(g=new nh(l),qu(e,g)),e=g}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);W0(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Yu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var X0=37297,q0=0;function Y0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Zu=new ne;function Z0(i){xe._getMatrix(Zu,xe.workingColorSpace,i);let t=`mat3( ${Zu.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case wr:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ju(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Y0(i.getShaderSource(t),l)}else return r}function J0(i,t){let e=Z0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $0={[wc]:"Linear",[Ac]:"Reinhard",[Rc]:"Cineon",[Cc]:"ACESFilmic",[Pc]:"AgX",[Lc]:"Neutral",[Ic]:"Custom"};function K0(i,t){let e=$0[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yl=new X;function Q0(){xe.getLuminanceCoefficients(yl);let i=yl.x.toFixed(4),t=yl.y.toFixed(4),e=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function tx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ex(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function la(i){return i!==""}function $u(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ku(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(i){return i.replace(nx,ix)}function ix(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ih(e)}var sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qu(i){return i.replace(sx,rx)}function rx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ax={[Kr]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function ox(i){return ax[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lx={[es]:"ENVMAP_MODE_REFRACTION"};function cx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hx={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[fu]:"ENVMAP_BLENDING_MIX",[pu]:"ENVMAP_BLENDING_ADD"};function ux(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hx[i.combine]||"ENVMAP_BLENDING_NONE"}function dx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=ox(e),o=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=cx(e),g=ux(e),p=j0(e),x=tx(r),y=s.createProgram(),A,m,h=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(la).join(`
`),A.length>0&&(A+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(la).join(`
`),m.length>0&&(m+=`
`)):(A=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),m=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+u:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?oe.tonemapping_pars_fragment:"",e.toneMapping!==Yn?K0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,J0("linearToOutputTexel",e.outputColorSpace),Q0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(la).join(`
`)),a=ih(a),a=$u(a,e),a=Ku(a,e),l=ih(l),l=$u(l,e),l=Ku(l,e),a=Qu(a),l=Qu(l),e.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,A=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,m=["#define varying in",e.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=h+A+a,v=h+m+l,S=Yu(s,s.VERTEX_SHADER,M),b=Yu(s,s.FRAGMENT_SHADER,v);s.attachShader(y,S),s.attachShader(y,b),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function _(T){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(y)||"",F=s.getShaderInfoLog(S)||"",E=s.getShaderInfoLog(b)||"",C=P.trim(),D=F.trim(),O=E.trim(),k=!0,z=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,S,b);else{let B=Ju(s,S,"vertex"),Y=Ju(s,b,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+B+`
`+Y)}else C!==""?Kt("WebGLProgram: Program Info Log:",C):(D===""||O==="")&&(z=!1);z&&(T.diagnostics={runnable:k,programLog:C,vertexShader:{log:D,prefix:A},fragmentShader:{log:O,prefix:m}})}s.deleteShader(S),s.deleteShader(b),f=new sr(s,y),d=ex(s,y)}let f;this.getUniforms=function(){return f===void 0&&_(this),f};let d;this.getAttributes=function(){return d===void 0&&_(this),d};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(y,X0)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q0++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=b,this}var fx=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rh(t),e.set(t,n)),n}},rh=class{constructor(t){this.id=fx++,this.code=t,this.usedTimes=0}};function px(i){return i===ns||i===sa||i===ra}function mx(i,t,e,n,s,r){let a=new Rr,l=new sh,c=new Set,o=[],u=new Map,g=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return c.add(f),f===0?"uv":`uv${f}`}function y(f,d,w,T,P,F){let E=T.fog,C=P.geometry,D=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?T.environment:null,O=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,k=t.get(f.envMap||D,O),z=p[f.type],B=n.precision;f.precision!==null&&(B=n.getMaxPrecision(f.precision),B!==f.precision&&Kt("WebGLProgram.getParameters:",f.precision,"not supported, using",B,"instead."));let Y=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,j=Y!==void 0?Y.length:0,rt=0;C.morphAttributes.position!==void 0&&(rt=1),C.morphAttributes.normal!==void 0&&(rt=2),C.morphAttributes.color!==void 0&&(rt=3);let ft,K,St,Lt;if(z){let Ct=bi[z];ft=Ct.vertexShader,K=Ct.fragmentShader}else{ft=f.vertexShader,K=f.fragmentShader;let Ct=l.getVertexShaderStage(f),se=l.getFragmentShaderStage(f);l.update(f,Ct,se),St=Ct.id,Lt=se.id}let Vt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Gt=P.isInstancedMesh===!0,ge=P.isBatchedMesh===!0,Wt=!!f.map,ie=!!f.matcap,ae=!!k,ot=ae&&k.isPMREMTexture===!0,At=!!f.aoMap,pt=!!f.lightMap,Nt=!!f.bumpMap&&f.wireframe===!1,Rt=!!f.normalMap,te=!!f.displacementMap,Ht=!!f.emissiveMap,he=!!f.metalnessMap,ue=!!f.roughnessMap,ve=f.anisotropy>0,G=f.clearcoat>0,Fe=f.diffuseRoughness>0,le=f.dispersion>0,Ae=f.retroreflectivity>0,mt=f.iridescence>0,Qt=f.sheen>0,Yt=f.transmission>0,Jt=ve&&!!f.anisotropyMap,N=G&&!!f.clearcoatMap,R=G&&!!f.clearcoatNormalMap,Z=G&&!!f.clearcoatRoughnessMap,dt=Fe&&!!f.diffuseRoughnessMap,nt=mt&&!!f.iridescenceMap,bt=mt&&!!f.iridescenceThicknessMap,at=Qt&&!!f.sheenColorMap,it=Qt&&!!f.sheenRoughnessMap,et=!!f.specularMap,Et=!!f.specularColorMap,It=!!f.specularIntensityMap,V=Yt&&!!f.transmissionMap,tt=Yt&&!!f.thicknessMap,ht=!!f.gradientMap,xt=!!f.alphaMap,yt=f.alphaTest>0,Mt=!!f.alphaHash,Xt=!!f.extensions,ut=Yn;f.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(ut=i.toneMapping);let ee=ot?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,zt={shaderID:z,shaderType:f.type,shaderName:f.name,vertexShader:ft,fragmentShader:K,defines:f.defines,customVertexShaderID:St,customFragmentShaderID:Lt,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:B,batching:ge,batchingColor:ge&&P._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&P.instanceColor!==null,instancingMorph:Gt&&P.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Wt,matcap:ie,envMap:ae,envMapMode:ae&&k.mapping,envMapPMREM:ot,envMapMaxLod:ot?ee.length-1:null,envMapSize:ot?ee[0].width:null,aoMap:At,lightMap:pt,bumpMap:Nt,normalMap:Rt,displacementMap:te,emissiveMap:Ht,normalMapObjectSpace:Rt&&f.normalMapType===xu,normalMapTangentSpace:Rt&&f.normalMapType===xl,packedNormalMap:Rt&&f.normalMapType===xl&&px(f.normalMap.format),metalnessMap:he,roughnessMap:ue,anisotropy:ve,anisotropyMap:Jt,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:R,clearcoatRoughnessMap:Z,diffuseRoughness:Fe,diffuseRoughnessMap:dt,dispersion:le,retroreflection:Ae,iridescence:mt,iridescenceMap:nt,iridescenceThicknessMap:bt,sheen:Qt,sheenColorMap:at,sheenRoughnessMap:it,specularMap:et,specularColorMap:Et,specularIntensityMap:It,transmission:Yt,transmissionMap:V,thicknessMap:tt,gradientMap:ht,opaque:f.transparent===!1&&f.blending===er&&f.alphaToCoverage===!1,alphaMap:xt,alphaTest:yt,alphaHash:Mt,combine:f.combine,mapUv:Wt&&x(f.map.channel),aoMapUv:At&&x(f.aoMap.channel),lightMapUv:pt&&x(f.lightMap.channel),bumpMapUv:Nt&&x(f.bumpMap.channel),normalMapUv:Rt&&x(f.normalMap.channel),displacementMapUv:te&&x(f.displacementMap.channel),emissiveMapUv:Ht&&x(f.emissiveMap.channel),metalnessMapUv:he&&x(f.metalnessMap.channel),roughnessMapUv:ue&&x(f.roughnessMap.channel),anisotropyMapUv:Jt&&x(f.anisotropyMap.channel),clearcoatMapUv:N&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:R&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&x(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&x(f.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:at&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:it&&x(f.sheenRoughnessMap.channel),specularMapUv:et&&x(f.specularMap.channel),specularColorMapUv:Et&&x(f.specularColorMap.channel),specularIntensityMapUv:It&&x(f.specularIntensityMap.channel),transmissionMapUv:V&&x(f.transmissionMap.channel),thicknessMapUv:tt&&x(f.thicknessMap.channel),alphaMapUv:xt&&x(f.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Rt||ve),vertexNormals:!!C.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!C.attributes.uv&&(Wt||xt),fog:!!E,useFog:f.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||C.attributes.normal===void 0&&Rt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:vt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:rt,numSunLights:d.sun.length,numDirLights:d.directional.length,numPointLights:d.point.length,numSpotLights:d.spot.length,numSpotLightMaps:d.spotLightMap.length,numRectAreaLights:d.rectArea.length,numHemiLights:d.hemi.length,numSunLightShadows:d.sunShadowMap.length,numDirLightShadows:d.directionalShadowMap.length,numPointLightShadows:d.pointShadowMap.length,numSpotLightShadows:d.spotShadowMap.length,numSpotLightShadowsWithMaps:d.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:ut,decodeVideoTexture:Wt&&f.map.isVideoTexture===!0&&xe.getTransfer(f.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ht&&f.emissiveMap.isVideoTexture===!0&&xe.getTransfer(f.emissiveMap.colorSpace)===Ie,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ve,flipSided:f.side===tn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Xt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&f.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function A(f){let d=[];if(f.shaderID?d.push(f.shaderID):(d.push(f.customVertexShaderID),d.push(f.customFragmentShaderID)),f.defines!==void 0)for(let w in f.defines)d.push(w),d.push(f.defines[w]);return f.isRawShaderMaterial===!1&&(m(d,f),h(d,f)),d.push(f.customProgramCacheKey),d.join()}function m(f,d){f.push(d.precision),f.push(d.outputColorSpace),f.push(d.envMapMode),f.push(d.envMapPMREM),f.push(d.envMapMaxLod),f.push(d.envMapSize),f.push(d.mapUv),f.push(d.alphaMapUv),f.push(d.lightMapUv),f.push(d.aoMapUv),f.push(d.bumpMapUv),f.push(d.normalMapUv),f.push(d.displacementMapUv),f.push(d.emissiveMapUv),f.push(d.metalnessMapUv),f.push(d.roughnessMapUv),f.push(d.anisotropyMapUv),f.push(d.clearcoatMapUv),f.push(d.clearcoatNormalMapUv),f.push(d.clearcoatRoughnessMapUv),f.push(d.diffuseRoughnessMapUv),f.push(d.iridescenceMapUv),f.push(d.iridescenceThicknessMapUv),f.push(d.sheenColorMapUv),f.push(d.sheenRoughnessMapUv),f.push(d.specularMapUv),f.push(d.specularColorMapUv),f.push(d.specularIntensityMapUv),f.push(d.transmissionMapUv),f.push(d.thicknessMapUv),f.push(d.combine),f.push(d.fogExp2),f.push(d.sizeAttenuation),f.push(d.morphTargetsCount),f.push(d.numSunLights),f.push(d.numDirLights),f.push(d.numPointLights),f.push(d.numSpotLights),f.push(d.numSpotLightMaps),f.push(d.numHemiLights),f.push(d.numRectAreaLights),f.push(d.numSunLightShadows),f.push(d.numDirLightShadows),f.push(d.numPointLightShadows),f.push(d.numSpotLightShadows),f.push(d.numSpotLightShadowsWithMaps),f.push(d.numLightProbeGrids),f.push(d.shadowMapType),f.push(d.toneMapping),f.push(d.numClippingPlanes),f.push(d.numClipIntersection),f.push(d.depthPacking)}function h(f,d){a.disableAll(),d.instancing&&a.enable(0),d.instancingColor&&a.enable(1),d.instancingMorph&&a.enable(2),d.matcap&&a.enable(3),d.envMap&&a.enable(4),d.normalMapObjectSpace&&a.enable(5),d.normalMapTangentSpace&&a.enable(6),d.clearcoat&&a.enable(7),d.iridescence&&a.enable(8),d.alphaTest&&a.enable(9),d.vertexColors&&a.enable(10),d.vertexAlphas&&a.enable(11),d.vertexUv1s&&a.enable(12),d.vertexUv2s&&a.enable(13),d.vertexUv3s&&a.enable(14),d.vertexTangents&&a.enable(15),d.anisotropy&&a.enable(16),d.alphaHash&&a.enable(17),d.batching&&a.enable(18),d.dispersion&&a.enable(19),d.retroreflection&&a.enable(24),d.diffuseRoughness&&a.enable(25),d.batchingColor&&a.enable(20),d.gradientMap&&a.enable(21),d.packedNormalMap&&a.enable(22),d.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),d.fog&&a.enable(0),d.useFog&&a.enable(1),d.flatShading&&a.enable(2),d.logarithmicDepthBuffer&&a.enable(3),d.reversedDepthBuffer&&a.enable(4),d.skinning&&a.enable(5),d.morphTargets&&a.enable(6),d.morphNormals&&a.enable(7),d.morphColors&&a.enable(8),d.premultipliedAlpha&&a.enable(9),d.shadowMapEnabled&&a.enable(10),d.doubleSided&&a.enable(11),d.flipSided&&a.enable(12),d.useDepthPacking&&a.enable(13),d.dithering&&a.enable(14),d.transmission&&a.enable(15),d.sheen&&a.enable(16),d.opaque&&a.enable(17),d.pointsUvs&&a.enable(18),d.decodeVideoTexture&&a.enable(19),d.decodeVideoTextureEmissive&&a.enable(20),d.alphaToCoverage&&a.enable(21),d.numLightProbeGrids>0&&a.enable(22),d.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function M(f){let d=p[f.type],w;if(d){let T=bi[d];w=Nu.clone(T.uniforms)}else w=f.uniforms;return w}function v(f,d){let w=u.get(d);return w!==void 0?++w.usedTimes:(w=new dx(i,d,f,s),o.push(w),u.set(d,w)),w}function S(f){if(--f.usedTimes===0){let d=o.indexOf(f);o[d]=o[o.length-1],o.pop(),u.delete(f.cacheKey),f.destroy()}}function b(f){l.remove(f)}function _(){l.dispose()}return{getParameters:y,getProgramCacheKey:A,getUniforms:M,acquireProgram:v,releaseProgram:S,releaseShaderCache:b,programs:o,dispose:_}}function gx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function td(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ed(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function l(p,x,y,A,m,h){let M=i[t];return M===void 0?(M={id:p.id,object:p,geometry:x,material:y,materialVariant:a(p),groupOrder:A,renderOrder:p.renderOrder,z:m,group:h},i[t]=M):(M.id=p.id,M.object=p,M.geometry=x,M.material=y,M.materialVariant=a(p),M.groupOrder=A,M.renderOrder=p.renderOrder,M.z=m,M.group=h),t++,M}function c(p,x,y,A,m,h,M){M.reversedDepth===!0&&(m=-m);let v=l(p,x,y,A,m,h);y.transmission>0?n.push(v):y.transparent===!0?s.push(v):e.push(v)}function o(p,x,y,A,m,h){let M=l(p,x,y,A,m,h);y.transmission>0?n.unshift(M):y.transparent===!0?s.unshift(M):e.unshift(M)}function u(p,x){e.length>1&&e.sort(p||xx),n.length>1&&n.sort(x||td),s.length>1&&s.sort(x||td)}function g(){for(let p=t,x=i.length;p<x;p++){let y=i[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:g,sort:u}}function _x(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ed,i.set(n,[a])):s>=r.length?(a=new ed,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new jt};break;case"SpotLight":e={position:new X,direction:new X,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function yx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mx=0;function Sx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bx(i){let t=new vx,e=yx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new ce,a=new ce;function l(o){let u=0,g=0,p=0,x=0,y=0,A=0,m=0,h=0,M=0,v=0,S=0,b=0,_=0,f=0,d=0,w=0;o.sort(Sx);for(let P=0,F=o.length;P<F;P++){let E=o[P],C=E.color,D=E.intensity,O=E.distance,k=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ns?k=E.shadow.map.texture:k=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)u+=C.r*D,g+=C.g*D,p+=C.b*D;else if(E.isSunLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let B=E.shadow,Y=e.get(E);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[y]=Y,n.sunShadowMap[y]=k;let j=B.getViewportCount();for(let rt=0;rt<j;rt++)n.sunShadowMatrix[A+rt]=B.getMatrix(rt),n.sunShadowCascade[A+rt]=B._cascadeData[rt];A+=j,y++}n.sun[x]=z,x++}else if(E.isDirectionalLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let B=E.shadow,Y=e.get(E);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=E.shadow.matrix,b++}n.directional[m]=z,m++}else if(E.isSpotLight){let z=t.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(C).multiplyScalar(D),z.distance=O,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,n.spot[M]=z;let B=E.shadow;if(E.map&&(n.spotLightMap[d]=E.map,d++,B.updateMatrices(E),E.castShadow&&w++),n.spotLightMatrix[M]=B.matrix,E.castShadow){let Y=e.get(E);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,n.spotShadow[M]=Y,n.spotShadowMap[M]=k,f++}M++}else if(E.isRectAreaLight){let z=t.get(E);z.color.copy(C).multiplyScalar(D),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),n.rectArea[v]=z,v++}else if(E.isPointLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let B=E.shadow,Y=e.get(E);Y.shadowIntensity=B.intensity,Y.shadowBias=B.bias,Y.shadowNormalBias=B.normalBias,Y.shadowRadius=B.radius,Y.shadowMapSize=B.mapSize,Y.shadowCameraNear=B.camera.near,Y.shadowCameraFar=B.camera.far,n.pointShadow[h]=Y,n.pointShadowMap[h]=k,n.pointShadowMatrix[h]=E.shadow.matrix,_++}n.point[h]=z,h++}else if(E.isHemisphereLight){let z=t.get(E);z.skyColor.copy(E.color).multiplyScalar(D),z.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[S]=z,S++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=g,n.ambient[2]=p;let T=n.hash;(T.sunLength!==x||T.directionalLength!==m||T.pointLength!==h||T.spotLength!==M||T.rectAreaLength!==v||T.hemiLength!==S||T.numSunShadows!==y||T.numDirectionalShadows!==b||T.numPointShadows!==_||T.numSpotShadows!==f||T.numSpotMaps!==d)&&(n.sun.length=x,n.directional.length=m,n.spot.length=M,n.rectArea.length=v,n.point.length=h,n.hemi.length=S,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+d-w,n.spotLightMap.length=d,n.numSpotLightShadowsWithMaps=w,T.sunLength=x,T.directionalLength=m,T.pointLength=h,T.spotLength=M,T.rectAreaLength=v,T.hemiLength=S,T.numSunShadows=y,T.numDirectionalShadows=b,T.numPointShadows=_,T.numSpotShadows=f,T.numSpotMaps=d,n.version=Mx++)}function c(o,u){let g=0,p=0,x=0,y=0,A=0,m=0,h=u.matrixWorldInverse;for(let M=0,v=o.length;M<v;M++){let S=o[M];if(S.isSunLight){let b=n.sun[g];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(h),g++}else if(S.isDirectionalLight){let b=n.directional[p];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),p++}else if(S.isSpotLight){let b=n.spot[y];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),y++}else if(S.isRectAreaLight){let b=n.rectArea[A];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(h),a.identity(),r.copy(S.matrixWorld),r.premultiply(h),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),A++}else if(S.isPointLight){let b=n.point[x];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(h),x++}else if(S.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(h),m++}}}return{setup:l,setupView:c,state:n}}function nd(i){let t=new bx(i),e=[],n=[],s=[];function r(g){u.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function l(g){n.push(g)}function c(){t.setup(e),s.sort((g,p)=>g.priority-p.priority||g.id-p.id)}function o(g){t.setupView(e,g)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function Ex(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new nd(i),t.set(s,[l])):r>=a.length?(l=new nd(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`,Ax=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Rx=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],id=new ce,oa=new X,Qc=new X;function Cx(i,t,e){let n=new Ki,s=new wt,r=new wt,a=new Ue,l=new go,c=new xo,o={},u=e.maxTextureSize,g={[vi]:tn,[tn]:vi,[Ve]:Ve},p=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:Tx,fragmentShader:wx}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let y=new Pe;y.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new we(y,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let h=this.type;this.render=function(_,f,d){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===$h&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let w=i.getRenderTarget(),T=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ss),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let E=h!==this.type;E&&f.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(D=>D.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,D=_.length;C<D;C++){let O=_[C],k=O.shadow;if(k===void 0){Kt("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let z=k.getFrameExtents();s.multiply(z),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,k.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||E===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===tr){if(O.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new yn(s.x,s.y,{format:ns,type:Fn,minFilter:We,magFilter:We,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new ni(s.x,s.y,Un),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=mi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ne,k.map.depthTexture.magFilter=Ne}else O.isPointLight?(k.map=new ca(s.x),k.map.depthTexture=new Dr(s.x,Nn)):(k.map=new yn(s.x,s.y),k.map.depthTexture=new ni(s.x,s.y,Nn)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=mi,this.type===Kr?(k.map.depthTexture.compareFunction=B?Hc:aa,k.map.depthTexture.minFilter=We,k.map.depthTexture.magFilter=We):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ne,k.map.depthTexture.magFilter=Ne);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Y=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();O.isPointLight!==!0&&k.updateMatrices(O,d);let j=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:d.layers;for(let rt=0;rt<Y;rt++){let ft=k.getCamera(rt);if(O.isPointLight){let K=k.camera,St=k.matrix,Lt=O.distance||K.far;Lt!==K.far&&(K.far=Lt,K.updateProjectionMatrix()),oa.setFromMatrixPosition(O.matrixWorld),K.position.copy(oa),Qc.copy(K.position),Qc.add(Ax[rt]),K.up.copy(Rx[rt]),K.lookAt(Qc),K.updateMatrixWorld(),St.makeTranslation(-oa.x,-oa.y,-oa.z),id.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(id,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,rt),i.clear();else{rt===0&&(i.setRenderTarget(k.map),i.clear());let K=k.getViewport(rt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a)}n=k.getFrustum(rt),S(f,d,ft,O,j,this.type)}k.isPointLightShadow!==!0&&this.type===tr&&M(k,d),k.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(w,T,P)};function M(_,f){let d=t.update(A);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,x.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),_.mapPass===null?_.mapPass=new yn(s.x,s.y,{format:ns,type:Fn}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),p.uniforms.shadow_pass.value=_.map.depthTexture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(f,null,d,p,A,null),x.uniforms.shadow_pass.value=_.mapPass.texture,x.uniforms.resolution.value.set(_.map.width,_.map.height),x.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(f,null,d,x,A,null)}function v(_,f,d,w){let T=null,P=d.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)T=P;else if(T=d.isPointLight===!0?c:l,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let F=T.uuid,E=f.uuid,C=o[F];C===void 0&&(C={},o[F]=C);let D=C[E];D===void 0&&(D=T.clone(),C[E]=D,f.addEventListener("dispose",b)),T=D}if(T.visible=f.visible,T.wireframe=f.wireframe,w===tr?T.side=f.shadowSide!==null?f.shadowSide:f.side:T.side=f.shadowSide!==null?f.shadowSide:g[f.side],T.alphaMap=f.alphaMap,T.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,T.map=f.map,T.clipShadows=f.clipShadows,T.clippingPlanes=f.clippingPlanes,T.clipIntersection=f.clipIntersection,T.displacementMap=f.displacementMap,T.displacementScale=f.displacementScale,T.displacementBias=f.displacementBias,T.wireframeLinewidth=f.wireframeLinewidth,T.linewidth=f.linewidth,d.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let F=i.properties.get(T);F.light=d}return T}function S(_,f,d,w,T,P){if(_.visible===!1)return;if(_.layers.test(T)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&P===tr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,_.matrixWorld);let C=t.update(_),D=_.material;if(Array.isArray(D)){let O=C.groups;for(let k=0,z=O.length;k<z;k++){let B=O[k],Y=D[B.materialIndex];if(Y&&Y.visible){let j=v(_,Y,w,P);_.onBeforeShadow(i,_,f,d,C,j,B),i.renderBufferDirect(d,null,C,j,_,B),_.onAfterShadow(i,_,f,d,C,j,B)}}}else if(D.visible){let O=v(_,D,w,P);_.onBeforeShadow(i,_,f,d,C,O,null),i.renderBufferDirect(d,null,C,O,_,null),_.onAfterShadow(i,_,f,d,C,O,null)}}let E=_.children;for(let C=0,D=E.length;C<D;C++)S(E[C],f,d,w,T,P)}function b(_){_.target.removeEventListener("dispose",b);for(let d in o){let w=o[d],T=_.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function Ix(i,t){function e(){let V=!1,tt=new Ue,ht=null,xt=new Ue(0,0,0,0);return{setMask:function(yt){ht!==yt&&!V&&(i.colorMask(yt,yt,yt,yt),ht=yt)},setLocked:function(yt){V=yt},setClear:function(yt,Mt,Xt,ut,ee){ee===!0&&(yt*=ut,Mt*=ut,Xt*=ut),tt.set(yt,Mt,Xt,ut),xt.equals(tt)===!1&&(i.clearColor(yt,Mt,Xt,ut),xt.copy(tt))},reset:function(){V=!1,ht=null,xt.set(-1,0,0,0)}}}function n(){let V=!1,tt=!1,ht=null,xt=null,yt=null;return{setReversed:function(Mt){if(tt!==Mt){let Xt=t.get("EXT_clip_control");Mt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),tt=Mt;let ut=yt;yt=null,this.setClear(ut)}},getReversed:function(){return tt},setTest:function(Mt){Mt?vt(i.DEPTH_TEST):Gt(i.DEPTH_TEST)},setMask:function(Mt){ht!==Mt&&!V&&(i.depthMask(Mt),ht=Mt)},setFunc:function(Mt){if(tt&&(Mt=Ru[Mt]),xt!==Mt){switch(Mt){case qa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case Za:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Mt}},setLocked:function(Mt){V=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,tt&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){V=!1,ht=null,xt=null,yt=null,tt=!1}}}function s(){let V=!1,tt=null,ht=null,xt=null,yt=null,Mt=null,Xt=null,ut=null,ee=null;return{setTest:function(zt){V||(zt?vt(i.STENCIL_TEST):Gt(i.STENCIL_TEST))},setMask:function(zt){tt!==zt&&!V&&(i.stencilMask(zt),tt=zt)},setFunc:function(zt,Ct,se){(ht!==zt||xt!==Ct||yt!==se)&&(i.stencilFunc(zt,Ct,se),ht=zt,xt=Ct,yt=se)},setOp:function(zt,Ct,se){(Mt!==zt||Xt!==Ct||ut!==se)&&(i.stencilOp(zt,Ct,se),Mt=zt,Xt=Ct,ut=se)},setLocked:function(zt){V=zt},setClear:function(zt){ee!==zt&&(i.clearStencil(zt),ee=zt)},reset:function(){V=!1,tt=null,ht=null,xt=null,yt=null,Mt=null,Xt=null,ut=null,ee=null}}}let r=new e,a=new n,l=new s,c={},o=new WeakMap,u={},g={},p={},x=new WeakMap,y=[],A=null,m=!1,h=null,M=null,v=null,S=null,b=null,_=null,f=null,d=new jt(0,0,0),w=0,T=!1,P=null,F=null,E=null,C=null,D=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,z=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=z>=2);let Y=null,j={},rt=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),K=new Ue().fromArray(rt),St=new Ue().fromArray(ft);function Lt(V,tt,ht,xt){let yt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(V,Mt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<ht;Xt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(tt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Mt}let Vt={};Vt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),vt(i.DEPTH_TEST),a.setFunc(Xs),Rt(!1),te(yc),vt(i.CULL_FACE),pt(Ss);function vt(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function Gt(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function ge(V,tt){return V===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===tt&&p[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),p[i.DRAW_FRAMEBUFFER]=tt,p[i.READ_FRAMEBUFFER]=tt,!0):p[V]===tt?!1:(i.bindFramebuffer(V,tt),p[V]=tt,!0)}function Wt(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),p[V]||null}function ie(V,tt){let ht=y,xt=!1;if(V){ht=x.get(tt),ht===void 0&&(ht=[],x.set(tt,ht));let yt=V.textures;if(ht.length!==yt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Xt=yt.length;Mt<Xt;Mt++)ht[Mt]=i.COLOR_ATTACHMENT0+Mt;ht.length=yt.length,xt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ht)}function ae(V){return A!==V?(i.useProgram(V),A=V,!0):!1}let ot={[bs]:i.FUNC_ADD,[Kh]:i.FUNC_SUBTRACT,[Qh]:i.FUNC_REVERSE_SUBTRACT};ot[jh]=i.MIN,ot[tu]=i.MAX;let At={[eu]:i.ZERO,[Lo]:i.ONE,[nu]:i.SRC_COLOR,[Ec]:i.SRC_ALPHA,[lu]:i.SRC_ALPHA_SATURATE,[au]:i.DST_COLOR,[su]:i.DST_ALPHA,[iu]:i.ONE_MINUS_SRC_COLOR,[Qr]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[ru]:i.ONE_MINUS_DST_ALPHA,[cu]:i.CONSTANT_COLOR,[hu]:i.ONE_MINUS_CONSTANT_COLOR,[uu]:i.CONSTANT_ALPHA,[du]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(V,tt,ht,xt,yt,Mt,Xt,ut,ee,zt){if(V===Ss){m===!0&&(Gt(i.BLEND),m=!1);return}if(m===!1&&(vt(i.BLEND),m=!0),V!==Po){if(V!==h||zt!==T){if((M!==bs||b!==bs)&&(i.blendEquation(i.FUNC_ADD),M=bs,b=bs),zt)switch(V){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFunc(i.ONE,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",V);break}else switch(V){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sc:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bc:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",V);break}v=null,S=null,_=null,f=null,d.set(0,0,0),w=0,h=V,T=zt}return}yt=yt||tt,Mt=Mt||ht,Xt=Xt||xt,(tt!==M||yt!==b)&&(i.blendEquationSeparate(ot[tt],ot[yt]),M=tt,b=yt),(ht!==v||xt!==S||Mt!==_||Xt!==f)&&(i.blendFuncSeparate(At[ht],At[xt],At[Mt],At[Xt]),v=ht,S=xt,_=Mt,f=Xt),(ut.equals(d)===!1||ee!==w)&&(i.blendColor(ut.r,ut.g,ut.b,ee),d.copy(ut),w=ee),h=V,T=!1}function Nt(V,tt){V.side===Ve?Gt(i.CULL_FACE):vt(i.CULL_FACE);let ht=V.side===tn;tt&&(ht=!ht),Rt(ht),V.blending===er&&V.transparent===!1?pt(Ss):pt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let xt=V.stencilWrite;l.setTest(xt),xt&&(l.setMask(V.stencilWriteMask),l.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),l.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),he(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(V){P!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),P=V)}function te(V){V!==Zh?(vt(i.CULL_FACE),V!==F&&(V===yc?i.cullFace(i.BACK):V===Jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Gt(i.CULL_FACE),F=V}function Ht(V){V!==E&&(k&&i.lineWidth(V),E=V)}function he(V,tt,ht){V?(vt(i.POLYGON_OFFSET_FILL),(C!==tt||D!==ht)&&(C=tt,D=ht,a.getReversed()&&(tt=-tt,ht=-ht),i.polygonOffset(tt,ht))):Gt(i.POLYGON_OFFSET_FILL)}function ue(V){V?vt(i.SCISSOR_TEST):Gt(i.SCISSOR_TEST)}function ve(V){V===void 0&&(V=i.TEXTURE0+O-1),Y!==V&&(i.activeTexture(V),Y=V)}function G(V,tt,ht){ht===void 0&&(Y===null?ht=i.TEXTURE0+O-1:ht=Y);let xt=j[ht];xt===void 0&&(xt={type:void 0,texture:void 0},j[ht]=xt),(xt.type!==V||xt.texture!==tt)&&(Y!==ht&&(i.activeTexture(ht),Y=ht),i.bindTexture(V,tt||Vt[V]),xt.type=V,xt.texture=tt)}function Fe(){let V=j[Y];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(V){$t("WebGLState:",V)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(V){$t("WebGLState:",V)}}function mt(){try{i.texSubImage2D(...arguments)}catch(V){$t("WebGLState:",V)}}function Qt(){try{i.texSubImage3D(...arguments)}catch(V){$t("WebGLState:",V)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){$t("WebGLState:",V)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){$t("WebGLState:",V)}}function N(){try{i.texStorage2D(...arguments)}catch(V){$t("WebGLState:",V)}}function R(){try{i.texStorage3D(...arguments)}catch(V){$t("WebGLState:",V)}}function Z(){try{i.texImage2D(...arguments)}catch(V){$t("WebGLState:",V)}}function dt(){try{i.texImage3D(...arguments)}catch(V){$t("WebGLState:",V)}}function nt(V){return g[V]!==void 0?g[V]:i.getParameter(V)}function bt(V,tt){g[V]!==tt&&(i.pixelStorei(V,tt),g[V]=tt)}function at(V){K.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),K.copy(V))}function it(V){St.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),St.copy(V))}function et(V,tt){let ht=o.get(tt);ht===void 0&&(ht=new WeakMap,o.set(tt,ht));let xt=ht.get(V);xt===void 0&&(xt=i.getUniformBlockIndex(tt,V.name),i.uniformBlockBinding(tt,xt,xt),ht.set(V,xt))}function Et(V,tt,ht){let yt=o.get(tt).get(V);c[yt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,ht),c[yt]=ht)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},g={},Y=null,j={},p={},c={},x=new WeakMap,y=[],A=null,m=!1,h=null,M=null,v=null,S=null,b=null,_=null,f=null,d=new jt(0,0,0),w=0,T=!1,P=null,F=null,E=null,C=null,D=null,K.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:vt,disable:Gt,bindFramebuffer:ge,getBoundFramebuffer:Wt,drawBuffers:ie,useProgram:ae,setBlending:pt,setMaterial:Nt,setFlipSided:Rt,setCullFace:te,setLineWidth:Ht,setPolygonOffset:he,setScissorTest:ue,activeTexture:ve,bindTexture:G,unbindTexture:Fe,compressedTexImage2D:le,compressedTexImage3D:Ae,texImage2D:Z,texImage3D:dt,pixelStorei:bt,getParameter:nt,updateUBOMapping:et,uniformBlockBinding:Et,texStorage2D:N,texStorage3D:R,texSubImage2D:mt,texSubImage3D:Qt,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Jt,scissor:at,viewport:it,reset:It}}function Px(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new wt,u=new WeakMap,g=new Set,p,x=new WeakMap,y=new Set,A=new FinalizationRegistry(N=>y.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(N,R){return m?new OffscreenCanvas(N,R):Ar("canvas")}function M(N,R,Z){let dt=1,nt=Jt(N);if((nt.width>Z||nt.height>Z)&&(dt=Z/Math.max(nt.width,nt.height)),dt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let bt=Math.floor(dt*nt.width),at=Math.floor(dt*nt.height);p===void 0&&(p=h(bt,at));let it=R?h(bt,at):p;return it.width=bt,it.height=at,it.getContext("2d").drawImage(N,0,0,bt,at),Kt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+bt+"x"+at+")."),it}else return"data"in N&&Kt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),N;return N}function v(N){return N.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function S(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(N,R,Z,dt,nt,bt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let at;dt&&(at=t.get("EXT_texture_norm16"),at||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=R;if(R===i.RED&&(Z===i.FLOAT&&(it=i.R32F),Z===i.HALF_FLOAT&&(it=i.R16F),Z===i.UNSIGNED_BYTE&&(it=i.R8),Z===i.UNSIGNED_SHORT&&at&&(it=at.R16_EXT),Z===i.SHORT&&at&&(it=at.R16_SNORM_EXT)),R===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.R8UI),Z===i.UNSIGNED_SHORT&&(it=i.R16UI),Z===i.UNSIGNED_INT&&(it=i.R32UI),Z===i.BYTE&&(it=i.R8I),Z===i.SHORT&&(it=i.R16I),Z===i.INT&&(it=i.R32I)),R===i.RG&&(Z===i.FLOAT&&(it=i.RG32F),Z===i.HALF_FLOAT&&(it=i.RG16F),Z===i.UNSIGNED_BYTE&&(it=i.RG8),Z===i.UNSIGNED_SHORT&&at&&(it=at.RG16_EXT),Z===i.SHORT&&at&&(it=at.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.RG8UI),Z===i.UNSIGNED_SHORT&&(it=i.RG16UI),Z===i.UNSIGNED_INT&&(it=i.RG32UI),Z===i.BYTE&&(it=i.RG8I),Z===i.SHORT&&(it=i.RG16I),Z===i.INT&&(it=i.RG32I)),R===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(it=i.RGB16UI),Z===i.UNSIGNED_INT&&(it=i.RGB32UI),Z===i.BYTE&&(it=i.RGB8I),Z===i.SHORT&&(it=i.RGB16I),Z===i.INT&&(it=i.RGB32I)),R===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),Z===i.UNSIGNED_INT&&(it=i.RGBA32UI),Z===i.BYTE&&(it=i.RGBA8I),Z===i.SHORT&&(it=i.RGBA16I),Z===i.INT&&(it=i.RGBA32I)),R===i.RGB&&(Z===i.UNSIGNED_SHORT&&at&&(it=at.RGB16_EXT),Z===i.SHORT&&at&&(it=at.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),R===i.RGBA){let et=bt?wr:xe.getTransfer(nt);Z===i.FLOAT&&(it=i.RGBA32F),Z===i.HALF_FLOAT&&(it=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(it=et===Ie?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&at&&(it=at.RGBA16_EXT),Z===i.SHORT&&at&&(it=at.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function f(N,R){let Z;return N?R===null||R===Nn||R===Ts?Z=i.DEPTH24_STENCIL8:R===Un?Z=i.DEPTH32F_STENCIL8:R===nr&&(Z=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Nn||R===Ts?Z=i.DEPTH_COMPONENT24:R===Un?Z=i.DEPTH_COMPONENT32F:R===nr&&(Z=i.DEPTH_COMPONENT16),Z}function d(N,R){return v(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ne&&N.minFilter!==We?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function w(N){let R=new WeakRef(N);n.get(N).__ref=R,y.add(R),A.register(N,R,R)}function T(N){let R=n.get(N).__ref;R!==void 0&&(y.delete(R),A.unregister(R))}function P(N){E(N.target)}function F(N){C(N.target)}function E(N){N.removeEventListener("dispose",P),T(N),O(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&g.delete(N)}function C(N){N.removeEventListener("dispose",F),T(N),z(N)}function D(){for(let N of y){let R=N.deref();R!==void 0&&(R.isRenderTarget===!0?C(R):E(R))}y.clear(),g.clear()}function O(N){let R=n.get(N);if(R.__webglInit===void 0)return;let Z=N.source,dt=x.get(Z);if(dt){let nt=dt[R.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&k(N),Object.keys(dt).length===0&&x.delete(Z)}n.remove(N)}function k(N){let R=n.get(N);i.deleteTexture(R.__webglTexture);let Z=N.source,dt=x.get(Z);delete dt[R.__cacheKey],a.memory.textures--}function z(N){let R=n.get(N);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Z=N.depthTexture;if(Z&&Z.renderTarget===N&&E(Z),N.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(R.__webglFramebuffer[nt]))for(let bt=0;bt<R.__webglFramebuffer[nt].length;bt++)i.deleteFramebuffer(R.__webglFramebuffer[nt][bt]);else i.deleteFramebuffer(R.__webglFramebuffer[nt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[nt])}else{if(Array.isArray(R.__webglFramebuffer))for(let nt=0;nt<R.__webglFramebuffer.length;nt++)i.deleteFramebuffer(R.__webglFramebuffer[nt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let nt=0;nt<R.__webglColorRenderbuffer.length;nt++)R.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[nt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let dt=N.textures;for(let nt=0,bt=dt.length;nt<bt;nt++){let at=n.get(dt[nt]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),a.memory.textures--),n.remove(dt[nt])}n.remove(N)}let B=0;function Y(){B=0}function j(){return B}function rt(N){B=N}function ft(){let N=B;return N>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,N}function K(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.mipmapsAutoUpdate),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function St(N,R){let Z=n.get(N);if(N.isVideoTexture&&Qt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){let dt=N.image;if(dt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(Z,N,R);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+R)}function Lt(N,R){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){pt(Z,N,R);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+R)}function Vt(N,R){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){pt(Z,N,R);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+R)}function vt(N,R){let Z=n.get(N);if(N.version>0&&Z.__version!==N.version){Nt(Z,N,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+R)}let Gt={[Zi]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},ge={[Ne]:i.NEAREST,[Do]:i.NEAREST_MIPMAP_NEAREST,[Nc]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[mu]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},Wt={[vu]:i.NEVER,[Vc]:i.ALWAYS,[yu]:i.LESS,[aa]:i.LEQUAL,[Mu]:i.EQUAL,[Hc]:i.GEQUAL,[Su]:i.GREATER,[bu]:i.NOTEQUAL};function ie(N,R){let Z=R.magFilter,dt=R.minFilter;if(R.type===Un&&R.format!==mi&&R.format!==yi&&t.has("OES_texture_float_linear")===!1&&((Z!==Ne||dt!==Ne&&dt!==Do)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Ne,dt=dt!==Ne&&dt!==We&&R.mipmaps.length>0?Do:Ne),i.texParameteri(N,i.TEXTURE_WRAP_S,Gt[R.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Gt[R.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Gt[R.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ge[Z]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ge[dt]),R.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Wt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Ne||R.minFilter!==Nc&&R.minFilter!==Fi||R.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function ae(N,R){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",P),w(R));let dt=R.source,nt=x.get(dt);nt===void 0&&(nt={},x.set(dt,nt));let bt=K(R);if(bt!==N.__cacheKey){nt[bt]===void 0&&(nt[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),nt[bt].usedTimes++;let at=nt[N.__cacheKey];at!==void 0&&(nt[N.__cacheKey].usedTimes--,at.usedTimes===0&&k(R)),N.__cacheKey=bt,N.__webglTexture=nt[bt].texture}return Z}function ot(N,R,Z){return Math.floor(Math.floor(N/Z)/R)}function At(N,R,Z,dt){let bt=N.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,Z,dt,R.data);else{bt.sort((It,V)=>It.start-V.start);let at=0;for(let It=1;It<bt.length;It++){let V=bt[at],tt=bt[It],ht=V.start+V.count,xt=ot(tt.start,R.width,4),yt=ot(V.start,R.width,4);tt.start<=ht+1&&xt===yt&&ot(tt.start+tt.count-1,R.width,4)===xt?V.count=Math.max(V.count,tt.start+tt.count-V.start):(++at,bt[at]=tt)}bt.length=at+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let It=0,V=bt.length;It<V;It++){let tt=bt[It],ht=Math.floor(tt.start/4),xt=Math.ceil(tt.count/4),yt=ht%R.width,Mt=Math.floor(ht/R.width),Xt=xt,ut=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,yt,Mt,Xt,ut,Z,dt,R.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function pt(N,R,Z){let dt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(dt=i.TEXTURE_3D);let nt=ae(N,R),bt=R.source;e.bindTexture(dt,N.__webglTexture,i.TEXTURE0+Z);let at=n.get(bt);if(bt.version!==at.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ut=xe.getPrimaries(xe.workingColorSpace),ee=R.colorSpace===Oi?null:xe.getPrimaries(R.colorSpace),zt=R.colorSpace===Oi||ut===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let et=M(R.image,!1,s.maxTextureSize);et=Yt(R,et);let Et=r.convert(R.format,R.colorSpace),It=r.convert(R.type),V=_(R.internalFormat,Et,It,R.normalized,R.colorSpace,R.isVideoTexture);ie(dt,R);let tt,ht=R.mipmaps,xt=R.isVideoTexture!==!0,yt=at.__version===void 0||nt===!0,Mt=bt.dataReady,Xt=d(R,et);if(R.isDepthTexture)V=f(R.format===yi,R.type),yt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,V,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,V,et.width,et.height,0,Et,It,null));else if(R.isDataTexture)if(ht.length>0){xt&&yt&&e.texStorage2D(i.TEXTURE_2D,Xt,V,ht[0].width,ht[0].height);for(let ut=0,ee=ht.length;ut<ee;ut++)tt=ht[ut],xt?Mt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,tt.width,tt.height,Et,It,tt.data):e.texImage2D(i.TEXTURE_2D,ut,V,tt.width,tt.height,0,Et,It,tt.data);R.generateMipmaps=!1}else xt?(yt&&e.texStorage2D(i.TEXTURE_2D,Xt,V,et.width,et.height),Mt&&At(R,et,Et,It)):e.texImage2D(i.TEXTURE_2D,0,V,et.width,et.height,0,Et,It,et.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){xt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,V,ht[0].width,ht[0].height,et.depth);for(let ut=0,ee=ht.length;ut<ee;ut++)if(tt=ht[ut],R.format!==On)if(Et!==null)if(xt){if(Mt)if(R.layerUpdates.size>0){let zt=$c(tt.width,tt.height,R.format,R.type);for(let Ct of R.layerUpdates){let se=tt.data.subarray(Ct*zt/tt.data.BYTES_PER_ELEMENT,(Ct+1)*zt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Ct,tt.width,tt.height,1,Et,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,tt.width,tt.height,et.depth,Et,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,V,tt.width,tt.height,et.depth,0,tt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,tt.width,tt.height,et.depth,Et,It,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,V,tt.width,tt.height,et.depth,0,Et,It,tt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{xt&&yt&&e.texStorage2D(i.TEXTURE_2D,Xt,V,ht[0].width,ht[0].height);for(let ut=0,ee=ht.length;ut<ee;ut++)tt=ht[ut],R.format!==On?Et!==null?xt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,tt.width,tt.height,Et,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,V,tt.width,tt.height,0,tt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Mt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,tt.width,tt.height,Et,It,tt.data):e.texImage2D(i.TEXTURE_2D,ut,V,tt.width,tt.height,0,Et,It,tt.data)}else if(R.isDataArrayTexture)if(xt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Xt,V,et.width,et.height,et.depth),Mt)if(R.layerUpdates.size>0){let ut=$c(et.width,et.height,R.format,R.type);for(let ee of R.layerUpdates){let zt=et.data.subarray(ee*ut/et.data.BYTES_PER_ELEMENT,(ee+1)*ut/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,et.width,et.height,1,Et,It,zt)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,Et,It,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,V,et.width,et.height,et.depth,0,Et,It,et.data);else if(R.isData3DTexture)xt?(yt&&e.texStorage3D(i.TEXTURE_3D,Xt,V,et.width,et.height,et.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,Et,It,et.data)):e.texImage3D(i.TEXTURE_3D,0,V,et.width,et.height,et.depth,0,Et,It,et.data);else if(R.isFramebufferTexture){if(yt)if(xt)e.texStorage2D(i.TEXTURE_2D,Xt,V,et.width,et.height);else{let ut=et.width,ee=et.height;for(let zt=0;zt<Xt;zt++)e.texImage2D(i.TEXTURE_2D,zt,V,ut,ee,0,Et,It,null),ut>>=1,ee>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ut=i.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ut){ut.appendChild(et),g.add(R),ut.onpaint=se=>{let He=se.changedElements;for(let xn of g)He.includes(xn.image)&&(xn.needsUpdate=!0)},ut.requestPaint();return}let ee;try{ee=ut.getElementImageDefaultSize(et)}catch(se){if(se.name!=="InvalidStateError")throw se;ut.requestPaint();return}let zt=Math.ceil(ee.width),Ct=Math.ceil(ee.height);if(zt===0||Ct===0)return;(yt||N.__width!==zt||N.__height!==Ct)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,zt,Ct,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=zt,N.__height=Ct),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:zt,height:Ct}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(xt&&yt){let ut=Jt(ht[0]);e.texStorage2D(i.TEXTURE_2D,Xt,V,ut.width,ut.height)}for(let ut=0,ee=ht.length;ut<ee;ut++)tt=ht[ut],xt?Mt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Et,It,tt):e.texImage2D(i.TEXTURE_2D,ut,V,Et,It,tt);R.generateMipmaps=!1}else if(xt){if(yt){let ut=Jt(et);e.texStorage2D(i.TEXTURE_2D,Xt,V,ut.width,ut.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,It,et)}else e.texImage2D(i.TEXTURE_2D,0,V,Et,It,et);v(R)&&R.mipmapsAutoUpdate===!0&&S(dt),at.__version=bt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Nt(N,R,Z){if(R.image.length!==6)return;let dt=ae(N,R),nt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Z);let bt=n.get(nt);if(nt.version!==bt.__version||dt===!0){e.activeTexture(i.TEXTURE0+Z);let at=xe.getPrimaries(xe.workingColorSpace),it=R.colorSpace===Oi?null:xe.getPrimaries(R.colorSpace),et=R.colorSpace===Oi||at===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Et=R.isCompressedTexture||R.image[0].isCompressedTexture,It=R.image[0]&&R.image[0].isDataTexture,V=[];for(let Ct=0;Ct<6;Ct++)!Et&&!It?V[Ct]=M(R.image[Ct],!0,s.maxCubemapSize):V[Ct]=It?R.image[Ct].image:R.image[Ct],V[Ct]=Yt(R,V[Ct]);let tt=V[0],ht=r.convert(R.format,R.colorSpace),xt=r.convert(R.type),yt=_(R.internalFormat,ht,xt,R.normalized,R.colorSpace),Mt=R.isVideoTexture!==!0,Xt=bt.__version===void 0||dt===!0,ut=nt.dataReady,ee=d(R,tt);ie(i.TEXTURE_CUBE_MAP,R);let zt;if(R.isDepthTexture){if(yt=f(R.format===yi,R.type),Xt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,tt.width,tt.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,yt,tt.width,tt.height,0,ht,xt,null)}else if(Et){Mt&&Xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,yt,tt.width,tt.height);for(let Ct=0;Ct<6;Ct++){zt=V[Ct].mipmaps;for(let se=0;se<zt.length;se++){let He=zt[se];R.format!==On?ht!==null?Mt?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se,0,0,He.width,He.height,ht,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se,yt,He.width,He.height,0,He.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se,0,0,He.width,He.height,ht,xt,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se,yt,He.width,He.height,0,ht,xt,He.data)}}}else{if(zt=R.mipmaps,Mt&&Xt){zt.length>0&&ee++;let Ct=Jt(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,yt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(It){Mt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,V[Ct].width,V[Ct].height,ht,xt,V[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,yt,V[Ct].width,V[Ct].height,0,ht,xt,V[Ct].data);for(let se=0;se<zt.length;se++){let xn=zt[se].image[Ct].image;Mt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se+1,0,0,xn.width,xn.height,ht,xt,xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se+1,yt,xn.width,xn.height,0,ht,xt,xn.data)}}else{Mt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ht,xt,V[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,yt,ht,xt,V[Ct]);for(let se=0;se<zt.length;se++){let He=zt[se];Mt?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se+1,0,0,ht,xt,He.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,se+1,yt,ht,xt,He.image[Ct])}}}v(R)&&R.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),bt.__version=nt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Rt(N,R,Z,dt,nt,bt){let at=r.convert(Z.format,Z.colorSpace),it=r.convert(Z.type),et=_(Z.internalFormat,at,it,Z.normalized,Z.colorSpace),Et=n.get(R),It=n.get(Z);if(It.__renderTarget=R,!Et.__hasExternalTextures){let V=Math.max(1,R.width>>bt),tt=Math.max(1,R.height>>bt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,bt,et,V,tt,R.depth,0,at,it,null):e.texImage2D(nt,bt,et,V,tt,0,at,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),mt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,nt,It.__webglTexture,0,Ae(R)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,nt,It.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(N,R,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,N),R.depthBuffer){let dt=R.depthTexture,nt=dt&&dt.isDepthTexture?dt.type:null,bt=f(R.stencilBuffer,nt),at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(R),bt,R.width,R.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(R),bt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,bt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,N)}else{let dt=R.textures;for(let nt=0;nt<dt.length;nt++){let bt=dt[nt],at=r.convert(bt.format,bt.colorSpace),it=r.convert(bt.type),et=_(bt.internalFormat,at,it,bt.normalized,bt.colorSpace);mt(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(R),et,R.width,R.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(R),et,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,et,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(N,R,Z){let dt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(R.depthTexture);nt.__renderTarget=R;let bt=dt?R.depthTexture.image[0]:R.depthTexture.image;(!nt.__webglTexture||bt.width!==R.width||bt.height!==R.height)&&(bt.width=R.width,bt.height=R.height,R.depthTexture.needsUpdate=!0),dt?vt(R.depthTexture,0):St(R.depthTexture,0);let at=nt.__webglTexture,it=Ae(R),et=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Et=R.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===mi)mt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,et,at,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Et,et,at,0);else if(R.depthTexture.format===yi)mt(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,et,at,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Et,et,at,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(N){let R=n.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let dt=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),dt){let nt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,dt.removeEventListener("dispose",nt)};dt.addEventListener("dispose",nt),R.__depthDisposeCallback=nt}R.__boundDepthTexture=dt}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if(Z)for(let dt=0;dt<6;dt++)Ht(R.__webglFramebuffer[dt],N,dt);else N.texture.mipmaps.length>0?Ht(R.__webglFramebuffer[0],N,0):Ht(R.__webglFramebuffer,N,0);else if(Z){R.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[dt]),R.__webglDepthbuffer[dt]===void 0)R.__webglDepthbuffer[dt]=i.createRenderbuffer(),te(R.__webglDepthbuffer[dt],N,!1);else{let nt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=R.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,bt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),te(R.__webglDepthbuffer,N,!1);else{let nt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(N,R,Z){let dt=n.get(N);R!==void 0&&Rt(dt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&he(N)}function ve(N){let R=N.texture,Z=n.get(N),dt=n.get(R);N.addEventListener("dispose",F),w(N);let nt=N.textures,bt=N.isWebGLCubeRenderTarget===!0,at=nt.length>1;if(at||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=R.version,a.memory.textures++),bt){Z.__webglFramebuffer=[];for(let it=0;it<6;it++)if(R.mipmaps.length>0){Z.__webglFramebuffer[it]=[];for(let et=0;et<R.mipmaps.length;et++)Z.__webglFramebuffer[it][et]=i.createFramebuffer()}else Z.__webglFramebuffer[it]=i.createFramebuffer()}else{if(R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let it=0;it<R.mipmaps.length;it++)Z.__webglFramebuffer[it]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(at)for(let it=0,et=nt.length;it<et;it++){let Et=n.get(nt[it]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&mt(N)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let it=0;it<nt.length;it++){let et=nt[it];Z.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[it]);let Et=r.convert(et.format,et.colorSpace),It=r.convert(et.type),V=_(et.internalFormat,Et,It,et.normalized,et.colorSpace,N.isXRRenderTarget===!0),tt=Ae(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,V,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,Z.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),te(Z.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),ie(i.TEXTURE_CUBE_MAP,R);for(let it=0;it<6;it++)if(R.mipmaps.length>0)for(let et=0;et<R.mipmaps.length;et++)Rt(Z.__webglFramebuffer[it][et],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,et);else Rt(Z.__webglFramebuffer[it],N,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);v(R)?S(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(at){for(let it=0,et=nt.length;it<et;it++){let Et=nt[it],It=n.get(Et),V=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(V=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,It.__webglTexture),ie(V,Et),Rt(Z.__webglFramebuffer,N,Et,i.COLOR_ATTACHMENT0+it,V,0),v(Et)&&S(V)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(it=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,dt.__webglTexture),ie(it,R),R.mipmaps.length>0)for(let et=0;et<R.mipmaps.length;et++)Rt(Z.__webglFramebuffer[et],N,R,i.COLOR_ATTACHMENT0,it,et);else Rt(Z.__webglFramebuffer,N,R,i.COLOR_ATTACHMENT0,it,0);v(R)?S(it):R.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&he(N)}function G(N){let R=N.textures;for(let Z=0,dt=R.length;Z<dt;Z++){let nt=R[Z];if(v(nt)&&nt.mipmapsAutoUpdate===!0){let bt=b(N),at=n.get(nt).__webglTexture;e.bindTexture(bt,at),S(bt),e.unbindTexture()}}}let Fe=[];function le(N){if(N.samples>0){if(mt(N)===!1){let R=N.textures,Z=N.width,dt=N.height,nt=i.COLOR_BUFFER_BIT,bt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(N),it=R.length>1;if(it)for(let Et=0;Et<R.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let Et=0;Et<R.length;Et++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[Et]);let It=n.get(R[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,Z,dt,0,0,Z,dt,nt,i.NEAREST),c===!0&&(Fe.length=0,Fe.push(i.COLOR_ATTACHMENT0+Et),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Fe.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let Et=0;Et<R.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,at.__webglColorRenderbuffer[Et]);let It=n.get(R[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let R=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Ae(N){return Math.min(s.maxSamples,N.samples)}function mt(N){let R=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Qt(N){let R=a.render.frame;u.get(N)!==R&&(u.set(N,R),N.update())}function Yt(N,R){let Z=N.colorSpace,dt=N.format,nt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==Tr&&Z!==Oi&&(xe.getTransfer(Z)===Ie?(dt!==On||nt!==An)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",Z)),R}function Jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(o.width=N.naturalWidth||N.width,o.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(o.width=N.displayWidth,o.height=N.displayHeight):(o.width=N.width,o.height=N.height),o}this.allocateTextureUnit=ft,this.resetTextureUnits=Y,this.getTextureUnits=j,this.setTextureUnits=rt,this.setTexture2D=St,this.setTexture2DArray=Lt,this.setTexture3D=Vt,this.setTextureCube=vt,this.rebindTextures=ue,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=mt,this.dispose=D}function Lx(i,t){function e(n,s=Oi){let r,a=xe.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return i.BYTE;if(n===Fc)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===No)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===zc)return i.ALPHA;if(n===kc)return i.RGB;if(n===On)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Oo)return i.RED;if(n===Bo)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===ko)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Vo||n===Go||n===Wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===sa||n===$o)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xo||n===qo)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zo)return r.COMPRESSED_R11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sa)return r.COMPRESSED_RG11_EAC;if(n===$o)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ko||n===Qo||n===jo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===al)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ol)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===dl||n===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===ra||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nx=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Nr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new an({vertexShader:Dx,fragmentShader:Nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,u=null,g=null,p=null,x=null,y=null,A=typeof XRWebGLBinding<"u",m=new ah,h={},M=e.getContextAttributes(),v=null,S=null,b=[],_=[],f=new wt,d=null,w=null,T=new _n;T.viewport=new Ue;let P=new _n;P.viewport=new Ue;let F=[T,P],E=new Io,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let St=b[K];return St===void 0&&(St=new Js,b[K]=St),St.getTargetRaySpace()},this.getControllerGrip=function(K){let St=b[K];return St===void 0&&(St=new Js,b[K]=St),St.getGripSpace()},this.getHand=function(K){let St=b[K];return St===void 0&&(St=new Js,b[K]=St),St.getHandSpace()};function O(K){let St=_.indexOf(K.inputSource);if(St===-1)return;let Lt=b[St];Lt!==void 0&&(Lt.update(K.inputSource,K.frame,o||a),Lt.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",z);for(let K=0;K<b.length;K++){let St=_[K];St!==null&&(_[K]=null,b[K].disconnect(St))}C=null,D=null,m.reset();for(let K in h)delete h[K];if(t.setRenderTarget(v),x=null,p=null,g=null,s=null,S=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(d),t.setSize(f.width,f.height,!1),w!==null){let K=w.camera;K.fov=w.fov,K.zoom=w.zoom,K.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(K){o=K},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return g===null&&A&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",z),M.xrCompatible!==!0&&await e.makeXRCompatible(),d=t.getPixelRatio(),t.getSize(f),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Vt=null,vt=null;M.depth&&(vt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=M.stencil?yi:mi,Vt=M.stencil?Ts:Nn);let Gt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};g=this.getBinding(),p=g.createProjectionLayer(Gt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),S=new yn(p.textureWidth,p.textureHeight,{format:On,type:An,depthTexture:new ni(p.textureWidth,p.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Lt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),S=new yn(x.framebufferWidth,x.framebufferHeight,{format:On,type:An,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(K){for(let St=0;St<K.removed.length;St++){let Lt=K.removed[St],Vt=_.indexOf(Lt);Vt>=0&&(_[Vt]=null,b[Vt].disconnect(Lt))}for(let St=0;St<K.added.length;St++){let Lt=K.added[St],Vt=_.indexOf(Lt);if(Vt===-1){for(let Gt=0;Gt<b.length;Gt++)if(Gt>=_.length){_.push(Lt),Vt=Gt;break}else if(_[Gt]===null){_[Gt]=Lt,Vt=Gt;break}if(Vt===-1)break}let vt=b[Vt];vt&&vt.connect(Lt)}}function B(K,St){St===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(St.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let St=K.near,Lt=K.far;m.texture!==null&&(m.depthNear>0&&(St=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),E.near=P.near=T.near=St,E.far=P.far=T.far=Lt,(C!==E.near||D!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),C=E.near,D=E.far),E.layers.mask=K.layers.mask|6,T.layers.mask=E.layers.mask&-5,P.layers.mask=E.layers.mask&-3;let Vt=K.parent,vt=E.cameras;B(E,Vt);for(let Gt=0;Gt<vt.length;Gt++)B(vt[Gt],Vt);E.projectionMatrix.copy(T.projectionMatrix),E.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&K.isPerspectiveCamera&&(w={camera:K,fov:K.fov,zoom:K.zoom}),Y(K,E,Vt)};function Y(K,St,Lt){Lt===null?K.matrix.copy(St.matrixWorld):(K.matrix.copy(Lt.matrixWorld),K.matrix.invert(),K.matrix.multiply(St.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(St.projectionMatrix),K.projectionMatrixInverse.copy(St.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=eo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(p===null&&x===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(K){return h[K]};let j=null;function rt(K,St){if(u=St.getViewerPose(o||a),y=St,u!==null){let Lt=u.views;x!==null&&(t.setRenderTargetFramebuffer(S,x.framebuffer),t.setRenderTarget(S));let Vt=!1;Lt.length!==E.cameras.length&&(E.cameras.length=0,Vt=!0);for(let Wt=0;Wt<Lt.length;Wt++){let ie=Lt[Wt],ae=null;if(x!==null)ae=x.getViewport(ie);else{let At=g.getViewSubImage(p,ie);ae=At.viewport,Wt===0&&(t.setRenderTargetTextures(S,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(S))}let ot=F[Wt];ot===void 0&&(ot=new _n,ot.layers.enable(Wt),ot.viewport=new Ue,F[Wt]=ot),ot.matrix.fromArray(ie.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(ie.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ae.x,ae.y,ae.width,ae.height),Wt===0&&(E.matrix.copy(ot.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Vt===!0&&E.cameras.push(ot)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){g=n.getBinding();let Wt=g.getDepthInformation(Lt[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,s.renderState)}if(vt&&vt.includes("camera-access")&&A){t.state.unbindTexture(),g=n.getBinding();for(let Wt=0;Wt<Lt.length;Wt++){let ie=Lt[Wt].camera;if(ie){let ae=h[ie];ae||(ae=new Nr,h[ie]=ae);let ot=g.getCameraImage(ie);ae.sourceTexture=ot}}}}for(let Lt=0;Lt<b.length;Lt++){let Vt=_[Lt],vt=b[Lt];Vt!==null&&vt!==void 0&&vt.update(Vt,St,o||a)}j&&j(K,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),y=null}let ft=new sd;ft.setAnimationLoop(rt),this.setAnimationLoop=function(K){j=K},this.dispose=function(){}}},Ux=new ce,pd=new ne;pd.set(-1,0,0,0,1,0,0,0,1);function Fx(i,t){function e(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Yc(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,M,v,S){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(m,h):h.isMeshLambertMaterial?(r(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(m,h),g(m,h)):h.isMeshPhongMaterial?(r(m,h),u(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(m,h),p(m,h),h.isMeshPhysicalMaterial&&x(m,h,S)):h.isMeshMatcapMaterial?(r(m,h),y(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),A(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&l(m,h)):h.isPointsMaterial?c(m,h,M,v):h.isSpriteMaterial?o(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,e(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===tn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,e(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===tn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,e(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,e(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let M=t.get(h),v=M.envMap,S=M.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(S)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pd),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform))}function l(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,M,v){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*M,m.scale.value=v*.5,h.map&&(m.map.value=h.map,e(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,e(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,e(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function g(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function x(m,h,M){m.ior.value=h.ior,h.diffuseRoughness>0&&(m.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=h.diffuseRoughnessMap,e(h.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===tn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,h){h.matcap&&(m.matcap.value=h.matcap)}function A(m,h){let M=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ox(i,t,e,n){let s={},r={};function a(M,v){let S=v.program;n.uniformBlockBinding(M,S,s[M.id])}function l(M,v){let S=s[M.id];S===void 0&&(y(M),S=c(M),s[M.id]=S,M.addEventListener("dispose",m));let b=v.program;n.updateUBOMapping(M,b);let _=t.render.frame;r[M.id]!==_&&(o(M),r[M.id]=_)}function c(M){let v=i.createBuffer(),S=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function o(M){let v=s[M.id],S=M.uniforms,b=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let _=0,f=S.length;_<f;_++){let d=S[_];if(Array.isArray(d))for(let w=0,T=d.length;w<T;w++)u(d[w],_,w,b);else u(d,_,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,v,S,b){if(p(M,v,S,b)===!0){let _=M.__offset,f=M.value;if(Array.isArray(f)){let d=0;for(let w=0;w<f.length;w++){let T=f[w],P=A(T,!0);g(T,M.__data,d),d+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else g(f,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,M.__data)}}function g(M,v,S){typeof M=="number"||typeof M=="boolean"?v[S]=M:M.isMatrix3?(v[S]=M.elements[0],v[S+1]=M.elements[1],v[S+2]=M.elements[2],v[S+3]=0,v[S+4]=M.elements[3],v[S+5]=M.elements[4],v[S+6]=M.elements[5],v[S+7]=0,v[S+8]=M.elements[6],v[S+9]=M.elements[7],v[S+10]=M.elements[8],v[S+11]=0):ArrayBuffer.isView(M)?v.set(M.subarray(0,v.length-S),S):M.toArray(v,S)}function p(M,v,S,b){let _=M.value,f=v+"_"+S;if(Array.isArray(_)){b[f]===void 0&&(b[f]=[]);let d=b[f],w=!1;for(let T=0;T<_.length;T++)x(_[T],d,T)===!0&&(w=!0);return w}return x(_,b,f)}function x(M,v,S){if(v[S]===void 0)return typeof M=="number"||typeof M=="boolean"?v[S]=M:ArrayBuffer.isView(M)?v[S]=M.slice():v[S]=M.clone(),!0;{let b=v[S];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return v[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function y(M){let v=M.uniforms,S=0,b=16;for(let f=0,d=v.length;f<d;f++){let w=Array.isArray(v[f])?v[f]:[v[f]];for(let T=0,P=w.length;T<P;T++){let F=w[T],E=Array.isArray(F.value)?F.value:[F.value],C=Array.isArray(v[f])||Array.isArray(F.value),D=S;for(let k=0,z=E.length;k<z;k++){let B=E[k],Y=A(B,C),j=S%b,rt=j%Y.boundary,ft=j+rt;S+=rt,ft!==0&&b-ft<Y.storage&&(S+=b-ft),k===0&&(D=S),S+=Y.storage}let O=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new O((S-D)/Float32Array.BYTES_PER_ELEMENT),F.__offset=D}}let _=S%b;return _>0&&(S+=b-_),M.__size=S,M.__cache={},this}function A(M,v){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",M),v===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let v=M.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function h(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:l,dispose:h}}var Bx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function zx(){return Si===null&&(Si=new _s(Bx,16,16,ns,Fn),Si.name="DFG_LUT",Si.minFilter=We,Si.magFilter=We,Si.wrapS=fi,Si.wrapT=fi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var bl=class{constructor(t={}){let{canvas:e=Tu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:x=An}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let A=x,m=new Set([ko,zo,Bo]),h=new Set([An,Nn,nr,Ts,Uo,Fo]),M=new Uint32Array(4),v=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,_=null,f=[],d=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,F=null,E=null,C=null,D=null;this._outputColorSpace=Xe;let O=0,k=0,z=null,B=-1,Y=null,j=new Ue,rt=new Ue,ft=null,K=new jt(0),St=0,Lt=e.width,Vt=e.height,vt=1,Gt=null,ge=null,Wt=new Ue(0,0,Lt,Vt),ie=new Ue(0,0,Lt,Vt),ae=!1,ot=new Ki,At=new ao,pt=!1,Nt=!1,Rt=new ce,te=new X,Ht=new Ue,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function ve(){return z===null?vt:1}let G=n;function Fe(I,W){return e.getContext(I,W)}let le,Ae,mt,Qt,Yt,Jt,N,R,Z,dt,nt,bt,at,it,et,Et,It,V,tt,ht,xt,yt,Mt;try{let I={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:u,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),G===null){let W="webgl2";if(G=Fe(W,I),G===null)throw Fe(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(I){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),$t("WebGLRenderer: "+I.message),I}function Xt(){le=new $g(G),le.init(),xt=new Lx(G,le),Ae=new zg(G,le,t,xt),mt=new Ix(G,le),Ae.reversedDepthBuffer&&p&&mt.buffers.depth.setReversed(!0),E=G.createFramebuffer(),C=G.createFramebuffer(),D=G.createFramebuffer(),Qt=new jg(G),Yt=new gx,Jt=new Px(G,le,mt,Yt,Ae,xt,Qt),N=new Jg(T),R=new Qf(G),yt=new Og(G,R),Z=new Kg(G,R,Qt,yt),dt=new e0(G,Z,R,yt,Qt),V=new t0(G,Ae,Jt),et=new kg(Yt),nt=new mx(T,N,le,Ae,yt,et),bt=new Fx(T,Yt),at=new _x,it=new Ex(le),It=new Fg(T,N,mt,dt,y,c),Et=new Cx(T,dt,Ae),Mt=new Ox(G,Qt,Ae,mt),tt=new Bg(G,le,Qt),ht=new Qg(G,le,Qt),Qt.programs=nt.programs,T.capabilities=Ae,T.extensions=le,T.properties=Yt,T.renderLists=at,T.shadowMap=Et,T.state=mt,T.info=Qt}A!==An&&(w=new i0(A,e.width,e.height,l,s,r));let ut=new oh(T,G);this.xr=ut,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let I=le.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=le.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(I){I===void 0||I===vt||(vt=I,this.setSize(Lt,Vt,!1))},this.getSize=function(I){return I.set(Lt,Vt)},this.setSize=function(I,W,Q=!0){if(ut.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=I,Vt=W,e.width=Math.floor(I*vt),e.height=Math.floor(W*vt),Q===!0&&(e.style.width=I+"px",e.style.height=W+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(Lt*vt,Vt*vt).floor()},this.setDrawingBufferSize=function(I,W,Q){Lt=I,Vt=W,vt=Q,e.width=Math.floor(I*Q),e.height=Math.floor(W*Q),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,I,W)},this.setEffects=function(I){if(A===An){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let W=0;W<I.length;W++)if(I[W].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(j)},this.getViewport=function(I){return I.copy(Wt)},this.setViewport=function(I,W,Q,J){I.isVector4?Wt.set(I.x,I.y,I.z,I.w):Wt.set(I,W,Q,J),mt.viewport(j.copy(Wt).multiplyScalar(ve()).round())},this.getScissor=function(I){return I.copy(ie)},this.setScissor=function(I,W,Q,J){I.isVector4?ie.set(I.x,I.y,I.z,I.w):ie.set(I,W,Q,J),mt.scissor(rt.copy(ie).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(I){mt.setScissorTest(ae=I)},this.setOpaqueSort=function(I){Gt=I},this.setTransparentSort=function(I){ge=I},this.getClearColor=function(I){return I.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(I=!0,W=!0,Q=!0){let J=0;if(I){let $=!1;if(z!==null){let U=z.texture.format;$=m.has(U)}if($){let U=z.texture.type,st=h.has(U),ct=It.getClearColor(),gt=It.getClearAlpha(),Dt=ct.r,kt=ct.g,re=ct.b;st?(M[0]=Dt,M[1]=kt,M[2]=re,M[3]=gt,G.clearBufferuiv(G.COLOR,0,M)):(v[0]=Dt,v[1]=kt,v[2]=re,v[3]=gt,G.clearBufferiv(G.COLOR,0,v))}else J|=G.COLOR_BUFFER_BIT}W&&(J|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),F=I},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),w!==null&&w.dispose(),It.dispose(),at.dispose(),it.dispose(),Jt.dispose(),Yt.dispose(),N.dispose(),dt.dispose(),Z.dispose(),yt.dispose(),Mt.dispose(),nt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",rs),ut.removeEventListener("sessionend",as),Vn.stop()};function ee(I){I.preventDefault(),Wc("WebGLRenderer: Context Lost."),P=!0}function zt(){Wc("WebGLRenderer: Context Restored."),P=!1;let I=Qt.autoReset,W=Et.enabled,Q=Et.autoUpdate,J=Et.needsUpdate,$=Et.type;Xt(),Qt.autoReset=I,Et.enabled=W,Et.autoUpdate=Q,Et.needsUpdate=J,Et.type=$}function Ct(I){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function se(I){let W=I.target;W.removeEventListener("dispose",se),He(W)}function He(I){xn(I),Yt.remove(I)}function xn(I){let W=Yt.get(I).programs;W!==void 0&&(W.forEach(function(Q){nt.releaseProgram(Q)}),(I.isShaderMaterial||I.isNodeMaterial)&&nt.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,Q,J,$,U){W===null&&(W=he);let st=$.isMesh&&$.matrixWorld.determinantAffine()<0,ct=qt(I,W,Q,J,$);mt.setMaterial(J,st);let gt=Q.index,Dt=1;if(J.wireframe===!0){if(gt=Z.getWireframeAttribute(Q),gt===void 0)return;Dt=2}let kt=Q.drawRange,re=Q.attributes.position,_t=kt.start*Dt,Ot=(kt.start+kt.count)*Dt;U!==null&&(_t=Math.max(_t,U.start*Dt),Ot=Math.min(Ot,(U.start+U.count)*Dt)),gt!==null?(_t=Math.max(_t,0),Ot=Math.min(Ot,gt.count)):re!=null&&(_t=Math.max(_t,0),Ot=Math.min(Ot,re.count));let fe=Ot-_t;if(fe<0||fe===1/0)return;yt.setup($,J,ct,Q,gt);let ye,me=tt;if(gt!==null&&(ye=R.get(gt),me=ht,me.setIndex(ye)),$.isMesh)J.wireframe===!0?(mt.setLineWidth(J.wireframeLinewidth*ve()),me.setMode(G.LINES)):me.setMode(G.TRIANGLES);else if($.isLine){let $e=J.linewidth;$e===void 0&&($e=1),mt.setLineWidth($e*ve()),$.isLineSegments?me.setMode(G.LINES):$.isLineLoop?me.setMode(G.LINE_LOOP):me.setMode(G.LINE_STRIP)}else $.isPoints?me.setMode(G.POINTS):$.isSprite&&me.setMode(G.TRIANGLES);if($.isBatchedMesh)if(le.get("WEBGL_multi_draw"))me.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let $e=$._multiDrawStarts,Bt=$._multiDrawCounts,Ke=$._multiDrawCount,Se=gt?R.get(gt).bytesPerElement:1,ls=Yt.get(J).currentProgram.getUniforms();for(let cn=0;cn<Ke;cn++)ls.setValue(G,"_gl_DrawID",cn),me.render($e[cn]/Se,Bt[cn])}else if($.isInstancedMesh)me.renderInstances(_t,fe,$.count);else if(Q.isInstancedBufferGeometry){let $e=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Bt=Math.min(Q.instanceCount,$e);me.renderInstances(_t,fe,Bt)}else me.render(_t,fe)};function Cs(I,W,Q,J){F!==null&&I.isNodeMaterial&&F.setObject(J,I),pt===!0&&et.setState(I,Q,!1),I.transparent===!0&&I.side===Ve&&I.forceSinglePass===!1?(I.side=tn,I.needsUpdate=!0,L(I,W,J),I.side=vi,I.needsUpdate=!0,L(I,W,J),I.side=Ve):L(I,W,J)}this.compile=function(I,W,Q=null){Q===null&&(Q=I),F!==null&&F.renderStart(I,W,Q),_=it.get(Q),_.init(W),d.push(_),Q.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),I!==Q&&I.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(_.pushLight($),$.castShadow&&_.pushShadow($))}),_.setupLights(),F!==null&&F.updateLights(_.state.lightsArray),Nt=this.localClippingEnabled,pt=et.init(this.clippingPlanes,Nt),pt===!0&&et.setGlobalState(this.clippingPlanes,W),F!==null&&Et.render(_.state.shadowsArray,Q,W);let J=new Set;return I.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let U=$.material;if(U)if(Array.isArray(U))for(let st=0;st<U.length;st++){let ct=U[st];Cs(ct,Q,W,$),J.add(ct)}else Cs(U,Q,W,$),J.add(U)}),_=d.pop(),F!==null&&F.renderEnd(),J},this.compileAsync=function(I,W,Q=null){let J=this.compile(I,W,Q);return new Promise($=>{function U(){if(J.forEach(function(st){let gt=Yt.get(st).currentProgram;(gt===void 0||gt.isReady())&&J.delete(st)}),J.size===0){$(I);return}setTimeout(U,10)}le.get("KHR_parallel_shader_compile")!==null?U():setTimeout(U,10)})};let Hn=null;function fr(I){Hn&&Hn(I)}function rs(){Vn.stop()}function as(){Vn.start()}let Vn=new sd;Vn.setAnimationLoop(fr),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(I){Hn=I,ut.setAnimationLoop(I),I===null?Vn.stop():Vn.start()},ut.addEventListener("sessionstart",rs),ut.addEventListener("sessionend",as),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(I,W);let Q=ut.enabled===!0&&ut.isPresenting===!0,J=w!==null&&(z===null||Q)&&w.begin(T,z);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(W),W=ut.getCamera()),I.isScene===!0&&I.onBeforeRender(T,I,W,z),_=it.get(I,d.length),_.init(W),_.state.textureUnits=Jt.getTextureUnits(),d.push(_),Rt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?At.setFromArrayCamera(W):ot.setFromProjectionMatrix(Rt,Wn,W.reversedDepth),Nt=this.localClippingEnabled,pt=et.init(this.clippingPlanes,Nt),b=at.get(I,f.length),b.init(),f.push(b),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let st=T.xr.getDepthSensingMesh();st!==null&&os(st,W,-1/0,T.sortObjects)}os(I,W,0,T.sortObjects),b.finish(),F!==null&&F.updateLights(_.state.lightsArray),T.sortObjects===!0&&b.sort(Gt,ge),ue=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ue&&It.addToRenderList(b,I),this.info.autoReset===!0&&this.info.reset(),pt===!0&&et.beginShadows();let $=_.state.shadowsArray;if(Et.render($,I,W),pt===!0&&et.endShadows(),(J&&w.hasRenderPass())===!1){let st=b.opaque,ct=b.transmissive;if(_.setupLights(),W.isArrayCamera){let gt=W.cameras;if(ct.length>0)for(let Dt=0,kt=gt.length;Dt<kt;Dt++){let re=gt[Dt];Jn(st,ct,I,re)}ue&&It.render(I);for(let Dt=0,kt=gt.length;Dt<kt;Dt++){let re=gt[Dt];fa(b,I,re,re.viewport)}}else ct.length>0&&Jn(st,ct,I,W),ue&&It.render(I),fa(b,I,W)}z!==null&&k===0&&(Jt.updateMultisampleRenderTarget(z),Jt.updateRenderTargetMipmap(z)),J&&w.end(T),I.isScene===!0&&I.onAfterRender(T,I,W),yt.resetDefaultState(),B=-1,Y=null,d.pop(),d.length>0?(_=d[d.length-1],Jt.setTextureUnits(_.state.textureUnits),pt===!0&&et.setGlobalState(T.clippingPlanes,_.state.camera)):_=null,f.pop(),f.length>0?b=f[f.length-1]:b=null,F!==null&&F.renderEnd()};function os(I,W,Q,J){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)_.pushLight(I),I.castShadow&&_.pushShadow(I);else if(I.isSprite){let st=W.isArrayCamera?At:ot;if(!I.frustumCulled||I.intersectsFrustum(st)){J&&Ht.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Rt);let ct=dt.update(I),gt=I.material;gt.visible&&b.push(I,ct,gt,Q,Ht.z,null,W)}}else if(I.isMesh||I.isLine||I.isPoints){let st=W.isArrayCamera?At:ot;if(!I.frustumCulled||I.intersectsFrustum(st)){let ct=dt.update(I),gt=I.material;if(J&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ht.copy(I.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Ht.copy(ct.boundingSphere.center)),Ht.applyMatrix4(I.matrixWorld).applyMatrix4(Rt)),Array.isArray(gt)){let Dt=ct.groups;for(let kt=0,re=Dt.length;kt<re;kt++){let _t=Dt[kt],Ot=gt[_t.materialIndex];Ot&&Ot.visible&&b.push(I,ct,Ot,Q,Ht.z,_t,W)}}else gt.visible&&b.push(I,ct,gt,Q,Ht.z,null,W)}}}let U=I.children;for(let st=0,ct=U.length;st<ct;st++)os(U[st],W,Q,J)}function fa(I,W,Q,J){let{opaque:$,transmissive:U,transparent:st}=I;_.setupLightsView(Q),pt===!0&&et.setGlobalState(T.clippingPlanes,Q),J&&mt.viewport(j.copy(J)),$.length>0&&ci($,W,Q),U.length>0&&ci(U,W,Q),st.length>0&&ci(st,W,Q),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Jn(I,W,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[J.id]===void 0){let _t=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[J.id]=new yn(1,1,{generateMipmaps:!0,type:_t?Fn:An,minFilter:Fi,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let U=_.state.transmissionRenderTarget[J.id],st=J.viewport||j;U.setSize(st.z*T.transmissionResolutionScale,st.w*T.transmissionResolutionScale);let ct=T.getRenderTarget(),gt=T.getActiveCubeFace(),Dt=T.getActiveMipmapLevel();T.setRenderTarget(U),T.getClearColor(K),St=T.getClearAlpha(),St<1&&T.setClearColor(16777215,.5),T.clear(),ue&&It.render(Q);let kt=T.toneMapping;T.toneMapping=Yn;let re=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),_.setupLightsView(J),pt===!0&&et.setGlobalState(T.clippingPlanes,J),ci(I,Q,J),Jt.updateMultisampleRenderTarget(U),Jt.updateRenderTargetMipmap(U),le.has("WEBGL_multisampled_render_to_texture")===!1){let _t=!1;for(let Ot=0,fe=W.length;Ot<fe;Ot++){let ye=W[Ot],{object:me,geometry:$e,material:Bt,group:Ke}=ye;if(Bt.side===Ve&&me.layers.test(J.layers)){let Se=Bt.side;Bt.side=tn,Bt.needsUpdate=!0,pa(me,Q,J,$e,Bt,Ke),Bt.side=Se,Bt.needsUpdate=!0,_t=!0}}_t===!0&&(Jt.updateMultisampleRenderTarget(U),Jt.updateRenderTargetMipmap(U))}T.setRenderTarget(ct,gt,Dt),T.setClearColor(K,St),re!==void 0&&(J.viewport=re),T.toneMapping=kt}function ci(I,W,Q){let J=W.isScene===!0?W.overrideMaterial:null;for(let $=0,U=I.length;$<U;$++){let st=I[$],{object:ct,geometry:gt,group:Dt}=st,kt=st.material;kt.allowOverride===!0&&J!==null&&(kt=J),ct.layers.test(Q.layers)&&pa(ct,W,Q,gt,kt,Dt)}}function pa(I,W,Q,J,$,U){F!==null&&$.isNodeMaterial&&F.setObject(I,$),I.onBeforeRender(T,W,Q,J,$,U),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),$.onBeforeRender(T,W,Q,J,I,U),$.transparent===!0&&$.side===Ve&&$.forceSinglePass===!1?($.side=tn,$.needsUpdate=!0,T.renderBufferDirect(Q,W,J,$,I,U),$.side=vi,$.needsUpdate=!0,T.renderBufferDirect(Q,W,J,$,I,U),$.side=Ve):T.renderBufferDirect(Q,W,J,$,I,U),I.onAfterRender(T,W,Q,J,$,U)}function pr(I){let W=0;for(let Q of I)Q.texture!==null&&W++;return W}function L(I,W,Q){W.isScene!==!0&&(W=he);let J=Yt.get(I),$=_.state.lights,U=_.state.shadowsArray,st=$.state.version,ct=nt.getParameters(I,$.state,U,W,Q,_.state.lightProbeGridArray),gt=nt.getProgramCacheKey(ct),Dt=J.programs;J.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?W.environment:null,J.fog=W.fog;let kt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;J.envMap=N.get(I.envMap||J.environment,kt),J.envMapRotation=J.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,Dt===void 0&&(I.addEventListener("dispose",se),Dt=new Map,J.programs=Dt,J.programVariants=new Map);let re=Dt.get(gt);if(re!==void 0){if(J.currentProgram===re&&J.lightsStateVersion===st)return Tt(I,ct),re}else ct.uniforms=nt.getUniforms(I),F!==null&&I.isNodeMaterial&&F.build(I,Q,ct),I.onBeforeCompile(ct,T),re=nt.acquireProgram(ct,gt),Dt.set(gt,re),J.uniforms=ct.uniforms;let _t=J.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(_t.clippingPlanes=et.uniform),Tt(I,ct),J.needsLights=Cn(I),J.lightsStateVersion=st,J.needsLights&&(_t.ambientLightColor.value=$.state.ambient,_t.sunLights.value=$.state.sun,_t.sunLightShadows.value=$.state.sunShadow,_t.directionalLights.value=$.state.directional,_t.directionalLightShadows.value=$.state.directionalShadow,_t.spotLights.value=$.state.spot,_t.spotLightShadows.value=$.state.spotShadow,_t.rectAreaLights.value=$.state.rectArea,_t.ltc_1.value=$.state.rectAreaLTC1,_t.ltc_2.value=$.state.rectAreaLTC2,_t.pointLights.value=$.state.point,_t.pointLightShadows.value=$.state.pointShadow,_t.hemisphereLights.value=$.state.hemi,_t.sunShadowMatrix.value=$.state.sunShadowMatrix,_t.sunShadowCascade.value=$.state.sunShadowCascade,_t.directionalShadowMatrix.value=$.state.directionalShadowMatrix,_t.spotLightMatrix.value=$.state.spotLightMatrix,_t.spotLightMap.value=$.state.spotLightMap,_t.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=pr(_.state.lightProbeGridArray),J.currentProgram=re,J.uniformsList=null,re}function H(I,W,Q,J,$){let U=Yt.get(I),st=U.currentProgram.id+","+J+","+$,ct=U.programVariants.get(st);return ct===void 0?(ct=L(I,W,Q),U.programVariants.set(st,ct)):(U.currentProgram=ct,U.uniformsList=null,U.outputColorSpace=J,U.toneMapping=$),ct}function lt(I){if(I.uniformsList===null){let W=I.currentProgram.getUniforms();I.uniformsList=sr.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function Tt(I,W){let Q=Yt.get(I);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function qt(I,W,Q,J,$){W.isScene!==!0&&(W=he),Jt.resetTextureUnits();let U=W.fog,st=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?W.environment:null,ct=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:xe.workingColorSpace,gt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Dt=N.get(J.envMap||st,gt),kt=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,re=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),_t=!!Q.morphAttributes.position,Ot=!!Q.morphAttributes.normal,fe=!!Q.morphAttributes.color,ye=Yn;J.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ye=T.toneMapping);let me=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,$e=me!==void 0?me.length:0,Bt=Yt.get(J),Ke=_.state.lights;if(pt===!0&&(Nt===!0||I!==Y)){let Oe=I===Y&&J.id===B;et.setState(J,I,Oe)}let Se=!1,ls=!1;J.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Ke.state.version||$.isBatchedMesh&&Bt.batching===!1||!$.isBatchedMesh&&Bt.batching===!0||$.isBatchedMesh&&Bt.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Bt.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Bt.instancing===!1||!$.isInstancedMesh&&Bt.instancing===!0||$.isSkinnedMesh&&Bt.skinning===!1||!$.isSkinnedMesh&&Bt.skinning===!0||$.isInstancedMesh&&Bt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Bt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Bt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Bt.instancingMorph===!1&&$.morphTexture!==null||Bt.envMap!==Dt||J.fog===!0&&Bt.fog!==U||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==et.numPlanes||Bt.numIntersection!==et.numIntersection)||Bt.vertexAlphas!==kt||Bt.vertexTangents!==re||Bt.morphTargets!==_t||Bt.morphNormals!==Ot||Bt.morphColors!==fe||Bt.morphTargetsCount!==$e||Bt.numLightProbeGrids!==pr(_.state.lightProbeGridArray)?Se=!0:(Bt.outputColorSpace!==ct||Bt.toneMapping!==ye)&&(ls=!0):(Se=!0,Bt.__version=J.version);let cn=Bt.currentProgram;(Se===!0||ls===!0)&&(cn=ls===!0?H(J,W,$,ct,ye):L(J,W,$),F&&J.isNodeMaterial&&F.onUpdateProgram(J,cn,Bt));let ma=!1,Gi=!1,cs=!1,be=cn.getUniforms(),rn=Bt.uniforms;if(mt.useProgram(cn.program)&&(ma=!0,Gi=!0,cs=!0),J.id!==B&&(B=J.id,Gi=!0),ma||Y!==I){mt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),be.setValue(G,"projectionMatrix",I.projectionMatrix),be.setValue(G,"viewMatrix",I.matrixWorldInverse);let je=be.map.cameraPosition;je!==void 0&&je.setValue(G,te.setFromMatrixPosition(I.matrixWorld)),Ae.logarithmicDepthBuffer&&be.setValue(G,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&be.setValue(G,"isOrthographic",I.isOrthographicCamera===!0),Y!==I&&(Y=I,Gi=!0,cs=!0)}if(Bt.needsLights&&(Ke.state.sunShadowMap.length>0&&be.setValue(G,"sunShadowMap",Ke.state.sunShadowMap,Jt),Ke.state.directionalShadowMap.length>0&&be.setValue(G,"directionalShadowMap",Ke.state.directionalShadowMap,Jt),Ke.state.spotShadowMap.length>0&&be.setValue(G,"spotShadowMap",Ke.state.spotShadowMap,Jt),Ke.state.pointShadowMap.length>0&&be.setValue(G,"pointShadowMap",Ke.state.pointShadowMap,Jt)),$.isSkinnedMesh){be.setOptional(G,$,"bindMatrix"),be.setOptional(G,$,"bindMatrixInverse");let Oe=$.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),be.setValue(G,"boneTexture",Oe.boneTexture,Jt))}$.isBatchedMesh&&(be.setOptional(G,$,"batchingTexture"),be.setValue(G,"batchingTexture",$._matricesTexture,Jt),be.setOptional(G,$,"batchingIdTexture"),be.setValue(G,"batchingIdTexture",$._indirectTexture,Jt),be.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&be.setValue(G,"batchingColorTexture",$._colorsTexture,Jt));let $n=Q.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&V.update($,Q,cn),(Gi||Bt.receiveShadow!==$.receiveShadow)&&(Bt.receiveShadow=$.receiveShadow,be.setValue(G,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&W.environment!==null&&(rn.envMapIntensity.value=W.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=zx()),Gi){if(be.setValue(G,"toneMappingExposure",T.toneMappingExposure),Bt.needsLights&&Re(rn,cs),U&&J.fog===!0&&bt.refreshFogUniforms(rn,U),bt.refreshMaterialUniforms(rn,J,vt,Vt,_.state.transmissionRenderTarget[I.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Oe=S,je=0;for(let hi of _.state.lightProbeGridArray)hi.texture!==null&&(Oe.textures[je]=hi.texture,Oe.min[je]=hi.boundingBox.min,Oe.max[je]=hi.boundingBox.max,Oe.resolution[je]=hi.resolution,Oe.intensity[je]=hi.intensity,je++);for(let hi in Oe)Oe[hi].length=je;rn.probesSH.value=Oe.textures,rn.probesMin.value=Oe.min,rn.probesMax.value=Oe.max,rn.probesResolution.value=Oe.resolution,rn.probesIntensity.value=Oe.intensity}sr.upload(G,lt(Bt),rn,Jt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(sr.upload(G,lt(Bt),rn,Jt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&be.setValue(G,"center",$.center),be.setValue(G,"modelViewMatrix",$.modelViewMatrix),be.setValue(G,"normalMatrix",$.normalMatrix),be.setValue(G,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let Oe=J.uniformsGroups;for(let je=0,hi=Oe.length;je<hi;je++){let fh=Oe[je];Mt.update(fh,cn),Mt.bind(fh,cn)}}return cn}function Re(I,W){I.ambientLightColor.needsUpdate=W,I.sunLights.needsUpdate=W,I.sunLightShadows.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function Cn(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(I,W,Q){let J=Yt.get(I);J.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Yt.get(I.texture).__webglTexture=W,Yt.get(I.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,W){let Q=Yt.get(I);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(I,W=0,Q=0){z=I,O=W,k=Q;let J=null,$=!1,U=!1;if(I){let ct=Yt.get(I);if(ct.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(G.FRAMEBUFFER,ct.__webglFramebuffer),j.copy(I.viewport),rt.copy(I.scissor),ft=I.scissorTest,mt.viewport(j),mt.scissor(rt),mt.setScissorTest(ft),B=-1;return}else if(ct.__webglFramebuffer===void 0)Jt.setupRenderTarget(I);else if(ct.__hasExternalTextures)Jt.rebindTextures(I,Yt.get(I.texture).__webglTexture,Yt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let kt=I.depthTexture;if(ct.__boundDepthTexture!==kt){if(kt!==null&&Yt.has(kt)&&(I.width!==kt.image.width||I.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(I)}}let gt=I.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(U=!0);let Dt=Yt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Dt[W])?J=Dt[W][Q]:J=Dt[W],$=!0):I.samples>0&&Jt.useMultisampledRTT(I)===!1?J=Yt.get(I).__webglMultisampledFramebuffer:Array.isArray(Dt)?J=Dt[Q]:J=Dt,j.copy(I.viewport),rt.copy(I.scissor),ft=I.scissorTest}else j.copy(Wt).multiplyScalar(vt).round(),rt.copy(ie).multiplyScalar(vt).round(),ft=ae;if(Q!==0&&(J=E),mt.bindFramebuffer(G.FRAMEBUFFER,J)&&mt.drawBuffers(I,J),mt.viewport(j),mt.scissor(rt),mt.setScissorTest(ft),$){let ct=Yt.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,ct.__webglTexture,Q)}else if(U){let ct=W;for(let gt=0;gt<I.textures.length;gt++){let Dt=Yt.get(I.textures[gt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+gt,Dt.__webglTexture,Q,ct)}}else if(I!==null&&Q!==0){let ct=Yt.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ct.__webglTexture,Q)}B=-1};function En(I){let W=Yt.get(I);return(W.__readFormat!==I.format||W.__readType!==I.type)&&(W.__readFormat=I.format,W.__readType=I.type,W.__formatReadable=Ae.textureFormatReadable(I.format),W.__typeReadable=Ae.textureTypeReadable(I.type)),W}this.readRenderTargetPixels=function(I,W,Q,J,$,U,st,ct=0){if(!(I&&I.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Yt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&st!==void 0&&(gt=gt[st]),Array.isArray(gt)&&(gt=gt[0]),gt){let Dt=mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);mt.bindFramebuffer(G.READ_FRAMEBUFFER,gt);try{let kt=I.textures[ct],re=kt.format,_t=kt.type;I.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ct);let Ot=En(kt);if(Ot.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-J&&Q>=0&&Q<=I.height-$&&G.readPixels(W,Q,J,$,xt.convert(re),xt.convert(_t),U)}finally{mt.bindFramebuffer(G.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(I,W,Q,J,$,U,st,ct=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Yt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&st!==void 0&&(gt=gt[st]),Array.isArray(gt)&&(gt=gt[0]),gt)if(W>=0&&W<=I.width-J&&Q>=0&&Q<=I.height-$){let Dt=mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);mt.bindFramebuffer(G.READ_FRAMEBUFFER,gt);let kt=I.textures[ct],re=kt.format,_t=kt.type;I.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ct);let Ot=En(kt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,fe),G.bufferData(G.PIXEL_PACK_BUFFER,U.byteLength,G.STREAM_READ),G.readPixels(W,Q,J,$,xt.convert(re),xt.convert(_t),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(G.READ_FRAMEBUFFER,Dt);let ye=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Au(G,ye,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,fe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,U),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(fe),G.deleteSync(ye),U}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,W=null,Q=0){let J=Math.pow(2,-Q),$=Math.floor(I.image.width*J),U=Math.floor(I.image.height*J),st=W!==null?W.x:0,ct=W!==null?W.y:0;Jt.setTexture2D(I,0),mt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,Q,0,0,st,ct,$,U),mt.unbindTexture()},this.copyTextureToTexture=function(I,W,Q=null,J=null,$=0,U=0){let st,ct,gt,Dt,kt,re,_t,Ot,fe,ye=I.isCompressedTexture?I.mipmaps[U]:I.image;if(Q!==null)st=Q.max.x-Q.min.x,ct=Q.max.y-Q.min.y,gt=Q.isBox3?Q.max.z-Q.min.z:1,Dt=Q.min.x,kt=Q.min.y,re=Q.isBox3?Q.min.z:0;else{let be=Math.pow(2,-$);st=Math.floor(I.width*be),ct=Math.floor(I.height*be),I.isDataArrayTexture?gt=ye.depth:I.isData3DTexture?gt=Math.floor(ye.depth*be):gt=1,Dt=0,kt=0,re=0}J!==null?(_t=J.x,Ot=J.y,fe=J.z):(_t=0,Ot=0,fe=0);let me=xt.convert(W.format),$e=xt.convert(W.type),Bt;W.isData3DTexture?(Jt.setTexture3D(W,0),Bt=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Jt.setTexture2DArray(W,0),Bt=G.TEXTURE_2D_ARRAY):(Jt.setTexture2D(W,0),Bt=G.TEXTURE_2D),mt.activeTexture(G.TEXTURE0),mt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),mt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),mt.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);let Ke=mt.getParameter(G.UNPACK_ROW_LENGTH),Se=mt.getParameter(G.UNPACK_IMAGE_HEIGHT),ls=mt.getParameter(G.UNPACK_SKIP_PIXELS),cn=mt.getParameter(G.UNPACK_SKIP_ROWS),ma=mt.getParameter(G.UNPACK_SKIP_IMAGES);mt.pixelStorei(G.UNPACK_ROW_LENGTH,ye.width),mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ye.height),mt.pixelStorei(G.UNPACK_SKIP_PIXELS,Dt),mt.pixelStorei(G.UNPACK_SKIP_ROWS,kt),mt.pixelStorei(G.UNPACK_SKIP_IMAGES,re);let Gi=I.isDataArrayTexture||I.isData3DTexture,cs=W.isDataArrayTexture||W.isData3DTexture;if(I.isDepthTexture){let be=Yt.get(I),rn=Yt.get(W),$n=Yt.get(be.__renderTarget),Oe=Yt.get(rn.__renderTarget);mt.bindFramebuffer(G.READ_FRAMEBUFFER,$n.__webglFramebuffer),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let je=0;je<gt;je++)Gi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Yt.get(I).__webglTexture,$,re+je),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Yt.get(W).__webglTexture,U,fe+je)),G.blitFramebuffer(Dt,kt,Dt+st,kt+ct,_t,Ot,_t+st,Ot+ct,G.DEPTH_BUFFER_BIT,G.NEAREST);mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||I.isRenderTargetTexture||Yt.has(I)){let be=Yt.get(I),rn=Yt.get(W);mt.bindFramebuffer(G.READ_FRAMEBUFFER,C),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,D);for(let $n=0;$n<gt;$n++)Gi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,be.__webglTexture,$,re+$n):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,be.__webglTexture,$),cs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,rn.__webglTexture,U,fe+$n):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,rn.__webglTexture,U),$!==0?G.blitFramebuffer(Dt,kt,Dt+st,kt+ct,_t,Ot,_t+st,Ot+ct,G.COLOR_BUFFER_BIT,G.NEAREST):cs?G.copyTexSubImage3D(Bt,U,_t,Ot,fe+$n,Dt,kt,st,ct):G.copyTexSubImage2D(Bt,U,_t,Ot,Dt,kt,st,ct);mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else cs?I.isDataTexture||I.isData3DTexture?G.texSubImage3D(Bt,U,_t,Ot,fe,st,ct,gt,me,$e,ye.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(Bt,U,_t,Ot,fe,ye.width,ye.height,gt,me,ye.data):G.texSubImage3D(Bt,U,_t,Ot,fe,st,ct,gt,me,$e,ye):I.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,U,_t,Ot,st,ct,me,$e,ye.data):I.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,U,_t,Ot,ye.width,ye.height,me,ye.data):G.texSubImage2D(G.TEXTURE_2D,U,_t,Ot,st,ct,me,$e,ye);mt.pixelStorei(G.UNPACK_ROW_LENGTH,Ke),mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Se),mt.pixelStorei(G.UNPACK_SKIP_PIXELS,ls),mt.pixelStorei(G.UNPACK_SKIP_ROWS,cn),mt.pixelStorei(G.UNPACK_SKIP_IMAGES,ma),U===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&G.generateMipmap(Bt),mt.unbindTexture()},this.initRenderTarget=function(I){Yt.get(I).__webglFramebuffer===void 0&&Jt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Jt.setTextureCube(I,0):I.isData3DTexture?Jt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Jt.setTexture2DArray(I,0):Jt.setTexture2D(I,0),mt.unbindTexture()},this.resetState=function(){O=0,k=0,z=null,mt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var md=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;oe.common+=`
`+md;oe.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var q=(i=0,t=0,e=0)=>new X(i,t,e),Zt=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Bn=(i,t,e)=>i+(t-i)*e,kx={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},xd,Al,_d,is=i=>{let t=xd[i],e={...t};for(let[n,[s,r,a]]of Object.entries(t.a))e[n]=new kx[s](Al,_d+r,a);return e},Rl=async i=>{let t=await fetch("assets/"+i);if(!t.ok)throw Error(i);return createImageBitmap(await t.blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"})},ri=async(i,{srgb:t=!0,repeat:e,flip:n=!1}={})=>{let s=new on(await Rl(i));return s.flipY=n,t&&(s.colorSpace=Xe),e&&(s.wrapS=s.wrapT=Zi,s.repeat.setScalar(e)),s.anisotropy=4,s.needsUpdate=!0,s};async function lh(i,t,e,n){let s=Object.assign(document.createElement("canvas"),{width:t,height:t}),r=s.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(t*t*4*i.length);i.forEach(([c,o,u],g)=>{r.setTransform(1,0,0,-1,0,t),r.drawImage(c,0,o,c.width,u,0,0,t,t),a.set(r.getImageData(0,0,t,t).data,g*t*t*4)});let l=new gs(a,t,t,i.length);return l.wrapS=l.wrapT=Zi,l.minFilter=Fi,l.magFilter=We,l.generateMipmaps=!0,l.anisotropy=4,e&&(l.colorSpace=Xe),l.needsUpdate=!0,l}var wl=q(Math.sin(-.84)*Math.cos(.62),Math.sin(.62),-Math.cos(-.84)*Math.cos(.62)),gd=`uniform highp sampler2DShadow uShade; uniform mat4 uSunM; uniform vec3 uSun,uHaze,uCam;
float lit(vec3 p){ vec4 q=uSunM*vec4(p,1.); vec3 s=q.xyz*.5+.5; if(s.x<0.||s.x>1.||s.y<0.||s.y>1.) return 1.; return texture(uShade,vec3(s.xy,s.z-.0003)); }
vec3 air(vec3 c,vec3 p){ vec3 v=p-uCam; float d=length(v), a=1.-exp(-pow(d*.021,2.)-d*.006), g=pow(max(0.,dot(v/d,uSun)),6.); return mix(c,uHaze*(.92+vec3(.55,.32,.1)*g),a); }
vec3 day(vec3 alb,vec3 n,float s){ return alb*(vec3(5.2,3.3,1.85)*.62*max(0.,dot(n,uSun))*s+mix(vec3(.2,.16,.14),vec3(.56,.55,.63),n.y*.5+.5)+uHaze*.26*max(0.,dot(n,normalize(vec3(uSun.x,0.,uSun.z))))); }
`;async function vd(i,t,e){let n=(()=>{let z=0;return B=>B.then(Y=>(e(++z/19),Y))})(),s=n(fetch("assets/shapes.bin").then(z=>{if(!z.ok)throw Error("shapes");return new Response(z.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()})),r=Promise.all([...Array(11).keys()].map(z=>n(Rl(`wall${z}.webp`)))),[a,l,c,o,u,g]=await Promise.all([n(Rl("rough.webp")),n(Rl("light.webp")),n(ri("road.webp",{repeat:1})),n(ri("sky.webp",{srgb:!1})),n(ri("cars.webp")),n(ri("paint.webp",{srgb:!1}))]);Al=await s;let p=new DataView(Al).getUint32(0,!0);xd=JSON.parse(new TextDecoder().decode(new Uint8Array(Al,4,p))),_d=4+p+(4-p%4)%4;let x=is("env"),y=2048,A=new yn(y,y,{depthTexture:new ni(y,y,Nn),minFilter:Ne,magFilter:Ne});A.depthTexture.compareFunction=aa,A.depthTexture.minFilter=A.depthTexture.magFilter=We;let m=new Ms(-27,27,19,-19,1,110);m.position.copy(wl).multiplyScalar(55),m.lookAt(0,0,0),m.updateMatrixWorld(),m.updateProjectionMatrix();let h={uShade:{value:A.depthTexture},uSunM:{value:new ce().multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse)},uSun:{value:wl},uHaze:{value:q(...x.haze)},uCam:{value:q()},uT:{value:0}},M=await r,v=await lh(M.map(z=>[z,0,z.height]),1024,!0),S=await lh([...Array(11).keys()].map(z=>[a,z*512,512]),512,!1),b=await lh([...Array(11).keys()].map(z=>[l,z*512,512]),256,!0);for(let z of[v,S,b])i.initTexture(z),z.image.data=null;let _=new an({uniforms:{...h,uW:{value:v},uG:{value:S},uL:{value:b}},vertexShader:"attribute vec4 col; attribute vec3 nor; varying vec3 vP,vN,vC,vU; void main(){ vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vN=mat3(modelMatrix)*nor; vC=col.rgb*1.3; vU=vec3(uv,floor(col.a*255.+.5)); gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`precision highp sampler2DArray; precision highp sampler2DShadow; uniform sampler2DArray uW,uG,uL; varying vec3 vP,vN,vC,vU; ${gd}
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
}`}),f=new vn;t.add(f);let d=z=>(z.matrixAutoUpdate=!1,z.updateMatrix(),z),w=(z,B,Y={})=>new an({side:Y.side||vi,uniforms:{...h,...Y.u},vertexShader:"uniform float uT; varying vec3 vP,vN; varying vec4 vC; varying vec2 vU; "+z,fragmentShader:`precision highp sampler2DShadow; precision highp sampler2DArray; uniform sampler2D uR,uM; uniform sampler2DArray uW; varying vec3 vP,vN; varying vec4 vC; varying vec2 vU; ${gd}
#include <common>
void main(){ vec3 c; ${B} gl_FragColor=vec4(air(c,vP),1.);
#include <colorspace_fragment>
}`});c.anisotropy=8;let T=new we(new si(400,400).rotateX(-Math.PI/2),w("void main(){ vP=position; vN=vec3(0.,1.,0.); vC=vec4(1.); vU=vec2(position.x/8.,position.z/5.2)+vec2(.5,.5); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }","vec3 t=texture2D(uR,vU).rgb; c=day(t*.8,vec3(0.,1.,0.),lit(vP));",{u:{uR:{value:c}}}));T.frustumCulled=!1,f.add(d(T));let P=new we(new qn(1,48,32),new an({uniforms:{uS:{value:o}},side:tn,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=(projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*300.,1.)); }",fragmentShader:"uniform sampler2D uS; varying vec3 d; void main(){ vec3 v=normalize(d); float u=atan(v.z,v.x)/6.2831853+.5, y=clamp((degrees(asin(v.y))+11.25)/101.25,.002,.998); gl_FragColor=vec4(textureGrad(uS,vec2(u,1.-y),vec2(0.),vec2(0.)).rgb,1.); }"}));P.frustumCulled=!1,P.renderOrder=1,f.add(P),o.wrapS=Zi,o.generateMipmaps=!1,o.minFilter=We;let F=new _s(x.px,x.w,x.h,On,Fn);F.mapping=Es,F.flipY=!1,F.minFilter=F.magFilter=We,F.needsUpdate=!0;{let z=x.w*4,B=new Uint16Array(x.px.length);for(let Y=0;Y<x.h;Y++)B.set(x.px.subarray(Y*z,Y*z+z),(x.h-1-Y)*z);F.image.data=B}let E=new rr(i);t.environment=E.fromEquirectangular(F).texture,t.environmentIntensity=.8;let C=new Jr("#ffcf9c",5.2);C.position.copy(wl).multiplyScalar(10),t.add(C);let D=new xs,O=new wn({side:Ve,colorWrite:!1});D.overrideMaterial=O,D.matrixWorldAutoUpdate=!1;let k={U:h,mat:_,flat:w,cars:u,paint:g,wall:v,ground:0,solids:new Set,dirty:!0,light:C,sun:wl,haze:h.uHaze.value,update(z,B){h.uT.value=z,h.uCam.value.copy(B)},shade(){if(!k.dirty)return;k.dirty=!1;let z=i.xr.enabled,B=i.getRenderTarget();i.xr.enabled=!1;let Y=[...k.solids],j=Y.map(rt=>rt.parent);Y.forEach(rt=>{rt.parent=D}),D.children=Y,i.setRenderTarget(A),i.clear(),i.render(D,m),i.setRenderTarget(B),i.xr.enabled=z,Y.forEach((rt,ft)=>{rt.parent=j[ft]}),D.children=[]}};return k}async function yd(i){let t=is("arm"),e=is("hair"),n=await ri("arm.webp"),s=await ri("skin_n.webp",{srgb:!1,repeat:11}),r=[],a=(m,h,M)=>{let v=new Pe,S=_=>{let f=new Float32Array(_);if(h)for(let d=0;d<f.length;d+=3)f[d]*=-1;return new Ce(f,3)};v.setAttribute("position",S(m.pos)),v.setAttribute("normal",S(m.nor)),M?(v.setAttribute("pos2",S(m.pos2)),v.setAttribute("nor2",S(m.nor2)),v.setAttribute("uv",new Ce(m.uv,2))):v.setAttribute("color",new Ce(m.col,4,!0));let b=m.idx.slice();if(h)for(let _=0;_<b.length;_+=3)[b[_],b[_+1]]=[b[_+1],b[_]];return v.setIndex(new Ce(b,1)),v};for(let m of[!0,!1]){let h={uHand:{value:new ce},uArm:{value:new ce},uFist:{value:0}},M=(b,_)=>(b.onBeforeCompile=f=>{Object.assign(f.uniforms,h),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uHand,uArm; uniform float uFist; ${_?"attribute vec3 pos2,nor2;":"varying vec3 vRoot;"}`).replace("#include <beginnormal_vertex>",`float kw=smoothstep(-.03,.075,position.z); vec3 n0=${_?"mix(nor2,normal,uFist)":"normal"}; vec3 objectNormal=normalize(mix(mat3(uHand)*n0,mat3(uArm)*n0,kw));`).replace("#include <begin_vertex>",`vec3 p0=${_?"mix(pos2,position,uFist)":"position"}; vec3 transformed=mix((uHand*vec4(p0,1.)).xyz,(uArm*vec4(p0,1.)).xyz,kw);`),f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`if(length(vViewPosition)<.25+.025*fract(sin(dot(floor(gl_FragCoord.xy*.5),vec2(12.9898,78.233)))*43758.5453)) discard;
#include <map_fragment>`),_||(f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection=1.; vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <color_fragment>","diffuseColor.rgb*=vColor.rgb*vColor.rgb;"))},b.customProgramCacheKey=()=>"arm"+_,b),v=new we(a(t,m,!0),M(new _i({map:n,normalMap:s,normalScale:new wt(1.3,1.3),color:"#94837c",roughness:.62}),!0)),S=new we(a(e,m,!1),M(new _i({vertexColors:!0,roughness:.55,side:Ve,envMapIntensity:.6}),!1));for(let b of[S,v])b.frustumCulled=!1,b.matrixAutoUpdate=!1,b.visible=!1,i.add(b);r.push({left:m,side:m?-1:1,u:h,skin:v,hair:S,pos:q(0,1,-.3),quat:new Te,fist:0,want:1,knuckle:q(),last:q(),vel:q(),hist:[],elbow:q(),wrist:q(),on:!1,rest:0})}let l=q(0,-.035,-.17),c=q(0,-.03,-.25),o=q(),u=new Te,g=q(),p=q(),x=q(),y=q(),A=new Tn;return{L:r,update(m,h,M,v){m.fist+=Zt(m.want-m.fist,-h*9,h*9),m.u.uFist.value=m.fist,m.wrist.copy(l).negate().applyQuaternion(m.quat).add(m.pos),m.u.uHand.value.compose(m.wrist,m.quat,q(1,1,1)),o.set(0,0,1).applyQuaternion(m.quat),A.setFromQuaternion(v,"YXZ"),g.set(m.side*.26,-.42,.12).applyAxisAngle(q(0,1,0),A.y).add(M).sub(m.wrist).normalize(),y.copy(o).multiplyScalar(.45).addScaledVector(g,.75).normalize(),x.set(0,1,0).applyQuaternion(m.quat),p.crossVectors(x,y).normalize(),x.crossVectors(y,p),m.u.uArm.value.makeBasis(p,x,y).setPosition(m.wrist),m.elbow.copy(m.wrist).addScaledVector(y,.56),m.last.copy(m.knuckle),m.knuckle.copy(c).applyQuaternion(m.quat).add(m.wrist),m.hist.push([m.knuckle.clone(),h]),m.hist.length>4&&m.hist.shift();let S=0;for(let b=1;b<m.hist.length;b++)S+=m.hist[b][1];S>0&&m.vel.copy(m.knuckle).sub(m.hist[0][0]).divideScalar(S),m.skin.visible=m.hair.visible=m.on}}}var ch={right:new Te().setFromRotationMatrix(new ce().makeBasis(q(0,0,1),q(1,0,0),q(0,1,0))),left:new Te().setFromRotationMatrix(new ce().makeBasis(q(0,0,-1),q(-1,0,0),q(0,1,0)))};var Ee=(i,t)=>i+Math.random()*(t-i),Ei=new qe,Cl=new ce().makeScale(0,0,0);async function Md(i,t){let n=await ri("boom.webp",{srgb:!1}),s=new si(1,1),r=new $r;n.generateMipmaps=!1,n.minFilter=We,r.index=s.index,r.setAttribute("position",s.attributes.position);let a=new Xn(new Float32Array(336),4),l=new Xn(new Float32Array(336),4);for(let v of[a,l])v.setUsage(Mi);r.setAttribute("iP",a),r.setAttribute("iD",l),r.instanceCount=0;let c=new we(r,new an({transparent:!0,depthWrite:!1,blending:Po,blendSrc:Lo,blendDst:Qr,uniforms:{uB:{value:n},...t.U},vertexShader:"attribute vec4 iP,iD; uniform vec3 uCam; varying vec2 u; varying vec4 k; varying vec3 vP; void main(){ vec3 f=normalize(uCam-iP.xyz), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); float c=cos(iD.y),s=sin(iD.y); vec2 p=mat2(c,s,-s,c)*position.xy; u=position.xy+.5; k=iD; vP=iP.xyz+(r*p.x+o*p.y)*iP.w; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }",fragmentShader:`uniform sampler2D uB; uniform vec3 uHaze,uCam; varying vec2 u; varying vec4 k; varying vec3 vP;
#include <common>
vec4 fr(float i){ return texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+vec2(u.x,1.-u.y)*.96+.02)*.125); } void main(){ float i=floor(k.x); vec4 t=mix(fr(i),fr(min(63.,i+1.)),k.x-i); float a=t.a*k.z; if(a<.012) discard; float du=step(k.w,-.5); float g=t.g*max(0.,k.w); vec3 alb=mix(vec3(.03),vec3(.13,.12,.115),smoothstep(10.,50.,k.x)); alb=mix(alb,mix(vec3(.36,.31,.26),vec3(.62,.68,.74),step(k.w,-1.5)),du); vec3 c=alb*(vec3(5.2,2.9,1.3)*pow(t.r,1.3)*1.2+uHaze*(t.b*.9+.15)); c+=vec3(pow(g,1.5)*8.,pow(g,2.4)*3.2,pow(g,4.4)*1.2)+vec3(.9,.25,.04)*g*(1.-t.r)*1.2; float d=distance(vP,uCam); c=mix(c,uHaze,1.-exp(-d*.02)); gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*a,a); }`}));c.frustumCulled=!1,c.renderOrder=6,i.add(c);let o=[],u=(v,S,b)=>{let _=new Ni(S,b,v);_.frustumCulled=!1,_.instanceMatrix.setUsage(Mi);for(let f=0;f<v;f++)_.setMatrixAt(f,Cl);return _.setColorAt(0,new jt),i.add(_),{I:_,n:v,i:0,L:[]}},g=u(110,new dn(.3,1,1,4),new wn),p=(()=>{let v=new Pe;return v.setAttribute("position",new _e([-1,0,-.5,.2,.25,-.6,1,0,.1,.4,-.2,.6,-.7,.15,.5],3)),v.setIndex([0,1,4,1,3,4,1,2,3]),v.computeVertexNormals(),u(90,v,new _i({roughness:.5,metalness:.3,side:Ve}))})(),x=u(48,new dn(.6,1,1,5),new wn({color:new jt(9,6,2.2)})),y=new jt,A=q(0,1,0),m=q(),h=(v,S,b,_,f,d)=>{let w=v.i++%v.n;v.L[w]={p:S.clone(),v:b,life:_,max:_,s:f,r:q(Ee(0,6),Ee(0,6),Ee(0,6)),w:q(Ee(-9,9),Ee(-9,9),Ee(-9,9))},v.I.setColorAt(w,y.set(d)),v.I.instanceColor&&(v.I.instanceColor.needsUpdate=!0)},M=(v,S,b,_,f,d,w={})=>{o.length>=84&&o.shift(),o.push({p:v.clone(),s0:S,s1:b,f0:_,f1:f,life:d,t:-(w.wait||0),v:w.v||q(),r:Ee(0,6.28),a:w.a??1,heat:(w.heat??1)-(w.white||0)})};return{cloud:M,bullets:x,OFF:Cl,boom(v,S=1,b=q()){for(let _=0;_<4;_++)M(q(Ee(-1,1),Ee(-.8,1),Ee(-1,1)).multiplyScalar(.16*S).add(v),.22*S,Ee(.5,.75)*S,1,44,Ee(1,1.5),{v:b.clone().multiplyScalar(.12).add(q(0,.25,0)),wait:_*.03});M(v,.35*S,.55*S,0,12,.22,{heat:1.15})},burst(v,S,b,_=26,f=1){for(let d=0;d<_;d++)m.set(Ee(-1,1),Ee(-.7,1),Ee(-1,1)).normalize(),h(g,v,m.clone().multiplyScalar(Ee(1,4.5)*f).addScaledVector(S,Ee(.1,.7)),Ee(.25,.8),Ee(.0012,.0026),new jt(9,4.5,1.4));if(b)for(let d=0;d<_*.7;d++)m.set(Ee(-1,1),Ee(-.5,1),Ee(-1,1)),h(p,v,m.clone().multiplyScalar(Ee(.4,2)*f).addScaledVector(S,Ee(.1,.8)),Ee(1.2,2.6),Ee(.006,.024),b[d%b.length])},dust(v,S=1,b=q(),_=0){M(v,.18*S,Ee(.5,.75)*S,20,62,Ee(1.5,2.6),{v:b.clone().multiplyScalar(.2).add(q(Ee(-.06,.06),Ee(.02,.14),Ee(-.06,.06))),heat:-1,a:.62,wait:_})},water(v,S=1){M(q(v.x,.05,v.z),.06,.3*S,22,58,.75,{v:q(Ee(-.12,.12),1.15*S,Ee(-.12,.12)),heat:-1,a:.75,white:1})},smoke(v,S,b=1){M(v,.1*b,.34*b,18,60,1.6,{v:S.clone().multiplyScalar(.1).add(q(0,.12,0)),heat:0,a:.75})},update(v,S){for(let _=o.length-1;_>=0;_--){let f=o[_];if(f.t+=v/f.life,f.t>=1){o.splice(_,1);continue}f.p.addScaledVector(f.v,v),f.z=f.p.distanceToSquared(S)}let b=o.filter(_=>_.t>=0).sort((_,f)=>f.z-_.z);b.forEach((_,f)=>{let d=1-(1-_.t)**2.2,w=Bn(_.s0,_.s1,d),T=Zt((Math.sqrt(_.z)-w*.5)*5,.12,1);a.setXYZW(f,_.p.x,_.p.y,_.p.z,w),l.setXYZW(f,Bn(_.f0,_.f1,_.t),_.r,_.a*T*Zt((1-_.t)*4),_.heat)}),r.instanceCount=b.length,a.needsUpdate=l.needsUpdate=!0,g.L.forEach((_,f)=>{if(_.life<=0)return;if(_.life-=v,_.life<=0)return g.I.setMatrixAt(f,Cl);_.v.y-=5*v,_.v.multiplyScalar(1-v*1.6),_.p.addScaledVector(_.v,v);let d=_.v.length();Ei.position.copy(_.p),Ei.quaternion.setFromUnitVectors(A,m.copy(_.v).divideScalar(d||1));let w=_.s*_.life/_.max;Ei.scale.set(w,.006+d*.016,w),Ei.updateMatrix(),g.I.setMatrixAt(f,Ei.matrix)}),g.I.instanceMatrix.needsUpdate=!0,p.L.forEach((_,f)=>{if(!(_.life<=0)){if(_.life-=v,_.life<=0)return p.I.setMatrixAt(f,Cl);_.v.y-=4*v,_.v.multiplyScalar(1-v*.8),_.p.addScaledVector(_.v,v),Ei.position.copy(_.p),Ei.rotation.set(_.r.x+=_.w.x*v,_.r.y+=_.w.y*v,_.r.z+=_.w.z*v),Ei.scale.setScalar(_.s*Math.min(1,_.life*3)),Ei.updateMatrix(),p.I.setMatrixAt(f,Ei.matrix)}}),p.I.instanceMatrix.needsUpdate=!0}}}var Ut,Mn,lr={},Pl,Ti,As=0,Sd=0,bd=["boom1","boom2","heli","plane","shot"],Hx=Promise.all(bd.map(i=>fetch(`assets/${i}.mp3`).then(t=>t.arrayBuffer()).catch(()=>null))),Rn=(i,t=1.4)=>{let e=Ut.createPanner();return e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=t,e.rolloffFactor=1,e.connect(Mn),e.move=n=>{e.positionX.value=n.x,e.positionY.value=n.y,e.positionZ.value=n.z},e.move(i),e},Ye=(i,t,e,n,s,r="lowpass",a=0)=>{let l=Ut.currentTime+a,c=Ut.createBufferSource(),o=Ut.createBiquadFilter(),u=Ut.createGain();c.buffer=Pl,o.type=r,o.frequency.setValueAtTime(t,l),o.frequency.exponentialRampToValueAtTime(e,l+n),u.gain.setValueAtTime(s,l),u.gain.exponentialRampToValueAtTime(.001,l+n),c.connect(o).connect(u).connect(i),c.start(l,Math.random()),c.stop(l+n)},sn=(i,t,e,n,s,r="sine",a=0)=>{let l=Ut.currentTime+a,c=Ut.createOscillator(),o=Ut.createGain();c.type=r,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(e,l+n),o.gain.setValueAtTime(s,l),o.gain.exponentialRampToValueAtTime(.001,l+n),c.connect(o).connect(i),c.start(l),c.stop(l+n)},Il=(i,t,e,n=1,s=0)=>{if(!lr[i])return;let r=Ut.createBufferSource(),a=Ut.createGain();r.buffer=lr[i],r.playbackRate.value=n,a.gain.value=e,r.connect(a).connect(t),r.start(Ut.currentTime+s)},Ft={async start(){if(Ut)return Ut.resume();Ut=new AudioContext;let i=Ut.createDynamicsCompressor();Mn=Ut.createGain(),Mn.gain.value=.9,Mn.connect(i).connect(Ut.destination),Pl=Ut.createBuffer(1,Ut.sampleRate*3,Ut.sampleRate);let t=Pl.getChannelData(0);for(let l=0;l<t.length;l++)t[l]=Math.random()*2-1;let e=Ut.createBufferSource(),n=Ut.createBiquadFilter(),s=Ut.createGain(),r=Ut.createOscillator(),a=Ut.createGain();e.buffer=Pl,e.loop=!0,n.type="bandpass",n.frequency.value=330,n.Q.value=.5,s.gain.value=.07,r.frequency.value=.13,a.gain.value=.03,r.connect(a).connect(s.gain),e.connect(n).connect(s).connect(Mn),e.start(),r.start(),(await Hx).forEach((l,c)=>l&&Ut.decodeAudioData(l).then(o=>lr[bd[c]]=o,()=>{}))},ears(i,t,e){if(!Ut)return;let n=Ut.listener;n.positionX?(n.positionX.value=i.x,n.positionY.value=i.y,n.positionZ.value=i.z,n.forwardX.value=t.x,n.forwardY.value=t.y,n.forwardZ.value=t.z,n.upX.value=e.x,n.upY.value=e.y,n.upZ.value=e.z):(n.setPosition(i.x,i.y,i.z),n.setOrientation(t.x,t.y,t.z,e.x,e.y,e.z))},engine(i,t){if(!Ut||!lr[i])return null;let e=Rn(t,1.1),n=Ut.createBufferSource(),s=Ut.createGain();return n.buffer=lr[i],n.loop=!0,n.playbackRate.value=i==="plane"?1.15+Math.random()*.2:1,s.gain.value=.55,n.connect(s).connect(e),n.start(0,Math.random()*lr[i].duration),{move:(r,a)=>{e.move(r),a&&(n.playbackRate.value=a)},stop:()=>{s.gain.setTargetAtTime(0,Ut.currentTime,.05),n.stop(Ut.currentTime+.3),setTimeout(()=>e.disconnect(),500)}}},smash(i,t=1){if(!Ut)return;let e=Rn(i,3);sn(e,150,34,.28,1.3*t),Ye(e,5200,300,.3,.9*t);for(let n of[412,633,1120,1730])sn(e,n*(1+Math.random()*.1),n*.92,.25+Math.random()*.3,.13*t,"triangle",.01);Il("boom1",e,.95*t,1.05,.03)},bump(i){if(!Ut)return;let t=Rn(i,2);sn(t,120,50,.14,.7),Ye(t,1800,300,.12,.4)},clang(i){if(!Ut)return;let t=Rn(i,1.5);sn(t,900+Math.random()*500,500,.09,.25,"triangle"),Ye(t,4e3,1200,.05,.3,"highpass")},hurt(){Ut&&(sn(Mn,95,42,.3,.8),Ye(Mn,700,90,.25,.6))},fall(i,t){Ut&&Il("boom2",Rn(i,9),1,.85,t)},gun(i){Ut&&Il("shot",Rn(i,2.2),.5,.95+Math.random()*.15)},woosh(i){Ut&&Ye(Rn(i,1),400,1400,.16,.25,"bandpass")},howl(){if(!Ut)return;let i=Ut.currentTime,t=Ut.createBiquadFilter(),e=Ut.createGain(),n=Ut.createWaveShaper(),s=new Float32Array(256);for(let r=0;r<256;r++)s[r]=Math.tanh((r/128-1)*5);n.curve=s,t.type="lowpass",t.Q.value=3,t.frequency.setValueAtTime(300,i),t.frequency.linearRampToValueAtTime(1150,i+.35),t.frequency.linearRampToValueAtTime(240,i+1.7),e.gain.setValueAtTime(.001,i),e.gain.linearRampToValueAtTime(.75,i+.15),e.gain.setValueAtTime(.75,i+.9),e.gain.exponentialRampToValueAtTime(.001,i+1.9),n.connect(t).connect(e).connect(Mn);for(let r of[1,1.51,2.02]){let a=Ut.createOscillator(),l=Ut.createOscillator(),c=Ut.createGain();a.type="sawtooth",a.frequency.setValueAtTime(62*r,i),a.frequency.linearRampToValueAtTime(104*r,i+.35),a.frequency.linearRampToValueAtTime(48*r,i+1.8),l.frequency.value=23+r*5,c.gain.value=14*r,l.connect(c).connect(a.frequency),a.connect(n),a.start(i),l.start(i),a.stop(i+1.9),l.stop(i+1.9)}Ye(Mn,900,200,1.6,.5,"bandpass")},chest(){Ut&&(sn(Mn,120,52,.16,.9),Ye(Mn,500,90,.08,.4))},cannon(i){if(!Ut)return;let t=Rn(i,3);Il("boom2",t,1,1.5),sn(t,130,34,.3,1),Ye(t,3e3,200,.25,.7)},good(){Ut&&[392,523,659,784].forEach((i,t)=>sn(Mn,i,i,.35,.22,"triangle",t*.09))},step(i,t=1){if(!Ut)return;let e=Rn(i,2);sn(e,62,30,.3,.9*t),Ye(e,380,60,.22,.5*t)},crunch(i,t=1){if(!Ut)return;let e=Rn(i,1.6);Ye(e,3400,500,.16,.7*t);for(let n of[310,520,870,1390])sn(e,n*(1+Math.random()*.3),n*.55,.1+Math.random()*.16,.16*t,"square",Math.random()*.05);sn(e,110,45,.16,.7*t),Ye(e,7e3,5200,.3,.16*t,"highpass",.04)},wall(i,t=1){if(!Ut)return;let e=Rn(i,2.2);sn(e,92,30,.34,1.2*t),Ye(e,2400,160,.5,.9*t),Ye(e,900,90,1.1,.5*t,"lowpass",.1);for(let n=0;n<6;n++)Ye(e,1900+Math.random()*2500,500,.05,.35*t,"bandpass",.15+Math.random()*.8);Ye(e,8e3,6e3,.35,.14*t,"highpass",.03)},roar(i,t=1){if(!Ut)return;let e=Rn(i,5);Ye(e,260,60,3.4,1.5*t),Ye(e,1300,140,2.6,.55*t),sn(e,44,24,2.6,1.1*t)},music(i,t){if(!Ut)return;if(!t){As=0;return}Ti||(Ti=Ut.createGain(),Ti.gain.value=.34,Ti.connect(Mn));let e=Ut.currentTime;for((!As||As<e-.5)&&(As=e+.1);As<e+.16;){let n=Sd++%16,s=Math.floor(Sd/16)%4,r=Math.max(0,As-e),a=(l,c,o=.3)=>{sn(Ti,l,l*.42,o,c,"sine",r),Ye(Ti,700,90,.07,c*.4,"lowpass",r)};if(n===0&&a(88,1.2,.5),(n===6||n===10)&&a(74,.8),i>.25&&((n===3||n===14)&&a(110,.6,.2),n%4===2&&Ye(Ti,6500,4200,.05,.22,"highpass",r)),i>.5){if(n%2===0){let l=[55,55,65.4,49][s]*(n===12?1.5:1);sn(Ti,l,l*.99,.17,.42,"triangle",r),sn(Ti,l*2,l*1.98,.12,.1,"sawtooth",r)}(n===13||n===15)&&a(150,.5,.14)}if(i>.75&&(n===0||n===11))for(let l of[1,1.5,2])sn(Ti,[110,110,130.8,98][s]*l,[110,110,130.8,98][s]*l*.985,n?.22:.5,.13,"sawtooth",r);As+=60/(92+i*26)/4}},scream(i){if(!Ut)return;let t=Rn(i,2);for(let e=0;e<5;e++){let n=Ut.currentTime+Math.random()*.5,s=520+Math.random()*620,r=.35+Math.random()*.6,a=Ut.createOscillator(),l=Ut.createOscillator(),c=Ut.createGain(),o=Ut.createBiquadFilter(),u=Ut.createGain();a.type="sawtooth",a.frequency.setValueAtTime(s*.8,n),a.frequency.linearRampToValueAtTime(s*1.25,n+r*.3),a.frequency.linearRampToValueAtTime(s*.75,n+r),l.frequency.value=6+Math.random()*3,c.gain.value=22,l.connect(c).connect(a.frequency),o.type="bandpass",o.frequency.value=1100+Math.random()*900,o.Q.value=2.2,u.gain.setValueAtTime(1e-4,n),u.gain.linearRampToValueAtTime(.13,n+.06),u.gain.exponentialRampToValueAtTime(.001,n+r),a.connect(o).connect(u).connect(t),a.start(n),l.start(n),a.stop(n+r),l.stop(n+r)}},spray(i){if(Ut){let t=Rn(i,1.6);Ye(t,5200,2600,9,.4,"highpass"),Ye(t,900,500,9,.22,"bandpass")}},drum(){if(Ut)for(let i=0;i<4;i++)sn(Mn,105,44,.22,.8,"sine",i*.17)},end(){Ut&&sn(Mn,220,55,1.2,.5,"triangle")}};var Ze=(i,t)=>i+Math.random()*(t-i),cr=q(0,1,0),Vx=new Te,ai=q(),pn=q(),Ed=new ce,Td=(i,t,e)=>{Ed.lookAt(q(),t,cr),i.quaternion.setFromRotationMatrix(Ed).multiply(Vx.setFromAxisAngle(q(0,0,1),e))},Gx={plane:[[q(0,.01,-.02),q(.05,.06,.3)],[q(0,.015,-.155),q(.36,.07,.07)]],heli:[[q(0,.1,0),q(.09,.1,.22)],[q(0,.11,.35),q(.04,.06,.2)],[q(0,.2,.01),q(.3,.02,.3)]]},Wx={plane:["#c9a93a","#2c6ea0","#b8b4a8","#3c3834"],heli:["#4a5320","#77786e","#23251f"]};async function wd(i,t,e,n){let s={},r={},a={plane:["body","tail","wing"],heli:["body","tail"]};for(let h of["plane","heli"]){r[h]=new _i({map:await ri(h+".webp"),roughness:h==="plane"?.42:.7,metalness:.08,side:Ve});for(let M of a[h]){let v=is(`${h}_${M}`),S=new Pe;S.setAttribute("position",new Ce(v.pos,3)),S.setAttribute("normal",new Ce(v.nor,3)),S.setAttribute("uv",new Ce(v.uv,2)),S.setIndex(new Ce(v.idx,1)),S.computeBoundingBox();let b=S.boundingBox.getCenter(q());S.translate(-b.x,-b.y,-b.z),s[h+M]=[S,b]}}let l=(h,M,v)=>{let S=Object.assign(document.createElement("canvas"),{width:128,height:128}),b=S.getContext("2d");b.translate(64,64);for(let f=0;f<120;f++)b.fillStyle=`rgba(${M},${.12+.3*Math.abs(Math.cos(f/120*Math.PI*v))**10})`,b.beginPath(),b.moveTo(0,0),b.arc(0,0,63,f/120*6.2832,(f+1.1)/120*6.2832),b.fill();let _=new vs(S);return _.colorSpace=Xe,[new Ur(h,28),new wn({map:_,transparent:!0,depthWrite:!1,side:Ve,color:"#9a8878"})]},c=l(.098,"60,45,34",2),o=l(.49,"30,30,30",2),u=[],g=[],p=[],x=[],y={L:u,wrecks:g,bul:p,flying:x},A=h=>{let M=new vn;M.userData.parts=a[h].map(S=>{let[b,_]=s[h+S],f=new we(b,r[h]);return f.position.copy(_),f.name=S,M.add(f),f});let v=new we(...h==="plane"?c:o);return h==="plane"?v.position.set(0,.009,-.246):(v.rotation.x=-Math.PI/2,v.position.set(0,.2,.015)),v.renderOrder=4,M.add(v),M.userData.spin=v,M},m=(h,M,v)=>{let S=q(0,h.kind==="plane"?.04:.02,-.26).applyQuaternion(h.g.quaternion).add(h.p),b=M.clone().sub(S).normalize().multiplyScalar(v);p.push({p:S,v:b,life:5,who:h}),Ft.gun(S),t.cloud(S,.05,.1,2,10,.08)};return Object.assign(y,{clear(){for(let h of u)i.remove(h.g),h.snd?.stop();u.length=0,p.length=0;for(let h of x)i.remove(h.g);x.length=0},shell(h,M,v,S=0){p.push({p:h.clone(),v:M.clone(),life:7,big:!0,who:v,g:S,s:0})},grab(h,M){let v=-1,S=M;if(u.forEach((_,f)=>{let d=_.p.distanceTo(h);d<S&&(S=d,v=f)}),v<0)return null;let b=u[v];return u.splice(v,1),b.snd?.stop(),b},hurl(h,M){h.v.copy(M),h.t=0,h.ax=q(Ze(-1,1),Ze(-1,1),Ze(-1,1)).normalize(),x.push(h)},add(h,M,v,S=0){let b=-S+Ze(-.9,.9),_=A(h),f={kind:h,g:_,p:q(Math.sin(b)*24+v.x,Ze(3.6,5),-Math.cos(b)*24+v.z),v:q(),roll:0,t:0,mode:"come",side:Math.random()<.5?-1:1,next:Ze(1,2),gone:0,hp:1,wave:M,passes:0,shy:0};return f.goal=q(),f.v.copy(v).sub(f.p).normalize().multiplyScalar(5),u.push(f),i.add(_),f.snd=Ft.engine(h,f.p),this.aim(f,v),f},aim(h,M){let v=ai.copy(h.p).sub(M).setY(0).normalize(),S=pn.crossVectors(v,cr);if(h.goal.copy(M).addScaledVector(v,h.kind==="plane"?.5:.84).addScaledVector(S,h.side*(h.kind==="plane"?Ze(.42,.6):Ze(0,.3))),h.goal.y=M.y+(h.kind==="plane"?Ze(-.32,.08):Ze(-.42,-.2)),h.goal.y=Math.max(.75,h.goal.y),h.off=(h.off||q()).copy(h.goal).sub(M),h.kind==="heli"||n.solid(h.goal,.3)){let b=-1;for(let _=0;_<10;_++){let f=Math.random()*6.283,d=h.kind==="plane"?.7:.92;pn.set(Math.sin(f)*d,h.off.y,-Math.cos(f)*d);let w=!n.solid(ai.copy(M).add(pn),.3),T=(w?2:0)+pn.dot(v)*.8+Math.random()*.3;T>b&&(b=T,h.off.copy(pn))}}},update(h,M,v,S,b){for(let f=u.length-1;f>=0;f--){let d=u[f],w=d.p.distanceTo(v),T=1+Math.min(1,d.wave*.07);d.t+=h,d.shy-=h,d.goal.copy(v).add(d.off);let P=ai,F;if(d.kind==="plane"){if(d.mode==="come"){F=Bn(1.5,5,Zt((w-1.2)/6))*(w<2?1:T),P.copy(d.goal);let C=Math.hypot(d.goal.x-d.p.x,d.goal.z-d.p.z);P.y=Bn(d.goal.y,3.3,Zt((C-1.1)/2.6)),P.sub(d.p);let D=P.dot(d.v);(P.length()<.16||w<1.4&&D<0)&&(d.mode="pass",d.out=d.v.clone().normalize(),d.passT=0,Ft.woosh(d.p)),P.normalize().multiplyScalar(F)}else{d.passT+=h;let C=d.out;if(F=Bn(1.9,9,Zt((d.passT-.35)/1.5)),P.copy(C).setY(.75+(d.p.y>3.6?-.7:0)).normalize().multiplyScalar(F),d.passT>3.2){if(d.out.applyAxisAngle(cr,h*1.5*d.side),w>15){if(d.passes++,d.passes>2){this.drop(f),b.away(d);continue}d.mode="come",d.side*=-1,this.aim(d,v)}w>34&&(d.mode="come",this.aim(d,v))}}d.v.lerp(P,1-Math.exp(-h*(w<3?7:2.2)));let E=pn.copy(d.v).cross(P).y;d.roll+=(Zt(E*.12+(d.mode==="pass"&&d.passT<.7?d.side*.45:0),-.9,.9)-d.roll)*Math.min(1,h*3),d.p.addScaledVector(d.v,h),Td(d.g,d.v,d.roll)}else{let E=d.mode==="come"?2.6:0;if(d.mode==="come")P.copy(d.p).sub(v).setY(0).normalize().multiplyScalar(E).add(v),P.y=(w>4.5?3.3:2.5)+Math.sin(M+d.side)*.15,d.hover=(d.hover||0)+(w<3.6?h:0),d.hover>2.2&&(d.mode="near",d.nearT=0,this.aim(d,v));else if(d.mode==="near")P.copy(d.goal),Math.hypot(d.goal.x-d.p.x,d.goal.z-d.p.z)>.7&&(P.y=2.3),P.x+=Math.sin(M*1.7+d.side)*.08,P.y+=Math.sin(M*2.3)*.05,d.nearT+=h,d.nearT>5&&(d.mode="back",d.backT=0,d.passes++,d.passes>2&&(d.leave=!0));else{if(P.copy(d.p).sub(v).setY(0).normalize().multiplyScalar(d.leave?40:2.6).add(v),P.y=d.leave?7:2.6,d.backT+=h,d.leave&&w>24){this.drop(f),b.away(d);continue}!d.leave&&d.backT>2&&(d.mode="come",d.hover=1.4)}P.sub(d.p);let C=P.length();P.multiplyScalar(Math.min(d.mode==="near"?1.7:4.5,C*1.4)/(C||1)),d.shy>0&&P.copy(d.v),d.v.lerp(P,1-Math.exp(-h*2.4)),d.p.addScaledVector(d.v,h),pn.copy(v).sub(d.p).setY(0).normalize(),d.mode==="near"&&pn.applyAxisAngle(cr,d.side*.9),d.leave&&pn.copy(d.v).setY(0);let D=d.fw||=pn.clone();D.lerp(pn,1-Math.exp(-h*2.5)).normalize(),Td(d.g,D,Zt(-d.v.dot(ai.crossVectors(D,cr))*.12,-.4,.4)),d.g.rotateX(Zt(-d.v.dot(D)*.05,-.35,.35))}if(d.g.position.copy(d.p),d.g.userData.spin.rotateZ(h*27),d.snd?.move(d.p,d.kind==="plane"?1.2-Zt(d.v.dot(ai.copy(d.p).sub(v).normalize())*.02,-.2,.2):0),d.p.y<4.6&&n.solid(d.p,.1)){b.into(d),this.smash(f,d.p.clone(),d.v.clone(),b,null);continue}if(d.next-=h,d.next<0&&(d.kind==="plane"&&d.mode==="come"&&w>2.4&&w<6.5||d.kind==="heli"&&d.mode==="come"&&w<4)){d.burst=(d.burst||0)+1,d.next=d.burst%3?.16:Ze(2.4,3.6)/T;let E=.16+.5/(1+d.wave*.25);m(d,ai.copy(v).add(pn.set(Ze(-E,E),Ze(-E-.2,E*.6),Ze(-E,E))),4.6)}if(d.shy<=0&&w<2.2)for(let E of S){if(!E.on||E.rest>0)continue;let C=4,D=null;for(let z=1;z<=C&&!D;z++){let B=ai.copy(E.last).lerp(E.knuckle,z/C),Y=d.g.worldToLocal(pn.copy(B));for(let[j,rt]of Gx[d.kind]){let ft=Math.max(0,Math.abs(Y.x-j.x)-rt.x),K=Math.max(0,Math.abs(Y.y-j.y)-rt.y),St=Math.max(0,Math.abs(Y.z-j.z)-rt.z);if(ft*ft+K*K+St*St<.0095){D=B.clone();break}}}if(!D)continue;let O=E.vel.length(),k=ai.copy(E.vel).sub(d.v).length();if(O>1.15||O>.6&&k>2.4){E.rest=.12,this.smash(f,D,E.vel,b,E);break}d.shy=.45,E.rest=.2,d.v.addScaledVector(E.vel,.9).addScaledVector(ai.copy(d.p).sub(v).normalize(),.8),Ft.bump(D),t.burst(D,E.vel,null,6,.5),b.touch(E);break}}let _=0;for(let f=p.length-1;f>=0;f--){let d=p[f],w=ai.copy(d.p);d.life-=h,d.g&&(d.v.y-=d.g*h),d.p.addScaledVector(d.v,h),d.big&&(d.s-=h)<0&&(d.s=.09,t.smoke(d.p,d.v,.55));let T=d.life<0||d.p.y<.03||!!n.solid(d.p);d.big&&(d.back&&b.strike(d.p))&&(T=!0),d.big&&T&&b.shell(d.p,d);for(let P of S)if(P.on&&!T&&!d.back)for(let[F,E,C]of[[P.wrist,P.knuckle,.12],[P.wrist,P.elbow,.11]]){let D=pn.copy(E).sub(F),O=Zt(d.p.clone().sub(F).dot(D)/D.lengthSq());if(d.p.distanceTo(D.multiplyScalar(O).add(F))<C+(d.big?.13:.06)){if(d.big&&P.vel.length()>.9){d.back=!0,d.g=0,d.life=5;let k=d.who&&!d.who.gone?d.who.p.clone().sub(d.p):P.vel.clone();d.v.copy(k.normalize().multiplyScalar(7)),b.parry(P,d);break}T=!0,d.big&&b.shell(d.p,d),t.burst(d.p,d.v.clone().multiplyScalar(-.15),null,7,.6),Ft.clang(d.p),b.block(P);break}}if(!T&&!d.back){let P=pn.copy(v);P.y-=.12;let F=d.p.clone().sub(w),E=Zt(P.clone().sub(w).dot(F)/(F.lengthSq()||1));w.clone().addScaledVector(F,E).distanceTo(P)<.3&&(T=!0,b.hurt(d))}if(T){p.splice(f,1);continue}if(_<t.bullets.n){let P=y.o||=new qe;P.position.copy(d.p),P.quaternion.setFromUnitVectors(cr,pn.copy(d.v).normalize()),d.big?P.scale.set(.022,.12,.022):P.scale.set(.006,.22,.006),P.updateMatrix(),t.bullets.I.setMatrixAt(_++,P.matrix)}}for(let f=_;f<(y.was||0);f++)t.bullets.I.setMatrixAt(f,t.OFF);y.was=_,t.bullets.I.instanceMatrix.needsUpdate=!0;for(let f=x.length-1;f>=0;f--){let d=x[f];d.t+=h,d.v.y-=2.6*h,d.p.addScaledVector(d.v,h),d.g.position.copy(d.p),d.g.rotateOnAxis(d.ax,h*4),(n.solid(d.p,.1)||d.p.y<.06||d.t>6)&&(i.remove(d.g),x.splice(f,1),b.crashed(d))}for(let f=g.length-1;f>=0;f--){let d=g[f];d.t+=h,d.v.y-=2.8*h,d.main&&d.t>.12&&!d.bang&&n.solid(d.m.position,.12)&&(d.bang=1,b.wreck(d.m.position,d.v),d.v.multiplyScalar(.35)),d.m.position.addScaledVector(d.v,h),d.m.rotateOnAxis(d.ax,d.w*h),d.s-=h,d.s<0&&d.t<2.2&&(d.s=d.main?.07:.13,t.smoke(d.m.position,d.v,d.main?1.1:.7)),(!d.main&&d.t>3||d.m.position.y<.08)&&(d.main&&(t.boom(d.m.position,1.5),Ft.fall(d.m.position,0),b.wreck(d.m.position,d.v)),i.remove(d.m),g.splice(f,1))}},drop(h){let M=u[h];i.remove(M.g),M.snd?.stop(),u.splice(h,1)},smash(h,M,v,S,b){let _=u[h],f=_.g,d=v.clone().clampLength(1.5,7);f.updateMatrixWorld(!0);for(let w of f.userData.parts){i.attach(w);let T=w.name==="body"?1:1.25;g.push({m:w,main:w.name==="body",v:_.v.clone().multiplyScalar(.35).addScaledVector(d,T*.75).add(q(Ze(-.8,.8),Ze(.6,1.7),Ze(-.8,.8))),ax:q(Ze(-1,1),Ze(-1,1),Ze(-1,1)).normalize(),w:Ze(4,10),t:0,s:0})}t.boom(ai.copy(M).addScaledVector(d,.05).clone(),.85,d.clone()),t.burst(M,d,Wx[_.kind],34,1),Ft.smash(M),this.drop(h),S.kill(_,b,v.length())}}),y}var de=.41333,Me=.24,oi=8,li=5.2,wi=5,ki=7,Sn=wi*oi/2,bn=ki*li/2,Xx=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},hr=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)},uh=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Ad=[[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],ha=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[],this.k=0}quad(t,e,n,s,r,a=1){for(let l=0;l<4;l++){let c=t[l],o=a*(.55+.45*Zt(c[1]/1.1));this.p.push(c[0],c[1],c[2]),this.n.push(e[0]*127,e[1]*127,e[2]*127,0),this.u.push(n[l*2],n[l*2+1]),this.c.push(Zt(s[0]*o/1.3)*255,Zt(s[1]*o/1.3)*255,Zt(s[2]*o/1.3)*255,r)}this.k++}box(t,e,n,s,r,a,l,c,o=.6,u=!1){let g=[t,s],p=[e,r],x=[n,a];uh.forEach((y,A)=>{if(A===3&&!u)return;let m=Ad[A].map(M=>[g[M[0]],p[M[1]],x[M[2]]]),h=m.flatMap(M=>y[0]?[M[2]/o,M[1]/o]:y[1]?[M[0]/o,M[2]/o]:[M[0]/o,M[1]/o]);this.quad(m,y,h,l,c)})}geo(){let t=new Pe;t.setAttribute("position",new Ce(new Float32Array(this.p),3)),t.setAttribute("nor",new Ce(new Int8Array(this.n),4,!0)),t.setAttribute("uv",new Ce(new Float32Array(this.u),2)),t.setAttribute("col",new Ce(new Uint8Array(this.c),4,!0));let e=new(this.k*4>65535?Uint32Array:Uint16Array)(this.k*6);for(let n=0;n<this.k;n++){let s=n*4,r=n*6;e[r]=s,e[r+1]=s+1,e[r+2]=s+2,e[r+3]=s,e[r+4]=s+2,e[r+5]=s+3}return t.setIndex(new Ce(e,1)),t.computeBoundingSphere(),t}},qx=20,Yx=21,zi=(i,t,e,n)=>t>=0&&e>=0&&n>=0&&t<i.nx&&e<i.ny&&n<i.nz&&i.cells[t+i.nx*(n+i.nz*e)]===1;function hh(i,t,e){let{x:n,z:s,nx:r,ny:a,nz:l,l:c,col:o,a:u,s:g,row:p}=t,x=n+r*de,y=s+l*de,A=a*Me,m=t.y0||0,h=c>4?[.42,.44,.46]:[o[0]*.95,o[1]*.9,o[2]*.8],M=(b,_)=>[u,g,u+b/4,g,u+b/4,g+_/8,u,g+_/8],v=(b,_)=>[b/4,p/4+.004,(b+_)/4,p/4+.004,(b+_)/4,p/4+.246,b/4,p/4+.246];if(!t.hurt){let b=[[[n,y],[x,y],[0,0,1],r],[[x,s],[n,s],[0,0,-1],r],[[x,y],[x,s],[1,0,0],l],[[n,s],[n,y],[-1,0,0],l]];for(let[T,P,F,E]of b){i.quad([[T[0],0,T[1]],[P[0],0,P[1]],[P[0],Me,P[1]],[T[0],Me,T[1]]],F,v(u*4,E),[1,1,1],9,1.4);let C=Math.min(a,6);if(i.quad([[T[0],Me,T[1]],[P[0],Me,P[1]],[P[0],C*Me,P[1]],[T[0],C*Me,T[1]]],F,M(E,C-1),o,c),a>C){let D=M(E,a-C),O=(C-1)/8;for(let k of[1,3,5,7])D[k]+=O;i.quad([[T[0],C*Me,T[1]],[P[0],C*Me,P[1]],[P[0],A,P[1]],[T[0],A,T[1]]],F,D,o,c)}}i.quad([[n,A,y],[x,A,y],[x,A,s],[n,A,s]],[0,1,0],[n,y,x,y,x,s,n,s],[.8,.78,.75],7);let _=.03,f=.055,d=.035,w=A-.05;if(i.box(n-_,w,y-d,x+_,A+f,y+_,h,8,.6,!0),i.box(n-_,w,s-_,x+_,A+f,s+d,h,8,.6,!0),i.box(n-_,w,s+d,n+d,A+f,y-d,h,8,.6,!0),i.box(x-d,w,s+d,x+_,A+f,y-d,h,8,.6,!0),e)return;c<5&&(i.box(n-.018,Me-.012,s-.018,x+.018,Me+.02,y+.018,h,8,.6,!0),a>5&&i.box(n-.012,Me*(a-1)-.01,s-.012,x+.012,Me*(a-1)+.012,y+.012,h,8,.6,!0));for(let[T,P,F,E,C]of t.junk)i.box(T,A,P,T+F,A+C,P+E,[.62,.6,.56],8);if(t.fire&&c<5)for(let T=1;T<a-1;T++){let P=t.fire,F=t.front>0?y:s,E=t.front,C=.2,D=T*Me+.01,O=.075,k=[.1,.09,.085];i.box(P,D,Math.min(F,F+E*O),P+C,D+.008,Math.max(F,F+E*O),k,8,.6,!0);let z=F+E*O;i.box(P,D+.05,Math.min(z,z-E*.005),P+C,D+.056,Math.max(z,z-E*.005),k,8);for(let B=0;B<=4;B++)i.box(P+B*C/4-.002,D,Math.min(z,z-E*.004),P+B*C/4+.002,D+.055,Math.max(z,z-E*.004),k,8);if(T<a-2){let B=P+.03,Y=P+C-.03,[j,rt]=T%2?[B,Y]:[Y,B],ft=F+E*.03,K=F+E*.055;i.quad([[j,D,ft],[j,D,K],[rt,D+Me,K],[rt,D+Me,ft]],[0,1,0],[0,0,.1,0,.1,.1,0,.1],k,8),i.quad([[j,D,K],[j,D,ft],[rt,D+Me,ft],[rt,D+Me,K]],[0,-1,0],[0,0,.1,0,.1,.1,0,.1],k,8)}}return}let S=(b,_,f)=>{let d=0;for(let E=0;E<8;E++){let C=b-(E&1),D=_-(E>>1&1),O=f-(E>>2);if(C>=0&&D>=0&&O>=0&&C<r&&D<a&&O<l&&!zi(t,C,D,O)){d=1;break}}let w=n+b*de,T=m+_*Me,P=s+f*de;if(!d)return[w,T,P];let F=t.id*17;return[w+(hr(b+F,_,f)-.5)*.13,Math.max(m,T+(_?hr(b,_+F,f+5)-.5:0)*.1),P+(hr(b,_+9,f+F)-.5)*.13]};for(let b=0;b<a;b++)for(let _=0;_<l;_++)for(let f=0;f<r;f++)if(zi(t,f,b,_))for(let d=0;d<6;d++){let w=uh[d],T=f+w[0],P=b+w[1],F=_+w[2];if(zi(t,T,P,F)||P<0&&!t.y0)continue;let E=Ad[d].map(D=>S(f+D[0],b+D[1],_+D[2])),C=T<0||F<0||T>=r||F>=l;if(d===2&&P>=t.full)i.quad(E,w,E.flatMap(D=>[D[0],D[2]]),[.8,.78,.75],7);else if(d===2||d===3)i.quad(E,w,E.flatMap(D=>[D[0]/de,D[2]/de]),[1,1,1],Yx);else if(!C)i.quad(E,w,[0,0,1,0,1,1,0,1],[.35+hr(f+t.id,b,_),hr(b,_+t.id,f),hr(_,f,b+t.id)],qx,1.2);else{let D=d===4?f:d===5?r-1-f:d===0?l-1-_:_,O=(zi(t,f+(w[0]?0:1),b,_+(w[0]?1:0))?0:.12)+(zi(t,f,b+1,_)||b===a-1?0:.15),k=b+(t.lift||0);if(k===0)i.quad(E,w,v(u*4+D,1),[1,1,1],9,1.4-O);else{let z=u+D/4,B=g+(k-1)/8;i.quad(E,w,[z,B,z+.25,B,z+.25,B+.125,z,B+.125],o,c,1-O)}if(b===a-1&&a+(t.lift||0)>=t.full){let z=E[3],B=E[2],Y=.03,j=E[2][1];i.box(Math.min(z[0],B[0])-(w[0]<0?Y:0),j-.05,Math.min(z[2],B[2])-(w[2]<0?Y:0),Math.max(z[0],B[0])+(w[0]>0?Y:0)+.001,j+.055,Math.max(z[2],B[2])+(w[2]>0?Y:0)+.001,h,8,.6,!0)}}}}var Zx=()=>{let i=Xx(41),t=[],e=[],n=0;for(let s=-9;s<ki+9;s++)for(let r=-6;r<wi+6;r++){let a=r>=0&&s>=0&&r<wi&&s<ki,l=(r+.5)*oi-Sn,c=(s+.5)*li-bn,o=Math.hypot(l,c),u={cx:l,cz:c,list:[],inside:a};if(!(o>62)){for(let g of[0,1]){let p=0;for(;p<15;){let x=2+Math.floor(i()*3);15-p-x<2&&(x=15-p);let y=i(),A=5+Math.floor(i()**1.3*6);y>.8&&x>2&&(A=11+Math.floor(i()*8)),a||(A=Math.round(6+i()*10+(y>.7?12+i()*40:0)*Zt((o-18)/20)));let m=4,h=l-7.5*de+p*de,M=c+(g?0:-4*de),v=A>8?[2,3,5,6,1,2][Math.floor(i()*6)]:[0,1,2,3,4,0,1,4,5][Math.floor(i()*9)],S=.8+i()*.4,b=(i()-.5)*.1,_={id:n++,x:h,z:M,nx:x,ny:A,nz:m,full:A,l:v,col:[S*(1+b),S,S*(1-b)],a:Math.floor(i()*4)/4,s:Math.floor(i()*8)/8,row:Math.floor(i()*4),cells:null,hurt:!1,junk:[],block:u,front:g?1:-1,y0:0,fire:0};if(a){_.cells=new Uint8Array(x*A*m).fill(1);for(let f=0;f<2+i()*3;f++){let d=.08+i()*.22,w=.08+i()*.2;_.junk.push([h+.1+i()*(x*de-d-.2),M+.1+i()*(m*de-w-.2),d,w,.06+i()*.16])}i()<.45&&(_.fire=h+.1+i()*(x*de-.4))}u.list.push(_),p+=x}}(a?t:e).push(u)}}return{blocks:t,outer:e}};function Rd(i,t,e,n){let{blocks:s,outer:r}=Zx(),a=[],l=new Set,c=new vn;i.add(c);let o=0,u=0,g=t.solids,p=h=>{let M=new ha;for(let S of h.list)S.ny&&hh(M,S);let v=M.geo();h.mesh?(h.mesh.geometry.dispose(),h.mesh.geometry=v):(h.mesh=new we(v,e),h.mesh.matrixAutoUpdate=!1,c.add(h.mesh),g.add(h.mesh)),h.mesh.visible=M.k>0},x=()=>{u=o=0;for(let h of a)i.remove(h.m);a.length=0;for(let h of s){for(let M of h.list)M.ny=M.full,M.cells=new Uint8Array(M.nx*M.ny*M.nz).fill(1),M.hurt=!1,M.dead=!1,o+=M.cells.length;p(h)}t.dirty=!0};x();{let h={};for(let M of r){let v=Math.floor((Math.atan2(M.cx,M.cz)/Math.PI+1)*8)%16;(h[v]||=[]).push(M)}for(let M of Object.values(h)){let v=new ha;for(let b of M)for(let _ of b.list)hh(v,_,Math.hypot(b.cx,b.cz)>30);let S=new we(v.geo(),e);S.matrixAutoUpdate=!1,c.add(S),g.add(S)}}let y=(h,M,v)=>{let S=[],b=Math.floor((h-v+Sn)/oi),_=Math.floor((h+v+Sn)/oi),f=Math.floor((M-v+bn)/li),d=Math.floor((M+v+bn)/li);for(let w=Math.max(0,f);w<=Math.min(ki-1,d);w++)for(let T=Math.max(0,b);T<=Math.min(wi-1,_);T++)for(let P of s[w*wi+T].list)!P.dead&&h+v>P.x&&M+v>P.z&&h-v<P.x+P.nx*de&&M-v<P.z+P.nz*de&&S.push(P);return S};s.sort((h,M)=>h.cz-M.cz||h.cx-M.cx);let A=(h,M,v,S)=>q(h.x+(M+.5)*de,(h.y0||0)+(v+.5)*Me,h.z+(S+.5)*de),m={near:y,falls:a,blocks:s,top(h,M,v){let S=0;for(let b of y(h,M,.06)){let _=Math.floor((h-b.x)/de),f=Math.floor((M-b.z)/de);if(!(_<0||f<0||_>=b.nx||f>=b.nz)){for(let d=Math.min(b.ny-1,Math.floor(v/Me+.01)-1);d>=0;d--)if(zi(b,_,d,f)){S=Math.max(S,(d+1)*Me);break}}}return S},fresh:x,share:()=>u/o,solid(h,M=0,v=0){if(h.y>4.6||Math.abs(h.x)>Sn||Math.abs(h.z)>bn)return null;for(let S of y(h.x,h.z,M))if(!(h.y-M>S.ny*Me))for(let b=Math.max(0,Math.floor((h.z-M-S.z)/de));b<=Math.min(S.nz-1,Math.floor((h.z+M-S.z)/de));b++)for(let _=Math.max(0,Math.floor((h.x-M-S.x)/de));_<=Math.min(S.nx-1,Math.floor((h.x+M-S.x)/de));_++)for(let f=Math.max(v,Math.floor((h.y-M)/Me));f<=Math.min(S.ny-1,Math.floor((h.y+M)/Me));f++){if(!zi(S,_,f,b))continue;let d=Math.max(S.x+_*de-h.x,0,h.x-S.x-(_+1)*de),w=Math.max(S.z+b*de-h.z,0,h.z-S.z-(b+1)*de),T=Math.max(f*Me-h.y,0,h.y-(f+1)*Me);if(d*d+T*T+w*w<=M*M)return S}return null},hit(h,M,v,S){let b=0;for(let _ of y(h.x,h.z,M)){if(h.y-M>_.ny*Me)continue;let f=0;for(let d=0;d<_.ny;d++)for(let w=0;w<_.nz;w++)for(let T=0;T<_.nx;T++){if(!zi(_,T,d,w))continue;let P=Math.max(_.x+T*de-h.x,0,h.x-_.x-(T+1)*de),F=Math.max(_.z+w*de-h.z,0,h.z-_.z-(w+1)*de),E=Math.max(d*Me-h.y,0,h.y-(d+1)*Me);P*P+E*E+F*F>M*M||(_.cells[T+_.nx*(w+_.nz*d)]=0,f++,n.crumb(A(_,T,d,w),v,_,S))}f&&(u+=f,b+=f,_.hurt=!0,l.add(_.block),this.stand(_))}return b},stand(h){let{nx:M,ny:v,nz:S,cells:b}=h,_=M*S,f=new Uint8Array(b.length),d=[],w=v;for(let O=0;O<v;O++){let k=0;for(let z=0;z<_;z++)k+=b[O*_+z];if(k<_*.79){w=O;break}}for(let O=0;O<_;O++)b[O]&&(f[O]=1,d.push(O));for(;d.length;){let O=d.pop(),k=Math.floor(O/_),z=Math.floor(O%_/M),B=O%M;for(let[Y,j,rt]of uh){let ft=k+j;if(!(ft>w)&&zi(h,B+Y,ft,z+rt)){let K=B+Y+M*(z+rt+S*ft);f[K]||(f[K]=1,d.push(K))}}}let T=v,P=0;for(let O=0;O<b.length;O++)b[O]&&!f[O]&&(T=Math.min(T,Math.floor(O/_)),P++);if(!P)return this.trim(h);let F={...h,junk:[],hurt:!0,cells:new Uint8Array(_*(v-T)),ny:v-T,lift:T,full:v,y0:T*Me,src:h,v:0,tilt:0,ax:Math.random()-.5,az:Math.random()-.5,n:P},E=0,C=0,D=0;for(let O=0;O<_;O++)T&&!b[(T-1)*_+O]&&(E+=O%M-(M-1)/2,C+=Math.floor(O/M)-(S-1)/2,D++);D&&(F.ax+=C/D*.9,F.az-=E/D*.9);for(let O=T*_;O<b.length;O++)b[O]&&!f[O]&&(F.cells[O-T*_]=1,b[O]=0);if(u+=P,P<5){for(let O=0;O<F.cells.length;O++)F.cells[O]&&n.crumb(A(F,O%M,Math.floor(O/_),Math.floor(O%_/M)),q(),h);this.trim(h);return}this.trim(h),F.m=new we(new Pe,e),F.c=q(F.x+M*de/2,F.y0,F.z+S*de/2),this.shape(F),i.add(F.m),a.push(F),n.collapse(F,P)},shape(h){let M=new ha,v=h.x,S=h.z,b=h.y0;h.x=-h.nx*de/2,h.z=-h.nz*de/2,h.y0=1e-6,hh(M,h),h.x=v,h.z=S,h.y0=b,h.m.geometry.dispose(),h.m.geometry=M.geo()},trim(h){let M=h.nx*h.nz;for(;h.ny>0&&!h.cells.subarray((h.ny-1)*M,h.ny*M).some(v=>v);)h.ny--;h.ny||(h.dead=!0)},update(h){for(let M=a.length-1;M>=0;M--){let v=a[M],S=v.src,b=v.nx*v.nz,_=S.ny*Me;v.v+=1.9*h,v.y0-=v.v*h,v.tilt=Math.min(.3,v.tilt+h*(.05+v.v*.09));let f=Math.hypot(v.ax,v.az)||1;if(v.m.position.set(v.c.x,v.y0,v.c.z),v.m.rotation.set(v.ax/f*v.tilt,0,v.az/f*v.tilt),v.y0<_-Me*.5){for(let d=0;d<b;d++)v.cells[d]&&(d%v.nx===0||d%v.nx===v.nx-1||d<v.nx||d>=b-v.nx)&&n.crumb(q(v.x+(d%v.nx+.5)*de,Math.max(.06,_),v.z+(Math.floor(d/v.nx)+.5)*de),q((d%v.nx-(v.nx-1)/2)*.5,.5,(Math.floor(d/v.nx)-(v.nz-1)/2)*.5),S,!0);if(n.thud(q(v.c.x,_,v.c.z),v),v.cells=v.cells.slice(b),v.ny--,v.lift++,v.y0+=Me,v.v*=.62,S.ny){let d=S.ny-1;for(let w=0;w<b;w++)S.cells[d*b+w]&&(S.cells[d*b+w]=0,u++);S.hurt=!0,m.trim(S),l.add(S.block)}if(v.ny<=0||!v.cells.some(d=>d)){i.remove(v.m),v.m.geometry.dispose(),a.splice(M,1),n.down(v);continue}m.shape(v)}}if(l.size){let M=0;for(let v of l)if(p(v),l.delete(v),++M>1)break;t.dirty=!0}}};return m}var Le=(i,t)=>i+Math.random()*(t-i),ln=new qe,FM=new ce().makeScale(0,0,0),Cd=1/15,ua=q(),ur=q(),Ll=new Te,Rs=q(),dh=2.6,Jx=["taxi","cop","sedan","wagon","pick","amb","tank","gas","zep1"],Id=["#8d2f26","#2f4c6b","#3c4a3a","#c9c2b0","#23262b","#9a8a68","#6d7f8a","#5c2b3a","#dedbd2","#a55a2a"];function Pd(i,t,e,n){let r=`attribute vec4 tint; void main(){ vec3 p=position; float k=fract(tint.a), big=tint.a; if(big>.01){ vec3 s=sin(p.yzx*6.3+tint.r*9.)*cos(p.zxy*5.1+tint.g*7.); p.y*=1.-.62*big; p.y+=s.y*.1*big*step(.3,position.y); p.xz*=1.+.1*big; p+=s*.055*big; } vec4 w=instanceMatrix*vec4(p*${Cd.toFixed(5)},1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; if(big>.01) vN+=sin(position*3.7+tint.rgb*9.)*.28*big*length(instanceMatrix[0].xyz); vC=tint; vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,l=t.flat(r,"vec3 n=normalize(vN); vec3 t=texture2D(uR,vU).rgb; float m=smoothstep(.4,.7,texture2D(uM,vU).r); t=mix(t,t*vC.rgb*1.9,m); t*=1.-.35*vC.a; vec3 v=normalize(vP-uCam), r=reflect(v,n); float s=lit(vP+n*.02); c=day(t,n,s)*mix(.35,1.,smoothstep(0.,.045,vP.y)); float lum=dot(t,vec3(.33)), f=(.04+.5*pow(1.-max(0.,-dot(v,n)),4.))*(1.-.7*vC.a); vec3 sk=mix(uHaze*.8,vec3(.4,.46,.66),smoothstep(.0,.7,r.y)); sk=mix(vec3(.08,.07,.07),sk,smoothstep(-.05,.18,r.y)); sk+=vec3(20.,12.,6.)*pow(max(0.,dot(r,uSun)),160.)*s; c=mix(c,sk,f);",{u:{uR:{value:t.cars},uM:{value:t.paint}},side:Ve}),c=(w,T,P)=>{let F=new Ni(w,P,T);F.frustumCulled=!1,F.instanceMatrix.setUsage(Mi);let E=new Xn(new Float32Array(T*4),4);return E.setUsage(Mi),w.setAttribute("tint",E),F.count=0,i.add(F),{I:F,t:E}},o=w=>{let T=is(w),P=new Pe;return P.setAttribute("position",new Ce(T.pos,3)),P.setAttribute("normal",new Ce(T.nor,3)),P.setAttribute("uv",new Ce(T.uv,2)),P},u=Jx.map((w,T)=>[c(o(`${T<6?"car_":""}${w}_near`),26,l),c(o(`${T<6?"car_":""}${w}_far`),52,l)]),g=(()=>{let w=[],T=[],P=[],F=(C,D,O,k,z)=>{C.index&&(C=C.toNonIndexed()),C.computeVertexNormals();let B=C.attributes.position,Y=C.attributes.normal;for(let j=0;j<B.count;j++)w.push(B.getX(j)+D,B.getY(j)+O,B.getZ(j)+k),z?(ua.set(B.getX(j),B.getY(j)+.3,B.getZ(j)).normalize(),T.push(ua.x,ua.y,ua.z)):T.push(Y.getX(j),Y.getY(j),Y.getZ(j)),P.push(z,0)};F(new dn(.1,.17,3.4,6),0,1.7,0,0);for(let[C,D,O,k]of[[0,4.7,0,1.8],[.95,3.9,.5,1.3],[-.9,4.1,-.6,1.35]])F(new qr(k,1),C,D,O,1);let E=new Pe;return E.setAttribute("position",new _e(w,3)),E.setAttribute("normal",new _e(T,3)),E.setAttribute("uv",new _e(P,2)),E})(),p=c(g,170,t.flat(`attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position*${Cd.toFixed(5)},1.); if(uv.x>.5) w.xyz+=sin(uT*1.3+w.xyz*4.)*.004; vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=vec4(tint.rgb,uv.x); vU=position.xz+position.y*vec2(.7,1.3); gl_Position=projectionMatrix*viewMatrix*w; }`,"vec3 n=normalize(vN); float k=fract(sin(dot(floor(vU*6.),vec2(12.99,78.23)))*43758.5), j=fract(sin(dot(floor(vU*13.),vec2(39.3,11.1)))*24634.6); if(vC.a>.5&&k*.5+j*.6<.3) discard; vec3 t=vC.a>.5?vC.rgb*(.45+.9*j):vec3(.12,.085,.06); n=normalize(n+(vec3(k,j,k*j)-.5)*.9); c=day(t,n,mix(.35,1.,lit(vP+n*.05)))+t*uHaze*.25;",{side:Ve})),x=230,y=(()=>{let w=new ii(1,1,1,2,2,2).toNonIndexed(),T=w.attributes.position;for(let P=0;P<T.count;P++){let F=T.getX(P),E=T.getY(P),C=T.getZ(P),D=O=>{let k=Math.sin(F*12.9+E*78.2+C*37.7+O)*43758.5;return k-Math.floor(k)-.5};T.setXYZ(P,F+D(1)*.32,E+D(2)*.32,C+D(3)*.32)}return w.computeVertexNormals(),w})(),A=c(y,x,t.flat("attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position,1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=tint; vU=(abs(normal.y)>.6?position.xz:abs(normal.x)>.5?position.zy:position.xy)*.22+tint.xy; gl_Position=projectionMatrix*viewMatrix*w; }","vec3 n=normalize(vN); vec3 t=texture(uW,vec3(vU,vC.a)).rgb*mix(.6,1.1,vC.z); c=day(t,n,lit(vP+n*.02))*mix(.4,1.,smoothstep(0.,.05,vP.y));",{u:{uW:{value:t.wall}}})),m=[],h=0;{let w=t.flat("attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position*vec3(.3,.22,.26),1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=tint; vU=(abs(normal.y)>.6?position.xz:abs(normal.x)>.5?position.zy:position.xy)*.5+tint.xy; gl_Position=projectionMatrix*viewMatrix*w; }","vec3 n=normalize(vN); float k=step(.5,fract(sin(dot(floor(vU*2.+n.xy*2.),vec2(12.9,78.2)))*437.5)); vec3 t=texture(uW,vec3(vU,mix(10.,8.,k))).rgb; c=day(t,n,lit(vP+n*.02))*mix(.4,1.,smoothstep(0.,.05,vP.y));",{u:{uW:{value:t.wall}}}),T=y.clone(),P=y.clone();u.push([c(T,26,w),c(P,26,w)])}let M=[],v=[],S={cars:M,woods:v,bits:m,held:[null,null]},b=w=>w.rgb,_=w=>{w.ns?(w.p.x=-Sn+w.line*oi+w.dir*-.27,w.a=w.dir>0?0:Math.PI):(w.p.z=-bn+w.line*li+w.dir*.27,w.a=w.dir>0?Math.PI/2:-Math.PI/2)};S.fresh=()=>{M.length=v.length=0,m.length=0,h=0,A.I.count=0,S.held=[null,null];let w=T=>{let P=T.t??[0,2,3,4,2,0,3,2,4,1,5][Math.floor(Math.random()*11)];if(M.filter(E=>E.t===P).length>=26)return;let F=new jt(Id[Math.floor(Math.random()*Id.length)]);M.push({v:q(),w:q(),q:new Te,hurt:0,st:"drive",sp:0,...T,t:P,rgb:[F.r,F.g,F.b]})};for(let T=0;T<=wi;T++)for(let P=-bn+.4;P<bn;P+=Le(.8,1.8))w({ns:!0,line:T,dir:Math.random()<.5?1:-1,p:q(0,0,P),max:Le(.35,.7)});for(let T=0;T<=ki;T++)for(let P=-Sn+.4;P<Sn;P+=Le(.9,2.2))w({ns:!1,line:T,dir:Math.random()<.5?1:-1,p:q(P,0,0),max:Le(.35,.7)});for(let T of M)_(T);for(let T of e.blocks)for(let P of[-1,1])for(let F=-2.9;F<2.9;F+=.46)if(Math.random()<.3){w({st:"still",p:q(T.cx+F,0,T.cz+P*2.04)});let E=M[M.length-1];E.a=P>0?-Math.PI/2:Math.PI/2}for(let T of M)T.a===void 0&&_(T);[...e.blocks].sort(()=>Math.random()-.5).slice(0,20).forEach((P,F)=>{let E=F%2?1:-1,C=Le(-2.2,2.2);for(let D=M.length-1;D>=0;D--){let O=M[D];O.st==="still"&&Math.abs(O.p.x-P.cx-C)<.52&&Math.abs(O.p.z-P.cz-E*2.05)<.1&&M.splice(D,1)}w({t:7,st:"still",p:q(P.cx+C,0,P.cz+E*2.05),a:E>0?-Math.PI/2:Math.PI/2})});for(let T of e.blocks)for(let P of[-1,1])for(let F=-2.95;F<3;F+=.85)Math.random()<.55&&v.length<165&&v.push({p:q(T.cx+F+Le(-.1,.1),0,T.cz+P*1.82),a:Le(0,6),s:Le(.55,.95),rgb:[Le(.1,.26),Le(.17,.25),Le(.03,.06)],q:new Te,v:q(),w:q(),st:"still"})},S.crumb=(w,T,P,F)=>{let E=F?1:2;for(let C=0;C<E;C++){let D=m[h%x]||={p:q(),v:q(),w:q(),q:new Te};h++,D.p.copy(w).add(q(Le(-.12,.12),Le(-.06,.06),Le(-.12,.12))),D.v.copy(T).multiplyScalar(Le(.3,.75)).add(q(Le(-.5,.5),Le(.1,.9),Le(-.5,.5))),D.w.set(Le(-6,6),Le(-6,6),Le(-6,6));let O=Le(.05,.15);D.s=[O*Le(.8,1.7),O*Le(.4,.9),O*Le(.7,1.3)],D.c=[Math.random(),Math.random(),Math.random(),P.l<5&&P.l!==2&&Math.random()<.5?10:8],D.live=!0}};let f=(w,T)=>{w.hurt=Math.max(w.hurt,Zt(T*.22,.25,.8))};S.fling=(w,T)=>{(w.st==="drive"||w.st==="still"||w.st==="hunt")&&(w.q.setFromAxisAngle(Rs.set(0,1,0),w.a||0),w.p.y=Math.max(w.p.y,.03)),w.st="loose",w.v.copy(T),w.w.set(Le(-1,1),Le(-1,1),Le(-1,1)).multiplyScalar(2+T.length()*1.6),w.hot=0},S.find=(w,T,P=M)=>{let F=null,E=T;for(let C of P){if(C.gone||C.st==="held"||C.st==="sky")continue;let D=ua.copy(C.p).setY(C.p.y+.04).distanceTo(w);D<E&&(E=D,F=C)}return F},S.step=(w,T)=>w.hurt<.95?(w.hurt=1,w.st=w.st==="loose"?"loose":"wreck",w.a!==void 0&&w.st==="wreck"&&w.q.setFromAxisAngle(Rs.set(0,1,0),w.a),!0):!1;let d=0;return S.update=(w,T,P)=>{d++;for(let E=0;E<M.length;E++){let C=M[E];if(!C.gone){if(C.st==="drive"){let D=C.dir,O=C.ns?"z":"x",k=C.ns?bn:Sn,z=C.want??C.max;if((E+d)%6===0){z=C.max;let B=T.x-C.p.x,Y=T.z-C.p.z;(C.ns?Math.abs(B):Math.abs(Y))<.4&&(C.ns?Y:B)*D>-.1&&(C.ns?Y:B)*D<1.3&&(z=0);for(let j of M){if(j===C||j.gone||j.st==="held")continue;let rt=C.ns?j.p.x-C.p.x:j.p.z-C.p.z,ft=(j.p[O]-C.p[O])*D;Math.abs(rt)<.16&&ft>0&&ft<.55&&j.p.y<.3&&!(j.st==="drive"&&j.ns!==C.ns&&ft<.2)&&(z=Math.min(z,j.st==="drive"&&j.ns===C.ns&&ft>.42?j.sp:0))}C.want=z}C.sp+=Zt(z-C.sp,-w*2.2,w*.5),C.p[O]+=C.sp*D*w,C.p[O]*D>k&&(C.p[O]=-k*D)}else if(C.st==="loose"){C.v.y-=dh*w,C.v.multiplyScalar(1-w*.15),C.p.addScaledVector(C.v,w);let D=C.w.length();D>.01&&C.q.premultiply(Ll.setFromAxisAngle(Rs.copy(C.w).divideScalar(D),D*w));let O=C.v.length();if(O>.9&&!C.dud&&e.solid(ur.copy(C.p).setY(C.p.y+.04),.1)){if(f(C,O),P.crash(C,O,!0),C.thrown&&O>1.6){C.gone=!0;continue}C.v.multiplyScalar(-.25)}if(C.p.y<.02){if(C.p.y=.02,C.v.y<-.5&&(f(C,O),P.crash(C,O,!1),C.thrown&&O>2.2)){C.gone=!0;continue}if(C.v.y=Math.abs(C.v.y)*.28,C.v.x*=.7,C.v.z*=.7,C.w.multiplyScalar(.6),O<.35){C.st="wreck",C.thrown=!1,ur.set(0,1,0).applyQuaternion(C.q);let k=Math.abs(ur.y)>.5?q(0,Math.sign(ur.y),0):ur.clone().setY(0).normalize();C.q.premultiply(Ll.setFromUnitVectors(ur,k)),C.p.y=Math.abs(k.y)<.5?.06:k.y<0?.1*(1-C.hurt*.5):0}}(Math.abs(C.p.x)>60||Math.abs(C.p.z)>60)&&(C.gone=!0)}}}u.forEach(E=>E.forEach(C=>C.I.count=0));for(let E of M){if(E.gone)continue;let C=Math.hypot(E.p.x-T.x,E.p.z-T.z);if(C>26&&E.st!=="sky")continue;let D=u[E.t][C<3.2||E.st==="held"||E.st==="sky"?0:1],O=D.I.count;O>=D.I.instanceMatrix.count||(ln.position.copy(E.p),E.st==="drive"||E.st==="still"||E.st==="hunt"?ln.quaternion.setFromAxisAngle(Rs.set(0,1,0),E.a):ln.quaternion.copy(E.q),ln.scale.setScalar(1),ln.updateMatrix(),D.I.setMatrixAt(O,ln.matrix),D.t.setXYZW(O,...E.rgb,E.hurt),D.I.count++)}u.forEach(E=>E.forEach(C=>{C.I.visible=C.I.count>0,C.I.instanceMatrix.needsUpdate=C.t.needsUpdate=!0}));let F=0;for(let E of v)if(!E.gone){if(E.st==="loose"&&(E.v.y-=dh*w,E.p.addScaledVector(E.v,w),E.q.premultiply(Ll.setFromAxisAngle(Rs.copy(E.w).normalize(),E.w.length()*w)),E.p.y<-.4)){E.gone=!0;continue}Math.hypot(E.p.x-T.x,E.p.z-T.z)>11||(ln.position.copy(E.p),E.st==="loose"?ln.quaternion.copy(E.q):ln.quaternion.setFromAxisAngle(Rs.set(0,1,0),E.a),ln.scale.setScalar(E.s),ln.updateMatrix(),p.I.setMatrixAt(F,ln.matrix),p.t.setXYZW(F++,...E.rgb,1))}p.I.count=F,p.I.instanceMatrix.needsUpdate=p.t.needsUpdate=!0;for(let E=0;E<m.length;E++){let C=m[E];if(!C.live)continue;C.v.y-=dh*w,C.p.addScaledVector(C.v,w);let D=C.w.length();D>.01&&C.q.premultiply(Ll.setFromAxisAngle(Rs.copy(C.w).divideScalar(D),D*w));let O=C.s[1]*.35;C.p.y<O&&(C.p.y=O,C.v.y=Math.abs(C.v.y)*.2,C.v.x*=.6,C.v.z*=.6,C.w.multiplyScalar(.5),C.v.lengthSq()<.01&&(C.live=!1)),ln.position.copy(C.p),ln.quaternion.copy(C.q),ln.scale.set(...C.s),ln.updateMatrix(),A.I.setMatrixAt(E,ln.matrix),A.t.setXYZW(E,...C.c)}A.I.count=m.length,A.I.instanceMatrix.needsUpdate=A.t.needsUpdate=!0},S.add=w=>{let T={v:q(),w:q(),q:new Te,hurt:0,sp:0,rgb:[.5,.5,.5],...w};return M.push(T),T},S}var ss=(i,t)=>i+Math.random()*(t-i),Je=q(),Hi=q(),$x=new Te,Kx=q(0,1,0),da=(i,t)=>q(-Sn+i*oi,0,-bn+t*li);function Ld(i,t,e,n,s){let r={tanks:[],ship:null};r.clear=()=>{r.tanks.length=0,r.ship=null},r.tank=l=>{let c=[];for(let g=0;g<=wi;g++)for(let p=0;p<=ki;p++){let x=da(g,p),y=Math.hypot(x.x-l.x,x.z-l.z);y>6&&y<17&&!r.tanks.some(A=>A.p.distanceTo(x)<2)&&c.push([g,p])}if(!c.length)return null;let o=c[Math.floor(Math.random()*c.length)],u=t.add({t:6,st:"hunt",p:da(...o),a:ss(0,6),n:o,fire:ss(1.5,3)});return r.tanks.push(u),u},r.raise=l=>(r.ship=t.add({t:8,st:"sky",p:q(l.x+16,5.1,l.z-14),a:0,hp:6,drop:4,turn:Math.random()*6,y:0}),r.ship),r.strike=(l,c=1)=>{let o=r.ship;if(!o||o.hp<=0)return!1;Hi.set(0,0,1).applyQuaternion(o.q),Je.copy(l).sub(o.p),Je.y-=.4;let u=Zt(Je.dot(Hi),-1.8,1.8);return Je.addScaledVector(Hi,-u).length()>.56?!1:(o.hp-=c,o.hot=1.2,n.boom(l.clone(),1.1),Ft.smash(l),s.shipHit(o),o.hp<=0&&(o.v.set(0,.1,0).addScaledVector(Hi,.9),o.t0=0,s.shipDown(o)),!0)};let a=(l,c,o)=>{let u=(c-l.a)%(Math.PI*2);return u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2),l.a+=Zt(u,-o,o),Math.abs(u)};return r.update=(l,c,o)=>{for(let g=r.tanks.length-1;g>=0;g--){let p=r.tanks[g];if(p.gone||p.st!=="hunt"){p.scored||s.tank(p),r.tanks.splice(g,1);continue}p.fire-=l;let x=Math.hypot(c.x-p.p.x,c.z-p.p.z),y=x<4.6&&o;if(y)for(let A=1;A<9&&y;A++)i.solid(Je.copy(p.p).setY(.17).lerp(Hi.copy(c).setY(Math.max(.3,c.y-.25)),A/9))&&(y=!1);if(y){let A=a(p,Math.atan2(c.x-p.p.x,c.z-p.p.z),l*1.1);if(x>2.6&&p.p.addScaledVector(Je.set(Math.sin(p.a),0,Math.cos(p.a)),i.solid(Hi.copy(p.p).addScaledVector(Je,.5).setY(.1),.1)?0:l*.16),A<.12&&p.fire<0){p.fire=ss(3,4.6);let m=Je.set(Math.sin(p.a),0,Math.cos(p.a)).multiplyScalar(.3).add(p.p).setY(.17).clone(),h=c.clone().add(q(0,-.2,0)).sub(m).normalize().multiplyScalar(2.7);e.shell(m,h,p),n.boom(m,.35,h),Ft.cannon(m),p.p.addScaledVector(h,-.012)}p.to=null}else{if(!p.to){let h=null,M=1e9,v=[Math.round((p.p.x+Sn)/oi),Math.round((p.p.z+bn)/li)],S=da(...v);if(Math.hypot(S.x-p.p.x,S.z-p.p.z)>.3)h=v;else for(let[_,f]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=[v[0]+_,v[1]+f];if(d[0]<0||d[1]<0||d[0]>wi||d[1]>ki)continue;let w=da(...d),T=Math.hypot(w.x-c.x,w.z-c.z)+Math.random()*3;T<M&&(M=T,h=d)}p.to=h}let A=da(...p.to);Je.copy(A).sub(p.p).setY(0);let m=Je.length();m<.06?p.to=null:a(p,Math.atan2(Je.x,Je.z),l*1.6)<.3&&p.p.addScaledVector(Je.divideScalar(m),Math.min(m,l*.5))}for(let A of t.cars)A!==p&&!A.gone&&A.t<6&&A.hurt<.95&&A.p.y<.1&&(A.st==="drive"||A.st==="still")&&Math.hypot(A.p.x-p.p.x,A.p.z-p.p.z)<.27&&(t.step(A),A.p.distanceTo(c)<5&&Ft.crunch(A.p,.5))}let u=r.ship;if(u)if(u.hot=Math.max(0,(u.hot||0)-l),u.hp>0){u.turn+=l*.16,Je.set(c.x+Math.sin(u.turn)*3.1,5+Math.sin(u.turn*3)*.15+Math.max(0,c.y-3.2),c.z+Math.cos(u.turn)*3.1).sub(u.p);let g=Je.length();if(u.v.lerp(Je.multiplyScalar(Math.min(1.5,g*.5)/(g||1)),1-Math.exp(-l)),u.p.addScaledVector(u.v,l),u.v.lengthSq()>.001&&a(u,Math.atan2(u.v.x,u.v.z),l*.5),u.q.setFromAxisAngle(Kx,u.a),u.drop-=l,u.drop<0&&o&&Math.hypot(u.p.x-c.x,u.p.z-c.z)<4.6){u.drop=ss(2.4,3.6);let p=u.p.clone();p.y-=.1;let x=2.1,y=q((c.x-p.x)/x,(c.y-.2-p.y)/x+.5*1.1*x,(c.z-p.z)/x);e.shell(p,y,u,1.1),Ft.woosh(p)}(u.hp<4||u.hot>0)&&(u.y-=l)<0&&(u.y=.12,n.smoke(q(ss(-.2,.2),.5,ss(-1.3,1.3)).applyQuaternion(u.q).add(u.p),u.v,1.9))}else{if(u.t0+=l,u.v.y-=.36*l,u.p.addScaledVector(u.v,l),u.q.multiply($x.setFromAxisAngle(Je.set(1,0,.3).normalize(),l*.16)),u.hurt=Math.min(.5,u.t0*.12),(u.y-=l)<0){u.y=.13,Hi.set(0,.3,ss(-1.8,1.8)).applyQuaternion(u.q).add(u.p),n.boom(Hi.clone(),ss(.8,1.7));for(let g of[-1.6,-.8,0,.8,1.6])Je.set(0,.3,g).applyQuaternion(u.q).add(u.p),i.solid(Je,.4)&&(i.hit(Je.clone(),.5,u.v.clone().add(q(0,-.5,0)),!0),Ft.wall(Je,.8))}if(u.p.y<.1){u.gone=!0;for(let g of[-1.6,-.8,0,.8,1.6])s.big(Hi.set(0,.2,g).applyQuaternion(u.q).add(u.p).clone(),g);r.ship=null,s.shipEnd(u)}}},r}var mn=(i,t)=>i+Math.random()*(t-i),Ai=new qe,zn=q(),Dd=new Te,Nd=q(0,1,0),Ud=i=>i[Math.floor(Math.random()*i.length)],Qx=["#8d2f26","#2f4c6b","#3c4a3a","#c9c2b0","#23262b","#9a8a68","#a55a2a","#5c2b3a","#d8a23a","#4a6f7a"].map(i=>new jt(i));function Fd(i,t,e,n,s){let a=.06666666666666667,l=3.42,c=1.75,o=4*(l+c),u=[],g=[],p=[],x=E=>{let C=[],D=[],O=[];for(let[z,B,Y]of E){let j=z.index?z.toNonIndexed():z;C.push(...j.attributes.position.array),D.push(...j.attributes.normal.array);for(let rt=0;rt<j.attributes.position.count;rt++)O.push(B,Y)}let k=new Pe;return k.setAttribute("position",new _e(C,3)),k.setAttribute("normal",new _e(D,3)),k.setAttribute("uv",new _e(O,2)),k},y=(E,C,D)=>{let O=new Ni(E,D,C);O.frustumCulled=!1,O.instanceMatrix.setUsage(Mi);let k=new Xn(new Float32Array(C*4),4);return k.setUsage(Mi),E.setAttribute("tint",k),O.count=0,i.add(O),{I:O,t:k}},A=(E,C,D,O,k,z)=>[new dn(D,D*.75,O,4,1,!0).translate(E,C-O/2,0),k,z],m=x([[new dn(.21,.17,.62,7).scale(1,1,.62).translate(0,1.15,0),0,0],[new qn(.21,7,4).scale(1,.5,.62).translate(0,1.45,0),0,0],[new qn(.125,6,4).translate(0,1.66,.01),1,0],[new qn(.14,7,4,0,6.3,0,1.5).translate(0,1.68,-.015),3,0],A(-.1,.88,.085,.86,2,1),A(.1,.88,.085,.86,2,2),A(-.25,1.44,.055,.6,0,3),A(.25,1.44,.055,.6,0,4)]),h=y(m,130,t.flat(`attribute vec4 tint; void main(){ vec3 p=position, n=normal; float run=floor(tint.a), t=uT*(run>.5?15.:7.)+fract(tint.a)*40., a=0., y0=.88; if(uv.y>2.5) y0=1.44; if(uv.y>.5) a=sin(t+(uv.y==1.||uv.y==4.?0.:3.1416))*(run>.5?.95:.45); if(run>.5&&uv.y>2.5) a+=2.5; if(uv.y>.5){ float c=cos(a), s=sin(a); p.yz=vec2((p.y-y0)*c-p.z*s+y0,(p.y-y0)*s+p.z*c); n.yz=mat2(c,s,-s,c)*n.yz; } p.y+=abs(sin(t))*(run>.5?.1:.03); if(run>.5&&uv.y<2.5) p.z+=p.y*.13; vec4 w=instanceMatrix*vec4(p*${a.toFixed(5)},1.); vP=w.xyz; vN=mat3(instanceMatrix)*n; float h=fract(tint.a*7.3); vC=vec4(uv.x<.5?tint.rgb:uv.x<1.5?mix(vec3(.62,.36,.24),vec3(.22,.11,.07),step(.6,h)):uv.x<2.5?tint.bgr*.3+vec3(.03):vec3(.05,.03,.02)*(1.+h*3.),1.); vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,"vec3 n=normalize(vN); c=day(vC.rgb,n,lit(vP+n*.01));")),M=x([[new dn(.06,.11,6.2,6).translate(0,3.1,0),0,0],[new ii(1.5,.07,.07).translate(.7,6.2,0),0,0],[new ii(.6,.13,.26).translate(1.45,6.14,0),1,0],[new dn(.17,.2,.5,6).translate(0,.25,0),0,0]]),v=x([[new dn(.15,.18,.7,7).translate(0,.35,0),2,0],[new qn(.17,7,4,0,6.3,0,1.6).translate(0,.68,0),2,0],[new dn(.08,.08,.56,6).rotateZ(1.57).translate(0,.48,0),2,0]]),S=t.flat(`attribute vec4 tint; void main(){ vec4 w=instanceMatrix*vec4(position*${a.toFixed(5)},1.); vP=w.xyz; vN=mat3(instanceMatrix)*normal; vC=vec4(uv.x<.5?vec3(.05,.07,.06):uv.x<1.5?vec3(.5,.46,.36):vec3(.5,.06,.03),tint.a); vU=uv; gl_Position=projectionMatrix*viewMatrix*w; }`,"vec3 n=normalize(vN); c=day(vC.rgb,n,lit(vP+n*.02));"),b=y(M,150,S),_=y(v,40,S),f={P:u,lamps:g,taps:p},d=(E,C,D,O=0)=>{C=(C%o+o)%o;let k=2*l,z=2*c,B=l+O,Y=c+O;return C<k?D.set(E.cx-l+C,0,E.cz+Y):C<k+z?D.set(E.cx+B,0,E.cz+c-(C-k)):C<2*k+z?D.set(E.cx+l-(C-k-z),0,E.cz-Y):D.set(E.cx-B,0,E.cz-c+(C-2*k-z)),D},w=(E,C,D)=>{for(let O=0;O<12;O++){E.B=Ud(e.blocks),E.s=mn(0,o),d(E.B,E.s,E.p,E.off);let k=Math.hypot(E.p.x-C.x,E.p.z-C.z);if(k<9&&(D?k>.8:k>4.5))break}E.run=0,E.y=0};f.fresh=E=>{u.length=g.length=p.length=0;for(let C=0;C<95;C++){let D={p:q(),v:q(),off:mn(-.05,.06),dir:Math.random()<.5?1:-1,sp:mn(.07,.11),a:0,c:Ud(Qx),id:mn(.02,.98),calm:0};w(D,E,!0),u.push(D)}for(let C of e.blocks){for(let[D,O]of[[1.6,-Math.PI/2],[5.2,-Math.PI/2],[2*l+2*c+1.6,Math.PI/2],[2*l+2*c+5.2,Math.PI/2]])g.push({p:d(C,D,q(),.14),a:O,q:new Te,st:0,v:0});p.push({p:d(C,mn(.5,2*l-.5),q(),.12),a:mn(0,6),q:new Te,st:0,water:0})}},f.empty=(E,C=5)=>{if(E.fled)return;E.fled=!0;let D=0;for(let O of u){if(D>=C)break;if(O.run&&O.calm>1||O.seen)continue;let k=E.nx*de;O.p.set(E.x+mn(.1,k-.1),0,E.z+(E.front>0?E.nz*de+.06:-.06)),O.run=1,O.calm=mn(5,8),O.v.set(mn(-.5,.5),0,E.front),O.B=E.block,D++}D&&Ft.scream(zn.set(E.x,.2,E.z))};let T=(E,C)=>{E.st||(E.st=1,E.v=.4,E.ax=q(C.z,0,-C.x).normalize(),E.k=0,E.ax.lengthSq()||E.ax.set(1,0,0))};f.strike=(E,C,D)=>{let O=0;for(let k of g)!k.st&&Math.hypot(k.p.x-E.x,k.p.z-E.z)<C&&E.y<.5&&(T(k,D.lengthSq()?D:zn.copy(k.p).sub(E)),n.burst(q(k.p.x,.4,k.p.z),q(),null,12,.5),Ft.clang(k.p),O++);for(let k of p)!k.st&&E.y<.35&&Math.hypot(k.p.x-E.x,k.p.z-E.z)<C&&(k.st=1,k.water=11,k.v=q(D.x*.4+mn(-.4,.4),2.2,D.z*.4+mn(-.4,.4)),k.o=k.p.clone(),k.p=k.p.clone(),Ft.clang(k.p),Ft.spray(k.o),s(),O++);return O};let P=0,F=0;return f.update=(E,C,D)=>{P-=E;let O=0;for(let z=0;z<u.length;z++){let B=u[z],Y=B.p.x-C.x,j=B.p.z-C.z,rt=Math.hypot(Y,j)||.01;if(B.seen=rt<4.5,!B.run&&rt<2.1&&D&&(B.run=1,B.calm=mn(4,7),B.v.set(Y/rt,0,j/rt).applyAxisAngle(Nd,mn(-.5,.5)),rt<1.8&&O++),B.run){B.calm-=E,rt<1.6&&(B.calm=Math.max(B.calm,3),zn.set(Y/rt,0,j/rt),B.v.lerp(zn,Zt(E*(rt<.5?14:3)))),B.v.setY(0).normalize();let K=rt<.45?1.9:rt<1.2?.62:.42;zn.copy(B.p).addScaledVector(B.v,.12).setY(.08),e.solid(zn,.02)&&(!e.solid(zn.copy(B.p).setY(.08).add(q(B.v.x*.12,0,0)),.02)?B.v.set(Math.sign(B.v.x)||1,0,0):B.v.set(0,0,e.solid(zn.copy(B.p).setY(.08).add(q(0,0,B.v.z*.12)),.02)?-Math.sign(B.v.z)||1:Math.sign(B.v.z)||1)),B.p.addScaledVector(B.v,K*E);let Lt=(Math.atan2(B.v.x,B.v.z)-B.a)%6.2832;Lt>Math.PI&&(Lt-=6.2832),Lt<-Math.PI&&(Lt+=6.2832),B.a+=Lt*Zt(E*9),(B.calm<0&&rt>3.6||rt>10)&&w(B,C)}else{B.s+=B.dir*B.sp*E;let K=B.p.x,St=B.p.z;d(B.B,B.s,B.p,B.off),(B.p.x!==K||B.p.z!==St)&&(B.a=Math.atan2(B.p.x-K,B.p.z-St)),rt>11&&w(B,C)}let ft=h;Ai.position.copy(B.p),Ai.rotation.set(0,B.a,0),Ai.scale.setScalar(rt>11?0:1.12),Ai.updateMatrix(),ft.I.setMatrixAt(z,Ai.matrix),ft.t.setXYZW(z,B.c.r,B.c.g,B.c.b,B.run+B.id)}h.I.count=u.length,h.I.instanceMatrix.needsUpdate=h.t.needsUpdate=!0,O>1&&P<0&&(P=mn(2.5,5),Ft.scream(zn.set(C.x+mn(-1,1),.2,C.z+mn(-1,1))));let k=(z,B,Y)=>{let j=0;for(let rt of B)rt.st&&Y(rt),!(rt.gone||Math.hypot(rt.p.x-C.x,rt.p.z-C.z)>12)&&(Ai.position.copy(rt.p),Ai.quaternion.copy(rt.q).multiply(Dd.setFromAxisAngle(Nd,rt.a)),Ai.scale.setScalar(1),Ai.updateMatrix(),z.I.setMatrixAt(j++,Ai.matrix));z.I.count=j,z.I.instanceMatrix.needsUpdate=!0};k(b,g,z=>{z.k>=1.5||(z.v+=E*5,z.k=Math.min(1.5,z.k+z.v*E),z.q.setFromAxisAngle(z.ax,z.k),z.k>=1.5&&(zn.set(0,.4,0).applyQuaternion(z.q).add(z.p),n.burst(zn.clone(),q(),["#26282a"],18,.6),Ft.clang(zn)))}),k(_,p,z=>{z.gone||(z.v.y-=2.6*E,z.p.addScaledVector(z.v,E),z.q.multiply(Dd.setFromAxisAngle(zn.set(1,0,.4).normalize(),E*9)),z.p.y<-.05&&(z.gone=!0)),z.water>0&&(z.water-=E,(z.w=(z.w||0)-E)<0&&Math.hypot(z.o.x-C.x,z.o.z-C.z)<8&&(z.w=.09,n.water(z.o,Zt(z.water/3,.3,1))))})},f}var kn=i=>document.getElementById(i),ze=(i,t)=>i+Math.random()*(t-i),ke=new bl({antialias:!0,powerPreference:"high-performance"}),gn=new xs,Vi=new _n(74,innerWidth/innerHeight,.05,700),De=new vn;ke.toneMapping=Yn;ke.outputColorSpace=Xe;ke.setPixelRatio(Math.min(devicePixelRatio,1.5));ke.setSize(innerWidth,innerHeight);ke.xr.enabled=!0;ke.xr.setReferenceSpaceType("local-floor");ke.xr.setFoveation(1);ke.setClearColor("#c9a184");document.body.prepend(ke.domElement);gn.add(De);De.add(Vi);addEventListener("resize",()=>{ke.xr.isPresenting||(Vi.aspect=innerWidth/innerHeight,Vi.updateProjectionMatrix(),ke.setSize(innerWidth,innerHeight))});var Dl=[],dr=i=>{let t=String(i?.message||i).slice(0,300);if(Dl.length>3||Dl.includes(t))return;Dl.push(t),console.error(i);let e=document.getElementById("fault")||document.getElementById("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));e.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",e.textContent=Dl.join(" | ")};ke.debug.onShaderError=(i,t,e,n)=>dr("shader: "+(i.getShaderInfoLog(e)||"")+(i.getShaderInfoLog(n)||"")+(i.getProgramInfoLog(t)||""));ke.domElement.addEventListener("webglcontextlost",()=>dr("graphics memory lost"));addEventListener("error",i=>dr(i.error||i.message));addEventListener("unhandledrejection",i=>dr(i.reason));var Nl=(i,t,e)=>{let n=Object.assign(document.createElement("canvas"),{width:e,height:Math.round(e*t/i)}),s=n.getContext("2d"),r=new vs(n);r.colorSpace=Xe,r.anisotropy=4;let a=new we(new si(i,t),new wn({map:r,transparent:!0,side:Ve})),l="";return a.draw=(c,o)=>{c!==l&&(l=c,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n.width,n.height),s.direction="rtl",s.textAlign="center",s.textBaseline="middle",o(s,n.width,n.height),r.needsUpdate=!0)},a},Zn=(i,t)=>i.font=`${t}px Secular, sans-serif`,jx=(i,t,e)=>{i.fillStyle="#3a2c25",i.fillRect(0,0,t,e),i.fillStyle="#f0e2c6",i.fillRect(t*.02,t*.02,t*.96,e-t*.04)},t_=[[0,"\u05D2\u05D5\u05E8"],[3e3,"\u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05E6\u05E2\u05D9\u05E8\u05D4"],[9e3,"\u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05D6\u05D5\u05E2\u05DE\u05EA"],[2e4,"\u05D0\u05D9\u05DE\u05EA \u05D4\u05E9\u05DB\u05D5\u05E0\u05D4"],[4e4,"\u05DE\u05DC\u05DA \u05D4\u05E8\u05D7\u05D5\u05D1"],[8e4,"\u05DE\u05DC\u05DA \u05D4\u05E2\u05D9\u05E8"],[15e4,"\u05D0\u05D2\u05D3\u05D4"]],Ul=-.42,Od=1.62;(async()=>{await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]);let i=await vd(ke,gn,L=>kn("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.round(L*100)}%`),t=await yd(gn),e=await Md(gn,i),n,s,r,a,l=null,c=null,o={fury:0,rage:0,goal:null,alt:0,vy:0,boss:7e3,on:!1,score:0,best:+(localStorage.getItem("kong-best2")||0),hp:100,level:0,wait:0,chain:0,chainT:0,houses:0,cars:0,air:0,head:q(0,Od+Ul,0),t:0},u=Nl(.74,.44,740),g=Nl(.46,.17,736),p=Nl(1.2,.24,900);gn.add(u,g,p),g.renderOrder=7,g.material.depthTest=!1,p.visible=!1,p.renderOrder=8,p.material.depthTest=!1;let x=new we(new qn(.2,16,12),new an({uniforms:{a:{value:0},w:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,side:tn,vertexShader:"varying vec3 p; void main(){ p=(modelViewMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float a,w; varying vec3 p; void main(){ float e=1.-max(0.,-normalize(p).z), k=w*smoothstep(.2,.42,e), h=a*smoothstep(.02,.45,e); gl_FragColor=vec4(.55*h,.02*h,.01*h,1.)*1.; gl_FragColor.a=max(k,h); }"}));x.renderOrder=20,x.visible=!1,gn.add(x);let y=0,A=0,m=0,h=L=>{p.draw(L,(H,lt,Tt)=>{Zn(H,120);let qt=H.measureText(L).width;qt>lt*.92&&Zn(H,120*lt*.92/qt),H.lineJoin="round",H.lineWidth=16,H.strokeStyle="#2a1712",H.strokeText(L,lt/2,Tt/2),H.fillStyle="#ffe2ae",H.fillText(L,lt/2,Tt/2)}),A=1.8},M=()=>(ft.share()*100).toFixed(1)+"%",v=()=>u.draw([o.t,o.score,o.best].join(),(L,H,lt)=>{jx(L,H,lt),L.fillStyle="#3a2420",o.t?(Zn(L,96),L.fillText(o.score.toLocaleString("en"),H/2,lt*.17),Zn(L,38),L.fillStyle="#7a4a34",L.fillText("\u05D3\u05E8\u05D2\u05D4: "+t_.filter(Tt=>o.score>=Tt[0]).pop()[1],H/2,lt*.37),L.fillStyle="#3a2420",L.fillText(`\u05D1\u05EA\u05D9\u05DD ${o.houses} \xB7 \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA ${o.cars} \xB7 \u05DB\u05DC\u05D9 \u05D8\u05D9\u05E1 ${o.air}`,H/2,lt*.52),L.fillText(`\u05D4\u05E8\u05E1\u05EA ${M()} \u05DE\u05D4\u05E2\u05D9\u05E8 \xB7 \u05E9\u05D9\u05D0 ${o.best.toLocaleString("en")}`,H/2,lt*.62),Zn(L,44),L.fillStyle="#b0402a",L.fillText("\u05D0\u05D2\u05E8\u05D5\u05E3 \u05DC\u05E9\u05DC\u05D8, \u05D5\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD",H/2,lt*.84)):(Zn(L,80),L.fillText("\u05D4\u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05D1\u05E2\u05D9\u05E8",H/2,lt*.2),Zn(L,44),L.fillText("\u05EA\u05DF \u05D0\u05D2\u05E8\u05D5\u05E3 \u05DC\u05E9\u05DC\u05D8 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05EA\u05D7\u05D9\u05DC",H/2,lt*.43),Zn(L,29),L.fillStyle="#7a4a34",L.fillText("\u05D0\u05D7\u05D9\u05D6\u05D4: \u05EA\u05D5\u05E4\u05E1\u05D9\u05DD \u05D4\u05DB\u05D5\u05DC, \u05DE\u05D8\u05E4\u05E1\u05D9\u05DD, \u05D5\u05EA\u05D5\u05DC\u05E9\u05D9\u05DD \u05D7\u05EA\u05D9\u05DB\u05D5\u05EA \u05DE\u05E7\u05D9\u05E8",H/2,lt*.62),L.fillText("A \u05D0\u05D5 X: \u05E7\u05E4\u05D9\u05E6\u05D4 \xB7 \u05D4\u05D7\u05E5 \u05D4\u05D6\u05D4\u05D5\u05D1 \u05DE\u05E8\u05D0\u05D4 \u05DC\u05D0\u05DF",H/2,lt*.75),L.fillText("\u05DB\u05E9\u05D4\u05E4\u05E1 \u05D4\u05D6\u05D4\u05D5\u05D1 \u05DE\u05DC\u05D0: \u05EA\u05D5\u05E4\u05E4\u05D9\u05DD \u05E2\u05DC \u05D4\u05D7\u05D6\u05D4",H/2,lt*.88))}),S=()=>g.draw([o.score,Math.ceil(o.hp),o.houses,Math.round(o.fury*40),Math.ceil(o.rage),o.goal?.text,o.goal?.have].join(),(L,H,lt)=>{L.fillStyle="rgba(30,20,16,.72)",L.beginPath(),L.roundRect(4,4,H-8,lt-8,34),L.fill(),L.fillStyle="#ffe9c8",Zn(L,66),L.fillText(o.score.toLocaleString("en"),H*.7,lt*.2),Zn(L,44),L.fillText("\u05D1\u05EA\u05D9\u05DD "+o.houses,H*.27,lt*.2),o.goal&&(Zn(L,40),L.fillStyle="#ffd36a",L.fillText(o.goal.text+(o.goal.need>1?` (${o.goal.have}/${o.goal.need})`:""),H/2,lt*.46)),L.fillStyle="rgba(255,255,255,.18)",L.fillRect(H*.07,lt*.64,H*.86,lt*.1),L.fillRect(H*.07,lt*.8,H*.86,lt*.1);let Tt=o.rage>0?Math.min(1,o.rage/(pt.rage?20:12)):o.fury;L.fillStyle=o.rage>0?"#ff5a1e":"#ffb82e",L.fillRect(H*.07+H*.86*(1-Tt),lt*.8,H*.86*Tt,lt*.1),L.fillStyle=o.hp>35?"#86b84e":"#e2482c",L.fillRect(H*.07+H*.86*(1-o.hp/100),lt*.64,H*.86*o.hp/100,lt*.1)}),b=[0,1,2,3,4].map(()=>{let L=Nl(.5,.16,320);return L.visible=!1,L.renderOrder=7,L.material.depthTest=!1,L.t=0,gn.add(L),L}),_=0,f=(L,H)=>{if(!o.on||H<40)return;let lt=b[_++%b.length];lt.draw("+"+H,(Tt,qt,Re)=>{Zn(Tt,84),Tt.lineJoin="round",Tt.lineWidth=14,Tt.strokeStyle="#2a1712",Tt.direction="ltr",Tt.strokeText("+"+H,qt/2,Re/2),Tt.fillStyle="#ffd36a",Tt.fillText("+"+H,qt/2,Re/2)}),lt.position.copy(L),lt.position.y+=.15,lt.t=1.3},d=new wn({color:new jt(3.4,1.7,.25)}),w=new we((()=>{let L=new Ks;return L.moveTo(0,.05),L.lineTo(.032,.002),L.lineTo(.012,.002),L.lineTo(.012,-.04),L.lineTo(-.012,-.04),L.lineTo(-.012,.002),L.lineTo(-.032,.002),new Xr(L,{depth:.008,bevelEnabled:!1}).rotateX(-Math.PI/2)})(),d),T=new we(new Fr(.11,.24,4).rotateX(Math.PI),d);w.visible=T.visible=!1,w.renderOrder=8,gn.add(w,T);let P=q(),F=0,E=!1,C=()=>{let L=o.goal?.key,H=null,lt=1e9,Tt=(qt,Re,Cn)=>{let En=Math.hypot(qt-o.head.x,Cn-o.head.z);En<lt&&(lt=En,H=[qt,Re,Cn])};if(L==="gas")for(let qt of n.cars)qt.t===7&&!qt.gone&&!qt.lit&&Tt(qt.p.x,qt.p.y+.45,qt.p.z);else if(L==="tank"||L==="parry")for(let qt of r.tanks)Tt(qt.p.x,.5,qt.p.z);else if(L==="air"||L==="bull"||L==="catch")for(let qt of s.L)Tt(qt.p.x,qt.p.y+.4,qt.p.z);else if(L==="tap")for(let qt of a.taps)qt.st||Tt(qt.p.x,.35,qt.p.z);else if(L==="tower"||L==="roof")for(let qt of ft.blocks)for(let Re of qt.list)!Re.dead&&(L==="tower"?Re.full>=11&&Re.ny>1:Re.ny>=9&&Re.ny<14)&&Tt(Re.x+Re.nx*.2067,Re.ny*.24+.35,Re.z+Re.nz*.2067);E=!!H,H&&P.set(...H)},D=0,O=0,k=(L=.9)=>{O>0||(D=L,O=11)},z=(L,H,lt)=>{let Tt=ke.xr.getSession();if(Tt&&L)for(let qt of Tt.inputSources)qt.handedness===(L.left?"left":"right")&&qt.gamepad?.hapticActuators?.[0]?.pulse?.(H,lt)},B=(L,H)=>t.L.forEach(lt=>z(lt,L,H)),Y=(L,H=0)=>{o.on&&(o.score+=Math.round(L),o.rage<=0&&o.fury<1&&(o.fury=Math.min(1,o.fury+L/2600))===1&&(h("\u05EA\u05D5\u05E4\u05E3 \u05E2\u05DC \u05D4\u05D7\u05D6\u05D4!"),Ft.good()),o.hp=Math.min(100,o.hp+H))},j=L=>L.distanceTo(o.head),rt=0,ft=Rd(gn,i,i.mat,{crumb(L,H,lt,Tt){n?.crumb(L,H,lt,Tt),j(L)<14&&rt<7&&(rt++,e.dust(L,Tt?.9:.6,H)),Tt||Y(10,.3),j(L)<6&&a?.empty(lt.src||lt)},collapse(L,H){Ft.roar(L.c,Zt(H/60,.5,1.2)),o.heat=Math.min(1,(o.heat||0)+.3),H>100&&j(L.c)<5&&k()},thud(L,H){for(let lt=0;lt<5;lt++)e.dust(q(L.x+ze(-.5,.5)*H.nx*.5,Math.max(.1,L.y),L.z+ze(-.8,.8)),ze(1.2,1.9),q(ze(-1.5,1.5),.3,ze(-1.5,1.5)),lt*.05);Ft.wall(L,.9),j(L)<6&&B(.5,60)},down(L){L.src.scored||(L.src.scored=L.src.ny<2,L.src.scored&&(o.houses++,vt("house"),L.src.full>=11&&vt("tower"),Y(200+L.full*25,6),f(q(L.c.x,1,L.c.z),200+L.full*25),o.on&&(K(),h(o.chain>1?"\u05E8\u05E6\u05E3 "+o.chain:"\u05D1\u05E0\u05D9\u05D9\u05DF \u05E0\u05E4\u05DC"))));for(let H=0;H<6;H++)e.dust(q(L.c.x+ze(-1,1),.2,L.c.z+ze(-1,1)),2.2,q(ze(-2,2),.2,ze(-2,2)),H*.07);B(.8,160)}}),K=()=>{o.chain=o.chainT>0?o.chain+1:1,o.chainT=4,Y(40*(o.chain-1))};n=Pd(gn,i,ft,e),a=Fd(gn,i,ft,e,()=>{vt("tap"),Y(60)}),s=await wd(gn,e,i,ft);let St=[["cars","\u05DC\u05DE\u05E2\u05D5\u05DA 6 \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA",6],["house","\u05DC\u05D4\u05E4\u05D9\u05DC 3 \u05D1\u05EA\u05D9\u05DD",3],["tower","\u05DC\u05D4\u05E4\u05D9\u05DC \u05DE\u05D2\u05D3\u05DC \u05D2\u05D1\u05D5\u05D4",1],["air","\u05DC\u05D4\u05E4\u05D9\u05DC 3 \u05DB\u05DC\u05D9 \u05D8\u05D9\u05E1",3],["bull","\u05DC\u05D6\u05E8\u05D5\u05E7 \u05DE\u05DB\u05D5\u05E0\u05D9\u05EA \u05E2\u05DC \u05DB\u05DC\u05D9 \u05D8\u05D9\u05E1",1],["tank","\u05DC\u05E8\u05E1\u05E7 2 \u05D8\u05E0\u05E7\u05D9\u05DD",2],["gas","\u05DC\u05E4\u05D5\u05E6\u05E5 2 \u05DE\u05DB\u05DC\u05D9\u05D5\u05EA \u05D3\u05DC\u05E7",2],["roof","\u05DC\u05D8\u05E4\u05E1 \u05DC\u05D2\u05D2 \u05D2\u05D1\u05D5\u05D4",1],["slam","\u05DC\u05E7\u05E4\u05D5\u05E5 \u05DE\u05D2\u05D2 \u05DC\u05E8\u05D7\u05D5\u05D1",1],["parry","\u05DC\u05D4\u05D7\u05D6\u05D9\u05E8 \u05E4\u05D2\u05D6 \u05D1\u05D0\u05D2\u05E8\u05D5\u05E3",1],["catch","\u05DC\u05EA\u05E4\u05D5\u05E1 \u05DE\u05D8\u05D5\u05E1 \u05D0\u05D5 \u05DE\u05E1\u05D5\u05E7 \u05D1\u05D9\u05D3",1],["rip","\u05DC\u05EA\u05DC\u05D5\u05E9 \u05D7\u05EA\u05D9\u05DB\u05D4 \u05DE\u05D1\u05E0\u05D9\u05D9\u05DF",1],["tap","\u05DC\u05E9\u05D1\u05D5\u05E8 3 \u05D1\u05E8\u05D6\u05D9 \u05DB\u05D9\u05D1\u05D5\u05D9",3]],Lt="",Vt=()=>{let L=St.filter(lt=>lt[0]!==Lt&&(o.t>60||!["tank","parry","air","bull","catch","slam"].includes(lt[0]))),H=L[Math.floor(Math.random()*L.length)];Lt=H[0],o.goal={key:H[0],text:H[1],need:H[2],have:0}},vt=L=>{let H=o.goal;if(!(!o.on||!H||H.key!==L||H.have>=H.need)&&++H.have===H.need){o.goal=null,o.pause=2.5,o.tasks=(o.tasks||0)+1,Y(750,30),o.rage<=0&&(o.fury=Math.min(1,o.fury+.35));let lt=At.find(Tt=>!pt[Tt[0]]);lt?(pt[lt[0]]=!0,h(lt[1])):h("\u05DE\u05E9\u05D9\u05DE\u05D4 \u05D4\u05D5\u05E9\u05DC\u05DE\u05D4! +750"),Ft.good(),k(.6)}},Gt=(L,H=1,lt=q())=>{e.boom(L,H,lt),e.burst(L,lt,["#33302c","#6a6a68","#8d2f26"],20,.7)},ge=(L,H)=>{if(!(L.scored||L.t===9)){if(L.scored=!0,L.t===6){vt("tank"),Y(400,8),f(L.p,400),o.on&&h("\u05D8\u05E0\u05E7!"),Gt(L.p.clone().setY(L.p.y+.1),1.1);return}if(L.t===7)return ie(L,.02);o.cars++,vt("cars"),Y(H,2),f(L.p,H)}},Wt=[],ie=(L,H)=>{L.lit||(L.lit=!0,L.scored=!0,Wt.push([L,H]))},ae=(L,H,lt=1)=>{pt.quake&&(H*=1.45,lt*=1.2);for(let Tt=0;Tt<9;Tt++){let qt=Tt/9*6.283;e.dust(q(L.x+Math.sin(qt)*H*.4,L.y+.05,L.z+Math.cos(qt)*H*.4),1.1*lt,q(Math.sin(qt)*4,.3,Math.cos(qt)*4))}Ft.step(L,1.3),Ft.wall(L,.5),B(1,140),a.strike(L,H*.7,q());for(let Tt of n.cars){if(Tt.gone||Tt.st==="held"||Tt.st==="sky"||Math.abs(Tt.p.y-L.y)>.6)continue;let qt=Math.hypot(Tt.p.x-L.x,Tt.p.z-L.z);if(qt>H)continue;let Re=1-qt/H;Tt.t===6&&Re<.3||(n.fling(Tt,q((Tt.p.x-L.x)/(qt+.1),0,(Tt.p.z-L.z)/(qt+.1)).multiplyScalar(1.6*lt*(.4+Re)).add(q(0,.9+1.5*Re*lt,0))),Tt.hurt=Math.max(Tt.hurt,.35),ge(Tt,50))}for(let Tt of n.woods)Tt.st==="still"&&Math.hypot(Tt.p.x-L.x,Tt.p.z-L.z)<H&&(Tt.st="loose",Tt.q.setFromAxisAngle(q(0,1,0),Tt.a),Tt.v.set((Tt.p.x-L.x)*1.5,1.6,(Tt.p.z-L.z)*1.5),Tt.w.set(ze(-4,4),0,ze(-4,4)))},ot=L=>{L.gone=!0;let H=L.p.clone().setY(Math.max(.1,L.p.y+.1));o.cars++,vt("gas"),Y(300,5),f(H,300);for(let lt=0;lt<3;lt++)e.boom(q(ze(-.3,.3),.15+lt*.22,ze(-.3,.3)).add(H),2.3-lt*.35,q(0,1.4,0));e.burst(H,q(0,1.5,0),["#33302c","#a8a8a6","#8d2f26"],34,1.4),Ft.smash(H,1.2),Ft.fall(H,0),ft.hit(H.clone().setY(.4),.72,q(0,1.2,0)),ae(H,1.5,1.1);for(let lt of n.cars)lt.t===7&&!lt.gone&&lt.p.distanceTo(H)<2.4&&ie(lt,.35);for(let lt=s.L.length-1;lt>=0;lt--)s.L[lt].p.distanceTo(H)<1.5&&s.smash(lt,s.L[lt].p.clone(),q(0,3,0),G,null);H.distanceTo(o.head)<1.2&&o.on&&(y=.7,o.hp-=4)},At=[["fist","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05D0\u05D2\u05E8\u05D5\u05E3 \u05E2\u05E0\u05E7"],["jump","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05E7\u05E4\u05D9\u05E6\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05D1\u05D0\u05D5\u05D5\u05D9\u05E8"],["quake","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05DE\u05DB\u05EA \u05E7\u05E8\u05E7\u05E2 \u05D0\u05D3\u05D9\u05E8\u05D4"],["throw","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05D6\u05E8\u05D9\u05E7\u05D4 \u05DE\u05EA\u05E4\u05D5\u05E6\u05E6\u05EA"],["rage","\u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9: \u05D6\u05E2\u05DD \u05D0\u05E8\u05D5\u05DA"]],pt={},Nt=!1,Rt=(L,H)=>{let lt=ft.solid(H,.17),Tt=q().copy(o.head).sub(H).setY(.2).normalize().multiplyScalar(.6);if(!lt||!ft.hit(H,.13,Tt))return!1;let qt=n.cars.filter(Cn=>Cn.t===9&&!Cn.gone&&Cn.st!=="held");qt.length>9&&(qt[0].gone=!0);let Re=n.add({t:9,st:"loose",p:L.pos.clone(),a:0,rgb:[Math.random(),Math.random(),.5]});return R(L,Re),Re.scored=!0,Ft.wall(H,.9),e.dust(H.clone(),.9),z(L,1,180),vt("rip"),Y(80),f(H,80),!0},te={crash(L,H,lt){if(L.t===9){if(H>1.3){for(let Tt=0;Tt<4;Tt++)n.crumb(L.p,L.v.clone().multiplyScalar(.3),{l:0});e.dust(L.p.clone(),1.3),Ft.wall(L.p,.8),lt&&ft.hit(L.p,L.thrown?.5:.2,L.v.clone().multiplyScalar(.5)),L.thrown&&pt.throw&&ae(L.p.clone().setY(0),1.2,1),L.thrown&&(L.gone=!0)}return}if(L.t===7)return ie(L,.02);Ft.crunch(L.p,Zt(H*.4,.4,1.2)),e.burst(L.p,L.v,["#26282a","#9aa0a2"],12,.6),ge(L,50),L.thrown&&H>1.6?(Gt(L.p.clone().setY(L.p.y+.08),.8),Ft.smash(L.p,.7),pt.throw&&(e.boom(L.p.clone(),1.8),ae(L.p.clone().setY(0),1.3,1)),lt&&(ft.hit(L.p,pt.throw?.62:.34,L.v.clone().multiplyScalar(.5)),Ft.wall(L.p,.8))):lt&&H>2&&ft.hit(L.p,.16,L.v.clone().multiplyScalar(.4))}},Ht=()=>{De.position.set(-Sn+2*oi,Ul,-bn+4*li+.2),De.rotation.y=0,o.alt=o.vy=0,l=c=null;for(let L of t.L)L.climb=null},he=q(),ue=()=>{s.clear(),r.clear(),Wt.length=0;for(let L of[0,1])n.held[L]&&Z(t.L[L],q());for(let L of t.L)L.craft&&gn.remove(L.craft.g),L.craft=null;if(o.t){ft.fresh(),n.fresh();for(let L of ft.blocks)for(let H of L.list)H.scored=H.fled=!1;a.fresh(o.head)}Object.assign(o,{on:!0,score:0,hp:100,level:0,wait:14,chain:0,chainT:0,houses:0,cars:0,air:0,t:.01,fury:0,rage:0,boss:7e3,tasks:0,tankT:6,heat:0});for(let L in pt)delete pt[L];Vt(),u.visible=!1,S(),h("\u05DC\u05D4\u05E8\u05D5\u05E1!"),Ft.drum()},ve=()=>{o.on=!1,s.clear(),o.goal=null,o.rage=0;for(let L of r.tanks)L.gone=!0;r.ship&&(r.ship.gone=!0),r.clear(),o.score>o.best&&(o.best=o.score,localStorage.setItem("kong-best2",o.best)),Ft.end(),v(),u.visible=!0,u.position.y=3,o.lock=1.5,h("\u05E0\u05D2\u05DE\u05E8")};for(let L of t.L)L.hair.geometry.setDrawRange(0,Math.floor(L.hair.geometry.index.count/3*.65)*3);Ht(),n.fresh(),a.fresh(o.head);let G={kill(L,H,lt){o.air++,vt("air"),K(),Y(L.kind==="heli"?400:300,8),f(L.p,L.kind==="heli"?400:300),o.heat=Math.min(1,(o.heat||0)+.25),o.on&&h(L.kind==="heli"?"\u05DE\u05E1\u05D5\u05E7!":"\u05DE\u05D8\u05D5\u05E1!"),z(H,1,130)},away(){},into(L){ft.hit(L.p,.3,L.v.clone().multiplyScalar(.4)),Ft.wall(L.p)},wreck(L,H){ft.hit(L,.3,H.clone().multiplyScalar(.4));let lt=n.find(L,.4);lt&&(n.fling(lt,q(ze(-1,1),1.6,ze(-1,1))),lt.hurt=.8,ge(lt,50))},block(L){z(L,.35,30)},touch(L){z(L,.4,40)},hurt(){o.on&&(o.hp-=3+Math.min(5,o.level*.25),y=1,Ft.hurt(),B(.5,60))}};Object.assign(G,{shell(L,H){e.boom(L.clone(),.8),Ft.smash(L,.6),(H.back||L.distanceTo(o.head)>.9)&&ft.hit(L,.3,H.v.clone().multiplyScalar(.3))},strike(L){if(r.strike(L,2))return!0;for(let lt=s.L.length-1;lt>=0;lt--)if(s.L[lt].p.distanceTo(L)<.38)return s.smash(lt,L.clone(),q(0,2,0),G,null),!0;let H=n.find(L,.3);return H&&H.t!==7?(n.fling(H,q(ze(-1,1),2.2,ze(-1,1))),H.hurt=.9,ge(H,60),!0):H?(ie(H,.02),!0):!1},parry(L){vt("parry"),Y(100),o.on&&h("\u05D4\u05D7\u05D6\u05E8\u05EA!"),Ft.smash(L.knuckle,.6),z(L,1,120)},crashed(L){ft.hit(L.p,.55,L.v.clone().multiplyScalar(.4)),Gt(L.p.clone(),1.5),Ft.smash(L.p),Ft.wall(L.p);let H=n.find(L.p,.5);H&&(n.fling(H,q(ze(-1,1),1.8,ze(-1,1))),ge(H,50)),G.kill(L,null,0),r.strike(L.p,2)}});{let L=G.hurt;G.hurt=H=>{L(),H?.big&&o.on&&(o.hp-=6,G.shell(H.p,H))}}r=Ld(ft,n,s,e,{tank(L){ge(L,0)},shipHit(L){Y(250,3),L.hp>0&&o.on&&h("\u05E4\u05D2\u05D9\u05E2\u05D4! \u05E0\u05E9\u05D0\u05E8\u05D5 "+Math.max(1,Math.ceil(L.hp))),B(.6,90)},shipDown(){O=0,k(1.4),h("\u05D4\u05D9\u05D0 \u05E0\u05D5\u05E4\u05DC\u05EA!"),Ft.howl()},big(L){for(let H=0;H<2;H++)e.boom(L.clone().add(q(ze(-.3,.3),H*.3,ze(-.3,.3))),2.4,q(0,1.5,0));ft.hit(L,.8,q(0,1.5,0)),Ft.fall(L,Math.random()*.3)},shipEnd(L){ae(L.p.clone().setY(0),3,1.3),Y(3e3,60),o.fury=1,o.boss=o.score+12e3,h("\u05E1\u05E4\u05D9\u05E0\u05EA \u05D4\u05D0\u05D5\u05D5\u05D9\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4! +3000"),Ft.good()}});let Fe=()=>{if(!(!o.on||o.fury<1||o.rage>0)){o.rage=pt.rage?20:12,o.fury=0,o.hp=100,Ft.howl(),h("\u05D6\u05E2\u05DD!"),ae(q(o.head.x,o.alt,o.head.z),2.8,1.5);for(let L=s.L.length-1;L>=0;L--)s.L[L].p.distanceTo(o.head)<2.6&&s.smash(L,s.L[L].p.clone(),s.L[L].p.clone().sub(o.head).normalize().multiplyScalar(4),G,null)}},le=()=>{if(!o.ground&&!c&&pt.jump&&!Nt){Nt=!0,o.vy=3.1,Ft.woosh(o.head),e.dust(q(o.head.x,o.alt,o.head.z),.8);return}o.ground&&(Nt=!1,o.vy=3.1,o.ground=!1,Ft.woosh(o.head))},Ae=[0,1].map(L=>{let H=ke.xr.getControllerGrip(L);return H.addEventListener("connected",lt=>{H.userData.side=lt.data.handedness,H.userData.src=lt.data}),H.addEventListener("disconnected",()=>{H.userData.side=null,H.userData.src=null}),De.add(H),H}),mt={},Qt={yaw:0,pitch:-.12,punch:[0,0],on:!1,gT:0};addEventListener("mousemove",L=>{Qt.on&&document.pointerLockElement&&(Qt.yaw-=L.movementX*.0022,Qt.pitch=Zt(Qt.pitch-L.movementY*.0022,-1.3,1.2))});let Yt=L=>{if(Qt.on){if(t.L[L].craft)return N(t.L[L],q(0,.1,-1).applyQuaternion(nt).multiplyScalar(6));if(n.held[L])return Z(t.L[L],q(0,.12,-1).applyQuaternion(nt).multiplyScalar(5.5));Qt.punch[L]<=0&&(Qt.punch[L]=1)}};ke.domElement.addEventListener("mousedown",L=>{Qt.on&&!document.pointerLockElement&&ke.domElement.requestPointerLock?.()?.catch?.(()=>{}),Yt(L.button===2?1:0)}),addEventListener("contextmenu",L=>L.preventDefault()),addEventListener("keydown",L=>{if(mt[L.code]=!0,L.code==="KeyQ"&&Qt.on&&Fe(),L.code==="KeyE"&&Qt.on){let H=n.held[1]||t.L[1].craft?0:1,lt=s.grab(at.set(0,0,-.9).applyQuaternion(nt).add(o.head),1);if(lt)return Jt(t.L[H],lt);let Tt=n.find(q(0,-.75,-.7).applyEuler(new Tn(0,Qt.yaw,0)).add(o.head),.8);if(n.held[H])return;if(Tt)R(t.L[H],Tt);else for(let qt=1;qt<7;qt++)if(ft.solid(at.set(0,0,-.2*qt).applyQuaternion(nt).add(o.head),.08)){Rt(t.L[H],at.clone());break}}}),addEventListener("keyup",L=>{mt[L.code]=!1}),addEventListener("blur",()=>{for(let L in mt)mt[L]=!1});let Jt=(L,H)=>{L.craft=H,H.hq=L.quat.clone().invert().multiply(H.g.quaternion),Ft.crunch(L.pos),z(L,1,120),vt("catch"),h(H.kind==="heli"?"\u05EA\u05E4\u05E1\u05EA \u05DE\u05E1\u05D5\u05E7!":"\u05EA\u05E4\u05E1\u05EA \u05DE\u05D8\u05D5\u05E1!")},N=(L,H)=>{let lt=L.craft;L.craft=null,s.hurl(lt,H),Ft.woosh(L.pos)},R=(L,H)=>{n.held[L.left?0:1]=H,(H.st==="drive"||H.st==="still")&&H.q.setFromAxisAngle(q(0,1,0),H.a),H.st="held",H.hq=L.quat.clone().invert().multiply(H.q),H.hurt=Math.max(H.hurt,.12),Ft.crunch(L.pos,.5),z(L,.7,60)},Z=(L,H)=>{let lt=L.left?0:1,Tt=n.held[lt];Tt&&(n.held[lt]=null,n.fling(Tt,H),Tt.thrown=H.length()>1.2,Tt.thrown&&Ft.woosh(L.pos))},dt=new Tn,nt=new Te,bt=new Te,at=q(),it=q(),et=q(),Et=q(),It=q(),V=q(),tt=q(),ht=q(),xt=q(),yt=q(),Mt=q(),Xt=0,ut=0,ee=0,zt=0,Ct=0,se=0,He=!1,xn=0,Cs=1,Hn=0,fr=q(),rs=0,as=0,Vn={},os=1,fa=new URLSearchParams(location.search).has("fps"),Jn=()=>{De.updateMatrixWorld(!0),o.head.copy(Vi.position).applyMatrix4(De.matrixWorld),nt.copy(De.quaternion).multiply(Vi.quaternion)},ci=(L,H)=>Math.abs(L)<Sn+.3&&Math.abs(H)<bn+.3&&!ft.solid(yt.set(L,o.alt+.52,H),.2,Math.floor((o.alt+.02)/.24)+2)&&!ft.solid(yt.set(L,o.alt+1,H),.2,Math.floor((o.alt+.02)/.24)+2),pa=L=>{Jn(),at.copy(o.head),De.rotation.y+=L,Jn(),De.position.x+=at.x-o.head.x,De.position.z+=at.z-o.head.z;for(let H of t.L)H.hist.length=0};function pr(L){let H=Zt((L-ut)/1e3||.014,.001,.05),lt=L-ut;ut=L,Xt+=H,rt=0;let Tt=ke.xr.isPresenting;if(Tt&&lt<200){if(ee=Bn(ee,lt,.01),ee>15.2&&Xt>6&&zt<2){zt++,ee=13;for(let U of t.L)U.hair.geometry.setDrawRange(0,Math.floor(U.hair.geometry.index.count/3*.65/2**zt)*3)}Ct++,(se+=lt)>1e3&&(o.fps=Math.round(Ct/se*1e3),Ct=se=0,fa&&h(o.fps+" / "+zt))}let qt=0,Re=0,Cn=0;if(Tt){for(let U of Ae){let st=U.userData.src?.gamepad?.axes;if(!st)continue;let ct=st[2]||0,gt=st[3]||0;U.userData.side==="left"?(qt=ct,Re=gt):Cn=ct}Math.abs(Cn)>.6?He||(pa(-Math.sign(Cn)*Math.PI/6),He=!0):Math.abs(Cn)<.3&&(He=!1)}else Vi.position.set(0,Od,0),Vi.rotation.set(Qt.pitch,0,0),De.rotation.y=Qt.yaw,qt=(mt.KeyD||mt.ArrowRight?1:0)-(mt.KeyA||mt.ArrowLeft?1:0),Re=(mt.KeyS||mt.ArrowDown?1:0)-(mt.KeyW||mt.ArrowUp?1:0);for(let U of Tt?Ae:[]){let st=U.userData.src?.gamepad?.buttons;if(!st)continue;let ct=U.userData.side,gt=!!st[4]?.pressed,Dt=!!st[5]?.pressed;gt&&!Vn[ct+"a"]&&le(),Dt&&!Vn[ct+"b"]&&Fe(),Vn[ct+"a"]=gt,Vn[ct+"b"]=Dt}{Jn();let U=!1;if(!Tt&&mt.Space&&(at.set(0,0,-1).applyAxisAngle(q(0,1,0),Qt.yaw).multiplyScalar(.42).add(o.head).setY(o.alt+.6),ft.solid(at,.1)?(U=!0,o.vy=1.5):le()),l){let st=l.t,ct=Math.min(1,st+H/.5),gt=kt=>kt*kt*(3-2*kt),Dt=gt(Zt(ct*2-1))-gt(Zt(st*2-1));l.t=ct,o.alt=Bn(l.y0,l.y1+.02,gt(Math.min(1,ct*1.6))),De.position.x+=l.x*Dt,De.position.z+=l.z*Dt,o.vy=0,Hn=o.alt,o.ground=!1,qt=Re=0,ct>=1&&(l=null),Jn(),xt.copy(o.head)}else if(c)o.vy=0,Hn=o.alt,o.ground=!1;else{let st=ft.top(o.head.x,o.head.z,o.alt+.55);if(o.alt<.3&&st<=.5&&(st=0),o.alt>st+.012||o.vy>0){if(U||(o.vy-=4.8*H),o.alt+=o.vy*H,Hn=Math.max(Hn,o.alt),o.ground=!1,o.vy<=0&&o.alt<=st){let ct=Hn-st,gt=-o.vy;if(o.alt=st,o.vy=0,o.ground=!0,fr.set(0,0,0),ct>.55){let Dt=q(o.head.x,st,o.head.z);ae(Dt,Zt(.6+ct*.55,.7,2.6),Zt(.5+ct*.3,.6,1.5)),st>0&&ct>.9&&ft.hit(Dt,.5,q(0,1,0)),ct>1.5&&(vt("slam"),Y(200),h("\u05E0\u05D7\u05D9\u05EA\u05D4!"))}else gt>.5&&Ft.step(q(o.head.x,st,o.head.z));Hn=st}}else o.alt=Math.min(st,o.alt+H*3.2),o.alt>st&&(o.alt=st),o.ground=!0,o.vy=0,Hn=o.alt,st>2.1&&vt("roof")}De.position.y=Ul+o.alt,c&&(qt=Re=0)}Jn(),et.set(0,0,-1).applyQuaternion(nt);let En=Math.atan2(-et.x,-et.z),I=Math.hypot(qt,Re);ht.set(0,0,0),I>.15&&ht.set(qt,0,Re).multiplyScalar(Math.min(1,I)/I*(o.rage>0?2.1:1.6)).applyAxisAngle(q(0,1,0),En),!o.ground&&!c&&ht.add(fr),tt.lerp(ht,1-Math.exp(-H*9));let W=De.position.x,Q=De.position.z;if(tt.lengthSq()>1e-4){let U=o.head.x,st=o.head.z,ct=!ci(U,st),gt=U+tt.x*H,Dt=st+tt.z*H;(ci(gt,st)||ct)&&(De.position.x+=tt.x*H),(ci(De.position.x-W+U,Dt)||ct)&&(De.position.z+=tt.z*H)}Jn(),l||ci(o.head.x,o.head.z)?xt.copy(o.head):xt.lengthSq()&&xt.distanceTo(o.head)<.6&&(De.position.x+=(xt.x-o.head.x)*.3,De.position.z+=(xt.z-o.head.z)*.3,Jn()),Mt.set(De.position.x-W,0,De.position.z-Q);let J=Mt.length()/H;if(o.ground&&(xn+=Mt.length()),m=Bn(m,Tt?Zt((J+Math.abs(o.vy)*.7)/1.6)*.7:0,1-Math.exp(-H*6)),yt.set(o.head.x,o.alt+.1,o.head.z),xn>.62&&(xn=0,Ft.step(yt,.8),B(.18,25),e.dust(yt.clone().add(q(ze(-.15,.15),0,ze(-.15,.15))),.45)),(J>.15||Xt<1)&&o.alt<.15){for(let U of n.cars)!U.gone&&U.st!=="held"&&U.st!=="sky"&&U.hurt<.95&&Math.hypot(U.p.x-o.head.x,U.p.z-o.head.z)<.24&&U.p.y<.2&&n.step(U)&&(Ft.crunch(U.p),e.burst(U.p,q(0,.5,0),["#26282a","#9aa0a2"],14,.5),B(.6,70),ge(U,50));for(let U of n.woods)U.st==="still"&&Math.hypot(U.p.x-o.head.x,U.p.z-o.head.z)<.24&&(U.st="loose",U.v.set(Mt.x/H,.5,Mt.z/H),U.w.set(Mt.z,0,-Mt.x).normalize().multiplyScalar(3),U.q.setFromAxisAngle(q(0,1,0),U.a),Y(5));J>.15&&a.strike(yt,.17,Mt),ft.solid(yt,.2)&&(ft.hit(yt,.22,q(Mt.x/H,.6,Mt.z/H).multiplyScalar(.6)),Ft.wall(yt,.4))}Et.set(0,1,0).applyQuaternion(nt),et.set(0,0,-1).applyQuaternion(nt),Ft.ears(o.head,et,Et),i.update(Xt,o.head);{let U=1;for(let st=1;st<7;st++)if(ft.solid(at.copy(o.head).addScaledVector(i.sun,st*.45))){U=.16;break}Cs=Bn(Cs,U,1-Math.exp(-H*5)),i.light.intensity=5.2*Cs}for(let U of t.L){U.rest-=H;let st=U.left?0:1,ct=n.held[st],gt=!1;if(Tt){let _t=Ae.find(Ot=>Ot.userData.side===(U.left?"left":"right"));if(U.on=!!_t?.visible,U.on){_t.updateMatrixWorld(),U.pos.setFromMatrixPosition(_t.matrixWorld),U.quat.setFromRotationMatrix(_t.matrixWorld).multiply(U.left?ch.left:ch.right);let Ot=_t.userData.src?.gamepad?.buttons,fe=Math.max(Ot?.[1]?.value||0,Ot?.[0]?.value||0);gt=fe>.5,U.want=ct?.55:Math.max(.35,fe),!ct&&U.vel.length()>1.4&&(U.want=1)}}else{U.on=Qt.on;let _t=Qt.punch[st];_t>0&&(Qt.punch[st]=_t-H*3.4);let Ot=_t>0?Math.sin(Zt(1-_t)**.62*Math.PI):0;if(V.set(U.side*.3,-.36+Math.sin(Xt*1.6+st)*.008,-.5),it.set(U.side*.04,-.04,-1),_t>.55){let fe=1.5;for(let ye of[...s.L.map(me=>me.p),...u.visible?[u.position]:[]]){It.copy(ye).sub(o.head);let me=It.length();me<fe&&It.normalize().dot(et)>.72&&(fe=me,Qt.goal=It.clone().multiplyScalar(Math.min(me+.12,1.35)).applyQuaternion(nt.clone().invert()),Qt.gT=.35)}}(Qt.gT-=H)>0&&Qt.goal&&it.copy(Qt.goal),It.copy(V).lerp(it,Ot),U.pos.copy(It).applyQuaternion(nt).add(o.head),dt.set(.12+Ot*.1,U.side*.2+U.side*Ot*.1,U.side*-1+U.side*Ot*.6),U.quat.copy(nt).multiply(bt.setFromEuler(dt)),U.want=ct?.5:1,gt=!!ct}t.update(U,H,o.head,nt),U.vel.x-=Mt.x/H,U.vel.z-=Mt.z/H;let Dt=U.vel.length();if(U.craft){let _t=U.craft;_t.p.copy(q(0,-.09,-.1).applyQuaternion(U.quat).add(U.pos)),_t.g.position.copy(_t.p),_t.g.quaternion.copy(U.quat).multiply(_t.hq),_t.g.userData.spin.rotateZ(H*9),_t.v.copy(U.vel),Tt||(gt=!0),ft.solid(_t.p,.12)&&Dt>1.1?(U.craft=null,gn.remove(_t.g),G.crashed(_t),z(U,1,200)):gt||N(U,U.vel.clone().multiplyScalar(1.9)),U.grab=gt;continue}if(U.climb)if(!gt||!ft.solid(U.climb,.17))U.climb=null,c===U&&(c=t.L.find(_t=>_t.climb)||null,c?c.climb=c.pos.clone():(o.vy=Zt(U.push.y*1.15,-1,3.4),fr.set(Zt(U.push.x,-1.6,1.6),0,Zt(U.push.z,-1.6,1.6))));else{if(o.alt<.3&&It.copy(U.pos).sub(U.climb).setY(0).length()>.17&&It.dot(at.copy(o.head).sub(U.climb).setY(0))>0){let _t=U.climb.clone();if(U.climb=null,c=t.L.find(Ot=>Ot.climb)||null,c&&(c.climb=c.pos.clone()),Rt(U,_t)){U.grab=!0;continue}}if(U.climb&&c===U){at.copy(U.climb).sub(U.pos).clampLength(0,.25),o.alt=Math.max(0,o.alt+at.y),De.position.y=Ul+o.alt;let _t=o.head.x,Ot=o.head.z;if(o.alt>.3){let fe=U.climb.x-_t,ye=U.climb.z-Ot,me=Math.hypot(fe,ye)||1,$e=U.climb.x+fe/me*.2,Bt=U.climb.z+ye/me*.2,Ke=ft.top($e,Bt,o.alt+1.15);if(Ke>o.alt+.1&&Ke-o.alt<.85&&U.climb.y>Ke-.32&&U.pos.y<o.head.y-.12){l={t:0,x:$e-_t,z:Bt-Ot,y0:o.alt,y1:Ke};for(let Se of t.L)Se.climb=null;c=null,U.grab=!0,Ft.woosh(U.pos),z(U,.8,90);continue}}o.alt>.3&&ci(_t+at.x,Ot+at.z)&&(De.position.x+=at.x,De.position.z+=at.z),U.push.lerp(It.copy(at).divideScalar(H),.3),Jn(),xt.copy(o.head)}U.grab=gt;continue}if(ct){ct.p.copy(q(0,-.07,-.06).applyQuaternion(U.quat).add(U.pos)),ct.q.copy(U.quat).multiply(ct.hq),ct.p.sub(q(0,.045,0).applyQuaternion(ct.q)),gt||Z(U,U.vel.clone().multiplyScalar(1.9)),U.grab=gt;continue}if(gt&&!l&&(!U.grab||!o.ground)&&Tt){let _t=!U.grab&&s.grab(U.pos,.34);if(_t){Jt(U,_t),U.grab=!0;continue}let Ot=ft.solid(U.pos,.13),fe=U.grab||c&&Ot?null:n.find(U.pos,Ot?.26:.3)||U.pos.y<(Ot?.5:.75)&&n.find(at.copy(U.pos).setY(.06),.36);if(Ot&&!fe){U.climb=U.pos.clone(),U.push=q(),c=U,U.grab=!0,o.ground=!1,Ft.crunch(U.pos,.35),z(U,.5,50),e.dust(U.pos.clone(),.35);continue}if(fe){R(U,fe),U.grab=!0;continue}}if(U.grab=gt,!U.on||Dt<.9)continue;U.rest<=0&&Dt>1&&r.strike(U.knuckle,1)&&(U.rest=.3,z(U,1,160)),U.rest<=0&&U.vel.y<-1.7&&U.knuckle.y<o.alt+.17&&o.on&&(U.rest=.35,ae(q(U.knuckle.x,o.alt,U.knuckle.z),o.rage>0?1.7:.95,.8));let kt=n.find(U.knuckle,.19);kt&&U.rest<.05&&(n.fling(kt,U.vel.clone().multiplyScalar(1.15).add(q(0,.9,0))),kt.hurt=Math.max(kt.hurt,.45),kt.dud=!1,Ft.crunch(kt.p),e.burst(U.knuckle,U.vel,["#26282a","#9aa0a2"],16,.7),z(U,.9,80),ge(kt,60),U.rest=.12),a.strike(U.knuckle,.16,U.vel);let re=n.find(U.knuckle,.3,n.woods);if(re&&re.st==="still"&&(re.st="loose",re.q.setFromAxisAngle(q(0,1,0),re.a),re.v.copy(U.vel).multiplyScalar(.7).add(q(0,.6,0)),re.w.set(U.vel.z,0,-U.vel.x).normalize().multiplyScalar(5),Y(5)),U.rest<=0&&Dt>(c?2.8:1.05))for(let _t of[.5,1]){at.copy(U.last).lerp(U.knuckle,_t);let Ot=ft.solid(at,.06);if(Ot){let fe=o.head.x<Ot.x||o.head.x>Ot.x+Ot.nx*.41333,ye=o.head.z<Ot.z||o.head.z>Ot.z+Ot.nz*.41333;if((!fe&&!ye?Dt:Math.max(fe?Math.abs(U.vel.x):0,ye?Math.abs(U.vel.z):0))<(c?2.4:.95))break;ft.hit(at.addScaledVector(U.vel,.05/Dt),Zt(.12+Dt*.05,.17,.36)*(o.rage>0?1.7:1)*(pt.fist?1.4:1),U.vel.clone().clampLength(0,4).multiplyScalar(.7))&&(U.rest=.1,Ft.wall(U.knuckle,Zt(Dt*.3,.5,1.1)),e.burst(U.knuckle,U.vel.clone().multiplyScalar(-.2),["#9a8d7c","#6d4a3c","#b9c4c8"],12,.6),z(U,1,110));break}}}for(let U of n.cars)if(U.st==="loose"&&!U.gone&&U.v.lengthSq()>1){for(let st=s.L.length-1;st>=0;st--)if(s.L[st].p.distanceTo(U.p)<.36){U.gone=!0,ge(U,50),Gt(U.p.clone(),1),s.smash(st,s.L[st].p.clone(),U.v.clone(),G,null),Y(200),k(.7),h("\u05D1\u05D5\u05DC!"),vt("bull");break}}for(let U of n.cars)U.st==="loose"&&U.thrown&&!U.gone&&r.strike(U.p,1)&&(U.gone=!0,ge(U,50));{at.set(-Math.sin(En)*.14,-.36,-Math.cos(En)*.14).add(o.head);let U=t.L.filter(st=>st.on&&st.pos.distanceTo(at)<.27&&st.vel.length()>.45);rs=Math.max(0,rs-H),U.length&&rs<=0&&Tt&&!t.L.some(st=>st.craft||st.climb||n.held[st.left?0:1])&&(rs=.16,as++,o.bt=1.1,Ft.chest(),z(U[0],.7,50),as>=4&&o.fury>=1&&(as=0,Fe())),(o.bt=(o.bt||0)-H)<0&&(as=0)}for(let U=Wt.length-1;U>=0;U--)if((Wt[U][1]-=H)<0){let st=Wt[U][0];Wt.splice(U,1),st.gone||(n.held[0]===st&&(n.held[0]=null),n.held[1]===st&&(n.held[1]=null),ot(st))}if(o.lock>0&&(o.lock-=H),u.visible&&(at.set(Math.sin(En)*-.82,o.head.y-.18,Math.cos(En)*-.82).add(he.set(o.head.x,0,o.head.z)),(!o.set||u.position.distanceTo(at)>.55)&&(o.set=at.clone()),u.position.lerp(o.set,1-Math.exp(-H*6)),u.lookAt(o.head.x,u.position.y+.05,o.head.z),!(o.lock>0))){for(let U of t.L)if(U.on&&U.vel.length()>.8&&u.worldToLocal(It.copy(U.knuckle))&&Math.abs(It.x)<.42&&Math.abs(It.y)<.3&&Math.abs(It.z)<.13){Ft.smash(U.knuckle,.5),e.burst(U.knuckle,U.vel,["#f0e2c6","#3a2c25","#7a4a34"],30,.8),z(U,1,120),ue();break}}o.on&&(o.t+=H,o.chainT-=H,o.rage=Math.max(0,o.rage-H),!o.goal&&(o.pause=(o.pause||0)-H)<0&&Vt(),o.score>800&&(o.tankT-=H)<0&&(o.tankT=ze(7,12),r.tanks.length<Math.min(4,1+Math.floor(o.level/2))&&r.tank(o.head)),!r.ship&&o.score>o.boss&&(r.raise(o.head),h("\u05E1\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05D5\u05D9\u05E8 \u05DE\u05EA\u05E7\u05E8\u05D1\u05EA!"),Ft.drum()),o.level=Math.floor(o.score/2500),o.wait-=H,o.wait<=0&&o.score>300&&(s.L.length<Math.min(4,1+Math.floor(o.level*.7))&&s.add(Math.random()<.5?"heli":"plane",o.level,o.head,En),o.wait=ze(4,8)/(1+Math.min(o.level,9)*.12))),D-=H,O-=H,os=Bn(os,D>0?.28:1,1-Math.exp(-H*(D>0?18:5)));let $=H*os;o.heat=Math.max(0,(o.heat||0)-H*.06),Ft.music(Zt(Math.max(o.heat,s.L.length*.22+r.tanks.length*.12,o.rage>0?1:0,r.ship?.9:0)),o.on),ft.update($),n.update($,o.head,te),r.update($,o.head,o.on),a.update($,o.head,o.on),s.update($,Xt,o.head,t.L,G),o.on&&o.hp<=0?(o.hp=0,S(),ve()):o.on&&(o.due=(o.due||0)-H)<0&&(o.due=.15,S()),e.update($,o.head),(F-=H)<0&&(F=.3,C()),g.visible=o.on,at.set(-Math.sin(En)*.8,0,-Math.cos(En)*.8).add(o.head),at.y=o.head.y-.47,g.position.lerp(at,g.position.distanceTo(at)>1?1:1-Math.exp(-H*9)),g.lookAt(o.head);{let U=o.on&&E&&!!o.goal;w.visible=T.visible=U,U&&(T.position.lerp(at.copy(P).setY(P.y+.12+Math.sin(Xt*4)*.06),T.position.distanceTo(at)>2?1:.2),T.rotation.y=Xt*2,T.scale.setScalar(Zt(j(T.position)*.28,.6,2.6)),w.position.copy(g.position),w.position.y+=.115,w.rotation.y=Math.atan2(-(P.x-o.head.x),-(P.z-o.head.z)));for(let st of b)st.visible=(st.t-=H)>0,st.visible&&(st.position.y+=H*.3,st.lookAt(o.head),st.scale.setScalar(Zt(j(st.position)*.55,.45,3)),st.material.opacity=Zt(st.t*3))}A-=H,p.visible=A>0,p.visible&&(at.copy(et).setY(0).normalize().multiplyScalar(1.9).add(o.head),at.y+=.5,p.position.lerp(at,A>1.7?1:.12),p.lookAt(o.head),p.material.opacity=Zt(A*2)),y=Math.max(0,y-H*1.8),x.visible=y>0||m>.02,x.material.uniforms.a.value=y*.8,x.material.uniforms.w.value=m,x.position.copy(o.head),(o.sh=(o.sh||0)-H)<0&&i.dirty&&(o.sh=.12,i.shade()),ke.render(gn,Vi)}v(),S(),ke.setAnimationLoop(pr),kn("say").textContent="\u05D0\u05EA\u05D4 \u05D2\u05D5\u05E8\u05D9\u05DC\u05D4 \u05E2\u05E0\u05E7\u05D9\u05EA \u05D1\u05E2\u05D9\u05E8 \u05E6\u05E4\u05D5\u05E4\u05D4. \u05D4\u05D5\u05E8\u05E1\u05D9\u05DD \u05D1\u05EA\u05D9\u05DD, \u05DE\u05D5\u05E2\u05DB\u05D9\u05DD \u05DE\u05DB\u05D5\u05E0\u05D9\u05D5\u05EA, \u05D5\u05DE\u05E4\u05D9\u05DC\u05D9\u05DD \u05DE\u05D8\u05D5\u05E1\u05D9\u05DD, \u05D8\u05E0\u05E7\u05D9\u05DD \u05D5\u05E1\u05E4\u05D9\u05E0\u05EA \u05D0\u05D5\u05D5\u05D9\u05E8. \u05DB\u05DC \u05DE\u05E9\u05D9\u05DE\u05D4 \u05E0\u05D5\u05EA\u05E0\u05EA \u05DB\u05D5\u05D7 \u05D7\u05D3\u05E9.",kn("how").textContent="\u05D1\u05DE\u05D7\u05E9\u05D1: W A S D \u05D4\u05D5\u05DC\u05DB\u05D9\u05DD, \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DE\u05E1\u05EA\u05DB\u05DC, \u05DC\u05D7\u05D9\u05E6\u05D4 \u05E9\u05DE\u05D0\u05DC\u05D9\u05EA \u05D5\u05D9\u05DE\u05E0\u05D9\u05EA \u05D4\u05DF \u05D4\u05D0\u05D2\u05E8\u05D5\u05E4\u05D9\u05DD, E \u05EA\u05D5\u05E4\u05E1 \u05DE\u05DB\u05D5\u05E0\u05D9\u05EA, \u05DE\u05D8\u05D5\u05E1 \u05D0\u05D5 \u05D7\u05EA\u05D9\u05DB\u05EA \u05E7\u05D9\u05E8 \u05D5\u05DC\u05D7\u05D9\u05E6\u05D4 \u05D6\u05D5\u05E8\u05E7\u05EA, \u05E8\u05D5\u05D5\u05D7 \u05E7\u05D5\u05E4\u05E5 \u05D5\u05DE\u05D8\u05E4\u05E1, Q \u05D6\u05E2\u05DD.",kn("pc").disabled=!1,kn("pc").onclick=()=>{Ft.start(),Qt.on=!0,kn("page").hidden=!0,kn("page").style.display="none",ke.domElement.requestPointerLock?.()?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(kn("vr").hidden=!1,kn("vr").disabled=!1,kn("vr").onclick=async()=>{Ft.start();let L;try{L=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(H){return dr(H)}kn("page").style.display="none",Qt.on=!1,L.addEventListener("end",()=>{kn("page").style.display=""});try{await ke.xr.setSession(L),ke.xr.setFoveation(1)}catch(H){dr(H),L.end().catch(()=>{});return}try{L.supportedFrameRates?.includes(72)&&L.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}}),window.kong={N:a,P:pt,rip:Rt,did:vt,tick:pr,G:o,H:t,F:s,S:n,T:ft,fx:e,r:ke,cam:Vi,rig:De,scene:gn,pc:Qt,keys:mt,W:i,A:r,start:ue,ev:G,sign:u,take:R,toss:Z,seize:Jt,fly:N,roar:Fe,jump:le,shock:ae,burn:ie,nextTask:Vt,info:()=>({climber:c,peak:Hn})}})().catch(i=>{kn("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
