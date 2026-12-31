var Cd=0,$h=1,Pd=2;var _a=1,Id=2,Tr=3,gi=0,je=1,Se=2,Bi=0,Ar=1,Us=2,Zh=3,Jh=4,vi=5;var Os=100,Ld=101,Dd=102,Nd=103,Fd=104,Ud=200,xi=201,Od=202,bl=203,Ma=204,Bs=205,Bd=206,zd=207,kd=208,Hd=209,Vd=210,Gd=211,Wd=212,Xd=213,qd=214,Wo=0,Xo=1,qo=2,xr=3,Yo=4,$o=5,Zo=6,Jo=7,Kh=0,Yd=1,$d=2,yi=0,jh=1,Qh=2,tu=3,eu=4,nu=5,iu=6,su=7;var ru=300,zi=301,us=302,ba=303,Sa=304,Hn=1e3,hi=1001,Ko=1002,be=1003,Sl=1004;var au=1005;var Oe=1006,Zd=1007;var Qe=1008;var In=1009,ou=1010,lu=1011,Rr=1012,wl=1013,ni=1014,Ln=1015,xn=1016,El=1017,Tl=1018,zs=1020,cu=35902,hu=35899,uu=1021,fu=1022,yn=1023,fi=1026,_i=1027,Al=1028,Rl=1029,fs=1030,Cl=1031;var Pl=1033,wa=33776,Ea=33777,Ta=33778,Aa=33779,Il=35840,Ll=35841,Dl=35842,Nl=35843,Fl=36196,Ul=37492,Ol=37496,Bl=37488,zl=37489,Ra=37490,kl=37491,Hl=37808,Vl=37809,Gl=37810,Wl=37811,Xl=37812,ql=37813,Yl=37814,$l=37815,Zl=37816,Jl=37817,Kl=37818,jl=37819,Ql=37820,tc=37821,ec=36492,nc=36494,ic=36495,sc=36283,rc=36284,Ca=36285,ac=36286;var ra=2300,jo=2301,Vo=2302,Hh=2303,Vh=2400,Gh=2401,Wh=2402;var Jd=3200;var du=0,Kd=1,Dn="",mn="srgb",aa="srgb-linear",oa="linear",oe="srgb";var Go=7680;var jd=519,Qd=512,tp=513,ep=514,pu=515,np=516,ip=517,mu=518,gu=519,sp=35044,tn=35048;var vu="300 es",kn=2e3,la=2001;function lg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var cg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cg.Float16Array=Float16Array);function hg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rp(){let i=ca("canvas");return i.style.display="block",i}var Jf={},yr=null;function xu(...i){let t="THREE."+i.shift();yr?yr("log",t,...i):console.log(t,...i)}function ap(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Nt(...i){i=ap(i);let t="THREE."+i.shift();if(yr)yr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Dt(...i){i=ap(i);let t="THREE."+i.shift();if(yr)yr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ui(...i){let t=i.join(" ");t in Jf||(Jf[t]=!0,Nt(...i))}function op(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var lp={[Wo]:Wo,[qo]:Zo,[Yo]:Yo,[xr]:$o,[Xo]:Xo,[Zo]:qo,[Jo]:Jo,[$o]:xr},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gh=Math.PI/180,Qo=180/Math.PI;function Pa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function ug(i,t){return(i%t+t)%t}function vh(i,t,e){return(1-e)*i+e*t}function oc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function dg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ee=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],y=r[a+3];if(u!==y||l!==f||c!==d||h!==g){let p=l*f+c*d+h*g+u*y;p<0&&(f=-f,d=-d,g=-g,y=-y,p=-p);let m=1-o;if(p<.9995){let _=Math.acos(p),x=Math.sin(_);m=Math.sin(m*_)/x,o=Math.sin(o*_)/x,l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+y*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xh.copy(this).projectOnVector(t),this.sub(xh)}reflect(t){return this.sub(xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xh=new I,Kf=new ee,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],y=s[0],p=s[3],m=s[6],_=s[1],x=s[4],M=s[7],T=s[2],b=s[5],v=s[8];return r[0]=a*y+o*_+l*T,r[3]=a*p+o*x+l*b,r[6]=a*m+o*M+l*v,r[1]=c*y+h*_+u*T,r[4]=c*p+h*x+u*b,r[7]=c*m+h*M+u*v,r[2]=f*y+d*_+g*T,r[5]=f*p+d*x+g*b,r[8]=f*m+d*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yh.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yh.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yh=new Vt,jf=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qf=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pg(){let i={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[aa]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:jf,fromXYZ:Qf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:jf,fromXYZ:Qf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}var Qt=pg();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var er,tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{er===void 0&&(er=ca("canvas")),er.width=t.width,er.height=t.height;let s=er.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=er}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mg=0,_r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Pa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_h(s[a].image)):r.push(_h(s[a]))}else r=_h(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _h(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var gg=0,Mh=new I,Be=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=Oe,a=Qe,o=yn,l=In,c=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Pa(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hn:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case Ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hn:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case Ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=ru;Be.DEFAULT_ANISOTROPY=1;var ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Xt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,M=(d+1)/2,T=(m+1)/2,b=(h+f)/4,v=(u+y)/4,S=(g+p)/4;return x>M&&x>T?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=b/n,r=v/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Be({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Oe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends el{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ha=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends Be{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,y,p)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,y,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/nr.setFromMatrixColumn(t,0).length(),r=1/nr.setFromMatrixColumn(t,1).length(),a=1/nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,y=c*u;e[0]=f+y*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,y=c*u;e[0]=f-y*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+y,e[1]=l*u,e[5]=y*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-y*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vg,t,xg)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Qi.crossVectors(n,An),Qi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Qi.crossVectors(n,An)),Qi.normalize(),fo.crossVectors(An,Qi),s[0]=Qi.x,s[4]=fo.x,s[8]=An.x,s[1]=Qi.y,s[5]=fo.y,s[9]=An.y,s[2]=Qi.z,s[6]=fo.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],y=n[6],p=n[10],m=n[14],_=n[3],x=n[7],M=n[11],T=n[15],b=s[0],v=s[4],S=s[8],C=s[12],A=s[1],P=s[5],N=s[9],D=s[13],U=s[2],B=s[6],z=s[10],k=s[14],J=s[3],W=s[7],Q=s[11],pt=s[15];return r[0]=a*b+o*A+l*U+c*J,r[4]=a*v+o*P+l*B+c*W,r[8]=a*S+o*N+l*z+c*Q,r[12]=a*C+o*D+l*k+c*pt,r[1]=h*b+u*A+f*U+d*J,r[5]=h*v+u*P+f*B+d*W,r[9]=h*S+u*N+f*z+d*Q,r[13]=h*C+u*D+f*k+d*pt,r[2]=g*b+y*A+p*U+m*J,r[6]=g*v+y*P+p*B+m*W,r[10]=g*S+y*N+p*z+m*Q,r[14]=g*C+y*D+p*k+m*pt,r[3]=_*b+x*A+M*U+T*J,r[7]=_*v+x*P+M*B+T*W,r[11]=_*S+x*N+M*z+T*Q,r[15]=_*C+x*D+M*k+T*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],y=t[7],p=t[11],m=t[15],_=l*d-c*f,x=o*d-c*u,M=o*f-l*u,T=a*d-c*h,b=a*f-l*h,v=a*u-o*h;return e*(y*_-p*x+m*M)-n*(g*_-p*T+m*b)+s*(g*x-y*T+m*v)-r*(g*M-y*b+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],y=t[13],p=t[14],m=t[15],_=e*o-n*a,x=e*l-s*a,M=e*c-r*a,T=n*l-s*o,b=n*c-r*o,v=s*c-r*l,S=h*y-u*g,C=h*p-f*g,A=h*m-d*g,P=u*p-f*y,N=u*m-d*y,D=f*m-d*p,U=_*D-x*N+M*P+T*A-b*C+v*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return t[0]=(o*D-l*N+c*P)*B,t[1]=(s*N-n*D-r*P)*B,t[2]=(y*v-p*b+m*T)*B,t[3]=(f*b-u*v-d*T)*B,t[4]=(l*A-a*D-c*C)*B,t[5]=(e*D-s*A+r*C)*B,t[6]=(p*M-g*v-m*x)*B,t[7]=(h*v-f*M+d*x)*B,t[8]=(a*N-o*A+c*S)*B,t[9]=(n*A-e*N-r*S)*B,t[10]=(g*b-y*M+m*_)*B,t[11]=(u*M-h*b-d*_)*B,t[12]=(o*C-a*P-l*S)*B,t[13]=(e*P-n*C+s*S)*B,t[14]=(y*x-g*T-p*_)*B,t[15]=(h*T-u*x+f*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,y=a*h,p=a*u,m=o*u,_=l*c,x=l*h,M=l*u,T=n.x,b=n.y,v=n.z;return s[0]=(1-(y+m))*T,s[1]=(d+M)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(f+m))*b,s[6]=(p+_)*b,s[7]=0,s[8]=(g+x)*v,s[9]=(p-_)*v,s[10]=(1-(f+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=nr.set(s[0],s[1],s[2]).length(),o=nr.set(s[4],s[5],s[6]).length(),l=nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zn.copy(this);let c=1/a,h=1/o,u=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===kn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===la)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=kn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===kn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===la)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},nr=new I,Zn=new te,vg=new I(0,0,0),xg=new I(1,1,1),Qi=new I,fo=new I,An=new I,td=new te,ed=new ee,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(td,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ed.setFromEuler(this),this.setFromQuaternion(ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yg=0,nd=new I,ir=new ee,Ri=new te,po=new I,jr=new I,_g=new I,Mg=new ee,id=new I(1,0,0),sd=new I(0,1,0),rd=new I(0,0,1),ad={type:"added"},bg={type:"removed"},sr={type:"childadded",child:null},bh={type:"childremoved",child:null},Sh=!0,wh=!0,ti=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new wn,n=new ee,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new Vt}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Sh,this.matrixWorldAutoUpdate=wh,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.multiply(ir),this}rotateOnWorldAxis(t,e){return ir.setFromAxisAngle(t,e),this.quaternion.premultiply(ir),this}rotateX(t){return this.rotateOnAxis(id,t)}rotateY(t){return this.rotateOnAxis(sd,t)}rotateZ(t){return this.rotateOnAxis(rd,t)}translateOnAxis(t,e){return nd.copy(t).applyQuaternion(this.quaternion),this.position.add(nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(id,t)}translateY(t){return this.translateOnAxis(sd,t)}translateZ(t){return this.translateOnAxis(rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?po.copy(t):po.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(jr,po,this.up):Ri.lookAt(po,jr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),ir.setFromRotationMatrix(Ri),this.quaternion.premultiply(ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ad),sr.child=t,this.dispatchEvent(sr),sr.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bg),bh.child=t,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ad),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,_g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Mg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wh=t}};ti.DEFAULT_UP=new I(0,1,0);var Ue=class extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sg={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let p=e.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Eh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=ug(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Eh(a,r,t+1/3),this.g=Eh(a,r,t),this.b=Eh(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return Qt.workingToColorSpace(on.copy(this),t),Math.round(Xt(on.r*255,0,255))*65536+Math.round(Xt(on.g*255,0,255))*256+Math.round(Xt(on.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(on.copy(this),e);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=mn){Qt.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,s=on.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(Rs),Jn.s===0&&(Jn.h=Rs.h),Rs.s===0&&(Rs.h=Jn.h);let n=vh(Jn.h,Rs.h,e),s=vh(Jn.s,Rs.s,e),r=vh(Jn.l,Rs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Rt;Rt.NAMES=cp;var pi=class extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Kn=new I,Ci=new I,Th=new I,Pi=new I,rr=new I,ar=new I,od=new I,Ah=new I,Rh=new I,Ch=new I,Ph=new ge,Ih=new ge,Lh=new ge,ua=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Kn.subVectors(t,e),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Kn.subVectors(s,e),Ci.subVectors(n,e),Th.subVectors(t,e);let a=Kn.dot(Kn),o=Kn.dot(Ci),l=Kn.dot(Th),c=Ci.dot(Ci),h=Ci.dot(Th),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(a,Pi.y),l.addScaledVector(o,Pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ph.setScalar(0),Ih.setScalar(0),Lh.setScalar(0),Ph.fromBufferAttribute(t,e),Ih.fromBufferAttribute(t,n),Lh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ph,r.x),a.addScaledVector(Ih,r.y),a.addScaledVector(Lh,r.z),a}static isFrontFacing(t,e,n,s){return Kn.subVectors(n,e),Ci.subVectors(t,e),Kn.cross(Ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Kn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;rr.subVectors(s,n),ar.subVectors(r,n),Ah.subVectors(t,n);let l=rr.dot(Ah),c=ar.dot(Ah);if(l<=0&&c<=0)return e.copy(n);Rh.subVectors(t,s);let h=rr.dot(Rh),u=ar.dot(Rh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(rr,a);Ch.subVectors(t,r);let d=rr.dot(Ch),g=ar.dot(Ch);if(g>=0&&d<=g)return e.copy(r);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ar,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return od.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(od,o);let m=1/(p+y+f);return a=y*m,o=f*m,e.copy(n).addScaledVector(rr,a).addScaledVector(ar,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(t.matrixWorld),this.expandByPoint(jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,jn),jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Qr),go.subVectors(this.max,Qr),or.subVectors(t.a,Qr),lr.subVectors(t.b,Qr),cr.subVectors(t.c,Qr),!Dh(wg,or,lr,cr,go)))return!1;ts.subVectors(lr,or),es.subVectors(cr,lr),Cs.subVectors(or,cr);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-Cs.z,Cs.y,ts.z,0,-ts.x,es.z,0,-es.x,Cs.z,0,-Cs.x,-ts.y,ts.x,0,-es.y,es.x,0,-Cs.y,Cs.x,0];return Dh(e,or,lr,cr,go)?(vo.crossVectors(ts,es),e=[vo.x,vo.y,vo.z],Dh(e,or,lr,cr,go)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new I,new I,new I,new I,new I,new I,new I,new I],jn=new I,mo=new mi,or=new I,lr=new I,cr=new I,ts=new I,es=new I,Cs=new I,Qr=new I,go=new I,vo=new I,Ps=new I,wg=[1,0,0,0,1,0,0,0,1];function Dh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ps.fromArray(i,r);let o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),l=t.dot(Ps),c=e.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Le=new I,xo=new Ft,Eg=0,Ge=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Eg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sp,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?yu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):dg(t,this.array)}};var fa=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var da=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ut=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},Tg=new mi,ta=new I,Nh=new I,ei=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ta.subVectors(t,this.center);let e=ta.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ta,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ta.copy(t.center).add(Nh)),this.expandByPoint(ta.copy(t.center).sub(Nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ag=0,zn=new te,Fh=new ti,hr=new I,Rn=new mi,ea=new mi,li=new I,yo=new I,_o=new I,se=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lg(t)?da:fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return Fh.lookAt(t),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,Rn.min),_o.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ea.setFromBufferAttribute(o),this.morphTargetsRelative?(yo.addVectors(Rn.min,ea.min),_o.addVectors(Rn.max,ea.max),Rn.expandByPoint(yo),Rn.expandByPoint(_o)):(Rn.expandByPoint(ea.min),Rn.expandByPoint(ea.max))}Rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)li.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(t,c),li.add(hr)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new I,l[C]=new I;let h=new I,u=new I,f=new I,d=new Ft,g=new Ft,y=new Ft,p=new I,m=new I;function _(C,A,P){c[C]=c[A]=c[P]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,C),g.fromBufferAttribute(r,A),y.fromBufferAttribute(r,P),u.sub(h),f.sub(h),g.sub(d),y.sub(d);let N=1/(g.x*y.y-y.x*g.y);isFinite(N)&&(p.copy(u).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(N),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(N),o[C].add(p),o[A].add(p),o[P].add(p),l[C].add(m),l[A].add(m),l[P].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,A=x.length;C<A;++C){let P=x[C],N=P.start,D=P.count;for(let U=N,B=Math.min(t.count,N+D);U<B;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new I,T=new I,b=new I,v=new I;function S(C){b.fromBufferAttribute(s,C),v.copy(b);let A=o[C];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,A);let N=T.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,N)}for(let C=0,A=n.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),y=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new Ge(f,h,u)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uh=new I,Rg=new I,Cg=new Vt,Qn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uh.subVectors(n,e).cross(Rg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cg.getNormalMatrix(t),s=this.coplanarPoint(Uh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pg=0,is=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Pa(),this.name="",this.type="Material",this.blending=Ar,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=Bs,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Li=new I,Oh=new I,Mo=new I,bo=new I,ss=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oh.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),bo.copy(this.origin).sub(Oh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mo),o=bo.dot(this.direction),l=-bo.dot(Mo),c=bo.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oh).addScaledVector(Mo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,g=e.x-a.x,y=e.y-a.y,p=e.z-a.z,m=n.x-a.x,_=n.y-a.y,x=n.z-a.z,M=Math.abs(l),T=Math.abs(c),b=Math.abs(h),v,S,C,A,P,N,D,U,B,z,k,J;if(M>=T&&M>=b?(C=l,N=u,B=g,J=m,l>=0?(v=c,S=h,A=f,P=d,D=y,U=p,z=_,k=x):(v=h,S=c,A=d,P=f,D=p,U=y,z=x,k=_)):T>=b?(C=c,N=f,B=y,J=_,c>=0?(v=h,S=l,A=d,P=u,D=p,U=g,z=x,k=m):(v=l,S=h,A=u,P=d,D=g,U=p,z=m,k=x)):(C=h,N=d,B=p,J=x,h>=0?(v=l,S=c,A=u,P=f,D=g,U=y,z=m,k=_):(v=c,S=l,A=f,P=u,D=y,U=g,z=_,k=m)),C===0)return null;let W=v/C,Q=S/C,pt=1/C,_t=A-W*N,Wt=P-Q*N,K=D-W*B,ut=U-Q*B,Mt=z-W*J,At=k-Q*J,dt=Mt*ut-At*K,Ht=_t*At-Wt*Mt,Ee=K*Wt-ut*_t;if(s){if(dt<0||Ht<0||Ee<0)return null}else if((dt<0||Ht<0||Ee<0)&&(dt>0||Ht>0||Ee>0))return null;let Pt=dt+Ht+Ee;if(Pt===0)return null;let ie=pt*(dt*N+Ht*B+Ee*J);return(Pt>0?ie<0:ie>0)?null:this.at(ie/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class extends is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ld=new te,Is=new ss,So=new ei,cd=new I,wo=new I,Eo=new I,To=new I,hd=new I,ud=new I,fd=new I,Ao=new Ft,Ro=new Ft,Co=new Ft,Bh=new ge,Po=new ge,dd=new I,Io=new I,Lt=class extends ti{constructor(t=new se,e=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Po.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Bh.fromBufferAttribute(a[c],e),o?Po.addScaledVector(Bh,u):Po.addScaledVector(Bh.sub(n),u))}n.add(Po)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(So.containsPoint(Is.origin)===!1&&(Is.intersectSphere(So,cd)===null||Is.origin.distanceToSquared(cd)>(t.far-t.near)**2))&&(ld.copy(r).invert(),Is.copy(t.ray).applyMatrix4(ld),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=a[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,T=x;M<T;M+=3){let b=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);s=Lo(this,m,t,n,c,h,u,b,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let _=o.getX(p),x=o.getX(p+1),M=o.getX(p+2);s=Lo(this,a,t,n,c,h,u,_,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=a[p.materialIndex],_=Math.max(p.start,d.start),x=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,T=x;M<T;M+=3){let b=M,v=M+1,S=M+2;s=Lo(this,m,t,n,c,h,u,b,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let _=p,x=p+1,M=p+2;s=Lo(this,a,t,n,c,h,u,_,x,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ig(i,t,e,n,s,r,a,o){let l;if(t.side===je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===gi,o),l===null)return null;Io.copy(o),Io.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Io);return c<e.near||c>e.far?null:{distance:c,point:Io.clone(),object:i}}function Lo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,wo),i.getVertexAttribute("position",l,Eo),i.getVertexAttribute("position",c,To);let h=Ig(i,t,e,n,wo,Eo,To,dd);if(h){let u=new I;ua.getBarycoord(dd,wo,Eo,To,u),s&&(i.getVertexAttribute("uv",o,Ao),i.getVertexAttribute("uv",l,Ro),i.getVertexAttribute("uv",c,Co),h.uv=new Ft().addScaledVector(Ao,u.x).addScaledVector(Ro,u.y).addScaledVector(Co,u.z)),r&&(i.getVertexAttribute("uv1",o,Ao),i.getVertexAttribute("uv1",l,Ro),i.getVertexAttribute("uv1",c,Co),h.uv1=new Ft().addScaledVector(Ao,u.x).addScaledVector(Ro,u.y).addScaledVector(Co,u.z)),a&&(i.getVertexAttribute("normal",o,hd),i.getVertexAttribute("normal",l,ud),i.getVertexAttribute("normal",c,fd),h.normal=new I().addScaledVector(hd,u.x).addScaledVector(ud,u.y).addScaledVector(fd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new I,materialIndex:0};ua.getNormal(wo,Eo,To,f.normal),h.face=f,h.barycoord=u}return h}var Vn=class extends Be{constructor(t=null,e=1,n=1,s,r,a,o,l,c=be,h=be,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var We=class extends Ge{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ur=new te,pd=new te,Do=[],md=new mi,Lg=new te,na=new Lt,ia=new ei,rs=class extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new We(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),md.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(md)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),ia.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),t.ray.intersectsSphere(ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),pd.multiplyMatrices(n,ur),na.matrixWorld=pd,na.raycast(t,Do);for(let a=0,o=Do.length;a<o;a++){let l=Do[a];l.instanceId=r,l.object=this,e.push(l)}Do.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new We(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vn(new Float32Array(s*this.count),s,this.count,Al,Ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ls=new ei,Dg=new Ft(.5,.5),No=new I,Ds=class{constructor(t=new Qn,e=new Qn,n=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],y=r[9],p=r[10],m=r[11],_=r[12],x=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,m-g,T-_).normalize(),s[1].setComponents(c+a,d+h,m+g,T+_).normalize(),s[2].setComponents(c+o,d+u,m+y,T+x).normalize(),s[3].setComponents(c-o,d-u,m-y,T-x).normalize(),n)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,d-f,m-p,T-M).normalize();else if(s[4].setComponents(c-l,d-f,m-p,T-M).normalize(),e===kn)s[5].setComponents(c+l,d+f,m+p,T+M).normalize();else if(e===la)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);let e=Dg.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gd=new te,il=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ds),n[s].setFromProjectionMatrix(gd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ds),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var as=class extends is{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},sl=new I,rl=new I,vd=new te,sa=new ss,Fo=new ei,zh=new I,xd=new I,Sr=class extends ti{constructor(t=new se,e=new as){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)sl.fromBufferAttribute(e,s-1),rl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=sl.distanceTo(rl);t.setAttribute("lineDistance",new Ut(n,1))}else Nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),Fo.radius+=r,t.ray.intersectsSphere(Fo)===!1)return;vd.copy(s).invert(),sa.copy(t.ray).applyMatrix4(vd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=d,p=g-1;y<p;y+=c){let m=h.getX(y),_=h.getX(y+1),x=Uo(this,t,sa,l,m,_,y);x&&e.push(x)}if(this.isLineLoop){let y=h.getX(g-1),p=h.getX(d),m=Uo(this,t,sa,l,y,p,g-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let y=d,p=g-1;y<p;y+=c){let m=Uo(this,t,sa,l,y,y+1,y);m&&e.push(m)}if(this.isLineLoop){let y=Uo(this,t,sa,l,g-1,d,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(sl.fromBufferAttribute(o,s),rl.fromBufferAttribute(o,r),e.distanceSqToSegment(sl,rl,zh,xd)>n)return;zh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zh);if(!(c<t.near||c>t.far))return{distance:c,point:xd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var yd=new I,_d=new I,pa=class extends Sr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)yd.fromBufferAttribute(e,s),_d.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+yd.distanceTo(_d);t.setAttribute("lineDistance",new Ut(n,1))}else Nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ma=class extends Be{constructor(t=[],e=zi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ni=class extends Be{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends Be{constructor(t,e,n=ni,s,r,a,o=be,l=be,c,h=fi,u=1){if(h!==fi&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ga=class extends Fi{constructor(t,e=ni,n=zi,s,r,a=be,o=be,l,c=fi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},va=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vn=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(u,2));function g(y,p,m,_,x,M,T,b,v,S,C){let A=M/v,P=T/S,N=M/2,D=T/2,U=b/2,B=v+1,z=S+1,k=0,J=0,W=new I;for(let Q=0;Q<z;Q++){let pt=Q*P-D;for(let _t=0;_t<B;_t++){let Wt=_t*A-N;W[y]=Wt*_,W[p]=pt*x,W[m]=U,c.push(W.x,W.y,W.z),W[y]=0,W[p]=0,W[m]=b>0?1:-1,h.push(W.x,W.y,W.z),u.push(_t/v),u.push(1-Q/S),k+=1}}for(let Q=0;Q<S;Q++)for(let pt=0;pt<v;pt++){let _t=f+pt+B*Q,Wt=f+pt+B*(Q+1),K=f+(pt+1)+B*(Q+1),ut=f+(pt+1)+B*Q;l.push(_t,Wt,ut),l.push(Wt,K,ut),J+=6}o.addGroup(d,J,C),d+=J,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var xa=class i extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new Ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(o,3)),this.setAttribute("uv",new Ut(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ui=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,y=[],p=n/2,m=0;_(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ut(u,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(d,2));function _(){let M=new I,T=new I,b=0,v=(e-t)/n;for(let S=0;S<=r;S++){let C=[],A=S/r,P=A*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,U=D*l+o,B=Math.sin(U),z=Math.cos(U);T.x=P*B,T.y=-A*n+p,T.z=P*z,u.push(T.x,T.y,T.z),M.set(B,v,z).normalize(),f.push(M.x,M.y,M.z),d.push(D,1-A),C.push(g++)}y.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let A=y[C][S],P=y[C+1][S],N=y[C+1][S+1],D=y[C][S+1];(t>0||C!==0)&&(h.push(A,P,D),b+=3),(e>0||C!==r-1)&&(h.push(P,N,D),b+=3)}c.addGroup(m,b,0),m+=b}function x(M){let T=g,b=new Ft,v=new I,S=0,C=M===!0?t:e,A=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),g++;let P=g;for(let N=0;N<=s;N++){let U=N/s*l+o,B=Math.cos(U),z=Math.sin(U);v.x=C*z,v.y=p*A,v.z=C*B,u.push(v.x,v.y,v.z),f.push(0,A,0),b.x=B*.5+.5,b.y=z*.5*A+.5,d.push(b.x,b.y),g++}for(let N=0;N<s;N++){let D=T+N,U=P+N;M===!0?h.push(U,U+1,D):h.push(U+1,U,D),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var al=class i extends se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let x=new I,M=new I,T=new I;for(let b=0;b<e.length;b+=3)d(e[b+0],x),d(e[b+1],M),d(e[b+2],T),l(x,M,T,_)}function l(_,x,M,T){let b=T+1,v=[];for(let S=0;S<=b;S++){v[S]=[];let C=_.clone().lerp(M,S/b),A=x.clone().lerp(M,S/b),P=b-S;for(let N=0;N<=P;N++)N===0&&S===b?v[S][N]=C:v[S][N]=C.clone().lerp(A,N/P)}for(let S=0;S<b;S++)for(let C=0;C<2*(b-S)-1;C++){let A=Math.floor(C/2);C%2===0?(f(v[S][A+1]),f(v[S+1][A]),f(v[S][A])):(f(v[S][A+1]),f(v[S+1][A+1]),f(v[S+1][A]))}}function c(_){let x=new I;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(_),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){let _=new I;for(let x=0;x<r.length;x+=3){_.x=r[x+0],_.y=r[x+1],_.z=r[x+2];let M=p(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;a.push(M,1-T)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let x=a[_+0],M=a[_+2],T=a[_+4],b=Math.max(x,M,T),v=Math.min(x,M,T);b>.9&&v<.1&&(x<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,x){let M=_*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function g(){let _=new I,x=new I,M=new I,T=new I,b=new Ft,v=new Ft,S=new Ft;for(let C=0,A=0;C<r.length;C+=9,A+=6){_.set(r[C+0],r[C+1],r[C+2]),x.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),b.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),T.copy(_).add(x).add(M).divideScalar(3);let P=p(T);y(b,A+0,_,P),y(v,A+2,x,P),y(S,A+4,M,P)}}function y(_,x,M,T){T<0&&_.x===1&&(a[x]=_.x-1),M.x===0&&M.z===0&&(a[x]=T/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var wr=class i extends al{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ze=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],y=[],p=[];for(let m=0;m<h;m++){let _=m*f-a;for(let x=0;x<c;x++){let M=x*u-r;g.push(M,-_,0),y.push(0,0,1),p.push(x/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let x=_+c*m,M=_+c*(m+1),T=_+1+c*(m+1),b=_+1+c*m;d.push(x,M,b),d.push(M,T,b)}this.setIndex(d),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(y,3)),this.setAttribute("uv",new Ut(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ns=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,f=new I,d=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let _=[],x=m/n,M=a+x*o,T=t*Math.cos(M),b=Math.sqrt(t*t-T*T),v=0;m===0&&a===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let C=S/e,A=s+C*r;u.x=-b*Math.cos(A),u.y=T,u.z=b*Math.sin(A),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),p.push(C+v,1-x),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let x=h[m][_+1],M=h[m][_],T=h[m+1][_],b=h[m+1][_+1];(m!==0||a>0)&&d.push(x,M,b),(m!==n-1||l<Math.PI)&&d.push(M,T,b)}this.setIndex(d),this.setAttribute("position",new Ut(g,3)),this.setAttribute("normal",new Ut(y,3)),this.setAttribute("uv",new Ut(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Md(s))s.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Md(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=ks(i[e]);for(let s in n)t[s]=n[s]}return t}function Md(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ng(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _u(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var hp={clone:ks,merge:cn},Fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fg,this.fragmentShader=Ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=Ng(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ol=class extends kt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ll=class extends is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vh,endingEnd:Vh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gh:r=t,o=2*e-n;break;case Wh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:a=t,l=2*n-e;break;case Wh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),y=g*g,p=y*g,m=-f*p+2*f*y-f*g,_=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*g+1,x=(-1-d)*p+(1.5+d)*y+.5*g,M=d*p-d*y;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+_*a[c+T]+x*a[l+T]+M*a[u+T];return r}},ul=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},fl=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dl=class extends os{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),y=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*g;return r}let f=o*2,d=t-1;for(let g=0;g!==o;++g){let y=a[c+g],p=a[l+g],m=d*f+g*2,_=u[m],x=u[m+1],M=t*f+g*2,T=h[M],b=h[M+1],v=Bg(n,e,_,T,s);r[g]=up(v,y,x,b,p)}return r}};function up(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Og(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=up(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Og(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Oo(t.settings)&&(n.settings={inTangents:fr(t.settings.inTangents,Array),outTangents:fr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new dl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case jo:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break;case Hh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return Hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Oo(this.settings)&&(bd(this.settings.inTangents,t),bd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Oo(this.settings)&&(Sd(this.settings.inTangents,t),Sd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&hg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[f+g]||y!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Sd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=jo;var ls=class extends Cn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=ra;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="color";var ml=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="number";var gl=class extends os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ee.slerpFlat(r,0,a,c-o,a,c,l);return r}},ya=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Cn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=ra;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="vector";var xl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fp=new xl,yl=class{constructor(t){this.manager=t!==void 0?t:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bo=new I,zo=new ee,ci=new I,Oi=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bo,zo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Bo,zo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ns=new I,wd=new Ft,Ed=new Ft,gn=class extends Oi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,wd,Ed),e.subVectors(Ed,wd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var _l=class extends Oi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Pn=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var dr=-90,pr=1,hs=class extends ti{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(dr,pr,t,e);s.layers=this.layers,this.add(s);let r=new gn(dr,pr,t,e);r.layers=this.layers,this.add(r);let a=new gn(dr,pr,t,e);a.layers=this.layers,this.add(a);let o=new gn(dr,pr,t,e);o.layers=this.layers,this.add(o);let l=new gn(dr,pr,t,e);l.layers=this.layers,this.add(l);let c=new gn(dr,pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ml=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mu="\\[\\]\\.:\\/",zg=new RegExp("["+Mu+"]","g"),bu="[^"+Mu+"]",kg="[^"+Mu.replace("\\.","")+"]",Hg=/((?:WC+[\/:])*)/.source.replace("WC",bu),Vg=/(WCOD+)?/.source.replace("WCOD",kg),Gg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),Wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),Xg=new RegExp("^"+Hg+Vg+Gg+Wg+"$"),qg=["material","materials","bones","map"],ko=["__proto__","constructor","prototype"],Xh=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zg,"")}static parseTrackName(t){let e=Xg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ko.includes(n)||ko.includes(e.objectIndex)||ko.includes(s)||ko.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Xh;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rS=new Float32Array(1);var Td=new te,Fs=class{constructor(t,e,n=0,s=1/0){this.ray=new ss(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Dt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Td.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Td),this}intersectObject(t,e=!0,n=[]){return qh(t,this,n,e),n.sort(Ad),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)qh(t[s],this,n,e);return n.sort(Ad),n}};function Ad(i,t){return i.distance-t.distance}function qh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)qh(r[a],t,e,!0)}}var Yh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Rd=new I,Ho=new I,mr=new I,gr=new I,kh=new I,Yg=new I,$g=new I,Er=class{constructor(t=new I,e=new I){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Rd.subVectors(t,this.start),Ho.subVectors(this.end,this.start);let n=Ho.dot(Ho);if(n===0)return 0;let r=Ho.dot(Rd)/n;return e&&(r=Xt(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Yg,n=$g){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;mr.subVectors(c,o),gr.subVectors(h,l),kh.subVectors(o,l);let u=mr.dot(mr),f=gr.dot(gr),d=gr.dot(kh);if(u<=s&&f<=s)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=s)r=0,a=d/f,a=Xt(a,0,1);else{let g=mr.dot(kh);if(f<=s)a=0,r=Xt(-g/u,0,1);else{let y=mr.dot(gr),p=u*f-y*y;p!==0?r=Xt((y*d-g*f)/p,0,1):r=0,a=(y*r+d)/f,a<0?(a=0,r=Xt(-g/u,0,1)):a>1&&(a=1,r=Xt((y-g)/u,0,1))}}return e.copy(o).addScaledVector(mr,r),n.copy(l).addScaledVector(gr,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Su(i,t,e,n){let s=Zg(n);switch(e){case uu:return i*t;case Al:return i*t/s.components*s.byteLength;case Rl:return i*t/s.components*s.byteLength;case fs:return i*t*2/s.components*s.byteLength;case Cl:return i*t*2/s.components*s.byteLength;case fu:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case Pl:return i*t*4/s.components*s.byteLength;case wa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:case Nl:return Math.max(i,16)*Math.max(t,8)/4;case Il:case Dl:return Math.max(i,8)*Math.max(t,8)/2;case Fl:case Ul:case Bl:case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ol:case Ra:case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ec:case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sc:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ca:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zg(i){switch(i){case In:case ou:return{byteLength:1,components:1};case Rr:case lu:case xn:return{byteLength:2,components:1};case El:case Tl:return{byteLength:2,components:4};case ni:case wl:case Ln:return{byteLength:4,components:1};case cu:case hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Np(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Kg(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let y=f[d],p=f[g];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,y=f.length;g<y;g++){let p=f[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qg=`#ifdef USE_ALPHAHASH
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
#endif`,tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sv=`#ifdef USE_AOMAP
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
#endif`,rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,av=`#ifdef USE_BATCHING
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
#endif`,ov=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uv=`#ifdef USE_IRIDESCENCE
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
#endif`,fv=`#ifdef USE_BUMPMAP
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
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mv=`#define PI 3.141592653589793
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
} // validated`,bv=`vec3 transformedNormal = objectNormal;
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
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Av="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ov=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bv=`#ifdef USE_GRADIENTMAP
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
}`,zv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gv=`#ifdef USE_ANISOTROPY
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
#endif`,Wv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$v=`PhysicalMaterial material;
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
#endif`,Zv=`uniform sampler2D dfgLUT;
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
}`,Jv=`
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
#endif`,Kv=`#if defined( RE_IndirectDiffuse )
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hx=`#ifdef USE_INSTANCING_MORPH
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
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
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
#endif`,px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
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
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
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
#endif`,Mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bx=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Px=`#ifdef DITHERING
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
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jx=`uniform sampler2D t2D;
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ty=`uniform float backgroundBlurriness;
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`#include <common>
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
}`,sy=`#if DEPTH_PACKING == 3200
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
}`,ry=`#define DISTANCE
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
}`,ay=`#define DISTANCE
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`uniform float scale;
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,fy=`uniform vec3 diffuse;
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
}`,dy=`#define LAMBERT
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
}`,py=`#define LAMBERT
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
}`,my=`#define MATCAP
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
}`,gy=`#define MATCAP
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
}`,vy=`#define NORMAL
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
}`,xy=`#define NORMAL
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
}`,yy=`#define PHONG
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
}`,_y=`#define PHONG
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
}`,My=`#define STANDARD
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
}`,by=`#define STANDARD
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
}`,Sy=`#define TOON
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
}`,wy=`#define TOON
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
}`,Ey=`uniform float size;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ay=`#include <common>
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
}`,Ry=`uniform vec3 color;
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
}`,Cy=`uniform float rotation;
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
}`,Py=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:jg,alphahash_pars_fragment:Qg,alphamap_fragment:tv,alphamap_pars_fragment:ev,alphatest_fragment:nv,alphatest_pars_fragment:iv,aomap_fragment:sv,aomap_pars_fragment:rv,batching_pars_vertex:av,batching_vertex:ov,begin_vertex:lv,beginnormal_vertex:cv,bsdfs:hv,iridescence_fragment:uv,bumpmap_pars_fragment:fv,clipping_planes_fragment:dv,clipping_planes_pars_fragment:pv,clipping_planes_pars_vertex:mv,clipping_planes_vertex:gv,color_fragment:vv,color_pars_fragment:xv,color_pars_vertex:yv,color_vertex:_v,common:Mv,defaultnormal_vertex:bv,displacementmap_pars_vertex:Sv,displacementmap_vertex:wv,emissivemap_fragment:Ev,emissivemap_pars_fragment:Tv,colorspace_fragment:Av,colorspace_pars_fragment:Rv,envmap_fragment:Cv,envmap_common_pars_fragment:Pv,envmap_pars_fragment:Iv,envmap_pars_vertex:Lv,envmap_physical_pars_fragment:Gv,envmap_vertex:Dv,fog_vertex:Nv,fog_pars_vertex:Fv,fog_fragment:Uv,fog_pars_fragment:Ov,gradientmap_pars_fragment:Bv,lightmap_pars_fragment:zv,lights_lambert_fragment:kv,lights_lambert_pars_fragment:Hv,lights_pars_begin:Vv,lights_toon_fragment:Wv,lights_toon_pars_fragment:Xv,lights_phong_fragment:qv,lights_phong_pars_fragment:Yv,lights_physical_fragment:$v,lights_physical_pars_fragment:Zv,lights_fragment_begin:Jv,lights_fragment_maps:Kv,lights_fragment_end:jv,lightprobes_pars_fragment:Qv,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:nx,logdepthbuf_vertex:ix,map_fragment:sx,map_pars_fragment:rx,map_particle_fragment:ax,map_particle_pars_fragment:ox,metalnessmap_fragment:lx,metalnessmap_pars_fragment:cx,morphinstance_vertex:hx,morphcolor_vertex:ux,morphnormal_vertex:fx,morphtarget_pars_vertex:dx,morphtarget_vertex:px,normal_fragment_begin:mx,normal_fragment_maps:gx,normal_pars_fragment:vx,normal_pars_vertex:xx,normal_vertex:yx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:Mx,clearcoat_normal_fragment_maps:bx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:wx,opaque_fragment:Ex,packing:Tx,premultiplied_alpha_fragment:Ax,project_vertex:Rx,dithering_fragment:Cx,dithering_pars_fragment:Px,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Nx,shadowmap_vertex:Fx,shadowmask_pars_fragment:Ux,skinbase_vertex:Ox,skinning_pars_vertex:Bx,skinning_vertex:zx,skinnormal_vertex:kx,specularmap_fragment:Hx,specularmap_pars_fragment:Vx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Wx,transmission_fragment:Xx,transmission_pars_fragment:qx,uv_pars_fragment:Yx,uv_pars_vertex:$x,uv_vertex:Zx,worldpos_vertex:Jx,background_vert:Kx,background_frag:jx,backgroundCube_vert:Qx,backgroundCube_frag:ty,cube_vert:ey,cube_frag:ny,depth_vert:iy,depth_frag:sy,distance_vert:ry,distance_frag:ay,equirect_vert:oy,equirect_frag:ly,linedashed_vert:cy,linedashed_frag:hy,meshbasic_vert:uy,meshbasic_frag:fy,meshlambert_vert:dy,meshlambert_frag:py,meshmatcap_vert:my,meshmatcap_frag:gy,meshnormal_vert:vy,meshnormal_frag:xy,meshphong_vert:yy,meshphong_frag:_y,meshphysical_vert:My,meshphysical_frag:by,meshtoon_vert:Sy,meshtoon_frag:wy,points_vert:Ey,points_frag:Ty,shadow_vert:Ay,shadow_frag:Ry,sprite_vert:Cy,sprite_frag:Py},Hs=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vn(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Bi});r.uniforms.tEquirect.value=e;let a=new Lt(s,r),o=e.minFilter;return e.minFilter===Qe&&(e.minFilter=Oe),new hs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},hc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hs(1,10,null),this._boxMesh=new Lt(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===zi||t.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=pp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uc(i,t,e){return new Hs(i,{minFilter:Qe,generateMipmaps:t,type:xn,colorSpace:aa,depthBuffer:e})}function Pr(i,t,e){return new kt({name:i,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:je,blending:Bi,depthTest:!1,depthWrite:!1})}function dp(i){return Pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pp(i){return Pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Iy=256,mp=256,Ly=512,Tu=class{constructor(t){this._cubeMapGenerator=new hc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(oc(6/r),16),Iy),o=Math.min(2*a,mp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=uc(a,!1,!1),n.texture.minFilter=Oe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Dy());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===zi||t.mapping===us?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(oc(s),mp),Ly);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Dy(){return Pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var vt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},bi={basic:{uniforms:cn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:cn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:cn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:cn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:cn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:cn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:cn([vt.points,vt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:cn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:cn([vt.common,vt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:cn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:cn([vt.sprite,vt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:cn([vt.common,vt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:cn([vt.lights,vt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};bi.physical={uniforms:cn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var lc={r:0,b:0,g:0},Ny=new te,Fp=new Vt;Fp.set(-1,0,0,0,1,0,0,0,1);function Fy(i,t,e,n,s,r){let a=new Rt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function y(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let v=b.mapping;(v===zi||v===us||v===ba||v===Sa)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(T):b=t.get(b)}return b}function p(T){let b=T.background,v=d.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(T,v));let S=T.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==S){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new Tu(i)),v.renderTarget=g.fromTexture(b,S,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function m(T){let b=!1,v=y(T);v===null?x(a,o):v&&v.isColor&&(x(v,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(T,b){let v=y(b);v&&v.isCubeTexture?(c===void 0&&(c=new Lt(new vn(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:ks(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fp),c.material.toneMapped=Qt.getTransfer(v.colorSpace)!==oe,(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Lt(new ze(2,2),new kt({name:"BackgroundMaterial",uniforms:ks(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(v.colorSpace)!==oe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function x(T,b){T.getRGB(lc,_u(i)),e.buffers.color.setClear(lc.r,lc.g,lc.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),o=b,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,x(a,o)},render:m,addToRenderList:_,dispose:M}}function Uy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(P,N,D,U,B){let z=!1,k=u(P,U,D,N);r!==k&&(r=k,c(r.object)),z=d(P,U,D,B),z&&g(P,U,D,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(P,N,D,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,N,D,U){let B=U.wireframe===!0,z=n[N.id];z===void 0&&(z={},n[N.id]=z);let k=P.isInstancedMesh===!0?P.id:0,J=z[k];J===void 0&&(J={},z[k]=J);let W=J[D.id];W===void 0&&(W={},J[D.id]=W);let Q=W[B];return Q===void 0&&(Q=f(l()),W[B]=Q),Q}function f(P){let N=[],D=[],U=[];for(let B=0;B<e;B++)N[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:U,object:P,attributes:{},index:null}}function d(P,N,D,U){let B=r.attributes,z=N.attributes,k=0,J=D.getAttributes();for(let W in J)if(J[W].location>=0){let pt=B[W],_t=z[W];if(_t===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(_t=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(_t=P.instanceColor)),pt===void 0||pt.attribute!==_t||_t&&pt.data!==_t.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function g(P,N,D,U){let B={},z=N.attributes,k=0,J=D.getAttributes();for(let W in J)if(J[W].location>=0){let pt=z[W];pt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(pt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(pt=P.instanceColor));let _t={};_t.attribute=pt,pt&&pt.data&&(_t.data=pt.data),B[W]=_t,k++}r.attributes=B,r.attributesNum=k,r.index=U}function y(){let P=r.newAttributes;for(let N=0,D=P.length;N<D;N++)P[N]=0}function p(P){m(P,0)}function m(P,N){let D=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;D[P]=1,U[P]===0&&(i.enableVertexAttribArray(P),U[P]=1),B[P]!==N&&(i.vertexAttribDivisor(P,N),B[P]=N)}function _(){let P=r.newAttributes,N=r.enabledAttributes;for(let D=0,U=N.length;D<U;D++)N[D]!==P[D]&&(i.disableVertexAttribArray(D),N[D]=0)}function x(P,N,D,U,B,z,k){k===!0?i.vertexAttribIPointer(P,N,D,B,z):i.vertexAttribPointer(P,N,D,U,B,z)}function M(P,N,D,U){y();let B=U.attributes,z=D.getAttributes(),k=N.defaultAttributeValues;for(let J in z){let W=z[J];if(W.location>=0){let Q=B[J];if(Q===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){let pt=Q.normalized,_t=Q.itemSize,Wt=t.get(Q);if(Wt===void 0)continue;let K=Wt.buffer,ut=Wt.type,Mt=Wt.bytesPerElement,At=ut===i.INT||ut===i.UNSIGNED_INT||Q.gpuType===wl;if(Q.isInterleavedBufferAttribute){let dt=Q.data,Ht=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Ee=Q.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Pt=0;Pt<W.locationSize;Pt++)m(W.location+Pt,dt.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)p(W.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Pt=0;Pt<W.locationSize;Pt++)x(W.location+Pt,_t/W.locationSize,ut,pt,Ht*Mt,(Ee+_t/W.locationSize*Pt)*Mt,At)}else{if(Q.isInstancedBufferAttribute){for(let dt=0;dt<W.locationSize;dt++)m(W.location+dt,Q.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let dt=0;dt<W.locationSize;dt++)p(W.location+dt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let dt=0;dt<W.locationSize;dt++)x(W.location+dt,_t/W.locationSize,ut,pt,_t*Mt,_t/W.locationSize*dt*Mt,At)}}else if(k!==void 0){let pt=k[J];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(W.location,pt);break;case 3:i.vertexAttrib3fv(W.location,pt);break;case 4:i.vertexAttrib4fv(W.location,pt);break;default:i.vertexAttrib1fv(W.location,pt)}}}}_()}function T(){C();for(let P in n){let N=n[P];for(let D in N){let U=N[D];for(let B in U){let z=U[B];for(let k in z)h(z[k].object),delete z[k];delete U[B]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let D in N){let U=N[D];for(let B in U){let z=U[B];for(let k in z)h(z[k].object),delete z[k];delete U[B]}}delete n[P.id]}function v(P){for(let N in n){let D=n[N];for(let U in D){let B=D[U];if(B[P.id]===void 0)continue;let z=B[P.id];for(let k in z)h(z[k].object),delete z[k];delete B[P.id]}}}function S(P){for(let N in n){let D=n[N],U=P.isInstancedMesh===!0?P.id:0,B=D[U];if(B!==void 0){for(let z in B){let k=B[z];for(let J in k)h(k[J].object),delete k[J];delete B[z]}delete D[U],Object.keys(D).length===0&&delete n[N]}}}function C(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:p,disableUnusedAttributes:_}}function Oy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function By(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==yn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==In&&v!==Ln&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:M,maxSamples:T,samples:b}}function zy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Qn,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,x=_*4,M=m.clippingState||null;l.value=M,M=h(g,f,x,d);for(let T=0;T!==x;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=d+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,M=d;x!==y;++x,M+=4)a.copy(u[x]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,p}}var gp=256,ky=3,Hy=20,Up=256,Op=16,Vy=3,Gy=new I,Wy=new Rt,fc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Gy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Wy));let p=new hs(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gp,oc(t))}_fromTexture(t,e){t.mapping===zi||t.mapping===us?this._setSize(t.image.length===0?gp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=uc(t,!1,!1),n=Math.log2(t)-ky;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Xy(),this._integrationMaterial=qy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Op);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Vy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Up*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Yy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Xy(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Up}u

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
	`)}function qy(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Op}},`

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
	`)}function Yy(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hy}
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
	`)}function $y(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===ba||d===Sa)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new Hs(g.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===ba||d===Sa,y=d===zi||d===us;if(g||y){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new fc(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return g&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new fc(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===ba?f.mapping=zi:d===Sa&&(f.mapping=us),f}function l(f){let d=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Zy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ui("WebGLRenderer: "+n+" extension not supported."),s}}}function Jy(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let p in y)t.update(y[p],i.ARRAY_BUFFER)}function u(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=y!==null?y.count:p.count-1,x=p.count>=65535?da:fa,M=new x(Math.ceil(_/3)*6,1),T=M.array;if(y!==null){let v=y.array;m=y.version;for(let S=0,C=0;S<_;S+=3){let A=v[S+0],P=v[S+1],N=v[S+2];T[C++]=A,T[C++]=P,T[C++]=P,T[C++]=N,T[C++]=N,T[C++]=A}}else{m=p.version;for(let v=0,S=0;v<_;v+=3){let C=v+0,A=v+1,P=v+2;T[S++]=C,T[S++]=A,T[S++]=A,T[S++]=P,T[S++]=P,T[S++]=C}}M.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,M)}function f(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Ky(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let y=0;for(let p=0;p<d;p++)y+=f[p];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function jy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Qy(i,t,e){let n=new WeakMap,s=new ge;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),y===!0&&(x=3);let M=o.attributes.position.count*x,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*T*4*u),v=new ha(b,M,T,u);v.type=Ln,v.needsUpdate=!0;let S=x*4;for(let A=0;A<u;A++){let P=p[A],N=m[A],D=_[A],U=M*T*4*A;for(let B=0;B<P.count;B++){let z=B*S;d===!0&&(s.fromBufferAttribute(P,B),b[U+z+0]=s.x,b[U+z+1]=s.y,b[U+z+2]=s.z,b[U+z+3]=0),g===!0&&(s.fromBufferAttribute(N,B),b[U+z+4]=s.x,b[U+z+5]=s.y,b[U+z+6]=s.z,b[U+z+7]=0),y===!0&&(s.fromBufferAttribute(D,B),b[U+z+8]=s.x,b[U+z+9]=s.y,b[U+z+10]=s.z,b[U+z+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new Ft(M,T)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function t_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var e_={[jh]:"LINEAR_TONE_MAPPING",[Qh]:"REINHARD_TONE_MAPPING",[tu]:"CINEON_TONE_MAPPING",[eu]:"ACES_FILMIC_TONE_MAPPING",[iu]:"AGX_TONE_MAPPING",[su]:"NEUTRAL_TONE_MAPPING",[nu]:"CUSTOM_TONE_MAPPING"};function n_(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new se;h.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let u=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Lt(h,u),d=new _l(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,_=null,x=[],M=!1,T=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let S=0;S<x.length;S++){let C=x[S];C.setSize&&C.setSize(b,v)}},this.setEffects=function(b){x=b,M=x.length>0&&x[0].isRenderPass===!0;let v=a.width,S=a.height;x.length>0&&o===null&&(o=new Ke(v,S,{type:xn,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(v,S,{type:xn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&x.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Fi(v,S),r===!0&&(c.format=_i,c.type=zs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<x.length;A++){let P=x[A];P.setSize&&P.setSize(v,S),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,v){if(p||b.toneMapping===yi&&x.length===0)return!1;if(_=v,v!==null){let S=v.width,C=v.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=yi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=m,p=!0;let v=performance.now(),S=(v-T)/1e3;T=v;let C=a,A=o;for(let P=0;P<x.length;P++){let N=x[P];N.enabled!==!1&&(N.render(b,A,C,S),N.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,u.defines={},Qt.getTransfer(g)===oe&&(u.defines.SRGB_TRANSFER="");let P=e_[y];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(_),b.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Bp=new Be,zp=new Fi(1,1),kp=new ga(1),Hp=new ha,Vp=new nl,Gp=new ma,vp=[],xp=[],yp=new Float32Array(16),_p=new Float32Array(9),Mp=new Float32Array(4);function Ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vp[s];if(r===void 0&&(r=new Float32Array(s),vp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pc(i,t){let e=xp[t];e===void 0&&(e=new Int32Array(t),xp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function i_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function o_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Mp.set(n),i.uniformMatrix2fv(this.addr,!1,Mp),He(e,n)}}function l_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;_p.set(n),i.uniformMatrix3fv(this.addr,!1,_p),He(e,n)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;yp.set(n),i.uniformMatrix4fv(this.addr,!1,yp),He(e,n)}}function h_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function p_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function mc(i){return i.version===0&&(i.compareFunction=gu,i.needsUpdate=!0),i}function x_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=mc(zp):r=Bp,e.setTexture2D(t||r,s)}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vp,s)}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=mc(kp):r=Gp,e.setTextureCube(t||r,s)}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hp,s)}function b_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return M_}}function S_(i,t){i.uniform1fv(this.addr,t)}function w_(i,t){let e=Ir(t,this.size,2);i.uniform2fv(this.addr,e)}function E_(i,t){let e=Ir(t,this.size,3);i.uniform3fv(this.addr,e)}function T_(i,t){let e=Ir(t,this.size,4);i.uniform4fv(this.addr,e)}function A_(i,t){let e=Ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function R_(i,t){let e=Ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function C_(i,t){let e=Ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function P_(i,t){i.uniform1iv(this.addr,t)}function I_(i,t){i.uniform2iv(this.addr,t)}function L_(i,t){i.uniform3iv(this.addr,t)}function D_(i,t){i.uniform4iv(this.addr,t)}function N_(i,t){i.uniform1uiv(this.addr,t)}function F_(i,t){i.uniform2uiv(this.addr,t)}function U_(i,t){i.uniform3uiv(this.addr,t)}function O_(i,t){i.uniform4uiv(this.addr,t)}function B_(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=mc(zp):a=Bp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function z_(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vp,r[a])}function k_(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=mc(kp):a=Gp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function H_(i,t,e){let n=this.cache,s=t.length,r=pc(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),He(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hp,r[a])}function V_(i){switch(i){case 5126:return S_;case 35664:return w_;case 35665:return E_;case 35666:return T_;case 35674:return A_;case 35675:return R_;case 35676:return C_;case 5124:case 35670:return P_;case 35667:case 35671:return I_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return F_;case 36295:return U_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return H_}}var Au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b_(e.type)}},Ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V_(e.type)}},Cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},wu=/(\w+)(\])?(\[|\.)?/g;function bp(i,t){i.seq.push(t),i.map[t.id]=t}function G_(i,t,e){let n=i.name,s=n.length;for(wu.lastIndex=0;;){let r=wu.exec(n),a=wu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){bp(e,c===void 0?new Au(o,i,t):new Ru(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Cu(o),bp(e,u)),e=u}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);G_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Sp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var W_=37297,X_=0;function q_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var wp=new Vt;function Y_(i){Qt._getMatrix(wp,Qt.workingColorSpace,i);let t=`mat3( ${wp.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case oa:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ep(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+q_(i.getShaderSource(t),o)}else return r}function $_(i,t){let e=Y_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z_={[jh]:"Linear",[Qh]:"Reinhard",[tu]:"Cineon",[eu]:"ACESFilmic",[iu]:"AgX",[su]:"Neutral",[nu]:"Custom"};function J_(i,t){let e=Z_[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cc=new I;function K_(){Qt.getLuminanceCoefficients(cc);let i=cc.x.toFixed(4),t=cc.y.toFixed(4),e=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function Q_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function La(i){return i!==""}function Tp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ap(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(i){return i.replace(e1,n1)}function n1(i,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Pu(e)}var i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rp(i){return i.replace(i1,s1)}function s1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var r1={[_a]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function a1(i){return r1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var o1={[us]:"ENVMAP_MODE_REFRACTION"};function l1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":o1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c1={[Kh]:"ENVMAP_BLENDING_MULTIPLY",[Yd]:"ENVMAP_BLENDING_MIX",[$d]:"ENVMAP_BLENDING_ADD"};function h1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":c1[i.combine]||"ENVMAP_BLENDING_NONE"}function u1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=a1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=l1(e),u=h1(e),f=j_(e),d=Q_(r),g=s.createProgram(),y,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(La).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(La).join(`
`),p.length>0&&(p+=`
`)):(y=[Cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),p=[Cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?$t.tonemapping_pars_fragment:"",e.toneMapping!==yi?J_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,$_("linearToOutputTexel",e.outputColorSpace),K_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),a=Pu(a),a=Tp(a,e),a=Ap(a,e),o=Pu(o),o=Tp(o,e),o=Ap(o,e),a=Rp(a),o=Rp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",e.glslVersion===vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+y+a,x=m+p+o,M=Sp(s,s.VERTEX_SHADER,_),T=Sp(s,s.FRAGMENT_SHADER,x);s.attachShader(g,M),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(T)||"",U=P.trim(),B=N.trim(),z=D.trim(),k=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,T);else{let W=Ep(s,M,"vertex"),Q=Ep(s,T,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+W+`
`+Q)}else U!==""?Nt("WebGLProgram: Program Info Log:",U):(B===""||z==="")&&(J=!1);J&&(A.diagnostics={runnable:k,programLog:U,vertexShader:{log:B,prefix:y},fragmentShader:{log:z,prefix:p}})}s.deleteShader(M),s.deleteShader(T),v=new Cr(s,g),S=t1(s,g)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,W_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var f1=0,Iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lu(t),e.set(t,n)),n}},Lu=class{constructor(t){this.id=f1++,this.code=t,this.usedTimes=0}};function d1(i){return i===fs||i===Ra||i===Ca}function p1(i,t,e,n,s,r){let a=new Mr,o=new Iu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,S,C,A,P,N){let D=A.fog,U=P.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||B,z),J=f[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&Nt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,pt=Q!==void 0?Q.length:0,_t=0;U.morphAttributes.position!==void 0&&(_t=1),U.morphAttributes.normal!==void 0&&(_t=2),U.morphAttributes.color!==void 0&&(_t=3);let Wt,K,ut,Mt;if(J){let gt=bi[J];Wt=gt.vertexShader,K=gt.fragmentShader}else{Wt=v.vertexShader,K=v.fragmentShader;let gt=o.getVertexShaderStage(v),Yt=o.getFragmentShaderStage(v);o.update(v,gt,Yt),ut=gt.id,Mt=Yt.id}let At=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Ht=P.isInstancedMesh===!0,Ee=P.isBatchedMesh===!0,Pt=!!v.map,ie=!!v.matcap,he=!!k,Kt=he&&k.isPMREMTexture===!0,Ze=!!v.aoMap,Te=!!v.lightMap,Fn=!!v.bumpMap&&v.wireframe===!1,ve=!!v.normalMap,qn=!!v.displacementMap,Je=!!v.emissiveMap,Tn=!!v.metalnessMap,Un=!!v.roughnessMap,On=v.anisotropy>0,O=v.clearcoat>0,Bn=v.diffuseRoughness>0,xe=v.dispersion>0,ye=v.retroreflectivity>0,ot=v.iridescence>0,Ne=v.sheen>0,Ot=v.transmission>0,Gt=On&&!!v.anisotropyMap,R=O&&!!v.clearcoatMap,w=O&&!!v.clearcoatNormalMap,H=O&&!!v.clearcoatRoughnessMap,tt=Bn&&!!v.diffuseRoughnessMap,j=ot&&!!v.iridescenceMap,rt=ot&&!!v.iridescenceThicknessMap,lt=Ne&&!!v.sheenColorMap,$=Ne&&!!v.sheenRoughnessMap,Z=!!v.specularMap,at=!!v.specularColorMap,bt=!!v.specularIntensityMap,L=Ot&&!!v.transmissionMap,Y=Ot&&!!v.thicknessMap,et=!!v.gradientMap,st=!!v.alphaMap,ft=v.alphaTest>0,mt=!!v.alphaHash,Bt=!!v.extensions,nt=yi;v.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(nt=i.toneMapping);let qt=Kt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Tt={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Wt,fragmentShader:K,defines:v.defines,customVertexShaderID:ut,customFragmentShaderID:Mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:Ee,batchingColor:Ee&&P._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&P.instanceColor!==null,instancingMorph:Ht&&P.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:ie,envMap:he,envMapMode:he&&k.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?qt.length-1:null,envMapSize:Kt?qt[0].width:null,aoMap:Ze,lightMap:Te,bumpMap:Fn,normalMap:ve,displacementMap:qn,emissiveMap:Je,normalMapObjectSpace:ve&&v.normalMapType===Kd,normalMapTangentSpace:ve&&v.normalMapType===du,packedNormalMap:ve&&v.normalMapType===du&&d1(v.normalMap.format),metalnessMap:Tn,roughnessMap:Un,anisotropy:On,anisotropyMap:Gt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:Bn,diffuseRoughnessMap:tt,dispersion:xe,retroreflection:ye,iridescence:ot,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:Ne,sheenColorMap:lt,sheenRoughnessMap:$,specularMap:Z,specularColorMap:at,specularIntensityMap:bt,transmission:Ot,transmissionMap:L,thicknessMap:Y,gradientMap:et,opaque:v.transparent===!1&&v.blending===Ar&&v.alphaToCoverage===!1,alphaMap:st,alphaTest:ft,alphaHash:mt,combine:v.combine,mapUv:Pt&&d(v.map.channel),aoMapUv:Ze&&d(v.aoMap.channel),lightMapUv:Te&&d(v.lightMap.channel),bumpMapUv:Fn&&d(v.bumpMap.channel),normalMapUv:ve&&d(v.normalMap.channel),displacementMapUv:qn&&d(v.displacementMap.channel),emissiveMapUv:Je&&d(v.emissiveMap.channel),metalnessMapUv:Tn&&d(v.metalnessMap.channel),roughnessMapUv:Un&&d(v.roughnessMap.channel),anisotropyMapUv:Gt&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(v.sheenRoughnessMap.channel),specularMapUv:Z&&d(v.specularMap.channel),specularColorMapUv:at&&d(v.specularColorMap.channel),specularIntensityMapUv:bt&&d(v.specularIntensityMap.channel),transmissionMapUv:L&&d(v.transmissionMap.channel),thicknessMapUv:Y&&d(v.thicknessMap.channel),alphaMapUv:st&&d(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ve||On),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(Pt||st),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:_t,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&Qt.getTransfer(v.map.colorSpace)===oe,decodeVideoTextureEmissive:Je&&v.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(v.emissiveMap.colorSpace)===oe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Se,flipSided:v.side===je,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Bt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&v.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function y(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(p(S,v),m(S,v)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=f[v.type],C;if(S){let A=bi[S];C=hp.clone(A.uniforms)}else C=v.uniforms;return C}function x(v,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new u1(i,S,v,s),c.push(C),h.set(S,C)),C}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:x,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:b}}function m1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function g1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ip(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,y,p,m){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:p,group:m},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=p,_.group=m),t++,_}function l(f,d,g,y,p,m,_){_.reversedDepth===!0&&(p=-p);let x=o(f,d,g,y,p,m);g.transmission>0?n.push(x):g.transparent===!0?s.push(x):e.push(x)}function c(f,d,g,y,p,m){let _=o(f,d,g,y,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||g1),n.length>1&&n.sort(d||Pp),s.length>1&&s.sort(d||Pp)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function v1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ip,i.set(n,[a])):s>=r.length?(a=new Ip,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function x1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Rt};break;case"SpotLight":e={position:new I,direction:new I,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function y1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _1=0;function M1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function b1(i){let t=new x1,e=y1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new te,a=new te;function o(c){let h=0,u=0,f=0,d=0,g=0,y=0,p=0,m=0,_=0,x=0,M=0,T=0,b=0,v=0,S=0,C=0;c.sort(M1);for(let P=0,N=c.length;P<N;P++){let D=c[P],U=D.color,B=D.intensity,z=D.distance,k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===fs?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=U.r*B,u+=U.g*B,f+=U.b*B;else if(D.isSunLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=k;let pt=W.getViewportCount();for(let _t=0;_t<pt;_t++)n.sunShadowMatrix[y+_t]=W.getMatrix(_t),n.sunShadowCascade[y+_t]=W._cascadeData[_t];y+=pt,g++}n.sun[d]=J,d++}else if(D.isDirectionalLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=D.shadow.matrix,T++}n.directional[p]=J,p++}else if(D.isSpotLight){let J=t.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(U).multiplyScalar(B),J.distance=z,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[_]=J;let W=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,W.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[_]=W.matrix,D.castShadow){let Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=k,v++}_++}else if(D.isRectAreaLight){let J=t.get(D);J.color.copy(U).multiplyScalar(B),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[x]=J,x++}else if(D.isPointLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=D.shadow.matrix,b++}n.point[m]=J,m++}else if(D.isHemisphereLight){let J=t.get(D);J.skyColor.copy(D.color).multiplyScalar(B),J.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[M]=J,M++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==x||A.hemiLength!==M||A.numSunShadows!==g||A.numDirectionalShadows!==T||A.numPointShadows!==b||A.numSpotShadows!==v||A.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=x,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=p,A.pointLength=m,A.spotLength=_,A.rectAreaLength=x,A.hemiLength=M,A.numSunShadows=g,A.numDirectionalShadows=T,A.numPointShadows=b,A.numSpotShadows=v,A.numSpotMaps=S,n.version=_1++)}function l(c,h){let u=0,f=0,d=0,g=0,y=0,p=0,m=h.matrixWorldInverse;for(let _=0,x=c.length;_<x;_++){let M=c[_];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(M.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Lp(i){let t=new b1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function S1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Lp(i),t.set(s,[o])):r>=a.length?(o=new Lp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E1=`uniform sampler2D shadow_pass;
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
}`,T1=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],A1=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Dp=new te,Ia=new I,Eu=new I;function R1(i,t,e){let n=new Ds,s=new Ft,r=new Ft,a=new ge,o=new ll,l=new cl,c={},h=e.maxTextureSize,u={[gi]:je,[je]:gi,[Se]:Se},f=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:w1,fragmentShader:E1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new se;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Lt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_a;let m=this.type;this.render=function(b,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Id&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_a);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Bi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=m!==this.type;D&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=b.length;U<B;U++){let z=b[U],k=z.shadow;if(k===void 0){Nt("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let J=k.getFrameExtents();s.multiply(J),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,k.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Tr){if(z.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ke(s.x,s.y,{format:fs,type:xn,minFilter:Oe,magFilter:Oe,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Fi(s.x,s.y,Ln),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=fi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=be,k.map.depthTexture.magFilter=be}else z.isPointLight?(k.map=new Hs(s.x),k.map.depthTexture=new ga(s.x,ni)):(k.map=new Ke(s.x,s.y),k.map.depthTexture=new Fi(s.x,s.y,ni)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=fi,this.type===_a?(k.map.depthTexture.compareFunction=W?mu:pu,k.map.depthTexture.minFilter=Oe,k.map.depthTexture.magFilter=Oe):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=be,k.map.depthTexture.magFilter=be);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,S);let pt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let _t=0;_t<Q;_t++){let Wt=k.getCamera(_t);if(z.isPointLight){let K=k.camera,ut=k.matrix,Mt=z.distance||K.far;Mt!==K.far&&(K.far=Mt,K.updateProjectionMatrix()),Ia.setFromMatrixPosition(z.matrixWorld),K.position.copy(Ia),Eu.copy(K.position),Eu.add(T1[_t]),K.up.copy(A1[_t]),K.lookAt(Eu),K.updateMatrixWorld(),ut.makeTranslation(-Ia.x,-Ia.y,-Ia.z),Dp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Dp,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,_t),i.clear();else{_t===0&&(i.setRenderTarget(k.map),i.clear());let K=k.getViewport(_t);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(a)}n=k.getFrustum(_t),M(v,S,Wt,z,pt,this.type)}k.isPointLightShadow!==!0&&this.type===Tr&&_(k,S),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(C,A,P)};function _(b,v){let S=t.update(y);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ke(s.x,s.y,{format:fs,type:xn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,S,f,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,S,d,y,null)}function x(b,v,S,C){let A=null,P=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)A=P;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=A.uuid,D=v.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let B=U[D];B===void 0&&(B=A.clone(),U[D]=B,v.addEventListener("dispose",T)),A=B}if(A.visible=v.visible,A.wireframe=v.wireframe,C===Tr?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=i.properties.get(A);N.light=S}return A}function M(b,v,S,C,A,P){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===Tr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let U=t.update(b),B=b.material;if(Array.isArray(B)){let z=U.groups;for(let k=0,J=z.length;k<J;k++){let W=z[k],Q=B[W.materialIndex];if(Q&&Q.visible){let pt=x(b,Q,C,P);b.onBeforeShadow(i,b,v,S,U,pt,W),i.renderBufferDirect(S,null,U,pt,b,W),b.onAfterShadow(i,b,v,S,U,pt,W)}}}else if(B.visible){let z=x(b,B,C,P);b.onBeforeShadow(i,b,v,S,U,z,null),i.renderBufferDirect(S,null,U,z,b,null),b.onAfterShadow(i,b,v,S,U,z,null)}}let D=b.children;for(let U=0,B=D.length;U<B;U++)M(D[U],v,S,C,A,P)}function T(b){b.target.removeEventListener("dispose",T);for(let S in c){let C=c[S],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function C1(i,t){function e(){let L=!1,Y=new ge,et=null,st=new ge(0,0,0,0);return{setMask:function(ft){et!==ft&&!L&&(i.colorMask(ft,ft,ft,ft),et=ft)},setLocked:function(ft){L=ft},setClear:function(ft,mt,Bt,nt,qt){qt===!0&&(ft*=nt,mt*=nt,Bt*=nt),Y.set(ft,mt,Bt,nt),st.equals(Y)===!1&&(i.clearColor(ft,mt,Bt,nt),st.copy(Y))},reset:function(){L=!1,et=null,st.set(-1,0,0,0)}}}function n(){let L=!1,Y=!1,et=null,st=null,ft=null;return{setReversed:function(mt){if(Y!==mt){let Bt=t.get("EXT_clip_control");mt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),Y=mt;let nt=ft;ft=null,this.setClear(nt)}},getReversed:function(){return Y},setTest:function(mt){mt?dt(i.DEPTH_TEST):Ht(i.DEPTH_TEST)},setMask:function(mt){et!==mt&&!L&&(i.depthMask(mt),et=mt)},setFunc:function(mt){if(Y&&(mt=lp[mt]),st!==mt){switch(mt){case Wo:i.depthFunc(i.NEVER);break;case Xo:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case xr:i.depthFunc(i.LEQUAL);break;case Yo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=mt}},setLocked:function(mt){L=mt},setClear:function(mt){ft!==mt&&(ft=mt,Y&&(mt=1-mt),i.clearDepth(mt))},reset:function(){L=!1,et=null,st=null,ft=null,Y=!1}}}function s(){let L=!1,Y=null,et=null,st=null,ft=null,mt=null,Bt=null,nt=null,qt=null;return{setTest:function(Tt){L||(Tt?dt(i.STENCIL_TEST):Ht(i.STENCIL_TEST))},setMask:function(Tt){Y!==Tt&&!L&&(i.stencilMask(Tt),Y=Tt)},setFunc:function(Tt,gt,Yt){(et!==Tt||st!==gt||ft!==Yt)&&(i.stencilFunc(Tt,gt,Yt),et=Tt,st=gt,ft=Yt)},setOp:function(Tt,gt,Yt){(mt!==Tt||Bt!==gt||nt!==Yt)&&(i.stencilOp(Tt,gt,Yt),mt=Tt,Bt=gt,nt=Yt)},setLocked:function(Tt){L=Tt},setClear:function(Tt){qt!==Tt&&(i.clearStencil(Tt),qt=Tt)},reset:function(){L=!1,Y=null,et=null,st=null,ft=null,mt=null,Bt=null,nt=null,qt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],y=null,p=!1,m=null,_=null,x=null,M=null,T=null,b=null,v=null,S=new Rt(0,0,0),C=0,A=!1,P=null,N=null,D=null,U=null,B=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=J>=2);let Q=null,pt={},_t=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),K=new ge().fromArray(_t),ut=new ge().fromArray(Wt);function Mt(L,Y,et,st){let ft=new Uint8Array(4),mt=i.createTexture();i.bindTexture(L,mt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<et;Bt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(Y+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return mt}let At={};At[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(xr),ve(!1),qn($h),dt(i.CULL_FACE),Te(Bi);function dt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ht(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ee(L,Y){return L===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Y&&f[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),f[i.DRAW_FRAMEBUFFER]=Y,f[i.READ_FRAMEBUFFER]=Y,!0):f[L]===Y?!1:(i.bindFramebuffer(L,Y),f[L]=Y,!0)}function Pt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),f[L]||null}function ie(L,Y){let et=g,st=!1;if(L){et=d.get(Y),et===void 0&&(et=[],d.set(Y,et));let ft=L.textures;if(et.length!==ft.length||et[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Bt=ft.length;mt<Bt;mt++)et[mt]=i.COLOR_ATTACHMENT0+mt;et.length=ft.length,st=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,st=!0);st&&i.drawBuffers(et)}function he(L){return y!==L?(i.useProgram(L),y=L,!0):!1}let Kt={[Os]:i.FUNC_ADD,[Ld]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};Kt[Nd]=i.MIN,Kt[Fd]=i.MAX;let Ze={[Ud]:i.ZERO,[xi]:i.ONE,[Od]:i.SRC_COLOR,[Ma]:i.SRC_ALPHA,[Vd]:i.SRC_ALPHA_SATURATE,[kd]:i.DST_COLOR,[Bd]:i.DST_ALPHA,[bl]:i.ONE_MINUS_SRC_COLOR,[Bs]:i.ONE_MINUS_SRC_ALPHA,[Hd]:i.ONE_MINUS_DST_COLOR,[zd]:i.ONE_MINUS_DST_ALPHA,[Gd]:i.CONSTANT_COLOR,[Wd]:i.ONE_MINUS_CONSTANT_COLOR,[Xd]:i.CONSTANT_ALPHA,[qd]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(L,Y,et,st,ft,mt,Bt,nt,qt,Tt){if(L===Bi){p===!0&&(Ht(i.BLEND),p=!1);return}if(p===!1&&(dt(i.BLEND),p=!0),L!==vi){if(L!==m||Tt!==A){if((_!==Os||T!==Os)&&(i.blendEquation(i.FUNC_ADD),_=Os,T=Os),Tt)switch(L){case Ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.ONE,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Dt("WebGLState: Invalid blending: ",L);break}else switch(L){case Ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zh:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jh:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",L);break}x=null,M=null,b=null,v=null,S.set(0,0,0),C=0,m=L,A=Tt}return}ft=ft||Y,mt=mt||et,Bt=Bt||st,(Y!==_||ft!==T)&&(i.blendEquationSeparate(Kt[Y],Kt[ft]),_=Y,T=ft),(et!==x||st!==M||mt!==b||Bt!==v)&&(i.blendFuncSeparate(Ze[et],Ze[st],Ze[mt],Ze[Bt]),x=et,M=st,b=mt,v=Bt),(nt.equals(S)===!1||qt!==C)&&(i.blendColor(nt.r,nt.g,nt.b,qt),S.copy(nt),C=qt),m=L,A=!1}function Fn(L,Y){L.side===Se?Ht(i.CULL_FACE):dt(i.CULL_FACE);let et=L.side===je;Y&&(et=!et),ve(et),L.blending===Ar&&L.transparent===!1?Te(Bi):Te(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let st=L.stencilWrite;o.setTest(st),st&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Tn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(L){P!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),P=L)}function qn(L){L!==Cd?(dt(i.CULL_FACE),L!==N&&(L===$h?i.cullFace(i.BACK):L===Pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ht(i.CULL_FACE),N=L}function Je(L){L!==D&&(k&&i.lineWidth(L),D=L)}function Tn(L,Y,et){L?(dt(i.POLYGON_OFFSET_FILL),(U!==Y||B!==et)&&(U=Y,B=et,a.getReversed()&&(Y=-Y,et=-et),i.polygonOffset(Y,et))):Ht(i.POLYGON_OFFSET_FILL)}function Un(L){L?dt(i.SCISSOR_TEST):Ht(i.SCISSOR_TEST)}function On(L){L===void 0&&(L=i.TEXTURE0+z-1),Q!==L&&(i.activeTexture(L),Q=L)}function O(L,Y,et){et===void 0&&(Q===null?et=i.TEXTURE0+z-1:et=Q);let st=pt[et];st===void 0&&(st={type:void 0,texture:void 0},pt[et]=st),(st.type!==L||st.texture!==Y)&&(Q!==et&&(i.activeTexture(et),Q=et),i.bindTexture(L,Y||At[L]),st.type=L,st.texture=Y)}function Bn(){let L=pt[Q];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(L){Dt("WebGLState:",L)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(L){Dt("WebGLState:",L)}}function ot(){try{i.texSubImage2D(...arguments)}catch(L){Dt("WebGLState:",L)}}function Ne(){try{i.texSubImage3D(...arguments)}catch(L){Dt("WebGLState:",L)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Dt("WebGLState:",L)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Dt("WebGLState:",L)}}function R(){try{i.texStorage2D(...arguments)}catch(L){Dt("WebGLState:",L)}}function w(){try{i.texStorage3D(...arguments)}catch(L){Dt("WebGLState:",L)}}function H(){try{i.texImage2D(...arguments)}catch(L){Dt("WebGLState:",L)}}function tt(){try{i.texImage3D(...arguments)}catch(L){Dt("WebGLState:",L)}}function j(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function rt(L,Y){u[L]!==Y&&(i.pixelStorei(L,Y),u[L]=Y)}function lt(L){K.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function $(L){ut.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ut.copy(L))}function Z(L,Y){let et=c.get(Y);et===void 0&&(et=new WeakMap,c.set(Y,et));let st=et.get(L);st===void 0&&(st=i.getUniformBlockIndex(Y,L.name),i.uniformBlockBinding(Y,st,st),et.set(L,st))}function at(L,Y,et){let ft=c.get(Y).get(L);l[ft]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ft,et),l[ft]=et)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,pt={},f={},l={},d=new WeakMap,g=[],y=null,p=!1,m=null,_=null,x=null,M=null,T=null,b=null,v=null,S=new Rt(0,0,0),C=0,A=!1,P=null,N=null,D=null,U=null,B=null,K.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Ht,bindFramebuffer:Ee,getBoundFramebuffer:Pt,drawBuffers:ie,useProgram:he,setBlending:Te,setMaterial:Fn,setFlipSided:ve,setCullFace:qn,setLineWidth:Je,setPolygonOffset:Tn,setScissorTest:Un,activeTexture:On,bindTexture:O,unbindTexture:Bn,compressedTexImage2D:xe,compressedTexImage3D:ye,texImage2D:H,texImage3D:tt,pixelStorei:rt,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:at,texStorage2D:R,texStorage3D:w,texSubImage2D:ot,texSubImage3D:Ne,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Gt,scissor:lt,viewport:$,reset:bt}}function P1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return p?new OffscreenCanvas(R,w):ca("canvas")}function _(R,w,H){let tt=1,j=Gt(R);if((j.width>H||j.height>H)&&(tt=H/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let rt=Math.floor(tt*j.width),lt=Math.floor(tt*j.height);f===void 0&&(f=m(rt,lt));let $=w?m(rt,lt):f;return $.width=rt,$.height=lt,$.getContext("2d").drawImage(R,0,0,rt,lt),Nt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+rt+"x"+lt+")."),$}else return"data"in R&&Nt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function x(R){return R.type===Ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,w,H,tt,j,rt=!1){if(R!==null){if(i[R]!==void 0)return i[R];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===i.RED&&(H===i.FLOAT&&($=i.R32F),H===i.HALF_FLOAT&&($=i.R16F),H===i.UNSIGNED_BYTE&&($=i.R8),H===i.UNSIGNED_SHORT&&lt&&($=lt.R16_EXT),H===i.SHORT&&lt&&($=lt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.R8UI),H===i.UNSIGNED_SHORT&&($=i.R16UI),H===i.UNSIGNED_INT&&($=i.R32UI),H===i.BYTE&&($=i.R8I),H===i.SHORT&&($=i.R16I),H===i.INT&&($=i.R32I)),w===i.RG&&(H===i.FLOAT&&($=i.RG32F),H===i.HALF_FLOAT&&($=i.RG16F),H===i.UNSIGNED_BYTE&&($=i.RG8),H===i.UNSIGNED_SHORT&&lt&&($=lt.RG16_EXT),H===i.SHORT&&lt&&($=lt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RG8UI),H===i.UNSIGNED_SHORT&&($=i.RG16UI),H===i.UNSIGNED_INT&&($=i.RG32UI),H===i.BYTE&&($=i.RG8I),H===i.SHORT&&($=i.RG16I),H===i.INT&&($=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGB8UI),H===i.UNSIGNED_SHORT&&($=i.RGB16UI),H===i.UNSIGNED_INT&&($=i.RGB32UI),H===i.BYTE&&($=i.RGB8I),H===i.SHORT&&($=i.RGB16I),H===i.INT&&($=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGBA8UI),H===i.UNSIGNED_SHORT&&($=i.RGBA16UI),H===i.UNSIGNED_INT&&($=i.RGBA32UI),H===i.BYTE&&($=i.RGBA8I),H===i.SHORT&&($=i.RGBA16I),H===i.INT&&($=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_SHORT&&lt&&($=lt.RGB16_EXT),H===i.SHORT&&lt&&($=lt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),w===i.RGBA){let Z=rt?oa:Qt.getTransfer(j);H===i.FLOAT&&($=i.RGBA32F),H===i.HALF_FLOAT&&($=i.RGBA16F),H===i.UNSIGNED_BYTE&&($=Z===oe?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&lt&&($=lt.RGBA16_EXT),H===i.SHORT&&lt&&($=lt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(R,w){let H;return R?w===null||w===ni||w===zs?H=i.DEPTH24_STENCIL8:w===Ln?H=i.DEPTH32F_STENCIL8:w===Rr&&(H=i.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ni||w===zs?H=i.DEPTH_COMPONENT24:w===Ln?H=i.DEPTH_COMPONENT32F:w===Rr&&(H=i.DEPTH_COMPONENT16),H}function S(R,w){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==be&&R.minFilter!==Oe?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);n.get(R).__ref=w,g.add(w),y.register(R,w,w)}function A(R){let w=n.get(R).__ref;w!==void 0&&(g.delete(w),y.unregister(w))}function P(R){D(R.target)}function N(R){U(R.target)}function D(R){R.removeEventListener("dispose",P),A(R),z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function U(R){R.removeEventListener("dispose",N),A(R),J(R)}function B(){for(let R of g){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):D(w))}g.clear(),u.clear()}function z(R){let w=n.get(R);if(w.__webglInit===void 0)return;let H=R.source,tt=d.get(H);if(tt){let j=tt[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(R),Object.keys(tt).length===0&&d.delete(H)}n.remove(R)}function k(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let H=R.source,tt=d.get(H);delete tt[w.__cacheKey],a.memory.textures--}function J(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&D(H),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let rt=0;rt<w.__webglFramebuffer[j].length;rt++)i.deleteFramebuffer(w.__webglFramebuffer[j][rt]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let tt=R.textures;for(let j=0,rt=tt.length;j<rt;j++){let lt=n.get(tt[j]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(tt[j])}n.remove(R)}let W=0;function Q(){W=0}function pt(){return W}function _t(R){W=R}function Wt(){let R=W;return R>=s.maxTextures&&Nt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function K(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ut(R,w){let H=n.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let tt=R.image;if(tt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(H,R,w);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function Mt(R,w){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Te(H,R,w);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function At(R,w){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Te(H,R,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function dt(R,w){let H=n.get(R);if(R.version>0&&H.__version!==R.version){Fn(H,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let Ht={[Hn]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[Ko]:i.MIRRORED_REPEAT},Ee={[be]:i.NEAREST,[Sl]:i.NEAREST_MIPMAP_NEAREST,[au]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[Zd]:i.LINEAR_MIPMAP_NEAREST,[Qe]:i.LINEAR_MIPMAP_LINEAR},Pt={[Qd]:i.NEVER,[gu]:i.ALWAYS,[tp]:i.LESS,[pu]:i.LEQUAL,[ep]:i.EQUAL,[mu]:i.GEQUAL,[np]:i.GREATER,[ip]:i.NOTEQUAL};function ie(R,w){let H=w.magFilter,tt=w.minFilter;if(w.type===Ln&&w.format!==fi&&w.format!==_i&&t.has("OES_texture_float_linear")===!1&&((H!==be||tt!==be&&tt!==Sl)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=be,tt=tt!==be&&tt!==Oe&&w.mipmaps.length>0?Sl:be),i.texParameteri(R,i.TEXTURE_WRAP_S,Ht[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ht[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ht[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ee[H]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ee[tt]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===be||w.minFilter!==au&&w.minFilter!==Qe||w.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function he(R,w){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",P),C(w));let tt=w.source,j=d.get(tt);j===void 0&&(j={},d.set(tt,j));let rt=K(w);if(rt!==R.__cacheKey){j[rt]===void 0&&(j[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[rt].usedTimes++;let lt=j[R.__cacheKey];lt!==void 0&&(j[R.__cacheKey].usedTimes--,lt.usedTimes===0&&k(w)),R.__cacheKey=rt,R.__webglTexture=j[rt].texture}return H}function Kt(R,w,H){return Math.floor(Math.floor(R/H)/w)}function Ze(R,w,H,tt){let rt=R.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,tt,w.data);else{rt.sort((bt,L)=>bt.start-L.start);let lt=0;for(let bt=1;bt<rt.length;bt++){let L=rt[lt],Y=rt[bt],et=L.start+L.count,st=Kt(Y.start,w.width,4),ft=Kt(L.start,w.width,4);Y.start<=et+1&&st===ft&&Kt(Y.start+Y.count-1,w.width,4)===st?L.count=Math.max(L.count,Y.start+Y.count-L.start):(++lt,rt[lt]=Y)}rt.length=lt+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let bt=0,L=rt.length;bt<L;bt++){let Y=rt[bt],et=Math.floor(Y.start/4),st=Math.ceil(Y.count/4),ft=et%w.width,mt=Math.floor(et/w.width),Bt=st,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,ft,mt,Bt,nt,H,tt,w.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function Te(R,w,H){let tt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=i.TEXTURE_3D);let j=he(R,w),rt=w.source;e.bindTexture(tt,R.__webglTexture,i.TEXTURE0+H);let lt=n.get(rt);if(rt.version!==lt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let nt=Qt.getPrimaries(Qt.workingColorSpace),qt=w.colorSpace===Dn?null:Qt.getPrimaries(w.colorSpace),Tt=w.colorSpace===Dn||nt===qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let Z=_(w.image,!1,s.maxTextureSize);Z=Ot(w,Z);let at=r.convert(w.format,w.colorSpace),bt=r.convert(w.type),L=b(w.internalFormat,at,bt,w.normalized,w.colorSpace,w.isVideoTexture);ie(tt,w);let Y,et=w.mipmaps,st=w.isVideoTexture!==!0,ft=lt.__version===void 0||j===!0,mt=rt.dataReady,Bt=S(w,Z);if(w.isDepthTexture)L=v(w.format===_i,w.type),ft&&(st?e.texStorage2D(i.TEXTURE_2D,1,L,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,L,Z.width,Z.height,0,at,bt,null));else if(w.isDataTexture)if(et.length>0){st&&ft&&e.texStorage2D(i.TEXTURE_2D,Bt,L,et[0].width,et[0].height);for(let nt=0,qt=et.length;nt<qt;nt++)Y=et[nt],st?mt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,bt,Y.data):e.texImage2D(i.TEXTURE_2D,nt,L,Y.width,Y.height,0,at,bt,Y.data);w.generateMipmaps=!1}else st?(ft&&e.texStorage2D(i.TEXTURE_2D,Bt,L,Z.width,Z.height),mt&&Ze(w,Z,at,bt)):e.texImage2D(i.TEXTURE_2D,0,L,Z.width,Z.height,0,at,bt,Z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){st&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,L,et[0].width,et[0].height,Z.depth);for(let nt=0,qt=et.length;nt<qt;nt++)if(Y=et[nt],w.format!==yn)if(at!==null)if(st){if(mt)if(w.layerUpdates.size>0){let Tt=Su(Y.width,Y.height,w.format,w.type);for(let gt of w.layerUpdates){let Yt=Y.data.subarray(gt*Tt/Y.data.BYTES_PER_ELEMENT,(gt+1)*Tt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,gt,Y.width,Y.height,1,at,Yt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,Z.depth,at,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,L,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,Z.depth,at,bt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,L,Y.width,Y.height,Z.depth,0,at,bt,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{st&&ft&&e.texStorage2D(i.TEXTURE_2D,Bt,L,et[0].width,et[0].height);for(let nt=0,qt=et.length;nt<qt;nt++)Y=et[nt],w.format!==yn?at!==null?st?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,L,Y.width,Y.height,0,Y.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?mt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,Y.width,Y.height,at,bt,Y.data):e.texImage2D(i.TEXTURE_2D,nt,L,Y.width,Y.height,0,at,bt,Y.data)}else if(w.isDataArrayTexture)if(st){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,L,Z.width,Z.height,Z.depth),mt)if(w.layerUpdates.size>0){let nt=Su(Z.width,Z.height,w.format,w.type);for(let qt of w.layerUpdates){let Tt=Z.data.subarray(qt*nt/Z.data.BYTES_PER_ELEMENT,(qt+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qt,Z.width,Z.height,1,at,bt,Tt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,bt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,Z.width,Z.height,Z.depth,0,at,bt,Z.data);else if(w.isData3DTexture)st?(ft&&e.texStorage3D(i.TEXTURE_3D,Bt,L,Z.width,Z.height,Z.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,bt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,L,Z.width,Z.height,Z.depth,0,at,bt,Z.data);else if(w.isFramebufferTexture){if(ft)if(st)e.texStorage2D(i.TEXTURE_2D,Bt,L,Z.width,Z.height);else{let nt=Z.width,qt=Z.height;for(let Tt=0;Tt<Bt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,L,nt,qt,0,at,bt,null),nt>>=1,qt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==nt){nt.appendChild(Z),u.add(w),nt.onpaint=Yt=>{let Ie=Yt.changedElements;for(let Yn of u)Ie.includes(Yn.image)&&(Yn.needsUpdate=!0)},nt.requestPaint();return}let qt;try{qt=nt.getElementImageDefaultSize(Z)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;nt.requestPaint();return}let Tt=Math.ceil(qt.width),gt=Math.ceil(qt.height);if(Tt===0||gt===0)return;(ft||R.__width!==Tt||R.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Tt,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Tt,R.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Tt,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&ft){let nt=Gt(et[0]);e.texStorage2D(i.TEXTURE_2D,Bt,L,nt.width,nt.height)}for(let nt=0,qt=et.length;nt<qt;nt++)Y=et[nt],st?mt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,bt,Y):e.texImage2D(i.TEXTURE_2D,nt,L,at,bt,Y);w.generateMipmaps=!1}else if(st){if(ft){let nt=Gt(Z);e.texStorage2D(i.TEXTURE_2D,Bt,L,nt.width,nt.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,bt,Z)}else e.texImage2D(i.TEXTURE_2D,0,L,at,bt,Z);x(w)&&w.mipmapsAutoUpdate===!0&&M(tt),lt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Fn(R,w,H){if(w.image.length!==6)return;let tt=he(R,w),j=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let rt=n.get(j);if(j.version!==rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+H);let lt=Qt.getPrimaries(Qt.workingColorSpace),$=w.colorSpace===Dn?null:Qt.getPrimaries(w.colorSpace),Z=w.colorSpace===Dn||lt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=w.isCompressedTexture||w.image[0].isCompressedTexture,bt=w.image[0]&&w.image[0].isDataTexture,L=[];for(let gt=0;gt<6;gt++)!at&&!bt?L[gt]=_(w.image[gt],!0,s.maxCubemapSize):L[gt]=bt?w.image[gt].image:w.image[gt],L[gt]=Ot(w,L[gt]);let Y=L[0],et=r.convert(w.format,w.colorSpace),st=r.convert(w.type),ft=b(w.internalFormat,et,st,w.normalized,w.colorSpace),mt=w.isVideoTexture!==!0,Bt=rt.__version===void 0||tt===!0,nt=j.dataReady,qt=S(w,Y);ie(i.TEXTURE_CUBE_MAP,w);let Tt;if(w.isDepthTexture){if(ft=v(w.format===_i,w.type),Bt)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ft,Y.width,Y.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,Y.width,Y.height,0,et,st,null)}else if(at){mt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,ft,Y.width,Y.height);for(let gt=0;gt<6;gt++){Tt=L[gt].mipmaps;for(let Yt=0;Yt<Tt.length;Yt++){let Ie=Tt[Yt];w.format!==yn?et!==null?mt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Yt,0,0,Ie.width,Ie.height,et,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Yt,ft,Ie.width,Ie.height,0,Ie.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Yt,0,0,Ie.width,Ie.height,et,st,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Yt,ft,Ie.width,Ie.height,0,et,st,Ie.data)}}}else{if(Tt=w.mipmaps,mt&&Bt){Tt.length>0&&qt++;let gt=Gt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,ft,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(bt){mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,L[gt].width,L[gt].height,et,st,L[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,L[gt].width,L[gt].height,0,et,st,L[gt].data);for(let Yt=0;Yt<Tt.length;Yt++){let Yn=Tt[Yt].image[gt].image;mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Yt+1,0,0,Yn.width,Yn.height,et,st,Yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Yt+1,ft,Yn.width,Yn.height,0,et,st,Yn.data)}}else{mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,et,st,L[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ft,et,st,L[gt]);for(let Yt=0;Yt<Tt.length;Yt++){let Ie=Tt[Yt];mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Yt+1,0,0,et,st,Ie.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Yt+1,ft,et,st,Ie.image[gt])}}}x(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),rt.__version=j.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ve(R,w,H,tt,j,rt){let lt=r.convert(H.format,H.colorSpace),$=r.convert(H.type),Z=b(H.internalFormat,lt,$,H.normalized,H.colorSpace),at=n.get(w),bt=n.get(H);if(bt.__renderTarget=w,!at.__hasExternalTextures){let L=Math.max(1,w.width>>rt),Y=Math.max(1,w.height>>rt);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,rt,Z,L,Y,w.depth,0,lt,$,null):e.texImage2D(j,rt,Z,L,Y,0,lt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ot(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,j,bt.__webglTexture,0,ye(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,j,bt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function qn(R,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let tt=w.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,rt=v(w.stencilBuffer,j),lt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(w),rt,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(w),rt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,rt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,R)}else{let tt=w.textures;for(let j=0;j<tt.length;j++){let rt=tt[j],lt=r.convert(rt.format,rt.colorSpace),$=r.convert(rt.type),Z=b(rt.internalFormat,lt,$,rt.normalized,rt.colorSpace);ot(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(w),Z,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(w),Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(R,w,H){let tt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(w.depthTexture);j.__renderTarget=w;let rt=tt?w.depthTexture.image[0]:w.depthTexture.image;(!j.__webglTexture||rt.width!==w.width||rt.height!==w.height)&&(rt.width=w.width,rt.height=w.height,w.depthTexture.needsUpdate=!0),tt?dt(w.depthTexture,0):ut(w.depthTexture,0);let lt=j.__webglTexture,$=ye(w),Z=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,at=w.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===fi)ot(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,lt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,lt,0);else if(w.depthTexture.format===_i)ot(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,lt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tn(R){let w=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let tt=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=tt}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let tt=0;tt<6;tt++)Je(w.__webglFramebuffer[tt],R,tt);else R.texture.mipmaps.length>0?Je(w.__webglFramebuffer[0],R,0):Je(w.__webglFramebuffer,R,0);else if(H){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=i.createRenderbuffer(),qn(w.__webglDepthbuffer[tt],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,rt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),qn(w.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Un(R,w,H){let tt=n.get(R);w!==void 0&&ve(tt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Tn(R)}function On(R){let w=R.texture,H=n.get(R),tt=n.get(w);R.addEventListener("dispose",N),C(R);let j=R.textures,rt=R.isWebGLCubeRenderTarget===!0,lt=j.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=w.version,a.memory.textures++),rt){H.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps.length>0){H.__webglFramebuffer[$]=[];for(let Z=0;Z<w.mipmaps.length;Z++)H.__webglFramebuffer[$][Z]=i.createFramebuffer()}else H.__webglFramebuffer[$]=i.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)H.__webglFramebuffer[$]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(lt)for(let $=0,Z=j.length;$<Z;$++){let at=n.get(j[$]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ot(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let Z=j[$];H.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[$]);let at=r.convert(Z.format,Z.colorSpace),bt=r.convert(Z.type),L=b(Z.internalFormat,at,bt,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),Y=ye(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,L,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,H.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),qn(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),ie(i.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)ve(H.__webglFramebuffer[$][Z],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else ve(H.__webglFramebuffer[$],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);x(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let $=0,Z=j.length;$<Z;$++){let at=j[$],bt=n.get(at),L=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,bt.__webglTexture),ie(L,at),ve(H.__webglFramebuffer,R,at,i.COLOR_ATTACHMENT0+$,L,0),x(at)&&M(L)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,tt.__webglTexture),ie($,w),w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)ve(H.__webglFramebuffer[Z],R,w,i.COLOR_ATTACHMENT0,$,Z);else ve(H.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,$,0);x(w)?M($):w.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Tn(R)}function O(R){let w=R.textures;for(let H=0,tt=w.length;H<tt;H++){let j=w[H];if(x(j)&&j.mipmapsAutoUpdate===!0){let rt=T(R),lt=n.get(j).__webglTexture;e.bindTexture(rt,lt),M(rt),e.unbindTexture()}}}let Bn=[];function xe(R){if(R.samples>0){if(ot(R)===!1){let w=R.textures,H=R.width,tt=R.height,j=i.COLOR_BUFFER_BIT,rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(R),$=w.length>1;if($)for(let at=0;at<w.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<w.length;at++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let bt=n.get(w[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,H,tt,0,0,H,tt,j,i.NEAREST),l===!0&&(Bn.length=0,Bn.push(i.COLOR_ATTACHMENT0+at),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Bn.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let at=0;at<w.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let bt=n.get(w[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ye(R){return Math.min(s.maxSamples,R.samples)}function ot(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ne(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Ot(R,w){let H=R.colorSpace,tt=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==aa&&H!==Dn&&(Qt.getTransfer(H)===oe?(tt!==yn||j!==In)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",H)),w}function Gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=Q,this.getTextureUnits=pt,this.setTextureUnits=_t,this.setTexture2D=ut,this.setTexture2DArray=Mt,this.setTexture3D=At,this.setTextureCube=dt,this.rebindTextures=Un,this.setupRenderTarget=On,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Tn,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ot,this.dispose=B}function I1(i,t){function e(n,s=Dn){let r,a=Qt.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===El)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===lu)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===wl)return i.INT;if(n===ni)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===uu)return i.ALPHA;if(n===fu)return i.RGB;if(n===yn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===Al)return i.RED;if(n===Rl)return i.RED_INTEGER;if(n===fs)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Pl)return i.RGBA_INTEGER;if(n===wa||n===Ea||n===Ta||n===Aa)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Ll||n===Dl||n===Nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fl||n===Ul||n===Ol||n===Bl||n===zl||n===Ra||n===kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fl||n===Ul)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ol)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Bl)return r.COMPRESSED_R11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ra)return r.COMPRESSED_RG11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===Jl||n===Kl||n===jl||n===Ql||n===tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ql)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ec)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===rc||n===Ca||n===ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var L1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D1=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kt({vertexShader:L1,fragmentShader:D1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",p=new Du,m={},_=e.getContextAttributes(),x=null,M=null,T=[],b=[],v=new Ft,S=null,C=null,A=new gn;A.viewport=new ge;let P=new gn;P.viewport=new ge;let N=[A,P],D=new Ml,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ut=T[K];return ut===void 0&&(ut=new br,T[K]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(K){let ut=T[K];return ut===void 0&&(ut=new br,T[K]=ut),ut.getGripSpace()},this.getHand=function(K){let ut=T[K];return ut===void 0&&(ut=new br,T[K]=ut),ut.getHandSpace()};function z(K){let ut=b.indexOf(K.inputSource);if(ut===-1)return;let Mt=T[ut];Mt!==void 0&&(Mt.update(K.inputSource,K.frame,c||a),Mt.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",J);for(let K=0;K<T.length;K++){let ut=b[K];ut!==null&&(b[K]=null,T[K].disconnect(ut))}U=null,B=null,p.reset();for(let K in m)delete m[K];if(t.setRenderTarget(x),d=null,f=null,u=null,s=null,M=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,At=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?_i:fi,At=_.stencil?zs:ni);let Ht={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Ke(f.textureWidth,f.textureHeight,{format:yn,type:In,depthTexture:new Fi(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ke(d.framebufferWidth,d.framebufferHeight,{format:yn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(K){for(let ut=0;ut<K.removed.length;ut++){let Mt=K.removed[ut],At=b.indexOf(Mt);At>=0&&(b[At]=null,T[At].disconnect(Mt))}for(let ut=0;ut<K.added.length;ut++){let Mt=K.added[ut],At=b.indexOf(Mt);if(At===-1){for(let Ht=0;Ht<T.length;Ht++)if(Ht>=b.length){b.push(Mt),At=Ht;break}else if(b[Ht]===null){b[Ht]=Mt,At=Ht;break}if(At===-1)break}let dt=T[At];dt&&dt.connect(Mt)}}function W(K,ut){ut===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ut.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ut=K.near,Mt=K.far;p.texture!==null&&(p.depthNear>0&&(ut=p.depthNear),p.depthFar>0&&(Mt=p.depthFar)),D.near=P.near=A.near=ut,D.far=P.far=A.far=Mt,(U!==D.near||B!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,B=D.far),D.layers.mask=K.layers.mask|6,A.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let At=K.parent,dt=D.cameras;W(D,At);for(let Ht=0;Ht<dt.length;Ht++)W(dt[Ht],At);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,D,At)};function Q(K,ut,Mt){Mt===null?K.matrix.copy(ut.matrixWorld):(K.matrix.copy(Mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ut.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ut.projectionMatrix),K.projectionMatrixInverse.copy(ut.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Qo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(K){return m[K]};let pt=null;function _t(K,ut){if(h=ut.getViewerPose(c||a),g=ut,h!==null){let Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let At=!1;Mt.length!==D.cameras.length&&(D.cameras.length=0,At=!0);for(let Pt=0;Pt<Mt.length;Pt++){let ie=Mt[Pt],he=null;if(d!==null)he=d.getViewport(ie);else{let Ze=u.getViewSubImage(f,ie);he=Ze.viewport,Pt===0&&(t.setRenderTargetTextures(M,Ze.colorTexture,Ze.depthStencilTexture),t.setRenderTarget(M))}let Kt=N[Pt];Kt===void 0&&(Kt=new gn,Kt.layers.enable(Pt),Kt.viewport=new ge,N[Pt]=Kt),Kt.matrix.fromArray(ie.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(ie.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(he.x,he.y,he.width,he.height),Pt===0&&(D.matrix.copy(Kt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),At===!0&&D.cameras.push(Kt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Pt=u.getDepthInformation(Mt[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,s.renderState)}if(dt&&dt.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let Pt=0;Pt<Mt.length;Pt++){let ie=Mt[Pt].camera;if(ie){let he=m[ie];he||(he=new va,m[ie]=he);let Kt=u.getCameraImage(ie);he.sourceTexture=Kt}}}}for(let Mt=0;Mt<T.length;Mt++){let At=b[Mt],dt=T[Mt];At!==null&&dt!==void 0&&dt.update(At,ut,c||a)}pt&&pt(K,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),g=null}let Wt=new Np;Wt.setAnimationLoop(_t),this.setAnimationLoop=function(K){pt=K},this.dispose=function(){}}},N1=new te,Wp=new Vt;Wp.set(-1,0,0,0,1,0,0,0,1);function F1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,_u(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,_,x,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===je&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===je&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),x=_.envMap,M=_.envMapRotation;x&&(p.envMap.value=x,p.envMapRotation.value.setFromMatrix4(N1.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U1(i,t,e,n){let s={},r={};function a(_,x){let M=x.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,x){let M=s[_.id];M===void 0&&(g(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));let T=x.program;n.updateUBOMapping(_,T);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let x=i.createBuffer(),M=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),x}function c(_){let x=s[_.id],M=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,v=M.length;b<v;b++){let S=M[b];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],b,C,T);else h(S,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,x,M,T){if(f(_,x,M,T)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let C=0;C<v.length;C++){let A=v[C],P=y(A,!0);u(A,_.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function u(_,x,M){typeof _=="number"||typeof _=="boolean"?x[M]=_:_.isMatrix3?(x[M]=_.elements[0],x[M+1]=_.elements[1],x[M+2]=_.elements[2],x[M+3]=0,x[M+4]=_.elements[3],x[M+5]=_.elements[4],x[M+6]=_.elements[5],x[M+7]=0,x[M+8]=_.elements[6],x[M+9]=_.elements[7],x[M+10]=_.elements[8],x[M+11]=0):ArrayBuffer.isView(_)?x.set(_.subarray(0,x.length-M),M):_.toArray(x,M)}function f(_,x,M,T){let b=_.value,v=x+"_"+M;if(Array.isArray(b)){T[v]===void 0&&(T[v]=[]);let S=T[v],C=!1;for(let A=0;A<b.length;A++)d(b[A],S,A)===!0&&(C=!0);return C}return d(b,T,v)}function d(_,x,M){if(x[M]===void 0)return typeof _=="number"||typeof _=="boolean"?x[M]=_:ArrayBuffer.isView(_)?x[M]=_.slice():x[M]=_.clone(),!0;{let T=x[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return x[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function g(_){let x=_.uniforms,M=0,T=16;for(let v=0,S=x.length;v<S;v++){let C=Array.isArray(x[v])?x[v]:[x[v]];for(let A=0,P=C.length;A<P;A++){let N=C[A],D=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(x[v])||Array.isArray(N.value),B=M;for(let k=0,J=D.length;k<J;k++){let W=D[k],Q=y(W,U),pt=M%T,_t=pt%Q.boundary,Wt=pt+_t;M+=_t,Wt!==0&&T-Wt<Q.storage&&(M+=T-Wt),k===0&&(B=M),M+=Q.storage}let z=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new z((M-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}let b=M%T;return b>0&&(M+=T-b),_.__size=M,_.__cache={},this}function y(_,x){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",_),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let x=_.target;x.removeEventListener("dispose",p),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var O1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function B1(){return Mi===null&&(Mi=new Vn(O1,16,16,fs,xn),Mi.name="DFG_LUT",Mi.minFilter=Oe,Mi.magFilter=Oe,Mi.wrapS=hi,Mi.wrapT=hi,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var dc=class{constructor(t={}){let{canvas:e=rp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=In}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=d,p=new Set([Pl,Cl,Rl]),m=new Set([In,ni,Rr,zs,El,Tl]),_=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,v=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,N=null,D=null,U=null,B=null;this._outputColorSpace=mn;let z=0,k=0,J=null,W=-1,Q=null,pt=new ge,_t=new ge,Wt=null,K=new Rt(0),ut=0,Mt=e.width,At=e.height,dt=1,Ht=null,Ee=null,Pt=new ge(0,0,Mt,At),ie=new ge(0,0,Mt,At),he=!1,Kt=new Ds,Ze=new il,Te=!1,Fn=!1,ve=new te,qn=new I,Je=new ge,Tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Un=!1;function On(){return J===null?dt:1}let O=n;function Bn(E,F){return e.getContext(E,F)}let xe,ye,ot,Ne,Ot,Gt,R,w,H,tt,j,rt,lt,$,Z,at,bt,L,Y,et,st,ft,mt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),O===null){let F="webgl2";if(O=Bn(F,E),O===null)throw Bn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(E){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Dt("WebGLRenderer: "+E.message),E}function Bt(){xe=new Zy(O),xe.init(),st=new I1(O,xe),ye=new By(O,xe,t,st),ot=new C1(O,xe),ye.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),D=O.createFramebuffer(),U=O.createFramebuffer(),B=O.createFramebuffer(),Ne=new jy(O),Ot=new m1,Gt=new P1(O,xe,ot,Ot,ye,st,Ne),R=new $y(A),w=new Kg(O),ft=new Uy(O,w),H=new Jy(O,w,Ne,ft),tt=new t_(O,H,w,ft,Ne),L=new Qy(O,ye,Gt),Z=new zy(Ot),j=new p1(A,R,xe,ye,ft,Z),rt=new F1(A,Ot),lt=new v1,$=new S1(xe),bt=new Fy(A,R,ot,tt,g,l),at=new R1(A,tt,ye),mt=new U1(O,Ne,ye,ot),Y=new Oy(O,xe,Ne),et=new Ky(O,xe,Ne),Ne.programs=j.programs,A.capabilities=ye,A.extensions=xe,A.properties=Ot,A.renderLists=lt,A.shadowMap=at,A.state=ot,A.info=Ne}y!==In&&(C=new n_(y,e.width,e.height,o,s,r));let nt=new Nu(A,O);this.xr=nt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(E){E===void 0||E===dt||(dt=E,this.setSize(Mt,At,!1))},this.getSize=function(E){return E.set(Mt,At)},this.setSize=function(E,F,X=!0){if(nt.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=E,At=F,e.width=Math.floor(E*dt),e.height=Math.floor(F*dt),X===!0&&(e.style.width=E+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(Mt*dt,At*dt).floor()},this.setDrawingBufferSize=function(E,F,X){Mt=E,At=F,dt=X,e.width=Math.floor(E*X),e.height=Math.floor(F*X),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(y===In){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(pt)},this.getViewport=function(E){return E.copy(Pt)},this.setViewport=function(E,F,X,V){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,F,X,V),ot.viewport(pt.copy(Pt).multiplyScalar(On()).round())},this.getScissor=function(E){return E.copy(ie)},this.setScissor=function(E,F,X,V){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,F,X,V),ot.scissor(_t.copy(ie).multiplyScalar(On()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(E){ot.setScissorTest(he=E)},this.setOpaqueSort=function(E){Ht=E},this.setTransparentSort=function(E){Ee=E},this.getClearColor=function(E){return E.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,X=!0){let V=0;if(E){let G=!1;if(J!==null){let ct=J.texture.format;G=p.has(ct)}if(G){let ct=J.texture.type,St=m.has(ct),ht=bt.getClearColor(),xt=bt.getClearAlpha(),Ct=ht.r,zt=ht.g,jt=ht.b;St?(_[0]=Ct,_[1]=zt,_[2]=jt,_[3]=xt,O.clearBufferuiv(O.COLOR,0,_)):(x[0]=Ct,x[1]=zt,x[2]=jt,x[3]=xt,O.clearBufferiv(O.COLOR,0,x))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),C!==null&&C.dispose(),bt.dispose(),lt.dispose(),$.dispose(),Gt.dispose(),Ot.dispose(),R.dispose(),tt.dispose(),H.dispose(),ft.dispose(),mt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",kf),nt.removeEventListener("sessionend",Hf),Es.stop()};function qt(E){E.preventDefault(),xu("WebGLRenderer: Context Lost."),P=!0}function Tt(){xu("WebGLRenderer: Context Restored."),P=!1;let E=Ne.autoReset,F=at.enabled,X=at.autoUpdate,V=at.needsUpdate,G=at.type;Bt(),Ne.autoReset=E,at.enabled=F,at.autoUpdate=X,at.needsUpdate=V,at.type=G}function gt(E){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Yt(E){let F=E.target;F.removeEventListener("dispose",Yt),Ie(F)}function Ie(E){Yn(E),Ot.remove(E)}function Yn(E){let F=Ot.get(E).programs;F!==void 0&&(F.forEach(function(X){j.releaseProgram(X)}),(E.isShaderMaterial||E.isNodeMaterial)&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,X,V,G,ct){F===null&&(F=Tn);let St=G.isMesh&&G.matrixWorld.determinantAffine()<0,ht=rg(E,F,X,V,G);ot.setMaterial(V,St);let xt=X.index,Ct=1;if(V.wireframe===!0){if(xt=H.getWireframeAttribute(X),xt===void 0)return;Ct=2}let zt=X.drawRange,jt=X.attributes.position,Et=zt.start*Ct,Zt=(zt.start+zt.count)*Ct;ct!==null&&(Et=Math.max(Et,ct.start*Ct),Zt=Math.min(Zt,(ct.start+ct.count)*Ct)),xt!==null?(Et=Math.max(Et,0),Zt=Math.min(Zt,xt.count)):jt!=null&&(Et=Math.max(Et,0),Zt=Math.min(Zt,jt.count));let Ae=Zt-Et;if(Ae<0||Ae===1/0)return;ft.setup(G,V,ht,X,xt);let fe,ue=Y;if(xt!==null&&(fe=w.get(xt),ue=et,ue.setIndex(fe)),G.isMesh)V.wireframe===!0?(ot.setLineWidth(V.wireframeLinewidth*On()),ue.setMode(O.LINES)):ue.setMode(O.TRIANGLES);else if(G.isLine){let sn=V.linewidth;sn===void 0&&(sn=1),ot.setLineWidth(sn*On()),G.isLineSegments?ue.setMode(O.LINES):G.isLineLoop?ue.setMode(O.LINE_LOOP):ue.setMode(O.LINE_STRIP)}else G.isPoints?ue.setMode(O.POINTS):G.isSprite&&ue.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))ue.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let sn=G._multiDrawStarts,wt=G._multiDrawCounts,pn=G._multiDrawCount,re=xt?w.get(xt).bytesPerElement:1,Ts=Ot.get(V).currentProgram.getUniforms();for(let rn=0;rn<pn;rn++)Ts.setValue(O,"_gl_DrawID",rn),ue.render(sn[rn]/re,wt[rn])}else if(G.isInstancedMesh)ue.renderInstances(Et,Ae,G.count);else if(X.isInstancedBufferGeometry){let sn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,wt=Math.min(X.instanceCount,sn);ue.renderInstances(Et,Ae,wt)}else ue.render(Et,Ae)};function zf(E,F,X,V){N!==null&&E.isNodeMaterial&&N.setObject(V,E),Te===!0&&Z.setState(E,X,!1),E.transparent===!0&&E.side===Se&&E.forceSinglePass===!1?(E.side=je,E.needsUpdate=!0,Kr(E,F,V),E.side=gi,E.needsUpdate=!0,Kr(E,F,V),E.side=Se):Kr(E,F,V)}this.compile=function(E,F,X=null){X===null&&(X=E),N!==null&&N.renderStart(E,F,X),b=$.get(X),b.init(F),S.push(b),X.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),E!==X&&E.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),Fn=this.localClippingEnabled,Te=Z.init(this.clippingPlanes,Fn),Te===!0&&Z.setGlobalState(this.clippingPlanes,F),N!==null&&at.render(b.state.shadowsArray,X,F);let V=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ct=G.material;if(ct)if(Array.isArray(ct))for(let St=0;St<ct.length;St++){let ht=ct[St];zf(ht,X,F,G),V.add(ht)}else zf(ct,X,F,G),V.add(ct)}),b=S.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(E,F,X=null){let V=this.compile(E,F,X);return new Promise(G=>{function ct(){if(V.forEach(function(St){let xt=Ot.get(St).currentProgram;(xt===void 0||xt.isReady())&&V.delete(St)}),V.size===0){G(E);return}setTimeout(ct,10)}xe.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let ph=null;function ig(E){ph&&ph(E)}function kf(){Es.stop()}function Hf(){Es.start()}let Es=new Np;Es.setAnimationLoop(ig),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(E){ph=E,nt.setAnimationLoop(E),E===null?Es.stop():Es.start()},nt.addEventListener("sessionstart",kf),nt.addEventListener("sessionend",Hf),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(E,F);let X=nt.enabled===!0&&nt.isPresenting===!0,V=C!==null&&(J===null||X)&&C.begin(A,J);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(F),F=nt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,F,J),b=$.get(E,S.length),b.init(F),b.state.textureUnits=Gt.getTextureUnits(),S.push(b),ve.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ze.setFromArrayCamera(F):Kt.setFromProjectionMatrix(ve,kn,F.reversedDepth),Fn=this.localClippingEnabled,Te=Z.init(this.clippingPlanes,Fn),T=lt.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let St=A.xr.getDepthSensingMesh();St!==null&&mh(St,F,-1/0,A.sortObjects)}mh(E,F,0,A.sortObjects),T.finish(),N!==null&&N.updateLights(b.state.lightsArray),A.sortObjects===!0&&T.sort(Ht,Ee),Un=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Un&&bt.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Te===!0&&Z.beginShadows();let G=b.state.shadowsArray;if(at.render(G,E,F),Te===!0&&Z.endShadows(),(V&&C.hasRenderPass())===!1){let St=T.opaque,ht=T.transmissive;if(b.setupLights(),F.isArrayCamera){let xt=F.cameras;if(ht.length>0)for(let Ct=0,zt=xt.length;Ct<zt;Ct++){let jt=xt[Ct];Gf(St,ht,E,jt)}Un&&bt.render(E);for(let Ct=0,zt=xt.length;Ct<zt;Ct++){let jt=xt[Ct];Vf(T,E,jt,jt.viewport)}}else ht.length>0&&Gf(St,ht,E,F),Un&&bt.render(E),Vf(T,E,F)}J!==null&&k===0&&(Gt.updateMultisampleRenderTarget(J),Gt.updateRenderTargetMipmap(J)),V&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,F),ft.resetDefaultState(),W=-1,Q=null,S.pop(),S.length>0?(b=S[S.length-1],Gt.setTextureUnits(b.state.textureUnits),Te===!0&&Z.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,N!==null&&N.renderEnd()};function mh(E,F,X,V){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let St=F.isArrayCamera?Ze:Kt;if(!E.frustumCulled||E.intersectsFrustum(St)){V&&Je.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ve);let ht=tt.update(E),xt=E.material;xt.visible&&T.push(E,ht,xt,X,Je.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let St=F.isArrayCamera?Ze:Kt;if(!E.frustumCulled||E.intersectsFrustum(St)){let ht=tt.update(E),xt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Je.copy(E.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Je.copy(ht.boundingSphere.center)),Je.applyMatrix4(E.matrixWorld).applyMatrix4(ve)),Array.isArray(xt)){let Ct=ht.groups;for(let zt=0,jt=Ct.length;zt<jt;zt++){let Et=Ct[zt],Zt=xt[Et.materialIndex];Zt&&Zt.visible&&T.push(E,ht,Zt,X,Je.z,Et,F)}}else xt.visible&&T.push(E,ht,xt,X,Je.z,null,F)}}}let ct=E.children;for(let St=0,ht=ct.length;St<ht;St++)mh(ct[St],F,X,V)}function Vf(E,F,X,V){let{opaque:G,transmissive:ct,transparent:St}=E;b.setupLightsView(X),Te===!0&&Z.setGlobalState(A.clippingPlanes,X),V&&ot.viewport(pt.copy(V)),G.length>0&&ho(G,F,X),ct.length>0&&ho(ct,F,X),St.length>0&&ho(St,F,X),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Gf(E,F,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Et=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new Ke(1,1,{generateMipmaps:!0,type:Et?xn:In,minFilter:Qe,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let ct=b.state.transmissionRenderTarget[V.id],St=V.viewport||pt;ct.setSize(St.z*A.transmissionResolutionScale,St.w*A.transmissionResolutionScale);let ht=A.getRenderTarget(),xt=A.getActiveCubeFace(),Ct=A.getActiveMipmapLevel();A.setRenderTarget(ct),A.getClearColor(K),ut=A.getClearAlpha(),ut<1&&A.setClearColor(16777215,.5),A.clear(),Un&&bt.render(X);let zt=A.toneMapping;A.toneMapping=yi;let jt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),Te===!0&&Z.setGlobalState(A.clippingPlanes,V),ho(E,X,V),Gt.updateMultisampleRenderTarget(ct),Gt.updateRenderTargetMipmap(ct),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Zt=0,Ae=F.length;Zt<Ae;Zt++){let fe=F[Zt],{object:ue,geometry:sn,material:wt,group:pn}=fe;if(wt.side===Se&&ue.layers.test(V.layers)){let re=wt.side;wt.side=je,wt.needsUpdate=!0,Wf(ue,X,V,sn,wt,pn),wt.side=re,wt.needsUpdate=!0,Et=!0}}Et===!0&&(Gt.updateMultisampleRenderTarget(ct),Gt.updateRenderTargetMipmap(ct))}A.setRenderTarget(ht,xt,Ct),A.setClearColor(K,ut),jt!==void 0&&(V.viewport=jt),A.toneMapping=zt}function ho(E,F,X){let V=F.isScene===!0?F.overrideMaterial:null;for(let G=0,ct=E.length;G<ct;G++){let St=E[G],{object:ht,geometry:xt,group:Ct}=St,zt=St.material;zt.allowOverride===!0&&V!==null&&(zt=V),ht.layers.test(X.layers)&&Wf(ht,F,X,xt,zt,Ct)}}function Wf(E,F,X,V,G,ct){N!==null&&G.isNodeMaterial&&N.setObject(E,G),E.onBeforeRender(A,F,X,V,G,ct),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(A,F,X,V,E,ct),G.transparent===!0&&G.side===Se&&G.forceSinglePass===!1?(G.side=je,G.needsUpdate=!0,A.renderBufferDirect(X,F,V,G,E,ct),G.side=gi,G.needsUpdate=!0,A.renderBufferDirect(X,F,V,G,E,ct),G.side=Se):A.renderBufferDirect(X,F,V,G,E,ct),E.onAfterRender(A,F,X,V,G,ct)}function Xf(E){let F=0;for(let X of E)X.texture!==null&&F++;return F}function Kr(E,F,X){F.isScene!==!0&&(F=Tn);let V=Ot.get(E),G=b.state.lights,ct=b.state.shadowsArray,St=G.state.version,ht=j.getParameters(E,G.state,ct,F,X,b.state.lightProbeGridArray),xt=j.getProgramCacheKey(ht),Ct=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let zt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=R.get(E.envMap||V.environment,zt),V.envMapRotation=V.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ct===void 0&&(E.addEventListener("dispose",Yt),Ct=new Map,V.programs=Ct,V.programVariants=new Map);let jt=Ct.get(xt);if(jt!==void 0){if(V.currentProgram===jt&&V.lightsStateVersion===St)return Yf(E,ht),jt}else ht.uniforms=j.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,X,ht),E.onBeforeCompile(ht,A),jt=j.acquireProgram(ht,xt),Ct.set(xt,jt),V.uniforms=ht.uniforms;let Et=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Et.clippingPlanes=Z.uniform),Yf(E,ht),V.needsLights=og(E),V.lightsStateVersion=St,V.needsLights&&(Et.ambientLightColor.value=G.state.ambient,Et.sunLights.value=G.state.sun,Et.sunLightShadows.value=G.state.sunShadow,Et.directionalLights.value=G.state.directional,Et.directionalLightShadows.value=G.state.directionalShadow,Et.spotLights.value=G.state.spot,Et.spotLightShadows.value=G.state.spotShadow,Et.rectAreaLights.value=G.state.rectArea,Et.ltc_1.value=G.state.rectAreaLTC1,Et.ltc_2.value=G.state.rectAreaLTC2,Et.pointLights.value=G.state.point,Et.pointLightShadows.value=G.state.pointShadow,Et.hemisphereLights.value=G.state.hemi,Et.sunShadowMatrix.value=G.state.sunShadowMatrix,Et.sunShadowCascade.value=G.state.sunShadowCascade,Et.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Et.spotLightMatrix.value=G.state.spotLightMatrix,Et.spotLightMap.value=G.state.spotLightMap,Et.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=Xf(b.state.lightProbeGridArray),V.currentProgram=jt,V.uniformsList=null,jt}function sg(E,F,X,V,G){let ct=Ot.get(E),St=ct.currentProgram.id+","+V+","+G,ht=ct.programVariants.get(St);return ht===void 0?(ht=Kr(E,F,X),ct.programVariants.set(St,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=V,ct.toneMapping=G),ht}function qf(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Cr.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Yf(E,F){let X=Ot.get(E);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function rg(E,F,X,V,G){F.isScene!==!0&&(F=Tn),Gt.resetTextureUnits();let ct=F.fog,St=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,ht=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Qt.workingColorSpace,xt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ct=R.get(V.envMap||St,xt),zt=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,jt=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Et=!!X.morphAttributes.position,Zt=!!X.morphAttributes.normal,Ae=!!X.morphAttributes.color,fe=yi;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(fe=A.toneMapping);let ue=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,sn=ue!==void 0?ue.length:0,wt=Ot.get(V),pn=b.state.lights;if(Te===!0&&(Fn===!0||E!==Q)){let pe=E===Q&&V.id===W;Z.setState(V,E,pe)}let re=!1,Ts=!1;V.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==pn.state.version||G.isBatchedMesh&&wt.batching===!1||!G.isBatchedMesh&&wt.batching===!0||G.isBatchedMesh&&wt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&wt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&wt.instancing===!1||!G.isInstancedMesh&&wt.instancing===!0||G.isSkinnedMesh&&wt.skinning===!1||!G.isSkinnedMesh&&wt.skinning===!0||G.isInstancedMesh&&wt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&wt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&wt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&wt.instancingMorph===!1&&G.morphTexture!==null||wt.envMap!==Ct||V.fog===!0&&wt.fog!==ct||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Z.numPlanes||wt.numIntersection!==Z.numIntersection)||wt.vertexAlphas!==zt||wt.vertexTangents!==jt||wt.morphTargets!==Et||wt.morphNormals!==Zt||wt.morphColors!==Ae||wt.morphTargetsCount!==sn||wt.numLightProbeGrids!==Xf(b.state.lightProbeGridArray)?re=!0:(wt.outputColorSpace!==ht||wt.toneMapping!==fe)&&(Ts=!0):(re=!0,wt.__version=V.version);let rn=wt.currentProgram;(re===!0||Ts===!0)&&(rn=Ts===!0?sg(V,F,G,ht,fe):Kr(V,F,G),N&&V.isNodeMaterial&&N.onUpdateProgram(V,rn,wt));let uo=!1,ji=!1,As=!1,ne=rn.getUniforms(),Ve=wt.uniforms;if(ot.useProgram(rn.program)&&(uo=!0,ji=!0,As=!0),V.id!==W&&(W=V.id,ji=!0),uo||Q!==E){ot.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ne.setValue(O,"projectionMatrix",E.projectionMatrix),ne.setValue(O,"viewMatrix",E.matrixWorldInverse);let Fe=ne.map.cameraPosition;Fe!==void 0&&Fe.setValue(O,qn.setFromMatrixPosition(E.matrixWorld)),ye.logarithmicDepthBuffer&&ne.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ne.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,ji=!0,As=!0)}if(wt.needsLights&&(pn.state.sunShadowMap.length>0&&ne.setValue(O,"sunShadowMap",pn.state.sunShadowMap,Gt),pn.state.directionalShadowMap.length>0&&ne.setValue(O,"directionalShadowMap",pn.state.directionalShadowMap,Gt),pn.state.spotShadowMap.length>0&&ne.setValue(O,"spotShadowMap",pn.state.spotShadowMap,Gt),pn.state.pointShadowMap.length>0&&ne.setValue(O,"pointShadowMap",pn.state.pointShadowMap,Gt)),G.isSkinnedMesh){ne.setOptional(O,G,"bindMatrix"),ne.setOptional(O,G,"bindMatrixInverse");let pe=G.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),ne.setValue(O,"boneTexture",pe.boneTexture,Gt))}G.isBatchedMesh&&(ne.setOptional(O,G,"batchingTexture"),ne.setValue(O,"batchingTexture",G._matricesTexture,Gt),ne.setOptional(O,G,"batchingIdTexture"),ne.setValue(O,"batchingIdTexture",G._indirectTexture,Gt),ne.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&ne.setValue(O,"batchingColorTexture",G._colorsTexture,Gt));let $n=X.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&L.update(G,X,rn),(ji||wt.receiveShadow!==G.receiveShadow)&&(wt.receiveShadow=G.receiveShadow,ne.setValue(O,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(Ve.envMapIntensity.value=F.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=B1()),ji){if(ne.setValue(O,"toneMappingExposure",A.toneMappingExposure),wt.needsLights&&ag(Ve,As),ct&&V.fog===!0&&rt.refreshFogUniforms(Ve,ct),rt.refreshMaterialUniforms(Ve,V,dt,At,b.state.transmissionRenderTarget[E.id]),wt.needsLights&&wt.numLightProbeGrids>0){let pe=M,Fe=0;for(let oi of b.state.lightProbeGridArray)oi.texture!==null&&(pe.textures[Fe]=oi.texture,pe.min[Fe]=oi.boundingBox.min,pe.max[Fe]=oi.boundingBox.max,pe.resolution[Fe]=oi.resolution,pe.intensity[Fe]=oi.intensity,Fe++);for(let oi in pe)pe[oi].length=Fe;Ve.probesSH.value=pe.textures,Ve.probesMin.value=pe.min,Ve.probesMax.value=pe.max,Ve.probesResolution.value=pe.resolution,Ve.probesIntensity.value=pe.intensity}Cr.upload(O,qf(wt),Ve,Gt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Cr.upload(O,qf(wt),Ve,Gt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ne.setValue(O,"center",G.center),ne.setValue(O,"modelViewMatrix",G.modelViewMatrix),ne.setValue(O,"normalMatrix",G.normalMatrix),ne.setValue(O,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let pe=V.uniformsGroups;for(let Fe=0,oi=pe.length;Fe<oi;Fe++){let Zf=pe[Fe];mt.update(Zf,rn),mt.bind(Zf,rn)}}return rn}function ag(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function og(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(E,F,X){let V=Ot.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ot.get(E.texture).__webglTexture=F,Ot.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let X=Ot.get(E);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,X=0){J=E,z=F,k=X;let V=null,G=!1,ct=!1;if(E){let ht=Ot.get(E);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(O.FRAMEBUFFER,ht.__webglFramebuffer),pt.copy(E.viewport),_t.copy(E.scissor),Wt=E.scissorTest,ot.viewport(pt),ot.scissor(_t),ot.setScissorTest(Wt),W=-1;return}else if(ht.__webglFramebuffer===void 0)Gt.setupRenderTarget(E);else if(ht.__hasExternalTextures)Gt.rebindTextures(E,Ot.get(E.texture).__webglTexture,Ot.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let zt=E.depthTexture;if(ht.__boundDepthTexture!==zt){if(zt!==null&&Ot.has(zt)&&(E.width!==zt.image.width||E.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(E)}}let xt=E.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(ct=!0);let Ct=Ot.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ct[F])?V=Ct[F][X]:V=Ct[F],G=!0):E.samples>0&&Gt.useMultisampledRTT(E)===!1?V=Ot.get(E).__webglMultisampledFramebuffer:Array.isArray(Ct)?V=Ct[X]:V=Ct,pt.copy(E.viewport),_t.copy(E.scissor),Wt=E.scissorTest}else pt.copy(Pt).multiplyScalar(dt).round(),_t.copy(ie).multiplyScalar(dt).round(),Wt=he;if(X!==0&&(V=D),ot.bindFramebuffer(O.FRAMEBUFFER,V)&&ot.drawBuffers(E,V),ot.viewport(pt),ot.scissor(_t),ot.setScissorTest(Wt),G){let ht=Ot.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,ht.__webglTexture,X)}else if(ct){let ht=F;for(let xt=0;xt<E.textures.length;xt++){let Ct=Ot.get(E.textures[xt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+xt,Ct.__webglTexture,X,ht)}}else if(E!==null&&X!==0){let ht=Ot.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ht.__webglTexture,X)}W=-1};function $f(E){let F=Ot.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=ye.textureFormatReadable(E.format),F.__typeReadable=ye.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,X,V,G,ct,St,ht=0){if(!(E&&E.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),Array.isArray(xt)&&(xt=xt[0]),xt){let Ct=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,xt);try{let zt=E.textures[ht],jt=zt.format,Et=zt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ht);let Zt=$f(zt);if(Zt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-V&&X>=0&&X<=E.height-G&&O.readPixels(F,X,V,G,st.convert(jt),st.convert(Et),ct)}finally{ot.bindFramebuffer(O.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,F,X,V,G,ct,St,ht=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(xt=xt[St]),Array.isArray(xt)&&(xt=xt[0]),xt)if(F>=0&&F<=E.width-V&&X>=0&&X<=E.height-G){let Ct=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,xt);let zt=E.textures[ht],jt=zt.format,Et=zt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ht);let Zt=$f(zt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ae),O.bufferData(O.PIXEL_PACK_BUFFER,ct.byteLength,O.STREAM_READ),O.readPixels(F,X,V,G,st.convert(jt),st.convert(Et),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(O.READ_FRAMEBUFFER,Ct);let fe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await op(O,fe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ae),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ct),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ae),O.deleteSync(fe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,X=0){let V=Math.pow(2,-X),G=Math.floor(E.image.width*V),ct=Math.floor(E.image.height*V),St=F!==null?F.x:0,ht=F!==null?F.y:0;Gt.setTexture2D(E,0),ot.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,St,ht,G,ct),ot.unbindTexture()},this.copyTextureToTexture=function(E,F,X=null,V=null,G=0,ct=0){let St,ht,xt,Ct,zt,jt,Et,Zt,Ae,fe=E.isCompressedTexture?E.mipmaps[ct]:E.image;if(X!==null)St=X.max.x-X.min.x,ht=X.max.y-X.min.y,xt=X.isBox3?X.max.z-X.min.z:1,Ct=X.min.x,zt=X.min.y,jt=X.isBox3?X.min.z:0;else{let ne=Math.pow(2,-G);St=Math.floor(E.width*ne),ht=Math.floor(E.height*ne),E.isDataArrayTexture?xt=fe.depth:E.isData3DTexture?xt=Math.floor(fe.depth*ne):xt=1,Ct=0,zt=0,jt=0}V!==null?(Et=V.x,Zt=V.y,Ae=V.z):(Et=0,Zt=0,Ae=0);let ue=st.convert(F.format),sn=st.convert(F.type),wt;F.isData3DTexture?(Gt.setTexture3D(F,0),wt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Gt.setTexture2DArray(F,0),wt=O.TEXTURE_2D_ARRAY):(Gt.setTexture2D(F,0),wt=O.TEXTURE_2D),ot.activeTexture(O.TEXTURE0),ot.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ot.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ot.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let pn=ot.getParameter(O.UNPACK_ROW_LENGTH),re=ot.getParameter(O.UNPACK_IMAGE_HEIGHT),Ts=ot.getParameter(O.UNPACK_SKIP_PIXELS),rn=ot.getParameter(O.UNPACK_SKIP_ROWS),uo=ot.getParameter(O.UNPACK_SKIP_IMAGES);ot.pixelStorei(O.UNPACK_ROW_LENGTH,fe.width),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,fe.height),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,Ct),ot.pixelStorei(O.UNPACK_SKIP_ROWS,zt),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,jt);let ji=E.isDataArrayTexture||E.isData3DTexture,As=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let ne=Ot.get(E),Ve=Ot.get(F),$n=Ot.get(ne.__renderTarget),pe=Ot.get(Ve.__renderTarget);ot.bindFramebuffer(O.READ_FRAMEBUFFER,$n.__webglFramebuffer),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Fe=0;Fe<xt;Fe++)ji&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(E).__webglTexture,G,jt+Fe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(F).__webglTexture,ct,Ae+Fe)),O.blitFramebuffer(Ct,zt,Ct+St,zt+ht,Et,Zt,Et+St,Zt+ht,O.DEPTH_BUFFER_BIT,O.NEAREST);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Ot.has(E)){let ne=Ot.get(E),Ve=Ot.get(F);ot.bindFramebuffer(O.READ_FRAMEBUFFER,U),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let $n=0;$n<xt;$n++)ji?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ne.__webglTexture,G,jt+$n):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ne.__webglTexture,G),As?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ve.__webglTexture,ct,Ae+$n):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ve.__webglTexture,ct),G!==0?O.blitFramebuffer(Ct,zt,Ct+St,zt+ht,Et,Zt,Et+St,Zt+ht,O.COLOR_BUFFER_BIT,O.NEAREST):As?O.copyTexSubImage3D(wt,ct,Et,Zt,Ae+$n,Ct,zt,St,ht):O.copyTexSubImage2D(wt,ct,Et,Zt,Ct,zt,St,ht);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else As?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(wt,ct,Et,Zt,Ae,St,ht,xt,ue,sn,fe.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(wt,ct,Et,Zt,Ae,fe.width,fe.height,xt,ue,fe.data):O.texSubImage3D(wt,ct,Et,Zt,Ae,St,ht,xt,ue,sn,fe):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ct,Et,Zt,St,ht,ue,sn,fe.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ct,Et,Zt,fe.width,fe.height,ue,fe.data):O.texSubImage2D(O.TEXTURE_2D,ct,Et,Zt,St,ht,ue,sn,fe);ot.pixelStorei(O.UNPACK_ROW_LENGTH,pn),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,re),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,Ts),ot.pixelStorei(O.UNPACK_SKIP_ROWS,rn),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,uo),ct===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(wt),ot.unbindTexture()},this.initRenderTarget=function(E){Ot.get(E).__webglFramebuffer===void 0&&Gt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Gt.setTextureCube(E,0):E.isData3DTexture?Gt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Gt.setTexture2DArray(E,0):Gt.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){z=0,k=0,J=null,ot.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Xe=Math.PI/180,Da=180/Math.PI,_e=(i,t,e)=>i<t?t:i>e?e:i,Na=(i,t,e)=>i+(t-i)*e;function Lr(i,t,e,n,s,r){let a=Math.sqrt((i*i+t*t+e*e)*(n*n+s*s+r*r));return a<1e-12?0:Math.acos(_e((i*n+t*s+e*r)/a,-1,1))*Da}function gc(i,t,e){let[n,s,r,a]=t,[o,l,c,h]=e;return i[0]=a*o+n*h+s*c-r*l,i[1]=a*l+s*h+r*o-n*c,i[2]=a*c+r*h+n*l-s*o,i[3]=a*h-n*o-s*l-r*c,i}function Vs(i,t,e,n,s){let r=t[0],a=t[1],o=t[2],l=t[3],c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return i[0]=e+l*c+a*u-o*h,i[1]=n+l*h+o*c-r*u,i[2]=s+l*u+r*h-a*c,i}function Nn(i,t,e,n,s){let r=-t[0],a=-t[1],o=-t[2],l=t[3],c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return i[0]=e+l*c+a*u-o*h,i[1]=n+l*h+o*c-r*u,i[2]=s+l*u+r*h-a*c,i}function vc(i,t,e,n){let s=t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3]<0?-1:1,r=t[0]+(s*e[0]-t[0])*n,a=t[1]+(s*e[1]-t[1])*n,o=t[2]+(s*e[2]-t[2])*n,l=t[3]+(s*e[3]-t[3])*n,c=1/Math.sqrt(r*r+a*a+o*o+l*l);return i[0]=r*c,i[1]=a*c,i[2]=o*c,i[3]=l*c,i}function Xp(i,t,e,n,s,r,a,o,l,c){let h=t+r+c;if(h>0){let u=.5/Math.sqrt(h+1);i[3]=.25/u,i[0]=(a-l)*u,i[1]=(o-n)*u,i[2]=(e-s)*u}else if(t>r&&t>c){let u=2*Math.sqrt(1+t-r-c);i[3]=(a-l)/u,i[0]=.25*u,i[1]=(s+e)/u,i[2]=(o+n)/u}else if(r>c){let u=2*Math.sqrt(1+r-t-c);i[3]=(o-n)/u,i[0]=(s+e)/u,i[1]=.25*u,i[2]=(l+a)/u}else{let u=2*Math.sqrt(1+c-t-r);i[3]=(e-s)/u,i[0]=(o+n)/u,i[1]=(l+a)/u,i[2]=.25*u}return i}var xc=(i,t,e)=>Math.min(1,Math.max(0,Math.log(Math.max(i,1e-6)/t)/Math.log(e/t)));var Fa=2*Math.PI,z1=i=>()=>(i=i*1664525+1013904223>>>0,i/2147483648-1),Ua=(i,t,e)=>{let n=new Float32Array(Math.ceil(t*i)),s={lp:0,bp:0};for(let r=0;r<n.length;r++)n[r]=e(r/i,s);return n},Oa=(i,t)=>{let e=0;for(let n of i)e=Math.max(e,Math.abs(n));for(let n=0;n<i.length;n++)i[n]*=t/e;return i};function qp(i){let t=(n,s,r,a)=>{let o=2*Math.sin(Math.PI*Math.min(r,i/6)/i);return n.lp+=o*n.bp,n.bp+=o*(s-n.lp-n.bp/a),n.bp},e=z1(5);return{bad:[1,.93].map(n=>Oa(Ua(i,.22,(s,r)=>Math.sin(Fa*95*n*s+2*Math.sin(Fa*141*s))*Math.exp(-s*18)+t(r,e(),700,1)*Math.exp(-s*40)*.8),.9)),bomb:[Oa(Ua(i,.5,(n,s)=>Math.sin(Fa*(48+90*Math.exp(-n*14))*n)*Math.exp(-n*7)+t(s,e(),420,.8)*Math.exp(-n*11)),.9)],tap:[Oa(Ua(i,.03,n=>Math.sin(Fa*1500*n)*Math.exp(-n*220)),.9)],air:[Oa(Ua(i,2.7,()=>e()),.9)],tick:[Oa(Ua(i,.05,n=>(Math.sin(Fa*1900*n)+.5*e())*Math.exp(-n*160)),.9)]}}function Yp(i,t=.8){let e=Math.min(1,Math.max(0,i)),n=1-Math.min(1,Math.max(0,t));return{gain:10**((-.5+3.5*e-1.5*n)/20),top:3400*2**(2.5*e),low:-8+11*e-6*n,rate:.88+.22*e,rings:.06+.44*e**1.5,fade:.03+.1*e}}function $p(i,t,e,n){let s=Math.min(1,Math.max(0,(Math.min(t,e)-.1)/.3)),r=Math.min(1,Math.max(0,(n-2.5)/5));return{gain:(i?.85:1)*(.88+.12*s)*(1-.12*r),until:e<.6?Math.max(.04,e*.45):9,fade:Math.max(.025,Math.min(.12,e*.33))}}var Zp=(i,t)=>i*Math.exp(-t/2)+.5;var Uu=class{constructor(t,e,n,{gain:s,pan:r,until:a,fade:o,rate:l}){let{ctx:c}=t;this.ctx=c,this.at=n,this.share=s*e.gain,this.pitch=l,this.until=a,this.fade=o;let h=this.source=c.createBufferSource();h.buffer=e.buffer,this.low=c.createBiquadFilter(),this.low.type="lowshelf",this.low.frequency.value=230,this.top=c.createBiquadFilter(),this.top.type="lowpass",this.top.Q.value=-1,this.level=c.createGain(),this.end=c.createGain(),this.pan=c.createStereoPanner(),this.pan.pan.value=r,h.connect(this.low).connect(this.top).connect(this.level).connect(this.end).connect(this.pan).connect(t.fx)}shape(t,e,n=0){let s=Yp(t,e);this.power=t,this.centre=e;let r=this.ctx.currentTime,a=(l,c)=>{n?l.setTargetAtTime(c,r,n):l.value=c};a(this.level.gain,s.gain*this.share),a(this.top.frequency,Math.min(s.top,this.ctx.sampleRate*.45)),a(this.low.gain,s.low),a(this.source.playbackRate,s.rate*this.pitch);let o=this.until<s.rings;this.stop(Math.max(r,this.at+(o?this.until:s.rings)),o?Math.min(this.fade,s.fade):s.fade)}stop(t,e){let n=this.end.gain;n.cancelScheduledValues(0),n.setTargetAtTime(0,t,e),this.ends=t}hush(t){let e=this.ctx.currentTime;this.ends>e&&this.stop(e,t)}sweep(t){this.pan.pan.setTargetAtTime(_e(t,-.8,.8),Math.max(this.ctx.currentTime,this.at),.06)}},Fu=new WeakMap;function k1(i){if(Fu.has(i))return Fu.get(i);let t=4096,e=[],n=Math.exp(-2*Math.PI*400/i.sampleRate),s=i.getChannelData(0),r=i.getChannelData(i.numberOfChannels-1);for(let l=0;l+t<s.length;l+=t*10){let c=0,h=0,u=0;for(let f=l;f<l+t;f++){let d=(s[f]+r[f])/2;c=n*(c+d-h),h=d,u+=c*c}e.push(u/t)}e.sort((l,c)=>c-l);let a=e.slice(0,Math.ceil(e.length/2)),o=10*Math.log10(a.reduce((l,c)=>l+c,0)/(a.length||1)+1e-9);return Fu.set(i,o),o}var yc=class{constructor(){this.ctx=null,this.source=null,this.playing=!1,this.offset=null,this.latencies=[],this.latency=0,this.userOffset=0,this.asleep=!1,this.startAt=0,this.hits={},this.volume={music:.8,hits:.7},this.song=-40}async wake(){this.asleep&&await this.revive(),this.ctx||this.build(),this.ctx.state!=="running"&&await Promise.race([this.ctx.resume(),new Promise(t=>setTimeout(t,1e3))])}build(){this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),this.music=this.ctx.createGain(),this.fx=this.ctx.createGain(),this.out=this.ctx.createDynamicsCompressor(),this.out.threshold.value=-4,this.out.ratio.value=12,this.out.attack.value=.002,this.out.release.value=.08,this.music.connect(this.ctx.destination),this.fx.connect(this.out).connect(this.ctx.destination),this.hits.bad||this.makeSounds(),this.setVolume(this.volume.music,this.volume.hits),this.offset=null,this.moved=null}rest(){this.stop(),this.ctx&&(this.asleep=!0,this.ctx.suspend().catch(()=>{}))}revive(){let t=this.ctx;this.ctx=null,this.build(),t?.close().catch(()=>{});let{ctx:e}=this;return e.resume().catch(()=>{}),new Promise(n=>{let s=0,r=()=>{e!==this.ctx?n():e.state==="running"&&e.currentTime>0?(this.asleep=!1,n()):++s>40?n():setTimeout(r,25)};r()})}stalled(t){let e=this.ctx.currentTime;return!this.moved||e!==this.moved.c?(this.moved={c:e,at:t,n:0},!1):++this.moved.n>6&&t-this.moved.at>(this.ctx.state==="running"?900:250)}setVolume(t,e){if(this.volume={music:t,hits:e},!this.ctx)return;this.music.gain.value=t*t;let n=_e(this.song+17.5+40*Math.log10((t+.01)/.8),0,4);this.fx.gain.value=e*e*1.25*10**(n/20)}async decode(t){try{return await this.ctx.decodeAudioData(t)}catch{throw new Error(/iPhone|iPad|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints?"This song needs iOS 18.4 or newer to play.":"This chart's song file can't be played.")}}tick(t){if(!this.ctx)return;let e=this.ctx.currentTime-t/1e3;(this.offset===null||Math.abs(e-this.offset)>.12)&&(this.offset=e);let n=e-this.offset;if(this.offset+=_e(n>0?n*.2:n*.004,-3e-4,this.playing?3e-4:.01),!this.playing){let s=this.ctx.outputLatency||this.ctx.baseLatency||0;s>0&&s<1&&(this.latencies.push(s),this.latencies.length>90&&this.latencies.shift())}}measureLatency(){let t=[...this.latencies].sort((e,n)=>e-n);this.latency=t.length?t[t.length>>1]:0}play(t,e,n){this.stop(),this.measureLatency(),this.song=k1(t);let s=this.ctx.createBufferSource();s.buffer=t,s.connect(this.music);let r=this.ctx.currentTime+n+.05;this.startAt=r-e,e>=0?s.start(r,e):s.start(r-e,0),this.source=s,this.playing=!0,this.moved=null,this.music.gain.cancelScheduledValues(0),this.setVolume(this.volume.music,this.volume.hits)}songTime(t){return t/1e3+this.offset-this.startAt-this.latency-this.userOffset}ctxAt(t){return t+this.startAt}get lead(){return this.latency+this.userOffset}fadeOut(t){let e=this.music.gain;if(e.setValueAtTime(e.value,this.ctx.currentTime),e.linearRampToValueAtTime(0,this.ctx.currentTime+t),this.source){let n=this.source.playbackRate;n.setValueAtTime(1,this.ctx.currentTime),n.linearRampToValueAtTime(.5,this.ctx.currentTime+t)}}stop(){if(this.source){try{this.source.stop()}catch{}this.source.disconnect()}this.source=null,this.playing=!1}one(t){return t[t.length>1?t.last=((t.last??0)+1+(Math.random()*(t.length-1)|0))%t.length:0]}launch(t,e,n,s){let r=this.ctx.currentTime,a=Math.max(r,n)-e.lead/s;t.start(Math.max(r,a),Math.min(e.lead,Math.max(0,r-a)*s))}hit({at:t=0,power:e=.75,centre:n=.8,gain:s=1,pan:r=0,until:a=9,fade:o=.1,dice:l=Math.random()}={}){if(!this.ctx||!this.hits.cut)return null;let c=this.one(this.hits.cut),h=new Uu(this,c,Math.max(t,this.ctx.currentTime),{gain:s,pan:r,until:a,fade:o,rate:.96+l*.08});return h.shape(e,n),this.launch(h.source,c,t,h.source.playbackRate.value),h}air(t,e,n){if(!this.ctx||!this.hits.air)return;let s=this.airs?.[t];if(!s||s.ctx!==this.ctx){if(!e)return;let{ctx:a}=this;s={ctx:a,s:a.createBufferSource(),band:a.createBiquadFilter(),g:a.createGain(),p:a.createStereoPanner(),last:0},s.s.buffer=this.hits.air[0].buffer,s.s.loop=!0,s.band.type="bandpass",s.band.Q.value=.7,s.g.gain.value=0,s.s.connect(s.band).connect(s.g).connect(s.p).connect(this.fx),s.s.start(0,t),(this.airs||(this.airs=[]))[t]=s}if(!e&&!s.last)return;s.last=e;let r=this.ctx.currentTime;s.g.gain.setTargetAtTime(.45*e*e,r,e?.018:.05),s.band.frequency.setTargetAtTime(300+2300*e*e,r,.025),s.p.pan.setTargetAtTime(_e(n,-.8,.8),r,.03)}sound(t,{at:e=0,gain:n=1,pan:s=0,rate:r=1}={}){let a=this.hits[t];if(!this.ctx||!a)return;let o=this.one(a),l=this.ctx.createBufferSource();l.buffer=o.buffer,l.playbackRate.value=r;let c=this.ctx.createGain();if(c.gain.value=n*o.gain,l.connect(c),s){let h=this.ctx.createStereoPanner();h.pan.value=s,c.connect(h).connect(this.fx)}else c.connect(this.fx);this.launch(l,o,e,r)}makeSounds(){for(let[t,e]of Object.entries(qp(this.ctx.sampleRate)))this.hits[t]=e.map(n=>{let s=this.ctx.createBuffer(1,n.length,this.ctx.sampleRate);return s.getChannelData(0).set(n),{buffer:s,lead:0,gain:1}})}};var en=256,jp=.4,Jp=100,Kp=60,Qp=2,tm=i=>1-_e((i-75)/15,0,1),Ba=class{constructor(){this.hx=new Float64Array(en),this.hy=new Float64Array(en),this.hz=new Float64Array(en),this.tx=new Float64Array(en),this.ty=new Float64Array(en),this.tz=new Float64Array(en),this.nx=new Float64Array(en),this.ny=new Float64Array(en),this.nz=new Float64Array(en),this.ang=new Float64Array(en),this.time=new Float64Array(en),this.count=0,this.cur=-1,this.speed=0}reset(){this.count=0,this.cur=-1,this.speed=0}get prev(){return(this.cur+en-1)%en}add(t,e,n,s,r,a,o){let l=this.cur,c=(this.cur+1)%en;if(this.cur=c,this.hx[c]=e,this.hy[c]=n,this.hz[c]=s,this.tx[c]=r,this.ty[c]=a,this.tz[c]=o,this.time[c]=t,this.count===0)this.nx[c]=0,this.ny[c]=0,this.nz[c]=0,this.ang[c]=0,this.speed=0;else{let h=r-e,u=a-n,f=o-s,d=(this.hx[l]+this.tx[l])/2-e,g=(this.hy[l]+this.ty[l])/2-n,y=(this.hz[l]+this.tz[l])/2-s,p=u*y-f*g,m=f*d-h*y,_=h*g-u*d,x=Math.sqrt(p*p+m*m+_*_);x>1e-9?(p/=x,m/=x,_/=x):(p=this.nx[l],m=this.ny[l],_=this.nz[l]),this.nx[c]=p,this.ny[c]=m,this.nz[c]=_,this.ang[c]=Lr(h,u,f,this.tx[l]-this.hx[l],this.ty[l]-this.hy[l],this.tz[l]-this.hz[l]);let M=t-this.time[l];if(M>0){let T=Math.hypot(r-this.tx[l],a-this.ty[l],o-this.tz[l]);this.speed=T/M}}this.count=Math.min(en,this.count+1)}preSwing(t){if(this.count<2)return 0;let e=this.cur,n=this.time[e],s=n,r=(t===void 0?this.ang[e]:t)/Jp;for(let a=1;a<this.count-1&&!(n-s>=jp);a++){let o=(e-a+en)%en,l=Lr(this.nx[o],this.ny[o],this.nz[o],this.nx[e],this.ny[e],this.nz[e]);if(l>90)break;if(r+=this.ang[o]*tm(l)/Jp,s=this.time[o],r>=1)return 1}return Math.min(1,r)}},_c=class{constructor(){this.active=!1}start(t,e,n){let s=t.cur;this.saber=t,this.note=e,this.active=!0,this.crossed=!1,this.nx=t.nx[s],this.ny=t.ny[s],this.nz=t.nz[s],this.cutTime=t.time[s],this.pre=t.preSwing(),this.post=0,this.dist=n,this.cx=e.pos[0],this.cy=e.pos[1],this.cz=e.pos[2];let r=e.rot,a=2*(r[0]*r[2]+r[3]*r[1]),o=2*(r[1]*r[2]-r[3]*r[0]),l=1-2*(r[0]*r[0]+r[1]*r[1]);this.px=this.ny*l-this.nz*o,this.py=this.nz*a-this.nx*l,this.pz=this.nx*o-this.ny*a}update(){if(!this.active)return!1;let t=this.saber,e=t.cur,n=t.prev;if(t.time[e]-this.cutTime>jp)return this.active=!1;if(t.count<2)return!0;let s=o=>this.px*(t.tx[o]-this.cx)+this.py*(t.ty[o]-this.cy)+this.pz*(t.tz[o]-this.cz),r=s(n),a=s(e);if(!this.crossed&&r>0!=a>0){let o=r/(r-a),l=t.tx[n]+(t.tx[e]-t.tx[n])*o-(t.hx[n]+t.hx[e])/2,c=t.ty[n]+(t.ty[e]-t.ty[n])*o-(t.hy[n]+t.hy[e])/2,h=t.tz[n]+(t.tz[e]-t.tz[n])*o-(t.hz[n]+t.hz[e])/2,u=Lr(l,c,h,t.tx[n]-t.hx[n],t.ty[n]-t.hy[n],t.tz[n]-t.hz[n]),f=Lr(l,c,h,t.tx[e]-t.hx[e],t.ty[e]-t.hy[e],t.tz[e]-t.hz[e]);this.cutTime=t.time[e],this.pre=t.preSwing(u),this.post=f/Kp,this.crossed=!0}else{let o=Lr(t.nx[e],t.ny[e],t.nz[e],this.nx,this.ny,this.nz);if(o>90)return this.active=!1;this.post+=t.ang[e]*tm(o)/Kp}return this.post>=1?(this.post=1,this.active=!1):!0}};var ki=.9,Ou=1,H1=200,V1=.85,G1=.25,W1=.6,X1=500;function Mc(i){return _e((i-1.8)*.5,-.2,.6)}var rm=i=>i<.5?2*i*i:(4-2*i)*i-1;function q1(i){let t=Math.round(i.t*1e3)*73856093^Math.round(i.x*10)*19349663^i.row*83492791,e=()=>(t=Math.imul(t^t>>>15,2246822519)^Math.imul(t^t>>>13,3266489917),(t>>>0)/4294967295*2-1);return[e()*18*Xe,e()*18*Xe]}var za=new Float64Array(4),em=new Float64Array(4),nm=new Float64Array(4),Si=new Float64Array(3),ii=new Float64Array(3),im=[0,0,0,1];function am(i){let t=i.angle*Xe;i.end=[0,0,Math.sin(t/2),Math.cos(t/2)];let[e,n]=q1(i);i.mid=gc([0,0,0,1],[Math.sin(e/2),0,0,Math.cos(e/2)],[0,Math.sin(n/2),0,Math.cos(n/2)]),gc(i.mid,[...i.mid],i.end);let s=-(i.turn||0)*Xe;i.turnQ=i.turn?[0,Math.sin(s/2),0,Math.cos(s/2)]:null,i.pos=new Float64Array(3),i.rot=new Float64Array([0,0,0,1]),i.prevPos=new Float64Array(3),i.prevRot=new Float64Array([0,0,0,1]),i.localRot=new Float64Array([0,0,0,1]),i.phase=-1}function ka(i,t,e,n,s,r){let a=n*e,o=(t-(i.t-e))/(2*e);i.phase=o;let l=G1+W1*i.start,c=s[0],h=s[1],u=s[2];i.turnQ&&(Nn(ii,i.turnQ,c,h,u),c=ii[0],h=ii[1],u=ii[2]);let f=i.x,d,g;if(o<0)f=i.flipX,d=l,g=ki+a+H1*(i.t-e-t),Si[0]=f,Si[1]=d,Si[2]=-g,i.localRot.set(im);else{i.flipX!==i.x&&o<.25&&(f=Na(i.flipX,i.x,rm(o*4)));let y=V1+i.topY+r,p=2*o-1;d=y-(y-l)*p*p,i.flipY&&o<.25&&(d+=(.5-Math.cos(o*8*Math.PI)*.5)*i.flipY);let m=-u;if(g=Na(ki+a+m*Math.min(1,o*2),ki-a+m,o),o>.75){let _=(o-.75)/.25;g-=X1*_*_*_}if(Si[0]=f,Si[1]=d,Si[2]=-g,o<.5)if(o<.125?vc(za,im,i.mid,Math.sin(o*Math.PI*4)):vc(za,i.mid,i.end,o<.375?Math.sin((o-.125)*Math.PI*2):1),i.kind==="note"&&!i.chain){let _=Na(h,d,.8),x=c-f,M=_-d,T=u+g,b=1/Math.sqrt(x*x+M*M+T*T);x*=b,M*=b,T*=b,Vs(ii,za,0,1,0);let v=ii[1]*T-ii[2]*M,S=ii[2]*x-ii[0]*T,C=ii[0]*M-ii[1]*x,A=1/Math.sqrt(v*v+S*S+C*C);v*=A,S*=A,C*=A,Xp(em,v,S,C,M*C-T*S,T*v-x*C,x*S-M*v,x,M,T),vc(i.localRot,za,em,o*2)}else i.localRot.set(za)}i.turnQ?(Vs(i.pos,i.turnQ,Si[0],Si[1],Si[2]),gc(nm,i.turnQ,i.localRot),i.rot.set(nm)):(i.pos.set(Si),i.rot.set(i.localRot))}var sm={0:i=>i,1:i=>i*i,2:i=>i*(2-i),3:rm,4:i=>1-Math.cos(i*Math.PI/2),5:i=>Math.sin(i*Math.PI/2),6:i=>.5-Math.cos(i*Math.PI)/2,7:i=>i**3,8:i=>1-(1-i)**3,9:i=>i<.5?4*i**3:1-(2-2*i)**3/2,10:i=>i**4,11:i=>1-(1-i)**4,12:i=>i<.5?8*i**4:1-(2-2*i)**4/2,13:i=>i**5,14:i=>1-(1-i)**5,15:i=>i<.5?16*i**5:1-(2-2*i)**5/2};function om(i,t,e,n,s){let r=0,a=0,o=0;for(;o<i.length&&i[o].t<=t;)i[o].hold||(r=i[o].d),a=i[o].t,o++;let l=i[o];if(l&&!l.hold&&l.ease>=0){let h=_e((t-a)/Math.max(1e-6,l.t-a),0,1);r=Na(r,l.d,(sm[l.ease]||sm[0])(h))}let c=Math.max(.01,e+r);return s.njs=c,s.half=n/Math.min(1,c/e),s}var WT=new Float64Array(3),si=new Float64Array(3),Hi=new Float64Array(3),wi=new Float64Array(3),Vi=new Float64Array(3);function um(i,t){let e=t.prev,n=t.cur,s=i.prevPos,r=i.prevRot,a=i.pos,o=i.rot;Nn(si,r,t.hx[e]-s[0],t.hy[e]-s[1],t.hz[e]-s[2]),Nn(Hi,r,t.tx[e]-s[0],t.ty[e]-s[1],t.tz[e]-s[2]),Nn(wi,o,t.hx[n]-a[0],t.hy[n]-a[1],t.hz[n]-a[2]),Nn(Vi,o,t.tx[n]-a[0],t.ty[n]-a[1],t.tz[n]-a[2])}function fm(){let i=Hi[0]-si[0],t=Hi[1]-si[1],e=Hi[2]-si[2],n=Vi[0]-wi[0],s=Vi[1]-wi[1],r=Vi[2]-wi[2],a=(i*n+t*s+e*r)/Math.sqrt((i*i+t*t+e*e)*(n*n+s*s+r*r)+1e-12),o=Math.acos(a>1?1:a<-1?-1:a);return Math.min(24,1+Math.floor(o/.105))}function dm(i){for(let t=0;t<3;t++){let e=Math.min(si[t],Hi[t],wi[t],Vi[t]),n=Math.max(si[t],Hi[t],wi[t],Vi[t]);if(e>i||n<-i)return!1}return!0}function lm(i,t,e){let n=Hi[0]-si[0],s=Hi[1]-si[1],r=Hi[2]-si[2],a=Vi[0]-wi[0],o=Vi[1]-wi[1],l=Vi[2]-wi[2],c=Math.sqrt(n*n+s*s+r*r),h=Math.sqrt(a*a+o*o+l*l),u=(n*a+s*o+r*l)/(c*h+1e-12);u=u>1?1:u<-1?-1:u;let f=Math.acos(u),d=1-i,g=i;if(f>.001&&f<3.1){let y=Math.sin(f);d=Math.sin((1-i)*f)/y,g=Math.sin(i*f)/y}for(let y=0;y<3;y++)t[y]=si[y]+(wi[y]-si[y])*i;e[0]=t[0]+n*d+a*g,e[1]=t[1]+s*d+o*g,e[2]=t[2]+r*d+l*g}var Bu=new Float64Array(3),Ha=new Float64Array(3),Va=new Float64Array(3),zu=new Float64Array(3);function pm(i,t){lm(i/t,Bu,Ha),lm((i+1)/t,Va,zu)}var Dr=new Float64Array(3),Nr=new Float64Array(3),Fr=new Float64Array(3),qe=[new Float64Array(3),new Float64Array(3),new Float64Array(3)];function Gs(i,t,e,n,s,r){let a=i*Dr[0]+t*Dr[1]+e*Dr[2],o=i*Nr[0]+t*Nr[1]+e*Nr[2],l=i*Fr[0]+t*Fr[1]+e*Fr[2],c=n*Math.abs(i)+s*Math.abs(t)+r*Math.abs(e);return Math.min(a,o,l)>c||Math.max(a,o,l)<-c}function cm(i,t,e,n,s,r,a){for(let h=0;h<3;h++){let u=h===2?n:0;Dr[h]=i[h]-u,Nr[h]=t[h]-u,Fr[h]=e[h]-u,qe[0][h]=Nr[h]-Dr[h],qe[1][h]=Fr[h]-Nr[h],qe[2][h]=Dr[h]-Fr[h]}if(Gs(1,0,0,s,r,a)||Gs(0,1,0,s,r,a)||Gs(0,0,1,s,r,a))return!1;for(let h=0;h<3;h++){let u=qe[h][0],f=qe[h][1],d=qe[h][2];if(Gs(0,-d,f,s,r,a)||Gs(d,0,-u,s,r,a)||Gs(-f,u,0,s,r,a))return!1}let o=qe[0][1]*qe[1][2]-qe[0][2]*qe[1][1],l=qe[0][2]*qe[1][0]-qe[0][0]*qe[1][2],c=qe[0][0]*qe[1][1]-qe[0][1]*qe[1][0];return!Gs(o,l,c,s,r,a)}function Ga(i,t,e,n){return cm(Bu,Ha,Va,i,t,e,n)||cm(Ha,zu,Va,i,t,e,n)}function hm(i,t,e){let n=[t[0]-i[0],t[1]-i[1],t[2]-i[2]],s=[e[0]-i[0],e[1]-i[1],e[2]-i[2]],r=-(n[0]*i[0]+n[1]*i[1]+n[2]*i[2]),a=-(s[0]*i[0]+s[1]*i[1]+s[2]*i[2]),o=(p,m)=>{let _=i[0]+n[0]*p+s[0]*m,x=i[1]+n[1]*p+s[1]*m,M=i[2]+n[2]*p+s[2]*m;return _*_+x*x+M*M};if(r<=0&&a<=0)return o(0,0);let l=-(n[0]*t[0]+n[1]*t[1]+n[2]*t[2]),c=-(s[0]*t[0]+s[1]*t[1]+s[2]*t[2]);if(l>=0&&c<=l)return o(1,0);let h=r*c-l*a;if(h<=0&&r>=0&&l<=0)return o(r/(r-l),0);let u=-(n[0]*e[0]+n[1]*e[1]+n[2]*e[2]),f=-(s[0]*e[0]+s[1]*e[1]+s[2]*e[2]);if(f>=0&&u<=f)return o(0,1);let d=u*a-r*f;if(d<=0&&a>=0&&f<=0)return o(0,a/(a-f));let g=l*f-u*c;if(g<=0&&c-l>=0&&u-f>=0){let p=(c-l)/(c-l+(u-f));return o(1-p,p)}let y=1/(g+d+h);return o(d*y,h*y)}function mm(i){let t=i*i;return hm(Bu,Ha,Va)<=t||hm(Ha,zu,Va)<=t}var Y1=.15,$1=60,Z1=.18,ds={cut:.01,link:.002,miss:-.15,bad:-.1,bomb:-.15,missLink:-.03,badLink:-.025,wall:1.3},J1=[2,4,8],Ce=new Float64Array(3),bc=class{constructor(){this.reset()}reset(){this.level=0,this.fill=0}get value(){return 1<<this.level}hit(){return this.level<3&&++this.fill>=J1[this.level]&&(this.level++,this.fill=0),this.value}drop(){this.fill=0,this.level>0&&this.level--}},gm=i=>xc(i.speed,2,30)*(.65+.35*i.preSwing()),ps=i=>i.kind==="link"?20:i.chain?85:115;function ku(i,t,e,n){if(i.kind==="link")return 20;let s=Math.round(15*(1-Math.min(1,n/.3))),r=i.arcTail?70:Math.round(70*t);if(i.chain)return r+s;let a=i.arcHead?30:Math.round(30*e);return r+a+s}function vm(i){return i>=.9?"SS":i>=.8?"S":i>=.65?"A":i>=.5?"B":i>=.35?"C":i>=.2?"D":"E"}var Ur=class{constructor(t,e){this.chart=t,this.opts=e,this.lift=Mc(e.height||1.8),this.jump={njs:e.njs,half:e.half},t.objects.forEach(am),this.sabers=[new Ba,new Ba],this.swings=Array.from({length:24},()=>new _c),this.active=[],this.walls=[],this.events=[],this.reset(0)}reset(t){this.next=0,this.nextWall=0,this.active.length=0,this.walls.length=0,this.events.length=0,this.sabers.forEach(n=>n.reset()),this.swings.forEach(n=>{n.active=!1}),this.meter=new bc,this.maxMeter=new bc,this.score=0,this.maxScore=0,this.combo=0,this.maxCombo=0,this.energy=.5,this.failed=!1,this.inWall=!1,this.wallTouch=[!1,!1],this.tally={cut:0,bad:0,miss:0,bomb:0,wall:0,accSum:0,accN:0,preSum:0,postSum:0,swingN:0,early:0,timeN:0};let e=this.chart.objects;for(let n of e)n.state=0;for(;this.next<e.length&&e[this.next].t<t;)e[this.next++].state=3;for(;this.nextWall<this.chart.walls.length&&this.chart.walls[this.nextWall].end<t;)this.nextWall++;this.time=t}step(t,e,n,s){let r=Math.max(0,t-this.time);this.time=t;let{chart:a,jump:o}=this;a.njs.length&&om(a.njs,t,this.opts.njs,this.opts.half,o);for(let h=0;h<2;h++){let u=e[h];u?this.sabers[h].add(s,u[0],u[1],u[2],u[3],u[4],u[5]):this.sabers[h].reset()}for(let h of this.swings)h.active&&!h.update()&&this.finishSwing(h);let l=a.objects;for(;this.next<l.length&&l[this.next].t-o.half-Ou<=t;){let h=l[this.next++];h.state=1,ka(h,t,o.half,o.njs,n,this.lift),this.active.push(h)}for(let h of this.active)h.prevPos.set(h.pos),h.prevRot.set(h.rot),ka(h,t,o.half,o.njs,n,this.lift);e[0]&&this.cutWith(0,t),e[1]&&this.cutWith(1,t);let c=0;for(let h=0;h<this.active.length;h++){let u=this.active[h];u.state===1&&t>=u.t+Y1&&(u.kind==="bomb"?t>u.t+o.half&&(u.state=3):this.miss(u,t)),(u.state===1||u.state===2&&t<u.t+o.half*.9)&&(this.active[c++]=u)}this.active.length=c,this.stepWalls(t,r,n)}cutWith(t,e){let n=this.sabers[t];if(n.count<2)return;let s=this.hits||(this.hits=[]);s.length=0;for(let r of this.active){if(r.state!==1||r.phase<0||(um(r,n),!dm(1)))continue;let a=fm(),o=-1,l=-1;for(let c=0;c<a&&(o<0||l<0);c++)if(pm(c,a),r.kind==="bomb"){if(mm(Z1)){o=l=c;break}}else r.kind==="link"?(o<0&&Ga(.2,.4,.2,.4)&&(o=c),l<0&&Ga(0,.2,.1,.2)&&(l=c)):(o<0&&Ga(.25,.4,r.dot?.4:.25,.5)&&(o=c),l<0&&Ga(0,.2,.2,.2)&&(l=c));(o>=0||l>=0)&&s.push({o:r,good:o,bad:l,at:(o>=0?o:l)/a})}s.length>1&&s.sort((r,a)=>r.at-a.at||r.o.t-a.o.t);for(let r of s)this.judge(r,n,t,e)}judge(t,e,n,s){let{o:r}=t;if(r.state!==1)return;if(r.kind==="bomb"){r.state=4,this.tally.bomb++,this.break(ds.bomb),this.emit("bomb",r,n);return}let a=e.cur,o=e.prev;Nn(Ce,r.rot,e.tx[a]-e.tx[o],e.ty[a]-e.ty[o],e.tz[a]-e.tz[o]);let l=Math.abs(Ce[2])>Math.abs(Ce[0])*10&&Math.abs(Ce[2])>Math.abs(Ce[1])*10,c=Math.atan2(Ce[1],Ce[0])*Da+90,h=c>180?c-360:c,u=e.speed>Qp,f=r.dot||!l&&Math.abs(h)<=$1,d=r.c===n,g=u&&f&&d,y=e.nx[a],p=e.ny[a],m=e.nz[a],_=y*(r.pos[0]-e.hx[a])+p*(r.pos[1]-e.hy[a])+m*(r.pos[2]-e.hz[a]);if(g&&t.good>=0){r.state=4;let x=this.meter.hit();this.combo++,this.maxCombo=Math.max(this.maxCombo,this.combo),this.energy=Math.min(1,this.energy+(r.kind==="link"?ds.link:ds.cut)),this.tally.cut++;let M=ps(r)*this.maxMeter.hit(),T=this.emit("cut",r,n);if(T.mult=x,this.cutInfo(T,e,_,s),this.tally.early+=s-r.t,this.tally.timeN++,r.kind==="link"){this.score+=20*x,this.maxScore+=M;let v=this.emit("score",r,n);v.points=20,v.max=20,v.pre=1,v.post=1,v.acc=1;return}let b=this.swings.find(v=>!v.active)||this.swings[0];b.active&&this.finishSwing(b),b.start(e,r,Math.abs(_)),b.mult=x,b.most=M,b.hand=n,b.speed=e.speed}else if(!g&&t.bad>=0){r.state=4,this.tally.bad++,this.maxScore+=ps(r)*this.maxMeter.hit(),this.break(r.kind==="link"?ds.badLink:ds.bad);let x=this.emit("bad",r,n);x.why=d?f?"slow":"direction":"color",this.cutInfo(x,e,_,s)}}cutInfo(t,e,n,s){let r=e.cur,a=e.prev;t.nx=e.nx[r],t.ny=e.ny[r],t.nz=e.nz[r],t.side=n,t.speed=e.speed,t.power=gm(e),t.centre=1-Math.min(1,Math.abs(n)/.3),t.dx=e.tx[r]-e.tx[a],t.dy=e.ty[r]-e.ty[a],t.dz=e.tz[r]-e.tz[a],t.late=s-t.o.t}swinging(t){return this.sabers[t.c].count>2?gm(this.sabers[t.c]):0}harder(){return 0}goesOn(t){let e=this.swings.find(n=>n.active&&n.note===t);return!e||e.post>.7||e.saber.speed>Math.max(1.5,e.speed*.2)}finishSwing(t){t.active=!1;let e=t.note,n=ku(e,t.pre,t.post,t.dist);this.score+=n*t.mult,this.maxScore+=t.most;let s=this.tally;s.accSum+=15*(1-Math.min(1,t.dist/.3)),s.accN++,!e.arcTail&&!e.arcHead&&!e.chain&&(s.preSum+=t.pre,s.postSum+=t.post,s.swingN++);let r=this.emit("score",e,t.hand);r.points=n,r.max=ps(e),r.pre=t.pre,r.post=t.post,r.acc=1-Math.min(1,t.dist/.3)}finish(){for(let t of this.swings)t.active&&this.finishSwing(t)}miss(t){t.state=2,this.tally.miss++,this.maxScore+=ps(t)*this.maxMeter.hit(),this.break(t.kind==="link"?ds.missLink:ds.miss),this.emit("miss",t,t.c)}break(t){this.combo=0,this.meter.drop(),this.drain(-t)}drain(t){this.energy=Math.max(0,this.energy-t),this.energy<=0&&!this.failed&&!this.opts.noFail&&(this.failed=!0,this.emit("fail",null,0))}wallBox(t,e,n,s){let{njs:r,half:a}=this.jump,o=t.x>=1e3||t.x<=-1e3?(t.x-1e3*Math.sign(t.x))/1e3:t.x,l=Math.abs(t.w)>=1e3?(t.w-1e3)/1e3:t.w,c=t.y>=1e3?(t.y-1e3)/1e3:Math.min(2,Math.max(0,t.y)),h=t.h>=1e3?(t.h-1e3)/1e3:Math.min(5-c,t.h),u=-1.2+o*.6;s[0]=Math.min(u,u+l*.6),s[1]=Math.max(u,u+l*.6),s[2]=.1+c*.6+(c>0?this.lift:0),s[3]=s[2]+h*.6;let f=d=>{let g=d-e;return ki-.25+(g<=a?g*r:a*r+(g-a)*200)};return s[4]=f(t.t)-n[2],s[5]=Math.min(f(t.end),f(t.t)+Math.max(.02,(t.end-t.t)*r))-n[2],t.end-t.t>0&&t.t-e<=a&&(s[5]=Math.min(f(t.end),s[4]+200)),s}stepWalls(t,e,n){let{chart:s,jump:r}=this;for(;this.nextWall<s.walls.length&&s.walls[this.nextWall].t-r.half-Ou<=t;){let l=s.walls[this.nextWall++];l.box=l.box||new Float64Array(6);let c=-(l.turn||0)*Xe;l.turnQ=l.turnQ||[0,Math.sin(c/2),0,Math.cos(c/2)],this.walls.push(l)}let a=0,o=!1;this.wallTouch[0]=this.wallTouch[1]=!1;for(let l of this.walls){if(t>l.end+r.half*.6)continue;this.walls[a++]=l;let c=this.wallBox(l,t,n,l.box);if(!(c[4]>2||c[5]<-2)){Nn(Ce,l.turnQ,n[0],n[1],n[2]),Ce[0]>c[0]&&Ce[0]<c[1]&&Ce[1]>c[2]&&Ce[1]<c[3]&&-Ce[2]>c[4]&&-Ce[2]<c[5]&&(o=!0);for(let h=0;h<2;h++){let u=this.sabers[h];u.count&&this.bladeInBox(u,l.turnQ,c)&&(this.wallTouch[h]=!0)}}}this.walls.length=a,o&&(this.inWall||(this.tally.wall++,this.combo=0,this.meter.drop(),this.emit("wall",null,0)),this.drain(ds.wall*e)),this.inWall=o}bladeInBox(t,e,n){let s=t.cur;for(let r=.2;r<=1;r+=.2)if(Nn(Ce,e,t.hx[s]+(t.tx[s]-t.hx[s])*r,t.hy[s]+(t.ty[s]-t.hy[s])*r,t.hz[s]+(t.tz[s]-t.hz[s])*r),Ce[0]>n[0]&&Ce[0]<n[1]&&Ce[1]>n[2]&&Ce[1]<n[3]&&-Ce[2]>n[4]&&-Ce[2]<n[5])return!0;return!1}emit(t,e,n){let s={type:t,o:e,hand:n};return e&&(s.x=e.pos[0],s.y=e.pos[1],s.z=e.pos[2]),this.events.push(s),s}get percent(){return this.maxScore?this.score/this.maxScore:1}get done(){return this.next>=this.chart.objects.length&&!this.active.some(t=>t.state===1)}};var K1=[180,0,-90,90,-135,135,-45,45,0],xm=["Easy","Normal","Hard","Expert","ExpertPlus"],q=(i,t=0)=>typeof i=="number"&&isFinite(i)?i:t,le=i=>Array.isArray(i)?i:[];function Gu(i){let t=i.replace(/^\uFEFF/,"").replace(/\u0000+/g,"");try{return JSON.parse(t)}catch{let n=Math.max(t.lastIndexOf("}"),t.lastIndexOf("]"));return JSON.parse(t.slice(t.indexOf("{"),n+1))}}function ym(i){let t=i.version&&i.version.startsWith("4"),e={diffs:[],version:i.version||i._version||"2.0.0"};if(t){let n=i.song||{},s=i.audio||{};e.title=n.title||"",e.sub=n.subTitle||"",e.artist=n.author||"",e.bpm=q(s.bpm,120),e.audioFile=s.songFilename,e.audioData=s.audioDataFilename,e.cover=i.coverImageFilename,e.offset=0;let r=new Set;for(let a of le(i.difficultyBeatmaps)){for(let o of le(a.beatmapAuthors?.mappers))r.add(o);e.diffs.push({mode:a.characteristic||"Standard",name:a.difficulty,label:a.customData?.difficultyLabel||"",file:a.beatmapDataFilename,lights:a.lightshowDataFilename,njs:q(a.noteJumpMovementSpeed),offset:q(a.noteJumpStartBeatOffset)})}e.mapper=[...r].join(", ")}else{e.title=i._songName||"",e.sub=i._songSubName||"",e.artist=i._songAuthorName||"",e.mapper=i._levelAuthorName||"",e.bpm=q(i._beatsPerMinute,120),e.audioFile=i._songFilename,e.cover=i._coverImageFilename,e.offset=q(i._songTimeOffset),e.shuffle=q(i._shuffle),e.shufflePeriod=q(i._shufflePeriod,.5);for(let n of le(i._difficultyBeatmapSets))for(let s of le(n._difficultyBeatmaps))e.diffs.push({mode:n._beatmapCharacteristicName||"Standard",name:s._difficulty,label:s._customData?._difficultyLabel||"",requires:le(s._customData?._requirements),file:s._beatmapFilename,njs:q(s._noteJumpMovementSpeed),offset:q(s._noteJumpStartBeatOffset)})}return e.diffs.sort((n,s)=>xm.indexOf(n.name)-xm.indexOf(s.name)),e}function j1(i,t){let e=t.filter(s=>s.bpm>0).sort((s,r)=>s.beat-r.beat),n=[{beat:0,time:0,bpm:i}];for(let s of e){let r=n[n.length-1];if(s.beat<=r.beat){r.bpm=s.bpm;continue}n.push({beat:s.beat,time:r.time+(s.beat-r.beat)*60/r.bpm,bpm:s.bpm})}return n}function Q1(i,t){let e=q(i.songFrequency,44100),n=le(i.bpmData).map(a=>({si:a.si,ei:a.ei,sb:a.sb,eb:a.eb}));n.length||(n=le(i._regions).map(a=>({si:a._startSampleIndex,ei:a._endSampleIndex,sb:a._startBeat,eb:a._endBeat})));let s=q(i.songFrequency,q(i._songFrequency,e)),r=[];for(let a of n){let o=(a.ei-a.si)/s;o<=0||a.eb<=a.sb||r.push({beat:a.sb,time:a.si/s,bpm:(a.eb-a.sb)/o*60})}return r.length?r:[{beat:0,time:0,bpm:t}]}function tM(i,t){let e=i.length-1;for(;e>0&&i[e].beat>t;)e--;return i[e].time+(t-i[e].beat)*60/i[e].bpm}function eM(i,t){return!i.shuffle||!i.shufflePeriod?t:Math.floor(t/i.shufflePeriod)%2?t+i.shuffle*i.shufflePeriod:t}function nM(i){let t={notes:[],bombs:[],walls:[],arcs:[],chains:[],turns:[],tempo:[],njs:[],lights:[]};for(let n of le(i._notes)){if(n._customData?._fake)continue;let s={b:q(n._time),x:q(n._lineIndex),y:q(n._lineLayer),d:q(n._cutDirection),a:0};n._type===3?t.bombs.push(s):(n._type===0||n._type===1)&&t.notes.push({...s,c:n._type})}for(let n of le(i._obstacles)){if(n._customData?._fake)continue;let s=n._type===2,r=n._type===1;t.walls.push({b:q(n._time),dur:q(n._duration),x:q(n._lineIndex),w:q(n._width,1),y:s?q(n._lineLayer):r?2:0,h:s?q(n._height,5):r?3:5})}for(let n of le(i._sliders))t.arcs.push({c:q(n._colorType),b:q(n._headTime),x:q(n._headLineIndex),y:q(n._headLineLayer),d:q(n._headCutDirection),mu:q(n._headControlPointLengthMultiplier,1),tb:q(n._tailTime),tx:q(n._tailLineIndex),ty:q(n._tailLineLayer),td:q(n._tailCutDirection),tmu:q(n._tailControlPointLengthMultiplier,1),mid:q(n._sliderMidAnchorMode)});let e=[-60,-45,-30,-15,15,30,45,60];for(let n of le(i._events))n._type===14||n._type===15?t.turns.push({b:q(n._time),early:n._type===14,r:e[n._value]??0}):n._type===100?t.tempo.push({beat:q(n._time),bpm:q(n._floatValue)}):t.lights.push({b:q(n._time),t:n._type,v:q(n._value),f:q(n._floatValue,1)});return t}function iM(i,t){for(let e of le(i.basicBeatmapEvents))t.lights.push({b:q(e.b),t:q(e.et),v:q(e.i),f:q(e.f,1)});for(let e of le(i.colorBoostBeatmapEvents))t.lights.push({b:q(e.b),t:5,v:e.o?1:0,f:1})}function sM(i){let t={notes:[],bombs:[],walls:[],arcs:[],chains:[],turns:[],tempo:[],njs:[],lights:[]};for(let e of le(i.colorNotes))t.notes.push({b:q(e.b),x:q(e.x),y:q(e.y),c:q(e.c),d:q(e.d),a:q(e.a)});for(let e of le(i.bombNotes))t.bombs.push({b:q(e.b),x:q(e.x),y:q(e.y)});for(let e of le(i.obstacles))t.walls.push({b:q(e.b),dur:q(e.d),x:q(e.x),y:q(e.y),w:q(e.w,1),h:q(e.h,5)});for(let e of le(i.sliders))t.arcs.push({c:q(e.c),b:q(e.b),x:q(e.x),y:q(e.y),d:q(e.d),mu:q(e.mu,1),tb:q(e.tb),tx:q(e.tx),ty:q(e.ty),td:q(e.tc),tmu:q(e.tmu,1),mid:q(e.m)});for(let e of le(i.burstSliders))t.chains.push({c:q(e.c),b:q(e.b),x:q(e.x),y:q(e.y),d:q(e.d),tb:q(e.tb),tx:q(e.tx),ty:q(e.ty),n:q(e.sc,1),s:q(e.s,1)});for(let e of le(i.rotationEvents))t.turns.push({b:q(e.b),early:e.e===0,r:q(e.r)});for(let e of le(i.bpmEvents))t.tempo.push({beat:q(e.b),bpm:q(e.m)});return iM(i,t),t}function rM(i,t){let e={notes:[],bombs:[],walls:[],arcs:[],chains:[],turns:[],tempo:[],njs:[],lights:[]},n=(a,o)=>le(a)[q(o)]||{},s=a=>q(a.r);for(let a of le(i.colorNotes)){let o=n(i.colorNotesData,a.i);e.notes.push({b:q(a.b),x:q(o.x),y:q(o.y),c:q(o.c),d:q(o.d),a:q(o.a),r:s(a)})}for(let a of le(i.bombNotes)){let o=n(i.bombNotesData,a.i);e.bombs.push({b:q(a.b),x:q(o.x),y:q(o.y),r:s(a)})}for(let a of le(i.obstacles)){let o=n(i.obstaclesData,a.i);e.walls.push({b:q(a.b),dur:q(o.d),x:q(o.x),y:q(o.y),w:q(o.w,1),h:q(o.h,5),r:s(a)})}for(let a of le(i.arcs)){let o=n(i.colorNotesData,a.hi),l=n(i.colorNotesData,a.ti),c=n(i.arcsData,a.ai);e.arcs.push({c:q(o.c),b:q(a.hb),x:q(o.x),y:q(o.y),d:q(o.d),mu:q(c.m,1),tb:q(a.tb),tx:q(l.x),ty:q(l.y),td:q(l.d),tmu:q(c.tm,1),mid:q(c.a),r:q(a.hr),tr:q(a.tr)})}for(let a of le(i.chains)){let o=n(i.colorNotesData,a.i),l=n(i.chainsData,a.ci);e.chains.push({c:q(o.c),b:q(a.hb),x:q(o.x),y:q(o.y),d:q(o.d),tb:q(a.tb),tx:q(l.tx),ty:q(l.ty),n:q(l.c,1),s:q(l.s,1),r:q(a.hr)})}for(let a of le(i.spawnRotations)){let o=n(i.spawnRotationsData,a.i);e.turns.push({b:q(a.b),early:q(o.t)===0,r:q(o.r)})}for(let a of le(i.njsEvents)){let o=n(i.njsEventData,a.i);e.njs.push({b:q(a.b),hold:q(o.p)>0,ease:q(o.e,-1),d:q(o.d)})}let r=t||{};for(let a of le(r.basicEvents)){let o=n(r.basicEventsData,a.i);e.lights.push({b:q(a.b),t:q(o.t),v:q(o.i),f:q(o.f,1)})}for(let a of le(r.colorBoostEvents)){let o=n(r.colorBoostEventsData,a.i);e.lights.push({b:q(a.b),t:5,v:q(o.b),f:1})}return e}function aM(i){let t=[0,1,3,2,5,4,7,6,8],e=s=>Math.abs(s)>=1e3?5e3-s:3-s,n=s=>s>=1e3?1e3+(360-(s-1e3))%360:t[s]??s;for(let s of[...i.notes,...i.bombs,...i.arcs,...i.chains])s.x=e(s.x),s.c!==void 0&&(s.c=1-s.c),s.d!==void 0&&(s.d=n(s.d)),s.a&&(s.a=-s.a),s.tx!==void 0&&(s.tx=e(s.tx)),s.td!==void 0&&(s.td=n(s.td)),s.mid&&(s.mid=3-s.mid),s.r&&(s.r=-s.r);for(let s of i.walls)s.x=4-s.x-s.w,s.r&&(s.r=-s.r);for(let s of i.turns)s.r=-s.r}var ms=.001,Hu=i=>[Math.sin(i*Math.PI/180),-Math.cos(i*Math.PI/180)];function Or(i){return-.9+(Math.abs(i)>=1e3?(i-1e3*Math.sign(i))/1e3:i)*.6}function Ws(i,t=0){if(i>=1e3){let e=(i-1e3)%360;return e>180&&(e-=360),-e}return(K1[Math.min(8,Math.max(0,i))]??0)+t}function Sc(i){return Math.abs(i)>=1e3?Math.max(0,Math.min(2,Math.round((Math.abs(i)-1e3)/1e3))):Math.max(0,Math.min(2,Math.round(i)))}function _m(i,t,e={}){let n=i.version||i._version||"2.0.0",s=parseInt(n,10),r=s>=4?rM(i,e.lightshow):s===3||i.colorNotes?sM(i):nM(i);e.mirror&&aM(r);let a=s>=4&&e.audioData?Q1(e.audioData,t.bpm):j1(t.bpm,r.tempo),o=x=>tM(a,eM(t,x))+(t.offset||0),l=r.turns.map(x=>({t:o(x.b),early:x.early,r:x.r})).sort((x,M)=>x.t-M.t),c=(x,M=0)=>{let T=M;for(let b of l)if(b.t<x-ms||b.early&&b.t<=x+ms)T+=b.r;else if(b.t>x+ms)break;return T},h=[];for(let x of r.notes){let M=o(x.b);h.push({kind:"note",t:M,c:x.c,dot:x.d===8,row:Sc(x.y),lane:x.x,layer:x.y,x:Or(x.x),angle:Ws(x.d,x.a),dir:x.d,turn:c(M,x.r),arcHead:!1,arcTail:!1,chain:null})}for(let x of r.bombs){let M=o(x.b);h.push({kind:"bomb",t:M,c:-1,dot:!0,row:Sc(x.y),lane:x.x,layer:x.y,x:Or(x.x),angle:0,dir:8,turn:c(M,x.r)})}h.sort((x,M)=>x.t-M.t||x.c-M.c);let u=oM(h);for(let x of u)lM(x);let f=r.arcs.map(x=>{let M=o(x.b),T=o(x.tb),b={t:M,end:T,c:x.c,turn:c(M,x.r),x0:Or(x.x),row0:Sc(x.y),x1:Or(x.tx),row1:Sc(x.ty),v0:x.d===8?[0,0]:Hu(Ws(x.d)),v1:x.td===8?[0,0]:Hu(Ws(x.td)),m0:x.mu,m1:x.tmu,mid:x.mid,a0:Ws(x.d),sameLine:!1,start0:0,start1:0,head:!1},v=Vu(h,M,x.x,x.y,x.c),S=Vu(h,T,x.tx,x.ty,x.c);v&&(v.arcHead=!0,b.start0=v.start,b.head=!0),S&&(S.arcTail=!0,b.start1=S.start);let C=Math.abs(Ws(x.d)-Ws(x.td));return b.sameLine=(C<ms||Math.abs(C-180)<ms)&&x.x===x.tx,b}).filter(x=>x.end>x.t),d=[];for(let x of r.chains){let M=o(x.b),T=o(x.tb),b=Vu(h,M,x.x,x.y,x.c);b&&(b.chain=x);let v=c(M,x.r),S=x.s<.001?1:x.s,C=[Or(x.x),Br(x.y)],A=[Or(x.tx),Br(x.ty)],P=Math.hypot(A[0]-C[0],A[1]-C[1]),N=Hu(Ws(x.d)),D=[C[0]+N[0]*P/2,C[1]+N[1]*P/2];for(let U=1;U<x.n;U++){let B=U/(x.n-1),z=B*S,k=(1-z)**2*C[0]+2*(1-z)*z*D[0]+z*z*A[0],J=(1-z)**2*C[1]+2*(1-z)*z*D[1]+z*z*A[1],W=2*(1-z)*(D[0]-C[0])+2*z*(A[0]-D[0]),Q=2*(1-z)*(D[1]-C[1])+2*z*(A[1]-D[1]);d.push({kind:"link",t:M+(T-M)*B,c:x.c,dot:!0,x:k,topY:J,row:0,lane:x.x,layer:x.y,dir:8,angle:Math.atan2(W,-Q)*180/Math.PI,turn:v,start:b?b.start:0,flipX:k,flipY:0})}}let g=h.concat(d).sort((x,M)=>x.t-M.t||x.c-M.c);g.forEach((x,M)=>{x.id=M});let y=r.walls.map(x=>{let M=o(x.b),T=o(x.b+x.dur);return{t:Math.min(M,T),end:Math.max(M,T),x:x.x,w:x.w,y:x.y,h:x.h,turn:c(M,x.r)}}).filter(x=>x.w!==0&&x.h!==0).sort((x,M)=>x.t-M.t),p=r.lights.map(x=>({t:o(x.b),type:x.t,v:x.v,f:x.f})).sort((x,M)=>x.t-M.t),m=r.njs.map(x=>({t:o(x.b),hold:x.hold,ease:x.ease,d:x.d})).sort((x,M)=>x.t-M.t),_=g.length?g[g.length-1].t:0;return{version:n,objects:g,walls:y,arcs:f,lights:p,njs:m,tempo:a,turns:l,counts:{notes:h.filter(x=>x.kind==="note").length,bombs:h.filter(x=>x.kind==="bomb").length,links:d.length,walls:y.length,arcs:f.length},last:Math.max(_,y.reduce((x,M)=>Math.max(x,Math.min(M.end,M.t+30)),0))}}function Br(i){return Math.abs(i)>=1e3?(Math.abs(i)-1e3)/1e3*.55*Math.sign(i):i<=0?0:i===1?.55:1.05+(i-2)*.55}function Vu(i,t,e,n,s){let r=0,a=i.length;for(;r<a;){let o=r+a>>1;i[o].t<t-ms?r=o+1:a=o}for(let o=r;o<i.length&&i[o].t<=t+ms;o++){let l=i[o];if(l.kind==="note"&&l.lane===e&&l.layer===n&&l.c===s)return l}return null}function oM(i){let t=[],e=null;for(let n of i)(!e||n.t-e[0].t>ms)&&t.push(e=[]),e.push(n);return t}function lM(i){for(let n of i)n.topY=Br(n.layer),n.flipX=n.x,n.flipY=0;let t=new Map;for(let n of i)t.has(n.lane)||t.set(n.lane,[]),t.get(n.lane).push(n);for(let n of t.values())n.sort((s,r)=>s.layer-r.layer),n.forEach((s,r)=>{s.start=Math.min(r,2)});let e=i.filter(n=>n.kind==="note");if(e.length===2&&e[0].c!==e[1].c){let[n,s]=e[0].c===0?e:[e[1],e[0]];if(n.lane>s.lane){n.flipX=s.x,s.flipX=n.x;let r=n.layer>s.layer||n.layer===s.layer&&n.lane<2;n.flipY=r?.45:-.15,s.flipY=r?-.15:.45}}for(let n of[0,1])cM(e.filter(s=>s.c===n))}function cM(i){if(i.length!==2)return;let[t,e]=i;if(!t.dot&&!e.dot&&t.dir!==e.dir)return;t.dot&&!e.dot&&([t,e]=[e,t]);let n=e.x-t.x,s=e.topY-t.topY;if(Math.hypot(n,s)<.01)return;let r=Math.atan2(n,-s)*180/Math.PI,a=l=>((l+180)%360+360)%360-180;if(t.dot){r>90&&(r-=180),r<-90&&(r+=180),t.angle=e.angle=r;return}let o=a(r-t.angle);o>90&&(o-=180),o<-90&&(o+=180),Math.abs(o)<=40&&(t.angle+=o,e.angle=e.dot?t.angle:e.angle+o)}function Mm(i,t,e){let n=60/t,s=4;for(;i*n*s>17.999;)s/=2;return s+=e,s<.25&&(s=.25),s*n}function bm(i){return i.njs>0?i.njs:{Easy:10,Normal:10,Hard:10,Expert:12,ExpertPlus:16}[i.name]||10}var Sm=105,wm=68,hM=.62,uM=0,Wa=class{constructor(t,e=1.8){let n=Mc(e);this.keys=[0,1].map(s=>{let r=[],a=t.objects.filter(o=>o.kind!=="bomb"&&o.c===s);for(let o=0;o<a.length;o++){let l=a[o],c=r[r.length-1],h=.85+l.topY+n,u=(l.turn||0)*Xe;if(c&&l.t-c.last<.075){let d=c.parts[0];c.parts.push({x:l.x,y:h,t:l.t}),c.last=l.t;let g=l.x-d.x,y=h-d.y;l.t-d.t>.004&&Math.hypot(g,y)>.1&&d.dot&&(c.dir=Math.atan2(g,-y)),c.x=c.parts.reduce((p,m)=>p+m.x,0)/c.parts.length,c.y=c.parts.reduce((p,m)=>p+m.y,0)/c.parts.length,c.t=(d.t+l.t)/2;continue}let f=l.angle*Xe;l.dot&&l.kind==="note"&&(f=c?c.dir+Math.PI:0),r.push({t:l.t,last:l.t,x:l.x,y:h,dir:f,turn:u,parts:[{x:l.x,y:h,t:l.t,dot:l.dot}]})}return r}),this.idx=[0,0],this.out=[new Float64Array(6),new Float64Array(6)],this.head=[0,1.7*(e/1.8),0]}reset(){this.idx=[0,0]}blade(t,e,n){let s=e*Xe,r=Math.sin(t.dir),a=-Math.cos(t.dir),o=Math.sin(s),l=Math.cos(s);n[0]=r*o,n[1]=a*o,n[2]=-l}pose(t,e){let n=this.keys[t],s=this.out[t],r=this.idx[t];for(;r<n.length&&n[r].last<e;)r++;this.idx[t]=r;let a=n[r-1],o=n[r],l={x:t?.3:-.3,y:1.05,dir:0},c,h,u,f=a||null;if(!o&&!a)return this.write(s,l.x,l.y,[0,.45,-.9],0),s;let d=a&&o?o.t-a.last:9,g=Math.min(.09,d*.42),y=Math.min(.13,d*.55),p=[0,0,0];if(f&&e-f.last<=g){let U=_e((e-f.last)/g,0,1);return this.blade(f,wm*(1-(1-U)**1.6)+this.speedAt(f),p),[c,h,u]=[f.x,f.y,p],this.write(s,c,h,u,f.turn),s}if(o&&o.t-e<=y){let U=_e((o.t-e)/y,0,1),B=e>=o.t;return this.blade(o,B?0:-Sm*U**1.15,p),this.write(s,o.x,o.y,p,o.turn),s}let m=f?f.last+g:e-1,_=o?o.t-y:e+1,x=_e((e-m)/Math.max(1e-4,_-m),0,1);x=x*x*(3-2*x);let M=[0,.45,-.9],T=[0,.45,-.9],b=l.x,v=l.y,S=l.x,C=l.y,A=0,P=0;if(f&&(this.blade(f,wm,M),b=f.x,v=f.y,A=f.turn,P=A),o&&(this.blade(o,-Sm,T),S=o.x,C=o.y,P=o.turn,f||(A=P)),_-m>1.2){let U=_e((e-m)/.5,0,1)*_e((_-e)/.5,0,1),B=e-m<_-e?[b,v,M]:[S,C,T],z=[0,1,2].map(k=>B[2][k]*(1-U)+[0,.45,-.9][k]*U);return this.write(s,B[0]*(1-U)+l.x*U,B[1]*(1-U)+l.y*U,z,e-m<_-e?A:P),s}let D=[0,1,2].map(U=>M[U]*(1-x)+T[U]*x);return Math.hypot(...D)<.35&&(D[2]-=.6),this.write(s,b+(S-b)*x,v+(C-v)*x,D,A+(P-A)*x),s}speedAt(){return uM}write(t,e,n,s,r){let a=Math.hypot(s[0],s[1],s[2])||1,o=s[0]/a,l=s[1]/a,c=s[2]/a,h=-(ki-hM),u=e+o*.1,f=n+l*.1,d=Math.cos(r),g=Math.sin(r),y=(p,m,_,x)=>{t[p]=m*d-x*g,t[p+1]=_,t[p+2]=m*g+x*d};y(0,u,f,h),y(3,u+o,f+l,h+c)}};var Xa=new I;function Gn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Xa.copy(t),Xa[n]=0,Xa.normalize();let c=.5*a/(a+o),h=1-Xa.angleTo(i)/l;return Math.sign(Xa[e])===1?h*c:o/(a+o)+c+c*(1-h)}var qa=class i extends vn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,h=new I(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,y=new I,p=.5/a;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:y.set(1,0,0),d[_+0]=Gn(y,c,"z","y",r,n),d[_+1]=1-Gn(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),d[_+0]=1-Gn(y,c,"z","y",r,n),d[_+1]=1-Gn(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),d[_+0]=1-Gn(y,c,"x","z",r,t),d[_+1]=Gn(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),d[_+0]=1-Gn(y,c,"x","z",r,t),d[_+1]=1-Gn(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),d[_+0]=1-Gn(y,c,"x","y",r,t),d[_+1]=1-Gn(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),d[_+0]=Gn(y,c,"x","y",r,t),d[_+1]=1-Gn(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var fM="#ff4438",dM="#2f86ff",Ye=[new Rt(fM),new Rt(dM)],sA=new Rt("#ffc21f"),rA=new Rt("#ffffff");var un=512;function pM(){let i=7,t=()=>(i=i*16807%2147483647,i/2147483647),e=(l,c)=>{let h=Float32Array.from({length:l*c},t);return(u,f)=>{let d=u*l,g=f*c,y=Math.floor(d),p=Math.floor(g),m=d-y,_=g-p;m=m*m*(3-2*m),_=_*_*(3-2*_);let x=(M,T)=>h[T%c*l+M%l];return(x(y,p)*(1-m)+x(y+1,p)*m)*(1-_)+(x(y,p+1)*(1-m)+x(y+1,p+1)*m)*_}},n=[[4,4],[8,8],[16,16],[32,32],[64,64]].map(([l,c])=>e(l,c)),s=[[128,128],[256,256]].map(([l,c])=>e(l,c)),r=[[2,32],[4,64],[8,128],[16,256]].map(([l,c])=>e(l,c)),a=new Uint8Array(un*un*4);for(let l=0;l<un;l++)for(let c=0;c<un;c++){let h=c/un,u=l/un,f=0,d=.5,g=0;for(let m of n)f+=m(h,u)*d,g+=d,d*=.55;let y=(l*un+c)*4;a[y]=255*Math.min(1,Math.max(0,(f/g-.5)*1.7+.5)),a[y+1]=255*(s[0](h,u)*.5+s[1](h,u)*.5);let p=0;d=.5,g=0;for(let m of r)p+=m(h,u)*d,g+=d,d*=.8;a[y+2]=255*p/g,a[y+3]=0}for(let l=0;l<420;l++){let c=t()*un,h=t()*un,u=.8+t()**4*3.2;for(let f=-5;f<=5;f++)for(let d=-5;d<=5;d++){let g=Math.max(0,Math.min(1,u-Math.hypot(d,f)+.5)),y=((Math.floor(h)+f+un)%un*un+(Math.floor(c)+d+un)%un)*4+3;a[y]=Math.max(a[y],g*255)}}let o=new Vn(a,un,un,yn);return o.wrapS=o.wrapT=Hn,o.minFilter=Qe,o.magFilter=Oe,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}var Wu=new Hs(512,{generateMipmaps:!0,minFilter:Qe}),de={noise:{value:pM()},time:{value:0},hands:{value:Ye},blade:{value:[0,1,2,3].map(()=>new I(0,-9,0))},bladeOn:{value:new Ft},sideL:{value:new Rt},sideR:{value:new Rt},back:{value:new Rt},over:{value:new Rt},probe:{value:Wu.texture}},_n=`
  uniform sampler2D noise;
  uniform float time;
  uniform vec3 hands[2];
  uniform vec3 blade[4];
  uniform vec2 bladeOn;
  uniform vec3 sideL; uniform vec3 sideR; uniform vec3 back;

  // Light that both sabers throw on a surface.
  vec3 bladeLight(vec3 p, vec3 n) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < 2; i++) {
      vec3 a = blade[i * 2]; vec3 ab = blade[i * 2 + 1] - a;
      vec3 d = a + ab * clamp(dot(p - a, ab) / max(dot(ab, ab), 0.001), 0.0, 1.0) - p;
      float l = dot(d, d);
      sum += hands[i] * (bladeOn[i] * max(dot(n, d), 0.0) / (sqrt(l) * (0.06 + l)));
    }
    return sum;
  }
`,ce=`
  gl_FragColor.rgb = 1.0 - exp(-gl_FragColor.rgb);
  {
    // sRGB with square roots only, which is much cheaper than the exact curve and at most 1% off, in the very darkest parts
    vec3 s1 = sqrt(gl_FragColor.rgb), s2 = sqrt(s1), s3 = sqrt(s2);
    gl_FragColor.rgb = max(0.662002687 * s1 + 0.684122060 * s2 - 0.323583601 * s3 - 0.0225411470 * gl_FragColor.rgb, 0.0);
  }
  gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * gl_FragColor.rgb * (3.0 - 2.0 * gl_FragColor.rgb), 0.6);
  gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 200.0;
`,mM="float soft(float a, float h, float r) { return smoothstep(h + r, h - r, abs(a)); }",Gi={hall:`
    uniform samplerCube probe; uniform vec3 over;
    vec3 env(vec3 d, float r) {
      vec4 g = textureLod(probe, d, sqrt(r) * 6.0);
      g *= g * 12.0;
      return back * g.r + sideL * g.g + sideR * g.b + over * g.a;
    }`,shore:`
    ${mM}
    vec3 env(vec3 d, float r) {
      float h = abs(d.y);
      float west = smoothstep(-0.6, 1.0, -d.z);
      vec3 low = mix(vec3(0.16, 0.2, 0.22), vec3(1.5, 0.78, 0.4), west);
      vec3 c = mix(low, vec3(0.055, 0.1, 0.13), smoothstep(0.0, 0.42 + r * 0.4, h));
      c = mix(c, vec3(0.012, 0.02, 0.028), smoothstep(0.35, 1.0, h) * 0.6);
      if (d.y < 0.0) c *= 0.45;
      c += vec3(0.5, 0.52, 0.55) * soft(d.x + 0.35, 0.3, 0.3 + r) * soft(d.y - 0.72, 0.14, 0.12 + r) * step(0.0, d.z);
      c += (sideL * soft(d.x + 1.0, 0.4, 0.2 + r) + sideR * soft(d.x - 1.0, 0.4, 0.2 + r)) * 0.7;
      c += back * smoothstep(0.7, 1.0, -d.z) * smoothstep(0.3, 0.0, h) * 0.5;
      return c;
    }`},gs={transparent:!0,depthWrite:!1,blending:vi,blendSrc:xi,blendDst:bl};function ri(i){return i.onBeforeRender=t=>t.getContext().depthRange(.5,1),i.onAfterRender=t=>t.getContext().depthRange(0,.5),i}var $a=.47,zr=256,kr={h:.72,up:.14},Ec={arrow:0,dot:1,head:2,link:3};function gM(i,t){let e=$a,n;return i==="link"?n=new qa(e*.86,e*.21,e*.86,t,e*.07):n=new qa(e,i==="head"?e*kr.h:e,e,t,e*.105),i==="head"&&n.translate(0,e*kr.up,0),n.deleteAttribute("uv"),n.clearGroups(),n}var qu=i=>Object.fromEntries(Object.keys(Ec).map(t=>[t,gM(t,i)]));var vM=`
  // A wide flat arrow: straight along the side the blade comes in, short upright ends, a shallow point.
  float arrow(vec2 p) {
    const float W = 0.142, TOP = 0.143, END = 0.115, TIP = 0.056;
    p.x = abs(p.x);
    vec2 q = p - vec2(W, TOP);
    float box = min(max(q.x, q.y), 0.0) + length(max(q, 0.0));
    return max(box, dot(p - vec2(0.0, TIP), normalize(vec2(END - TIP, -W)))) - 0.003;
  }
  float rbox(vec2 p, vec2 h, float r) { vec2 q = abs(p) - h + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }

  // Distance to the bright mark, and to the edge of the sunken face it lies in.
  vec2 marks(vec2 p, float kind) {
    if (kind > 2.5) return vec2(rbox(p, vec2(0.075, 0.011), 0.011), rbox(p, vec2(0.16, 0.033), 0.02));
    vec2 c = kind > 1.5 ? vec2(0.0, ${($a*kr.up).toFixed(4)}) : vec2(0.0);
    vec2 h = vec2(0.188, kind > 1.5 ? ${(.188-$a*(1-kr.h)/2).toFixed(4)} : 0.188);
    float face = rbox(p - c, h, 0.034);
    if (kind > 0.5 && kind < 1.5) return vec2(length(p) - 0.068, face);
    // It lies by the side where the blade goes in and points the way it runs.
    return vec2(arrow(p), face);
  }
`,xM=`
  uniform vec3 half3[4];
  varying vec3 vE; // the eye, seen from the block
  varying vec3 vRx; varying vec3 vRy; // the block's own right and up, in the world
  vec3 world(vec3 d) { return vRx * d.x + vRy * d.y + cross(vRx, vRy) * d.z; }

  vec3 surface(vec3 p, vec3 n, vec3 w, vec3 col, float kind, float cap) {
    vec3 h = half3[int(kind + 0.5)];
    vec3 mid = vec3(0.0, kind > 1.5 && kind < 2.5 ? ${($a*kr.up).toFixed(4)} : 0.0, 0.0);
    vec3 look = normalize(p - vE);
    vec3 d = refract(look, n, 0.7);
    vec3 k = (sign(d) * h - (p - mid)) / (d + vec3(0.00001));
    float t = max(min(k.x, min(k.y, k.z)), 0.0);
    vec3 q = p - mid + d * t; // where the ray leaves
    vec3 far = h - abs(q);
    vec3 m = step(far, min(far.yzx, far.zxy)) * sign(q);
    float edge = far.x + far.y + far.z - max(far.x, max(far.y, far.z)); // to the nearest edge of the far side
    vec3 hue = col / max(col.r, max(col.g, col.b));
    vec3 keep = exp(-(1.05 - pow(hue, vec3(0.8))) * t * 5.6); // what the glass lets through
    float up = dot(world(m), vec3(0.0, 1.0, 0.0));

    vec3 c = env(world(normalize(mix(d, look, 0.45))), 0.006) * keep * THROUGH;
    c += col * (0.03 + 0.11 * (1.0 - exp(-t * 4.0)));        // light caught in the glass itself
    c += col * keep * (0.05 + 0.3 * max(-up, 0.0) + 0.12 * max(up, 0.0));
    c += (hue * 0.9 + 0.1) * keep * exp(-edge * 62.0) * 1.6;  // far edges
    #ifndef PLAIN
    c += col * bladeLight(w, world(n)) * 0.05;
    #endif

    // The mark: a plate of white light set into the glass, thick enough to have sides
    float z0 = h.z * 0.66, z1 = h.z * 0.5;
    float gone = 0.0; vec3 mark = vec3(0.0);
    float a = fwidth(p.x) + fwidth(p.y) + 0.0006;
    // Far off the mark is a little larger, so that it can be read early, and settles to its size on the way in.
    vec2 grow = 1.0 + vec2(0.15, 0.4) * smoothstep(4.0, 13.0, distance(w, cameraPosition));
    vec2 pin = vec2(0.0, kind < 0.5 || (kind > 1.5 && kind < 2.5) ? 0.143 : 0.0);
    if (pin.y == 0.0) grow = grow.yy;
    #ifdef PLAIN
    const int PLATES = 1; // in the floor it is only a dim picture
    #else
    const int PLATES = 4;
    #endif
    for (int i = 0; i < PLATES; i++) {
      float z = mix(z0, z1, float(i) / 3.0);
      float s = (z - p.z) / (d.z + (d.z < 0.0 ? -0.00001 : 0.00001));
      if (s < 0.0 || s > t) continue;
      vec2 at = (p + d * s).xy;
      float dist = marks(pin + (at - pin) / grow, kind).x * grow.x;
      float on = smoothstep(a * 0.6, -a * 0.6, dist) * (1.0 - gone);
      bool front = i == 0 && d.z < 0.0 || i == 3 && d.z > 0.0;
      mark += on * (front ? vec3(3.6) + hue * 0.2 : hue * 1.5 + 0.35);
      if (i == 0) c += col * (0.9 * exp(-max(dist, 0.0) * 55.0) + 0.55 * exp(-max(dist, 0.0) * 14.0)); // its light falls into the glass around it
      gone += on;
    }
    c = c * (1.0 - gone) + mark;

    // The outside: a clear reflection, and edges ground to a bevel that catch every light
    vec3 N = world(n);
    #ifndef PLAIN
    float f = 0.07 + 0.93 * pow(1.0 - max(dot(-look, n), 0.0), 5.0);
    c = c * (1.0 - f) + env(reflect(world(look), N), 0.01) * f * (0.6 + THROUGH * 0.45);
    #endif
    float bevel = smoothstep(0.03, 0.3, 1.0 - max(max(abs(n.x), abs(n.y)), abs(n.z))) * (1.0 - cap);
    c += (hue * 1.4 + 0.22) * bevel * (0.42 + 0.58 * max(N.y * 0.8 + N.z * 0.5, 0.0));
    return c;
  }
`,yM=[[.5,.5,.5],[.5,.5,.5],[.5,kr.h/2,.5],[.43,.105,.43]].map(i=>new I(...i).multiplyScalar($a)),Yu={...de,half3:{value:yM}},$u=i=>`
  #define THROUGH ${i==="hall"?"2.0":"0.8"} // the sky over the pier is far brighter than the quarry
  ${_n}${Gi[i]}${vM}${xM}`,_M=`
  attribute float hand;
  varying vec3 vP; varying vec3 vN; varying vec3 vW; varying vec3 vE; varying vec3 vRx; varying vec3 vRy; varying float vHand; varying float vMirror;
  void main() {
    vHand = hand;
    vP = position; vN = normal;
    vRx = instanceMatrix[0].xyz; vRy = instanceMatrix[1].xyz;
    vec4 w = instanceMatrix * vec4(position, 1.0);
    vW = w.xyz;
    // In the floor's mirror image the eye is under the floor.
    vMirror = modelMatrix[1][1];
    vec3 eye = vec3(cameraPosition.x, cameraPosition.y * vMirror, cameraPosition.z) - instanceMatrix[3].xyz;
    vE = eye * mat3(instanceMatrix);
    gl_Position = projectionMatrix * modelViewMatrix * w;
  }
`,Em=(i,t,e)=>new kt({defines:e?{PLAIN:1}:{},uniforms:{...Yu,kind:{value:Ec[t]}},vertexShader:_M,fragmentShader:`
    precision highp float;
    uniform float kind;
    varying vec3 vP; varying vec3 vN; varying vec3 vW; varying float vHand; varying float vMirror;
    ${$u(i)}
    void main() {
      vec3 col = vHand < 0.5 ? hands[0] : hands[1];
      vec3 c = surface(vP, normalize(vN), vW, col, kind, 0.0);
      if (vMirror < 0.0) c *= exp(-vW.y * 0.55);
      gl_FragColor = vec4(c, 1.0);
      ${ce}
    }`});function MM(){let t=[new wr(.17,3)],e=new wr(1,0).attributes.position,n=new Set,s=new I(0,1,0);for(let a=0;a<e.count;a++){let o=new I().fromBufferAttribute(e,a).normalize(),l=o.toArray().map(h=>h.toFixed(2)).join();if(n.has(l))continue;n.add(l);let c=new Ui(.008,.042,.13,10,1).toNonIndexed();c.translate(0,.17+.05,0),c.applyQuaternion(new ee().setFromUnitVectors(s,o)),t.push(c)}let r=new se;for(let a of["position","normal"]){if(a==="normal"){let o=t[0];for(let l=0;l<o.attributes.position.count;l++){let c=new I().fromBufferAttribute(o.attributes.position,l).normalize();o.attributes.normal.setXYZ(l,c.x,c.y,c.z)}}r.setAttribute(a,new Ut(t.flatMap(o=>[...o.attributes[a].array]),3))}return r}var bM=i=>new kt({uniforms:{...de},vertexShader:`varying vec3 vN; varying vec3 vV; varying vec3 vW; varying float vR; void main(){ vN = mat3(instanceMatrix) * normal; vR = length(position);
    vec4 w = instanceMatrix * vec4(position, 1.0); vW = w.xyz; vV = vec3(cameraPosition.x, cameraPosition.y * modelMatrix[1][1], cameraPosition.z) - vW;
    gl_Position = projectionMatrix * modelViewMatrix * w; }`,fragmentShader:`precision highp float; varying vec3 vN; varying vec3 vV; varying vec3 vW; varying float vR;
    ${_n}${Gi[i]}
    void main(){ vec3 N = normalize(vN), V = normalize(vV);
      float f = 0.2 + 0.8 * pow(1.0 - max(dot(N, V), 0.0), 3.0);
      vec3 c = env(reflect(-V, N), 0.12) * f * vec3(1.0, 0.97, 0.93) + 0.012 + bladeLight(vW, N) * 0.03;
      // The tips are hot, so a bomb shows up in front of anything dark.
      c += vec3(2.6, 1.25, 0.35) * smoothstep(0.215, 0.285, vR);
      gl_FragColor = vec4(c, 1.0);
      ${ce}
    }`}),Tm=new te,Xu=new ee,Am=new I,SM=new I(1,1,1),wM=new ee,EM=new I(.3,1,.1).normalize(),wc=class{constructor(t,e){this.size=1;let n=qu(2);this.sets={};let s=(a,o,l)=>{let c=new ln,h=new rs(o,c,zr);h.instanceMatrix.setUsage(tn);let u=new rs(o,c,zr);ri(u),u.instanceMatrix=h.instanceMatrix;for(let f of[h,u])f.frustumCulled=!1,f.count=0;t.add(h),e.add(u),this.sets[a]={mesh:h,twin:u,hand:l}};for(let[a,o]of Object.entries(n)){let l=new We(new Float32Array(zr),1).setUsage(tn);o.setAttribute("hand",l),s(a,o,l)}s("bomb",MM(),null);let r=new Pn;r.setAttribute("position",new Ut([-1,0,1,1,0,1,1,0,-1,-1,0,1,1,0,-1,-1,0,-1],3)),this.spot=new We(new Float32Array(zr*4),4).setUsage(tn),r.setAttribute("spot",this.spot),this.spots=new Lt(r,new kt({...gs,uniforms:{...de,power:{value:1}},vertexShader:`attribute vec4 spot; varying vec2 vU; varying float vH; varying float vK; void main(){ vU = position.xz; vH = spot.w; vK = 0.35 / (0.35 + spot.y * spot.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(spot.x + position.x * (0.55 + spot.y * 0.5), 0.006, spot.z + position.z * (0.55 + spot.y * 0.5), 1.0); }`,fragmentShader:`precision highp float; varying vec2 vU; varying float vH; varying float vK; uniform vec3 hands[2]; uniform float power;
        void main(){ float d = max(0.0, 1.0 - dot(vU, vU)); gl_FragColor = vec4((vH < 0.5 ? hands[0] : hands[1]) * d * d * d * vK * power, 1.0); ${ce} }`})),this.spots.frustumCulled=!1,this.spots.renderOrder=2,ri(this.spots),t.add(this.spots)}setLook(t){for(let[e,n]of Object.entries(this.sets))n.mesh.material.dispose(),n.twin.material.dispose(),n.mesh.material=e==="bomb"?bM(t):Em(t,e),n.twin.material=e==="bomb"?n.mesh.material:Em(t,e,!0);this.spots.material.uniforms.power.value=t==="hall"?.34:.5}update(t,e){let n=this.sets,s=0;for(let r in n)n[r].mesh.count=0;for(let r of t){let a=r.kind==="bomb"?n.bomb:r.kind==="link"?n.link:r.chain?n.head:r.dot?n.dot:n.arrow,{mesh:o,hand:l}=a;o.count>=zr||(Am.set(r.pos[0],r.pos[1],r.pos[2]),Xu.set(r.rot[0],r.rot[1],r.rot[2],r.rot[3]),r.kind==="bomb"?Xu.multiply(wM.setFromAxisAngle(EM,e*1.3+r.id)):r.kind!=="link"&&s<zr&&this.spot.setXYZW(s++,r.pos[0],r.pos[1],r.pos[2],r.c),Tm.compose(Am,Xu,SM.setScalar(this.size)),o.setMatrixAt(o.count,Tm),l&&(l.array[o.count]=r.c),o.count++)}for(let r in n){let{mesh:a,twin:o,hand:l}=n[r];o.count=a.count,a.visible=o.visible=a.count>0,a.count&&(Ya(a.instanceMatrix,a.count*16),l&&Ya(l,a.count))}this.spots.geometry.instanceCount=s,this.spots.visible=s>0,s&&Ya(this.spot,s*4)}clear(){for(let t in this.sets){let{mesh:e,twin:n}=this.sets[t];e.count=n.count=0,e.visible=n.visible=!1}this.spots.visible=!1}};function Ya(i,t,e=0){i.clearUpdateRanges(),i.addUpdateRange(e,t),i.needsUpdate=!0}var Rm=72e3,Zu=.5,Tc=1536,Hr=new ee,Ac=new I,TM=new ee,Pm={value:1},Cm=(i,t)=>new kt({defines:t?{PLAIN:1}:{},uniforms:{...Yu,scale:Pm},vertexShader:`
    uniform float time; uniform float scale;
    attribute vec4 info; attribute vec3 origin; attribute vec3 vel; attribute vec4 axis; attribute vec4 pose;
    varying vec3 vP; varying vec3 vN; varying vec3 vW; varying vec3 vE; varying vec3 vRx; varying vec3 vRy; varying vec4 vI; varying float vMirror;
    vec3 turn(vec3 v, vec3 k, float a) { float c = cos(a), s = sin(a); return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }
    vec3 rot(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
    void main() {
      float age = time - info.z;
      vI = vec4(info.xy, age, info.w); vP = position; vN = normal; vW = vec3(0.0); vE = vec3(0.0); vRx = vec3(1.0, 0.0, 0.0); vRy = vec3(0.0, 1.0, 0.0); vMirror = modelMatrix[1][1];
      if (age < 0.0 || age > ${Zu.toFixed(2)}) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      float a = axis.w * age;
      float size = scale * (1.0 - smoothstep(0.08, ${Zu.toFixed(2)}, age));
      vRx = turn(rot(pose, vRx), axis.xyz, a); vRy = turn(rot(pose, vRy), axis.xyz, a);
      mat3 R = mat3(vRx, vRy, cross(vRx, vRy));
      vec3 base = origin + vel * age + vec3(0.0, -7.0, 0.0) * age * age;
      vW = base + R * position * size;
      vE = (vec3(cameraPosition.x, cameraPosition.y * vMirror, cameraPosition.z) - base) * R / max(size, 0.05);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(vW, 1.0);
    }`,fragmentShader:`
    precision highp float;
    varying vec3 vP; varying vec3 vN; varying vec3 vW; varying vec4 vI; varying float vMirror;
    ${$u(i)}
    void main() {
      if (vW.y < 0.0) discard;
      vec3 col = vI.y < 0.5 ? hands[0] : hands[1];
      float cap = step(1.5, vI.x);
      vec3 c = surface(vP, normalize(vN), vW, col, vI.w, cap);
      if (cap > 0.5) {
        // The cut face: you look into the block through it. The blade left fine marks and a hot rim.
        float marks = texture2D(noise, vec2(vP.x + vP.z, vP.y - vP.z * 0.7) * vec2(0.8, 3.0)).b;
        float heat = exp(-vI.z * 10.0);
        c = c * (0.75 + 0.5 * marks) + col * 0.22 * marks * marks + (col * 1.1 + 0.45) * heat * (0.25 + marks * 0.9);
        vec3 h = half3[int(vI.w + 0.5)];
        vec3 e = h - abs(vP - vec3(0.0, vI.w > 1.5 && vI.w < 2.5 ? 0.0658 : 0.0, 0.0));
        float rim = min(min(e.x, e.y), e.z);
        c += (col * 2.0 + 0.4) * smoothstep(0.012, 0.0, rim);
      }
      if (vMirror < 0.0) c *= exp(-vW.y * 0.55);
      gl_FragColor = vec4(c, 1.0);
      ${ce}
    }`}),Rc=class{constructor(t,e){this.size=Pm,this.shapes={};for(let[r,a]of Object.entries(qu(1)))this.shapes[r]={pos:a.attributes.position.array,nor:a.attributes.normal.array,kind:Ec[r]};let n=new se,s=(r,a)=>{let o=new Ge(new Float32Array(Rm*a),a).setUsage(tn);return n.setAttribute(r,o),o};this.a={position:s("position",3),normal:s("normal",3),info:s("info",4),origin:s("origin",3),vel:s("vel",3),axis:s("axis",4),pose:s("pose",4)},this.a.info.array.fill(-100),this.head=0,this.born=-9,this.mesh=new Lt(n,new ln),this.twin=new Lt(n,this.mesh.material),this.mesh.frustumCulled=this.twin.frustumCulled=!1,t.add(this.mesh),e.add(ri(this.twin)),this.makeSparks(t)}setLook(t){this.mesh.material.dispose(),this.twin.material.dispose(),this.mat=this.mesh.material=Cm(t),this.twin.material=Cm(t,!0)}makeSparks(t){let e=new Pn;e.setAttribute("position",new Ut([0,-1,0,1,-1,0,1,1,0,0,-1,0,1,1,0,0,1,0],3));let n=(r,a)=>{let o=new We(new Float32Array(Tc*a),a).setUsage(tn);return e.setAttribute(r,o),o};this.s={from:n("from",4),dir:n("dir",4)};for(let r=0;r<Tc;r++)this.s.from.array[r*4+3]=-100;e.instanceCount=Tc,this.sparkHead=0,this.sparkMat=new kt({transparent:!0,depthWrite:!1,blending:Us,uniforms:{...de},vertexShader:`
        uniform float time; attribute vec4 from; attribute vec4 dir; varying float vK; varying float vHand; varying float vX;
        void main() {
          float age = time - from.w; float life = 0.16 + 0.22 * fract(from.x * 91.7 + dir.y * 37.3);
          vK = age / life; vHand = dir.w; vX = position.x;
          if (age < 0.0 || age > life) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
          float drag = (1.0 - exp(-age * 7.0)) / 7.0;
          float drag2 = (1.0 - exp(-max(0.0, age - 0.022) * 7.0)) / 7.0;
          vec3 g = vec3(0.0, -2.5, 0.0);
          vec4 a = modelViewMatrix * vec4(from.xyz + dir.xyz * drag2 + g * age * age, 1.0);
          vec4 b = modelViewMatrix * vec4(from.xyz + dir.xyz * drag + g * age * age, 1.0);
          vec2 d = b.xy - a.xy; float m = length(d); vec2 side = m > 0.0001 ? vec2(-d.y, d.x) / m : vec2(0.0, 1.0);
          vec4 p = mix(a, b, position.x);
          p.xy += side * position.y * 0.003 * (1.0 - vK * 0.6);
          gl_Position = projectionMatrix * p;
        }`,fragmentShader:`
        precision highp float; uniform vec3 hands[2]; varying float vK; varying float vHand; varying float vX;
        void main() {
          vec3 c = vHand < 0.5 ? hands[0] : vHand < 1.5 ? hands[1] : vec3(1.0, 0.5, 0.12);
          gl_FragColor = vec4(mix(c * 2.0 + 0.9, c * 2.2, clamp(vK * 2.4, 0.0, 1.0)) * (1.0 - vK) * (0.1 + 0.9 * vX), 1.0);
          ${ce}
        }`});let s=new Lt(e,this.sparkMat);s.frustumCulled=!1,t.add(s)}split(t,e,n,s,r){let a=this.shapes[t];this.born=s,Hr.set(e.rot[0],e.rot[1],e.rot[2],e.rot[3]),Ac.set(n.nx,n.ny,n.nz).applyQuaternion(TM.copy(Hr).invert());let o=-n.side;o=Math.max(-.2,Math.min(.2,o));let l=Math.hypot(n.dx,n.dy,n.dz)||1,c=Math.min(3.2,.9+n.speed*.07);for(let u of[1,-1]){let f=this.head,d=this.clip(a,Ac.x*u,Ac.y*u,Ac.z*u,o*u,n.hand,s);if(!d)continue;let g=n.dx/l*c+n.nx*u*3,y=n.dy/l*c+n.ny*u*2.6+.6,p=n.dz/l*c*.5+n.nz*u*2.6-.6,m=4+Math.min(5,n.speed*.25);this.fill(f,d,e.pos,[g,y,p],[n.dx/l*u,n.dy/l*u,n.dz/l*u,-m])}let h=e.kind==="link"?4:8+Math.min(16,Math.round(n.speed));this.sparks(e.pos,[n.dx/l,n.dy/l,n.dz/l],[n.nx,n.ny,n.nz],h,n.speed,n.hand,s)}fill(t,e,n,s,r){let{origin:a,vel:o,axis:l,pose:c}=this.a;for(let h=t;h<t+e;h++)a.array.set(n,h*3),o.array.set(s,h*3),l.array.set(r,h*4),c.array[h*4]=Hr.x,c.array[h*4+1]=Hr.y,c.array[h*4+2]=Hr.z,c.array[h*4+3]=Hr.w;for(let h in this.a){let u=this.a[h];u.addUpdateRange(t*u.itemSize,e*u.itemSize),u.needsUpdate=!0}}clip(t,e,n,s,r,a,o){let{pos:l,nor:c,kind:h}=t,u=l.length/3*4+12;this.head+u>Rm&&(this.head=0);let f=this.head,d=f,g=this.a.position.array,y=this.a.normal.array,p=this.a.info.array,m=[],_=(C,A,P,N,D,U,B)=>{g[d*3]=C,g[d*3+1]=A,g[d*3+2]=P,y[d*3]=N,y[d*3+1]=D,y[d*3+2]=U,p[d*4]=B,p[d*4+1]=a,p[d*4+2]=o,p[d*4+3]=h,d++},x=[],M=[],T=[],b=[],v=[],S=[];for(let C=0;C<l.length;C+=9){x.length=M.length=T.length=b.length=v.length=S.length=0;for(let A=0;A<3;A++){let P=C+A*3,N=C+(A+1)%3*3,D=e*l[P]+n*l[P+1]+s*l[P+2]-r,U=e*l[N]+n*l[N+1]+s*l[N+2]-r;if(D>=0&&(x.push(l[P]),M.push(l[P+1]),T.push(l[P+2]),b.push(c[P]),v.push(c[P+1]),S.push(c[P+2])),D>=0!=U>=0){let B=D/(D-U),z=l[P]+(l[N]-l[P])*B,k=l[P+1]+(l[N+1]-l[P+1])*B,J=l[P+2]+(l[N+2]-l[P+2])*B;x.push(z),M.push(k),T.push(J),b.push(c[P]+(c[N]-c[P])*B),v.push(c[P+1]+(c[N+1]-c[P+1])*B),S.push(c[P+2]+(c[N+2]-c[P+2])*B),m.push([z,k,J])}}for(let A=1;A+1<x.length;A++)for(let P of[0,A,A+1])_(x[P],M[P],T[P],b[P],v[P],S[P],0)}if(m.length>2){let C=0,A=0,P=0;for(let z of m)C+=z[0],A+=z[1],P+=z[2];C/=m.length,A/=m.length,P/=m.length;let N=Math.abs(e)<.8?[0,-s,n]:[s,0,-e],D=Math.hypot(...N);N[0]/=D,N[1]/=D,N[2]/=D;let U=[n*N[2]-s*N[1],s*N[0]-e*N[2],e*N[1]-n*N[0]];for(let z of m){let k=z[0]-C,J=z[1]-A,W=z[2]-P;z[3]=Math.atan2(k*U[0]+J*U[1]+W*U[2],k*N[0]+J*N[1]+W*N[2])}m.sort((z,k)=>k[3]-z[3]);let B=m[m.length-1];for(let z of m)if(!(Math.abs(z[3]-B[3])<1e-4)){if(d+3>f+u)break;_(C,A,P,-e,-n,-s,2),_(B[0],B[1],B[2],-e,-n,-s,2),_(z[0],z[1],z[2],-e,-n,-s,2),B=z}}return this.head=d,d-f}sparks(t,e,n,s,r,a,o){let{from:l,dir:c}=this.s;this.sparkHead+s>Tc&&(this.sparkHead=0);let h=this.sparkHead,u=Math.min(9,2.5+r*.35);for(let f=0;f<s;f++){let d=(h+f)*4,g=Math.random()-.5;l.array[d]=t[0]+e[0]*g*.42,l.array[d+1]=t[1]+e[1]*g*.42,l.array[d+2]=t[2]+e[2]*g*.42+.2,l.array[d+3]=o;let y=u*(.35+Math.random()*.9),p=(Math.random()-.5)*u*.45;c.array[d]=e[0]*y+n[0]*p+(Math.random()-.5)*1.6,c.array[d+1]=e[1]*y+n[1]*p+(Math.random()-.5)*1.6,c.array[d+2]=e[2]*y+n[2]*p+Math.random()*1.8,c.array[d+3]=a}this.sparkHead+=s;for(let f of[l,c])f.addUpdateRange(h*4,s*4),f.needsUpdate=!0}burst(t,e){for(let n=0;n<6;n++){let s=n/6*Math.PI*2;this.sparks(t,[Math.cos(s),Math.sin(s),.2],[-Math.sin(s),Math.cos(s),0],10,12,2,e)}}frame(t){this.mesh.visible=this.twin.visible=t-this.born<Zu+.1&&t>=this.born}clear(){for(let t=2;t<this.a.info.array.length;t+=4)this.a.info.array[t]=-100;this.a.info.clearUpdateRanges(),this.a.info.needsUpdate=!0}};var Wi=40,Ic=3,Mn=4,Im=.13,Ju=Wi*Ic,Lm=new I,Ku=new I,Cc=new te,ju=new I,Dm=new I,Pc=new I,Qu=class{constructor(t,e){this.h=new Float32Array(Wi*3),this.t=new Float32Array(Wi*3),this.time=new Float32Array(Wi),this.n=0;let n=new se;this.pos=new Ge(new Float32Array(Ju*(Mn+1)*3),3).setUsage(tn),this.uv=new Ge(new Float32Array(Ju*(Mn+1)*2),2).setUsage(tn),n.setAttribute("position",this.pos),n.setAttribute("uv",this.uv);let s=[];for(let r=0;r+1<Ju;r++)for(let a=0;a<Mn;a++){let o=r*(Mn+1)+a;s.push(o,o+1,o+Mn+1,o+1,o+Mn+2,o+Mn+1)}n.setIndex(s),this.mesh=new Lt(n,new kt({side:Se,...gs,uniforms:{col:{value:e}},vertexShader:"varying vec2 vU; varying float vD; void main(){ vU = uv; vec4 e = modelViewMatrix * vec4(position, 1.0); vD = length(e.xyz); gl_Position = projectionMatrix * e; }",fragmentShader:`
        precision highp float; uniform vec3 col; varying vec2 vU; varying float vD;
        void main() {
          float k = 1.0 - vU.x;
          // Strongest where the blade is fastest, gone before it reaches the hand.
          float body = smoothstep(0.35, 1.0, vU.y);
          float lip = smoothstep(0.84, 0.99, vU.y);
          vec3 c = col * (k * k * body * body * 0.22 + k * k * lip * 0.75) + vec3(1.0) * k * k * k * k * lip * 0.15;
          // Close to the eye it would only be a sheet of colour in the way.
          c *= 0.25 + 0.75 * smoothstep(0.5, 1.3, vD);
          gl_FragColor = vec4(c, 1.0);
          ${ce}
        }`})),this.mesh.frustumCulled=!1,t.add(this.mesh)}push(t,e){let{h:n,t:s}=this;n.copyWithin(3,0,(Wi-1)*3),s.copyWithin(3,0,(Wi-1)*3),this.time.copyWithin(1,0,Wi-1);for(let r=0;r<3;r++)n[r]=e[r],s[r]=e[r+3];this.time[0]=t,this.n=Math.min(Wi,this.n+1),this.build(t)}build(t){let e=0;for(;e<this.n&&t-this.time[e]<=Im;)e++;e<this.n&&e<Wi&&e++;let n=this.pos.array,s=this.uv.array,r=Math.max(0,(e-1)*Ic+1),a=(l,c,h)=>l[Math.min(e-1,Math.max(0,c))*3+h];for(let l=0;l<r;l++){let c=Math.floor(l/Ic),h=l/Ic-c,u=this.time[c],f=this.time[Math.min(e-1,c+1)],d=Math.min(1,(t-(u+(f-u)*h))/Im);for(let g=0;g<=Mn;g++){let y=.12+.88*g/Mn,p=(l*(Mn+1)+g)*3;for(let m=0;m<3;m++){let _=Nm(a(this.h,c-1,m),a(this.h,c,m),a(this.h,c+1,m),a(this.h,c+2,m),h),x=Nm(a(this.t,c-1,m),a(this.t,c,m),a(this.t,c+1,m),a(this.t,c+2,m),h);n[p+m]=_+(x-_)*y}s[(l*(Mn+1)+g)*2]=d,s[(l*(Mn+1)+g)*2+1]=y}}let o=Math.max(0,r-1)*Mn*6;this.mesh.geometry.setDrawRange(0,o),this.mesh.visible=o>0,o&&(this.pos.clearUpdateRanges(),this.pos.addUpdateRange(0,r*(Mn+1)*3),this.pos.needsUpdate=!0,this.uv.clearUpdateRanges(),this.uv.addUpdateRange(0,r*(Mn+1)*2),this.uv.needsUpdate=!0)}clear(){this.n=0,this.mesh.visible=!1}};function Nm(i,t,e,n,s){return t+.5*s*(e-i+s*(2*i-5*t+4*e-n+s*(3*(t-e)+n-i)))}var AM={hall:[[-.028,.0095,0],[-.026,.0165,0],[-.012,.0185,0],[-.004,.0185,0],[-.003,.0145,0],[.004,.0145,0],[.005,.0172,2],[.011,.0172,2],[.012,.0145,0],[.018,.0145,0],[.02,.0158,1],[.118,.0148,1],[.12,.0165,0],[.128,.0178,0],[.142,.0178,0],[.148,.015,0],[.15,0,0]],shore:[[-.022,.0088,2],[-.02,.012,2],[-.016,.0135,0],[0,.0168,0],[.02,.0172,1],[.075,.0152,1],[.13,.0172,1],[.134,.0174,0],[.152,.0168,0],[.162,.011,0],[.164,0,0]]};function RM(i){let e=[],n=[],s=[];for(let a=0;a+1<i.length;a++){let[o,l,c]=i[a],[h,u,f]=i[a+1],d=Math.hypot(h-o,u-l)||1,g=(h-o)/d,y=-(u-l)/d;for(let p=0;p<24;p++){let m=[];for(let[_,x,M]of[[p,o,l],[p+1,o,l],[p+1,h,u],[p,h,u]]){let T=_/24*Math.PI*2;m.push([[Math.cos(T)*M,Math.sin(T)*M,x],[Math.cos(T)*g,Math.sin(T)*g,y]])}for(let _ of[0,1,2,0,2,3])e.push(...m[_][0]),n.push(...m[_][1]),s.push(c===f?c:Math.min(c,f))}}let r=new se;return r.setAttribute("position",new Ut(e,3)),r.setAttribute("normal",new Ut(n,3)),r.setAttribute("mat",new Ut(s,1)),r}function CM(i,t){let e=new Ue;e.add(new Lt(RM(AM[t]),new kt({side:Se,uniforms:{...de,col:{value:i}},vertexShader:"attribute float mat; varying vec3 vN; varying vec3 vP; varying vec3 vV; varying float vM; void main(){ vP = position; vM = mat; vec4 w = modelMatrix * vec4(position, 1.0); vV = cameraPosition - w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
      precision highp float; varying vec3 vN; varying vec3 vP; varying vec3 vV; varying float vM; uniform vec3 col;
      ${_n}${Gi[t]}
      void main() {
        vec3 N = normalize(vN), V = normalize(vV);
        float f = pow(1.0 - max(dot(N, V), 0.0), 5.0);
        vec3 c;
        float around = atan(vP.y, vP.x) / 6.2831853;
        if (vM < 0.5) c = env(reflect(-V, N), 0.06) * mix(${t==="hall"?"vec3(0.62, 0.61, 0.6)":"vec3(0.78, 0.62, 0.4)"}, vec3(1.0), f) + 0.01;
        else if (vM < 1.5) {
          ${t==="hall"?`
          // Rubber with a diamond pattern
          vec2 q = vec2(around * 16.0 + vP.z * 105.0, around * 16.0 - vP.z * 105.0);
          vec2 e = abs(fract(q) - 0.5);
          float cut = smoothstep(0.36, 0.46, max(e.x, e.y));
          c = vec3(0.018) * (0.6 + 0.4 * N.y) * (1.0 - 0.7 * cut) + env(reflect(-V, N), 0.5) * (0.035 + f * 0.3) * (1.0 - cut);`:`
          // Cord wound around the handle
          float s = vP.z * 150.0 + around;
          float r = abs(fract(s) - 0.5) * 2.0;
          c = vec3(0.34, 0.31, 0.27) * (0.22 + 0.5 * max(dot(N, normalize(vec3(-0.3, 0.8, 0.5))), 0.0)) * (1.0 - 0.75 * r * r) + env(reflect(-V, N), 0.6) * 0.02;`}
        } else c = col * 2.0;
        // Its own blade lights the end of the handle
        c += col * 0.35 * smoothstep(0.03, -0.028, vP.z) * step(vM, 0.5);
        gl_FragColor = vec4(c, 1.0);
        ${ce}
      }`})));let n=new Ue;e.add(n);let s=new Ui(.0075,.0088,.97,14,1,!0);s.rotateX(-Math.PI/2),s.translate(0,0,-.505);let r=new Ns(.0075,14,6,0,Math.PI*2,0,Math.PI/2);r.rotateX(-Math.PI/2),r.translate(0,0,-.99);let a=new kt({uniforms:{col:{value:i}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 e = modelViewMatrix * vec4(position, 1.0); vV = -e.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * e; }",fragmentShader:`precision highp float; uniform vec3 col; varying vec3 vN; varying vec3 vV;
      void main(){ float k = max(dot(normalize(vN), normalize(vV)), 0.0); gl_FragColor = vec4(mix(col * 2.6, vec3(4.2) + col, smoothstep(0.35, 0.85, k)), 1.0); ${ce} }`});n.add(new Lt(s,a),new Lt(r,a));let o=new Lt(new ze(2,1),new kt({...gs,side:Se,uniforms:{col:{value:i}},vertexShader:`
      varying vec2 vU;
      void main() {
        vec4 a = modelViewMatrix * vec4(0.0, 0.0, 0.04, 1.0);
        vec4 b = modelViewMatrix * vec4(0.0, 0.0, -1.06, 1.0);
        vec3 side = normalize(cross(b.xyz - a.xyz, (a.xyz + b.xyz) * 0.5));
        vU = vec2(position.x, position.y + 0.5);
        gl_Position = projectionMatrix * vec4(mix(a.xyz, b.xyz, vU.y) + side * position.x * 0.05, 1.0);
      }`,fragmentShader:`
      precision highp float; uniform vec3 col; varying vec2 vU;
      void main() {
        // distance to the blade in units of the quad's half width
        float y = max(max(0.06 - vU.y, vU.y - 0.94), 0.0) * 21.0;
        float d = min(length(vec2(vU.x, y)), 1.0);
        float k = 0.02 / (0.02 + d * d) - 0.0196;
        gl_FragColor = vec4(col * k * 0.6, 1.0);
        ${ce}
      }`}));return o.renderOrder=7,n.add(o),e.userData.blade=n,e.traverse(l=>{l.frustumCulled=!1}),e}var Lc=class{constructor(t){this.scene=t,this.models=[],this.ribbons=Ye.map(e=>new Qu(t,e)),this.rays=Ye.map(()=>{let e=new se().setAttribute("position",new Ut([0,0,-.06,0,0,-1],3)),n=new Sr(e,new as({color:"#8d8f94"}));return n.visible=!1,n.frustumCulled=!1,n.matrixAutoUpdate=!1,t.add(n),n}),this.dot=new Lt(new xa(.009,20),new ln({color:"#ffffff",depthTest:!1})),this.dot.renderOrder=20,this.dot.visible=!1,t.add(this.dot)}setLook(t){for(let e of this.models)this.scene.remove(e),e.traverse(n=>{n.geometry?.dispose(),n.material?.dispose()});this.models=Ye.map(e=>{let n=CM(e,t);return n.matrixAutoUpdate=!1,n.visible=!1,this.scene.add(n),n})}pose(t,e,n,s,r){let a=this.models[t];a.visible=!0,Pc.set(e[0]-e[3],e[1]-e[4],e[2]-e[5]).normalize(),ju.copy(n).cross(Pc).normalize(),Dm.copy(Pc).cross(ju),Cc.makeBasis(ju,Dm,Pc).setPosition(e[0],e[1],e[2]),a.matrix.copy(Cc),a.matrixWorldNeedsUpdate=!0,de.blade.value[t*2].set(e[0],e[1],e[2]),de.blade.value[t*2+1].set(e[3],e[4],e[5]),de.bladeOn.value.setComponent(t,1),r?this.ribbons[t].push(s,e):this.ribbons[t].clear()}hide(t){this.models[t]&&(this.models[t].visible=!1),de.bladeOn.value.setComponent(t,0),this.ribbons[t].clear()}ray(t,e,n,s,r=0){let a=this.rays[t];a.visible=s>r,a.visible&&(Lm.copy(e).addScaledVector(n,s),Cc.lookAt(e,Lm,Ku.set(0,1,0)).setPosition(Ku.copy(e).addScaledVector(n,r)).scale(Ku.set(1,1,s-r)),a.matrix.copy(Cc),a.matrixWorldNeedsUpdate=!0)}noRays(){this.rays.forEach(t=>{t.visible=!1}),this.dot.visible=!1}};var Xs={back:0,over:1,leftNear:2,leftFar:3,rightNear:4,rightFar:5,lane:6,work:7},fn=1024,Dc=3,Vr=()=>(Dc=Dc*16807%2147483647,Dc/2147483647),Xi=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Za=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Fm=i=>Math.hypot(...i),Ja=i=>{let t=Fm(i)||1;return i.map(e=>e/t)};function Um(){Dc=3;let i=[],t=(d,g,y,p,m={})=>{let _=Ja(Za(Xi(d[1],d[0]),Xi(d[3],d[0])));Fm(Xi(d[1],d[0]))<1e-6&&(_=Ja(Za(Xi(d[2],d[1]),Xi(d[3],d[1])))),_[0]*g[0]+_[1]*g[1]+_[2]*g[2]<0&&(d=[d[0],d[3],d[2],d[1]],_=_.map(x=>-x)),i.push({p:d,n:_,kind:y,density:p,group:-1,...m})},e=[[[0,3,7,4],"x0"],[[1,5,6,2],"x1"],[[0,1,2,3],"z0"],[[4,7,6,5],"z1"],[[3,2,6,7],"y1"],[[0,4,5,1],"y0"]],n=(d,g,y,p,m,_,{top:x=[0,0,0,0],low:M=[0,0],yaw:T=0,skip:b="",d:v=7,kind:S=0}={})=>{let C=[[d,y+M[0],m],[g,y+M[1],m],[g+x[1],p,m+x[2]],[d-x[0],p,m+x[2]],[d,y+M[0],_],[g,y+M[1],_],[g+x[1],p,_-x[3]],[d-x[0],p,_-x[3]]],A=(d+g)/2,P=(m+_)/2,N=T*Math.PI/180;for(let B of C){let z=B[0]-A,k=B[2]-P;B[0]=A+z*Math.cos(N)+k*Math.sin(N),B[2]=P-z*Math.sin(N)+k*Math.cos(N)}let D=C.reduce((B,z)=>B.map((k,J)=>k+z[J]/8),[0,0,0]),U=Vr();for(let[B,z]of e){if(b.includes(z))continue;let k=B.map(W=>C[W]),J=k.reduce((W,Q)=>W.map((pt,_t)=>pt+Q[_t]/4),[0,0,0]);t(k,Xi(J,D),S,v,{id:U})}},s=(d,g,y,p,m,_={})=>{let x=Ja(Xi(g,d)),M=Ja(Za(x,Math.abs(x[1])>.9?[0,0,1]:[0,1,0])),T=Za(M,x),b=(S,C,A)=>S.map((P,N)=>P+M[N]*C*y*.5+T[N]*A*p*.5),v=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let S=0;S<4;S++){let[C,A]=[v[S],v[(S+1)%4]],P=M.map((N,D)=>N*(C[0]+A[0])+T[D]*(C[1]+A[1]));t([b(d,...C),b(d,...A),b(g,...A),b(g,...C)],P,m,_.d||6,_)}for(let[S,C]of[[d,-1],[g,1]])t(v.map(A=>b(S,...A)),x.map(A=>A*C),m,6,_)};n(-14,-8.2,0,9,10,-8,{top:[0,.7,0,0],skip:"x0 y0 z0 y1"}),n(7.4,14,0,9,10,-4.8,{top:[.4,0,0,.5],skip:"x1 y0 z0 y1"}),n(-22,-13.2,0,14.5,-8,-25,{skip:"x0 y0 z0 z1 y1"}),n(-14,14,8.4,9.4,10,-6.4,{low:[0,.5],skip:"x0 x1 y1 z0"}),n(-22,30,14,15,-6.4,-26,{skip:"x0 x1 y1 z0 z1",d:4}),n(-14,14,0,9,11,10,{skip:"x0 x1 y0 y1 z0",d:4}),n(-13.2,-7.3,0,1.55,-10.4,-24.6,{skip:"x0 y0 z1"}),n(-13.2,-10,1.55,3.4,-15.2,-24.6,{skip:"x0 y0 z1"}),n(-9.7,-8.1,1.55,2.65,-17,-20.4,{yaw:7,skip:"y0"}),n(-9.4,-5.1,0,14.5,-25.4,-30,{top:[1.6,1.5,.5,0],skip:"y0 y1"}),n(-16,13,7.4,14.5,-26,-29.6,{low:[-.5,1.4],skip:"y1"}),n(-22,-9.4,0,14.5,-25,-30,{skip:"x0 y0 y1 z1"}),n(10.2,30,5.4,14.5,-4.8,-24,{low:[0,-.8],skip:"x1 y1 z1"}),n(5.7,9.6,0,14.5,-11.6,-15.6,{top:[1.1,1.4,.7,.4],yaw:5,skip:"y0 y1"}),n(26,30,0,6,-4.8,-24,{skip:"x1 y0 y1 z0 z1",d:4}),n(14,30,0,9,-3.8,-4.8,{skip:"x0 x1 y0 y1 z0",d:4}),n(8.4,30,0,14.5,-24,-34,{top:[.6,0,0,0],skip:"x1 y0 y1"}),n(12.4,15.6,0,1.3,-17.6,-20,{yaw:-11,skip:"y0"});let r=-61;n(-22,-14.6,0,18,-30,r,{skip:"x0 y0 y1 z0 z1",d:4}),n(10.4,22,0,18,-34,r,{skip:"x1 y0 y1 z0 z1",d:4}),n(-22,22,0,18,r,r-1,{skip:"x0 x1 y0 y1 z1",d:4}),n(-14.6,-6.2,0,2.3,-38,r,{skip:"x0 y0 z1",d:4}),n(-14.6,-9.4,2.3,4.9,-44,r,{skip:"x0 y0 z1",d:4}),n(-14.6,-11.4,4.9,8.2,-50,r,{skip:"x0 y0 z1",d:4}),n(4.4,10.4,0,1.7,-46,r,{skip:"x1 y0 z1",d:4}),n(6.6,10.4,1.7,4.4,-52,r,{skip:"x1 y0 z1",d:4}),n(-22,.5,17,18,-29.6,r,{skip:"x0 y1 z0 z1",d:3}),n(7.6,22,17,18,-29.6,r,{skip:"x1 y1 z0 z1",d:3}),n(.5,7.6,17,24,-29.6,-46.5,{skip:"x0 x1 y1 z0",d:3}),n(.5,7.6,17,24,-56.5,r,{skip:"x0 x1 y1 z1",d:3}),n(-.5,.5,18,24,-46.5,-56.5,{skip:"x0 y1 y0 z0 z1",d:3}),n(7.6,8.6,18,24,-46.5,-56.5,{skip:"x1 y1 y0 z0 z1",d:3}),n(-4.75,-2.5,.06,2.62,-7.35,-7.62,{yaw:13,d:14}),n(-4.4,-4.15,0,.06,-7.2,-7.8,{yaw:13,kind:2,skip:"y0"}),n(-3.1,-2.85,0,.06,-7.2,-7.8,{yaw:13,kind:2,skip:"y0"}),n(2.55,4.35,0,2.1,-6.7,-7.5,{yaw:-10,d:14,skip:"y0"}),n(4.4,6.3,0,1.2,-1.6,-4.3,{yaw:5,d:12,skip:"y0"}),n(4.7,5.9,1.2,1.95,-2,-3.7,{yaw:-8,d:12,skip:"y0"}),n(-5.9,-3.9,0,.17,-1.1,-4,{yaw:-4,d:12,skip:"y0"}),n(-5.8,-3.85,.19,.36,-1.2,-4.05,{yaw:-1,d:12}),n(-5.95,-4,.38,.55,-1.05,-3.9,{yaw:-7,d:12});let a=[-7,0,-5.4],o=[-7.75,4.4,-5.7];for(let d of[-.21,.21])s([a[0],a[1],a[2]+d],[o[0],o[1],o[2]+d],.035,.07,3);for(let d=1;d<14;d++){let g=d/14.4,y=a.map((p,m)=>p+(o[m]-p)*g);s([y[0],y[1],y[2]-.2],[y[0],y[1],y[2]+.2],.03,.03,3,{d:4})}for(let d of[-1,1])s([d*1.24,.045,.9],[d*1.24,.045,-30],.045,.07,3,{d:8}),s([d*1.24,.045,-30],[d*1.24,.045,-60],.045,.07,3,{d:3});for(let d=.4;d>-44;d-=.86+Vr()*.12){let g=1.5+Vr()*.16,y=(Vr()-.5)*.12;n(y-g,y+g,-.02,.014,d+.085,d-.085,{yaw:(Vr()-.5)*2.4,kind:2,skip:"y0",d:d>-20?8:4})}let l=[-22,-6.5,6.5,30],c=[11,3,-14,-32,-61];for(let d=0;d<3;d++)for(let g=0;g<4;g++)t([[l[d],0,c[g]],[l[d+1],0,c[g]],[l[d+1],0,c[g+1]],[l[d],0,c[g+1]]],[0,1,0],1,d===1&&g===1?12:d===1&&g===2?8:4,{id:.5});let h=[],u=(d,g,y,p=1,m=.07)=>{h.push({g:Xs[d],a:g,b:y,w:m}),s(g,y,m,m,4,{group:Xs[d],power:p,d:0})};u("leftNear",[-8,.9,-1.2],[-7.62,6.6,-4.4]),u("leftNear",[-7.75,1.6,-12.2],[-9.5,7.6,-14.4]),u("leftNear",[-13,8.3,-11],[-13,5.6,-20],1),u("leftFar",[-8.3,.5,-25.1],[-6.3,6.9,-25.1],1.1),u("leftFar",[-9,5,-45],[-13,10.4,-49],2),u("leftFar",[-14.4,3.2,-36],[-14.4,11.5,-33],2),u("rightNear",[7.28,6.6,.6],[7.25,3.1,-4]),u("rightNear",[5.62,.05,-10.9],[6.35,5.6,-11.35],1.2),u("rightFar",[12,0,-10.5],[12.5,5.2,-11.6],1.3),u("rightFar",[17,.1,-21.5],[21.5,3.8,-22.6],1.6),u("rightFar",[10.2,4.6,-48],[10.2,12,-44],2),u("over",[-5.6,10.6,-10.2],[-1.7,9.6,-12.4],1),u("over",[1.2,11.6,-17.2],[4.9,12.2,-15.2],1),u("over",[-3.4,9.9,-21.8],[.2,11.1,-21],1),u("lane",[-1.78,.05,-2.6],[-1.66,.05,-6],.55,.05),u("lane",[1.72,.05,-9.6],[1.92,.05,-14.4],.7,.05),u("lane",[-1.7,.05,-19],[-1.95,.05,-25],.9,.05),t([[1,23.6,-47],[7.2,23.6,-47],[7.2,23.6,-56],[1,23.6,-56]],[0,-1,0],4,0,{group:Xs.back,power:1.5,hidden:!0});for(let d of[[-6.6,3,2],[6.4,2.75,-3.1],[15.5,4.6,-15]]){t([[d[0]-.07,d[1],d[2]-.07],[d[0]+.07,d[1],d[2]-.07],[d[0]+.07,d[1],d[2]+.07],[d[0]-.07,d[1],d[2]+.07]],[0,-1,0],4,0,{group:Xs.work,power:26});for(let[g,y]of[[1,0],[-1,0],[0,1],[0,-1]]){let p=[d[0]+g*.07,d[1]+.07,d[2]+y*.07];t([[p[0]-y*.07,p[1]-.07,p[2]-g*.07],[p[0]+y*.07,p[1]-.07,p[2]+g*.07],[p[0]+y*.07,p[1]+.07,p[2]+g*.07],[p[0]-y*.07,p[1]+.07,p[2]-g*.07]],[g,0,y],4,0,{group:Xs.work,power:26})}}let f=(d,g)=>s(d,g,.012,.012,3,{d:1,thin:!0});for(let[d,g]of[[[-5.1,10.5,-10.5],14],[[-2.2,9.75,-12.1],14],[[1.7,11.7,-16.9],14],[[4.4,12.1,-15.5],14],[[-2.9,10.1,-21.7],14],[[-.3,10.95,-21.1],14],[[-6.6,3.14,2],8.45],[[6.4,2.89,-3.1],8.8],[[15.5,4.74,-15],5.2]])f(d,[d[0]+(Vr()-.5)*.2,g,d[2]]);return PM(i),{quads:i,lamps:h}}function PM(i){let e=[];for(let a of i){let o=Ja(Xi(a.p[1],a.p[0])),l=Za(a.n,o),c=a.p.map(f=>{let d=Xi(f,a.p[0]);return[d[0]*o[0]+d[1]*o[1]+d[2]*o[2],d[0]*l[0]+d[1]*l[1]+d[2]*l[2]]}),h=Math.min(...c.map(f=>f[0])),u=Math.min(...c.map(f=>f[1]));if(a.local=c.map(([f,d])=>[f-h,d-u]),a.size=[Math.max(...a.local.map(f=>f[0])),Math.max(...a.local.map(f=>f[1]))],a.origin=a.p[0].map((f,d)=>f+o[d]*h+l[d]*u),a.e=o,a.f=l,a.kind===4){a.rect=[0,0,0,0];continue}a.tex=a.size.map(f=>Math.max(2,Math.ceil(f*a.density*1.3)+1)),e.push(a)}e.sort((a,o)=>o.tex[1]-a.tex[1]||o.tex[0]-a.tex[0]);let n=0,s=0,r=0;for(let a of e){let[o,l]=a.tex;n+o+2>fn&&(n=0,s+=r,r=0),a.rect=[n+1,s+1,o,l],n+=o+2,r=Math.max(r,l+2)}i.height=s+r;for(let a of e)a.uv=a.local.map(([o,l])=>[(a.rect[0]+.5+o/(a.size[0]||1)*(a.rect[2]-1))/fn,(a.rect[1]+.5+l/(a.size[1]||1)*(a.rect[3]-1))/fn])}var Ei=[26,7,13,12,13,13,6,2.2],IM=`
  precision highp float; varying vec2 vU;
  uniform sampler2D lightA; uniform sampler2D lightB; uniform vec3 lamp[8];
  void main() {
    vec4 a = texture2D(lightA, vU), b = texture2D(lightB, vU);
    a *= a; b *= b;
    vec3 l = lamp[0] * a.r + lamp[1] * a.g + lamp[2] * a.b + lamp[3] * a.a + lamp[4] * b.r + lamp[5] * b.g + lamp[6] * b.b + lamp[7] * b.a;
    // Corners the light hardly reaches go properly dark.
    float m = max(l.r, max(l.g, l.b));
    gl_FragColor = vec4(sqrt(l * (m / (m + 0.16)) * 1.1), 1.0);
  }`,Om=`
  uniform sampler2D lit; uniform vec3 lamp[8];
  vec3 baked(vec2 uv) { vec3 l = texture2D(lit, uv).rgb; return l * l; }
  vec3 air(vec3 c, float dist) {
    vec3 dust = vec3(0.002, 0.0022, 0.0026) + lamp[0] * 0.007 + (lamp[3] + lamp[5]) * 0.0022;
    return mix(c, dust, 1.0 - exp(-dist * 0.013));
  }
`;async function LM(){let i=async(o,l)=>{let c=await(await fetch(`quarry/${o}`)).blob();return createImageBitmap(c,{colorSpaceConversion:l,premultiplyAlpha:"none"})},[t,e]=await Promise.all([i("light.webp","none"),i("stone.webp","none")]),n=document.createElement("canvas");n.width=t.width,n.height=t.height;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(t,0,0);let r=[];for(let o=0;o<2;o++){let l=new Uint8Array(fn*fn*4);for(let h=0;h<4;h++){let u=s.getImageData(h*fn,o*fn,fn,fn).data;for(let f=0;f<fn*fn;f++)l[f*4+h]=u[f*4]}let c=new Vn(l,fn,fn,yn);c.minFilter=c.magFilter=Oe,c.needsUpdate=!0,r.push(c)}let a=new Be(e);return a.flipY=!1,a.wrapS=a.wrapT=Hn,a.anisotropy=2,a.minFilter=Qe,a.needsUpdate=!0,[...r,a]}var tf=i=>{let t=new Vn(new Uint8Array([i,i,i,i]),1,1);return t.needsUpdate=!0,t},Nc=class{rest=.2;white=new Rt(.93,.95,1);constructor(t,e,n,s){this.lamps=n,this.light=Array.from({length:8},()=>new I),this.solid=[];let r=this.u={...de,lightA:{value:tf(0)},lightB:{value:tf(0)},stone:{value:tf(150)},lamp:{value:this.light},lit:{value:null}};this.sheet=new Ke(fn,fn,{type:xn,depthBuffer:!1}),r.lit.value=this.sheet.texture,this.mixer=new pi,this.mixer.add(new Lt(new ze(2,2),new kt({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:IM}))),this.mixer.children[0].frustumCulled=!1;let a=new Oi,o=s.render.bind(s);this.scene=t,t.onBeforeRender=m=>{let _=m.xr.enabled,x=m.getRenderTarget();m.xr.enabled=!1,m.setRenderTarget(this.sheet),o(this.mixer,a),m.setRenderTarget(x),m.xr.enabled=_},this.ready=LM().then(([m,_,x])=>{r.lightA.value=m,r.lightB.value=_,r.stone.value=x,this.look(s)});let{quads:l,lamps:c}=Um(),h=(m,_,x,M)=>{let T=new se,b={position:[],normal:[],uvL:[],face:[],kind:[]};for(let v of m)for(let S of[0,1,2,0,2,3])b.position.push(...v.p[S]),b.normal.push(...v.n),b.uvL.push(...v.uv?v.uv[S]:[0,0]),b.face.push(v.local[S][0],v.local[S][1],v.size[0],v.size[1]),b.kind.push(v.kind===4?4+v.group:v.kind,((v.id??.3)*7.31+v.n[0]*.37+v.n[2]*.21)%1);for(let[v,S]of[["position",3],["normal",3],["uvL",2],["face",4],["kind",2]])T.setAttribute(v,new Ut(b[v],S));for(let v of M){let S=ri(new Lt(T,_));S.frustumCulled=!1,S.renderOrder=x,v.add(S),this.solid.push([v,S])}return T};this.stones=[];let u=m=>m.p.reduce((_,x)=>_+Math.hypot(x[0],x[2]-0)/4,0),f=l.filter(m=>m.kind!==1&&!m.hidden).sort((m,_)=>u(m)-u(_)),d=m=>new kt({uniforms:r,defines:m?{PLAIN:1}:{},vertexShader:`
        attribute vec2 uvL; attribute vec4 face; attribute vec2 kind;
        varying vec2 vL; varying vec4 vF; varying vec2 vK; varying vec3 vP; varying float vD; varying vec3 vN; varying vec4 vS;
        void main() {
          // Every face was sawn on its own, so each gets its own piece of the stone and its own direction.
          float a = floor(kind.y * 6.0) * 0.26 - 0.5;
          vec2 at = vec2(fract(kind.y * 17.3), fract(kind.y * 5.7));
          vS = kind.x > 1.5 ? vec4(face.xy * vec2(0.23, 0.9) + kind.y, 0.0, 0.0)
            : vec4(face.xy * 0.19 + at, mat2(cos(a), -sin(a), sin(a), cos(a)) * face.xy * vec2(0.16, 0.42) + at.yx);
          vL = uvL; vF = face; vK = kind; vP = position; vN = normal;
          vec4 e = modelViewMatrix * vec4(position, 1.0);
          vD = length(e.xyz);
          gl_Position = projectionMatrix * e;
        }`,fragmentShader:`
        precision highp float; precision highp int;
        varying vec2 vL; varying vec4 vF; varying vec2 vK; varying vec3 vP; varying float vD; varying vec3 vN; varying vec4 vS;
        uniform sampler2D stone;
        ${_n}${Om}
        void main() {
          vec3 c;
          if (vK.x > 3.5) {
            // Blades of light, and the bulbs
            c = lamp[int(vK.x - 3.5)] * 1.5 + 0.02;
            c = min(c, vec3(9.0));
          } else {
            vec3 light = baked(vL);
            #ifdef PLAIN
            c = light * (vK.x > 1.5 ? 0.09 : 0.27);
            #else
            if (vK.x > 2.5) c = light * vec3(0.3, 0.29, 0.28);
            else if (vK.x > 1.5) {
              vec3 t = texture2D(stone, vS.xy).rgb;
              c = light * vec3(0.15, 0.115, 0.085) * (0.35 + 1.1 * t.g);
            } else {
              vec3 rock = vec3(0.7, 0.68, 0.655);
              vec3 t = texture2D(stone, vS.xy).rgb;
              vec3 s = texture2D(stone, vS.zw).rgb;
              rock *= 0.25 + 1.25 * t.r;
              rock *= 0.45 + 1.1 * s.g;
              rock *= mix(vec3(0.8, 0.76, 0.71), vec3(1.04), t.b);
              // Edges are chipped: a thin bright line, broken up
              vec2 e2 = min(vF.xy, vF.zw - vF.xy);
              float e = min(e2.x, e2.y) + (s.r - 0.6) * 0.09;
              float w = fwidth(e) + 0.002;
              rock *= 1.0 + 0.55 * smoothstep(0.022 + w, 0.004, e) * min(1.0, 0.03 / w);
              rock *= 0.72 + 0.28 * smoothstep(0.0, 0.5, vP.y);
              c = light * rock;
              if (vD < 7.0) c += rock * bladeLight(vP, vN) * (0.03 * smoothstep(7.0, 5.0, vD));
            }
            #endif
            c = air(c, vD);
          }
          #ifdef PLAIN
          c *= exp(-vP.y * 0.05);
          #endif
          gl_FragColor = vec4(c, 1.0);
          ${ce}
        }`});this.stones.push(h(f,d(!1),.1,[t])),h(f,d(!0),.2,[e]),this.stones.push(h(l.filter(m=>m.kind===1),new kt({uniforms:r,side:Se,transparent:!0,blending:vi,blendSrc:xi,blendDst:Ma,vertexShader:"attribute vec2 uvL; varying vec2 vL; varying vec3 vP; void main(){ vP = position; vL = uvL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        precision highp float; varying vec2 vL; varying vec3 vP; uniform sampler2D stone;
        ${_n}${Om}
        void main() {
          vec3 V = cameraPosition - vP; float dist = length(V); V /= dist;
          vec3 t = texture2D(stone, vP.xz * 0.17 + 0.13).rgb;
          float low = texture2D(noise, vP.xz * 0.043 + vec2(0.31, 0.12)).r;
          // Water has run to the right, where the floor was cut deepest, and stands in the track.
          float wet = smoothstep(0.44, 0.56, low + (vP.x - 3.2) * 0.045 + (abs(vP.x) < 1.15 ? 0.09 : 0.0) + (t.r - 0.6) * 0.25);
          vec3 light = baked(vL) + (dist < 6.0 ? bladeLight(vP, vec3(0.0, 1.0, 0.0)) * (0.1 * smoothstep(6.0, 4.5, dist)) : vec3(0.0));
          vec3 rock = vec3(0.36, 0.345, 0.33) * (0.2 + 1.2 * t.r) * (0.55 + 0.9 * t.g);
          // The floor was cut in strips
          float s = vP.x * 0.98 + vP.z * 0.06;
          float line = abs(fract(s / 1.55 + 0.21) - 0.5) * 1.55;
          float w = fwidth(s) + 0.001;
          rock *= 1.0 - 0.6 * smoothstep(0.012 + w, 0.004, line) * min(1.0, 0.02 / w);
          vec3 c = light * rock * mix(1.0, 0.3, wet);
          float f = pow(1.0 - max(V.y, 0.0), 4.0);
          float r = mix(0.02 + 0.09 * f, 0.09 + 0.8 * f, wet);
          c = air(c, dist);
          gl_FragColor = vec4(c, 1.0);
          ${ce}
          gl_FragColor.a = pow(r, 0.62);
        }`}),1,[t]));let g=new Ui(1,1,1,4,1,!0).rotateY(Math.PI/4).scale(3.1*Math.SQRT2,23.5,4.5*Math.SQRT2).translate(4.1,11.75,-51.5),y=ri(new Lt(g,new kt({...gs,side:Se,uniforms:r,vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`precision highp float; varying vec3 vP; varying vec3 vN; uniform vec3 lamp[8]; uniform sampler2D noise;
        void main() { float d = texture2D(noise, vP.xy * vec2(0.02, 0.006)).r; float f = abs(dot(normalize(cameraPosition - vP), normalize(vN))); gl_FragColor = vec4(lamp[0] * 0.02 * (0.6 + 0.8 * d) * smoothstep(0.0, 0.5, f) * smoothstep(0.0, 9.0, vP.y), 1.0); ${ce} }`})));y.frustumCulled=!1,y.renderOrder=2,t.add(y),this.solid.push([t,y]);let p=new Pn;p.setAttribute("position",new Ut([-1,0,0,1,0,0,1,1,0,-1,0,0,1,1,0,-1,1,0],3)),p.setAttribute("from",new We(new Float32Array(c.flatMap(m=>[...m.a,m.g])),4)),p.setAttribute("to",new We(new Float32Array(c.flatMap(m=>[...m.b,m.g===Xs.lane?.22:.62])),4));for(let m of[t,e]){let _=ri(new Lt(p,this.solid.halo??=new kt({...gs,side:Se,uniforms:r,vertexShader:`
          attribute vec4 from; attribute vec4 to; uniform vec3 lamp[8]; varying vec3 vC; varying vec2 vU; varying float vL;
          void main() {
            vC = lamp[int(from.w + 0.5)];
            vec3 a = (modelViewMatrix * vec4(from.xyz, 1.0)).xyz, b = (modelViewMatrix * vec4(to.xyz, 1.0)).xyz;
            vec3 t = normalize(b - a);
            vec3 side = normalize(cross(t, (a + b) * 0.5));
            vL = distance(a, b) / to.w;
            vec3 p = mix(a - t * to.w, b + t * to.w, position.y) + side * position.x * to.w;
            p *= 0.985; // just in front of the wall it is stuck in
            vU = vec2(position.x, mix(-1.0, vL + 1.0, position.y));
            gl_Position = projectionMatrix * vec4(p, 1.0);
          }`,fragmentShader:`precision highp float; varying vec3 vC; varying vec2 vU; varying float vL;
          void main() { float d = length(vec2(vU.x, max(max(-vU.y, vU.y - vL), 0.0))); float k = max(0.03 / (0.03 + d * d) - 0.0291, 0.0) * smoothstep(1.0, 0.7, d); gl_FragColor = vec4(vC * k * 0.16, 1.0); ${ce} }`})));_.frustumCulled=!1,_.renderOrder=m===t?2:0,m.add(_),this.solid.push([m,_])}}look(t){if(this.gone)return;let e=new kt({side:Se,uniforms:this.u,vertexShader:"attribute vec2 uvL; attribute vec2 kind; varying vec2 vL; varying vec2 vK; void main(){ vL = uvL; vK = kind; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        precision highp float; precision highp int;
        varying vec2 vL; varying vec2 vK; uniform sampler2D lightA; uniform sampler2D lightB;
        void main() {
          vec4 g;
          if (vK.x > 3.5) {
            int i = int(vK.x - 3.5);
            float full = ${Math.min(...Ei.slice(1,6)).toFixed(1)} * 1.5;
            g = i == 0 ? vec4(full, 0.0, 0.0, 0.0) : i == 2 || i == 3 ? vec4(0.0, full, 0.0, 0.0) : i == 4 || i == 5 ? vec4(0.0, 0.0, full, 0.0) : vec4(0.0, 0.0, 0.0, full);
          } else {
            vec4 a = texture2D(lightA, vL), b = texture2D(lightB, vL);
            a *= a; b *= b;
            g = vec4(${Ei[0]}.0 * a.r, ${Ei[2]}.0 * a.b + ${Ei[3]}.0 * a.a, ${Ei[4]}.0 * b.r + ${Ei[5]}.0 * b.g, ${Ei[1]}.0 * a.g + ${Ei[6]}.0 * b.b) * (vK.x > 0.5 ? 0.15 : 0.45);
          }
          gl_FragColor = sqrt(min(g / 12.0, 1.0));
        }`}),n=new pi;for(let r of this.stones){let a=new Lt(r,e);a.frustumCulled=!1,n.add(a)}let s=new hs(.05,120,Wu);s.position.set(0,1.25,-2.5),s.update(t,n),e.dispose()}frame(){let{lamps:t,light:e}=this;[[0,0],[1,2],[2,0],[2,6],[3,0],[3,6],[4,2]].forEach(([s,r],a)=>e[a].copy(t[s][r]).multiplyScalar(Ei[a])),e[7].set(1,.7,.42).multiplyScalar(Ei[7])}dispose(){this.gone=!0,this.scene.onBeforeRender=()=>{},this.sheet.dispose(),this.mixer.children[0].geometry.dispose(),this.mixer.children[0].material.dispose();for(let[t,e]of this.solid)t.remove(e),e.geometry.dispose(),e.material.dispose();for(let t of["lightA","lightB","stone"])this.u[t].value.dispose()}};var vs=1.34,Fc=.9,DM=12,NM=`
  float hills(float a, float seed, float rough) {
    float h = texture2D(noise, vec2(a * 0.11 + seed, seed * 3.1)).r * 0.75 + texture2D(noise, vec2(a * 0.5 + seed, seed * 1.7)).r * 0.18 * rough + texture2D(noise, vec2(a * 2.6, seed)).r * 0.05 * rough;
    return h;
  }
  vec3 sky(vec3 d, vec3 glow) {
    float h = max(d.y, 0.0);
    float a = atan(d.x, -d.z);
    float west = 0.5 + 0.5 * cos(a * 0.9);
    west *= west;
    // The sun is gone. What is left of it lies along the horizon.
    vec3 c = mix(vec3(0.004, 0.02, 0.036), vec3(0.02, 0.105, 0.15), exp(-h * 2.4));
    c += (vec3(2.6, 0.72, 0.12) * exp(-h * 15.0) + vec3(0.42, 0.15, 0.05) * exp(-h * 5.5)) * west;
    c += glow * 0.3 * exp(-h * 9.0) * west;
    // Long bands of cloud, lit from below
    float l = texture2D(noise, vec2(a * 0.12, h * 0.9 + 0.21)).r * 0.62 + texture2D(noise, vec2(a * 0.24 + 0.4, h * 3.4)).r * 0.38;
    float band = smoothstep(0.46, 0.68, l) * smoothstep(0.02, 0.12, h) * smoothstep(0.75, 0.25, h);
    vec3 under = vec3(0.008, 0.03, 0.045) + (vec3(1.0, 0.24, 0.08) * exp(-h * 6.0) + glow * 0.3 * exp(-h * 4.0)) * west;
    c = mix(c, under, band * 0.75);
    // Three rows of hills, each one paler with distance
    float w = fwidth(h) + 0.0004;
    float h3 = 0.004 + 0.075 * hills(a, 0.13, 0.6);
    float h2 = -0.004 + 0.06 * hills(a + 2.0, 0.47, 0.9);
    float h1 = -0.006 + 0.045 * hills(a * 1.3 + 5.0, 0.81, 1.2) * (0.35 + 0.65 * smoothstep(0.1, 0.9, abs(a)));
    vec3 air = vec3(0.02, 0.05, 0.066) + (vec3(0.42, 0.13, 0.045) + glow * 0.12) * west;
    c = mix(c, air, smoothstep(h3 + w, h3 - w, h));
    c = mix(c, air * 0.42 + vec3(0.004, 0.012, 0.016), smoothstep(h2 + w, h2 - w, h));
    c = mix(c, vec3(0.008, 0.013, 0.016) + air * 0.08, smoothstep(h1 + w, h1 - w, h));
    return c;
  }
`;function FM(i){let t=new Ke(4096,512,{type:xn,depthBuffer:!1,wrapS:Hn}),e=new pi,n=new Lt(new ze(2,2),new kt({depthTest:!1,depthWrite:!1,blending:Bi,uniforms:{...de},vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; varying vec2 vU; ${_n}${NM}
      void main() {
        float a = (vU.x - 0.5) * 6.2831853, y = vU.y * vU.y, r = sqrt(max(1.0 - y * y, 0.0));
        vec3 d = vec3(sin(a) * r, y, -cos(a) * r);
        vec3 c = sky(d, vec3(0.0));
        gl_FragColor = vec4(c, sky(d, vec3(1.0)).r - c.r);
      }`}));n.frustumCulled=!1,e.add(n);let s=i.xr.enabled,r=i.getRenderTarget();return i.xr.enabled=!1,i.setRenderTarget(t),i.render(e,new Oi),i.setRenderTarget(r),i.xr.enabled=s,n.geometry.dispose(),n.material.dispose(),t}var Uc=class{rest=.42;constructor(t,e,n,s){this.scene=t,this.solid=[];let r={...de,left:{value:n[2]},right:{value:n[3]},over:{value:n[1]},end:{value:n[0][0]},lane:{value:n[4]}},a=(p,m,_)=>{let x=ri(new Lt(p,m));return x.frustumCulled=!1,x.renderOrder=_,t.add(x),this.solid.push([t,x]),x};this.sky=FM(s),a(new Ns(200,48,32),new kt({side:je,depthWrite:!1,depthTest:!1,uniforms:{...r,painted:{value:this.sky.texture}},vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p; }",fragmentShader:`
        precision highp float; varying vec3 vD; uniform vec3 end; uniform sampler2D painted;
        ${_n}
        vec3 sky(vec3 d, vec3 glow) {
          // No mip levels here: the seam behind the player would show as a line.
          vec4 t = textureLod(painted, vec2(atan(d.x, -d.z) / 6.2831853 + 0.5, sqrt(max(d.y, 0.0))), 0.0);
          return t.rgb + glow * t.a;
        }
        void main() {
          vec3 d = normalize(vD);
          vec3 c;
          if (d.y >= 0.0) c = sky(d, end);
          else {
            // Water: find the spot on its surface and mirror the sky there, a little out of line.
            float down = max(-d.y, 0.0008);
            vec2 at = cameraPosition.xz + d.xz / down * (cameraPosition.y + ${Fc.toFixed(1)});
            float far = 1.0 / down;
            float s = exp(-far * 0.012);
            vec2 r = (texture2D(noise, at * vec2(0.016, 0.055) + vec2(0.002, 0.009) * time).rg + texture2D(noise, at * vec2(0.05, 0.17) - vec2(0.004, 0.013) * time).rg - 1.0);
            vec3 m = normalize(vec3(d.x + r.x * 0.05 * s, down + (0.012 + abs(r.y) * 0.1 + r.x * 0.035) * s, d.z));
            float f = 0.06 + 0.86 * pow(1.0 - down, 5.0);
            c = sky(m, end) * f + vec3(0.003, 0.008, 0.01);
          }
          gl_FragColor = vec4(c, 1.0);
          ${ce}
        }`}),-10);let o=74,l=1.5,c=[],h=[],u=(p,m,_,x,M)=>{for(let T of[p,m,_,p,_,x])c.push(...T),h.push(...M)};u([-vs,0,l],[vs,0,l],[vs,0,l-o],[-vs,0,l-o],[0,1,0]);for(let p of[-1,1])u([p*vs,0,l],[p*vs,-.05,l],[p*vs,-.05,l-o],[p*vs,0,l-o],[p,0,0]);let f=(p,m,_,x,M,T)=>{u([p,_,M],[m,_,M],[m,x,M],[p,x,M],[0,0,1]),u([p,_,M],[p,x,M],[p,x,T],[p,_,T],[-1,0,0]),u([m,_,M],[m,x,M],[m,x,T],[m,_,T],[1,0,0])};for(let p of[-1,1]){f(p*1.12-.07,p*1.12+.07,-.3,-.05,l-.1,l-o);for(let m=-.5;m>l-o;m-=4.2)f(p*1.12-.09,p*1.12+.09,-Fc-1.2,-.05,m,m-.18)}let d=new se;d.setAttribute("position",new Ut(c,3)),d.setAttribute("normal",new Ut(h,3)),a(d,new kt({side:Se,uniforms:r,vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        precision highp float; varying vec3 vP; varying vec3 vN; uniform vec3 end; uniform vec3 lane[12]; uniform vec3 left[12]; uniform vec3 right[12];
        ${_n}${Gi.shore}
        void main() {
          vec3 V = cameraPosition - vP; float dist = length(V); V /= dist;
          vec3 c;
          int i = int(clamp(-vP.z / 6.0, 0.0, 11.0));
          if (vN.y > 0.5) {
            float n = vP.z / 0.215;
            float id = floor(n);
            float r = fract(sin(id * 91.17) * 43758.5);
            float e = (0.5 - abs(fract(n) - 0.5)) * 0.215; // distance to the gap
            float w = fwidth(vP.z) + 0.0002;
            float gap = smoothstep(0.004 + w, 0.004, e) * min(1.0, 0.007 / w);
            vec2 g = vec2(vP.x * 0.32 + r * 7.0, vP.z * 2.1 + r * 3.0);
            float grain = texture2D(noise, g).b;
            float fine = texture2D(noise, g * vec2(2.0, 3.0)).b;
            // Charred oak: black, with the ridges of the grain standing out.
            float ridge = smoothstep(0.35, 0.75, grain * 0.6 + fine * 0.4);
            vec3 a = vec3(0.028, 0.025, 0.023) * (0.55 + 0.9 * r) * (0.6 + 0.9 * ridge);
            vec3 N = normalize(vec3((r - 0.5) * 0.035 + (fine - 0.5) * 0.16, 1.0, (fract(r * 7.3) - 0.5) * 0.06 + (grain - 0.5) * 0.3 + (0.5 - fract(n)) * 0.05));
            c = a * (vec3(0.3, 0.42, 0.5) + (left[i] + right[i]) * 0.6 + bladeLight(vP, vec3(0.0, 1.0, 0.0)) * 2.2);
            float f = 0.025 + 0.5 * pow(1.0 - max(dot(N, V), 0.0), 4.0);
            c += env(reflect(-V, N), 0.25) * f * (0.35 + 0.65 * ridge) * (0.55 + 0.6 * r);
            // Lanes: brass pins at every board, and a brass strip along each side.
            float x = abs(vP.x);
            float wx = fwidth(vP.x) + 0.0002;
            float strip = smoothstep(0.009 + wx, 0.009, abs(x - 1.24)) * min(1.0, 0.018 / wx);
            float pin = smoothstep(0.011 + wx, 0.011, length(vec2(min(abs(x - 0.6), x), (abs(fract(n) - 0.5)) * 0.215))) * min(1.0, 0.02 / w);
            c *= 1.0 - gap;
            vec3 brass = vec3(0.34, 0.2, 0.09) * (0.35 + 2.2 * f) + lane[i] * 1.5;
            c = mix(c, brass, max(strip, pin * 0.8) * (1.0 - gap));
          } else c = vec3(0.006, 0.008, 0.009) + vec3(0.02, 0.016, 0.013) * (0.3 + texture2D(noise, vP.zy * vec2(0.2, 1.3)).b) + (vN.x < 0.0 ? left[i] : vN.x > 0.0 ? right[i] : vec3(0.0)) * 0.012;
          c = mix(vec3(0.05, 0.035, 0.028) + end * 0.03, c, exp(-dist * 0.016));
          gl_FragColor = vec4(c, 1.0);
          ${ce}
        }`}),0);let g=[];for(let p=0;p<DM;p++)for(let m of[-1,1]){let _=Math.sin(p*12.9+m*4.1)*.5;g.push([m,p,m*((p<3?5.8+p*1.3:7.3+p*.3)+_*.5),-3.2-p*5.6-_,3.2+1.5*Math.abs(Math.sin(p*5.3+m))+p*.12]),p<7&&g.push([m*2,p,m*(11+p*1.1-_*2),-9-p*9+_*3,4.6+1.8*Math.abs(Math.sin(p*3.1+m*2))])}let y=new Pn;y.setAttribute("position",new Ut([-1,0,0,1,0,0,1,1,0,-1,0,0,1,1,0,-1,1,0],3)),y.setAttribute("pole",new We(new Float32Array(g.flatMap(([,,p,m,_])=>[p,m,_,0])),4)),y.setAttribute("who",new We(new Float32Array(g.flatMap(([p,m])=>[p,m])),2));for(let p of[!0,!1])a(y,new kt({transparent:!0,depthWrite:!1,blending:vi,blendSrc:xi,blendDst:Bs,uniforms:r,vertexShader:`
          attribute vec4 pole; attribute vec2 who; varying vec2 vU; varying vec3 vC; varying float vH; varying float vD; varying float vW;
          uniform vec3 left[12]; uniform vec3 right[12]; uniform vec3 over[12];
          void main() {
            int i = int(who.y);
            vC = abs(who.x) > 1.5 ? over[i] : who.x < 0.0 ? left[i] : right[i];
            vH = pole.z + ${Fc.toFixed(1)};
            vec3 base = vec3(pole.x, ${(-Fc).toFixed(1)}, pole.y);
            vec3 to = cameraPosition - base; to.y = 0.0;
            vD = length(to);
            vec3 side = normalize(vec3(to.z, 0.0, -to.x));
            vW = 0.85;
            vU = vec2(position.x * vW, position.y * (vH + 0.8));
            gl_Position = projectionMatrix * viewMatrix * vec4(base + side * vU.x + vec3(0.0, ${p?"-":""}vU.y, 0.0), 1.0);
          }`,fragmentShader:`
          precision highp float; varying vec2 vU; varying vec3 vC; varying float vH; varying float vD; varying float vW;
          ${_n}
          void main() {
            float x = vU.x; float y = vU.y;
            float air = exp(-vD * 0.014);
            ${p?`
            // Ripples pull the image from side to side, more the further it is from the pole's foot.
            float n = texture2D(noise, vec2(vD * 0.13, y * 0.42 + time * 0.03)).r - 0.5;
            x += n * (0.05 + 0.07 * y);
            float broken = smoothstep(-0.28, 0.1, texture2D(noise, vec2(vD * 0.31, y * 1.1 - time * 0.05)).r - 0.5);`:""}
            float w = fwidth(x) + 0.0005;
            float shaft = smoothstep(0.02 + w, 0.02 - w, abs(x)) * step(y, vH) * min(1.0, 0.045 / w);
            float t0 = vH - ${1.9.toFixed(1)}, t1 = vH - 0.08;
            float tube = smoothstep(0.03 + w, 0.03 - w, abs(x)) * step(t0, y) * step(y, t1);
            float d = length(vec2(x, max(max(t0 + 0.05 - y, y - t1 + 0.05), 0.0)));
            float halo = max(0.018 / (0.018 + d * d) - 0.0243, 0.0) * smoothstep(vW, 0.0, abs(x));
            float s = ${p?"0.8 * broken * exp(-y * 0.12)":"1.0"};
            vec3 c = vC * (tube * 7.0 + halo * 0.75) * air + tube * vec3(0.05);
            gl_FragColor = vec4(c * s, 1.0);
            ${ce}
            gl_FragColor.a = max(shaft, tube) * ${p?"0.6 * broken":"mix(0.35, 1.0, air)"};
          }`}),p?-9:-8)}frame(){}dispose(){this.sky.dispose();for(let[t,e]of this.solid)t.remove(e),e.geometry.dispose(),e.material.dispose()}};var qi=5,Bm=12,Oc=96,UM=3,ef={hall:Nc,shore:Uc},Bc=class{constructor(t,e,n){this.white=zm,this.scene=t,this.renderer=n,this.mirror=e,this.level=new Float32Array(qi),this.target=new Float32Array(qi),this.fade=new Float32Array(qi),this.colors=Array.from({length:qi},(s,r)=>new Rt().copy(Ye[r%2])),this.moving=!0,this.past=Array.from({length:qi},()=>new Float32Array(Oc*3)),this.at=0,this.clock=0,this.lamps=Array.from({length:qi},()=>Array.from({length:Bm},()=>new I)),this.step=0,this.wide=0,this.idle()}setLook(t){this.place?.dispose(),this.place=new ef[t](this.scene,this.mirror,this.lamps,this.renderer),this.still=!0,this.white=this.place.white??zm}idle(){this.events=null,this.own=!1,this.target.fill(this.place?.rest??.3),this.fade.fill(2),this.colors.forEach(t=>t.copy(this.white))}start(t){this.events=t.lights,this.i=0,this.own=t.lights.filter(e=>e.type<=4).length<24+t.objects.length/8,this.own&&(this.colors[2].copy(Ye[0]),this.colors[3].copy(Ye[1]),this.colors[4].copy(this.white)),this.target.fill(.06),this.target[0]=.25}seek(t){for(this.i=0;this.events&&this.i<this.events.length&&this.events[this.i].t<t;)this.i++}event(t){let{type:e,v:n}=t;if(e<=4){let s=e;if(n===0){this.target[s]=0,this.fade[s]=14;return}let r=n>=9?-1:n>=5?0:1;r>=0?this.colors[s].copy(Ye[r]):this.colors[s].copy(this.white);let a=(n-1)%4,o=Math.min(1,t.f||0)*.85;(a===0||a===3)&&(this.target[s]=o*.6,this.fade[s]=9,a===0&&(this.level[s]=Math.max(this.level[s],o*.6))),a===1&&(this.level[s]=o,this.target[s]=o*.55,this.fade[s]=5),a===2&&(this.level[s]=o,this.target[s]=0,this.fade[s]=3)}else e===8?this.step^=1:e===9&&(this.wide^=1)}pulse(t){if(!this.own)return;let e=t===0?2:3;this.level[e]=Math.min(.8,this.level[e]+.28),this.fade[e]=3,this.level[0]=Math.min(.7,this.level[0]+.12),this.fade[0]=2.2,this.target[e]=.1,this.target[0]=.25}frame(t,e){if(this.events)for(;this.i<this.events.length&&this.events[this.i].t<=t;)this.event(this.events[this.i++]);for(let s=0;s<qi;s++)this.level[s]+=(this.target[s]-this.level[s])*(1-Math.exp(-e*(this.fade[s]||4)));for(this.clock+=e*72;this.clock>=1;){this.clock-=1,this.at=(this.at+1)%Oc;for(let s=0;s<qi;s++){let r=this.moving?this.colors[s]:this.white,a=this.moving?this.level[s]:.25;this.past[s][this.at*3]=r.r*a,this.past[s][this.at*3+1]=r.g*a,this.past[s][this.at*3+2]=r.b*a}}for(let s=0;s<qi;s++)for(let r=0;r<Bm;r++){let a=(this.at-r*UM+Oc*2)%Oc*3,o=OM[s]*Math.max(0,1-6*Math.max(this.past[s][a],this.past[s][a+1],this.past[s][a+2]));this.lamps[s][r].set(this.past[s][a]+this.white.r*o,this.past[s][a+1]+this.white.g*o,this.past[s][a+2]+this.white.b*o)}let n=(s,r)=>{let a=this.lamps[r][1];s.value.setRGB(a.x,a.y,a.z)};n(de.sideL,2),n(de.sideR,3),n(de.back,0),n(de.over,1),this.place?.frame(e)}},OM=[.17,.05,.07,.07,.03],zm=new Rt(1,.86,.68);var km=96,BM=new te,Hm=new I,nf=new ee,Vm=new I,zM=i=>new kt({transparent:!0,depthWrite:!1,side:gi,blending:vi,blendSrc:xi,blendDst:Bs,uniforms:{...de},vertexShader:`
    varying vec3 vP; varying vec3 vS; varying vec3 vN; varying vec3 vO; varying vec3 vV;
    void main() {
      vS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
      vP = position * vS; vO = abs(normal);
      vN = mat3(instanceMatrix) * (normal / (vS * vS)) * vS;
      vec4 w = instanceMatrix * vec4(position, 1.0);
      vV = cameraPosition - w.xyz;
      gl_Position = projectionMatrix * modelViewMatrix * w;
    }`,fragmentShader:`
    precision highp float; varying vec3 vP; varying vec3 vS; varying vec3 vN; varying vec3 vO; varying vec3 vV;
    ${_n}${Gi[i]}
    void main() {
      float dist = length(vV);
      vec3 V = vV / dist, N = normalize(vN);
      vec3 e = vS * 0.5 - abs(vP);
      float edge = min(min(vO.x > 0.5 ? 9.0 : e.x, vO.y > 0.5 ? 9.0 : e.y), vO.z > 0.5 ? 9.0 : e.z);
      vec2 q = vO.z > 0.5 ? vP.xy : vO.x > 0.5 ? vP.zy : vP.xz;
      float rough = texture2D(noise, q * vec2(0.35, 1.3)).b;
      float w = fwidth(edge) + 0.0005;
      // The frosted band runs out unevenly into the clear glass
      float band = smoothstep(0.075 + 0.05 * rough + w, 0.02, edge) * min(1.0, 0.07 / w);
      float rim = smoothstep(0.012 + w, 0.004, edge) * min(1.0, 0.018 / w);
      float f = 0.04 + 0.5 * pow(1.0 - max(dot(N, V), 0.0), 4.0);
      vec3 ice = ${i==="hall"?"vec3(0.8, 0.95, 1.0)":"vec3(1.0, 0.9, 0.76)"};
      float top = vO.y > 0.5 ? 1.0 : 0.55;
      vec3 c = env(reflect(-V, N), 0.1) * f * 0.6 + ice * (0.012 + 0.2 * band * (0.4 + rough) * top + 0.75 * rim * top);
      gl_FragColor = vec4(c, 1.0);
      ${ce}
      gl_FragColor.a = clamp(0.34 + 0.4 * band + rim, 0.0, 1.0);
    }`}),zc=class{constructor(t){let e=new vn(1,1,1);this.mesh=new rs(e,new ln,km),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(tn),this.mesh.count=0,this.mesh.renderOrder=5,t.add(this.mesh)}setLook(t){this.mesh.material.dispose(),this.mesh.material=zM(t)}update(t){let e=0;for(let n of t){let s=n.box;if(e>=km||s[5]<-4)continue;let r=Math.max(s[4],-4),a=Math.max(.02,Math.min(s[5],90)-r);nf.set(n.turnQ[0],n.turnQ[1],n.turnQ[2],n.turnQ[3]),Hm.set((s[0]+s[1])/2,(s[2]+s[3])/2,-(r+a/2)).applyQuaternion(nf),Vm.set(s[1]-s[0],s[3]-s[2],a),this.mesh.setMatrixAt(e++,BM.compose(Hm,nf,Vm))}this.mesh.count=e,this.mesh.visible=e>0,this.mesh.instanceMatrix.needsUpdate=e>0}},Gr=36,kc=class{setLook(){}constructor(t){this.scene=new Ue,this.scale=this.scene.scale,this.position=this.scene.position,t.add(this.scene),this.mat=new kt({transparent:!0,depthWrite:!1,blending:Us,side:Se,uniforms:{t:{value:0},njs:{value:10},seen:{value:1},headZ:{value:0},lift:{value:0},colA:{value:Ye[0]},colB:{value:Ye[1]},held:{value:new Ft}},vertexShader:`
        uniform float t; uniform float njs; uniform float seen; uniform float headZ; uniform float lift; uniform vec2 held;
        attribute vec4 info; // hand, across, along, turn
        varying vec2 vU; varying float vHand; varying float vNear; varying float vHeld;
        void main() {
          float d = position.z - t; // seconds until this point meets the player
          float ahead = ${ki.toFixed(2)} + headZ + d * njs;
          vHand = info.x; vU = vec2(info.y, info.z);
          vNear = clamp(1.0 - d / (seen * 0.85), 0.0, 1.0) * step(-0.02, d);
          vHeld = info.x < 0.5 ? held.x : held.y;
          vec3 p = vec3(position.x, position.y + lift, -ahead);
          float c = cos(info.w), s = sin(info.w);
          p = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        precision highp float; uniform vec3 colA; uniform vec3 colB;
        varying vec2 vU; varying float vHand; varying float vNear; varying float vHeld;
        void main() {
          vec3 c = vHand < 0.5 ? colA : colB;
          float ends = smoothstep(0.0, 0.06, vU.y) * smoothstep(1.0, 0.94, vU.y);
          gl_FragColor = vec4(c * ends * vNear * (0.4 + 1.1 * vHeld), 1.0);
          ${ce}
        }`}),this.mesh=null}load(t,e){if(this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh=null),this.list=t.arcs,!t.arcs.length)return;let n=[],s=[],r=[],a=.028;for(let l of t.arcs){let c=kM(l,e),h=n.length/3;l.first=r.length,c.forEach(([u,f,d],g)=>{for(let[y,p]of[[-a,0],[a,0],[0,-a],[0,a]])n.push(u+y,f+p,d),s.push(l.c,0,g/(c.length-1),-(l.turn||0)*Math.PI/180);if(g){let y=h+(g-1)*4,p=h+g*4;r.push(y,y+1,p,y+1,p+1,p,y+2,y+3,p+2,y+3,p+3,p+2)}}),l.count=r.length-l.first}let o=new se;o.setAttribute("position",new Ut(n,3)),o.setAttribute("info",new Ut(s,4)),o.setIndex(r),this.mesh=new Lt(o,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.scene.add(this.mesh)}update(t,e,n,s,r){if(!this.mesh)return;let a=-1,o=0;for(let c of this.list)if(!(c.end<t-.05)){if(c.t>t+e.half+.1)break;a<0&&(a=c.first),o=Math.max(o,c.first+c.count)}if(this.mesh.visible=a>=0,a<0)return;this.mesh.geometry.setDrawRange(a,o-a);let l=this.mat.uniforms;l.t.value=t,l.njs.value=e.njs,l.seen.value=e.half,l.headZ.value=-n[2],l.lift.value=s,l.held.value.set(r[0],r[1])}};function kM(i,t){let e=.85+Br(i.row0),n=.85+Br(i.row1),s=(i.end-i.t)*t,r=[i.x0,e,0],a=[i.x1,n,s],o=[r[0]+i.v0[0]*i.m0*2.5,r[1]+i.v0[1]*i.m0*2.5,0],l=[a[0]-i.v1[0]*i.m1*2.5,a[1]-i.v1[1]*i.m1*2.5,s],c=(f,d,g,y,p)=>f.map((m,_)=>(1-p)**3*f[_]+3*(1-p)**2*p*d[_]+3*(1-p)*p*p*g[_]+p**3*y[_]),h=f=>f<.5?2*f*f:1-2*(1-f)*(1-f),u=[];if(i.mid&&i.sameLine){let f=(i.a0+(i.mid===1?-90:90))*Math.PI/180,d=[(r[0]+a[0])/2+Math.sin(f)*2.5,(r[1]+a[1])/2-Math.cos(f)*2.5,s/2],g=(Math.abs(o[0]-d[0])+Math.abs(l[0]-d[0]))*.25*(o[0]<l[0]?-1:1)*(Math.abs(o[0]-l[0])<.01?0:1),y=(Math.abs(o[1]-d[1])+Math.abs(l[1]-d[1]))*.25*(o[1]<l[1]?-1:1)*(Math.abs(o[1]-l[1])<.01?0:1),p=s*.15,m=[d[0]+g,d[1]+y,d[2]-p],_=[d[0]-g,d[1]-y,d[2]+p];for(let x=0;x<Gr;x++)u.push(c(r,o,m,d,h(x/Gr)));for(let x=0;x<=Gr;x++)u.push(c(d,_,l,a,h(x/Gr)))}else for(let f=0;f<=Gr;f++)u.push(c(r,o,l,a,h(f/Gr)));return u.map(f=>[f[0],f[1],i.t+(s?f[2]/t:0)])}var of='"Big Shoulders Stencil"',HM="0123456789\xD7.%,-:".split(""),VM=["combo","miss","SS","S","A","B","C","D","E","wrong way","wrong hand","too slow","wrong finger"],Gm=420;function GM(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d");e.fillStyle="#fff",e.textBaseline="alphabetic";let n={},s=150;e.font=`800 ${s}px ${of}`;let r=8,a=s;for(let l of[...HM,...VM]){let c=Math.ceil(e.measureText(l).width);r+c+16>1024&&(r=8,a+=s*1.12),e.fillText(l,r,a),n[l]={u:(r-6)/1024,v:1-(a+s*.24)/1024,w:(c+12)/1024,h:s*1.08/1024,adv:c/s,full:(c+12)/s,tall:1.08},r+=c+16}let o=new Ni(t);return o.colorSpace=Dn,o.generateMipmaps=!0,o.minFilter=Qe,o.anisotropy=4,{tex:o,map:n}}var af=class{constructor(t){let{tex:e,map:n}=GM();this.map=n;let s=new Pn;s.setAttribute("position",new Ut([0,0,0,1,0,0,1,1,0,0,0,0,1,1,0,0,1,0],3));let r=(a,o)=>{let l=new We(new Float32Array(Gm*o),o).setUsage(tn);return s.setAttribute(a,l),l};this.a={rect:r("rect",4),place:r("place",4),size:r("size",2),tint:r("tint",4)},this.geo=s,this.mesh=new Lt(s,new kt({transparent:!0,depthWrite:!1,uniforms:{map:{value:e}},vertexShader:`
        attribute vec4 rect; attribute vec4 place; attribute vec2 size; attribute vec4 tint;
        varying vec2 vU; varying vec4 vC;
        void main() {
          vU = rect.xy + position.xy * rect.zw; vC = tint;
          vec2 q = position.xy * size;
          float c = cos(place.w), s = sin(place.w); // turned towards the player around y
          gl_Position = projectionMatrix * modelViewMatrix * vec4(place.x + q.x * c, place.y + q.y, place.z - q.x * s, 1.0);
        }`,fragmentShader:`precision mediump float; uniform sampler2D map; varying vec2 vU; varying vec4 vC;
        void main(){ float a = texture2D(map, vU).a * vC.a; if (a < 0.01) discard; gl_FragColor = vec4(vC.rgb, a);
        #include <colorspace_fragment>
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,t.add(this.mesh),this.n=0}width(t){let e=0;for(let n of t)e+=this.map[n]?.adv||0;return e}text(t,e,n,s,r,a,o=1,l=.5,c=0){let h=-this.width(t)*r*l,u=Math.cos(c),f=Math.sin(c);for(let d of t){let g=this.map[d];if(!g||this.n>=Gm)continue;let y=this.n++,p=h-6/150*r;this.a.rect.setXYZW(y,g.u,g.v,g.w,g.h),this.a.place.setXYZW(y,e+p*u,n-.24*r,s-p*f,c),this.a.size.setXY(y,g.full*r,g.tall*r),this.a.tint.setXYZW(y,a.r,a.g,a.b,o),h+=g.adv*r}}begin(){this.n=0}end(){if(this.geo.instanceCount=this.n,this.mesh.visible=this.n>0,this.n)for(let t in this.a)Ya(this.a[t],this.n*this.a[t].itemSize)}},sf=new Rt("#ffffff"),Wr=new Rt("#c3c4c6"),rf=new Map;function Wm(i){let t=rf.get(i);return t||(t=String(i).split(""),rf.size<4e3&&rf.set(i,t)),t}var Ka=(i,t,e,n,s,r,a=0)=>{let o=n*Math.PI/180;return[i+Math.sin(o)*e+Math.cos(o)*a,s,t+Math.cos(o)*e-Math.sin(o)*a,o,r]},Xm={hall:{combo:Ka(-3.625,-7.485,.15,13,1.24,1.15),word:Ka(-3.625,-7.485,.15,13,.86,.34),mult:Ka(3.45,-7.1,.415,-10,.98,1),pct:Ka(3.45,-7.1,.415,-10,.6,.34),bar:Ka(-3.625,-7.485,.15,13,.6,1.5)},shore:{combo:[-3.1,1.95,-6.4,.42,.95],word:[-3.1,1.52,-6.4,.42,.34],mult:[3.1,1.95,-6.4,-.42,.95],pct:[3.1,1.52,-6.4,-.42,.34],bar:[-3.1,1.32,-6.4,.42,1.3]}},WM=new Rt("#000000"),qm=40,XM=.65,Hc=class{constructor(t){this.g=new af(t),this.group=new Ue,t.add(this.group),this.pops=Array.from({length:qm},()=>({born:-9})),this.pop=0,this.bar=new Lt(new ze(1,1),new kt({uniforms:{k:{value:.5}},vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`precision mediump float; varying vec2 vU; uniform float k;
        void main(){ float on = step(vU.x, k); vec3 c = k < 0.25 ? vec3(1.0, 0.76, 0.12) : vec3(1.0); gl_FragColor = vec4(mix(vec3(0.08), c, on), 1.0);
        #include <colorspace_fragment>
        }`})),this.bar.scale.set(1.3,.045,1),this.bar.position.set(-3.1,1.32,-6.4),this.bar.rotation.y=.42,this.group.add(this.bar),this.group.visible=!1}stand(t){this.places=t,this.setLook(this.look)}setLook(t){this.look=t,this.at=this.places||Xm[t];let[e,n,s,r,a]=this.at.bar;this.bar.scale.set(a,.045,1),this.bar.position.set(e,n,s),this.bar.rotation.y=r,Wr.set(t==="hall"?"#b4b5b8":"#f3ece2")}show(t){this.group.visible=t,t||(this.g.begin(),this.g.end(),this.pops.forEach(e=>{e.born=-9}))}add(t,e,n,s,r,a){let o=this.pops[this.pop];this.pop=(this.pop+1)%qm,o.parts=t,o.x=e,o.y=n,o.born=s,o.h=r,o.color=a}points(t,e){let n=t.points/t.max,s=n>.995?.32:.2+.08*n;this.add(Wm(t.points),t.x,t.y,e,s,n>.9?sf:Wr)}word(t,e,n){this.add([t],e.x,e.y,n,.3,t==="miss"?Wr:Ye[e.o.c]||Wr)}frame(t,e){let{g:n}=this;n.begin();for(let a of this.pops){let o=(e-a.born)/XM;if(o<0||o>1)continue;let l=1-(1-o)**4,c=a.x+(Math.sign(a.x||1)*(1.7+Math.abs(a.x)*1.05)-a.x)*l,h=a.y+(.12+Math.max(a.y-.8,0)*.45-a.y)*l;n.text(a.parts,c,h,-1.6-6.8*l,a.h*(1+l*.5),a.color,Math.min(1,o*14,(1-o)*4))}let s=(a,[o,l,c,h,u],f)=>{this.at===Xm.hall&&n.text(a,o-u*.016,l+u*.018,c-.004,u,WM,.75,.5,h),n.text(a,o,l,c,u,f,1,.5,h)};s(Wm(t.combo),this.at.combo,sf),s(qM,this.at.word,Wr),s(YM[t.meter.level],this.at.mult,sf);let r=Math.round(t.percent*1e3);r!==this.lastPct&&(this.lastPct=r,this.pctParts=`${(r/10).toFixed(1)}%`.split("")),s(this.pctParts,this.at.pct,Wr),n.end(),this.bar.material.uniforms.k.value=t.energy}},qM=["combo"],YM=[1,2,4,8].map(i=>["\xD7",String(i)]);var Jt=1920,$e=1200,ja=2.5,Ym=ja*$e/Jt,Yi=[0,1.5,-2.35],En={y:.68,z:-1.93,w:2.86,d:.36},lf=.36,cf=.46,Xr=2048,Vc=176,$M='"Big Shoulders Stencil", ',we='"Sofia Sans Extra Condensed", "Noto Sans CJK JP", "Noto Sans CJK KR", sans-serif',hf='"Sofia Sans", "Noto Sans CJK JP", "Noto Sans CJK KR", sans-serif',Pe="#1b1917",xs="#5d574f",$i="#c9c2b6",qs="#a32a1c",qr=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e};function ZM(i,t){let e=qr(i/2,t/2),n=e.getContext("2d"),s=n.createImageData(e.width,e.height),r=9,a=()=>(r=r*16807%2147483647,r/2147483647),o=24,l=Math.ceil(e.width/o)+2,c=Float32Array.from({length:l*(Math.ceil(e.height/o)+2)},a);for(let h=0;h<e.height;h++)for(let u=0;u<e.width;u++){let f=Math.floor(u/o),d=Math.floor(h/o),g=u%o/o,y=h%o/o,p=(c[d*l+f]*(1-g)+c[d*l+f+1]*g)*(1-y)+(c[(d+1)*l+f]*(1-g)+c[(d+1)*l+f+1]*g)*y,m=a()*.75+p*.55;s.data[(h*e.width+u)*4+3]=m>1.02?130:m>.93?45:14}return n.putImageData(s,0,0),e}var Gc=(i,t)=>new kt({uniforms:{map:i,size:{value:new Ft(1,1)}},vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`precision highp float; varying vec3 vP; varying vec3 vN; uniform sampler2D map;
    void main() { vec2 q = abs(vN.y) > 0.6 ? vP.xz : abs(vN.x) > 0.6 ? vP.zy : vP.xy; vec3 t = texture2D(map, q * 0.31 + 0.2).rgb;
      float l = 0.2 + 0.62 * max(vN.y, 0.0) + 0.3 * max(vN.z, 0.0); l *= 0.25 + 0.75 * smoothstep(0.0, ${t.toFixed(2)}, vP.y);
      gl_FragColor = vec4(vec3(0.62, 0.57, 0.5) * (0.3 + 1.1 * t.r) * (0.5 + t.g) * l, 1.0); ${ce} }`}),Wc=class{constructor(t,e){this.canvas=qr(Jt,$e),this.out=this.canvas.getContext("2d"),this.paint=qr(Jt,$e),this.c=this.paint.getContext("2d"),this.wear=ZM(Jt,$e),this.ground=null;let n=c=>{let h=new Ni(c);return h.colorSpace=mn,h.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),h.minFilter=Qe,h};this.tex=n(this.canvas),this.group=new Ue;let s=new Vn(new Uint8Array([150,130,128,255]),1,1);s.needsUpdate=!0,this.rock={value:s},this.mesh=new Lt(new ze(ja,Ym),new ln({map:this.tex,toneMapped:!1})),this.mesh.position.set(...Yi);let r=new Lt(new vn(ja,Ym,.16).translate(Yi[0],Yi[1],Yi[2]-.0815),Gc(this.rock,1)),a=new Lt(new vn(ja+.5,.74,.42).translate(Yi[0]-.06,.37,Yi[2]-.05),Gc(this.rock,1.1));this.group.add(this.mesh,r,a),this.shelf=new Ue,this.group.add(this.shelf),this.shelf.add(new Lt(new vn(En.w,En.y,En.d).translate(0,En.y/2,En.z),Gc(this.rock,.7))),this.labels=qr(Xr,Vc),this.lc=this.labels.getContext("2d"),this.labelTex=n(this.labels);let o=new Lt(new ze(En.w,En.w*Vc/Xr),new ln({map:this.labelTex,transparent:!0,depthWrite:!1,toneMapped:!1}));o.position.set(0,En.y-En.w*Vc/Xr/2-.012,En.z+En.d/2+.002),this.shelf.add(o),this.tiles=Array.from({length:6},(c,h)=>{let u=qr(256,256),f=n(u),d=new Lt(new vn(lf,lf,.035),[0,1,2,3,4,5].map(g=>g===4?new ln({map:f,toneMapped:!1}):Gc(this.rock,.1)));return d.rotation.x=-.2,d.position.set((h-2.5)*cf,0,0),this.shelf.add(d),{mesh:d,c:u,tex:f,up:0,id:null,act:null,key:null}});let l=new Lt(new ze(4.4,2.2).rotateX(-Math.PI/2).translate(0,.02,-2.1),new kt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"precision mediump float; varying vec2 vU; void main(){ vec2 d = max(abs(vU) - vec2(0.6, 0.12), 0.0) / vec2(0.4, 0.88); gl_FragColor = vec4(0.0, 0.0, 0.0, 0.85 * pow(max(1.0 - length(d), 0.0), 1.6)); }"}));l.renderOrder=3,this.group.add(l),this.ring=new pa(new se().setAttribute("position",new Ut(new Float32Array(90),3)),new as({color:Pe})),this.ring.position.set(Yi[0],Yi[1],Yi[2]+.004),this.ring.frustumCulled=!1,this.group.add(this.ring),t.add(this.group),this.areas=[],this.songs=[],this.hover=null,this.dirty=!0,this.screen=null,this.ray=new Fs}setLook(){}async setStone(t){let e=await createImageBitmap(await(await fetch(t)).blob()),n=new Be(e);n.wrapS=n.wrapT=Hn,n.minFilter=Qe,n.needsUpdate=!0,this.rock.value=n;let s=qr(Jt,$e),r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0,Jt,Jt*.85);let a=r.getImageData(0,0,Jt,$e);for(let o=0;o<$e;o++)for(let l=0;l<Jt;l++){let c=(o*Jt+l)*4,h=(.62+.62*(a.data[c]/255))*(.8+.4*(a.data[c+1]/255)),u=1.06-.26*Math.hypot(l/Jt-.36,(o/$e-.3)*.9)-Math.max(0,o/$e-.72)*.9;a.data[c]=196*h*u,a.data[c+1]=187*h*u,a.data[c+2]=173*h*u,a.data[c+3]=255}r.putImageData(a,0,0),this.ground=s,this.refresh()}set visible(t){this.group.visible=t,t||this.over(null)}get visible(){return this.group.visible}refresh(){this.dirty=!0}draw(){if(!this.visible||!this.screen)return!1;for(let s of this.tiles){let r=this.hover?.id===s.id&&s.id?1:s.on?.55:0;s.up+=(r-s.up)*.25,s.mesh.position.y=En.y+lf/2-.004+s.up*.055,s.mesh.position.z=En.z+.02+s.up*.05}if(!this.dirty)return!1;this.dirty=!1,this.areas.length=0,this.songs=[],this.c.clearRect(0,0,Jt,$e),this.pictures=[],this.screen(this);let{c:t,out:e}=this;t.globalCompositeOperation="destination-out",t.drawImage(this.wear,0,0,Jt,$e),t.globalCompositeOperation="source-over",this.ground?e.drawImage(this.ground,0,0):(e.fillStyle=$i,e.fillRect(0,0,Jt,$e)),e.drawImage(this.paint,0,0);for(let s of this.pictures)s(e);this.tex.needsUpdate=!0,this.shelf.visible=this.songs.length>0,this.drawShelf();let n=this.hover?.id;return this.hover=null,n&&this.over(this.areas.find(s=>s.id===n)||this.tiles.find(s=>s.id===n)||null),!0}drawShelf(){let{lc:t}=this;t.clearRect(0,0,Xr,Vc);let e=Xr/En.w;this.tiles.forEach((n,s)=>{let r=this.songs[s];if(n.mesh.visible=!!r,n.id=r?r.id:null,n.act=r?.act,n.on=r?.on,!r)return;let a=`${r.id}${!!r.img}`;n.key!==a&&(n.key=a,r.paint(n.c.getContext("2d"),256),n.tex.needsUpdate=!0);let o=Xr/2+(s-2.5)*cf*e,l=(cf-.03)*e;t.textAlign="center",r.on&&(t.fillStyle=Pe,t.fillRect(o-l/2-4,6,l+8,156));let c=(u,f,d,g,y,p)=>{t.font=`${y} ${f}px ${p}`,t.fillStyle=g,t.fillText(this.fit(u,l-18,t),o,d)};t.font=`800 62px ${we}`;let h=r.title.split(" ");if(h.length>1&&t.measureText(r.title).width>l-18){let u=1,f=1/0;for(let d=1;d<h.length;d++){let g=Math.max(t.measureText(h.slice(0,d).join(" ")).width,t.measureText(h.slice(d).join(" ")).width);g<f&&(f=g,u=d)}if(t.font=`800 44px ${we}`,f*44/62>l-18)for(u=h.length-1;u>1&&t.measureText(h.slice(0,u).join(" ")).width>l-18;)u--;c(h.slice(0,u).join(" "),44,46,r.on?$i:Pe,800,we),c(h.slice(u).join(" "),44,88,r.on?$i:Pe,800,we)}else c(r.title,62,74,r.on?$i:Pe,800,we);c(r.by,36,126,r.on?"#a69f94":"#3d3832",700,hf)}),this.labelTex.needsUpdate=!0}area(t,e,n,s,r,a,o=0){this.areas.push({id:t,x:e-o,y:n-o,w:s+o*2,h:r+o*2,act:a})}meet(t,e){if(!this.visible)return null;this.ray.set(t,e),this.group.updateWorldMatrix(!0,!0);let n=[this.mesh];if(this.shelf.visible)for(let a of this.tiles)a.mesh.visible&&n.push(a.mesh);let s=this.ray.intersectObjects(n,!1)[0];if(!s)return null;let r=this.tiles.find(a=>a.mesh===s.object);return{x:s.uv.x*Jt,y:(1-s.uv.y)*$e,tile:r,dist:s.distance,point:s.point}}find(t){if(!t)return null;if(t.tile)return t.tile;for(let e=this.areas.length-1;e>=0;e--){let n=this.areas[e];if(t.x>=n.x&&t.x<=n.x+n.w&&t.y>=n.y&&t.y<=n.y+n.h)return n}return null}over(t){if(t?.id===this.hover?.id||(this.hover=t,this.ring.visible=!!t&&!t.mesh,!t))return!1;if(t.mesh)return!0;let e=ja/Jt,n=this.ring.geometry.attributes.position,s=0;for(let r of[0,1.5,3]){let a=(t.x-4-r-Jt/2)*e,o=(t.x+t.w+4+r-Jt/2)*e,l=($e/2-t.y+4+r)*e,c=($e/2-t.y-t.h-4-r)*e;for(let[h,u]of[[a,l],[o,l],[o,l],[o,c],[o,c],[a,c],[a,c],[a,l]])n.setXYZ(s++,h,u,0)}return this.ring.geometry.setDrawRange(0,s),n.needsUpdate=!0,!0}type(t,e=700,n=hf,s=""){this.c.font=`${e} ${t}px ${n===we&&/^[ -~]*$/.test(s)?$M+we:n}`}text(t,e,n,{size:s=36,weight:r=700,face:a=hf,color:o=Pe,align:l="left",max:c=0}={}){let{c:h}=this;this.type(s,r,a,t),h.fillStyle=o,h.textAlign=l,h.textBaseline="alphabetic",h.fillText(c?this.fit(t,c):t,e,n)}measure(t,e,n,s){return this.type(e,n,s,t),this.c.measureText(t).width}fit(t,e,n=this.c){if(n.measureText(t).width<=e)return t;let s=0,r=t.length;for(;s<r;){let a=s+r+1>>1;n.measureText(`${t.slice(0,a).trimEnd()}\u2026`).width<=e?s=a:r=a-1}return`${t.slice(0,s).trimEnd()}\u2026`}title(t,e,n,s,r,a,o){let l=null;for(let c of o){this.type(c,800,we,t);let h=[""];for(let u of t.split(/(?<=\s)/)){let f=h[h.length-1];f&&this.c.measureText((f+u).trimEnd()).width>s&&h.length<a?h.push(u):h[h.length-1]=f+u}if(l={size:c,out:h},h.length*c*.9<=r&&h.every(u=>this.c.measureText(u.trimEnd()).width<=s))break}return l.out.forEach((c,h)=>this.text(c.trimEnd(),e,n+l.size*(.78+h*.9),{size:l.size,weight:800,face:we,max:s})),l.out.length*l.size*.9}rect(t,e,n,s,r){this.c.fillStyle=r,this.c.fillRect(t,e,n,s)}};var $m="kerf.settings",Xc={music:.8,hits:.7,audioOffset:0,hitTiming:"auto",hit:"slice",hitName:"",angle:5,toeIn:7,reach:6,buzz:1,height:0,rate:90,sharp:1,arena:"moving",look:"hall",noFail:!1,mirror:!1,move:"still",fingers:"any"},it={...Xc};try{Object.assign(it,JSON.parse(localStorage.getItem($m)||"{}"))}catch{}it.straight||(it.angle===20&&(it.angle=Xc.angle),it.straight=1);var Zm=()=>{try{localStorage.setItem($m,JSON.stringify(it))}catch{}},Jm="kerf.best",Qa={};try{Qa=JSON.parse(localStorage.getItem(Jm)||"{}")}catch{}var qc=(i,t)=>Qa[`${i.hash}/${t.mode}/${t.name}`];function Km(i,t,e){let n=`${i.hash}/${t.mode}/${t.name}`,s=Qa[n];if(s&&s.score>=e.score)return!1;Qa[n]={score:e.score,percent:e.percent,rank:e.rank,full:e.full};try{localStorage.setItem(Jm,JSON.stringify(Qa))}catch{}return!0}var jm={},JM=(function(i,t,e,n){var s=new Worker(jm[t]||(jm[t]=URL.createObjectURL(new Blob([i+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return s.onmessage=function(r){var a=r.data,o=a.$e$;if(o){var l=new Error(o[0]);l.code=o[1],l.stack=o[2],n(l,null)}else n(null,a)},s.postMessage(e),s}),bn=Uint8Array,Ys=Uint16Array,t0=Int32Array,df=new bn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),pf=new bn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),e0=new bn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),n0=function(i,t){for(var e=new Ys(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new t0(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},i0=n0(df,2),mf=i0.b,KM=i0.r;mf[28]=258,KM[258]=28;var s0=n0(pf,0),r0=s0.b,kA=s0.r,Jc=new Ys(32768);for(ae=0;ae<32768;++ae)Zi=(ae&43690)>>1|(ae&21845)<<1,Zi=(Zi&52428)>>2|(Zi&13107)<<2,Zi=(Zi&61680)>>4|(Zi&3855)<<4,Jc[ae]=((Zi&65280)>>8|(Zi&255)<<8)>>1;var Zi,ae,Yr=(function(i,t,e){for(var n=i.length,s=0,r=new Ys(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Ys(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Ys(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],u=a[i[s]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[Jc[u]>>l]=c}else for(o=new Ys(n),s=0;s<n;++s)i[s]&&(o[s]=Jc[a[i[s]-1]++]>>15-i[s]);return o}),no=new bn(288);for(ae=0;ae<144;++ae)no[ae]=8;var ae;for(ae=144;ae<256;++ae)no[ae]=9;var ae;for(ae=256;ae<280;++ae)no[ae]=7;var ae;for(ae=280;ae<288;++ae)no[ae]=8;var ae,a0=new bn(32);for(ae=0;ae<32;++ae)a0[ae]=5;var ae;var o0=Yr(no,9,1);var l0=Yr(a0,5,1),$c=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Wn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Zc=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},c0=function(i){return(i+7)/8|0},eo=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new bn(i.subarray(t,e))};var h0=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],dn=function(i,t,e){var n=new Error(t||h0[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,dn),!e)throw n;return n},u0=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,y=t.m,p=t.n;if(!s||h&&!d)return o?new bn(0):e.subarray(0,t.b||0);o&&(e=new bn(s*3));var m=function(Pt){var ie=e.length;if(Pt>ie){var he=new bn(Math.max(ie*2,Pt));he.set(e),e=he}};do{if(!d){h=Wn(i,u,1);var _=Wn(i,u+1,3);if(u+=3,_)if(_==1)d=o0,g=l0,y=9,p=5;else if(_==2){var b=Wn(i,u,31)+257,v=Wn(i,u+10,15)+4,S=b+Wn(i,u+5,31)+1;u+=14;for(var C=new bn(S),A=new bn(19),P=0;P<v;++P)A[e0[P]]=Wn(i,u+P*3,7);u+=v*3;for(var N=$c(A),D=(1<<N)-1,U=Yr(A,N,1),P=0;P<S;){var B=U[Wn(i,u,D)];u+=B&15;var x=B>>4;if(x<16)C[P++]=x;else{var z=0,k=0;for(x==16?(k=3+Wn(i,u,3),u+=2,z=C[P-1]):x==17?(k=3+Wn(i,u,7),u+=3):x==18&&(k=11+Wn(i,u,127),u+=7);k--;)C[P++]=z}}var J=C.subarray(0,b),W=C.subarray(b);y=$c(J),p=$c(W),d=Yr(J,y,1),g=Yr(W,p,1)}else dn(1);else{var x=c0(u)+4,M=i[x-4]|i[x-3]<<8,T=x+M;if(T>s){l&&dn(0);break}c&&m(f+M),e.set(i.subarray(x,Math.min(T,x+e.length-f)),f),t.b=f+=M,t.p=u=T*8,t.f=h;continue}if(u>a){l&&dn(0);break}}c&&m(f+131072);for(var Q=(1<<y)-1,pt=(1<<p)-1,_t=u;;_t=u){var z=d[Zc(i,u)&Q],Wt=z>>4;if(u+=z&15,u>a){l&&dn(0);break}if(z||dn(2),Wt<256)e[f++]=Wt;else if(Wt==256){_t=u,d=null;break}else{var K=Wt-254;if(Wt>264){var P=Wt-257,ut=df[P];K=Wn(i,u,(1<<ut)-1)+mf[P],u+=ut}var Mt=g[Zc(i,u)&pt],At=Mt>>4;Mt||dn(3),u+=Mt&15;var W=r0[At];if(At>3){var ut=pf[At];W+=Zc(i,u)&(1<<ut)-1,u+=ut}if(u>a){l&&dn(0);break}c&&m(f+131072);var dt=f+K;if(f<W){var Ht=r-W,Ee=Math.min(W,dt);for(Ht+f<0&&dn(3);f<Ee;++f)e[f]=n[Ht+f]}for(;f<dt;++f)e[f]=e[f-W]}}t.l=d,t.p=_t,t.b=f,t.f=h,d&&(h=1,t.m=y,t.d=g,t.n=p)}while(!h&&(c||f<e.length));return f!=e.length&&o?eo(e,0,f):e.subarray(0,f)};var jM=new bn(0);var QM=function(i,t){var e={};for(var n in i)e[n]=i[n];for(var n in t)e[n]=t[n];return e},tb=function(i,t,e){for(var n=i(),s=i.toString(),r=s.slice(s.indexOf("[")+1,s.lastIndexOf("]")).replace(/\s+/g,"").split(","),a=0;a<n.length;++a){var o=n[a],l=r[a];if(typeof o=="function"){t+=";"+l+"=";var c=o.toString();if(o.prototype)if(c.indexOf("[native code]")!=-1){var h=c.indexOf(" ",8)+1;t+=c.slice(h,c.indexOf("(",h))}else{t+=c;for(var u in o.prototype)t+=";"+l+".prototype."+u+"="+o.prototype[u].toString()}else t+=c}else e[l]=o}return t},Yc=[],eb=function(i,t,e,n,s){if(!Yc[n]){for(var r="",a={},o=0;o<i.length;++o)r=tb(i[o],r,a);Yc[n]={c:r,e:a}}var l=QM({},Yc[n].e);return JM(Yc[n].c+";$x$="+e.toString()+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];"+t+"}",n,l,s)},nb=function(){return[bn,Ys,t0,df,pf,e0,mf,r0,o0,l0,Jc,h0,Yr,$c,Wn,Zc,c0,eo,dn,u0,gf,f0,d0]};var f0=function(i){return postMessage(i,[i.buffer])},d0=function(i){return i&&{out:i.size&&new bn(i.size),dictionary:i.dictionary}},ib=function(i,t,e,n,s,r){var a=eb(e,"onmessage=$x$",n,s,function(o,l){a.terminate(),r(o,l)});return a.postMessage([i,t],t.consume?[i.buffer]:[]),function(){a.terminate()}};var Ti=function(i,t){return i[t]|i[t+1]<<8},Xn=function(i,t){return(i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24)>>>0},to=function(i,t){return Xn(i,t)+Xn(i,t+4)*4294967296};function sb(i,t,e){return e||(e=t,t={}),typeof e!="function"&&dn(7),ib(i,t,[nb],function(n){return f0(gf(n.data[0],d0(n.data[1])))},1,e)}function gf(i,t){return u0(i,{i:2},t&&t.out,t&&t.dictionary)}var ff=typeof TextDecoder<"u"&&new TextDecoder,rb=0;try{ff.decode(jM,{stream:!0}),rb=1}catch{}var ab=function(i){for(var t="",e=0;;){var n=i[e++],s=(n>127)+(n>223)+(n>239);if(e+s>i.length)return{s:t,r:eo(i,e-1)};s?s==3?(n=((n&15)<<18|(i[e++]&63)<<12|(i[e++]&63)<<6|i[e++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):s&1?t+=String.fromCharCode((n&31)<<6|i[e++]&63):t+=String.fromCharCode((n&15)<<12|(i[e++]&63)<<6|i[e++]&63):t+=String.fromCharCode(n)}};function Qm(i,t){if(t){for(var e="",n=0;n<i.length;n+=16384)e+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return e}else{if(ff)return ff.decode(i);var s=ab(i),r=s.s,e=s.r;return e.length&&dn(8),r}}var ob=function(i,t){return t+30+Ti(i,t+26)+Ti(i,t+28)},lb=function(i,t,e){return t?Qm(i):e?e(i):Qm(i,!0)},cb=function(i){return new Date((i>>25)+1980,(i>>21&15)-1,i>>16&31,i>>11&31,i>>5&63,(i&31)<<1)},hb=function(i,t,e){var n=Ti(i,t+28),s=Ti(i,t+30),r=lb(i.subarray(t+46,t+46+n),Ti(i,t+8)&2048,e),a=t+46+n,o=ub(i,a,s,Xn(i,t+20),Xn(i,t+24),Xn(i,t+42)),l=o[0],c=o[1],h=o[2];return[Ti(i,t+10),cb(Xn(i,t+12)),l,c,r,a+s+Ti(i,t+32),Xn(i,t+38),h]},ub=function(i,t,e,n,s,r){var a=n==4294967295,o=s==4294967295,l=r==4294967295,c=t+e,h=a+o+l;if(h){for(;t+4<c;t+=4+Ti(i,t+2))if(Ti(i,t)==1)return[a?to(i,t+4+8*o):n,o?to(i,t+4):s,l?to(i,t+4+8*(o+a)):r,1]}return[n,s,r,0]};var uf=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(i){i()};function p0(i,t,e){e||(e=t,t={}),typeof e!="function"&&dn(7);var n=[],s=function(){for(var _=0;_<n.length;++_)n[_]()},r=Object.create(null),a=function(_,x){uf(function(){e(_,x)})};uf(function(){a=e});for(var o=i.length,l=o-22;Xn(i,l)!=101010256;--l)if(l<0||o-l>65558)return a(dn(13,0,1),null),s;var c=Ti(i,l+8),h=Xn(i,l+16);if(Xn(i,l-20)==117853008){var u=to(i,l-12);Xn(i,u)==101075792&&(c=Xn(i,u+32),h=to(i,u+48))}if(c)for(var f=c,d=t&&t.filter,g=t&&t.filenameDecoder,y=function(_){var x,M=function(B,z){B?(_=f,s(),a(B,null)):(z&&(r[x]=z),--c||a(null,r))};try{var T=hb(i,h,g),b=T[0],v=T[1],S=T[2],C=T[3],A=T[4],P=T[5],N=T[6],D=T[7],U=ob(i,D);x=A,h=P,(h>o||U+S>o||b==8&&C>S*1032)&&dn(13),!d||d({name:x,compression:b,mtime:v,attrs:N,size:S,originalSize:C})?b?b==8?C<524288||S>.8*C?uf(function(){try{M(null,gf(i.subarray(U,U+S),{out:new bn(C)}))}catch(B){M(B,null)}}):n.push(sb(eo(i,U,U+S),{size:C,consume:!0},M)):dn(14,"unknown compression type "+b):M(null,eo(i,U,U+S)):M(null,null)}catch(B){M(B,null)}p=_},p,m=0;m<f;++m)y(m),m=p;else a(null,r);return s}var fb="https://api.beatsaver.com",Kc=6;function db(i){let t=(i.versions||[]).find(s=>s.state==="Published")||i.versions?.[0];if(!t)return null;let e=i.metadata||{},n=(t.diffs||[]).filter(s=>s.characteristic!=="Lightshow"&&!s.ne&&!s.me&&!s.vivify&&s.notes>0).map(s=>({mode:s.characteristic,name:s.difficulty,label:s.label||"",njs:s.njs,nps:s.nps,notes:s.notes}));return n.length?{id:i.id,hash:t.hash,title:e.songName||i.name,sub:e.songSubName||"",artist:e.songAuthorName||"",mapper:e.levelAuthorName||i.uploader?.name||"",bpm:e.bpm,length:e.duration,cover:t.coverURL,zip:t.downloadURL,diffs:n}:null}var pb={top:"Rating",new:"Latest",picked:"Curated"},m0=20,mb=8,vf=null;async function gb(i,t,e){let n=new URLSearchParams({sortOrder:t?"Relevance":pb[i]||"Rating",noodle:"false",me:"false",vivify:"false",pageSize:String(m0)});t?n.set("q",t):i==="picked"&&n.set("curated","true");let s;try{s=await fetch(`${fb}/search/text/${e}?${n}`)}catch{throw new Error("Can't reach Beat Saver. Check your connection.")}if(!s.ok)throw new Error(s.status===429?"Beat Saver is asking for a short break. Try again in a minute.":`Beat Saver answered with error ${s.status}.`);let r=await s.json(),a=r.docs||[];return{songs:a.map(db).filter(Boolean),last:a.length<m0||r.info?.pages!==void 0&&e+1>=r.info.pages}}async function v0(i,t,e){let n=`${i}|${t}`;(e===0||vf?.key!==n)&&(vf={key:n,songs:[],next:0,end:!1});let s=vf;for(let a=0;a<mb&&!s.end&&s.songs.length<(e+1)*Kc;a++){let o=await gb(i,t,s.next);s.next++,s.end=o.last;for(let l of o.songs)s.songs.some(c=>c.hash===l.hash)||s.songs.push(l)}let r=Math.ceil(s.songs.length/Kc);return{songs:s.songs.slice(e*Kc,(e+1)*Kc),pages:s.end?r:Math.max(r,e+2)}}async function x0(i,t){let e;try{e=await fetch(i)}catch{throw new Error("The download didn't start. Check your connection.")}if(!e.ok)throw new Error(e.status===404?"This chart was removed from Beat Saver.":`The download failed with error ${e.status}.`);let n=+e.headers.get("content-length")||0;if(!e.body)return new Uint8Array(await e.arrayBuffer());let s=e.body.getReader(),r=[],a=0;for(;;){let{done:c,value:h}=await s.read();if(c)break;r.push(h),a+=h.length,t?.(a,n)}let o=new Uint8Array(a),l=0;for(let c of r)o.set(c,l),l+=c.length;return o}var g0=i=>new TextDecoder().decode(i),$r=class i{static async open(t){let e=await new Promise((n,s)=>{p0(t,{filter:r=>r.originalSize<2e8},(r,a)=>r?s(new Error("This file isn't a chart archive.")):n(a))});return new i(e)}constructor(t){this.files=new Map;for(let[n,s]of Object.entries(t))this.files.set(n.split("/").pop().toLowerCase(),s);let e=this.files.get("info.dat");if(!e)throw new Error("There is no Info.dat in this archive, so it holds no chart.");if(this.info=ym(Gu(g0(e))),this.info.diffs=this.info.diffs.filter(n=>n.mode!=="Lightshow"&&this.get(n.file)&&!(n.requires||[]).some(s=>/noodle|mapping ext|vivify/i.test(s))),!this.info.diffs.length)throw new Error("Every difficulty of this chart needs a mod that only runs in Beat Saber.")}get(t){return t?this.files.get(t.split("/").pop().toLowerCase()):void 0}json(t){let e=this.get(t);return e?Gu(g0(e)):void 0}chart(t,e){return _m(this.json(t.file),this.info,{audioData:this.json(this.info.audioData),lightshow:this.json(t.lights),mirror:e})}audio(){let t=this.get(this.info.audioFile);if(!t)throw new Error("This chart's song file is missing.");return t.slice().buffer}coverBlob(){let t=this.get(this.info.cover);return t?new Blob([t]):null}},vb=()=>new Promise((i,t)=>{let e=indexedDB.open("kerf",1);e.onupgradeneeded=()=>{e.result.createObjectStore("songs",{keyPath:"key"}),e.result.createObjectStore("zips")},e.onsuccess=()=>i(e.result),e.onerror=()=>t(e.error)}),io=async(i,t,e)=>{let n=await vb();return new Promise((s,r)=>{let a=n.transaction(i,t),o=e(a);a.oncomplete=()=>{n.close(),s(o?.result)},a.onerror=a.onabort=()=>{n.close(),r(a.error)}})},Ji={async list(){try{return(await io(["songs"],"readonly",i=>i.objectStore("songs").getAll())).sort((i,t)=>t.at-i.at)}catch{return[]}},async zip(i){try{return await io(["zips"],"readonly",t=>t.objectStore("zips").get(i))}catch{return null}},async keep(i,t){try{await io(["zips"],"readwrite",e=>{e.objectStore("zips").put(t,i)})}catch{}},async add(i,t){try{return await io(["songs","zips"],"readwrite",e=>{e.objectStore("songs").put({...i,key:i.hash,at:Date.now()}),e.objectStore("zips").put(t,i.hash)}),!0}catch{return!1}},async remove(i){try{await io(["songs","zips"],"readwrite",t=>{t.objectStore("songs").delete(i),t.objectStore("zips").delete(i)})}catch{}}},so=new Map,xf={ok:!1};function jc(i,t){if(!i)return null;let e=so.get(i);if(e!==void 0)return e.ready?e.img:null;let n={ready:!1,img:null};return so.set(i,n),fetch(i).then(s=>s.blob()).then(s=>createImageBitmap(s,{resizeWidth:512,resizeHeight:512,resizeQuality:"high"})).then(s=>{n.img=s,n.ready=!0,t()}).catch(()=>{if(!xf.ok){n.ready=!0,t();return}let s=new Image;s.onload=()=>{n.img=s,n.ready=!0,t()},s.onerror=()=>{n.ready=!0,t()},s.src=i}),null}async function yf(i,t,e){let n=i.coverBlob();if(!(!n||so.get(t)?.img))try{let s=await createImageBitmap(n,{resizeWidth:512,resizeHeight:512,resizeQuality:"high"});so.set(t,{ready:!0,img:s}),e?.()}catch{}}var Qc=i=>so.get(i)?.img||null;var $s={slice:"Slice",snap:"Snap",spark:"Spark",own:"Your own"},xb={slice:10,snap:5,spark:5},yb=.006,y0="own-hit",_0=i=>new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,1,44100).decodeAudioData(i);async function M0(i){if(i==="own"){let t=await Ji.zip(y0);if(t)return[await S0(t)];i="slice"}return Promise.all(Array.from({length:xb[i]},async(t,e)=>{let n=await fetch(new URL(`hits/${i}${e+1}.wav?4`,document.baseURI));if(!n.ok)throw new Error(`No hit sound: ${n.status}`);return{buffer:await _0(await n.arrayBuffer()),lead:yb,gain:1}}))}async function b0(i){if(i.size>12e6)throw new Error("That file is too big for a hit sound. Pick a short one.");let t=new Uint8Array(await i.arrayBuffer()),e=await S0(t).catch(()=>{throw new Error("This browser can't play that file. Try a WAV or an MP3.")});return await Ji.keep(y0,t),e}async function S0(i){let t=await _0(new Uint8Array(i).slice().buffer),e=t.sampleRate,n=Array.from({length:t.numberOfChannels},(d,g)=>t.getChannelData(g)),s=Math.round(e/1e3),r=[];for(let d=0;d+s<=Math.min(t.length,e*20);d+=s){let g=0;for(let y of n)for(let p=d;p<d+s;p++)g+=y[p]*y[p];r.push(Math.sqrt(g/s/n.length))}let a=Math.max(...r);if(!(a>1e-4))throw new Error("silent");let o=r.findIndex(d=>d>a*.3),l=Math.max(0,o-60)*s,c=r.slice(o,o+150),h=Math.sqrt(c.reduce((d,g)=>d+g*g,0)/c.length),u=Math.min(t.length-l,Math.round(e*1.6)),f=new AudioBuffer({length:u,numberOfChannels:Math.min(2,n.length),sampleRate:e});for(let d=0;d<f.numberOfChannels;d++){let g=n[d].slice(l,l+u),y=Math.min(u,Math.round(e*.1));if(l+u<t.length)for(let p=0;p<y;p++)g[u-1-p]*=p/y;f.copyToChannel(g,d)}return{buffer:f,lead:(o*s-l)/e,gain:Math.min(3,.14/h)}}var It=84,Js=i=>i.name==="ExpertPlus"?"Expert+":i.name,_b={Standard:"Standard",OneSaber:"One saber",NoArrows:"No arrows","90Degree":"90\xB0","360Degree":"360\xB0",Lawless:"Lawless",Legacy:"Legacy"},_f=i=>_b[i]||i,Zs=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")}`,w0=i=>String(i).replace(/\B(?=(\d{3})+$)/g," ");function nn(i,t,e,n,s,r,{size:a=52,on:o=!1,align:l="left",color:c=Pe}={}){let h=i.measure(e,a,800,we),u=l==="right"?n-h:l==="center"?n-h/2:n;return o&&i.rect(u-18,s-a*.86,h+36,a*1.12,Pe),i.text(e,u,s,{size:a,weight:800,face:we,color:o?$i:c}),i.area(t,u-18,s-a*.92,h+36,a*1.24,r),h}function ys(i,t,e,n,s,r,a,o,{on:l=!1,size:c=38}={}){l?i.rect(n,s,r,a,Pe):(i.c.strokeStyle=Pe,i.c.lineWidth=5,i.c.strokeRect(n+2.5,s+2.5,r-5,a-5)),i.text(e,n+r/2,s+a/2+c*.35,{size:c,weight:800,face:we,align:"center",color:l?$i:Pe,max:r-24}),i.area(t,n,s,r,a,o)}var Mb=(i,t)=>(e,n)=>{if(e.save(),t){let s=Math.max(n/t.width,n/t.height);e.drawImage(t,(n-t.width*s)/2,(n-t.height*s)/2,t.width*s,t.height*s)}else{e.fillStyle="#8d867b",e.fillRect(0,0,n,n),e.fillStyle=Pe,e.textAlign="center";let s=i.title.trim().slice(0,2);e.font=`800 ${n*.62}px "Big Shoulders Stencil", ${we}`,e.fillText(s,n/2,n*.71,n*.86)}e.restore()},bb=(i,t)=>jc(t.cover,()=>i.refresh())||Qc(t.hash);function Sb(i,t,e,n,s,r,a){let o=Math.max(1,t*1.5);i.c.fillStyle=a;for(let l=0;l<Math.round(o);l++)i.c.fillRect(e+l*s/o,n,Math.max(3,Math.min(8,s/o*.42)),r)}function wb(i,t){i.songs=t.list.slice(0,6).map(s=>{let r=bb(i,s);return{id:`song-${s.hash}`,title:s.title,by:s.mapper,img:r,on:t.song?.hash===s.hash,act:()=>t.pick(s),paint:Mb(s,r)}});let e=It,n=905;for(let[s,r]of[["top","Top rated"],["new","New"],["picked","Curated"],["saved","Downloaded"]])e+=nn(i,`tab-${s}`,r,e,n,()=>t.setTab(s),{on:t.tab===s&&!t.query})+58;if(t.query?nn(i,"unsearch",`\u201C${t.query.slice(0,16)}\u201D \xD7`.replace(/[“”]/g,'"'),e,n,()=>t.search(""),{on:!0}):nn(i,"search","Search",e,n,()=>t.openKeys()),t.pages>1||t.page>0){let s=(r,a,o,l)=>{let{c}=i;c.strokeStyle=l?Pe:"#a39b8e",c.lineWidth=11,c.beginPath(),c.moveTo(a-12*o,n-46),c.lineTo(a+12*o,n-20),c.lineTo(a-12*o,n+6),c.stroke(),l&&i.area(r,a-40,n-60,80,80,()=>t.turn(o))};s("page-up",Jt-It-178,-1,t.page>0),i.text(String(t.page+1),Jt-It-98,n,{size:56,weight:800,face:we,align:"center"}),s("page-down",Jt-It-18,1,t.page+1<t.pages)}}function E0(i,t){if(wb(i,t),nn(i,"settings","Settings",Jt-It,124,()=>t.show("settings"),{align:"right"}),t.message){i.title(t.message,It,190,1300,420,3,[120,100,84]),t.retry&&nn(i,"retry","Try again",It,660,t.retry,{size:84,color:qs});return}if(!t.song){t.busy&&i.text("Loading songs",It,300,{size:110,weight:800,face:we});return}let e=t.song,n=1210,r=74+i.title(e.title,It-4,74,n-It-70,430,2,[300,250,210,176,150,128])+66;e.artist&&(i.text(e.artist,It,r,{size:62,max:n-It-70}),r+=66),i.text(`Mapped by ${e.mapper}`,It,r,{size:46,color:xs,max:n-It-70}),r+=62,i.text(`${Zs(e.length)}, ${Math.round(e.bpm)} bpm`,It,r,{size:46,color:xs}),t.tab==="saved"&&!t.query&&nn(i,"delete","Delete",It+420,r,()=>t.forget(e),{size:46,color:qs});let a=n,o=Jt-It-a,l=196,c=[...new Set(e.diffs.map(d=>d.mode))];if(c.length>1){let d=a;for(let g of c.slice(0,4))d+=nn(i,`mode-${g}`,_f(g),d,l+44,()=>t.setMode(g),{size:44,on:g===t.mode})+44;l+=84}let h=e.diffs.filter(d=>d.mode===t.mode),u=Math.min(96,(690-l)/Math.max(1,h.length));h.forEach((d,g)=>{let y=t.diff===d,p=l+g*u,m=y?$i:Pe;y&&i.rect(a-18,p,o+36,u-6,Pe),i.text(Js(d),a,p+u*.66,{size:Math.min(64,u*.72),weight:800,face:we,color:m}),d.nps&&(Sb(i,d.nps,a+230,p+u*.24,o-370,u*.42,y?$i:"#7d766b"),i.text(`${d.nps.toFixed(1)}/s`,a+o,p+u*.62,{size:Math.min(42,u*.5),align:"right",color:m})),i.area(`diff-${g}`,a-18,p,o+36,u-6,()=>t.setDiff(d))});let f=t.diff&&qc(e,t.diff);f&&i.text(`Best ${w0(f.score)}, ${(f.percent*100).toFixed(1)}%${f.full?", full combo":""}`,a,745,{size:40,color:xs}),t.load?(i.text(t.load.text,a,800,{size:46}),i.rect(a,816,o,10,"#a39b8e"),t.load.part>0&&i.rect(a,816,o*t.load.part,10,qs)):t.diff&&t.canPlay&&nn(i,"watch","Watch it played",a,806,()=>t.play({watch:!0}),{size:52})}function T0(i,t){nn(i,"settings","Songs",Jt-It,124,()=>t.show("songs"),{align:"right"}),i.text("Settings",It,130,{size:110,weight:800,face:we});let e=it,n=(h,u,f,d,g=0)=>y=>{e[h]=+Math.min(d,Math.max(f,e[h]+u*y)).toFixed(g),t.changed(h)},s=(h,u)=>f=>{e[h]=u[(u.indexOf(e[h])+f+u.length)%u.length],t.changed(h)},r=h=>`${Math.round(h*100)}%`,a=(h,u)=>`${h>0?"+":""}${h}${u}`,o=[["Music",r(e.music),n("music",.05,0,1,2)],["Hit volume",r(e.hits),n("hits",.05,0,1,2)],["Hit sound",$s[e.hit]||$s.slice,s("hit",e.hitName?Object.keys($s):["slice","snap","spark"])],["Hit sounds play",{auto:"Automatic",beat:"On the beat",cut:"On the cut"}[e.hitTiming],s("hitTiming",["auto","beat","cut"])],["Sound delay",a(e.audioOffset," ms"),n("audioOffset",5,-200,400)],null,["Frame rate",`${e.rate}`,s("rate",t.rates)],["Sharpness",r(e.sharp),s("sharp",[.8,.9,1,1.1,1.2,1.3,1.4])]],l=[["Saber tilt",`${e.angle}\xB0`,n("angle",1,-60,90)],["Saber turn",`${e.toeIn}\xB0`,n("toeIn",1,-30,30)],["Saber reach",a(e.reach," cm"),n("reach",1,-15,20)],["Vibration",r(e.buzz),n("buzz",.1,0,1,1)],["Height",e.height?`${e.height.toFixed(2)} m`:`Automatic${t.measured?`, ${t.measured.toFixed(2)} m`:""}`,h=>{e.height=+Math.min(2.4,Math.max(1,(e.height||t.measured||1.8)+h*.01)).toFixed(2),t.changed("height")}],["Place",{hall:"Quarry",shore:"Pier"}[e.look],s("look",["hall","shore"])],["Lights",e.arena==="moving"?"Follow the song":"Still",s("arena",["moving","still"])],["No fail",e.noFail?"On":"Off",s("noFail",[!1,!0])],["Left-handed charts",e.mirror?"On":"Off",s("mirror",[!1,!0])]],c=(h,u,f,d)=>h.forEach((g,y)=>{let p=206+y*104;if(!g){nn(i,"sync","Set the delay by tapping along",u,p+54,()=>t.show("sync"),{size:48,color:qs});return}i.text(g[0],u,p+54,{size:42});let m=76,_=u+f-440;ys(i,`${d}${y}-`,"-",_,p,m,m,()=>g[2](-1),{size:60}),i.text(g[1],_+220,p+54,{size:38,align:"center",max:270}),ys(i,`${d}${y}+`,"+",_+440-m,p,m,m,()=>g[2](1),{size:60})});c(o,It,850,"l"),c(l,1e3,Jt-It-1e3,"r"),nn(i,"defaults","Reset all",It,$e-66,()=>t.resetSettings(),{size:52}),e.height&&nn(i,"autoheight","Measure my height",Jt-It,$e-66,()=>{e.height=0,t.changed("height")},{size:52,align:"right"})}var Eb=["1234567890","qwertyuiop","asdfghjkl","zxcvbnm"];function A0(i,t){i.text(t.typed||"Song, artist, mapper or key",It,170,{size:104,weight:800,face:we,color:t.typed?Pe:"#857d71",max:Jt-It*2-420}),i.rect(It,196,Jt-It*2-380,9,Pe),nn(i,"cancel","Cancel",Jt-It,170,()=>t.show("songs"),{size:76,align:"right"}),Eb.forEach((n,s)=>{let a=(Jt-n.length*174+12)/2;[...n].forEach((o,l)=>ys(i,`k-${o}`,o,a+l*174,262+s*156,162,142,()=>t.key(o),{size:84}))});let e=886;ys(i,"k-back","Delete",It,e,330,142,()=>t.key("back"),{size:72}),ys(i,"k-space","Space",It+350,e,860,142,()=>t.key(" "),{size:72}),ys(i,"k-go","Search",It+1230,e,Jt-It*2-1230,142,()=>t.search(t.typed),{size:72,on:!0})}function R0(i,t){let e=t.song,n=i.title(e.title,It-4,90,Jt-It*2,500,2,[330,280,230,190,150]);i.text(`${Js(t.diff)}, ${Zs(Math.max(0,t.t))} of ${Zs(e.length)}`,It,90+n+80,{size:66,color:xs}),t.waiting||(nn(i,"again","Start over",It,960,()=>t.again(),{size:120}),nn(i,"quit","Leave",It+640,960,()=>t.leave(),{size:120}))}function C0(i,t){let e=t.result,n=t.song;i.text(e.failed?"Failed":e.rank,It-10,e.failed?380:446,{size:e.failed?300:480,weight:800,face:we,color:e.failed?Pe:qs}),i.text(w0(e.score),It,640,{size:170,weight:800,face:we}),i.text(`${(e.percent*100).toFixed(1)}%${e.newBest?", new best":""}`,It,730,{size:66});let s=860,r=i.title(n.title,s-4,84,Jt-s-It,230,2,[170,140,112,96]);i.text(Js(t.diff),s,84+r+62,{size:54,color:xs});let a=[["Cut",`${e.cut} of ${e.total}`],["Longest combo",e.full?`${e.maxCombo}, no breaks`:String(e.maxCombo)],["Missed",String(e.miss)],["Bad cuts",String(e.bad)]];if(e.bomb&&a.push(["Bombs hit",String(e.bomb)]),a.forEach(([o,l],c)=>{let h=480+c*66;i.text(o,s,h,{size:44,color:xs}),i.text(l,s+325,h,{size:44})}),e.swingN){let l=(c,h,u,f)=>{i.text(c,1450,f,{size:32,color:xs}),i.text(`${h.toFixed(1)} of ${u}`,Jt-It,f,{size:32,align:"right"}),i.rect(1450,f+16,Jt-It-1450,16,"#a39b8e"),i.rect(1450,f+16,(Jt-It-1450)*h/u,16,Pe)};l("Wind-up",e.pre*70,70,480),l("Follow-through",e.post*30,30,584),l("Center",e.acc,15,688)}if(e.timeN>20){let o=Math.round(e.early*1e3);i.text(o===0?"On average you cut right on the beat":`On average you cut ${Math.abs(o)} ms ${o<0?"before":"after"} the beat`,It,860,{size:46})}nn(i,"songs","Songs",It,1040,()=>t.leave(),{size:120})}function P0(i,t){let e=t.sync;i.text("Sound delay",It,170,{size:150,weight:800,face:we}),i.text("Pull the trigger on every tick you hear.",It,262,{size:52}),i.text(`${it.audioOffset>0?"+":""}${it.audioOffset} ms`,It,580,{size:320,weight:800,face:we});let n=e.taps.length;for(let s=0;s<16;s++)i.rect(It+s*60,660,s<n?26:8,70,Pe);e.result!==null&&i.text(e.result,It,830,{size:52,color:qs}),ys(i,"s-","-",1300,400,150,150,()=>t.nudge(-5),{size:110}),ys(i,"s+","+",1480,400,150,150,()=>t.nudge(5),{size:110}),nn(i,"done","Done",It,1040,()=>t.show("settings"),{size:120})}var I0=.47,Zr=new ee,Mf=new wn,ro=new I,ao=new I,bf=new I,Sf=new I,th=class{constructor(t){this.block={kind:"note",dot:!1,chain:!1,c:1,id:0,pos:[0,0,0],rot:[0,0,0,1]},this.list=[],this.act=null,this.gone=0,this.was=[new Float64Array(6),new Float64Array(6)],this.sphere=new ei(new I,I0*.68),this.canvas=document.createElement("canvas"),this.canvas.width=512,this.canvas.height=112,this.tex=new Ni(this.canvas),this.tex.colorSpace=Dn,this.word=new Lt(new ze(.72,.1575),new kt({transparent:!0,depthWrite:!1,uniforms:{map:{value:this.tex}},vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`precision highp float; varying vec2 vU; uniform sampler2D map; void main(){ float k = texture2D(map, vU).a; gl_FragColor = vec4(vec3(2.4), k); ${ce} }`})),this.word.renderOrder=6,this.word.visible=!1,t.add(this.word)}hide(){this.list.length=0,this.act=null,this.word.visible=!1}letter(t){if(t===this.label)return;this.label=t;let e=this.canvas.getContext("2d");e.clearRect(0,0,512,112),e.font='800 96px "Big Shoulders Stencil"',e.textAlign="center",e.fillText(t,256,88),this.tex.needsUpdate=!0}frame(t,e,n){if(this.gone>0){if(this.gone-=n,this.list.length=0,this.word.visible=!1,this.gone<=0){this.gone=0;let c=this.taken;this.taken=null,c?.()}return null}if(this.act=t?.[1]||null,this.word.visible=!!t,this.list.length=t?1:0,!t)return null;this.list[0]=this.block,this.letter(t[0]);let s=this.block,r=!!e.session;s.c=r?e.pointer.hand:1;let a=s.c?1:-1,o=e.now;e.phone?e.phone.offerSpot(s,o):r?(s.pos[0]=.8*a,s.pos[1]=Math.max(.75,e.head[1]*.66)+Math.sin(o*1.3)*.012,s.pos[2]=-1.05):(s.pos[0]=1.98,s.pos[1]=1.16+Math.sin(o*1.3)*.012,s.pos[2]=-2.2),e.phone?Mf.set(.1,-.22+Math.sin(o*.7)*.05,0,"YXZ"):Mf.set(r?-.35:.06,-Math.atan2(s.pos[0],-s.pos[2])*(r?.9:.55)+Math.sin(o*.7)*.05,0,"YXZ"),Zr.setFromEuler(Mf),s.rot[0]=Zr.x,s.rot[1]=Zr.y,s.rot[2]=Zr.z,s.rot[3]=Zr.w,this.sphere.center.set(...s.pos),this.word.position.set(s.pos[0],s.pos[1]+(r?.36:e.phone?-.42:-.36),s.pos[2]),e.phone?this.word.quaternion.identity():this.word.quaternion.copy(Zr);let l=null;for(let c=0;c<2;c++){let h=e.poses[c],u=this.was[c];if(r&&e.live[c]&&n>0){ro.set(h[0],h[1],h[2]),ao.set(h[3],h[4],h[5]).sub(ro),bf.copy(this.sphere.center).sub(ro);let f=Math.min(1,Math.max(0,bf.dot(ao)/ao.lengthSq())),d=bf.addScaledVector(ao,-f).length();Sf.set(h[0]-u[0],h[1]-u[1],h[2]-u[2]).multiplyScalar(1-f).addScaledVector(ro.set(h[3]-u[3],h[4]-u[4],h[5]-u[5]),f).divideScalar(n);let g=Sf.length();if(d<I0*.42&&g>3&&g<60){let y=Sf.clone().divideScalar(g),p=ao.clone().normalize().cross(y).normalize();l={nx:p.x,ny:p.y,nz:p.z,side:0,dx:y.x,dy:y.y,dz:y.z,speed:g,hand:c}}}u.set(h)}return l}take(){this.taken=this.act,this.act=null,this.gone=.28}meet(t){if(!this.list.length||this.gone)return null;let e=t.intersectSphere(this.sphere,ro.clone());return e?{point:e,dist:e.distanceTo(t.origin)}:null}};var Ks=Math.PI/180,Jr={x:.8,y:.45,z:.7},L0=.6,Ab=1.2*Ks,wf=9,Ef=14,D0=9,Rb=new ee(-Math.SQRT1_2,0,0,Math.SQRT1_2),oo=new I(0,0,1),N0=new wn,ai=new ee,Me=new ee,De=new I,lo=(i,t,e)=>Math.min(e,Math.max(t,i)),Af=()=>(screen.orientation?.angle??window.orientation??0)*Ks;async function O0(){let i=window.DeviceOrientationEvent;if(!i)return!1;if(typeof i.requestPermission!="function")return!0;try{return await i.requestPermission()==="granted"}catch{return!1}}var eh=class{constructor(){this.q=new ee,this.rate=new I,this.at=-1,this.past=[],this.over=0,this.side=0,this.home={yaw:0,tilt:0,p:new I,q:new ee},this.lean=new Ft,this.pos=new I,this.vel=new I,this.seen={p:new I,v:new I,at:-1e9,ok:!1},this.weight=0,this.want=new I,this.gain=4,this.onTurn=t=>this.turn(t)}start(){window.addEventListener("deviceorientation",this.onTurn)}stop(){window.removeEventListener("deviceorientation",this.onTurn),this.at=-1}get live(){return this.at>0}turn(t){if(t.alpha===null||t.beta===null)return;N0.set(t.beta*Ks,t.alpha*Ks,-t.gamma*Ks,"YXZ"),ai.setFromEuler(N0).multiply(Rb).multiply(Me.setFromAxisAngle(oo,this.over-Af()));let e=t.timeStamp,n=(e-this.at)/1e3;if(this.at>0&&n>.002&&n<.1){Me.copy(this.q).invert().multiply(ai),Me.w<0&&Me.set(-Me.x,-Me.y,-Me.z,-Me.w);let r=2/n;De.set(Me.x*r,Me.y*r,Me.z*r),De.length()>D0&&De.setLength(D0),this.rate.lerp(De,1-Math.exp(-n/.022))}else(n>.1||this.at<0)&&this.rate.set(0,0,0);if(n===0)return;this.q.copy(ai);let s=this.at<0;this.at=e,this.past.push([e,ai.clone()]),this.past.length>40&&this.past.shift(),s&&this.centre()}was(t,e){let n=this.past,s=n.length-1;for(;s>0&&n[s-1][0]>t;)s--;if(s<=0)return e.copy(n.length?n[0][1]:this.q);let[r,a]=[n[s-1],n[s]];return e.copy(r[1]).slerp(a[1],lo((t-r[0])/(a[0]-r[0]||1),0,1))}centre(){De.set(0,1,0).applyQuaternion(ai.copy(this.q).multiply(Me.setFromAxisAngle(oo,this.side)).invert());let t=Math.hypot(De.x,De.y)>.35?-Math.round(Math.atan2(De.x,De.y)/(Math.PI/2)):0;Math.abs(t)===2?(this.over=this.over?0:Math.PI,Me.setFromAxisAngle(oo,Math.PI),this.q.multiply(Me),this.past.length=0):this.side=(this.side+t*(Math.PI/2))%(2*Math.PI),ai.copy(this.q).multiply(Me.setFromAxisAngle(oo,this.side)),De.set(0,0,-1).applyQuaternion(ai);let e=Math.hypot(De.x,De.z),n=new I(0,1,0).applyQuaternion(ai);this.home.yaw=e>.35?Math.atan2(-De.x,-De.z):Math.atan2(-n.x*Math.sign(-De.y),-n.z*Math.sign(-De.y)),this.home.tilt=lo(Math.asin(lo(De.y,-1,1)),-80*Ks,60*Ks),this.home.p.copy(this.seen.p),this.home.q.copy(ai),this.lean.set(0,0)}place(t,e,n,s){this.seen.ok=n,n&&(this.seen.p.set(t[0],t[1],t[2]),this.seen.v.set(e[0],e[1],e[2]),this.seen.at=s)}frame(t,e,n,s){let r=(t-this.seen.at)/1e3,a=this.seen.ok&&r<.25;this.weight=lo(this.weight+(a?e/.8:-e/1.2),0,1);let o=this.weight*this.weight*(3-2*this.weight);if(!this.live||!s)this.want.set(0,0,0);else if(!n){ai.copy(this.q).multiply(Me.setFromAxisAngle(oo,this.side)),Me.copy(this.home.q).invert().multiply(ai);let h=Me.w<0?-1:1,u=Math.hypot(Me.x,Me.y,Me.z),f=u>1e-6?2*Math.atan2(u,Me.w*h)*h/u:0,[d,g]=[Me.x*f,Me.y*f];this.lean.x+=(d-this.lean.x)*(e/Ef),this.lean.y+=(g-this.lean.y)*(e/Ef),co.set(U0(g-this.lean.y)*s*L0,-U0(d-this.lean.x)*s*L0,0),a&&this.home.p.lerp(this.seen.p,e/Ef),F0.copy(this.seen.v).multiplyScalar(lo(r,0,.09)).add(this.seen.p).sub(this.home.p).applyAxisAngle(De.set(0,1,0),-this.home.yaw).multiplyScalar(this.gain*o),co.add(F0),this.want.set(Tf(co.x,Jr.x),Tf(co.y,Jr.y),Tf(co.z,Jr.z))}let l=Math.max(1,Math.ceil(e/.008)),c=e/l;for(let h=0;h<l;h++)De.copy(this.want).sub(this.pos).multiplyScalar(wf*wf).addScaledVector(this.vel,-2*wf),this.vel.addScaledVector(De,c),this.pos.addScaledVector(this.vel,c)}},co=new I,F0=new I,U0=i=>Math.sign(i)*Math.max(0,Math.abs(i)-Ab),Tf=(i,t)=>t*Math.tanh(i/t);var js={size:1.24,tall:{kx:1,ky:1.28},wide:{kx:1.12,ky:1.14}},Qs=1.38,B0=-.9,Rf=4*.6-.02,Cb=1.62,Pb=270;function z0(i,t,e={top:0,right:0,bottom:0,left:0}){let n=t>i,{kx:s,ky:r}=n?js.tall:js.wide,a=(Cb-.58)*r+.58,o=Math.max(e.bottom,8),l=Math.min(Pb,i/(Rf*s),n?t/(a*1.7):(t-o-6)/a),c=n?Math.min(t*.63,t-o-a*l/2-20):(t-o+4)/2,h=n?t*.3:t*.24;return{kx:s,ky:r,px:l,at:c,back:n?4.4:3.1,high:Qs+(c-h)/l}}var Ib=240,k0=38,H0=new ee,Lb=new te,nh=class{constructor(t){this.motion=t,this.on=!1,this.busy=!1,this.took=0,this.angle=null}async open(){if(this.on)return!0;if(!navigator.mediaDevices?.getUserMedia)return!1;let t;try{t=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:"environment"},width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}}})}catch{return!1}let e=t.getVideoTracks()[0];if(e.getSettings?.().facingMode==="user")return e.stop(),!1;this.stream=t;let n=this.video=document.createElement("video");return n.muted=!0,n.playsInline=!0,n.setAttribute("playsinline",""),n.srcObject=t,e.addEventListener("ended",()=>this.close()),n.play().catch(()=>{}),this.worker=new Worker(new URL("track-worker.js",document.baseURI)),this.worker.onmessage=s=>this.heard(s.data),this.worker.onerror=()=>this.close(),this.on=!0,this.next(),!0}close(){this.on=!1,this.busy=!1,this.stream?.getTracks().forEach(t=>t.stop()),this.worker?.terminate(),this.stream=this.worker=this.video=null,this.motion.seen.ok=!1}next(){if(!this.on)return;let t=this.video;t.requestVideoFrameCallback?t.requestVideoFrameCallback((e,n)=>{this.take(n.captureTime??e-k0),this.next()}):setTimeout(()=>{this.take(performance.now()-k0),this.next()},33)}async take(t){let e=this.video;if(!e?.videoWidth||this.busy||!this.motion.live||document.hidden)return;this.busy=!0;let n=Ib/Math.max(e.videoWidth,e.videoHeight),s=Math.round(e.videoWidth*n/8)*8,r=Math.round(e.videoHeight*n/8)*8;this.motion.was(t,H0);let a=Lb.makeRotationFromQuaternion(H0).elements,o=new Float64Array([a[0],-a[4],-a[8],a[1],-a[5],-a[9],a[2],-a[6],-a[10]]),l={w:s,h:r,R:o,t},c=Af();this.angle!==null&&c!==this.angle&&this.worker.postMessage({stop:!0}),this.angle=c;try{typeof OffscreenCanvas<"u"?(l.img=await createImageBitmap(e),this.on&&this.worker.postMessage(l,[l.img])):(this.c||=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),(this.c.canvas.width!==s||this.c.canvas.height!==r)&&(this.c.canvas.width=s,this.c.canvas.height=r),this.c.drawImage(e,0,0,s,r),l.px=this.c.getImageData(0,0,s,r).data,this.worker.postMessage(l,[l.px.buffer]))}catch{this.busy=!1}}heard(t){this.busy=!1,this.took+=(t.ms-this.took)*.1,this.last=t,this.motion.place(t.p,t.v,t.ok,t.t)}};var Db=.47*js.size,Nb=.16,Fb=.13,Ub=.065,Ob=60,ih=2.4,Bb=.9,zb=.6,V0=.64,kb=.62,Hb=14,Cf=34,Pf=.35,If=i=>xc(i,ih,50),_s=new Float64Array(3),Ms={x:0,y:0,z:0},Lf={x:0,y:0,z:0},Vb=new Float64Array([0,-50,0]),sh=class{constructor(t){this.id=t,this.x=[],this.y=[],this.t=[],this.down=!0,this.color=-1,this.only=-1}add(t,e,n){this.x.push(t),this.y.push(e),this.t.push(n),this.x.length>90&&(this.x.splice(0,30),this.y.splice(0,30),this.t.splice(0,30),this.seen=Math.max(0,(this.seen||0)-30))}},rh=class extends Ur{constructor(t,e,n){super(t,e),this.view=n,this.fingers=[]}reset(t){super.reset(t),this.runs=[],this.fingers=[]}step(t,e,n,s){this.headNow=n;for(let a of this.fingers){for(let o=Math.max(1,a.seen||1);o<a.x.length;o++)this.segment(a,o);a.seen=a.x.length}let r=0;for(let a of this.runs)this.follow(a,t)||(this.runs[r++]=a);this.runs.length=r,this.fingers=this.fingers.filter(a=>a.down||a.seen<a.x.length),super.step(t,Gb,n,s);for(let a of this.active)this.spread(a);for(let a of this.events)(a.type==="cut"||a.type==="bad"||a.type==="bomb")&&this.spread(a.o)}spread(t){let{kx:e,ky:n}=this.view;t.turnQ?(Nn(_s,t.turnQ,t.pos[0],t.pos[1],t.pos[2]),Vs(t.pos,t.turnQ,_s[0]*e,_s[1],_s[2])):t.pos[0]*=e,t.pos[1]=Qs+(t.pos[1]-Qs)*n}stepWalls(t,e){super.stepWalls(t,e,this.view.head||Vb)}expects(t,e){return this.onGlass(t,e,Ai)?this.fingers.some(n=>{let s=n.x.length-1;if(s<1||!n.down||e-n.t[s]>.05)return!1;let r=s-1;for(;r>0&&n.t[s]-n.t[r]<.03;)r--;let a=n.x[s]-n.x[r],o=n.y[s]-n.y[r],l=Math.hypot(a,o);if(l/Math.max(.004,n.t[s]-n.t[r])<ih*Ai.size)return!1;let c=Ai.x-n.x[s],h=Ai.y-n.y[s],u=(c*a+h*o)/l;return u>0&&u<Ai.size*3&&Math.abs(c*o-h*a)/l<Ai.size*.5}):!1}onGlass(t,e,n){return ka(t,e,this.jump.half,this.jump.njs,this.headNow,this.lift),this.spread(t),this.view.point(t.pos[0],t.pos[1],t.pos[2],Ms),Ms.z<.15?!1:(Vs(_s,t.rot,0,-.235,0),this.view.point(t.pos[0]+_s[0],t.pos[1]+_s[1],t.pos[2]+_s[2],Lf),n.x=Ms.x,n.y=Ms.y,n.far=Ms.z,n.dir=Math.atan2(Lf.y-Ms.y,Lf.x-Ms.x),n.size=Db*this.view.scale(Ms.z),!0)}segment(t,e){let n=t.x[e-1],s=t.y[e-1],r=t.x[e],a=t.y[e],o=Math.hypot(r-n,a-s);if(o<.5)return;let l=t.t[e-1],c=t.t[e],h=e-1;for(;h>0&&c-t.t[h]<.035&&Math.hypot(r-t.x[h],a-t.y[h])<60;)h--;let u=Math.atan2(a-t.y[h],r-t.x[h]),f=Math.hypot(r-t.x[h],a-t.y[h])/Math.max(.004,c-t.t[h]),d=[];for(let g of this.active){if(g.state!==1||c<g.t-Nb||l>g.t+Fb)continue;let y=(l+c)/2,p=null;if(!this.onGlass(g,g.t,bs))continue;let m=Math.min(y,g.t+.04);for(let _ of[m,g.t]){if(_===m?!this.onGlass(g,_,Ai):_-m<.02)continue;let{x,y:M,size:T,dir:b}=_===m?Ai:bs,v=Math.max(0,Math.min(1,((x-n)*(r-n)+(M-s)*(a-s))/(o*o))),S=Math.hypot(n+(r-n)*v-x,s+(a-s)*v-M),C=g.kind==="bomb"?T*.36:Math.max(T*(g.kind==="link"?.75:kb),Cf);if(S<=C&&(!p||S<p.d)&&(p={o:g,u:v,d:S,t:l+(c-l)*v,size:T,dir:b,x,y:M,px:n+(r-n)*v,py:s+(a-s)*v}),g.kind==="bomb")break}p&&d.push(p)}d.length>1&&d.sort((g,y)=>g.o.t-y.o.t||g.u-y.u);for(let g of d)this.cut(t,e,g,u,f)}cut(t,e,n,s,r){let{o:a}=n;if(a.state!==1)return;let o=n.t-a.t;if(a.kind==="bomb"){if(Math.abs(o)>.06)return;a.state=4,this.tally.bomb++,this.break(-.15),this.emit("bomb",a,a.c);return}let l=Math.max(n.size,Cf*1.3);if(r<ih*l*(a.kind==="link"?.5:1))return;let c=Math.abs((s-n.dir)*Da)%360;c>180&&(c=360-c);let h=t.only<0||t.only===a.c;if(!(h&&(a.dot||a.kind==="link"||c<=Ob))){if(a.kind==="link"||Math.abs(o)>Ub||n.d>n.size*.4)return;a.state=4,this.tally.bad++,this.maxScore+=ps(a)*this.maxMeter.hit(),this.break(-.1),this.info(this.emit("bad",a,a.c),t,e,n,s).why=h?"direction":"color";return}a.state=4;let f=this.meter.hit();this.combo++,this.maxCombo=Math.max(this.maxCombo,this.combo),this.energy=Math.min(1,this.energy+(a.kind==="link"?.002:.01)),this.tally.cut++,this.tally.early+=o,this.tally.timeN++;let d=ps(a)*this.maxMeter.hit();t.color=a.c;let g=this.info(this.emit("cut",a,a.c),t,e,n,s);g.mult=f;let y=this.before(t,e,n,s),p=this.rooms(n,s);if(g.power=If(r/l),g.centre=1,a.kind==="link"){this.score+=20*f,this.maxScore+=d;let v=this.emit("score",a,a.c);v.points=v.max=20,v.pre=v.post=v.acc=1;return}let m=-Math.sin(s),_=Math.cos(s),x=Math.max(0,e-1),M=v=>Math.abs((v.x-t.x[x])*m+(v.y-t.y[x])*_)/l;this.onGlass(a,Math.max(a.t,Math.min(n.t,a.t+.04)),bs)||(bs.x=1e9);let T=Math.min(M(n),M(bs));g.centre=1-Math.min(1,T/V0),this.onGlass(a,Math.max(a.t,n.t),bs);let b=Math.max(0,(n.x-n.px)*Math.cos(s)+(n.y-n.py)*Math.sin(s),Math.min(l*1.2,(bs.x-n.px)*Math.cos(s)+(bs.y-n.py)*Math.sin(s)));this.runs.push({f:t,o:a,i:e,way:s,size:l,mult:f,most:d,t:n.t,dist:T,ran:y,ahead:b,rooms:p,quick:Math.max(0,r/l-6)*.04,pre:0,post:0,at:n.u})}swinging(t,e){let n=0;if(!this.onGlass(t,e,Ai))return 0;for(let s of this.fingers)n=Math.max(n,If(this.pace(s,e)/Math.max(Ai.size,Cf*1.3)));return n}harder(t,e){let n=this.runs.find(s=>s.o===t);return!n||e-n.t>.12?0:n.top=Math.max(n.top||0,If(this.pace(n.f,e)/n.size))}goesOn(t,e){let n=this.runs.find(s=>s.o===t);return!n||n.post>.7||n.f.down&&this.pace(n.f,e)>ih*n.size*.6}pace(t,e){let n=t.x.length-1;if(n<1||!t.down||e-t.t[n]>.05)return 0;let s=n-1;for(;s>0&&t.t[n]-t.t[s]<.03;)s--;return Math.hypot(t.x[n]-t.x[s],t.y[n]-t.y[s])/Math.max(.004,t.t[n]-t.t[s])}rooms(t,e){let{w:n,h:s}=this.view,r=(a,o)=>Math.max(12,Math.min(Math.abs(a)<1e-6?1e9:((a>0?n:0)-t.x)/a,Math.abs(o)<1e-6?1e9:((o>0?s:0)-t.y)/o)-Hb);return[r(-Math.cos(e),-Math.sin(e)),r(Math.cos(e),Math.sin(e))]}before(t,e,n,s){let r=Math.hypot(t.x[e]-t.x[e-1],t.y[e]-t.y[e-1])*n.u;for(let a=e-1;a>0&&!(n.t-t.t[a-1]>Pf);a--){let o=t.x[a]-t.x[a-1],l=t.y[a]-t.y[a-1],c=o*Math.cos(s)+l*Math.sin(s);if(c<-1.5)break;r+=Math.max(0,c)}return r}follow(t,e){let{f:n}=t,s=0,r=!n.down;for(let a=t.i;a<n.x.length;a++){if(a<1)continue;let o=n.x[a]-n.x[a-1],l=n.y[a]-n.y[a-1],c=(o*Math.cos(t.way)+l*Math.sin(t.way))*(a===t.i?1-t.at:1);if(c<-1.5||n.t[a]-t.t>Pf){r=!0;break}s+=Math.max(0,c)}return t.pre=Math.min(1,(t.ran+Math.min(s,t.ahead))/Math.min(Bb*t.size,t.rooms[0])+t.quick),t.post=Math.min(1,Math.max(0,s-t.ahead)/Math.min(zb*t.size,t.rooms[1])),t.post<1&&!r&&e-t.t<Pf?!1:(this.finishRun(t),!0)}finishRun(t){let{o:e}=t,n=Math.min(1,t.dist/V0),s=ku(e,t.pre,t.post,n*.3);this.score+=s*t.mult,this.maxScore+=t.most;let r=this.tally;r.accSum+=15*(1-n),r.accN++,!e.arcTail&&!e.arcHead&&!e.chain&&(r.preSum+=t.pre,r.postSum+=t.post,r.swingN++);let a=this.emit("score",e,e.c);a.points=s,a.max=ps(e),a.pre=t.pre,a.post=t.post,a.acc=1-n}finish(){for(let t of this.runs)this.finishRun(t);this.runs=[],super.finish()}info(t,e,n,s,r){let a=this.view.plane(s.x,s.y,r);t.nx=a.nx,t.ny=a.ny,t.nz=a.nz,t.dx=a.dx,t.dy=a.dy,t.dz=a.dz;let o=-Math.sin(r),l=Math.cos(r);return t.side=((s.x-e.x[n])*o+(s.y-e.y[n])*l)/s.size*.47,t.speed=8,t.late=s.t-t.o.t,t}},Gb=[null,null],bs={x:0,y:0,far:0,dir:0,size:0},Ai={x:0,y:0,far:0,dir:0,size:0};var G0=900,Wb=.12,Xb=7,ah=class{constructor(t){let e=this.geo=new se,n=(s,r)=>{let a=new Ge(new Float32Array(G0*r),r).setUsage(tn);return e.setAttribute(s,a),a};this.p=n("position",3),this.e=n("edge",2),this.c=n("tint",3),this.mesh=new Lt(e,new kt({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"attribute vec2 edge; attribute vec3 tint; varying vec2 vE; varying vec3 vC; void main(){ vE = edge; vC = tint; gl_Position = vec4(position, 1.0); }",fragmentShader:`precision mediump float; varying vec2 vE; varying vec3 vC;
        void main(){ float d = abs(vE.x); float core = smoothstep(0.62, 0.34, d); gl_FragColor = vec4(mix(vC, vec3(1.0), core), smoothstep(1.0, 0.72, d) * (1.0 - vE.y * vE.y)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=30,t.add(this.mesh),this.list=[]}frame(t,e,n,s){let r=0,a=(o,l,c,h,u)=>{this.p.setXYZ(r,o/n*2-1,1-l/s*2,0),this.e.setXY(r,c,h),this.c.setXYZ(r,u.r,u.g,u.b),r++};for(let o of t){let{px:l,py:c,pt:h}=o,u=o.color<0?qb:Ye[o.color],f=l.length,d=null;for(let g=f-1;g>=0;g--){let y=(e-h[g])/1e3/Wb,p=Math.max(0,g-1),m=Math.min(f-1,g+1),_=-(c[m]-c[p]),x=l[m]-l[p],M=Math.hypot(_,x);if(M<.01)continue;let T=Xb*Math.max(0,1-y)/M;_*=T,x*=T;let b=[l[g]+_,c[g]+x,l[g]-_,c[g]-x,Math.min(1,Math.max(0,y))];if(d&&r+6<=G0&&(a(d[0],d[1],1,d[4],u),a(d[2],d[3],-1,d[4],u),a(b[0],b[1],1,b[4],u),a(b[0],b[1],1,b[4],u),a(d[2],d[3],-1,d[4],u),a(b[2],b[3],-1,b[4],u)),d=b,y>1)break}}this.geo.setDrawRange(0,r),this.mesh.visible=r>0,r&&(this.p.needsUpdate=this.e.needsUpdate=this.c.needsUpdate=!0)}},qb=new Rt("#ffffff");var W0=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1,X0=()=>navigator.standalone===!0||matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches,q0=()=>W0()&&!X0();function Y0(){W0()||X0()||document.fullscreenElement||document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{})}function $0(){document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}var yt=(i,t,...e)=>{let n=document.createElement(i);return t&&(n.className=t),n.append(...e.filter(s=>s!=null)),n},Re=(i,t,e="")=>{let n=yt("button",`word ${e}`,i);return n.type="button",n.onclick=t,n},Z0=i=>String(i).replace(/\B(?=(\d{3})+$)/g," "),Df=i=>({...i,mode:`${i.mode}/touch`}),oh=class{constructor(t,e){this.app=t,this.phone=e,this.slab=yt("main","slab"),this.slab.id="slab",this.bar=yt("div","ingame",Re("Pause",()=>t.pause()),this.centre=Re("Center",()=>e.centre())),document.body.append(this.slab,this.bar),xf.ok=!0,this.key=""}free(){let t=this.slab.getBoundingClientRect(),{w:e,h:n,edge:s,left:r,top:a}=this.phone,o=t.right-r,l=t.bottom-a;return this.phone.tall?{x:0,y:l,w:e,h:n-l-s.bottom/2}:{x:o,y:0,w:e-o-s.right,h:n-s.bottom/2}}paint(){this.queued||(this.queued=!0,queueMicrotask(()=>{this.queued=!1,this.draw()}))}draw(){let{app:t}=this,e=t.state==="playing"||t.state==="loading"||t.state==="paused"&&t.waiting>0;if(document.body.classList.toggle("out",e),this.centre.hidden=it.move==="still",e)return;let n=this.asking?"ask":t.state==="paused"?"pause":t.state==="results"?"results":t.view==="keys"?"songs":t.view;n!==this.view&&(this.slab.replaceChildren(),this.view=n,this.key="",this.slab.dataset.view=n),n==="ask"?this.askDraw():this[n]()}songs(){let{app:t,slab:e}=this;if(!e.firstChild){this.find=yt("input","find"),Object.assign(this.find,{type:"search",placeholder:"Search songs",enterKeyHint:"search",autocomplete:"off",spellcheck:!1}),this.find.setAttribute("aria-label","Search Beat Saver");let a=()=>{this.find.value.trim()!==t.query&&t.search(this.find.value)};this.find.onkeydown=o=>{o.key==="Enter"&&(o.preventDefault(),this.find.blur())},this.find.onblur=a,this.tabs=yt("nav","tabs"),this.list=yt("div","list"),this.list.onscroll=()=>{this.list.scrollTop+this.list.clientHeight>this.list.scrollHeight-160&&this.fetchMore()},this.foot=yt("div","foot"),e.append(yt("div","top",this.find,q0()?Re("Full screen",()=>t.show("home")):null,Re("Settings",()=>t.show("settings"))),this.tabs,this.list,this.foot)}document.activeElement!==this.find&&(this.find.value=t.query),this.tabs.replaceChildren(...[["top","Top rated"],["new","New"],["picked","Curated"],["saved","Downloaded"]].map(([a,o])=>Re(o,()=>t.setTab(a),t.tab===a&&!t.query?"on":"")));let n=`${t.tab}|${t.query}`;n!==this.key&&(this.key=n,this.all=[],this.list.scrollTop=0),t.page===0&&!t.busy&&(this.all[0]?.hash!==t.list[0]?.hash||t.tab==="saved")&&(this.all=[]);for(let a of t.list)this.all.some(o=>o.hash===a.hash)||this.all.push(a);let s=this.all.map(a=>this.row(a));t.message?s.push(yt("p","say",t.message,t.retry?Re("Try again",t.retry,"red"):null)):t.busy&&!this.all.length&&s.push(yt("p","say","Loading songs"));let r=this.list.scrollTop;this.list.replaceChildren(...s),this.list.scrollTop=r,this.list.scrollHeight<this.list.clientHeight+160&&this.fetchMore(),this.paintFoot()}fetchMore(){let{app:t}=this;t.busy||t.message||t.page+1>=t.pages||t.turn(1)}row(t){let{app:e}=this,n=yt("canvas","pic"),s=n.width=n.height=168,r=jc(t.cover,()=>this.paint())||Qc(t.hash),a=n.getContext("2d");if(r){let l=Math.max(s/r.width,s/r.height);a.drawImage(r,(s-r.width*l)/2,(s-r.height*l)/2,r.width*l,r.height*l)}else a.fillStyle="#8d867b",a.fillRect(0,0,s,s),a.fillStyle="#1b1917",a.textAlign="center",a.font=`800 ${s*.6}px "Big Shoulders Stencil", "Sofia Sans Extra Condensed"`,a.fillText(t.title.trim().slice(0,2),s/2,s*.7,s*.86);let o=yt("button",`song${e.song?.hash===t.hash?" on":""}`,n,yt("span","names",yt("b","",t.title),yt("span","",`${t.artist?`${t.artist}, `:""}mapped by ${t.mapper}`)),yt("span","len",Zs(t.length)));return o.type="button",o.onclick=()=>e.pick(t),o}paintFoot(){let{app:t,foot:e}=this,n=t.song;if(!n||t.message){e.replaceChildren();return}if(t.load){let a=yt("i");a.style.width=`${Math.round((t.load.part||0)*100)}%`,e.replaceChildren(yt("p","load",t.load.text,yt("span","bar",a)));return}let s=[...new Set(n.diffs.map(a=>a.mode))],r=t.diff&&qc(n,Df(t.diff));e.replaceChildren(...[s.length>1?yt("nav","tabs small",...s.map(a=>Re(_f(a),()=>t.setMode(a),a===t.mode?"on":""))):null,yt("nav","diffs",...n.diffs.filter(a=>a.mode===t.mode).map(a=>{let o=Re(Js(a),()=>t.setDiff(a),t.diff===a?"on":"");return a.nps&&o.append(yt("small","",`${a.nps.toFixed(1)}/s`)),o})),r?yt("p","best",`Best ${Z0(r.score)}, ${(r.percent*100).toFixed(1)}%${r.full?", full combo":""}`):null,t.tab==="saved"&&!t.query?Re("Delete",()=>t.forget(n),"red"):null].filter(Boolean))}ask(){return new Promise(t=>{this.asking=t,this.draw()})}askDraw(){let{app:t,phone:e,slab:n}=this;if(n.firstChild)return;let s=()=>{let o=this.asking;this.asking=null,o()},r=yt("p","say2",it.move==="camera"?"Tilt or move the phone to look around the track and to get past walls. The camera\u2019s pictures stay on your phone.":"Tilt the phone to look around the track and to get past walls."),a=yt("nav","acts",Re("Play",()=>{a.querySelectorAll("button").forEach(o=>{o.disabled=!0}),e.allow().then(o=>{if(o){s();return}r.textContent="Your phone didn\u2019t share its motion sensors, so the view stays still. To change that, reload the page and allow motion when it asks.",a.replaceChildren(Re("Play",s,"big"))})},"big"),Re("Keep the view still",()=>{it.move="still",t.changed("move"),s()},"big"));n.append(yt("h1","","Hold it straight"),r,a)}pause(){let{app:t,slab:e}=this;e.firstChild||e.append(yt("h1","",t.song.title),yt("p","dim",`${Js(t.diff)}, ${Zs(Math.max(0,t.t))} of ${Zs(t.song.length)}`),yt("nav","acts",Re("Start over",()=>t.again()),Re("Songs",()=>t.leave())))}results(){let{app:t,slab:e}=this;if(e.firstChild)return;let n=t.result,s=(a,o)=>yt("p","line",yt("span","",a),yt("b","",o)),r=n.timeN>20?Math.round(n.early*1e3):0;e.append(yt("div","score",yt("h1",n.failed?"red":"red rank",n.failed?"Failed":n.rank),yt("div","",yt("b","sum",Z0(n.score)),yt("p","",`${(n.percent*100).toFixed(1)}%${n.newBest?", new best":""}`))),yt("h2","",t.song.title),yt("p","dim",Js(t.diff)),yt("div","lines",s("Cut",`${n.cut} of ${n.total}`),s("Longest combo",n.maxCombo),s("Missed",n.miss),s("Wrong way",n.bad),...n.swingN?[s("Run-up",`${(n.pre*70).toFixed(0)} of 70`),s("Follow-through",`${(n.post*30).toFixed(0)} of 30`),s("Center",`${n.acc.toFixed(0)} of 15`)]:[]),...Math.abs(r)>=12?[yt("p","dim",`On average you cut ${Math.abs(r)} ms ${r<0?"before":"after"} the beat`)]:[],yt("nav","acts",Re("Songs",()=>t.leave())))}home(){let{app:t,slab:e}=this;e.firstChild||e.append(yt("div","top",yt("h1","","Full screen"),Re("Songs",()=>t.show("songs"))),yt("p","say2","Safari only gives web pages the whole screen when they\u2019re opened from the Home Screen."),yt("ol","steps",yt("li","","Tap ",yt("b","","Share")," in Safari. On newer iPhones it\u2019s behind the \xB7\xB7\xB7 button."),yt("li","","Pick ",yt("b","","Add to Home Screen"),"."),yt("li","","Open Kerf from there.")),yt("p","say2","Songs you downloaded here have to be downloaded again there."))}settings(){let{app:t,slab:e,phone:n}=this,s=e.querySelector(".rows")?.scrollTop||0,r=(c,h,u,f,d=2)=>g=>{it[c]=+Math.min(f,Math.max(u,it[c]+h*g)).toFixed(d),t.changed(c)},a=(c,h=!1,u=!0)=>()=>{it[c]=it[c]===h?u:h,t.changed(c)},o=c=>`${Math.round(c*100)}%`,l=(c,h,u,f)=>yt("div","row",yt("span","",c),f?yt("span","set",Re("\u2212",()=>u(-1),"key"),yt("b","",h),Re("+",()=>u(1),"key")):Re(h,u,"val"));e.replaceChildren(yt("div","top",yt("h1","","Settings"),Re("Songs",()=>t.show("songs"))),yt("div","rows",l("Music",o(it.music),r("music",.05,0,1),!0),l("Hit volume",o(it.hits),r("hits",.05,0,1),!0),l("Hit sound",it.hit==="own"?it.hitName||"Your own":$s[it.hit],()=>{let c=it.hitName?Object.keys($s):["slice","snap","spark"];it.hit=c[(c.indexOf(it.hit)+1)%c.length],t.changed("hit")}),yt("div","row",this.hitRow()),l("Sound delay",`${it.audioOffset>0?"+":""}${it.audioOffset} ms`,r("audioOffset",5,-200,400,0),!0),yt("div","row",Re("Set the delay by tapping along",()=>t.show("sync"),"red")),l("Phone motion",{still:"Off",tilt:"Tilt",camera:"Tilt and camera"}[it.move],()=>{it.move={still:"tilt",tilt:"camera",camera:"still"}[it.move],t.changed("move"),n.setMove()}),l("Fingers",it.fingers==="any"?"Any color":"Left red, right blue",a("fingers","any","sides")),...n.canTick?[l("Vibration",it.buzz>0?"On":"Off",()=>{it.buzz=it.buzz>0?0:1,t.changed("buzz")})]:[],l("Place",{hall:"Quarry",shore:"Pier"}[it.look],a("look","hall","shore")),l("Lights",it.arena==="moving"?"Follow the song":"Still",a("arena","moving","still")),l("No fail",it.noFail?"On":"Off",a("noFail")),l("Left-handed charts",it.mirror?"On":"Off",a("mirror")),yt("div","row",this.fileRow()))),e.querySelector(".rows").scrollTop=s}hitRow(){let t=yt("input");Object.assign(t,{type:"file",accept:"audio/*,.wav,.mp3,.ogg,.m4a,.flac"});let e=yt("label","word red","Use your own hit sound",t);return t.onchange=async()=>{let n=t.files[0];if(!n)return;let s=await this.app.openHit(n);s&&(e.firstChild.textContent=s)},e}fileRow(){let t=yt("input");return Object.assign(t,{type:"file",accept:".zip,application/zip"}),t.onchange=async()=>{let e=t.files[0];e&&this.app.openFile(new Uint8Array(await e.arrayBuffer()),e.name.replace(/\.zip$/i,""))},yt("label","word","Open a chart file",t)}sync(){let{app:t,slab:e}=this,{sync:n}=t;if(!e.firstChild){this.ticks=yt("div","ticks"),this.ms=yt("b","sum"),this.told=yt("p","say2");let s=yt("button","pad","Tap on every tick");s.type="button",s.addEventListener("touchstart",r=>{r.preventDefault(),t.audio.wake(),t.tap(r.timeStamp)},{passive:!1}),e.append(yt("div","top",yt("h1","","Sound delay"),Re("Done",()=>t.show("settings"))),this.ms,this.ticks,this.told,s)}this.ms.textContent=`${it.audioOffset} ms`,this.ticks.replaceChildren(...Array.from({length:16},(s,r)=>yt("i",r<n.taps.length?"on":""))),this.told.textContent=n.result||""}};var Ss=null,J0=-1e9;function Yb(){let i=document.createElement("input");return i.type="checkbox","switch"in i?(i.setAttribute("switch",""),i.tabIndex=-1,Ss=document.createElement("label"),Ss.setAttribute("aria-hidden","true"),Ss.style.display="none",Ss.append(i),document.head.append(Ss),!0):!1}var K0=()=>!!navigator.vibrate||!!Ss||Yb();function j0(i){let t=performance.now();t-J0<45||(J0=t,navigator.vibrate?navigator.vibrate(i):Ss&&Ss.click())}var Ff=()=>navigator.maxTouchPoints>0&&matchMedia("(pointer: coarse)").matches&&!/OculusBrowser|Quest|PicoBrowser|Wolvic|VR/i.test(navigator.userAgent),$b=.95,Zb=.5,Jb=10,ws=new I,Kb=new I,Nf=new ee,jb=new I,Q0=new I(0,1,0),lh=document.createElement("div");lh.style.cssText="position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";function tg(){lh.isConnected||document.body.append(lh);let i=getComputedStyle(lh);return{top:parseFloat(i.paddingTop)||0,right:parseFloat(i.paddingRight)||0,bottom:parseFloat(i.paddingBottom)||0,left:parseFloat(i.paddingLeft)||0}}var ch=class{constructor(t,e){this.app=t,this.canvas=e,this.motion=new eh,this.eye=new nh(this.motion),this.trails=new ah(t.scene),this.fingers=new Map,this.eye3=new I,this.gone=[],this.turn=0,this.in=0,this.idle={x:0,y:0,set:!1},this.head=null,this.canTick=K0(),this.screens=new oh(t,this),t.panel.group.visible=!1;let n=()=>this.screens.paint();this.panel={hover:null,get visible(){return!document.body.classList.contains("out")},set visible(s){n()},refresh:n,draw(){},setLook(){},over(){},meet(){return null},find(){return null},set screen(s){}},document.body.classList.add("phone"),this.bind(),this.slow=0,this.sharp=Math.min(2,window.devicePixelRatio)}bind(){let t=this.canvas,e=(r,a)=>{r.preventDefault();let o=performance.now(),l=Math.abs(o-r.timeStamp)<400?r.timeStamp:o;for(let c of r.changedTouches)a(c,l)},n={passive:!1};t.addEventListener("touchstart",r=>e(r,(a,o)=>{let l=new sh(a.identifier);l.px=[],l.py=[],l.pt=[],this.fingers.set(a.identifier,l),this.paintFinger(l,a.clientX),this.touch(l,a.clientX-this.left,a.clientY-this.top,o)}),n),t.addEventListener("touchmove",r=>e(r,(a,o)=>{let l=this.fingers.get(a.identifier);l&&this.touch(l,a.clientX-this.left,a.clientY-this.top,o)}),n);let s=r=>e(r,(a,o)=>{let l=this.fingers.get(a.identifier);l&&(this.fingers.delete(a.identifier),l.down=!1,this.gone.push(l),r.type==="touchend"&&(this.app.audio.wake().catch(()=>{}),Math.max(...l.px.map((h,u)=>Math.hypot(h-l.px[0],l.py[u]-l.py[0])))<Jb&&o-l.pt[0]<400&&this.tap(l.px[0],l.py[0],o)))});t.addEventListener("touchend",s,n),t.addEventListener("touchcancel",s,n);for(let r of["gesturestart","gesturechange"])document.addEventListener(r,a=>a.preventDefault());document.addEventListener("visibilitychange",()=>{!document.hidden&&this.app.state==="playing"&&this.stayAwake()})}paintFinger(t,e){if(it.fingers!=="sides"){t.only=-1;return}let n=null;for(let s of this.fingers.values())s!==t&&s.only>=0&&(n=s);t.only=n?1-n.only:e<this.w/2?0:1,t.color=t.only}touch(t,e,n,s){let{app:r}=this,a=t.px.length-1;if(a>=0&&Math.hypot(e-t.px[a],n-t.py[a])>.25*Math.max(4,s-t.pt[a])&&(t.fast=performance.now()),t.px.push(e),t.py.push(n),t.pt.push(s),t.px.length>60&&(t.px.splice(0,20),t.py.splice(0,20),t.pt.splice(0,20)),r.state==="playing"&&!r.watching){let o=r.game,l=r.audio.songTime(s);o.fingers.includes(t)||(t.x=[],t.y=[],t.t=[],t.seen=0,o.fingers.push(t)),t.add(e,n,t.t.length?Math.max(t.t[t.t.length-1]+1e-4,l):l)}else this.slice(t)}slice(t){let{offer:e}=this.app,n=t.px.length;if(n<2||!e.act||!e.list.length)return;this.point(...e.block.pos,Sn);let s=this.scale(Sn.z)*.3,r=n-1,a=t.px[r-1],o=t.py[r-1],l=t.px[r]-a,c=t.py[r]-o,h=Math.hypot(l,c);if(h<2)return;let u=Math.min(1,Math.max(0,((Sn.x-a)*l+(Sn.y-o)*c)/(h*h))),f=h/Math.max(1,t.pt[r]-t.pt[r-1]);if(Math.hypot(a+l*u-Sn.x,o+c*u-Sn.y)>s||f<.25)return;let d=Math.atan2(c,l),g=this.plane(Sn.x,Sn.y,d),y=((Sn.x-a)*-Math.sin(d)+(Sn.y-o)*Math.cos(d))/this.scale(Sn.z);t.color=e.block.c,this.app.takeOffer({...g,side:y,speed:8,hand:e.block.c})}tap(t,e,n){let{app:s}=this;if(s.state!=="playing"){if(s.view==="sync"){s.tap(n);return}!s.offer.act||!s.offer.list.length||(this.point(...s.offer.block.pos,Sn),Math.hypot(Sn.x-t,Sn.y-e)<this.scale(Sn.z)*.3&&s.takeOffer())}}point(t,e,n,s){let{camera:r}=this.app;ws.set(t,e,n).applyMatrix4(r.matrixWorldInverse);let a=this.focal/Math.max(.01,-ws.z);return s.x=this.cx+ws.x*a,s.y=this.cy-ws.y*a,s.z=-ws.z,s}scale(t){return this.focal/Math.max(.05,t)}plane(t,e,n){let{camera:s}=this.app,r=ws.set(Math.cos(n),-Math.sin(n),0).applyQuaternion(s.quaternion),a=Kb.set((t-this.cx)/this.focal,(this.cy-e)/this.focal,-1).applyQuaternion(s.quaternion),o=r.y*a.z-r.z*a.y,l=r.z*a.x-r.x*a.z,c=r.x*a.y-r.y*a.x,h=new I(-Math.sin(n),-Math.cos(n),0).applyQuaternion(s.quaternion),u=(o*h.x+l*h.y+c*h.z<0?-1:1)/Math.hypot(o,l,c);return{nx:o*u,ny:l*u,nz:c*u,dx:r.x,dy:r.y,dz:r.z}}resize(){let{app:t,motion:e}=this,n=this.canvas.getBoundingClientRect(),s=this.w=Math.round(n.width)||window.innerWidth,r=this.h=Math.round(n.height)||window.innerHeight;this.left=n.left,this.top=n.top;let a=this.edge=tg(),o=window.visualViewport,l=document.activeElement?.tagName==="INPUT";this.covered=o&&!l&&Math.abs(o.scale-1)<.02?Math.max(0,Math.round(n.bottom-o.offsetTop-o.height)):0,a.bottom=Math.max(a.bottom,this.covered),document.body.style.setProperty("--covered",`${this.covered}px`),t.renderer.setPixelRatio(this.sharp),t.renderer.setSize(s,r,!1);let c=r>s;this.tall!==void 0&&c!==this.tall&&setTimeout(()=>e.live&&e.centre(),350),this.tall=c,Object.assign(this,z0(s,r,a)),t.notes.size=t.debris.size.value=js.size;for(let u of[t.walls.mesh,t.arcs])this.fit(u);document.body.classList.toggle("tall",c);let{in:h}=this;this.in=1,this.frustum(0,0,0),this.numbers(),this.in=h,this.idle.set=!1}watch(){let t=this.canvas.getBoundingClientRect(),e=Math.abs(t.width-this.w)<1&&Math.abs(t.height-this.h)<1&&Math.abs(t.left-this.left)<1&&Math.abs(t.top-this.top)<1;if(this.beat=(this.beat||0)+1,e&&this.beat%20===0){let n=tg();e=n.left===this.edge.left&&n.right===this.edge.right&&n.top===this.edge.top&&(this.covered||n.bottom===this.edge.bottom);let s=window.visualViewport;s&&document.activeElement?.tagName!=="INPUT"&&Math.abs(s.scale-1)<.02&&Math.abs(Math.max(0,t.bottom-s.offsetTop-s.height)-this.covered)>1&&(e=!1)}e||this.resize()}fit(t){t.scale.set(this.kx,this.ky,1),t.position.y=Qs*(1-this.ky)}frustum(t,e,n){let s=this.app.camera,r=this.back+n;if(this.eye3.set(t,this.high+e,B0+r),this.focal=this.px*r,this.cx=this.w/2+t*this.px,this.cy=this.at-(this.eye3.y-Qs)*this.px,this.in<1){let a=this.in*this.in*(3-2*this.in);this.cx+=(this.idle.x-this.cx)*(1-a),this.cy+=(this.idle.y-this.cy)*(1-a),this.eye3.y+=(1.5-this.eye3.y)*(1-a)}s.aspect=this.w/this.h,s.fov=2*Math.atan(this.h/2/this.focal)/Xe,s.setViewOffset(this.w,this.h,this.w/2-this.cx,this.h/2-this.cy,this.w,this.h)}numbers(){let{w:t,h:e,focal:n,eye3:s}=this,r=7.5,a=r/n,o=this.edge,l=(c,h,u)=>[s.x+(c-this.cx)*a,s.y-(h-this.cy)*a,s.z-r,0,u*a];if(this.tall){let c=Math.max(o.top,8)+92;this.app.hud.stand({combo:l(t*.27,c,46),word:l(t*.27,c+21,20),mult:l(t*.73,c,46),pct:l(t*.73,c+21,20),bar:l(t/2,c+40,t*.68)})}else{let c=(t-Rf*this.kx*this.px)/2,h=(Math.max(o.left,8)+c)/2,u=t-(Math.max(o.right,8)+c)/2,f=e*.36;this.app.hud.stand({combo:l(h,f,46),word:l(h,f+21,20),mult:l(u,f,46),pct:l(u,f+21,20),bar:l(h,f+38,Math.min(96,c*.7))})}}camera(t,e){let{app:n,motion:s}=this;this.watch();let r=n.camera,a=performance.now(),o=!1;for(let f of this.fingers.values())f.fast&&a-f.fast<130&&(o=!0);s.frame(t,e,o,it.move==="still"?0:this.back);let l=n.state==="playing"||n.state==="paused"&&n.waiting>0;if(this.in=Math.min(1,Math.max(0,this.in+(l?e:-e)/.6)),!l){let f=this.screens.free(),d=this.idle.set?1-Math.exp(-e*10):1;this.idle.x+=(f.x+f.w/2-this.idle.x)*d,this.idle.y+=(f.y+f.h*.4-this.idle.y)*d,this.idle.set=!0}let c=n.chart?.turns&&n.state==="playing"?n.game.active.find(f=>f.state===1&&f.kind!=="bomb"):null,h=l?c?-(c.turn||0)*Xe:this.turn:0;this.turn+=(h-this.turn)*(1-Math.exp(-e*7));let u=ws.copy(s.pos).multiplyScalar(this.in);this.frustum(u.x,Math.max(.4-this.high,u.y),u.z),this.head=it.move!=="still"&&s.live?jb.set(u.x*$b/Jr.x,1.68+u.y*Zb/Jr.y,0).applyAxisAngle(Q0,this.turn).toArray():null,Nf.setFromAxisAngle(Q0,this.turn),r.position.copy(ws.copy(this.eye3).applyQuaternion(Nf)),r.quaternion.copy(Nf),r.updateMatrixWorld(!0),this.trails.frame([...this.fingers.values(),...this.gone],a,this.w,this.h),this.gone=this.gone.filter(f=>a-f.pt[f.pt.length-1]<160),n.state==="playing"&&this.pace(e)}pace(t){this.slow+=((t>.0215?1:0)-this.slow)*.02,!(this.slow<.35||this.sharp<=1||this.app.t<1)&&(this.slow=0,this.sharp=Math.max(1,this.sharp-.25),this.app.renderer.setPixelRatio(this.sharp),this.app.renderer.setSize(this.w,this.h,!1))}offerSpot(t,e){let n=this.screens.free(),s=2.3,r=this.app.camera,a=s/this.focal,o=Math.min(n.w*.5,n.h*.52,170),l=.47*js.size*this.focal/o,c=l/s;t.pos[0]=r.position.x+(n.x+n.w/2-this.cx)*a*c,t.pos[1]=r.position.y-(n.y+n.h*.43-this.cy)*a*c+Math.sin(e*1.3)*.012,t.pos[2]=r.position.z-l}async ready(){Y0();try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}it.move!=="still"&&!this.motion.live&&await this.screens.ask(),this.carryOn()}allow(){let t=this.motion.live||O0(),e=it.move==="camera"?this.eye.open():null;return this.app.audio.wake().catch(()=>{}),Promise.all([t,e]).then(async([n,s])=>{if(n&&!this.motion.live){this.motion.start();for(let a=0;a<25&&!this.motion.live;a++)await new Promise(o=>setTimeout(o,20))}let r=this.motion.live?s===!1?"tilt":it.move:"still";return r!==it.move&&(it.move=r,this.app.changed("move")),this.motion.live})}setMove(){it.move==="still"?this.eye.close():this.allow()}carryOn(){this.motion.live&&this.motion.centre(),it.move==="camera"&&this.motion.live?this.eye.open():this.eye.close(),this.stayAwake(),this.screens.paint()}rest(){$0(),this.eye.close(),this.lock?.release().catch(()=>{}),this.lock=null}drop(){for(let t of this.fingers.values())t.down=!1;this.fingers.clear(),this.gone=[],this.rest()}centre(){this.motion.centre(),this.buzz(12)}async stayAwake(){try{this.lock=await navigator.wakeLock?.request("screen")}catch{}}buzz(t){it.buzz>0&&this.canTick&&j0(t)}game(t,e){t.turns=t.objects.some(n=>n.turn),this.turn=0;for(let n of this.fingers.values())n.x=[],n.y=[],n.t=[],n.seen=0;return new rh(t,e,this)}},Sn={x:0,y:0,z:0};var hh=new ss,Qb=.19,eg=i=>i.dx/(Math.hypot(i.dx,i.dy,i.dz)||1),Uf=.006,tS=1.8,dh=class{Bot=Wa;settings=it;constructor(t){this.renderer=new dc({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio)),this.renderer.setClearColor("#000"),this.renderer.getContext().depthRange(0,.5),this.renderer.xr.enabled=!0,this.renderer.xr.setReferenceSpaceType("local-floor"),this.scene=new pi,this.camera=new gn(66,1,.05,260),this.audio=new yc,this.audio.volume={music:it.music,hits:it.hits},this.audio.userOffset=it.audioOffset/1e3,this.mirror=new Ue,this.mirror.scale.y=-1,this.scene.add(this.mirror),this.stage=new Bc(this.scene,this.mirror,this.renderer),this.stage.moving=it.arena==="moving",this.notes=new wc(this.scene,this.mirror),this.debris=new Rc(this.scene,this.mirror),this.walls=new zc(this.scene),this.arcs=new kc(this.scene),this.sabers=new Lc(this.scene),this.hud=new Hc(this.scene),this.panel=new Wc(this.scene,this.renderer),Ff()||this.panel.setStone("quarry/stone.webp").catch(()=>{}),this.offer=new th(this.scene),this.phone=Ff()?new ch(this,t):null,this.phone&&(this.panel=this.phone.panel),this.setLook(),this.head=new Float64Array([0,1.7,0]),this.poses=[new Float64Array(6),new Float64Array(6)],this.live=[!1,!1],this.ups=[new I(0,1,0),new I(0,1,0)],this.pointer={hand:1,origin:new I,dir:new I,at:null},this.sources=[null,null],this.stick=0,this.heights=[],this.measured=0,this.rates=[72,90,120],this.state="menu",this.view="songs",this.tab="top",this.query="",this.typed="",this.page=0,this.pages=1,this.list=[],this.ringing=[],this.song=null,this.mode="Standard",this.diff=null,this.sync={taps:[],result:null,next:0,ticks:[]},this.stats={frames:0,slow:0,js:new Float32Array(4096),gap:new Float32Array(4096)},this.last=0,this.t=0,this.now=0,this.show("songs"),this.phone||this.bindPage(t),document.addEventListener("visibilitychange",()=>document.hidden?this.gone():this.back()),window.addEventListener("pagehide",()=>this.gone()),window.addEventListener("pageshow",e=>{e.persisted&&this.back()}),this.trips=0,this.keepPicture(t),this.resize(),window.addEventListener("resize",()=>this.resize()),this.broken=0,this.renderer.setAnimationLoop((e,n)=>{try{this.frame(e,n),this.broken=0}catch(s){this.broken++||console.error(s),this.broken===20&&this.game&&(this.leave(),this.message="That chart broke the game. Try another one.",this.panel.refresh())}}),this.fetchList(),this.loadHit()}resize(){let t=window.innerWidth,e=window.innerHeight;if(!this.renderer.xr.isPresenting){if(this.phone){this.phone.resize();return}this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.fov=_e(2*Math.atan(Math.max(1.15,2.1/this.camera.aspect)/2.1)/Xe,46,100),this.camera.updateProjectionMatrix()}}bindPage(t){let e=new Ft,n=new Fs,s=r=>{if(this.renderer.xr.isPresenting)return;e.set(r.clientX/window.innerWidth*2-1,1-r.clientY/window.innerHeight*2),n.setFromCamera(e,this.camera),this.aimed=this.offer.meet(n.ray);let a=this.aimed?this.offer:this.panel.find(this.panel.meet(n.ray.origin,n.ray.direction));this.panel.over(this.aimed?null:a),t.style.cursor=a?"pointer":"default"};t.addEventListener("pointermove",s),t.addEventListener("click",r=>{s(r),this.press()}),t.addEventListener("wheel",r=>{this.view==="songs"&&this.state==="menu"&&this.wheel(r.deltaY)},{passive:!0}),window.addEventListener("keydown",r=>{if(!(r.ctrlKey||r.metaKey||r.altKey||r.target!==document.body)){if(this.state==="playing"&&(r.key==="Escape"||r.key===" ")){r.preventDefault(),this.pause();return}if(this.state==="paused"&&(r.key==="Escape"||r.key===" ")){r.preventDefault(),this.resume();return}if(this.state==="menu"){if(this.view==="songs"&&/^[\p{L}\p{N}]$/u.test(r.key)&&(this.openKeys(),this.typed=""),this.view==="songs"&&r.key==="Enter"){r.preventDefault(),this.takeOffer();return}this.view==="keys"&&(r.key==="Backspace"?this.key("back"):r.key==="Enter"?this.search(this.typed):r.key==="Escape"?this.show("songs"):r.key.length===1&&this.key(r.key),r.key===" "&&r.preventDefault())}}})}wheel(t){let e=performance.now();e-(this.wheelAt||0)<350||(this.wheelAt=e,this.turn(t>0?1:-1))}async enter(){await this.audio.wake(),this.renderer.xr.setFramebufferScaleFactor(it.sharp);let t=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]});this.session=t,this.centred=!1,this.sharpAtStart=it.sharp,t.addEventListener("end",()=>{this.session=null,this.pause(),this.sabers.noRays(),this.sabers.hide(0),this.sabers.hide(1),this.live.fill(!1),setTimeout(()=>this.resize(),50),this.onSession?.(!1)}),t.addEventListener("visibilitychange",()=>{t.visibilityState!=="visible"&&this.pause()}),t.addEventListener("selectstart",e=>{e.inputSource.handedness!=="none"&&(this.pointer.hand=e.inputSource.handedness==="left"?0:1,this.tapAt=performance.now(),this.press())}),await this.renderer.xr.setSession(t),t.supportedFrameRates?.length&&(this.rates=[...t.supportedFrameRates].map(Math.round)),this.setRate(),this.baseSpace=this.renderer.xr.getReferenceSpace(),this.baseSpace.addEventListener?.("reset",()=>{this.centred=!1}),this.panel.refresh(),this.onSession?.(!0)}setRate(){let t=this.session;if(!t?.updateTargetFrameRate||!t.supportedFrameRates)return;let e=[...t.supportedFrameRates].map(Math.round),n=e.includes(it.rate)?it.rate:e.filter(s=>s<=it.rate).pop()||e[e.length-1];t.updateTargetFrameRate(n).catch(()=>{})}centre(t){let e=t.getViewerPose(this.baseSpace);if(!e)return;let{position:n,orientation:s}=e.transform,r=Math.atan2(2*(s.w*s.y+s.x*s.z),1-2*(s.y*s.y+s.x*s.x)),a=new XRRigidTransform({x:n.x,y:0,z:n.z},{x:0,y:Math.sin(r/2),z:0,w:Math.cos(r/2)});this.renderer.xr.setReferenceSpace(this.baseSpace.getOffsetReferenceSpace(a)),this.centred=!0}frame(t,e){let n=performance.now(),s=t;if(e){let o=e.predictedDisplayTime;s=o&&Math.abs(o-n)<120?o:t}else s=t+16;let r=_e((s-this.last)/1e3,0,.1);this.last=s,this.now=s/1e3,this.audio.tick(n),this.phone?.camera(s,r),e&&this.session&&this.readHands(e),this.state==="playing"?this.play1(s,r):this.menuFrame(r),de.time.value=this.now%3600,this.debris.frame(this.now%3600),this.stage.frame(this.t,r),!e&&!this.phone&&this.flatCamera(),this.panel.draw();let a=performance.now()-n;if(this.renderer.render(this.scene,this.camera),this.state==="playing"){let o=this.stats,l=o.frames++%4096;o.js[l]=a,o.draw=performance.now()-n,o.gap[l]=r*1e3}}flatCamera(){let t=this.camera,e=this.state==="playing"||this.state==="paused"&&this.waiting>0,n=e?1.95:1.36,s=e?2.05:0,r=this.flatZ===void 0?1:.12;this.flatZ=this.flatZ===void 0?s:this.flatZ+(s-this.flatZ)*r,this.flatY=this.flatY===void 0?n:this.flatY+(n-this.flatY)*r,t.position.set(e?0:.2,this.flatY,this.flatZ),t.rotation.set(e?-.13:0,0,0)}readHands(t){let e=this.renderer.xr;this.centred||this.centre(t);let n=e.getReferenceSpace(),s=t.getViewerPose(n);if(s){let a=s.transform.position;this.head[0]=a.x,this.head[1]=a.y,this.head[2]=a.z,this.state==="menu"&&a.y>.6&&(this.heights.push(a.y),this.heights.length>240&&this.heights.shift())}this.live[0]=this.live[1]=!1;let r=0;for(let a of this.session.inputSources){let o=a.handedness==="left"?0:a.handedness==="right"?1:-1;if(o<0||a.hand||!a.gripSpace)continue;this.sources[o]=a;let l=t.getPose(a.gripSpace,n);if(l&&(this.bladeFrom(o,l.transform),this.live[o]=!l.emulatedPosition||!0),o===this.pointer.hand&&l){let f=this.poses[o];this.pointer.origin.set(f[0],f[1],f[2]),this.pointer.dir.set(f[3]-f[0],f[4]-f[1],f[5]-f[2]).normalize()}let c=a.gamepad;if(!c)continue;let h=(c.buttons[4]?.pressed||c.buttons[5]?.pressed)??!1;h&&!a.menuWas&&(this.state==="playing"?this.pause():this.state==="paused"&&this.resume()),a.menuWas=h,Math.abs(c.axes[3]||0)>Math.abs(r)&&(r=c.axes[3]);let u=c.buttons[3]?.pressed;u&&!a.clickWas&&this.state!=="playing"&&(this.centred=!1),a.clickWas=u}this.state==="menu"&&this.view==="songs"&&(Math.abs(r)>.6&&this.stick===0&&(this.turn(r>0?1:-1),this.stick=1),Math.abs(r)<.3&&(this.stick=0))}bladeFrom(t,e){let{position:n,orientation:s}=e;uh.set(s.x,s.y,s.z,s.w);let r=t?1:-1;ng.set(-it.angle*Xe,r*it.toeIn*Xe,0,"YXZ"),uh.multiply(eS.setFromEuler(ng)),tr.set(0,0,-1).applyQuaternion(uh);let a=it.reach/100,o=this.poses[t];o[0]=n.x+tr.x*a,o[1]=n.y+tr.y*a,o[2]=n.z+tr.z*a,o[3]=o[0]+tr.x,o[4]=o[1]+tr.y,o[5]=o[2]+tr.z,this.ups[t].set(0,1,0).applyQuaternion(uh)}menuFrame(t){if(this.showOffer(t),this.session){for(let r=0;r<2;r++)this.live[r]?this.sabers.pose(r,this.poses[r],this.ups[r],this.now,!0):this.sabers.hide(r);hh.set(this.pointer.origin,this.pointer.dir);let e=this.offer.meet(hh),n=e||this.panel.meet(this.pointer.origin,this.pointer.dir),s=e?null:this.panel.find(n);!!e!=!!this.aimed&&e&&this.buzz(this.pointer.hand,.15,12),this.aimed=e,this.panel.over(s)&&this.buzz(this.pointer.hand,.15,12);for(let r=0;r<2;r++)this.sabers.ray(r,this.pointer.origin,this.pointer.dir,r===this.pointer.hand&&this.live[r]?n?n.dist:3:0,1);this.sabers.dot.visible=!!n,n&&this.sabers.dot.position.copy(n.point).addScaledVector(this.pointer.dir,-.004)}else this.sabers.noRays(),this.state!=="paused"&&(this.sabers.hide(0),this.sabers.hide(1));if(this.view==="sync"&&this.state==="menu"&&this.syncFrame(),this.waiting){if(this.audio.asleep){this.late=(this.late||0)+t,this.late>2.5&&(this.late=0,this.hold());return}this.late=0,this.waiting-=t,this.waiting<=0&&this.go()}}showOffer(t){let e=this.state==="menu"&&this.view==="songs"&&this.song&&this.diff&&!this.message&&!this.load,n=null;e?n=this.canPlay?["Play",()=>this.play()]:["Watch",()=>this.play({watch:!0})]:this.state==="paused"&&!this.waiting?n=["Resume",()=>this.resume()]:this.state==="results"&&(n=["Play again",()=>this.again()]);let s=this.offer.frame(n,this,t);this.notes.update(this.offer.list,this.now),s&&this.takeOffer(s)}takeOffer(t=null){let{offer:e}=this;if(!e.act||e.gone)return;this.audio.wake();let n=t||{nx:.94,ny:.34,nz:0,side:0,dx:.34,dy:-.94,dz:0,speed:7,hand:e.block.c};this.debris.split("arrow",e.block,n,this.now%3600,0),this.audio.hit(),this.buzz(n.hand,1,100),e.take()}press(){if(this.audio.wake(),this.state==="playing"){this.session||this.pause();return}if(this.session&&(hh.set(this.pointer.origin,this.pointer.dir),this.aimed=this.offer.meet(hh)),this.aimed){this.takeOffer();return}if(this.session){let e=this.panel.find(this.panel.meet(this.pointer.origin,this.pointer.dir));this.panel.over(e)}let t=this.panel.hover;if(this.view==="sync"&&this.state==="menu"&&(!t||t.id==="none")){this.tap(this.tapAt||performance.now());return}t&&(this.audio.sound("tap",{gain:.35}),this.buzz(this.pointer.hand,.4,20),t.act(),this.panel.refresh())}buzz(t,e,n){if(this.phone){e>.5&&this.phone.buzz(n>200?60:n>120?30:n<50?6:12);return}let s=this.sources[t]?.gamepad,r=e*it.buzz;if(!(!s||r<=0||!this.session))try{(s.hapticActuators?.[0]||s.vibrationActuator)?.pulse?.(Math.min(1,r),n)}catch{}}show(t){this.view=t,t==="sync"?this.startSync():this.sync.on&&(this.sync.on=!1),this.panel.screen=e=>({songs:E0,settings:T0,keys:A0,sync:P0,pause:R0,results:C0})[this.view](e,this),t==="settings"&&this.heights.length&&(this.measured=this.readHeight()),this.panel.refresh()}readHeight(){if(!this.heights.length)return 0;let t=[...this.heights].sort((e,n)=>e-n);return Math.round((t[Math.floor(t.length*.8)]+.1)*100)/100}setTab(t){this.tab=t,this.query="",this.page=0,this.view="songs",this.show("songs"),this.fetchList()}openKeys(){this.typed=this.query,this.show("keys")}key(t){this.typed=t==="back"?this.typed.slice(0,-1):(this.typed+t).slice(0,60),this.panel.refresh()}search(t){this.query=t.trim(),this.page=0,this.show("songs"),this.fetchList()}turn(t){let e=_e(this.page+t,0,Math.max(0,this.pages-1));e===this.page||this.busy||(this.page=e,this.fetchList())}async fetchList(){let t=this.ticket=(this.ticket||0)+1;this.busy=!0,this.message=null,this.retry=null,this.list=[],this.panel.refresh();try{let e;if(this.tab==="saved"&&!this.query){let n=await Ji.list();e={songs:n.slice(this.page*6,this.page*6+6),pages:Math.ceil(n.length/6)},n.length||(this.message="No downloaded charts yet")}else e=await v0(this.tab,this.query,this.page);if(t!==this.ticket)return;this.list=e.songs,this.pages=e.pages,!e.songs.length&&!this.message&&(this.message=`Nothing found for "${this.query}"`),e.songs.length&&!(this.phone&&this.page>0)&&!e.songs.some(n=>n.hash===this.song?.hash)&&this.pick(e.songs[0])}catch(e){if(t!==this.ticket)return;this.message=e.message,this.retry=()=>this.fetchList(),this.pages=this.page+1}this.busy=!1,this.panel.refresh()}pick(t){if(this.load)return;this.song=t;let e=t.diffs.map(n=>n.mode);e.includes(this.mode)||(this.mode=e.includes("Standard")?"Standard":e[0]),this.setMode(this.mode)}setMode(t){this.mode=t;let e=this.song.diffs.filter(s=>s.mode===t),n=this.wanted||"Hard";this.diff=e.find(s=>s.name===n)||e[Math.min(e.length-1,1)],this.panel.refresh()}setDiff(t){this.diff=t,this.wanted=t.name,this.panel.refresh()}async forget(t){await Ji.remove(t.hash),this.song=null,this.diff=null,this.fetchList()}get canPlay(){return!!this.session||this.vrReady||!!this.phone}changed(t){Zm(),this.audio.setVolume(it.music,it.hits),this.audio.userOffset=it.audioOffset/1e3,this.stage.moving=it.arena==="moving",t==="hits"&&this.audio.hit(),t==="hit"&&this.loadHit(!0),t==="buzz"&&(this.buzz(0,1,100),this.buzz(1,1,100)),t==="rate"&&this.setRate(),this.setLook(),this.panel.refresh()}setLook(){let t=it.look in ef?it.look:"hall";if(this.look!==t){this.look=t,this.mirror.visible=t==="hall";for(let e of[this.stage,this.notes,this.debris,this.walls,this.arcs,this.sabers,this.hud,this.panel])e.setLook(t);this.state==="menu"&&this.stage.idle(),this.panel.refresh()}}resetSettings(){Object.assign(it,Xc),this.changed("rate"),this.loadHit()}async openFile(t,e){await this.audio.wake();try{let n=await $r.open(t),s=n.info,r=await crypto.subtle.digest("SHA-1",t).then(l=>[...new Uint8Array(l)].map(c=>c.toString(16).padStart(2,"0")).join("")),a={id:"",hash:r,title:s.title||e,sub:s.sub,artist:s.artist,mapper:s.mapper||"unknown",bpm:s.bpm,length:0,cover:null,zip:null,diffs:s.diffs.map(l=>({mode:l.mode,name:l.name,label:l.label,njs:l.njs,notes:0,nps:0}))},o=0;for(let l of a.diffs){let c=n.chart(s.diffs.find(h=>h.mode===l.mode&&h.name===l.name));l.notes=c.counts.notes,o=Math.max(o,c.last),l.nps=c.last?c.counts.notes/c.last:0}return a.length=Math.round(o+3),this.packed={hash:r,pack:n},await yf(n,r),await Ji.add(a,t),this.tab="saved",this.query="",this.page=0,this.show("songs"),this.pick(a),await this.fetchList(),null}catch(n){return this.message=n.message,this.list=[],this.show("songs"),n.message}}async play({watch:t=!1,again:e=!1}={}){if(this.load)return;let{song:n,diff:s,trips:r}=this,a=(o,l=null)=>{this.load={text:o,part:l},this.panel.refresh()};try{if(a("Loading"),this.phone?await this.phone.ready():!t&&!this.session&&await this.enter(),await this.audio.wake(),this.packed?.hash!==n.hash){let c=await Ji.zip(n.hash);if(c)this.packed={hash:n.hash,pack:await $r.open(c)};else{let h=0;c=await x0(n.zip,(u,f)=>{let d=(u/1e6).toFixed(1);performance.now()-h<120||(h=performance.now(),a(f?`${d} of ${(f/1e6).toFixed(1)} MB`:`${d} MB`,f?u/f:null))}),a("Loading"),this.packed={hash:n.hash,pack:await $r.open(c)},await Ji.add(n,c)}this.buffer=null}let{pack:o}=this.packed,l=o.info.diffs.find(c=>c.mode===s.mode&&c.name===s.name);if(!l)throw new Error("This difficulty needs a mod that only runs in Beat Saber.");await yf(o,n.hash),this.buffer||(this.buffer=await this.audio.decode(o.audio())),this.watching=t,this.begin(o,l)}catch(o){if(this.load=null,this.phone&&this.trips>r&&!e){for(;document.hidden;)await new Promise(l=>setTimeout(l,200));if(this.song===n&&this.diff===s&&this.state==="menu"){this.play({watch:t,again:!0});return}}this.message=o.message,this.list=[],this.retry=()=>this.fetchList(),this.phone?.rest(),this.panel.refresh()}}begin(t,e){let n=t.chart(e,it.mirror&&!this.watching);this.chart=n;let s=bm(e),r=Mm(s,t.info.bpm,e.offset);this.height=it.height||this.readHeight()||1.8,this.watching&&(this.height=1.8);let a={njs:s,half:r,height:_e(this.height,1,2.4),noFail:it.noFail||this.watching};this.game=this.phone?this.phone.game(n,a):new Ur(n,a),this.bot=this.watching?new Wa(n,1.8):null,this.arcs.load(n,s),this.stage.start(n),this.oneHand=e.mode==="OneSaber"?n.objects.some(l=>l.c===0)?0:1:-1,this.failAt=0;let o=n.objects[0]?.t??0;this.from=Math.min(0,o-Math.max(2.6,r+1.6)),this.warm(),this.stats.frames=0,this.phone&&(document.hidden||this.audio.asleep)?(this.t=this.from,this.hud.show(!0),this.hold()):this.go()}warm(){let t=[];this.scene.traverse(e=>{e.visible||(t.push(e),e.visible=!0)}),this.renderer.compile(this.scene,this.camera),t.forEach(e=>{e.visible=!1})}go(){this.waiting=0,this.load=null,this.audio.userOffset=it.audioOffset/1e3,this.audio.play(this.buffer,this.from,.12),this.stage.seek(this.from),this.t=this.from,this.state="playing",this.panel.visible=!1,this.offer.hide(),this.sabers.noRays(),this.hud.show(!0),this.game.sabers.forEach(t=>t.reset()),this.renderer.xr.setFoveation(.6),this.soundT=-9,this.hitRate=0,this.ringing=[],document.body.classList.add("playing")}play1(t,e){let{game:n,audio:s}=this;if(this.phone&&s.stalled(performance.now())){this.pause(),s.rest();return}let r=s.songTime(t);if(r<this.t&&(r=Math.max(this.t,r)),this.t=r,this.bot){this.head.set(this.bot.head);for(let o=0;o<2;o++)this.poses[o].set(this.bot.pose(o,r)),this.live[o]=!0,this.ups[o].set(0,1,.01)}let a=[0,1].map(o=>this.live[o]&&this.oneHand!==1-o?this.poses[o]:null);n.step(r,a,this.head,t/1e3),this.failAt||this.hitSounds(r);for(let o of n.events)this.react(o,r);n.events.length=0,this.feel(r,t,a),this.notes.update(this.phone?n.active.filter(o=>o.pos[2]<(o.state===1?.35:.1)||o.turn):n.active,r),this.walls.update(n.walls),this.arcs.update(r,n.jump,this.head,n.lift,this.held),this.hud.frame(n,this.now);for(let o=0;o<2;o++)a[o]?this.sabers.pose(o,a[o],this.ups[o],this.now,!0):this.sabers.hide(o);this.failAt&&this.now>this.failAt?this.end(!0):!this.failAt&&n.done&&r>this.chart.last+tS&&this.end(!1)}hitSounds(t){let{game:e,audio:n}=this,s=[0,0],r=n.lead+Uf+.012;for(let o of e.active){if(o.kind==="bomb"||o.state!==1)continue;let l=o.t-t;l<Qb&&l>-.05&&o.kind==="note"&&(s[o.c]=Math.max(s[o.c],e.swinging(o,t))),!(it.hitTiming==="cut"||o.sounded===e||l>r||l<-.05)&&((this.phone?!e.expects(o,t):it.hitTiming==="auto"&&e.sabers[o.c].speed<3)||this.hitSound(o,n.ctxAt(o.t)-Uf,{power:e.swinging(o,t),centre:.8}))}for(let o=0;o<2;o++)n.air(o,n.lead<.07&&!this.noAir?s[o]:0,this.phone?0:e.sabers[o].tx[e.sabers[o].cur]*.4||0);let a=0;for(let o of this.ringing){let{o:l}=o,c=t-l.t;if(l.state===1){if(c>.07){o.hush(.03);continue}let h=e.swinging(l,t);Math.abs(h-o.power)>.05&&o.shape(h,.8,.012)}else{if(l.state!==4||c>.6)continue;if(e.goesOn(l,t)){let h=e.harder(l,t);h>o.power+.04&&o.shape(h,o.centre,.01)}else{o.hush(.045);continue}}this.ringing[a++]=o}this.ringing.length=a}hitSound(t,e,n){t.sounded=this.game;let s=t.kind==="link",r=9,a=!1;for(let h of this.game.active)h===t||h.kind!=="note"||(Math.abs(h.t-t.t)<.004?a=!0:h.t>t.t&&(r=Math.min(r,h.t-t.t)));Math.abs(t.t-this.soundT)<.004?a=!0:s||(this.since=Math.max(0,t.t-this.soundT),this.soundT=t.t,this.hitRate=Zp(this.hitRate,this.since));let o=_e(t.x*.35,-.5,.5),l=s?{gain:.34,until:.04,fade:.025}:$p(a,this.since,r,this.hitRate),c=this.audio.hit({at:e,pan:o,power:n.power,centre:n.centre,...l});c&&(c.o=t,this.ringing.push(c),n.type==="cut"&&c.sweep(o+eg(n)*.4))}loadHit(t=!1){let e=it.hit;return M0(e).then(n=>{it.hit===e&&(this.audio.hits.cut=n,t&&this.audio.hit())}).catch(n=>{console.warn(n.message)})}async openHit(t){this.audio.wake().catch(()=>{});try{return this.audio.hits.cut=[await b0(t)],it.hit="own",it.hitName=t.name.replace(/\.[a-z0-9]+$/i,"").slice(0,40),this.changed("own"),this.audio.hit(),null}catch(e){return e.message}}react(t,e){let{audio:n}=this,s=this.now%3600,r=()=>t.o.kind==="link"?"link":t.o.chain?"head":t.o.dot?"dot":"arrow";switch(t.type){case"cut":{this.debris.split(r(),t.o,t,s,this.game.jump.njs);let a=t.o.kind==="link";if(this.buzz(t.hand,a?.55:1,a?30:100),t.o.sounded!==this.game){let o=it.hitTiming==="cut"?0:n.ctxAt(t.o.t)-Uf;this.hitSound(t.o,o,t)}else{let o=this.ringing.find(l=>l.o===t.o);o&&(o.shape(t.power,t.centre,.008),o.sweep(o.pan.pan.value+eg(t)*.4))}this.stage.pulse(t.hand);break}case"score":t.o.kind!=="link"&&this.hud.points(t,this.now);break;case"bad":this.debris.split(r(),t.o,t,s,this.game.jump.njs),this.buzz(t.hand,1,170),this.ringing.find(a=>a.o===t.o)?.hush(.012),n.sound("bad",{gain:.9}),this.hud.word({color:this.phone?"wrong finger":"wrong hand",direction:"wrong way",slow:"too slow"}[t.why],t,this.now);break;case"miss":this.hud.word("miss",t,this.now);break;case"bomb":this.debris.burst(t.o.pos,s),this.buzz(t.hand,1,260),n.sound("bomb");break;case"wall":this.phone&&(n.sound("bad",{gain:.5}),this.buzz(0,1,170));break;case"fail":this.failAt=this.now+1.6,n.fadeOut(1.5);break;default:}}feel(t,e,n){let s=this.held||(this.held=[0,0]);s[0]=s[1]=0;for(let a of this.chart.arcs){if(a.t>t)break;a.end>t&&(s[a.c]=1)}if(e-(this.feltAt||0)<40)return;this.feltAt=e;let r=this.game;for(let a=0;a<2;a++)r.wallTouch[a]?this.buzz(a,.5,45):s[a]&&this.buzz(a,.22,45);n[0]&&n[1]&&iS(n[0],n[1],fh)&&(this.buzz(0,.35,45),this.buzz(1,.35,45),this.debris.sparks([fh.x,fh.y,fh.z-.2],[0,1,0],[1,0,0],4,4,2,this.now%3600))}gone(){this.trips++,this.pause(),this.waiting&&this.hold(),this.phone&&(this.audio.rest(),this.phone.drop(),this.state==="menu"&&this.view==="sync"&&this.show("settings"))}back(){this.phone&&(window.scrollTo(0,0),this.phone.resize(),this.message&&this.retry&&this.state==="menu"&&this.retry(),this.lost&&this.rescue(),this.panel.refresh())}keepPicture(t){t.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.lost=!0,this.pause(),document.hidden||this.rescue()}),t.addEventListener("webglcontextrestored",()=>{this.lost=!1;let{look:e}=this;this.look=null,this.setLook(e),this.resize()})}rescue(){clearTimeout(this.saving),this.saving=setTimeout(()=>{if(!this.lost||document.hidden)return;let t=0;try{t=+sessionStorage.getItem("kerf.reload")||0,sessionStorage.setItem("kerf.reload",Date.now())}catch{}Date.now()-t>6e4&&window.location.reload()},3e3)}hold(){this.waiting=0,this.load=null,this.state="paused",document.body.classList.remove("playing"),this.panel.visible=!0,this.show("pause")}pause(){this.state!=="playing"||this.failAt||(this.state="paused",document.body.classList.remove("playing"),this.audio.stop(),this.panel.visible=!0,this.show("pause"),this.renderer.xr.setFoveation(0))}resume(){this.state!=="paused"||this.waiting||(this.from=this.t,this.panel.visible=!1,this.offer.hide(),this.sabers.noRays(),this.waiting=1.2,this.phone?.carryOn())}again(){this.state="loading",this.clearField();let{pack:t}=this.packed;this.phone?.carryOn(),this.begin(t,t.info.diffs.find(e=>e.mode===this.diff.mode&&e.name===this.diff.name))}clearField(){document.body.classList.remove("playing"),this.notes.clear(),this.debris.clear(),this.walls.update([]),this.arcs.load({arcs:[]},1)}leave(){this.audio.stop(),this.clearField(),this.state="menu",this.hud.show(!1),this.stage.idle(),this.panel.visible=!0,this.watching=!1,this.phone?.rest(),this.renderer.xr.setFoveation(0),this.show("songs"),(this.tab==="saved"||!this.list.length)&&this.fetchList()}end(t){let e=this.game;e.finish();let n=e.tally;if(this.audio.stop(),this.clearField(),this.watching){this.leave();return}let s=this.chart.counts.notes+this.chart.counts.links,r={failed:t,score:e.score,percent:e.percent,rank:vm(e.percent),cut:n.cut,total:s,miss:n.miss,bad:n.bad,bomb:n.bomb,maxCombo:e.maxCombo,full:!t&&n.miss+n.bad+n.bomb+n.wall===0&&n.cut===s,pre:n.swingN?n.preSum/n.swingN:0,post:n.swingN?n.postSum/n.swingN:0,acc:n.accN?n.accSum/n.accN:0,swingN:n.swingN,early:n.timeN?n.early/n.timeN:0,timeN:n.timeN};r.newBest=!t&&!it.noFail&&Km(this.song,this.phone?Df(this.diff):this.diff,r),this.result=r,this.state="results",this.hud.show(!1),this.stage.idle(),this.panel.visible=!0,this.renderer.xr.setFoveation(0),this.show("results")}startSync(){this.sync={on:!0,taps:[],result:null,next:0,ticks:[]},this.audio.measureLatency()}syncFrame(){let{sync:t,audio:e}=this;if(!e.ctx)return;let n=e.ctx.currentTime;for(t.next<n&&(t.next=n+.4);t.next<n+.3;)e.sound("tick",{at:t.next,gain:1}),t.ticks.push(t.next),t.ticks.length>12&&t.ticks.shift(),t.next+=.6}tap(t){let{sync:e,audio:n}=this,s=t/1e3+n.offset-n.latency,r=9;for(let a of e.ticks)Math.abs(s-a)<Math.abs(r)&&(r=s-a);if(!(Math.abs(r)>.35)){if(e.taps.length>=16&&(e.taps=[]),e.taps.push(r),e.taps.length===16){let a=e.taps.slice(3).sort((c,h)=>c-h),o=a[a.length>>1];a[Math.floor(a.length*.8)]-a[Math.floor(a.length*.2)]>.09?e.result="Those taps were too uneven to use. Tap 16 more.":(it.audioOffset=Math.round(o*1e3/5)*5,this.changed("audioOffset"),e.result=`Set to ${it.audioOffset} ms from your taps.`)}this.panel.refresh()}}nudge(t){it.audioOffset=_e(it.audioOffset+t,-200,400),this.changed("audioOffset")}},uh=new ee,eS=new ee,ng=new wn,tr=new I,fh=new I,Of=new Er,Bf=new Er,nS=new I;function iS(i,t,e){return Of.start.set(i[0],i[1],i[2]),Of.end.set(i[3],i[4],i[5]),Bf.start.set(t[0],t[1],t[2]),Bf.end.set(t[3],t[4],t[5]),Of.distanceSqToLine3(Bf,e,nS)<.03*.03}var Ki=i=>document.getElementById(i);async function sS(){await Promise.all([`800 100px ${of}`,'800 100px "Sofia Sans Extra Condensed"','500 40px "Sofia Sans"','700 40px "Sofia Sans"'].map(s=>document.fonts.load(s,"Aa0")));let i;try{i=new dh(Ki("view"))}catch(s){console.error(s),Ki("bar").replaceChildren("Kerf needs 3D graphics, and this browser has them turned off or doesn\u2019t have them.");return}if(window.kerf=i,i.phone){Ki("bar").remove();return}let t=Ki("vr");navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)?(i.vrReady=!0,i.panel.refresh(),t.hidden=!1,t.onclick=()=>i.enter().catch(s=>{Ki("note").textContent=`VR didn't start: ${s.message}`})):Ki("note").textContent="No headset found. You can still watch charts being played.",i.onSession=s=>document.body.classList.toggle("in-vr",s);let n=async s=>{s&&i.openFile(new Uint8Array(await s.arrayBuffer()),s.name.replace(/\.zip$/i,""))};Ki("file").onchange=s=>{n(s.target.files[0]),s.target.value=""},Ki("hit").onchange=async s=>{let r=s.target.files[0];r&&(Ki("note").textContent=await i.openHit(r)||`Hit sound: ${r.name}`),s.target.value=""},window.addEventListener("dragover",s=>s.preventDefault()),window.addEventListener("drop",s=>{s.preventDefault(),n(s.dataTransfer.files[0])})}sS();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
