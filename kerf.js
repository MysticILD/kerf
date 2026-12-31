var Cd=0,$h=1,Pd=2;var ma=1,Id=2,br=3,di=0,Je=1,be=2,Fi=0,Sr=1,Ds=2,Yh=3,Zh=4,pi=5;var Ns=100,Ld=101,Dd=102,Nd=103,Fd=104,Ud=200,mi=201,Od=202,xl=203,ga=204,Fs=205,Bd=206,zd=207,kd=208,Hd=209,Vd=210,Gd=211,Wd=212,Xd=213,qd=214,ko=0,Ho=1,Vo=2,pr=3,Go=4,Wo=5,Xo=6,qo=7,Jh=0,$d=1,Yd=2,gi=0,Kh=1,jh=2,Qh=3,tu=4,eu=5,nu=6,iu=7;var su=300,Ui=301,cs=302,va=303,xa=304,Bn=1e3,oi=1001,$o=1002,Me=1003,yl=1004;var ru=1005;var Fe=1006,Zd=1007;var Ke=1008;var Rn=1009,au=1010,ou=1011,wr=1012,_l=1013,ti=1014,Cn=1015,mn=1016,Ml=1017,bl=1018,Us=1020,lu=35902,cu=35899,hu=1021,uu=1022,gn=1023,ci=1026,vi=1027,Sl=1028,wl=1029,hs=1030,El=1031;var Tl=1033,ya=33776,_a=33777,Ma=33778,ba=33779,Al=35840,Rl=35841,Cl=35842,Pl=35843,Il=36196,Ll=37492,Dl=37496,Nl=37488,Fl=37489,Sa=37490,Ul=37491,Ol=37808,Bl=37809,zl=37810,kl=37811,Hl=37812,Vl=37813,Gl=37814,Wl=37815,Xl=37816,ql=37817,$l=37818,Yl=37819,Zl=37820,Jl=37821,Kl=36492,jl=36494,Ql=36495,tc=36283,ec=36284,wa=36285,nc=36286;var ta=2300,Yo=2301,Bo=2302,kh=2303,Hh=2400,Vh=2401,Gh=2402;var Jd=3200;var fu=0,Kd=1,Pn="",fn="srgb",ea="srgb-linear",na="linear",ae="srgb";var zo=7680;var jd=519,Qd=512,tp=513,ep=514,du=515,np=516,ip=517,pu=518,mu=519,sp=35044,je=35048;var gu="300 es",On=2e3,ia=2001;function ig(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var sg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sg.Float16Array=Float16Array);function rg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function sa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rp(){let s=sa("canvas");return s.style.display="block",s}var Jf={},mr=null;function vu(...s){let t="THREE."+s.shift();mr?mr("log",t,...s):console.log(t,...s)}function ap(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Nt(...s){s=ap(s);let t="THREE."+s.shift();if(mr)mr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Dt(...s){s=ap(s);let t="THREE."+s.shift();if(mr)mr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function li(...s){let t=s.join(" ");t in Jf||(Jf[t]=!0,Nt(...s))}function op(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var lp={[ko]:ko,[Vo]:Xo,[Go]:Go,[pr]:Wo,[Ho]:Ho,[Xo]:Vo,[qo]:qo,[Wo]:pr},hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mh=Math.PI/180,Zo=180/Math.PI;function Ea(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[s&255]+sn[s>>8&255]+sn[s>>16&255]+sn[s>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Xt(s,t,e){return Math.max(t,Math.min(e,s))}function ag(s,t){return(s%t+t)%t}function gh(s,t,e){return(1-e)*s+e*t}function ic(s){return Math.pow(2,Math.floor(Math.log2(s)))}function xu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function og(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function lg(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=xu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(u!==x||l!==f||c!==d||h!==g){let p=l*f+c*d+h*g+u*x;p<0&&(f=-f,d=-d,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let _=Math.acos(p),y=Math.sin(_);m=Math.sin(m*_)/y,o=Math.sin(o*_)/y,l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+x*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+g*o,u=u*m+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vh.copy(this).projectOnVector(t),this.sub(vh)}reflect(t){return this.sub(vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vh=new L,Kf=new fe,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],p=i[3],m=i[6],_=i[1],y=i[4],M=i[7],T=i[2],b=i[5],v=i[8];return r[0]=a*x+o*_+l*T,r[3]=a*p+o*y+l*b,r[6]=a*m+o*M+l*v,r[1]=c*x+h*_+u*T,r[4]=c*p+h*y+u*b,r[7]=c*m+h*M+u*v,r[2]=f*x+d*_+g*T,r[5]=f*p+d*y+g*b,r[8]=f*m+d*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xh.makeScale(t,e)),this}rotate(t){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xh.makeRotation(-t)),this}translate(t,e){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xh=new Vt,jf=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qf=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cg(){let s={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(i.r=Pi(i.r),i.g=Pi(i.g),i.b=Pi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pn?na:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ea]:{primaries:t,whitePoint:n,transfer:na,toXYZ:jf,fromXYZ:Qf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:jf,fromXYZ:Qf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),s}var Qt=cg();function Pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function dr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ks,Jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ks===void 0&&(Ks=sa("canvas")),Ks.width=t.width,Ks.height=t.height;let i=Ks.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hg=0,gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Ea(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(yh(i[a].image)):r.push(yh(i[a]))}else r=yh(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function yh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Jo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var ug=0,_h=new L,Ue=class s extends hi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=oi,i=oi,r=Fe,a=Ke,o=gn,l=Rn,c=s.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Ea(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bn:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case $o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bn:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case $o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=su;Ue.DEFAULT_ANISOTROPY=1;var ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Xt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,T=(m+1)/2,b=(h+f)/4,v=(u+x)/4,S=(g+p)/4;return y>M&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=v/n):M>T?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=S/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=v/r,i=S/r),this.set(n,i,r,e),this}let _=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ko=class extends hi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Ue({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new gr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends Ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ra=class extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Me,this.minFilter=Me,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends Ue{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Me,this.minFilter=Me,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ee=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,p)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),a=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fg,t,dg)}lookAt(t,e,n){let i=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ki.crossVectors(n,wn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ki.crossVectors(n,wn)),Ki.normalize(),lo.crossVectors(wn,Ki),i[0]=Ki.x,i[4]=lo.x,i[8]=wn.x,i[1]=Ki.y,i[5]=lo.y,i[9]=wn.y,i[2]=Ki.z,i[6]=lo.z,i[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],_=n[3],y=n[7],M=n[11],T=n[15],b=i[0],v=i[4],S=i[8],C=i[12],A=i[1],P=i[5],N=i[9],D=i[13],U=i[2],B=i[6],z=i[10],k=i[14],J=i[3],W=i[7],Q=i[11],mt=i[15];return r[0]=a*b+o*A+l*U+c*J,r[4]=a*v+o*P+l*B+c*W,r[8]=a*S+o*N+l*z+c*Q,r[12]=a*C+o*D+l*k+c*mt,r[1]=h*b+u*A+f*U+d*J,r[5]=h*v+u*P+f*B+d*W,r[9]=h*S+u*N+f*z+d*Q,r[13]=h*C+u*D+f*k+d*mt,r[2]=g*b+x*A+p*U+m*J,r[6]=g*v+x*P+p*B+m*W,r[10]=g*S+x*N+p*z+m*Q,r[14]=g*C+x*D+p*k+m*mt,r[3]=_*b+y*A+M*U+T*J,r[7]=_*v+y*P+M*B+T*W,r[11]=_*S+y*N+M*z+T*Q,r[15]=_*C+y*D+M*k+T*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15],_=l*d-c*f,y=o*d-c*u,M=o*f-l*u,T=a*d-c*h,b=a*f-l*h,v=a*u-o*h;return e*(x*_-p*y+m*M)-n*(g*_-p*T+m*b)+i*(g*y-x*T+m*v)-r*(g*M-x*b+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],_=e*o-n*a,y=e*l-i*a,M=e*c-r*a,T=n*l-i*o,b=n*c-r*o,v=i*c-r*l,S=h*x-u*g,C=h*p-f*g,A=h*m-d*g,P=u*p-f*x,N=u*m-d*x,D=f*m-d*p,U=_*D-y*N+M*P+T*A-b*C+v*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/U;return t[0]=(o*D-l*N+c*P)*B,t[1]=(i*N-n*D-r*P)*B,t[2]=(x*v-p*b+m*T)*B,t[3]=(f*b-u*v-d*T)*B,t[4]=(l*A-a*D-c*C)*B,t[5]=(e*D-i*A+r*C)*B,t[6]=(p*M-g*v-m*y)*B,t[7]=(h*v-f*M+d*y)*B,t[8]=(a*N-o*A+c*S)*B,t[9]=(n*A-e*N-r*S)*B,t[10]=(g*b-x*M+m*_)*B,t[11]=(u*M-h*b-d*_)*B,t[12]=(o*C-a*P-l*S)*B,t[13]=(e*P-n*C+i*S)*B,t[14]=(x*y-g*T-p*_)*B,t[15]=(h*T-u*y+f*_)*B,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,p=a*u,m=o*u,_=l*c,y=l*h,M=l*u,T=n.x,b=n.y,v=n.z;return i[0]=(1-(x+m))*T,i[1]=(d+M)*T,i[2]=(g-y)*T,i[3]=0,i[4]=(d-M)*b,i[5]=(1-(f+m))*b,i[6]=(p+_)*b,i[7]=0,i[8]=(g+y)*v,i[9]=(p-_)*v,i[10]=(1-(f+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=js.set(i[0],i[1],i[2]).length(),o=js.set(i[4],i[5],i[6]).length(),l=js.set(i[8],i[9],i[10]).length();r<0&&(a=-a),$n.copy(this);let c=1/a,h=1/o,u=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=h,$n.elements[5]*=h,$n.elements[6]*=h,$n.elements[8]*=u,$n.elements[9]*=u,$n.elements[10]*=u,e.setFromRotationMatrix($n),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=On,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===On)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ia)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=On,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===On)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===ia)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},js=new L,$n=new ee,fg=new L(0,0,0),dg=new L(1,1,1),Ki=new L,lo=new L,wn=new L,td=new ee,ed=new fe,zn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(td,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ed.setFromEuler(this),this.setFromQuaternion(ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pg=0,nd=new L,Qs=new fe,Ei=new ee,co=new L,$r=new L,mg=new L,gg=new fe,id=new L(1,0,0),sd=new L(0,1,0),rd=new L(0,0,1),ad={type:"added"},vg={type:"removed"},tr={type:"childadded",child:null},Mh={type:"childremoved",child:null},bh=!0,Sh=!0,jn=class s extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=Ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new zn,n=new fe,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ee},normalMatrix:{value:new Vt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=bh,this.matrixWorldAutoUpdate=Sh,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(id,t)}rotateY(t){return this.rotateOnAxis(sd,t)}rotateZ(t){return this.rotateOnAxis(rd,t)}translateOnAxis(t,e){return nd.copy(t).applyQuaternion(this.quaternion),this.position.add(nd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(id,t)}translateY(t){return this.translateOnAxis(sd,t)}translateZ(t){return this.translateOnAxis(rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?co.copy(t):co.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt($r,co,this.up):Ei.lookAt(co,$r,this.up),this.quaternion.setFromRotationMatrix(Ei),i&&(Ei.extractRotation(i.matrixWorld),Qs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ad),tr.child=t,this.dispatchEvent(tr),tr.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vg),Mh.child=t,this.dispatchEvent(Mh),Mh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ad),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,t,mg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,gg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sh=t}};jn.DEFAULT_UP=new L(0,1,0);var Ne=class extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Es={h:0,s:0,l:0};function wh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=ag(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=wh(a,r,t+1/3),this.g=wh(a,r,t),this.b=wh(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,i),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return Qt.workingToColorSpace(rn.copy(this),t),Math.round(Xt(rn.r*255,0,255))*65536+Math.round(Xt(rn.g*255,0,255))*256+Math.round(Xt(rn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(rn.copy(this),e);let n=rn.r,i=rn.g,r=rn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=fn){Qt.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,i=rn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(Es),Yn.s===0&&(Yn.h=Es.h),Es.s===0&&(Es.h=Yn.h);let n=gh(Yn.h,Es.h,e),i=gh(Yn.s,Es.s,e),r=gh(Yn.l,Es.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Rt;Rt.NAMES=cp;var ui=class extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new L,Ti=new L,Eh=new L,Ai=new L,er=new L,nr=new L,od=new L,Th=new L,Ah=new L,Rh=new L,Ch=new ge,Ph=new ge,Ih=new ge,aa=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Zn.subVectors(t,e),i.cross(Zn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Zn.subVectors(i,e),Ti.subVectors(n,e),Eh.subVectors(t,e);let a=Zn.dot(Zn),o=Zn.dot(Ti),l=Zn.dot(Eh),c=Ti.dot(Ti),h=Ti.dot(Eh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Ch.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Ch.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,n),Ih.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ch,r.x),a.addScaledVector(Ph,r.y),a.addScaledVector(Ih,r.z),a}static isFrontFacing(t,e,n,i){return Zn.subVectors(n,e),Ti.subVectors(t,e),Zn.cross(Ti).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Zn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;er.subVectors(i,n),nr.subVectors(r,n),Th.subVectors(t,n);let l=er.dot(Th),c=nr.dot(Th);if(l<=0&&c<=0)return e.copy(n);Ah.subVectors(t,i);let h=er.dot(Ah),u=nr.dot(Ah);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(er,a);Rh.subVectors(t,r);let d=er.dot(Rh),g=nr.dot(Rh);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(nr,o);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return od.subVectors(r,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(od,o);let m=1/(p+x+f);return a=x*m,o=f*m,e.copy(n).addScaledVector(er,a).addScaledVector(nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ho.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ho.copy(n.boundingBox)),ho.applyMatrix4(t.matrixWorld),this.union(ho)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Yr),uo.subVectors(this.max,Yr),ir.subVectors(t.a,Yr),sr.subVectors(t.b,Yr),rr.subVectors(t.c,Yr),!Lh(yg,ir,sr,rr,uo)))return!1;ji.subVectors(sr,ir),Qi.subVectors(rr,sr),Ts.subVectors(ir,rr);let e=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-Ts.z,Ts.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,Ts.z,0,-Ts.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-Ts.y,Ts.x,0];return Lh(e,ir,sr,rr,uo)?(fo.crossVectors(ji,Qi),e=[fo.x,fo.y,fo.z],Lh(e,ir,sr,rr,uo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new L,new L,new L,new L,new L,new L,new L,new L],Jn=new L,ho=new fi,ir=new L,sr=new L,rr=new L,ji=new L,Qi=new L,Ts=new L,Yr=new L,uo=new L,fo=new L,As=new L,yg=[1,0,0,0,1,0,0,0,1];function Lh(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){As.fromArray(s,r);let o=i.x*Math.abs(As.x)+i.y*Math.abs(As.y)+i.z*Math.abs(As.z),l=t.dot(As),c=e.dot(As),h=n.dot(As);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ie=new L,po=new zt,_g=0,He=class extends hi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sp,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=t!==void 0?xu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):og(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):lg(t,this.array)}};var oa=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var la=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ft=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mg=new fi,Zr=new L,Dh=new L,Qn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mg.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Zr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(Dh)),this.expandByPoint(Zr.copy(t.center).sub(Dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bg=0,Un=new ee,Nh=new jn,ar=new L,En=new fi,Jr=new fi,ri=new L,mo=new L,go=new L,ie=class s extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ig(t)?la:oa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Nh.lookAt(t),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,En.min),go.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(go)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Jr.setFromBufferAttribute(o),this.morphTargetsRelative?(mo.addVectors(En.min,Jr.min),go.addVectors(En.max,Jr.max),En.expandByPoint(mo),En.expandByPoint(go)):(En.expandByPoint(Jr.min),En.expandByPoint(Jr.max))}En.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ri.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ri));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ri.fromBufferAttribute(o,c),l&&(ar.fromBufferAttribute(t,c),ri.add(ar)),i=Math.max(i,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;let h=new L,u=new L,f=new L,d=new zt,g=new zt,x=new zt,p=new L,m=new L;function _(C,A,P){c[C]=c[A]=c[P]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,C),g.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),u.sub(h),f.sub(h),g.sub(d),x.sub(d);let N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(N),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(N),o[C].add(p),o[A].add(p),o[P].add(p),l[C].add(m),l[A].add(m),l[P].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,A=y.length;C<A;++C){let P=y[C],N=P.start,D=P.count;for(let U=N,B=Math.min(t.count,N+D);U<B;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new L,T=new L,b=new L,v=new L;function S(C){b.fromBufferAttribute(i,C),v.copy(b);let A=o[C];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,A);let N=T.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,N)}for(let C=0,A=n.count;C<A;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ri.fromBufferAttribute(t,e),ri.normalize(),t.setXYZ(e,ri.x,ri.y,ri.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let m=0;m<h;m++)f[g++]=c[d++]}return new He(f,h,u)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fh=new L,Sg=new L,wg=new Vt,Kn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Fh.subVectors(n,e).cross(Sg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Fh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||wg.getNormalMatrix(t),i=this.coplanarPoint(Fh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Eg=0,es=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Ea(),this.name="",this.type="Material",this.blending=Sr,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ga,this.blendDst=Fs,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Kn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ci=new L,Uh=new L,vo=new L,xo=new L,ns=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Uh.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),xo.copy(this.origin).sub(Uh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vo),o=xo.dot(this.direction),l=-xo.dot(vo),c=xo.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Uh).addScaledVector(vo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),i=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,g=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(l),T=Math.abs(c),b=Math.abs(h),v,S,C,A,P,N,D,U,B,z,k,J;if(M>=T&&M>=b?(C=l,N=u,B=g,J=m,l>=0?(v=c,S=h,A=f,P=d,D=x,U=p,z=_,k=y):(v=h,S=c,A=d,P=f,D=p,U=x,z=y,k=_)):T>=b?(C=c,N=f,B=x,J=_,c>=0?(v=h,S=l,A=d,P=u,D=p,U=g,z=y,k=m):(v=l,S=h,A=u,P=d,D=g,U=p,z=m,k=y)):(C=h,N=d,B=p,J=y,h>=0?(v=l,S=c,A=u,P=f,D=g,U=x,z=m,k=_):(v=c,S=l,A=f,P=u,D=x,U=g,z=_,k=m)),C===0)return null;let W=v/C,Q=S/C,mt=1/C,_t=A-W*N,Wt=P-Q*N,K=D-W*B,ut=U-Q*B,Mt=z-W*J,At=k-Q*J,dt=Mt*ut-At*K,Ht=_t*At-Wt*Mt,we=K*Wt-ut*_t;if(i){if(dt<0||Ht<0||we<0)return null}else if((dt<0||Ht<0||we<0)&&(dt>0||Ht>0||we>0))return null;let Pt=dt+Ht+we;if(Pt===0)return null;let ne=mt*(dt*N+Ht*B+we*J);return(Pt>0?ne<0:ne>0)?null:this.at(ne/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ld=new ee,Rs=new ns,yo=new Qn,cd=new L,_o=new L,Mo=new L,bo=new L,hd=new L,ud=new L,fd=new L,So=new zt,wo=new zt,Eo=new zt,Oh=new ge,To=new ge,dd=new L,Ao=new L,Lt=class extends jn{constructor(t=new ie,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){To.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Oh.fromBufferAttribute(a[c],e),o?To.addScaledVector(Oh,u):To.addScaledVector(Oh.sub(n),u))}n.add(To)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(yo.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(yo,cd)===null||Rs.origin.distanceToSquared(cd)>(t.far-t.near)**2))&&(ld.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(ld),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,T=y;M<T;M+=3){let b=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);i=Ro(this,m,t,n,c,h,u,b,v,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=o.getX(p),y=o.getX(p+1),M=o.getX(p+2);i=Ro(this,a,t,n,c,h,u,_,y,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,T=y;M<T;M+=3){let b=M,v=M+1,S=M+2;i=Ro(this,m,t,n,c,h,u,b,v,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let _=p,y=p+1,M=p+2;i=Ro(this,a,t,n,c,h,u,_,y,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Tg(s,t,e,n,i,r,a,o){let l;if(t.side===Je?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===di,o),l===null)return null;Ao.copy(o),Ao.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ao);return c<e.near||c>e.far?null:{distance:c,point:Ao.clone(),object:s}}function Ro(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,_o),s.getVertexAttribute("position",l,Mo),s.getVertexAttribute("position",c,bo);let h=Tg(s,t,e,n,_o,Mo,bo,dd);if(h){let u=new L;aa.getBarycoord(dd,_o,Mo,bo,u),i&&(s.getVertexAttribute("uv",o,So),s.getVertexAttribute("uv",l,wo),s.getVertexAttribute("uv",c,Eo),h.uv=new zt().addScaledVector(So,u.x).addScaledVector(wo,u.y).addScaledVector(Eo,u.z)),r&&(s.getVertexAttribute("uv1",o,So),s.getVertexAttribute("uv1",l,wo),s.getVertexAttribute("uv1",c,Eo),h.uv1=new zt().addScaledVector(So,u.x).addScaledVector(wo,u.y).addScaledVector(Eo,u.z)),a&&(s.getVertexAttribute("normal",o,hd),s.getVertexAttribute("normal",l,ud),s.getVertexAttribute("normal",c,fd),h.normal=new L().addScaledVector(hd,u.x).addScaledVector(ud,u.y).addScaledVector(fd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};aa.getNormal(_o,Mo,bo,f.normal),h.face=f,h.barycoord=u}return h}var kn=class extends Ue{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Me,h=Me,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ve=class extends He{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new ee,pd=new ee,Co=[],md=new fi,Ag=new ee,Kr=new Lt,jr=new Qn,is=class extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ve(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ag)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),md.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(md)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,or),jr.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,or),pd.multiplyMatrices(n,or),Kr.matrixWorld=pd,Kr.raycast(t,Co);for(let a=0,o=Co.length;a<o;a++){let l=Co[a];l.instanceId=r,l.object=this,e.push(l)}Co.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ve(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new kn(new Float32Array(i*this.count),i,this.count,Sl,Cn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cs=new Qn,Rg=new zt(.5,.5),Po=new L,Ps=class{constructor(t=new Kn,e=new Kn,n=new Kn,i=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],_=r[12],y=r[13],M=r[14],T=r[15];if(i[0].setComponents(c-a,d-h,m-g,T-_).normalize(),i[1].setComponents(c+a,d+h,m+g,T+_).normalize(),i[2].setComponents(c+o,d+u,m+x,T+y).normalize(),i[3].setComponents(c-o,d-u,m-x,T-y).normalize(),n)i[4].setComponents(l,f,p,M).normalize(),i[5].setComponents(c-l,d-f,m-p,T-M).normalize();else if(i[4].setComponents(c-l,d-f,m-p,T-M).normalize(),e===On)i[5].setComponents(c+l,d+f,m+p,T+M).normalize();else if(e===ia)i[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=Rg.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Po.x=i.normal.x>0?t.max.x:t.min.x,Po.y=i.normal.y>0?t.max.y:t.min.y,Po.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gd=new ee,Qo=class s{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];gd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ps),n[i].setFromProjectionMatrix(gd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ps),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var ss=class extends es{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tl=new L,el=new L,vd=new ee,Qr=new ns,Io=new Qn,Bh=new L,xd=new L,yr=class extends jn{constructor(t=new ie,e=new ss){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)tl.fromBufferAttribute(e,i-1),el.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=tl.distanceTo(el);t.setAttribute("lineDistance",new Ft(n,1))}else Nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(i),Io.radius+=r,t.ray.intersectsSphere(Io)===!1)return;vd.copy(i).invert(),Qr.copy(t.ray).applyMatrix4(vd);let o=r/i.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,p=g-1;x<p;x+=c){let m=h.getX(x),_=h.getX(x+1),y=Lo(this,t,Qr,l,m,_,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(d),m=Lo(this,t,Qr,l,x,p,g-1);m&&e.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,p=g-1;x<p;x+=c){let m=Lo(this,t,Qr,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){let x=Lo(this,t,Qr,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lo(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(tl.fromBufferAttribute(o,i),el.fromBufferAttribute(o,r),e.distanceSqToSegment(tl,el,Bh,xd)>n)return;Bh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Bh);if(!(c<t.near||c>t.far))return{distance:c,point:xd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var yd=new L,_d=new L,ca=class extends yr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)yd.fromBufferAttribute(e,i),_d.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yd.distanceTo(_d);t.setAttribute("lineDistance",new Ft(n,1))}else Nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ha=class extends Ue{constructor(t=[],e=Ui,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ii=class extends Ue{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends Ue{constructor(t,e,n=ti,i,r,a,o=Me,l=Me,c,h=ci,u=1){if(h!==ci&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ua=class extends Li{constructor(t,e=ti,n=Ui,i,r,a=Me,o=Me,l,c=ci){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fa=class extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pn=class s extends ie{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function g(x,p,m,_,y,M,T,b,v,S,C){let A=M/v,P=T/S,N=M/2,D=T/2,U=b/2,B=v+1,z=S+1,k=0,J=0,W=new L;for(let Q=0;Q<z;Q++){let mt=Q*P-D;for(let _t=0;_t<B;_t++){let Wt=_t*A-N;W[x]=Wt*_,W[p]=mt*y,W[m]=U,c.push(W.x,W.y,W.z),W[x]=0,W[p]=0,W[m]=b>0?1:-1,h.push(W.x,W.y,W.z),u.push(_t/v),u.push(1-Q/S),k+=1}}for(let Q=0;Q<S;Q++)for(let mt=0;mt<v;mt++){let _t=f+mt+B*Q,Wt=f+mt+B*(Q+1),K=f+(mt+1)+B*(Q+1),ut=f+(mt+1)+B*Q;l.push(_t,Wt,ut),l.push(Wt,K,ut),J+=6}o.addGroup(d,J,C),d+=J,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var da=class s extends ie{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new zt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(o,3)),this.setAttribute("uv",new Ft(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Di=class s extends ie{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],p=n/2,m=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(d,2));function _(){let M=new L,T=new L,b=0,v=(e-t)/n;for(let S=0;S<=r;S++){let C=[],A=S/r,P=A*(e-t)+t;for(let N=0;N<=i;N++){let D=N/i,U=D*l+o,B=Math.sin(U),z=Math.cos(U);T.x=P*B,T.y=-A*n+p,T.z=P*z,u.push(T.x,T.y,T.z),M.set(B,v,z).normalize(),f.push(M.x,M.y,M.z),d.push(D,1-A),C.push(g++)}x.push(C)}for(let S=0;S<i;S++)for(let C=0;C<r;C++){let A=x[C][S],P=x[C+1][S],N=x[C+1][S+1],D=x[C][S+1];(t>0||C!==0)&&(h.push(A,P,D),b+=3),(e>0||C!==r-1)&&(h.push(P,N,D),b+=3)}c.addGroup(m,b,0),m+=b}function y(M){let T=g,b=new zt,v=new L,S=0,C=M===!0?t:e,A=M===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),g++;let P=g;for(let N=0;N<=i;N++){let U=N/i*l+o,B=Math.cos(U),z=Math.sin(U);v.x=C*z,v.y=p*A,v.z=C*B,u.push(v.x,v.y,v.z),f.push(0,A,0),b.x=B*.5+.5,b.y=z*.5*A+.5,d.push(b.x,b.y),g++}for(let N=0;N<i;N++){let D=T+N,U=P+N;M===!0?h.push(U,U+1,D):h.push(U+1,U,D),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var nl=class s extends ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new L,M=new L,T=new L;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],M),d(e[b+2],T),l(y,M,T,_)}function l(_,y,M,T){let b=T+1,v=[];for(let S=0;S<=b;S++){v[S]=[];let C=_.clone().lerp(M,S/b),A=y.clone().lerp(M,S/b),P=b-S;for(let N=0;N<=P;N++)N===0&&S===b?v[S][N]=C:v[S][N]=C.clone().lerp(A,N/P)}for(let S=0;S<b;S++)for(let C=0;C<2*(b-S)-1;C++){let A=Math.floor(C/2);C%2===0?(f(v[S][A+1]),f(v[S+1][A]),f(v[S][A])):(f(v[S][A+1]),f(v[S+1][A+1]),f(v[S+1][A]))}}function c(_){let y=new L;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let _=new L;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=p(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;a.push(M,1-T)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],M=a[_+2],T=a[_+4],b=Math.max(y,M,T),v=Math.min(y,M,T);b>.9&&v<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){let _=new L,y=new L,M=new L,T=new L,b=new zt,v=new zt,S=new zt;for(let C=0,A=0;C<r.length;C+=9,A+=6){_.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),b.set(a[A+0],a[A+1]),v.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),T.copy(_).add(y).add(M).divideScalar(3);let P=p(T);x(b,A+0,_,P),x(v,A+2,y,P),x(S,A+4,M,P)}}function x(_,y,M,T){T<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=T/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var _r=class s extends nl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Oe=class s extends ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let _=m*f-a;for(let y=0;y<c;y++){let M=y*u-r;g.push(M,-_,0),x.push(0,0,1),p.push(y/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let y=_+c*m,M=_+c*(m+1),T=_+1+c*(m+1),b=_+1+c*m;d.push(y,M,b),d.push(M,T,b)}this.setIndex(d),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Is=class s extends ie{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,f=new L,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let _=[],y=m/n,M=a+y*o,T=t*Math.cos(M),b=Math.sqrt(t*t-T*T),v=0;m===0&&a===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let C=S/e,A=i+C*r;u.x=-b*Math.cos(A),u.y=T,u.z=b*Math.sin(A),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(C+v,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let y=h[m][_+1],M=h[m][_],T=h[m+1][_],b=h[m+1][_+1];(m!==0||a>0)&&d.push(y,M,b),(m!==n-1||l<Math.PI)&&d.push(M,T,b)}this.setIndex(d),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Os(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Md(i))i.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Md(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function on(s){let t={};for(let e=0;e<s.length;e++){let n=Os(s[e]);for(let i in n)t[i]=n[i]}return t}function Md(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Cg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function yu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var hp={clone:Os,merge:on},Pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pg,this.fragmentShader=Ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Cg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Rt().setHex(i.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ge().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ee().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},il=class extends kt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var sl=class extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Do(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var rs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends rs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hh,endingEnd:Hh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vh:r=t,o=2*e-n;break;case Gh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vh:a=t,l=2*n-e;break;case Gh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*x+.5*g,M=d*p-d*x;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+_*a[c+T]+y*a[l+T]+M*a[u+T];return r}},ol=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},ll=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},cl=class extends rs{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(i-e),x=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*g;return r}let f=o*2,d=t-1;for(let g=0;g!==o;++g){let x=a[c+g],p=a[l+g],m=d*f+g*2,_=u[m],y=u[m+1],M=t*f+g*2,T=h[M],b=h[M+1],v=Dg(n,e,_,T,i);r[g]=up(v,x,y,b,p)}return r}};function up(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Lg(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Dg(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=up(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Lg(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Tn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Do(t.settings)&&(n.settings={inTangents:lr(t.settings.inTangents,Array),outTangents:lr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case Yo:e=this.InterpolantFactoryMethodLinear;break;case Bo:e=this.InterpolantFactoryMethodSmooth;break;case kh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return kh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Do(this.settings)&&(bd(this.settings.inTangents,t),bd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Do(this.settings)&&(Sd(this.settings.inTangents,t),Sd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&rg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Bo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Do(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function bd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Sd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Yo;var as=class extends Tn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ta;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};hl.prototype.ValueTypeName="color";var ul=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};ul.prototype.ValueTypeName="number";var fl=class extends rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)fe.slerpFlat(r,0,a,c-o,a,c,l);return r}},pa=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Tn{constructor(t,e,n){super(t,e,n)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=ta;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends Tn{constructor(t,e,n,i){super(t,e,n,i)}};dl.prototype.ValueTypeName="vector";var pl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fp=new pl,ml=class{constructor(t){this.manager=t!==void 0?t:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var No=new L,Fo=new fe,ai=new L,Ni=class extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(No,Fo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Fo,ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(No,Fo,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Fo,ai.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ts=new L,wd=new zt,Ed=new zt,dn=class extends Ni{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(mh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ts.x,ts.y).multiplyScalar(-t/ts.z),ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ts.x,ts.y).multiplyScalar(-t/ts.z)}getViewSize(t,e){return this.getViewBounds(t,wd,Ed),e.subVectors(Ed,wd)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mh*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gl=class extends Ni{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var An=class extends ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var cr=-90,hr=1,ls=class extends jn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new dn(cr,hr,t,e);i.layers=this.layers,this.add(i);let r=new dn(cr,hr,t,e);r.layers=this.layers,this.add(r);let a=new dn(cr,hr,t,e);a.layers=this.layers,this.add(a);let o=new dn(cr,hr,t,e);o.layers=this.layers,this.add(o);let l=new dn(cr,hr,t,e);l.layers=this.layers,this.add(l);let c=new dn(cr,hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},vl=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _u="\\[\\]\\.:\\/",Ng=new RegExp("["+_u+"]","g"),Mu="[^"+_u+"]",Fg="[^"+_u.replace("\\.","")+"]",Ug=/((?:WC+[\/:])*)/.source.replace("WC",Mu),Og=/(WCOD+)?/.source.replace("WCOD",Fg),Bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),kg=new RegExp("^"+Ug+Og+Bg+zg+"$"),Hg=["material","materials","bones","map"],Uo=["__proto__","constructor","prototype"],Wh=class{constructor(t,e,n){let i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ng,"")}static parseTrackName(t){let e=kg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Hg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Uo.includes(n)||Uo.includes(e.objectIndex)||Uo.includes(i)||Uo.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Wh;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aS=new Float32Array(1);var Td=new ee,Ls=class{constructor(t,e,n=0,i=1/0){this.ray=new ns(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Dt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Td.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Td),this}intersectObject(t,e=!0,n=[]){return Xh(t,this,n,e),n.sort(Ad),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Xh(t[i],this,n,e);return n.sort(Ad),n}};function Ad(s,t){return s.distance-t.distance}function Xh(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Xh(r[a],t,e,!0)}}var qh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};var Rd=new L,Oo=new L,ur=new L,fr=new L,zh=new L,Vg=new L,Gg=new L,Mr=class{constructor(t=new L,e=new L){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Rd.subVectors(t,this.start),Oo.subVectors(this.end,this.start);let n=Oo.dot(Oo);if(n===0)return 0;let r=Oo.dot(Rd)/n;return e&&(r=Xt(r,0,1)),r}closestPointToPoint(t,e,n){let i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(t,e=Vg,n=Gg){let i=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;ur.subVectors(c,o),fr.subVectors(h,l),zh.subVectors(o,l);let u=ur.dot(ur),f=fr.dot(fr),d=fr.dot(zh);if(u<=i&&f<=i)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=i)r=0,a=d/f,a=Xt(a,0,1);else{let g=ur.dot(zh);if(f<=i)a=0,r=Xt(-g/u,0,1);else{let x=ur.dot(fr),p=u*f-x*x;p!==0?r=Xt((x*d-g*f)/p,0,1):r=0,a=(x*r+d)/f,a<0?(a=0,r=Xt(-g/u,0,1)):a>1&&(a=1,r=Xt((x-g)/u,0,1))}}return e.copy(o).addScaledVector(ur,r),n.copy(l).addScaledVector(fr,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function bu(s,t,e,n){let i=Wg(n);switch(e){case hu:return s*t;case Sl:return s*t/i.components*i.byteLength;case wl:return s*t/i.components*i.byteLength;case hs:return s*t*2/i.components*i.byteLength;case El:return s*t*2/i.components*i.byteLength;case uu:return s*t*3/i.components*i.byteLength;case gn:return s*t*4/i.components*i.byteLength;case Tl:return s*t*4/i.components*i.byteLength;case ya:case _a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ma:case ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Rl:case Pl:return Math.max(s,16)*Math.max(t,8)/4;case Al:case Cl:return Math.max(s,8)*Math.max(t,8)/2;case Il:case Ll:case Nl:case Fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Dl:case Sa:case Ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Kl:case jl:case Ql:return Math.ceil(s/4)*Math.ceil(t/4)*16;case tc:case ec:return Math.ceil(s/4)*Math.ceil(t/4)*8;case wa:case nc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wg(s){switch(s){case Rn:case au:return{byteLength:1,components:1};case wr:case ou:case mn:return{byteLength:2,components:1};case Ml:case bl:return{byteLength:2,components:4};case ti:case _l:case Cn:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Np(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function qg(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(i);let d=0;for(let g=1;g<f.length;g++){let x=f[d],p=f[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++d,f[d]=p)}f.length=d+1;for(let g=0,x=f.length;g<x;g++){let p=f[g];s.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var $g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yg=`#ifdef USE_ALPHAHASH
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
#endif`,Zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ev=`#ifdef USE_BATCHING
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
#endif`,nv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,av=`#ifdef USE_IRIDESCENCE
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
#endif`,ov=`#ifdef USE_BUMPMAP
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gv=`#define PI 3.141592653589793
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
} // validated`,vv=`vec3 transformedNormal = objectNormal;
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
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wv=`#ifdef USE_ENVMAP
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
#endif`,Ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dv=`#ifdef USE_GRADIENTMAP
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
}`,Nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ov=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bv=`#ifdef USE_ANISOTROPY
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
#endif`,zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gv=`PhysicalMaterial material;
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
#endif`,Wv=`uniform sampler2D dfgLUT;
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
}`,Xv=`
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
#endif`,qv=`#if defined( RE_IndirectDiffuse )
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
#endif`,$v=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nx=`#if defined( USE_POINTS_UV )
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
#endif`,ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ax=`#if defined( USE_MORPHCOLORS )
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
#endif`,ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`#ifdef USE_MORPHTARGETS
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
#endif`,cx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mx=`#ifdef USE_NORMALMAP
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
#endif`,gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ix=`float getShadowMask() {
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
}`,Lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qx=`varying vec2 vUv;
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`uniform float backgroundBlurriness;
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`#include <common>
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
}`,Qx=`#if DEPTH_PACKING == 3200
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
}`,ty=`#define DISTANCE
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
}`,ey=`#define DISTANCE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`uniform float scale;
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
}`,ry=`uniform vec3 diffuse;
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
}`,ay=`#include <common>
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
}`,oy=`uniform vec3 diffuse;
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
}`,ly=`#define LAMBERT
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
}`,cy=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,uy=`#define MATCAP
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
}`,fy=`#define NORMAL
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
}`,dy=`#define NORMAL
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
}`,py=`#define PHONG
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
}`,my=`#define PHONG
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
}`,gy=`#define STANDARD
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
}`,vy=`#define STANDARD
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
}`,xy=`#define TOON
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
}`,yy=`#define TOON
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
}`,_y=`uniform float size;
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
}`,My=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,Sy=`uniform vec3 color;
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
}`,wy=`uniform float rotation;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:$g,alphahash_pars_fragment:Yg,alphamap_fragment:Zg,alphamap_pars_fragment:Jg,alphatest_fragment:Kg,alphatest_pars_fragment:jg,aomap_fragment:Qg,aomap_pars_fragment:tv,batching_pars_vertex:ev,batching_vertex:nv,begin_vertex:iv,beginnormal_vertex:sv,bsdfs:rv,iridescence_fragment:av,bumpmap_pars_fragment:ov,clipping_planes_fragment:lv,clipping_planes_pars_fragment:cv,clipping_planes_pars_vertex:hv,clipping_planes_vertex:uv,color_fragment:fv,color_pars_fragment:dv,color_pars_vertex:pv,color_vertex:mv,common:gv,defaultnormal_vertex:vv,displacementmap_pars_vertex:xv,displacementmap_vertex:yv,emissivemap_fragment:_v,emissivemap_pars_fragment:Mv,colorspace_fragment:bv,colorspace_pars_fragment:Sv,envmap_fragment:wv,envmap_common_pars_fragment:Ev,envmap_pars_fragment:Tv,envmap_pars_vertex:Av,envmap_physical_pars_fragment:Bv,envmap_vertex:Rv,fog_vertex:Cv,fog_pars_vertex:Pv,fog_fragment:Iv,fog_pars_fragment:Lv,gradientmap_pars_fragment:Dv,lightmap_pars_fragment:Nv,lights_lambert_fragment:Fv,lights_lambert_pars_fragment:Uv,lights_pars_begin:Ov,lights_toon_fragment:zv,lights_toon_pars_fragment:kv,lights_phong_fragment:Hv,lights_phong_pars_fragment:Vv,lights_physical_fragment:Gv,lights_physical_pars_fragment:Wv,lights_fragment_begin:Xv,lights_fragment_maps:qv,lights_fragment_end:$v,lightprobes_pars_fragment:Yv,logdepthbuf_fragment:Zv,logdepthbuf_pars_fragment:Jv,logdepthbuf_pars_vertex:Kv,logdepthbuf_vertex:jv,map_fragment:Qv,map_pars_fragment:tx,map_particle_fragment:ex,map_particle_pars_fragment:nx,metalnessmap_fragment:ix,metalnessmap_pars_fragment:sx,morphinstance_vertex:rx,morphcolor_vertex:ax,morphnormal_vertex:ox,morphtarget_pars_vertex:lx,morphtarget_vertex:cx,normal_fragment_begin:hx,normal_fragment_maps:ux,normal_pars_fragment:fx,normal_pars_vertex:dx,normal_vertex:px,normalmap_pars_fragment:mx,clearcoat_normal_fragment_begin:gx,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:xx,iridescence_pars_fragment:yx,opaque_fragment:_x,packing:Mx,premultiplied_alpha_fragment:bx,project_vertex:Sx,dithering_fragment:wx,dithering_pars_fragment:Ex,roughnessmap_fragment:Tx,roughnessmap_pars_fragment:Ax,shadowmap_pars_fragment:Rx,shadowmap_pars_vertex:Cx,shadowmap_vertex:Px,shadowmask_pars_fragment:Ix,skinbase_vertex:Lx,skinning_pars_vertex:Dx,skinning_vertex:Nx,skinnormal_vertex:Fx,specularmap_fragment:Ux,specularmap_pars_fragment:Ox,tonemapping_fragment:Bx,tonemapping_pars_fragment:zx,transmission_fragment:kx,transmission_pars_fragment:Hx,uv_pars_fragment:Vx,uv_pars_vertex:Gx,uv_vertex:Wx,worldpos_vertex:Xx,background_vert:qx,background_frag:$x,backgroundCube_vert:Yx,backgroundCube_frag:Zx,cube_vert:Jx,cube_frag:Kx,depth_vert:jx,depth_frag:Qx,distance_vert:ty,distance_frag:ey,equirect_vert:ny,equirect_frag:iy,linedashed_vert:sy,linedashed_frag:ry,meshbasic_vert:ay,meshbasic_frag:oy,meshlambert_vert:ly,meshlambert_frag:cy,meshmatcap_vert:hy,meshmatcap_frag:uy,meshnormal_vert:fy,meshnormal_frag:dy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:gy,meshphysical_frag:vy,meshtoon_vert:xy,meshtoon_frag:yy,points_vert:_y,points_frag:My,shadow_vert:by,shadow_frag:Sy,sprite_vert:wy,sprite_frag:Ey},Bs=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ha(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pn(5,5,5),r=new kt({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:Fi});r.uniforms.tEquirect.value=e;let a=new Lt(i,r),o=e.minFilter;return e.minFilter===Ke&&(e.minFilter=Fe),new ls(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},ac=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ls(1,10,null),this._boxMesh=new Lt(new pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=pp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oc(s,t,e){return new Bs(s,{minFilter:Ke,generateMipmaps:t,type:mn,colorSpace:ea,depthBuffer:e})}function Tr(s,t,e){return new kt({name:s,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:Je,blending:Fi,depthTest:!1,depthWrite:!1})}function dp(s){return Tr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pp(s){return Tr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ty=256,mp=256,Ay=512,Eu=class{constructor(t){this._cubeMapGenerator=new ac(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(ic(6/r),16),Ty),o=Math.min(2*a,mp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=oc(a,!1,!1),n.texture.minFilter=Fe);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Ry());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ui||t.mapping===cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ic(i),mp),Ay);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Ry(){return Tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},yi={basic:{uniforms:on([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:on([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:on([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:on([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:on([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:on([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:on([xt.points,xt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:on([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:on([xt.common,xt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:on([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:on([xt.sprite,xt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:on([xt.common,xt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:on([xt.lights,xt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};yi.physical={uniforms:on([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var sc={r:0,b:0,g:0},Cy=new ee,Fp=new Vt;Fp.set(-1,0,0,0,1,0,0,0,1);function Py(s,t,e,n,i,r){let a=new Rt(0),o=i===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function x(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Ui||v===cs||v===va||v===xa)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(T):b=t.get(b)}return b}function p(T){let b=T.background,v=d.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(T,v));let S=T.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==S){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new Eu(s)),v.renderTarget=g.fromTexture(b,S,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function m(T){let b=!1,v=x(T);v===null?y(a,o):v&&v.isColor&&(y(v,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(T,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new Lt(new pn(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:Os(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fp),c.material.toneMapped=Qt.getTransfer(v.colorSpace)!==ae,(h!==v||u!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Lt(new Oe(2,2),new kt({name:"BackgroundMaterial",uniforms:Os(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(v.colorSpace)!==ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function y(T,b){T.getRGB(sc,yu(s)),e.buffers.color.setClear(sc.r,sc.g,sc.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),o=b,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:m,addToRenderList:_,dispose:M}}function Iy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,a=!1;function o(P,N,D,U,B){let z=!1,k=u(P,U,D,N);r!==k&&(r=k,c(r.object)),z=d(P,U,D,B),z&&g(P,U,D,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(P,N,D,U),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function u(P,N,D,U){let B=U.wireframe===!0,z=n[N.id];z===void 0&&(z={},n[N.id]=z);let k=P.isInstancedMesh===!0?P.id:0,J=z[k];J===void 0&&(J={},z[k]=J);let W=J[D.id];W===void 0&&(W={},J[D.id]=W);let Q=W[B];return Q===void 0&&(Q=f(l()),W[B]=Q),Q}function f(P){let N=[],D=[],U=[];for(let B=0;B<e;B++)N[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:U,object:P,attributes:{},index:null}}function d(P,N,D,U){let B=r.attributes,z=N.attributes,k=0,J=D.getAttributes();for(let W in J)if(J[W].location>=0){let mt=B[W],_t=z[W];if(_t===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(_t=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(_t=P.instanceColor)),mt===void 0||mt.attribute!==_t||_t&&mt.data!==_t.data)return!0;k++}return r.attributesNum!==k||r.index!==U}function g(P,N,D,U){let B={},z=N.attributes,k=0,J=D.getAttributes();for(let W in J)if(J[W].location>=0){let mt=z[W];mt===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(mt=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(mt=P.instanceColor));let _t={};_t.attribute=mt,mt&&mt.data&&(_t.data=mt.data),B[W]=_t,k++}r.attributes=B,r.attributesNum=k,r.index=U}function x(){let P=r.newAttributes;for(let N=0,D=P.length;N<D;N++)P[N]=0}function p(P){m(P,0)}function m(P,N){let D=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;D[P]=1,U[P]===0&&(s.enableVertexAttribArray(P),U[P]=1),B[P]!==N&&(s.vertexAttribDivisor(P,N),B[P]=N)}function _(){let P=r.newAttributes,N=r.enabledAttributes;for(let D=0,U=N.length;D<U;D++)N[D]!==P[D]&&(s.disableVertexAttribArray(D),N[D]=0)}function y(P,N,D,U,B,z,k){k===!0?s.vertexAttribIPointer(P,N,D,B,z):s.vertexAttribPointer(P,N,D,U,B,z)}function M(P,N,D,U){x();let B=U.attributes,z=D.getAttributes(),k=N.defaultAttributeValues;for(let J in z){let W=z[J];if(W.location>=0){let Q=B[J];if(Q===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){let mt=Q.normalized,_t=Q.itemSize,Wt=t.get(Q);if(Wt===void 0)continue;let K=Wt.buffer,ut=Wt.type,Mt=Wt.bytesPerElement,At=ut===s.INT||ut===s.UNSIGNED_INT||Q.gpuType===_l;if(Q.isInterleavedBufferAttribute){let dt=Q.data,Ht=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,we=Q.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Pt=0;Pt<W.locationSize;Pt++)m(W.location+Pt,dt.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)p(W.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Pt=0;Pt<W.locationSize;Pt++)y(W.location+Pt,_t/W.locationSize,ut,mt,Ht*Mt,(we+_t/W.locationSize*Pt)*Mt,At)}else{if(Q.isInstancedBufferAttribute){for(let dt=0;dt<W.locationSize;dt++)m(W.location+dt,Q.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let dt=0;dt<W.locationSize;dt++)p(W.location+dt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let dt=0;dt<W.locationSize;dt++)y(W.location+dt,_t/W.locationSize,ut,mt,_t*Mt,_t/W.locationSize*dt*Mt,At)}}else if(k!==void 0){let mt=k[J];if(mt!==void 0)switch(mt.length){case 2:s.vertexAttrib2fv(W.location,mt);break;case 3:s.vertexAttrib3fv(W.location,mt);break;case 4:s.vertexAttrib4fv(W.location,mt);break;default:s.vertexAttrib1fv(W.location,mt)}}}}_()}function T(){C();for(let P in n){let N=n[P];for(let D in N){let U=N[D];for(let B in U){let z=U[B];for(let k in z)h(z[k].object),delete z[k];delete U[B]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let N=n[P.id];for(let D in N){let U=N[D];for(let B in U){let z=U[B];for(let k in z)h(z[k].object),delete z[k];delete U[B]}}delete n[P.id]}function v(P){for(let N in n){let D=n[N];for(let U in D){let B=D[U];if(B[P.id]===void 0)continue;let z=B[P.id];for(let k in z)h(z[k].object),delete z[k];delete B[P.id]}}}function S(P){for(let N in n){let D=n[N],U=P.isInstancedMesh===!0?P.id:0,B=D[U];if(B!==void 0){for(let z in B){let k=B[z];for(let J in k)h(k[J].object),delete k[J];delete B[z]}delete D[U],Object.keys(D).length===0&&delete n[N]}}}function C(){A(),a=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Ly(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Dy(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==gn&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Rn&&v!==Cn&&!S&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:b}}function Ny(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Kn,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,y=_*4,M=m.clippingState||null;l.value=M,M=h(g,f,y,d);for(let T=0;T!==y;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,M=d;y!==x;++y,M+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var gp=256,Fy=3,Uy=20,Up=256,Op=16,Oy=3,By=new L,zy=new Rt,lc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ac(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=By}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(zy));let p=new ls(n,i,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gp,ic(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===cs?this._setSize(t.image.length===0?gp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=oc(t,!1,!1),n=Math.log2(t)-Fy;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ky(),this._integrationMaterial=Hy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Op);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Oy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Up*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vy());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ky(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Hy(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Op}},`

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
	`)}function Vy(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uy}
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
	`)}function Gy(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===va||d===xa)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new Bs(g.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===va||d===xa,x=d===Ui||d===cs;if(g||x){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new lc(s)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return g&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new lc(s)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===va?f.mapping=Ui:d===xa&&(f.mapping=cs),f}function l(f){let d=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Wy(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&li("WebGLRenderer: "+n+" extension not supported."),i}}}function Xy(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)t.update(x[p],s.ARRAY_BUFFER)}function u(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,y=p.count>=65535?la:oa,M=new y(Math.ceil(_/3)*6,1),T=M.array;if(x!==null){let v=x.array;m=x.version;for(let S=0,C=0;S<_;S+=3){let A=v[S+0],P=v[S+1],N=v[S+2];T[C++]=A,T[C++]=P,T[C++]=P,T[C++]=N,T[C++]=N,T[C++]=A}}else{m=p.version;for(let v=0,S=0;v<_;v+=3){let C=v+0,A=v+1,P=v+2;T[S++]=C,T[S++]=A,T[S++]=A,T[S++]=P,T[S++]=P,T[S++]=C}}M.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,M)}function f(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in i){let x=i[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function qy(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $y(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Yy(s,t,e){let n=new WeakMap,i=new ge;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let M=o.attributes.position.count*y,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*T*4*u),v=new ra(b,M,T,u);v.type=Cn,v.needsUpdate=!0;let S=y*4;for(let A=0;A<u;A++){let P=p[A],N=m[A],D=_[A],U=M*T*4*A;for(let B=0;B<P.count;B++){let z=B*S;d===!0&&(i.fromBufferAttribute(P,B),b[U+z+0]=i.x,b[U+z+1]=i.y,b[U+z+2]=i.z,b[U+z+3]=0),g===!0&&(i.fromBufferAttribute(N,B),b[U+z+4]=i.x,b[U+z+5]=i.y,b[U+z+6]=i.z,b[U+z+7]=0),x===!0&&(i.fromBufferAttribute(D,B),b[U+z+8]=i.x,b[U+z+9]=i.y,b[U+z+10]=i.z,b[U+z+11]=D.itemSize===4?i.w:1)}}f={count:u,texture:v,size:new zt(M,T)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Zy(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Jy={[Kh]:"LINEAR_TONE_MAPPING",[jh]:"REINHARD_TONE_MAPPING",[Qh]:"CINEON_TONE_MAPPING",[tu]:"ACES_FILMIC_TONE_MAPPING",[nu]:"AGX_TONE_MAPPING",[iu]:"NEUTRAL_TONE_MAPPING",[eu]:"CUSTOM_TONE_MAPPING"};function Ky(s,t,e,n,i,r){let a=new Ze(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ie;h.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let u=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Lt(h,u),d=new gl(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,_=null,y=[],M=!1,T=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let S=0;S<y.length;S++){let C=y[S];C.setSize&&C.setSize(b,v)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;let v=a.width,S=a.height;y.length>0&&o===null&&(o=new Ze(v,S,{type:mn,depthBuffer:!1,stencilBuffer:!1}),l=new Ze(v,S,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&y.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Li(v,S),r===!0&&(c.format=vi,c.type=Us)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<y.length;A++){let P=y[A];P.setSize&&P.setSize(v,S),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,v){if(p||b.toneMapping===gi&&y.length===0)return!1;if(_=v,v!==null){let S=v.width,C=v.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=gi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=m,p=!0;let v=performance.now(),S=(v-T)/1e3;T=v;let C=a,A=o;for(let P=0;P<y.length;P++){let N=y[P];N.enabled!==!1&&(N.render(b,A,C,S),N.needsSwap!==!1&&(C=A,A=A===o?l:o))}if(g!==b.outputColorSpace||x!==b.toneMapping){g=b.outputColorSpace,x=b.toneMapping,u.defines={},Qt.getTransfer(g)===ae&&(u.defines.SRGB_TRANSFER="");let P=Jy[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(_),b.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Bp=new Ue,zp=new Li(1,1),kp=new ua(1),Hp=new ra,Vp=new jo,Gp=new ha,vp=[],xp=[],yp=new Float32Array(16),_p=new Float32Array(9),Mp=new Float32Array(4);function Ar(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=vp[i];if(r===void 0&&(r=new Float32Array(i),vp[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function hc(s,t){let e=xp[t];e===void 0&&(e=new Int32Array(t),xp[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function jy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Qy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2fv(this.addr,t),ze(e,t)}}function t_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;s.uniform3fv(this.addr,t),ze(e,t)}}function e_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4fv(this.addr,t),ze(e,t)}}function n_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;Mp.set(n),s.uniformMatrix2fv(this.addr,!1,Mp),ze(e,n)}}function i_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;_p.set(n),s.uniformMatrix3fv(this.addr,!1,_p),ze(e,n)}}function s_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Be(e,n))return;yp.set(n),s.uniformMatrix4fv(this.addr,!1,yp),ze(e,n)}}function r_(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function a_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2iv(this.addr,t),ze(e,t)}}function o_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3iv(this.addr,t),ze(e,t)}}function l_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4iv(this.addr,t),ze(e,t)}}function c_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function h_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2uiv(this.addr,t),ze(e,t)}}function u_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3uiv(this.addr,t),ze(e,t)}}function f_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4uiv(this.addr,t),ze(e,t)}}function uc(s){return s.version===0&&(s.compareFunction=mu,s.needsUpdate=!0),s}function d_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=uc(zp):r=Bp,e.setTexture2D(t||r,i)}function p_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Vp,i)}function m_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=uc(kp):r=Gp,e.setTextureCube(t||r,i)}function g_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Hp,i)}function v_(s){switch(s){case 5126:return jy;case 35664:return Qy;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return a_;case 35668:case 35672:return o_;case 35669:case 35673:return l_;case 5125:return c_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function x_(s,t){s.uniform1fv(this.addr,t)}function y_(s,t){let e=Ar(t,this.size,2);s.uniform2fv(this.addr,e)}function __(s,t){let e=Ar(t,this.size,3);s.uniform3fv(this.addr,e)}function M_(s,t){let e=Ar(t,this.size,4);s.uniform4fv(this.addr,e)}function b_(s,t){let e=Ar(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function S_(s,t){let e=Ar(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function w_(s,t){let e=Ar(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function E_(s,t){s.uniform1iv(this.addr,t)}function T_(s,t){s.uniform2iv(this.addr,t)}function A_(s,t){s.uniform3iv(this.addr,t)}function R_(s,t){s.uniform4iv(this.addr,t)}function C_(s,t){s.uniform1uiv(this.addr,t)}function P_(s,t){s.uniform2uiv(this.addr,t)}function I_(s,t){s.uniform3uiv(this.addr,t)}function L_(s,t){s.uniform4uiv(this.addr,t)}function D_(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=uc(zp):a=Bp;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function N_(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Vp,r[a])}function F_(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=uc(kp):a=Gp;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function U_(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);Be(n,r)||(s.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Hp,r[a])}function O_(s){switch(s){case 5126:return x_;case 35664:return y_;case 35665:return __;case 35666:return M_;case 35674:return b_;case 35675:return S_;case 35676:return w_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return P_;case 36295:return I_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return U_}}var Tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v_(e.type)}},Au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O_(e.type)}},Ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Su=/(\w+)(\])?(\[|\.)?/g;function bp(s,t){s.seq.push(t),s.map[t.id]=t}function B_(s,t,e){let n=s.name,i=n.length;for(Su.lastIndex=0;;){let r=Su.exec(n),a=Su.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){bp(e,c===void 0?new Tu(o,s,t):new Au(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Ru(o),bp(e,u)),e=u}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);B_(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Sp(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var z_=37297,k_=0;function H_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var wp=new Vt;function V_(s){Qt._getMatrix(wp,Qt.workingColorSpace,s);let t=`mat3( ${wp.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(s)){case na:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ep(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+H_(s.getShaderSource(t),o)}else return r}function G_(s,t){let e=V_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W_={[Kh]:"Linear",[jh]:"Reinhard",[Qh]:"Cineon",[tu]:"ACESFilmic",[nu]:"AgX",[iu]:"Neutral",[eu]:"Custom"};function X_(s,t){let e=W_[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rc=new L;function q_(){Qt.getLuminanceCoefficients(rc);let s=rc.x.toFixed(4),t=rc.y.toFixed(4),e=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Aa).join(`
`)}function Y_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Aa(s){return s!==""}function Tp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ap(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cu(s){return s.replace(J_,K_)}function K_(s,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cu(e)}var j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rp(s){return s.replace(j_,Q_)}function Q_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Cp(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var t1={[ma]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function e1(s){return t1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n1={[cs]:"ENVMAP_MODE_REFRACTION"};function i1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":n1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var s1={[Jh]:"ENVMAP_BLENDING_MULTIPLY",[$d]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function r1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":s1[s.combine]||"ENVMAP_BLENDING_NONE"}function a1(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=e1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=i1(e),u=r1(e),f=$_(e),d=Y_(r),g=i.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Aa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Aa).join(`
`),p.length>0&&(p+=`
`)):(x=[Cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),p=[Cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?Yt.tonemapping_pars_fragment:"",e.toneMapping!==gi?X_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,G_("linearToOutputTexel",e.outputColorSpace),q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),a=Cu(a),a=Tp(a,e),a=Ap(a,e),o=Cu(o),o=Tp(o,e),o=Ap(o,e),a=Rp(a),o=Rp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=m+x+a,y=m+p+o,M=Sp(i,i.VERTEX_SHADER,_),T=Sp(i,i.FRAGMENT_SHADER,y);i.attachShader(g,M),i.attachShader(g,T),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function b(A){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(g)||"",N=i.getShaderInfoLog(M)||"",D=i.getShaderInfoLog(T)||"",U=P.trim(),B=N.trim(),z=D.trim(),k=!0,J=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,M,T);else{let W=Ep(i,M,"vertex"),Q=Ep(i,T,"fragment");Dt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+U+`
`+W+`
`+Q)}else U!==""?Nt("WebGLProgram: Program Info Log:",U):(B===""||z==="")&&(J=!1);J&&(A.diagnostics={runnable:k,programLog:U,vertexShader:{log:B,prefix:x},fragmentShader:{log:z,prefix:p}})}i.deleteShader(M),i.deleteShader(T),v=new Er(i,g),S=Z_(i,g)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,z_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var o1=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Iu(t),e.set(t,n)),n}},Iu=class{constructor(t){this.id=o1++,this.code=t,this.usedTimes=0}};function l1(s){return s===hs||s===Sa||s===wa}function c1(s,t,e,n,i,r){let a=new vr,o=new Pu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,S,C,A,P,N){let D=A.fog,U=P.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||B,z),J=f[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&Nt("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,mt=Q!==void 0?Q.length:0,_t=0;U.morphAttributes.position!==void 0&&(_t=1),U.morphAttributes.normal!==void 0&&(_t=2),U.morphAttributes.color!==void 0&&(_t=3);let Wt,K,ut,Mt;if(J){let vt=yi[J];Wt=vt.vertexShader,K=vt.fragmentShader}else{Wt=v.vertexShader,K=v.fragmentShader;let vt=o.getVertexShaderStage(v),$t=o.getFragmentShaderStage(v);o.update(v,vt,$t),ut=vt.id,Mt=$t.id}let At=s.getRenderTarget(),dt=s.state.buffers.depth.getReversed(),Ht=P.isInstancedMesh===!0,we=P.isBatchedMesh===!0,Pt=!!v.map,ne=!!v.matcap,ce=!!k,Kt=ce&&k.isPMREMTexture===!0,$e=!!v.aoMap,Ee=!!v.lightMap,Ln=!!v.bumpMap&&v.wireframe===!1,ve=!!v.normalMap,Wn=!!v.displacementMap,Ye=!!v.emissiveMap,Sn=!!v.metalnessMap,Dn=!!v.roughnessMap,Nn=v.anisotropy>0,O=v.clearcoat>0,Fn=v.diffuseRoughness>0,xe=v.dispersion>0,ye=v.retroreflectivity>0,ot=v.iridescence>0,Le=v.sheen>0,Ut=v.transmission>0,Gt=Nn&&!!v.anisotropyMap,R=O&&!!v.clearcoatMap,w=O&&!!v.clearcoatNormalMap,H=O&&!!v.clearcoatRoughnessMap,tt=Fn&&!!v.diffuseRoughnessMap,j=ot&&!!v.iridescenceMap,rt=ot&&!!v.iridescenceThicknessMap,lt=Le&&!!v.sheenColorMap,Y=Le&&!!v.sheenRoughnessMap,Z=!!v.specularMap,at=!!v.specularColorMap,bt=!!v.specularIntensityMap,I=Ut&&!!v.transmissionMap,$=Ut&&!!v.thicknessMap,et=!!v.gradientMap,st=!!v.alphaMap,ft=v.alphaTest>0,gt=!!v.alphaHash,Ot=!!v.extensions,nt=gi;v.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(nt=s.toneMapping);let qt=Kt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Tt={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Wt,fragmentShader:K,defines:v.defines,customVertexShaderID:ut,customFragmentShaderID:Mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:we,batchingColor:we&&P._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&P.instanceColor!==null,instancingMorph:Ht&&P.morphTexture!==null,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Qt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:ne,envMap:ce,envMapMode:ce&&k.mapping,envMapPMREM:Kt,envMapMaxLod:Kt?qt.length-1:null,envMapSize:Kt?qt[0].width:null,aoMap:$e,lightMap:Ee,bumpMap:Ln,normalMap:ve,displacementMap:Wn,emissiveMap:Ye,normalMapObjectSpace:ve&&v.normalMapType===Kd,normalMapTangentSpace:ve&&v.normalMapType===fu,packedNormalMap:ve&&v.normalMapType===fu&&l1(v.normalMap.format),metalnessMap:Sn,roughnessMap:Dn,anisotropy:Nn,anisotropyMap:Gt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:Fn,diffuseRoughnessMap:tt,dispersion:xe,retroreflection:ye,iridescence:ot,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:Le,sheenColorMap:lt,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:at,specularIntensityMap:bt,transmission:Ut,transmissionMap:I,thicknessMap:$,gradientMap:et,opaque:v.transparent===!1&&v.blending===Sr&&v.alphaToCoverage===!1,alphaMap:st,alphaTest:ft,alphaHash:gt,combine:v.combine,mapUv:Pt&&d(v.map.channel),aoMapUv:$e&&d(v.aoMap.channel),lightMapUv:Ee&&d(v.lightMap.channel),bumpMapUv:Ln&&d(v.bumpMap.channel),normalMapUv:ve&&d(v.normalMap.channel),displacementMapUv:Wn&&d(v.displacementMap.channel),emissiveMapUv:Ye&&d(v.emissiveMap.channel),metalnessMapUv:Sn&&d(v.metalnessMap.channel),roughnessMapUv:Dn&&d(v.roughnessMap.channel),anisotropyMapUv:Gt&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(v.sheenRoughnessMap.channel),specularMapUv:Z&&d(v.specularMap.channel),specularColorMapUv:at&&d(v.specularColorMap.channel),specularIntensityMapUv:bt&&d(v.specularIntensityMap.channel),transmissionMapUv:I&&d(v.transmissionMap.channel),thicknessMapUv:$&&d(v.thicknessMap.channel),alphaMapUv:st&&d(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ve||Nn),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(Pt||st),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:_t,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&Qt.getTransfer(v.map.colorSpace)===ae,decodeVideoTextureEmissive:Ye&&v.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(v.emissiveMap.colorSpace)===ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===be,flipSided:v.side===Je,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ot&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&v.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(p(S,v),m(S,v)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let S=f[v.type],C;if(S){let A=yi[S];C=hp.clone(A.uniforms)}else C=v.uniforms;return C}function y(v,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new a1(s,S,v,i),c.push(C),h.set(S,C)),C}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:b}}function h1(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function u1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Pp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ip(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,x,p,m){let _=s[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},s[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=g,_.materialVariant=a(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=p,_.group=m),t++,_}function l(f,d,g,x,p,m,_){_.reversedDepth===!0&&(p=-p);let y=o(f,d,g,x,p,m);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):e.push(y)}function c(f,d,g,x,p,m){let _=o(f,d,g,x,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?i.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||u1),n.length>1&&n.sort(d||Pp),i.length>1&&i.sort(d||Pp)}function u(){for(let f=t,d=s.length;f<d;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function f1(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Ip,s.set(n,[a])):i>=r.length?(a=new Ip,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function d1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Rt};break;case"SpotLight":e={position:new L,direction:new L,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function p1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var m1=0;function g1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function v1(s){let t=new d1,e=p1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new L,r=new ee,a=new ee;function o(c){let h=0,u=0,f=0,d=0,g=0,x=0,p=0,m=0,_=0,y=0,M=0,T=0,b=0,v=0,S=0,C=0;c.sort(g1);for(let P=0,N=c.length;P<N;P++){let D=c[P],U=D.color,B=D.intensity,z=D.distance,k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===hs?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=U.r*B,u+=U.g*B,f+=U.b*B;else if(D.isSunLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=k;let mt=W.getViewportCount();for(let _t=0;_t<mt;_t++)n.sunShadowMatrix[x+_t]=W.getMatrix(_t),n.sunShadowCascade[x+_t]=W._cascadeData[_t];x+=mt,g++}n.sun[d]=J,d++}else if(D.isDirectionalLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=D.shadow.matrix,T++}n.directional[p]=J,p++}else if(D.isSpotLight){let J=t.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(U).multiplyScalar(B),J.distance=z,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[_]=J;let W=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,W.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[_]=W.matrix,D.castShadow){let Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=k,v++}_++}else if(D.isRectAreaLight){let J=t.get(D);J.color.copy(U).multiplyScalar(B),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[y]=J,y++}else if(D.isPointLight){let J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){let W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=D.shadow.matrix,b++}n.point[m]=J,m++}else if(D.isHemisphereLight){let J=t.get(D);J.skyColor.copy(D.color).multiplyScalar(B),J.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[M]=J,M++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==y||A.hemiLength!==M||A.numSunShadows!==g||A.numDirectionalShadows!==T||A.numPointShadows!==b||A.numSpotShadows!==v||A.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=y,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,A.sunLength=d,A.directionalLength=p,A.pointLength=m,A.spotLength=_,A.rectAreaLength=y,A.hemiLength=M,A.numSunShadows=g,A.numDirectionalShadows=T,A.numPointShadows=b,A.numSpotShadows=v,A.numSpotMaps=S,n.version=m1++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),f++}else if(M.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Lp(s){let t=new v1(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function x1(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Lp(s),t.set(i,[o])):r>=a.length?(o=new Lp(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var y1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_1=`uniform sampler2D shadow_pass;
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
}`,M1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],b1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Dp=new ee,Ta=new L,wu=new L;function S1(s,t,e){let n=new Ps,i=new zt,r=new zt,a=new ge,o=new sl,l=new rl,c={},h=e.maxTextureSize,u={[di]:Je,[Je]:di,[be]:be},f=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:y1,fragmentShader:_1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ie;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Lt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ma;let m=this.type;this.render=function(b,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Id&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ma);let C=s.getRenderTarget(),A=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Fi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=m!==this.type;D&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(B=>B.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,B=b.length;U<B;U++){let z=b[U],k=z.shadow;if(k===void 0){Nt("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let J=k.getFrameExtents();i.multiply(J),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,k.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===br){if(z.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ze(i.x,i.y,{format:hs,type:mn,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Li(i.x,i.y,Cn),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=ci,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Me,k.map.depthTexture.magFilter=Me}else z.isPointLight?(k.map=new Bs(i.x),k.map.depthTexture=new ua(i.x,ti)):(k.map=new Ze(i.x,i.y),k.map.depthTexture=new Li(i.x,i.y,ti)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=ci,this.type===ma?(k.map.depthTexture.compareFunction=W?pu:du,k.map.depthTexture.minFilter=Fe,k.map.depthTexture.magFilter=Fe):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Me,k.map.depthTexture.magFilter=Me);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,S);let mt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let _t=0;_t<Q;_t++){let Wt=k.getCamera(_t);if(z.isPointLight){let K=k.camera,ut=k.matrix,Mt=z.distance||K.far;Mt!==K.far&&(K.far=Mt,K.updateProjectionMatrix()),Ta.setFromMatrixPosition(z.matrixWorld),K.position.copy(Ta),wu.copy(K.position),wu.add(M1[_t]),K.up.copy(b1[_t]),K.lookAt(wu),K.updateMatrixWorld(),ut.makeTranslation(-Ta.x,-Ta.y,-Ta.z),Dp.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Dp,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,_t),s.clear();else{_t===0&&(s.setRenderTarget(k.map),s.clear());let K=k.getViewport(_t);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(a)}n=k.getFrustum(_t),M(v,S,Wt,z,mt,this.type)}k.isPointLightShadow!==!0&&this.type===br&&_(k,S),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(C,A,P)};function _(b,v){let S=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ze(i.x,i.y,{format:hs,type:mn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(v,null,S,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(v,null,S,d,x,null)}function y(b,v,S,C){let A=null,P=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)A=P;else if(A=S.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=A.uuid,D=v.uuid,U=c[N];U===void 0&&(U={},c[N]=U);let B=U[D];B===void 0&&(B=A.clone(),U[D]=B,v.addEventListener("dispose",T)),A=B}if(A.visible=v.visible,A.wireframe=v.wireframe,C===br?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:u[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=s.properties.get(A);N.light=S}return A}function M(b,v,S,C,A,P){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===br)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let U=t.update(b),B=b.material;if(Array.isArray(B)){let z=U.groups;for(let k=0,J=z.length;k<J;k++){let W=z[k],Q=B[W.materialIndex];if(Q&&Q.visible){let mt=y(b,Q,C,P);b.onBeforeShadow(s,b,v,S,U,mt,W),s.renderBufferDirect(S,null,U,mt,b,W),b.onAfterShadow(s,b,v,S,U,mt,W)}}}else if(B.visible){let z=y(b,B,C,P);b.onBeforeShadow(s,b,v,S,U,z,null),s.renderBufferDirect(S,null,U,z,b,null),b.onAfterShadow(s,b,v,S,U,z,null)}}let D=b.children;for(let U=0,B=D.length;U<B;U++)M(D[U],v,S,C,A,P)}function T(b){b.target.removeEventListener("dispose",T);for(let S in c){let C=c[S],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function w1(s,t){function e(){let I=!1,$=new ge,et=null,st=new ge(0,0,0,0);return{setMask:function(ft){et!==ft&&!I&&(s.colorMask(ft,ft,ft,ft),et=ft)},setLocked:function(ft){I=ft},setClear:function(ft,gt,Ot,nt,qt){qt===!0&&(ft*=nt,gt*=nt,Ot*=nt),$.set(ft,gt,Ot,nt),st.equals($)===!1&&(s.clearColor(ft,gt,Ot,nt),st.copy($))},reset:function(){I=!1,et=null,st.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,et=null,st=null,ft=null;return{setReversed:function(gt){if($!==gt){let Ot=t.get("EXT_clip_control");gt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),$=gt;let nt=ft;ft=null,this.setClear(nt)}},getReversed:function(){return $},setTest:function(gt){gt?dt(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(gt){et!==gt&&!I&&(s.depthMask(gt),et=gt)},setFunc:function(gt){if($&&(gt=lp[gt]),st!==gt){switch(gt){case ko:s.depthFunc(s.NEVER);break;case Ho:s.depthFunc(s.ALWAYS);break;case Vo:s.depthFunc(s.LESS);break;case pr:s.depthFunc(s.LEQUAL);break;case Go:s.depthFunc(s.EQUAL);break;case Wo:s.depthFunc(s.GEQUAL);break;case Xo:s.depthFunc(s.GREATER);break;case qo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=gt}},setLocked:function(gt){I=gt},setClear:function(gt){ft!==gt&&(ft=gt,$&&(gt=1-gt),s.clearDepth(gt))},reset:function(){I=!1,et=null,st=null,ft=null,$=!1}}}function i(){let I=!1,$=null,et=null,st=null,ft=null,gt=null,Ot=null,nt=null,qt=null;return{setTest:function(Tt){I||(Tt?dt(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(Tt){$!==Tt&&!I&&(s.stencilMask(Tt),$=Tt)},setFunc:function(Tt,vt,$t){(et!==Tt||st!==vt||ft!==$t)&&(s.stencilFunc(Tt,vt,$t),et=Tt,st=vt,ft=$t)},setOp:function(Tt,vt,$t){(gt!==Tt||Ot!==vt||nt!==$t)&&(s.stencilOp(Tt,vt,$t),gt=Tt,Ot=vt,nt=$t)},setLocked:function(Tt){I=Tt},setClear:function(Tt){qt!==Tt&&(s.clearStencil(Tt),qt=Tt)},reset:function(){I=!1,$=null,et=null,st=null,ft=null,gt=null,Ot=null,nt=null,qt=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,y=null,M=null,T=null,b=null,v=null,S=new Rt(0,0,0),C=0,A=!1,P=null,N=null,D=null,U=null,B=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=J>=2);let Q=null,mt={},_t=s.getParameter(s.SCISSOR_BOX),Wt=s.getParameter(s.VIEWPORT),K=new ge().fromArray(_t),ut=new ge().fromArray(Wt);function Mt(I,$,et,st){let ft=new Uint8Array(4),gt=s.createTexture();s.bindTexture(I,gt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ot=0;Ot<et;Ot++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D($+Ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return gt}let At={};At[s.TEXTURE_2D]=Mt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=Mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=Mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=Mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(s.DEPTH_TEST),a.setFunc(pr),ve(!1),Wn($h),dt(s.CULL_FACE),Ee(Fi);function dt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Ht(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function we(I,$){return I===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===$&&f[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),f[s.DRAW_FRAMEBUFFER]=$,f[s.READ_FRAMEBUFFER]=$,!0):f[I]===$?!1:(s.bindFramebuffer(I,$),f[I]=$,!0)}function Pt(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),f[I]||null}function ne(I,$){let et=g,st=!1;if(I){et=d.get($),et===void 0&&(et=[],d.set($,et));let ft=I.textures;if(et.length!==ft.length||et[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,Ot=ft.length;gt<Ot;gt++)et[gt]=s.COLOR_ATTACHMENT0+gt;et.length=ft.length,st=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,st=!0);st&&s.drawBuffers(et)}function ce(I){return x!==I?(s.useProgram(I),x=I,!0):!1}let Kt={[Ns]:s.FUNC_ADD,[Ld]:s.FUNC_SUBTRACT,[Dd]:s.FUNC_REVERSE_SUBTRACT};Kt[Nd]=s.MIN,Kt[Fd]=s.MAX;let $e={[Ud]:s.ZERO,[mi]:s.ONE,[Od]:s.SRC_COLOR,[ga]:s.SRC_ALPHA,[Vd]:s.SRC_ALPHA_SATURATE,[kd]:s.DST_COLOR,[Bd]:s.DST_ALPHA,[xl]:s.ONE_MINUS_SRC_COLOR,[Fs]:s.ONE_MINUS_SRC_ALPHA,[Hd]:s.ONE_MINUS_DST_COLOR,[zd]:s.ONE_MINUS_DST_ALPHA,[Gd]:s.CONSTANT_COLOR,[Wd]:s.ONE_MINUS_CONSTANT_COLOR,[Xd]:s.CONSTANT_ALPHA,[qd]:s.ONE_MINUS_CONSTANT_ALPHA};function Ee(I,$,et,st,ft,gt,Ot,nt,qt,Tt){if(I===Fi){p===!0&&(Ht(s.BLEND),p=!1);return}if(p===!1&&(dt(s.BLEND),p=!0),I!==pi){if(I!==m||Tt!==A){if((_!==Ns||T!==Ns)&&(s.blendEquation(s.FUNC_ADD),_=Ns,T=Ns),Tt)switch(I){case Sr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ds:s.blendFunc(s.ONE,s.ONE);break;case Yh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Dt("WebGLState: Invalid blending: ",I);break}else switch(I){case Sr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Yh:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zh:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",I);break}y=null,M=null,b=null,v=null,S.set(0,0,0),C=0,m=I,A=Tt}return}ft=ft||$,gt=gt||et,Ot=Ot||st,($!==_||ft!==T)&&(s.blendEquationSeparate(Kt[$],Kt[ft]),_=$,T=ft),(et!==y||st!==M||gt!==b||Ot!==v)&&(s.blendFuncSeparate($e[et],$e[st],$e[gt],$e[Ot]),y=et,M=st,b=gt,v=Ot),(nt.equals(S)===!1||qt!==C)&&(s.blendColor(nt.r,nt.g,nt.b,qt),S.copy(nt),C=qt),m=I,A=!1}function Ln(I,$){I.side===be?Ht(s.CULL_FACE):dt(s.CULL_FACE);let et=I.side===Je;$&&(et=!et),ve(et),I.blending===Sr&&I.transparent===!1?Ee(Fi):Ee(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let st=I.stencilWrite;o.setTest(st),st&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Sn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function ve(I){P!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),P=I)}function Wn(I){I!==Cd?(dt(s.CULL_FACE),I!==N&&(I===$h?s.cullFace(s.BACK):I===Pd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),N=I}function Ye(I){I!==D&&(k&&s.lineWidth(I),D=I)}function Sn(I,$,et){I?(dt(s.POLYGON_OFFSET_FILL),(U!==$||B!==et)&&(U=$,B=et,a.getReversed()&&($=-$,et=-et),s.polygonOffset($,et))):Ht(s.POLYGON_OFFSET_FILL)}function Dn(I){I?dt(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function Nn(I){I===void 0&&(I=s.TEXTURE0+z-1),Q!==I&&(s.activeTexture(I),Q=I)}function O(I,$,et){et===void 0&&(Q===null?et=s.TEXTURE0+z-1:et=Q);let st=mt[et];st===void 0&&(st={type:void 0,texture:void 0},mt[et]=st),(st.type!==I||st.texture!==$)&&(Q!==et&&(s.activeTexture(et),Q=et),s.bindTexture(I,$||At[I]),st.type=I,st.texture=$)}function Fn(){let I=mt[Q];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function xe(){try{s.compressedTexImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function ye(){try{s.compressedTexImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function ot(){try{s.texSubImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function Le(){try{s.texSubImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function Ut(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function Gt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function R(){try{s.texStorage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function w(){try{s.texStorage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function H(){try{s.texImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function tt(){try{s.texImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function j(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function rt(I,$){u[I]!==$&&(s.pixelStorei(I,$),u[I]=$)}function lt(I){K.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function Y(I){ut.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),ut.copy(I))}function Z(I,$){let et=c.get($);et===void 0&&(et=new WeakMap,c.set($,et));let st=et.get(I);st===void 0&&(st=s.getUniformBlockIndex($,I.name),s.uniformBlockBinding($,st,st),et.set(I,st))}function at(I,$,et){let ft=c.get($).get(I);l[ft]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,ft,et),l[ft]=et)}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,mt={},f={},l={},d=new WeakMap,g=[],x=null,p=!1,m=null,_=null,y=null,M=null,T=null,b=null,v=null,S=new Rt(0,0,0),C=0,A=!1,P=null,N=null,D=null,U=null,B=null,K.set(0,0,s.canvas.width,s.canvas.height),ut.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:Ht,bindFramebuffer:we,getBoundFramebuffer:Pt,drawBuffers:ne,useProgram:ce,setBlending:Ee,setMaterial:Ln,setFlipSided:ve,setCullFace:Wn,setLineWidth:Ye,setPolygonOffset:Sn,setScissorTest:Dn,activeTexture:Nn,bindTexture:O,unbindTexture:Fn,compressedTexImage2D:xe,compressedTexImage3D:ye,texImage2D:H,texImage3D:tt,pixelStorei:rt,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:at,texStorage2D:R,texStorage3D:w,texSubImage2D:ot,texSubImage3D:Le,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Gt,scissor:lt,viewport:Y,reset:bt}}function E1(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return p?new OffscreenCanvas(R,w):sa("canvas")}function _(R,w,H){let tt=1,j=Gt(R);if((j.width>H||j.height>H)&&(tt=H/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let rt=Math.floor(tt*j.width),lt=Math.floor(tt*j.height);f===void 0&&(f=m(rt,lt));let Y=w?m(rt,lt):f;return Y.width=rt,Y.height=lt,Y.getContext("2d").drawImage(R,0,0,rt,lt),Nt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+rt+"x"+lt+")."),Y}else return"data"in R&&Nt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function y(R){return R.type===Cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){s.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(R,w,H,tt,j,rt=!1){if(R!==null){if(s[R]!==void 0)return s[R];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=w;if(w===s.RED&&(H===s.FLOAT&&(Y=s.R32F),H===s.HALF_FLOAT&&(Y=s.R16F),H===s.UNSIGNED_BYTE&&(Y=s.R8),H===s.UNSIGNED_SHORT&&lt&&(Y=lt.R16_EXT),H===s.SHORT&&lt&&(Y=lt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.R8UI),H===s.UNSIGNED_SHORT&&(Y=s.R16UI),H===s.UNSIGNED_INT&&(Y=s.R32UI),H===s.BYTE&&(Y=s.R8I),H===s.SHORT&&(Y=s.R16I),H===s.INT&&(Y=s.R32I)),w===s.RG&&(H===s.FLOAT&&(Y=s.RG32F),H===s.HALF_FLOAT&&(Y=s.RG16F),H===s.UNSIGNED_BYTE&&(Y=s.RG8),H===s.UNSIGNED_SHORT&&lt&&(Y=lt.RG16_EXT),H===s.SHORT&&lt&&(Y=lt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RG8UI),H===s.UNSIGNED_SHORT&&(Y=s.RG16UI),H===s.UNSIGNED_INT&&(Y=s.RG32UI),H===s.BYTE&&(Y=s.RG8I),H===s.SHORT&&(Y=s.RG16I),H===s.INT&&(Y=s.RG32I)),w===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),H===s.UNSIGNED_INT&&(Y=s.RGB32UI),H===s.BYTE&&(Y=s.RGB8I),H===s.SHORT&&(Y=s.RGB16I),H===s.INT&&(Y=s.RGB32I)),w===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),H===s.UNSIGNED_INT&&(Y=s.RGBA32UI),H===s.BYTE&&(Y=s.RGBA8I),H===s.SHORT&&(Y=s.RGBA16I),H===s.INT&&(Y=s.RGBA32I)),w===s.RGB&&(H===s.UNSIGNED_SHORT&&lt&&(Y=lt.RGB16_EXT),H===s.SHORT&&lt&&(Y=lt.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),w===s.RGBA){let Z=rt?na:Qt.getTransfer(j);H===s.FLOAT&&(Y=s.RGBA32F),H===s.HALF_FLOAT&&(Y=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Y=Z===ae?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&lt&&(Y=lt.RGBA16_EXT),H===s.SHORT&&lt&&(Y=lt.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(R,w){let H;return R?w===null||w===ti||w===Us?H=s.DEPTH24_STENCIL8:w===Cn?H=s.DEPTH32F_STENCIL8:w===wr&&(H=s.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ti||w===Us?H=s.DEPTH_COMPONENT24:w===Cn?H=s.DEPTH_COMPONENT32F:w===wr&&(H=s.DEPTH_COMPONENT16),H}function S(R,w){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==Me&&R.minFilter!==Fe?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function C(R){let w=new WeakRef(R);n.get(R).__ref=w,g.add(w),x.register(R,w,w)}function A(R){let w=n.get(R).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function P(R){D(R.target)}function N(R){U(R.target)}function D(R){R.removeEventListener("dispose",P),A(R),z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function U(R){R.removeEventListener("dispose",N),A(R),J(R)}function B(){for(let R of g){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):D(w))}g.clear(),u.clear()}function z(R){let w=n.get(R);if(w.__webglInit===void 0)return;let H=R.source,tt=d.get(H);if(tt){let j=tt[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(R),Object.keys(tt).length===0&&d.delete(H)}n.remove(R)}function k(R){let w=n.get(R);s.deleteTexture(w.__webglTexture);let H=R.source,tt=d.get(H);delete tt[w.__cacheKey],a.memory.textures--}function J(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&D(H),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let rt=0;rt<w.__webglFramebuffer[j].length;rt++)s.deleteFramebuffer(w.__webglFramebuffer[j][rt]);else s.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)s.deleteFramebuffer(w.__webglFramebuffer[j]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let tt=R.textures;for(let j=0,rt=tt.length;j<rt;j++){let lt=n.get(tt[j]);lt.__webglTexture&&(s.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(tt[j])}n.remove(R)}let W=0;function Q(){W=0}function mt(){return W}function _t(R){W=R}function Wt(){let R=W;return R>=i.maxTextures&&Nt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,R}function K(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ut(R,w){let H=n.get(R);if(R.isVideoTexture&&Le(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let tt=R.image;if(tt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(H,R,w);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+w)}function Mt(R,w){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Ee(H,R,w);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+w)}function At(R,w){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Ee(H,R,w);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+w)}function dt(R,w){let H=n.get(R);if(R.version>0&&H.__version!==R.version){Ln(H,R,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+w)}let Ht={[Bn]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[$o]:s.MIRRORED_REPEAT},we={[Me]:s.NEAREST,[yl]:s.NEAREST_MIPMAP_NEAREST,[ru]:s.NEAREST_MIPMAP_LINEAR,[Fe]:s.LINEAR,[Zd]:s.LINEAR_MIPMAP_NEAREST,[Ke]:s.LINEAR_MIPMAP_LINEAR},Pt={[Qd]:s.NEVER,[mu]:s.ALWAYS,[tp]:s.LESS,[du]:s.LEQUAL,[ep]:s.EQUAL,[pu]:s.GEQUAL,[np]:s.GREATER,[ip]:s.NOTEQUAL};function ne(R,w){let H=w.magFilter,tt=w.minFilter;if(w.type===Cn&&w.format!==ci&&w.format!==vi&&t.has("OES_texture_float_linear")===!1&&((H!==Me||tt!==Me&&tt!==yl)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Me,tt=tt!==Me&&tt!==Fe&&w.mipmaps.length>0?yl:Me),s.texParameteri(R,s.TEXTURE_WRAP_S,Ht[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Ht[w.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Ht[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,we[H]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,we[tt]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Me||w.minFilter!==ru&&w.minFilter!==Ke||w.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ce(R,w){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",P),C(w));let tt=w.source,j=d.get(tt);j===void 0&&(j={},d.set(tt,j));let rt=K(w);if(rt!==R.__cacheKey){j[rt]===void 0&&(j[rt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[rt].usedTimes++;let lt=j[R.__cacheKey];lt!==void 0&&(j[R.__cacheKey].usedTimes--,lt.usedTimes===0&&k(w)),R.__cacheKey=rt,R.__webglTexture=j[rt].texture}return H}function Kt(R,w,H){return Math.floor(Math.floor(R/H)/w)}function $e(R,w,H,tt){let rt=R.updateRanges;if(rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,H,tt,w.data);else{rt.sort((bt,I)=>bt.start-I.start);let lt=0;for(let bt=1;bt<rt.length;bt++){let I=rt[lt],$=rt[bt],et=I.start+I.count,st=Kt($.start,w.width,4),ft=Kt(I.start,w.width,4);$.start<=et+1&&st===ft&&Kt($.start+$.count-1,w.width,4)===st?I.count=Math.max(I.count,$.start+$.count-I.start):(++lt,rt[lt]=$)}rt.length=lt+1;let Y=e.getParameter(s.UNPACK_ROW_LENGTH),Z=e.getParameter(s.UNPACK_SKIP_PIXELS),at=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let bt=0,I=rt.length;bt<I;bt++){let $=rt[bt],et=Math.floor($.start/4),st=Math.ceil($.count/4),ft=et%w.width,gt=Math.floor(et/w.width),Ot=st,nt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(s.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(s.TEXTURE_2D,0,ft,gt,Ot,nt,H,tt,w.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Y),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(s.UNPACK_SKIP_ROWS,at)}}function Ee(R,w,H){let tt=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(tt=s.TEXTURE_3D);let j=ce(R,w),rt=w.source;e.bindTexture(tt,R.__webglTexture,s.TEXTURE0+H);let lt=n.get(rt);if(rt.version!==lt.__version||j===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let nt=Qt.getPrimaries(Qt.workingColorSpace),qt=w.colorSpace===Pn?null:Qt.getPrimaries(w.colorSpace),Tt=w.colorSpace===Pn||nt===qt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let Z=_(w.image,!1,i.maxTextureSize);Z=Ut(w,Z);let at=r.convert(w.format,w.colorSpace),bt=r.convert(w.type),I=b(w.internalFormat,at,bt,w.normalized,w.colorSpace,w.isVideoTexture);ne(tt,w);let $,et=w.mipmaps,st=w.isVideoTexture!==!0,ft=lt.__version===void 0||j===!0,gt=rt.dataReady,Ot=S(w,Z);if(w.isDepthTexture)I=v(w.format===vi,w.type),ft&&(st?e.texStorage2D(s.TEXTURE_2D,1,I,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,I,Z.width,Z.height,0,at,bt,null));else if(w.isDataTexture)if(et.length>0){st&&ft&&e.texStorage2D(s.TEXTURE_2D,Ot,I,et[0].width,et[0].height);for(let nt=0,qt=et.length;nt<qt;nt++)$=et[nt],st?gt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,$.width,$.height,at,bt,$.data):e.texImage2D(s.TEXTURE_2D,nt,I,$.width,$.height,0,at,bt,$.data);w.generateMipmaps=!1}else st?(ft&&e.texStorage2D(s.TEXTURE_2D,Ot,I,Z.width,Z.height),gt&&$e(w,Z,at,bt)):e.texImage2D(s.TEXTURE_2D,0,I,Z.width,Z.height,0,at,bt,Z.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){st&&ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ot,I,et[0].width,et[0].height,Z.depth);for(let nt=0,qt=et.length;nt<qt;nt++)if($=et[nt],w.format!==gn)if(at!==null)if(st){if(gt)if(w.layerUpdates.size>0){let Tt=bu($.width,$.height,w.format,w.type);for(let vt of w.layerUpdates){let $t=$.data.subarray(vt*Tt/$.data.BYTES_PER_ELEMENT,(vt+1)*Tt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,vt,$.width,$.height,1,at,$t)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,$.width,$.height,Z.depth,at,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,nt,I,$.width,$.height,Z.depth,0,$.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?gt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,nt,0,0,0,$.width,$.height,Z.depth,at,bt,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,nt,I,$.width,$.height,Z.depth,0,at,bt,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{st&&ft&&e.texStorage2D(s.TEXTURE_2D,Ot,I,et[0].width,et[0].height);for(let nt=0,qt=et.length;nt<qt;nt++)$=et[nt],w.format!==gn?at!==null?st?gt&&e.compressedTexSubImage2D(s.TEXTURE_2D,nt,0,0,$.width,$.height,at,$.data):e.compressedTexImage2D(s.TEXTURE_2D,nt,I,$.width,$.height,0,$.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?gt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,$.width,$.height,at,bt,$.data):e.texImage2D(s.TEXTURE_2D,nt,I,$.width,$.height,0,at,bt,$.data)}else if(w.isDataArrayTexture)if(st){if(ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ot,I,Z.width,Z.height,Z.depth),gt)if(w.layerUpdates.size>0){let nt=bu(Z.width,Z.height,w.format,w.type);for(let qt of w.layerUpdates){let Tt=Z.data.subarray(qt*nt/Z.data.BYTES_PER_ELEMENT,(qt+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,qt,Z.width,Z.height,1,at,bt,Tt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,bt,Z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,at,bt,Z.data);else if(w.isData3DTexture)st?(ft&&e.texStorage3D(s.TEXTURE_3D,Ot,I,Z.width,Z.height,Z.depth),gt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,bt,Z.data)):e.texImage3D(s.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,at,bt,Z.data);else if(w.isFramebufferTexture){if(ft)if(st)e.texStorage2D(s.TEXTURE_2D,Ot,I,Z.width,Z.height);else{let nt=Z.width,qt=Z.height;for(let Tt=0;Tt<Ot;Tt++)e.texImage2D(s.TEXTURE_2D,Tt,I,nt,qt,0,at,bt,null),nt>>=1,qt>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let nt=s.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==nt){nt.appendChild(Z),u.add(w),nt.onpaint=$t=>{let Pe=$t.changedElements;for(let Xn of u)Pe.includes(Xn.image)&&(Xn.needsUpdate=!0)},nt.requestPaint();return}let qt;try{qt=nt.getElementImageDefaultSize(Z)}catch($t){if($t.name!=="InvalidStateError")throw $t;nt.requestPaint();return}let Tt=Math.ceil(qt.width),vt=Math.ceil(qt.height);if(Tt===0||vt===0)return;(ft||R.__width!==Tt||R.__height!==vt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Tt,vt,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=Tt,R.__height=vt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Z,{width:Tt,height:vt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&ft){let nt=Gt(et[0]);e.texStorage2D(s.TEXTURE_2D,Ot,I,nt.width,nt.height)}for(let nt=0,qt=et.length;nt<qt;nt++)$=et[nt],st?gt&&e.texSubImage2D(s.TEXTURE_2D,nt,0,0,at,bt,$):e.texImage2D(s.TEXTURE_2D,nt,I,at,bt,$);w.generateMipmaps=!1}else if(st){if(ft){let nt=Gt(Z);e.texStorage2D(s.TEXTURE_2D,Ot,I,nt.width,nt.height)}gt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at,bt,Z)}else e.texImage2D(s.TEXTURE_2D,0,I,at,bt,Z);y(w)&&w.mipmapsAutoUpdate===!0&&M(tt),lt.__version=rt.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Ln(R,w,H){if(w.image.length!==6)return;let tt=ce(R,w),j=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+H);let rt=n.get(j);if(j.version!==rt.__version||tt===!0){e.activeTexture(s.TEXTURE0+H);let lt=Qt.getPrimaries(Qt.workingColorSpace),Y=w.colorSpace===Pn?null:Qt.getPrimaries(w.colorSpace),Z=w.colorSpace===Pn||lt===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=w.isCompressedTexture||w.image[0].isCompressedTexture,bt=w.image[0]&&w.image[0].isDataTexture,I=[];for(let vt=0;vt<6;vt++)!at&&!bt?I[vt]=_(w.image[vt],!0,i.maxCubemapSize):I[vt]=bt?w.image[vt].image:w.image[vt],I[vt]=Ut(w,I[vt]);let $=I[0],et=r.convert(w.format,w.colorSpace),st=r.convert(w.type),ft=b(w.internalFormat,et,st,w.normalized,w.colorSpace),gt=w.isVideoTexture!==!0,Ot=rt.__version===void 0||tt===!0,nt=j.dataReady,qt=S(w,$);ne(s.TEXTURE_CUBE_MAP,w);let Tt;if(w.isDepthTexture){if(ft=v(w.format===vi,w.type),Ot)if(gt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ft,$.width,$.height);else for(let vt=0;vt<6;vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ft,$.width,$.height,0,et,st,null)}else if(at){gt&&Ot&&e.texStorage2D(s.TEXTURE_CUBE_MAP,qt,ft,$.width,$.height);for(let vt=0;vt<6;vt++){Tt=I[vt].mipmaps;for(let $t=0;$t<Tt.length;$t++){let Pe=Tt[$t];w.format!==gn?et!==null?gt?nt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,0,0,Pe.width,Pe.height,et,Pe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,ft,Pe.width,Pe.height,0,Pe.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,0,0,Pe.width,Pe.height,et,st,Pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,ft,Pe.width,Pe.height,0,et,st,Pe.data)}}}else{if(Tt=w.mipmaps,gt&&Ot){Tt.length>0&&qt++;let vt=Gt(I[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,qt,ft,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(bt){gt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,I[vt].width,I[vt].height,et,st,I[vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ft,I[vt].width,I[vt].height,0,et,st,I[vt].data);for(let $t=0;$t<Tt.length;$t++){let Xn=Tt[$t].image[vt].image;gt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,0,0,Xn.width,Xn.height,et,st,Xn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,ft,Xn.width,Xn.height,0,et,st,Xn.data)}}else{gt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,et,st,I[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ft,et,st,I[vt]);for(let $t=0;$t<Tt.length;$t++){let Pe=Tt[$t];gt?nt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,0,0,et,st,Pe.image[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,ft,et,st,Pe.image[vt])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),rt.__version=j.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ve(R,w,H,tt,j,rt){let lt=r.convert(H.format,H.colorSpace),Y=r.convert(H.type),Z=b(H.internalFormat,lt,Y,H.normalized,H.colorSpace),at=n.get(w),bt=n.get(H);if(bt.__renderTarget=w,!at.__hasExternalTextures){let I=Math.max(1,w.width>>rt),$=Math.max(1,w.height>>rt);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,rt,Z,I,$,w.depth,0,lt,Y,null):e.texImage2D(j,rt,Z,I,$,0,lt,Y,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),ot(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,j,bt.__webglTexture,0,ye(w)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,j,bt.__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Wn(R,w,H){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){let tt=w.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,rt=v(w.stencilBuffer,j),lt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ot(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(w),rt,w.width,w.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(w),rt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,rt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,R)}else{let tt=w.textures;for(let j=0;j<tt.length;j++){let rt=tt[j],lt=r.convert(rt.format,rt.colorSpace),Y=r.convert(rt.type),Z=b(rt.internalFormat,lt,Y,rt.normalized,rt.colorSpace);ot(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye(w),Z,w.width,w.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye(w),Z,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Z,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ye(R,w,H){let tt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(w.depthTexture);j.__renderTarget=w;let rt=tt?w.depthTexture.image[0]:w.depthTexture.image;(!j.__webglTexture||rt.width!==w.width||rt.height!==w.height)&&(rt.width=w.width,rt.height=w.height,w.depthTexture.needsUpdate=!0),tt?dt(w.depthTexture,0):ut(w.depthTexture,0);let lt=j.__webglTexture,Y=ye(w),Z=tt?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,at=w.depthTexture.format===vi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===ci)ot(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,Z,lt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,at,Z,lt,0);else if(w.depthTexture.format===vi)ot(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,Z,lt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,at,Z,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Sn(R){let w=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let tt=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),tt){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=tt}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let tt=0;tt<6;tt++)Ye(w.__webglFramebuffer[tt],R,tt);else R.texture.mipmaps.length>0?Ye(w.__webglFramebuffer[0],R,0):Ye(w.__webglFramebuffer,R,0);else if(H){w.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[tt]),w.__webglDepthbuffer[tt]===void 0)w.__webglDepthbuffer[tt]=s.createRenderbuffer(),Wn(w.__webglDepthbuffer[tt],R,!1);else{let j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,rt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Wn(w.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Dn(R,w,H){let tt=n.get(R);w!==void 0&&ve(tt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Sn(R)}function Nn(R){let w=R.texture,H=n.get(R),tt=n.get(w);R.addEventListener("dispose",N),C(R);let j=R.textures,rt=R.isWebGLCubeRenderTarget===!0,lt=j.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=w.version,a.memory.textures++),rt){H.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0){H.__webglFramebuffer[Y]=[];for(let Z=0;Z<w.mipmaps.length;Z++)H.__webglFramebuffer[Y][Z]=s.createFramebuffer()}else H.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let Y=0;Y<w.mipmaps.length;Y++)H.__webglFramebuffer[Y]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(lt)for(let Y=0,Z=j.length;Y<Z;Y++){let at=n.get(j[Y]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ot(R)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){let Z=j[Y];H.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Y]);let at=r.convert(Z.format,Z.colorSpace),bt=r.convert(Z.type),I=b(Z.internalFormat,at,bt,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),$=ye(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,I,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,H.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Wn(H.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),ne(s.TEXTURE_CUBE_MAP,w);for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)ve(H.__webglFramebuffer[Y][Z],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else ve(H.__webglFramebuffer[Y],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);y(w)?M(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let Y=0,Z=j.length;Y<Z;Y++){let at=j[Y],bt=n.get(at),I=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(I,bt.__webglTexture),ne(I,at),ve(H.__webglFramebuffer,R,at,s.COLOR_ATTACHMENT0+Y,I,0),y(at)&&M(I)}e.unbindTexture()}else{let Y=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Y=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Y,tt.__webglTexture),ne(Y,w),w.mipmaps.length>0)for(let Z=0;Z<w.mipmaps.length;Z++)ve(H.__webglFramebuffer[Z],R,w,s.COLOR_ATTACHMENT0,Y,Z);else ve(H.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,Y,0);y(w)?M(Y):w.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Sn(R)}function O(R){let w=R.textures;for(let H=0,tt=w.length;H<tt;H++){let j=w[H];if(y(j)&&j.mipmapsAutoUpdate===!0){let rt=T(R),lt=n.get(j).__webglTexture;e.bindTexture(rt,lt),M(rt),e.unbindTexture()}}}let Fn=[];function xe(R){if(R.samples>0){if(ot(R)===!1){let w=R.textures,H=R.width,tt=R.height,j=s.COLOR_BUFFER_BIT,rt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=n.get(R),Y=w.length>1;if(Y)for(let at=0;at<w.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<w.length;at++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let bt=n.get(w[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,bt,0)}s.blitFramebuffer(0,0,H,tt,0,0,H,tt,j,s.NEAREST),l===!0&&(Fn.length=0,Fn.push(s.COLOR_ATTACHMENT0+at),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Fn.push(rt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Fn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let at=0;at<w.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let bt=n.get(w[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ye(R){return Math.min(i.maxSamples,R.samples)}function ot(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Le(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Ut(R,w){let H=R.colorSpace,tt=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==ea&&H!==Pn&&(Qt.getTransfer(H)===ae?(tt!==gn||j!==Rn)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",H)),w}function Gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=Q,this.getTextureUnits=mt,this.setTextureUnits=_t,this.setTexture2D=ut,this.setTexture2DArray=Mt,this.setTexture3D=At,this.setTextureCube=dt,this.rebindTextures=Dn,this.setupRenderTarget=Nn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Sn,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ot,this.dispose=B}function T1(s,t){function e(n,i=Pn){let r,a=Qt.getTransfer(i);if(n===Rn)return s.UNSIGNED_BYTE;if(n===Ml)return s.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return s.BYTE;if(n===ou)return s.SHORT;if(n===wr)return s.UNSIGNED_SHORT;if(n===_l)return s.INT;if(n===ti)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===mn)return s.HALF_FLOAT;if(n===hu)return s.ALPHA;if(n===uu)return s.RGB;if(n===gn)return s.RGBA;if(n===ci)return s.DEPTH_COMPONENT;if(n===vi)return s.DEPTH_STENCIL;if(n===Sl)return s.RED;if(n===wl)return s.RED_INTEGER;if(n===hs)return s.RG;if(n===El)return s.RG_INTEGER;if(n===Tl)return s.RGBA_INTEGER;if(n===ya||n===_a||n===Ma||n===ba)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Rl||n===Cl||n===Pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Ll||n===Dl||n===Nl||n===Fl||n===Sa||n===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Ll)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sa)return r.COMPRESSED_RG11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===$l||n===Yl||n===Zl||n===Jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ol)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===jl||n===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tc||n===ec||n===wa||n===nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var A1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R1=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kt({vertexShader:A1,fragmentShader:R1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new Oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends hi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new Lu,m={},_=e.getContextAttributes(),y=null,M=null,T=[],b=[],v=new zt,S=null,C=null,A=new dn;A.viewport=new ge;let P=new dn;P.viewport=new ge;let N=[A,P],D=new vl,U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ut=T[K];return ut===void 0&&(ut=new xr,T[K]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(K){let ut=T[K];return ut===void 0&&(ut=new xr,T[K]=ut),ut.getGripSpace()},this.getHand=function(K){let ut=T[K];return ut===void 0&&(ut=new xr,T[K]=ut),ut.getHandSpace()};function z(K){let ut=b.indexOf(K.inputSource);if(ut===-1)return;let Mt=T[ut];Mt!==void 0&&(Mt.update(K.inputSource,K.frame,c||a),Mt.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",J);for(let K=0;K<T.length;K++){let ut=b[K];ut!==null&&(b[K]=null,T[K].disconnect(ut))}U=null,B=null,p.reset();for(let K in m)delete m[K];if(t.setRenderTarget(y),d=null,f=null,u=null,i=null,M=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),C!==null){let K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",k),i.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,At=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?vi:ci,At=_.stencil?Us:ti);let Ht={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ht),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Ze(f.textureWidth,f.textureHeight,{format:gn,type:Rn,depthTexture:new Li(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Mt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ze(d.framebufferWidth,d.framebufferHeight,{format:gn,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Wt.setContext(i),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(K){for(let ut=0;ut<K.removed.length;ut++){let Mt=K.removed[ut],At=b.indexOf(Mt);At>=0&&(b[At]=null,T[At].disconnect(Mt))}for(let ut=0;ut<K.added.length;ut++){let Mt=K.added[ut],At=b.indexOf(Mt);if(At===-1){for(let Ht=0;Ht<T.length;Ht++)if(Ht>=b.length){b.push(Mt),At=Ht;break}else if(b[Ht]===null){b[Ht]=Mt,At=Ht;break}if(At===-1)break}let dt=T[At];dt&&dt.connect(Mt)}}function W(K,ut){ut===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ut.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ut=K.near,Mt=K.far;p.texture!==null&&(p.depthNear>0&&(ut=p.depthNear),p.depthFar>0&&(Mt=p.depthFar)),D.near=P.near=A.near=ut,D.far=P.far=A.far=Mt,(U!==D.near||B!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,B=D.far),D.layers.mask=K.layers.mask|6,A.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let At=K.parent,dt=D.cameras;W(D,At);for(let Ht=0;Ht<dt.length;Ht++)W(dt[Ht],At);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,D,At)};function Q(K,ut,Mt){Mt===null?K.matrix.copy(ut.matrixWorld):(K.matrix.copy(Mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ut.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ut.projectionMatrix),K.projectionMatrixInverse.copy(ut.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Zo*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(K){return m[K]};let mt=null;function _t(K,ut){if(h=ut.getViewerPose(c||a),g=ut,h!==null){let Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let At=!1;Mt.length!==D.cameras.length&&(D.cameras.length=0,At=!0);for(let Pt=0;Pt<Mt.length;Pt++){let ne=Mt[Pt],ce=null;if(d!==null)ce=d.getViewport(ne);else{let $e=u.getViewSubImage(f,ne);ce=$e.viewport,Pt===0&&(t.setRenderTargetTextures(M,$e.colorTexture,$e.depthStencilTexture),t.setRenderTarget(M))}let Kt=N[Pt];Kt===void 0&&(Kt=new dn,Kt.layers.enable(Pt),Kt.viewport=new ge,N[Pt]=Kt),Kt.matrix.fromArray(ne.transform.matrix),Kt.matrix.decompose(Kt.position,Kt.quaternion,Kt.scale),Kt.projectionMatrix.fromArray(ne.projectionMatrix),Kt.projectionMatrixInverse.copy(Kt.projectionMatrix).invert(),Kt.viewport.set(ce.x,ce.y,ce.width,ce.height),Pt===0&&(D.matrix.copy(Kt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),At===!0&&D.cameras.push(Kt)}let dt=i.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Pt=u.getDepthInformation(Mt[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,i.renderState)}if(dt&&dt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Pt=0;Pt<Mt.length;Pt++){let ne=Mt[Pt].camera;if(ne){let ce=m[ne];ce||(ce=new fa,m[ne]=ce);let Kt=u.getCameraImage(ne);ce.sourceTexture=Kt}}}}for(let Mt=0;Mt<T.length;Mt++){let At=b[Mt],dt=T[Mt];At!==null&&dt!==void 0&&dt.update(At,ut,c||a)}mt&&mt(K,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),g=null}let Wt=new Np;Wt.setAnimationLoop(_t),this.setAnimationLoop=function(K){mt=K},this.dispose=function(){}}},C1=new ee,Wp=new Vt;Wp.set(-1,0,0,0,1,0,0,0,1);function P1(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,yu(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,_,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Je&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Je&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=t.get(m),y=_.envMap,M=_.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(C1.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function I1(s,t,e,n){let i={},r={};function a(_,y){let M=y.program;n.uniformBlockBinding(_,M,i[_.id])}function o(_,y){let M=i[_.id];M===void 0&&(g(_),M=l(_),i[_.id]=M,_.addEventListener("dispose",p));let T=y.program;n.updateUBOMapping(_,T);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let y=s.createBuffer(),M=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(_){let y=i[_.id],M=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,v=M.length;b<v;b++){let S=M[b];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)h(S[C],b,C,T);else h(S,b,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,y,M,T){if(f(_,y,M,T)===!0){let b=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let C=0;C<v.length;C++){let A=v[C],P=x(A,!0);u(A,_.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,_.__data)}}function u(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function f(_,y,M,T){let b=_.value,v=y+"_"+M;if(Array.isArray(b)){T[v]===void 0&&(T[v]=[]);let S=T[v],C=!1;for(let A=0;A<b.length;A++)d(b[A],S,A)===!0&&(C=!0);return C}return d(b,T,v)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let T=y[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function g(_){let y=_.uniforms,M=0,T=16;for(let v=0,S=y.length;v<S;v++){let C=Array.isArray(y[v])?y[v]:[y[v]];for(let A=0,P=C.length;A<P;A++){let N=C[A],D=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(y[v])||Array.isArray(N.value),B=M;for(let k=0,J=D.length;k<J;k++){let W=D[k],Q=x(W,U),mt=M%T,_t=mt%Q.boundary,Wt=mt+_t;M+=_t,Wt!==0&&T-Wt<Q.storage&&(M+=T-Wt),k===0&&(B=M),M+=Q.storage}let z=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new z((M-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}let b=M%T;return b>0&&(M+=T-b),_.__size=M,_.__cache={},this}function x(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let y=_.target;y.removeEventListener("dispose",p),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:m}}var L1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function D1(){return xi===null&&(xi=new kn(L1,16,16,hs,mn),xi.name="DFG_LUT",xi.minFilter=Fe,xi.magFilter=Fe,xi.wrapS=oi,xi.wrapT=oi,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var cc=class{constructor(t={}){let{canvas:e=rp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Rn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=d,p=new Set([Tl,El,wl]),m=new Set([Rn,ti,wr,Us,Ml,bl]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,v=[],S=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,N=null,D=null,U=null,B=null;this._outputColorSpace=fn;let z=0,k=0,J=null,W=-1,Q=null,mt=new ge,_t=new ge,Wt=null,K=new Rt(0),ut=0,Mt=e.width,At=e.height,dt=1,Ht=null,we=null,Pt=new ge(0,0,Mt,At),ne=new ge(0,0,Mt,At),ce=!1,Kt=new Ps,$e=new Qo,Ee=!1,Ln=!1,ve=new ee,Wn=new L,Ye=new ge,Sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dn=!1;function Nn(){return J===null?dt:1}let O=n;function Fn(E,F){return e.getContext(E,F)}let xe,ye,ot,Le,Ut,Gt,R,w,H,tt,j,rt,lt,Y,Z,at,bt,I,$,et,st,ft,gt;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",qt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),O===null){let F="webgl2";if(O=Fn(F,E),O===null)throw Fn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(E){throw e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Dt("WebGLRenderer: "+E.message),E}function Ot(){xe=new Wy(O),xe.init(),st=new T1(O,xe),ye=new Dy(O,xe,t,st),ot=new w1(O,xe),ye.reversedDepthBuffer&&f&&ot.buffers.depth.setReversed(!0),D=O.createFramebuffer(),U=O.createFramebuffer(),B=O.createFramebuffer(),Le=new $y(O),Ut=new h1,Gt=new E1(O,xe,ot,Ut,ye,st,Le),R=new Gy(A),w=new qg(O),ft=new Iy(O,w),H=new Xy(O,w,Le,ft),tt=new Zy(O,H,w,ft,Le),I=new Yy(O,ye,Gt),Z=new Ny(Ut),j=new c1(A,R,xe,ye,ft,Z),rt=new P1(A,Ut),lt=new f1,Y=new x1(xe),bt=new Py(A,R,ot,tt,g,l),at=new S1(A,tt,ye),gt=new I1(O,Le,ye,ot),$=new Ly(O,xe,Le),et=new qy(O,xe,Le),Le.programs=j.programs,A.capabilities=ye,A.extensions=xe,A.properties=Ut,A.renderLists=lt,A.shadowMap=at,A.state=ot,A.info=Le}x!==Rn&&(C=new Ky(x,e.width,e.height,o,i,r));let nt=new Du(A,O);this.xr=nt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(E){E===void 0||E===dt||(dt=E,this.setSize(Mt,At,!1))},this.getSize=function(E){return E.set(Mt,At)},this.setSize=function(E,F,X=!0){if(nt.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=E,At=F,e.width=Math.floor(E*dt),e.height=Math.floor(F*dt),X===!0&&(e.style.width=E+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(Mt*dt,At*dt).floor()},this.setDrawingBufferSize=function(E,F,X){Mt=E,At=F,dt=X,e.width=Math.floor(E*X),e.height=Math.floor(F*X),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(x===Rn){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(mt)},this.getViewport=function(E){return E.copy(Pt)},this.setViewport=function(E,F,X,V){E.isVector4?Pt.set(E.x,E.y,E.z,E.w):Pt.set(E,F,X,V),ot.viewport(mt.copy(Pt).multiplyScalar(Nn()).round())},this.getScissor=function(E){return E.copy(ne)},this.setScissor=function(E,F,X,V){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,F,X,V),ot.scissor(_t.copy(ne).multiplyScalar(Nn()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(E){ot.setScissorTest(ce=E)},this.setOpaqueSort=function(E){Ht=E},this.setTransparentSort=function(E){we=E},this.getClearColor=function(E){return E.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,X=!0){let V=0;if(E){let G=!1;if(J!==null){let ct=J.texture.format;G=p.has(ct)}if(G){let ct=J.texture.type,St=m.has(ct),ht=bt.getClearColor(),yt=bt.getClearAlpha(),Ct=ht.r,Bt=ht.g,jt=ht.b;St?(_[0]=Ct,_[1]=Bt,_[2]=jt,_[3]=yt,O.clearBufferuiv(O.COLOR,0,_)):(y[0]=Ct,y[1]=Bt,y[2]=jt,y[3]=yt,O.clearBufferiv(O.COLOR,0,y))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",qt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),C!==null&&C.dispose(),bt.dispose(),lt.dispose(),Y.dispose(),Gt.dispose(),Ut.dispose(),R.dispose(),tt.dispose(),H.dispose(),ft.dispose(),gt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",kf),nt.removeEventListener("sessionend",Hf),bs.stop()};function qt(E){E.preventDefault(),vu("WebGLRenderer: Context Lost."),P=!0}function Tt(){vu("WebGLRenderer: Context Restored."),P=!1;let E=Le.autoReset,F=at.enabled,X=at.autoUpdate,V=at.needsUpdate,G=at.type;Ot(),Le.autoReset=E,at.enabled=F,at.autoUpdate=X,at.needsUpdate=V,at.type=G}function vt(E){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $t(E){let F=E.target;F.removeEventListener("dispose",$t),Pe(F)}function Pe(E){Xn(E),Ut.remove(E)}function Xn(E){let F=Ut.get(E).programs;F!==void 0&&(F.forEach(function(X){j.releaseProgram(X)}),(E.isShaderMaterial||E.isNodeMaterial)&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,X,V,G,ct){F===null&&(F=Sn);let St=G.isMesh&&G.matrixWorld.determinantAffine()<0,ht=tg(E,F,X,V,G);ot.setMaterial(V,St);let yt=X.index,Ct=1;if(V.wireframe===!0){if(yt=H.getWireframeAttribute(X),yt===void 0)return;Ct=2}let Bt=X.drawRange,jt=X.attributes.position,Et=Bt.start*Ct,Zt=(Bt.start+Bt.count)*Ct;ct!==null&&(Et=Math.max(Et,ct.start*Ct),Zt=Math.min(Zt,(ct.start+ct.count)*Ct)),yt!==null?(Et=Math.max(Et,0),Zt=Math.min(Zt,yt.count)):jt!=null&&(Et=Math.max(Et,0),Zt=Math.min(Zt,jt.count));let Te=Zt-Et;if(Te<0||Te===1/0)return;ft.setup(G,V,ht,X,yt);let ue,he=$;if(yt!==null&&(ue=w.get(yt),he=et,he.setIndex(ue)),G.isMesh)V.wireframe===!0?(ot.setLineWidth(V.wireframeLinewidth*Nn()),he.setMode(O.LINES)):he.setMode(O.TRIANGLES);else if(G.isLine){let en=V.linewidth;en===void 0&&(en=1),ot.setLineWidth(en*Nn()),G.isLineSegments?he.setMode(O.LINES):G.isLineLoop?he.setMode(O.LINE_LOOP):he.setMode(O.LINE_STRIP)}else G.isPoints?he.setMode(O.POINTS):G.isSprite&&he.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))he.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let en=G._multiDrawStarts,wt=G._multiDrawCounts,un=G._multiDrawCount,se=yt?w.get(yt).bytesPerElement:1,Ss=Ut.get(V).currentProgram.getUniforms();for(let nn=0;nn<un;nn++)Ss.setValue(O,"_gl_DrawID",nn),he.render(en[nn]/se,wt[nn])}else if(G.isInstancedMesh)he.renderInstances(Et,Te,G.count);else if(X.isInstancedBufferGeometry){let en=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,wt=Math.min(X.instanceCount,en);he.renderInstances(Et,Te,wt)}else he.render(Et,Te)};function zf(E,F,X,V){N!==null&&E.isNodeMaterial&&N.setObject(V,E),Ee===!0&&Z.setState(E,X,!1),E.transparent===!0&&E.side===be&&E.forceSinglePass===!1?(E.side=Je,E.needsUpdate=!0,qr(E,F,V),E.side=di,E.needsUpdate=!0,qr(E,F,V),E.side=be):qr(E,F,V)}this.compile=function(E,F,X=null){X===null&&(X=E),N!==null&&N.renderStart(E,F,X),b=Y.get(X),b.init(F),S.push(b),X.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),E!==X&&E.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),Ln=this.localClippingEnabled,Ee=Z.init(this.clippingPlanes,Ln),Ee===!0&&Z.setGlobalState(this.clippingPlanes,F),N!==null&&at.render(b.state.shadowsArray,X,F);let V=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ct=G.material;if(ct)if(Array.isArray(ct))for(let St=0;St<ct.length;St++){let ht=ct[St];zf(ht,X,F,G),V.add(ht)}else zf(ct,X,F,G),V.add(ct)}),b=S.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(E,F,X=null){let V=this.compile(E,F,X);return new Promise(G=>{function ct(){if(V.forEach(function(St){let yt=Ut.get(St).currentProgram;(yt===void 0||yt.isReady())&&V.delete(St)}),V.size===0){G(E);return}setTimeout(ct,10)}xe.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let dh=null;function j0(E){dh&&dh(E)}function kf(){bs.stop()}function Hf(){bs.start()}let bs=new Np;bs.setAnimationLoop(j0),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(E){dh=E,nt.setAnimationLoop(E),E===null?bs.stop():bs.start()},nt.addEventListener("sessionstart",kf),nt.addEventListener("sessionend",Hf),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(E,F);let X=nt.enabled===!0&&nt.isPresenting===!0,V=C!==null&&(J===null||X)&&C.begin(A,J);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(F),F=nt.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,F,J),b=Y.get(E,S.length),b.init(F),b.state.textureUnits=Gt.getTextureUnits(),S.push(b),ve.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?$e.setFromArrayCamera(F):Kt.setFromProjectionMatrix(ve,On,F.reversedDepth),Ln=this.localClippingEnabled,Ee=Z.init(this.clippingPlanes,Ln),T=lt.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let St=A.xr.getDepthSensingMesh();St!==null&&ph(St,F,-1/0,A.sortObjects)}ph(E,F,0,A.sortObjects),T.finish(),N!==null&&N.updateLights(b.state.lightsArray),A.sortObjects===!0&&T.sort(Ht,we),Dn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Dn&&bt.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Z.beginShadows();let G=b.state.shadowsArray;if(at.render(G,E,F),Ee===!0&&Z.endShadows(),(V&&C.hasRenderPass())===!1){let St=T.opaque,ht=T.transmissive;if(b.setupLights(),F.isArrayCamera){let yt=F.cameras;if(ht.length>0)for(let Ct=0,Bt=yt.length;Ct<Bt;Ct++){let jt=yt[Ct];Gf(St,ht,E,jt)}Dn&&bt.render(E);for(let Ct=0,Bt=yt.length;Ct<Bt;Ct++){let jt=yt[Ct];Vf(T,E,jt,jt.viewport)}}else ht.length>0&&Gf(St,ht,E,F),Dn&&bt.render(E),Vf(T,E,F)}J!==null&&k===0&&(Gt.updateMultisampleRenderTarget(J),Gt.updateRenderTargetMipmap(J)),V&&C.end(A),E.isScene===!0&&E.onAfterRender(A,E,F),ft.resetDefaultState(),W=-1,Q=null,S.pop(),S.length>0?(b=S[S.length-1],Gt.setTextureUnits(b.state.textureUnits),Ee===!0&&Z.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,N!==null&&N.renderEnd()};function ph(E,F,X,V){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let St=F.isArrayCamera?$e:Kt;if(!E.frustumCulled||E.intersectsFrustum(St)){V&&Ye.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ve);let ht=tt.update(E),yt=E.material;yt.visible&&T.push(E,ht,yt,X,Ye.z,null,F)}}else if(E.isMesh||E.isLine||E.isPoints){let St=F.isArrayCamera?$e:Kt;if(!E.frustumCulled||E.intersectsFrustum(St)){let ht=tt.update(E),yt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ye.copy(E.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ye.copy(ht.boundingSphere.center)),Ye.applyMatrix4(E.matrixWorld).applyMatrix4(ve)),Array.isArray(yt)){let Ct=ht.groups;for(let Bt=0,jt=Ct.length;Bt<jt;Bt++){let Et=Ct[Bt],Zt=yt[Et.materialIndex];Zt&&Zt.visible&&T.push(E,ht,Zt,X,Ye.z,Et,F)}}else yt.visible&&T.push(E,ht,yt,X,Ye.z,null,F)}}}let ct=E.children;for(let St=0,ht=ct.length;St<ht;St++)ph(ct[St],F,X,V)}function Vf(E,F,X,V){let{opaque:G,transmissive:ct,transparent:St}=E;b.setupLightsView(X),Ee===!0&&Z.setGlobalState(A.clippingPlanes,X),V&&ot.viewport(mt.copy(V)),G.length>0&&ao(G,F,X),ct.length>0&&ao(ct,F,X),St.length>0&&ao(St,F,X),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Gf(E,F,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Et=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new Ze(1,1,{generateMipmaps:!0,type:Et?mn:Rn,minFilter:Ke,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qt.workingColorSpace})}let ct=b.state.transmissionRenderTarget[V.id],St=V.viewport||mt;ct.setSize(St.z*A.transmissionResolutionScale,St.w*A.transmissionResolutionScale);let ht=A.getRenderTarget(),yt=A.getActiveCubeFace(),Ct=A.getActiveMipmapLevel();A.setRenderTarget(ct),A.getClearColor(K),ut=A.getClearAlpha(),ut<1&&A.setClearColor(16777215,.5),A.clear(),Dn&&bt.render(X);let Bt=A.toneMapping;A.toneMapping=gi;let jt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),Ee===!0&&Z.setGlobalState(A.clippingPlanes,V),ao(E,X,V),Gt.updateMultisampleRenderTarget(ct),Gt.updateRenderTargetMipmap(ct),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let Zt=0,Te=F.length;Zt<Te;Zt++){let ue=F[Zt],{object:he,geometry:en,material:wt,group:un}=ue;if(wt.side===be&&he.layers.test(V.layers)){let se=wt.side;wt.side=Je,wt.needsUpdate=!0,Wf(he,X,V,en,wt,un),wt.side=se,wt.needsUpdate=!0,Et=!0}}Et===!0&&(Gt.updateMultisampleRenderTarget(ct),Gt.updateRenderTargetMipmap(ct))}A.setRenderTarget(ht,yt,Ct),A.setClearColor(K,ut),jt!==void 0&&(V.viewport=jt),A.toneMapping=Bt}function ao(E,F,X){let V=F.isScene===!0?F.overrideMaterial:null;for(let G=0,ct=E.length;G<ct;G++){let St=E[G],{object:ht,geometry:yt,group:Ct}=St,Bt=St.material;Bt.allowOverride===!0&&V!==null&&(Bt=V),ht.layers.test(X.layers)&&Wf(ht,F,X,yt,Bt,Ct)}}function Wf(E,F,X,V,G,ct){N!==null&&G.isNodeMaterial&&N.setObject(E,G),E.onBeforeRender(A,F,X,V,G,ct),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(A,F,X,V,E,ct),G.transparent===!0&&G.side===be&&G.forceSinglePass===!1?(G.side=Je,G.needsUpdate=!0,A.renderBufferDirect(X,F,V,G,E,ct),G.side=di,G.needsUpdate=!0,A.renderBufferDirect(X,F,V,G,E,ct),G.side=be):A.renderBufferDirect(X,F,V,G,E,ct),E.onAfterRender(A,F,X,V,G,ct)}function Xf(E){let F=0;for(let X of E)X.texture!==null&&F++;return F}function qr(E,F,X){F.isScene!==!0&&(F=Sn);let V=Ut.get(E),G=b.state.lights,ct=b.state.shadowsArray,St=G.state.version,ht=j.getParameters(E,G.state,ct,F,X,b.state.lightProbeGridArray),yt=j.getProgramCacheKey(ht),Ct=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Bt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=R.get(E.envMap||V.environment,Bt),V.envMapRotation=V.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ct===void 0&&(E.addEventListener("dispose",$t),Ct=new Map,V.programs=Ct,V.programVariants=new Map);let jt=Ct.get(yt);if(jt!==void 0){if(V.currentProgram===jt&&V.lightsStateVersion===St)return $f(E,ht),jt}else ht.uniforms=j.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,X,ht),E.onBeforeCompile(ht,A),jt=j.acquireProgram(ht,yt),Ct.set(yt,jt),V.uniforms=ht.uniforms;let Et=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Et.clippingPlanes=Z.uniform),$f(E,ht),V.needsLights=ng(E),V.lightsStateVersion=St,V.needsLights&&(Et.ambientLightColor.value=G.state.ambient,Et.sunLights.value=G.state.sun,Et.sunLightShadows.value=G.state.sunShadow,Et.directionalLights.value=G.state.directional,Et.directionalLightShadows.value=G.state.directionalShadow,Et.spotLights.value=G.state.spot,Et.spotLightShadows.value=G.state.spotShadow,Et.rectAreaLights.value=G.state.rectArea,Et.ltc_1.value=G.state.rectAreaLTC1,Et.ltc_2.value=G.state.rectAreaLTC2,Et.pointLights.value=G.state.point,Et.pointLightShadows.value=G.state.pointShadow,Et.hemisphereLights.value=G.state.hemi,Et.sunShadowMatrix.value=G.state.sunShadowMatrix,Et.sunShadowCascade.value=G.state.sunShadowCascade,Et.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Et.spotLightMatrix.value=G.state.spotLightMatrix,Et.spotLightMap.value=G.state.spotLightMap,Et.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=Xf(b.state.lightProbeGridArray),V.currentProgram=jt,V.uniformsList=null,jt}function Q0(E,F,X,V,G){let ct=Ut.get(E),St=ct.currentProgram.id+","+V+","+G,ht=ct.programVariants.get(St);return ht===void 0?(ht=qr(E,F,X),ct.programVariants.set(St,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=V,ct.toneMapping=G),ht}function qf(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Er.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function $f(E,F){let X=Ut.get(E);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function tg(E,F,X,V,G){F.isScene!==!0&&(F=Sn),Gt.resetTextureUnits();let ct=F.fog,St=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,ht=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Qt.workingColorSpace,yt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ct=R.get(V.envMap||St,yt),Bt=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,jt=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Et=!!X.morphAttributes.position,Zt=!!X.morphAttributes.normal,Te=!!X.morphAttributes.color,ue=gi;V.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(ue=A.toneMapping);let he=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,en=he!==void 0?he.length:0,wt=Ut.get(V),un=b.state.lights;if(Ee===!0&&(Ln===!0||E!==Q)){let pe=E===Q&&V.id===W;Z.setState(V,E,pe)}let se=!1,Ss=!1;V.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==un.state.version||G.isBatchedMesh&&wt.batching===!1||!G.isBatchedMesh&&wt.batching===!0||G.isBatchedMesh&&wt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&wt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&wt.instancing===!1||!G.isInstancedMesh&&wt.instancing===!0||G.isSkinnedMesh&&wt.skinning===!1||!G.isSkinnedMesh&&wt.skinning===!0||G.isInstancedMesh&&wt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&wt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&wt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&wt.instancingMorph===!1&&G.morphTexture!==null||wt.envMap!==Ct||V.fog===!0&&wt.fog!==ct||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Z.numPlanes||wt.numIntersection!==Z.numIntersection)||wt.vertexAlphas!==Bt||wt.vertexTangents!==jt||wt.morphTargets!==Et||wt.morphNormals!==Zt||wt.morphColors!==Te||wt.morphTargetsCount!==en||wt.numLightProbeGrids!==Xf(b.state.lightProbeGridArray)?se=!0:(wt.outputColorSpace!==ht||wt.toneMapping!==ue)&&(Ss=!0):(se=!0,wt.__version=V.version);let nn=wt.currentProgram;(se===!0||Ss===!0)&&(nn=Ss===!0?Q0(V,F,G,ht,ue):qr(V,F,G),N&&V.isNodeMaterial&&N.onUpdateProgram(V,nn,wt));let oo=!1,Ji=!1,ws=!1,te=nn.getUniforms(),ke=wt.uniforms;if(ot.useProgram(nn.program)&&(oo=!0,Ji=!0,ws=!0),V.id!==W&&(W=V.id,Ji=!0),oo||Q!==E){ot.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),te.setValue(O,"projectionMatrix",E.projectionMatrix),te.setValue(O,"viewMatrix",E.matrixWorldInverse);let De=te.map.cameraPosition;De!==void 0&&De.setValue(O,Wn.setFromMatrixPosition(E.matrixWorld)),ye.logarithmicDepthBuffer&&te.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&te.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),Q!==E&&(Q=E,Ji=!0,ws=!0)}if(wt.needsLights&&(un.state.sunShadowMap.length>0&&te.setValue(O,"sunShadowMap",un.state.sunShadowMap,Gt),un.state.directionalShadowMap.length>0&&te.setValue(O,"directionalShadowMap",un.state.directionalShadowMap,Gt),un.state.spotShadowMap.length>0&&te.setValue(O,"spotShadowMap",un.state.spotShadowMap,Gt),un.state.pointShadowMap.length>0&&te.setValue(O,"pointShadowMap",un.state.pointShadowMap,Gt)),G.isSkinnedMesh){te.setOptional(O,G,"bindMatrix"),te.setOptional(O,G,"bindMatrixInverse");let pe=G.skeleton;pe&&(pe.boneTexture===null&&pe.computeBoneTexture(),te.setValue(O,"boneTexture",pe.boneTexture,Gt))}G.isBatchedMesh&&(te.setOptional(O,G,"batchingTexture"),te.setValue(O,"batchingTexture",G._matricesTexture,Gt),te.setOptional(O,G,"batchingIdTexture"),te.setValue(O,"batchingIdTexture",G._indirectTexture,Gt),te.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&te.setValue(O,"batchingColorTexture",G._colorsTexture,Gt));let qn=X.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&I.update(G,X,nn),(Ji||wt.receiveShadow!==G.receiveShadow)&&(wt.receiveShadow=G.receiveShadow,te.setValue(O,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(ke.envMapIntensity.value=F.environmentIntensity),ke.dfgLUT!==void 0&&(ke.dfgLUT.value=D1()),Ji){if(te.setValue(O,"toneMappingExposure",A.toneMappingExposure),wt.needsLights&&eg(ke,ws),ct&&V.fog===!0&&rt.refreshFogUniforms(ke,ct),rt.refreshMaterialUniforms(ke,V,dt,At,b.state.transmissionRenderTarget[E.id]),wt.needsLights&&wt.numLightProbeGrids>0){let pe=M,De=0;for(let si of b.state.lightProbeGridArray)si.texture!==null&&(pe.textures[De]=si.texture,pe.min[De]=si.boundingBox.min,pe.max[De]=si.boundingBox.max,pe.resolution[De]=si.resolution,pe.intensity[De]=si.intensity,De++);for(let si in pe)pe[si].length=De;ke.probesSH.value=pe.textures,ke.probesMin.value=pe.min,ke.probesMax.value=pe.max,ke.probesResolution.value=pe.resolution,ke.probesIntensity.value=pe.intensity}Er.upload(O,qf(wt),ke,Gt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Er.upload(O,qf(wt),ke,Gt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&te.setValue(O,"center",G.center),te.setValue(O,"modelViewMatrix",G.modelViewMatrix),te.setValue(O,"normalMatrix",G.normalMatrix),te.setValue(O,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let pe=V.uniformsGroups;for(let De=0,si=pe.length;De<si;De++){let Zf=pe[De];gt.update(Zf,nn),gt.bind(Zf,nn)}}return nn}function eg(E,F){E.ambientLightColor.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function ng(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(E,F,X){let V=Ut.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ut.get(E.texture).__webglTexture=F,Ut.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let X=Ut.get(E);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,X=0){J=E,z=F,k=X;let V=null,G=!1,ct=!1;if(E){let ht=Ut.get(E);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(O.FRAMEBUFFER,ht.__webglFramebuffer),mt.copy(E.viewport),_t.copy(E.scissor),Wt=E.scissorTest,ot.viewport(mt),ot.scissor(_t),ot.setScissorTest(Wt),W=-1;return}else if(ht.__webglFramebuffer===void 0)Gt.setupRenderTarget(E);else if(ht.__hasExternalTextures)Gt.rebindTextures(E,Ut.get(E.texture).__webglTexture,Ut.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Bt=E.depthTexture;if(ht.__boundDepthTexture!==Bt){if(Bt!==null&&Ut.has(Bt)&&(E.width!==Bt.image.width||E.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(E)}}let yt=E.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ct=!0);let Ct=Ut.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ct[F])?V=Ct[F][X]:V=Ct[F],G=!0):E.samples>0&&Gt.useMultisampledRTT(E)===!1?V=Ut.get(E).__webglMultisampledFramebuffer:Array.isArray(Ct)?V=Ct[X]:V=Ct,mt.copy(E.viewport),_t.copy(E.scissor),Wt=E.scissorTest}else mt.copy(Pt).multiplyScalar(dt).round(),_t.copy(ne).multiplyScalar(dt).round(),Wt=ce;if(X!==0&&(V=D),ot.bindFramebuffer(O.FRAMEBUFFER,V)&&ot.drawBuffers(E,V),ot.viewport(mt),ot.scissor(_t),ot.setScissorTest(Wt),G){let ht=Ut.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,ht.__webglTexture,X)}else if(ct){let ht=F;for(let yt=0;yt<E.textures.length;yt++){let Ct=Ut.get(E.textures[yt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+yt,Ct.__webglTexture,X,ht)}}else if(E!==null&&X!==0){let ht=Ut.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ht.__webglTexture,X)}W=-1};function Yf(E){let F=Ut.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=ye.textureFormatReadable(E.format),F.__typeReadable=ye.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,X,V,G,ct,St,ht=0){if(!(E&&E.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St]),Array.isArray(yt)&&(yt=yt[0]),yt){let Ct=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,yt);try{let Bt=E.textures[ht],jt=Bt.format,Et=Bt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ht);let Zt=Yf(Bt);if(Zt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Zt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-V&&X>=0&&X<=E.height-G&&O.readPixels(F,X,V,G,st.convert(jt),st.convert(Et),ct)}finally{ot.bindFramebuffer(O.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(E,F,X,V,G,ct,St,ht=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ut.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St]),Array.isArray(yt)&&(yt=yt[0]),yt)if(F>=0&&F<=E.width-V&&X>=0&&X<=E.height-G){let Ct=ot.getBoundFramebuffer(O.READ_FRAMEBUFFER);ot.bindFramebuffer(O.READ_FRAMEBUFFER,yt);let Bt=E.textures[ht],jt=Bt.format,Et=Bt.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ht);let Zt=Yf(Bt);if(Zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Te),O.bufferData(O.PIXEL_PACK_BUFFER,ct.byteLength,O.STREAM_READ),O.readPixels(F,X,V,G,st.convert(jt),st.convert(Et),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(O.READ_FRAMEBUFFER,Ct);let ue=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await op(O,ue,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Te),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ct),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Te),O.deleteSync(ue),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,X=0){let V=Math.pow(2,-X),G=Math.floor(E.image.width*V),ct=Math.floor(E.image.height*V),St=F!==null?F.x:0,ht=F!==null?F.y:0;Gt.setTexture2D(E,0),ot.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,St,ht,G,ct),ot.unbindTexture()},this.copyTextureToTexture=function(E,F,X=null,V=null,G=0,ct=0){let St,ht,yt,Ct,Bt,jt,Et,Zt,Te,ue=E.isCompressedTexture?E.mipmaps[ct]:E.image;if(X!==null)St=X.max.x-X.min.x,ht=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Ct=X.min.x,Bt=X.min.y,jt=X.isBox3?X.min.z:0;else{let te=Math.pow(2,-G);St=Math.floor(E.width*te),ht=Math.floor(E.height*te),E.isDataArrayTexture?yt=ue.depth:E.isData3DTexture?yt=Math.floor(ue.depth*te):yt=1,Ct=0,Bt=0,jt=0}V!==null?(Et=V.x,Zt=V.y,Te=V.z):(Et=0,Zt=0,Te=0);let he=st.convert(F.format),en=st.convert(F.type),wt;F.isData3DTexture?(Gt.setTexture3D(F,0),wt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Gt.setTexture2DArray(F,0),wt=O.TEXTURE_2D_ARRAY):(Gt.setTexture2D(F,0),wt=O.TEXTURE_2D),ot.activeTexture(O.TEXTURE0),ot.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ot.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ot.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let un=ot.getParameter(O.UNPACK_ROW_LENGTH),se=ot.getParameter(O.UNPACK_IMAGE_HEIGHT),Ss=ot.getParameter(O.UNPACK_SKIP_PIXELS),nn=ot.getParameter(O.UNPACK_SKIP_ROWS),oo=ot.getParameter(O.UNPACK_SKIP_IMAGES);ot.pixelStorei(O.UNPACK_ROW_LENGTH,ue.width),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ue.height),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,Ct),ot.pixelStorei(O.UNPACK_SKIP_ROWS,Bt),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,jt);let Ji=E.isDataArrayTexture||E.isData3DTexture,ws=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let te=Ut.get(E),ke=Ut.get(F),qn=Ut.get(te.__renderTarget),pe=Ut.get(ke.__renderTarget);ot.bindFramebuffer(O.READ_FRAMEBUFFER,qn.__webglFramebuffer),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let De=0;De<yt;De++)Ji&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.get(E).__webglTexture,G,jt+De),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.get(F).__webglTexture,ct,Te+De)),O.blitFramebuffer(Ct,Bt,Ct+St,Bt+ht,Et,Zt,Et+St,Zt+ht,O.DEPTH_BUFFER_BIT,O.NEAREST);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Ut.has(E)){let te=Ut.get(E),ke=Ut.get(F);ot.bindFramebuffer(O.READ_FRAMEBUFFER,U),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let qn=0;qn<yt;qn++)Ji?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,te.__webglTexture,G,jt+qn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,te.__webglTexture,G),ws?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ke.__webglTexture,ct,Te+qn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ke.__webglTexture,ct),G!==0?O.blitFramebuffer(Ct,Bt,Ct+St,Bt+ht,Et,Zt,Et+St,Zt+ht,O.COLOR_BUFFER_BIT,O.NEAREST):ws?O.copyTexSubImage3D(wt,ct,Et,Zt,Te+qn,Ct,Bt,St,ht):O.copyTexSubImage2D(wt,ct,Et,Zt,Ct,Bt,St,ht);ot.bindFramebuffer(O.READ_FRAMEBUFFER,null),ot.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ws?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(wt,ct,Et,Zt,Te,St,ht,yt,he,en,ue.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(wt,ct,Et,Zt,Te,ue.width,ue.height,yt,he,ue.data):O.texSubImage3D(wt,ct,Et,Zt,Te,St,ht,yt,he,en,ue):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ct,Et,Zt,St,ht,he,en,ue.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ct,Et,Zt,ue.width,ue.height,he,ue.data):O.texSubImage2D(O.TEXTURE_2D,ct,Et,Zt,St,ht,he,en,ue);ot.pixelStorei(O.UNPACK_ROW_LENGTH,un),ot.pixelStorei(O.UNPACK_IMAGE_HEIGHT,se),ot.pixelStorei(O.UNPACK_SKIP_PIXELS,Ss),ot.pixelStorei(O.UNPACK_SKIP_ROWS,nn),ot.pixelStorei(O.UNPACK_SKIP_IMAGES,oo),ct===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(wt),ot.unbindTexture()},this.initRenderTarget=function(E){Ut.get(E).__webglFramebuffer===void 0&&Gt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Gt.setTextureCube(E,0):E.isData3DTexture?Gt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Gt.setTexture2DArray(E,0):Gt.setTexture2D(E,0),ot.unbindTexture()},this.resetState=function(){z=0,k=0,J=null,ot.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Ge=Math.PI/180,Ra=180/Math.PI,_e=(s,t,e)=>s<t?t:s>e?e:s,Ca=(s,t,e)=>s+(t-s)*e;function Rr(s,t,e,n,i,r){let a=Math.sqrt((s*s+t*t+e*e)*(n*n+i*i+r*r));return a<1e-12?0:Math.acos(_e((s*n+t*i+e*r)/a,-1,1))*Ra}function fc(s,t,e){let[n,i,r,a]=t,[o,l,c,h]=e;return s[0]=a*o+n*h+i*c-r*l,s[1]=a*l+i*h+r*o-n*c,s[2]=a*c+r*h+n*l-i*o,s[3]=a*h-n*o-i*l-r*c,s}function zs(s,t,e,n,i){let r=t[0],a=t[1],o=t[2],l=t[3],c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return s[0]=e+l*c+a*u-o*h,s[1]=n+l*h+o*c-r*u,s[2]=i+l*u+r*h-a*c,s}function In(s,t,e,n,i){let r=-t[0],a=-t[1],o=-t[2],l=t[3],c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return s[0]=e+l*c+a*u-o*h,s[1]=n+l*h+o*c-r*u,s[2]=i+l*u+r*h-a*c,s}function dc(s,t,e,n){let i=t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3]<0?-1:1,r=t[0]+(i*e[0]-t[0])*n,a=t[1]+(i*e[1]-t[1])*n,o=t[2]+(i*e[2]-t[2])*n,l=t[3]+(i*e[3]-t[3])*n,c=1/Math.sqrt(r*r+a*a+o*o+l*l);return s[0]=r*c,s[1]=a*c,s[2]=o*c,s[3]=l*c,s}function Xp(s,t,e,n,i,r,a,o,l,c){let h=t+r+c;if(h>0){let u=.5/Math.sqrt(h+1);s[3]=.25/u,s[0]=(a-l)*u,s[1]=(o-n)*u,s[2]=(e-i)*u}else if(t>r&&t>c){let u=2*Math.sqrt(1+t-r-c);s[3]=(a-l)/u,s[0]=.25*u,s[1]=(i+e)/u,s[2]=(o+n)/u}else if(r>c){let u=2*Math.sqrt(1+r-t-c);s[3]=(o-n)/u,s[0]=(i+e)/u,s[1]=.25*u,s[2]=(l+a)/u}else{let u=2*Math.sqrt(1+c-t-r);s[3]=(e-i)/u,s[0]=(o+n)/u,s[1]=(l+a)/u,s[2]=.25*u}return s}var pc=(s,t,e)=>Math.min(1,Math.max(0,Math.log(Math.max(s,1e-6)/t)/Math.log(e/t)));var Pa=2*Math.PI,N1=s=>()=>(s=s*1664525+1013904223>>>0,s/2147483648-1),Ia=(s,t,e)=>{let n=new Float32Array(Math.ceil(t*s)),i={lp:0,bp:0};for(let r=0;r<n.length;r++)n[r]=e(r/s,i);return n},La=(s,t)=>{let e=0;for(let n of s)e=Math.max(e,Math.abs(n));for(let n=0;n<s.length;n++)s[n]*=t/e;return s};function qp(s){let t=(n,i,r,a)=>{let o=2*Math.sin(Math.PI*Math.min(r,s/6)/s);return n.lp+=o*n.bp,n.bp+=o*(i-n.lp-n.bp/a),n.bp},e=N1(5);return{bad:[1,.93].map(n=>La(Ia(s,.22,(i,r)=>Math.sin(Pa*95*n*i+2*Math.sin(Pa*141*i))*Math.exp(-i*18)+t(r,e(),700,1)*Math.exp(-i*40)*.8),.9)),bomb:[La(Ia(s,.5,(n,i)=>Math.sin(Pa*(48+90*Math.exp(-n*14))*n)*Math.exp(-n*7)+t(i,e(),420,.8)*Math.exp(-n*11)),.9)],tap:[La(Ia(s,.03,n=>Math.sin(Pa*1500*n)*Math.exp(-n*220)),.9)],air:[La(Ia(s,2.7,()=>e()),.9)],tick:[La(Ia(s,.05,n=>(Math.sin(Pa*1900*n)+.5*e())*Math.exp(-n*160)),.9)]}}function $p(s,t=.8){let e=Math.min(1,Math.max(0,s)),n=1-Math.min(1,Math.max(0,t));return{gain:10**((-.5+3.5*e-1.5*n)/20),top:3400*2**(2.5*e),low:-8+11*e-6*n,rate:.88+.22*e,rings:.06+.44*e**1.5,fade:.03+.1*e}}function Yp(s,t,e,n){let i=Math.min(1,Math.max(0,(Math.min(t,e)-.1)/.3)),r=Math.min(1,Math.max(0,(n-2.5)/5));return{gain:(s?.85:1)*(.88+.12*i)*(1-.12*r),until:e<.6?Math.max(.04,e*.45):9,fade:Math.max(.025,Math.min(.12,e*.33))}}var Zp=(s,t)=>s*Math.exp(-t/2)+.5;var Fu=class{constructor(t,e,n,{gain:i,pan:r,until:a,fade:o,rate:l}){let{ctx:c}=t;this.ctx=c,this.at=n,this.share=i*e.gain,this.pitch=l,this.until=a,this.fade=o;let h=this.source=c.createBufferSource();h.buffer=e.buffer,this.low=c.createBiquadFilter(),this.low.type="lowshelf",this.low.frequency.value=230,this.top=c.createBiquadFilter(),this.top.type="lowpass",this.top.Q.value=-1,this.level=c.createGain(),this.end=c.createGain(),this.pan=c.createStereoPanner(),this.pan.pan.value=r,h.connect(this.low).connect(this.top).connect(this.level).connect(this.end).connect(this.pan).connect(t.fx)}shape(t,e,n=0){let i=$p(t,e);this.power=t,this.centre=e;let r=this.ctx.currentTime,a=(l,c)=>{n?l.setTargetAtTime(c,r,n):l.value=c};a(this.level.gain,i.gain*this.share),a(this.top.frequency,Math.min(i.top,this.ctx.sampleRate*.45)),a(this.low.gain,i.low),a(this.source.playbackRate,i.rate*this.pitch);let o=this.until<i.rings;this.stop(Math.max(r,this.at+(o?this.until:i.rings)),o?Math.min(this.fade,i.fade):i.fade)}stop(t,e){let n=this.end.gain;n.cancelScheduledValues(0),n.setTargetAtTime(0,t,e),this.ends=t}hush(t){let e=this.ctx.currentTime;this.ends>e&&this.stop(e,t)}sweep(t){this.pan.pan.setTargetAtTime(_e(t,-.8,.8),Math.max(this.ctx.currentTime,this.at),.06)}},Nu=new WeakMap;function F1(s){if(Nu.has(s))return Nu.get(s);let t=4096,e=[],n=Math.exp(-2*Math.PI*400/s.sampleRate),i=s.getChannelData(0),r=s.getChannelData(s.numberOfChannels-1);for(let l=0;l+t<i.length;l+=t*10){let c=0,h=0,u=0;for(let f=l;f<l+t;f++){let d=(i[f]+r[f])/2;c=n*(c+d-h),h=d,u+=c*c}e.push(u/t)}e.sort((l,c)=>c-l);let a=e.slice(0,Math.ceil(e.length/2)),o=10*Math.log10(a.reduce((l,c)=>l+c,0)/(a.length||1)+1e-9);return Nu.set(s,o),o}var mc=class{constructor(){this.ctx=null,this.source=null,this.playing=!1,this.offset=null,this.latencies=[],this.latency=0,this.userOffset=0,this.asleep=!1,this.startAt=0,this.hits={},this.volume={music:.8,hits:.7},this.song=-40}async wake(){this.asleep&&await this.revive(),this.ctx||this.build(),this.ctx.state!=="running"&&await Promise.race([this.ctx.resume(),new Promise(t=>setTimeout(t,1e3))])}build(){this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),this.music=this.ctx.createGain(),this.fx=this.ctx.createGain(),this.out=this.ctx.createDynamicsCompressor(),this.out.threshold.value=-4,this.out.ratio.value=12,this.out.attack.value=.002,this.out.release.value=.08,this.music.connect(this.ctx.destination),this.fx.connect(this.out).connect(this.ctx.destination),this.hits.bad||this.makeSounds(),this.setVolume(this.volume.music,this.volume.hits),this.offset=null,this.moved=null}rest(){this.stop(),this.ctx&&(this.asleep=!0,this.ctx.suspend().catch(()=>{}))}revive(){let t=this.ctx;this.ctx=null,this.build(),t?.close().catch(()=>{});let{ctx:e}=this;return e.resume().catch(()=>{}),new Promise(n=>{let i=0,r=()=>{e!==this.ctx?n():e.state==="running"&&e.currentTime>0?(this.asleep=!1,n()):++i>40?n():setTimeout(r,25)};r()})}stalled(t){let e=this.ctx.currentTime;return!this.moved||e!==this.moved.c?(this.moved={c:e,at:t,n:0},!1):++this.moved.n>6&&t-this.moved.at>(this.ctx.state==="running"?900:250)}setVolume(t,e){if(this.volume={music:t,hits:e},!this.ctx)return;this.music.gain.value=t*t;let n=_e(this.song+17.5+40*Math.log10((t+.01)/.8),0,4);this.fx.gain.value=e*e*1.25*10**(n/20)}async decode(t){try{return await this.ctx.decodeAudioData(t)}catch{throw new Error(/iPhone|iPad|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints?"This song needs iOS 18.4 or newer to play.":"This chart's song file can't be played.")}}tick(t){if(!this.ctx)return;let e=this.ctx.currentTime-t/1e3;(this.offset===null||Math.abs(e-this.offset)>.12)&&(this.offset=e);let n=e-this.offset;if(this.offset+=_e(n>0?n*.2:n*.004,-3e-4,this.playing?3e-4:.01),!this.playing){let i=this.ctx.outputLatency||this.ctx.baseLatency||0;i>0&&i<1&&(this.latencies.push(i),this.latencies.length>90&&this.latencies.shift())}}measureLatency(){let t=[...this.latencies].sort((e,n)=>e-n);this.latency=t.length?t[t.length>>1]:0}play(t,e,n){this.stop(),this.measureLatency(),this.song=F1(t);let i=this.ctx.createBufferSource();i.buffer=t,i.connect(this.music);let r=this.ctx.currentTime+n+.05;this.startAt=r-e,e>=0?i.start(r,e):i.start(r-e,0),this.source=i,this.playing=!0,this.moved=null,this.music.gain.cancelScheduledValues(0),this.setVolume(this.volume.music,this.volume.hits)}songTime(t){return t/1e3+this.offset-this.startAt-this.latency-this.userOffset}ctxAt(t){return t+this.startAt}get lead(){return this.latency+this.userOffset}fadeOut(t){let e=this.music.gain;if(e.setValueAtTime(e.value,this.ctx.currentTime),e.linearRampToValueAtTime(0,this.ctx.currentTime+t),this.source){let n=this.source.playbackRate;n.setValueAtTime(1,this.ctx.currentTime),n.linearRampToValueAtTime(.5,this.ctx.currentTime+t)}}stop(){if(this.source){try{this.source.stop()}catch{}this.source.disconnect()}this.source=null,this.playing=!1}one(t){return t[t.length>1?t.last=((t.last??0)+1+(Math.random()*(t.length-1)|0))%t.length:0]}launch(t,e,n,i){let r=this.ctx.currentTime,a=Math.max(r,n)-e.lead/i;t.start(Math.max(r,a),Math.min(e.lead,Math.max(0,r-a)*i))}hit({at:t=0,power:e=.75,centre:n=.8,gain:i=1,pan:r=0,until:a=9,fade:o=.1,dice:l=Math.random()}={}){if(!this.ctx||!this.hits.cut)return null;let c=this.one(this.hits.cut),h=new Fu(this,c,Math.max(t,this.ctx.currentTime),{gain:i,pan:r,until:a,fade:o,rate:.96+l*.08});return h.shape(e,n),this.launch(h.source,c,t,h.source.playbackRate.value),h}air(t,e,n){if(!this.ctx||!this.hits.air)return;let i=this.airs?.[t];if(!i||i.ctx!==this.ctx){if(!e)return;let{ctx:a}=this;i={ctx:a,s:a.createBufferSource(),band:a.createBiquadFilter(),g:a.createGain(),p:a.createStereoPanner(),last:0},i.s.buffer=this.hits.air[0].buffer,i.s.loop=!0,i.band.type="bandpass",i.band.Q.value=.7,i.g.gain.value=0,i.s.connect(i.band).connect(i.g).connect(i.p).connect(this.fx),i.s.start(0,t),(this.airs||(this.airs=[]))[t]=i}if(!e&&!i.last)return;i.last=e;let r=this.ctx.currentTime;i.g.gain.setTargetAtTime(.45*e*e,r,e?.018:.05),i.band.frequency.setTargetAtTime(300+2300*e*e,r,.025),i.p.pan.setTargetAtTime(_e(n,-.8,.8),r,.03)}sound(t,{at:e=0,gain:n=1,pan:i=0,rate:r=1}={}){let a=this.hits[t];if(!this.ctx||!a)return;let o=this.one(a),l=this.ctx.createBufferSource();l.buffer=o.buffer,l.playbackRate.value=r;let c=this.ctx.createGain();if(c.gain.value=n*o.gain,l.connect(c),i){let h=this.ctx.createStereoPanner();h.pan.value=i,c.connect(h).connect(this.fx)}else c.connect(this.fx);this.launch(l,o,e,r)}makeSounds(){for(let[t,e]of Object.entries(qp(this.ctx.sampleRate)))this.hits[t]=e.map(n=>{let i=this.ctx.createBuffer(1,n.length,this.ctx.sampleRate);return i.getChannelData(0).set(n),{buffer:i,lead:0,gain:1}})}};var Qe=256,jp=.4,Jp=100,Kp=60,Qp=2,tm=s=>1-_e((s-75)/15,0,1),Da=class{constructor(){this.hx=new Float64Array(Qe),this.hy=new Float64Array(Qe),this.hz=new Float64Array(Qe),this.tx=new Float64Array(Qe),this.ty=new Float64Array(Qe),this.tz=new Float64Array(Qe),this.nx=new Float64Array(Qe),this.ny=new Float64Array(Qe),this.nz=new Float64Array(Qe),this.ang=new Float64Array(Qe),this.time=new Float64Array(Qe),this.count=0,this.cur=-1,this.speed=0}reset(){this.count=0,this.cur=-1,this.speed=0}get prev(){return(this.cur+Qe-1)%Qe}add(t,e,n,i,r,a,o){let l=this.cur,c=(this.cur+1)%Qe;if(this.cur=c,this.hx[c]=e,this.hy[c]=n,this.hz[c]=i,this.tx[c]=r,this.ty[c]=a,this.tz[c]=o,this.time[c]=t,this.count===0)this.nx[c]=0,this.ny[c]=0,this.nz[c]=0,this.ang[c]=0,this.speed=0;else{let h=r-e,u=a-n,f=o-i,d=(this.hx[l]+this.tx[l])/2-e,g=(this.hy[l]+this.ty[l])/2-n,x=(this.hz[l]+this.tz[l])/2-i,p=u*x-f*g,m=f*d-h*x,_=h*g-u*d,y=Math.sqrt(p*p+m*m+_*_);y>1e-9?(p/=y,m/=y,_/=y):(p=this.nx[l],m=this.ny[l],_=this.nz[l]),this.nx[c]=p,this.ny[c]=m,this.nz[c]=_,this.ang[c]=Rr(h,u,f,this.tx[l]-this.hx[l],this.ty[l]-this.hy[l],this.tz[l]-this.hz[l]);let M=t-this.time[l];if(M>0){let T=Math.hypot(r-this.tx[l],a-this.ty[l],o-this.tz[l]);this.speed=T/M}}this.count=Math.min(Qe,this.count+1)}preSwing(t){if(this.count<2)return 0;let e=this.cur,n=this.time[e],i=n,r=(t===void 0?this.ang[e]:t)/Jp;for(let a=1;a<this.count-1&&!(n-i>=jp);a++){let o=(e-a+Qe)%Qe,l=Rr(this.nx[o],this.ny[o],this.nz[o],this.nx[e],this.ny[e],this.nz[e]);if(l>90)break;if(r+=this.ang[o]*tm(l)/Jp,i=this.time[o],r>=1)return 1}return Math.min(1,r)}},gc=class{constructor(){this.active=!1}start(t,e,n){let i=t.cur;this.saber=t,this.note=e,this.active=!0,this.crossed=!1,this.nx=t.nx[i],this.ny=t.ny[i],this.nz=t.nz[i],this.cutTime=t.time[i],this.pre=t.preSwing(),this.post=0,this.dist=n,this.cx=e.pos[0],this.cy=e.pos[1],this.cz=e.pos[2];let r=e.rot,a=2*(r[0]*r[2]+r[3]*r[1]),o=2*(r[1]*r[2]-r[3]*r[0]),l=1-2*(r[0]*r[0]+r[1]*r[1]);this.px=this.ny*l-this.nz*o,this.py=this.nz*a-this.nx*l,this.pz=this.nx*o-this.ny*a}update(){if(!this.active)return!1;let t=this.saber,e=t.cur,n=t.prev;if(t.time[e]-this.cutTime>jp)return this.active=!1;if(t.count<2)return!0;let i=o=>this.px*(t.tx[o]-this.cx)+this.py*(t.ty[o]-this.cy)+this.pz*(t.tz[o]-this.cz),r=i(n),a=i(e);if(!this.crossed&&r>0!=a>0){let o=r/(r-a),l=t.tx[n]+(t.tx[e]-t.tx[n])*o-(t.hx[n]+t.hx[e])/2,c=t.ty[n]+(t.ty[e]-t.ty[n])*o-(t.hy[n]+t.hy[e])/2,h=t.tz[n]+(t.tz[e]-t.tz[n])*o-(t.hz[n]+t.hz[e])/2,u=Rr(l,c,h,t.tx[n]-t.hx[n],t.ty[n]-t.hy[n],t.tz[n]-t.hz[n]),f=Rr(l,c,h,t.tx[e]-t.hx[e],t.ty[e]-t.hy[e],t.tz[e]-t.hz[e]);this.cutTime=t.time[e],this.pre=t.preSwing(u),this.post=f/Kp,this.crossed=!0}else{let o=Rr(t.nx[e],t.ny[e],t.nz[e],this.nx,this.ny,this.nz);if(o>90)return this.active=!1;this.post+=t.ang[e]*tm(o)/Kp}return this.post>=1?(this.post=1,this.active=!1):!0}};var Oi=.9,Uu=1,U1=200,O1=.85,B1=.25,z1=.6,k1=500;function vc(s){return _e((s-1.8)*.5,-.2,.6)}var rm=s=>s<.5?2*s*s:(4-2*s)*s-1;function H1(s){let t=Math.round(s.t*1e3)*73856093^Math.round(s.x*10)*19349663^s.row*83492791,e=()=>(t=Math.imul(t^t>>>15,2246822519)^Math.imul(t^t>>>13,3266489917),(t>>>0)/4294967295*2-1);return[e()*18*Ge,e()*18*Ge]}var Na=new Float64Array(4),em=new Float64Array(4),nm=new Float64Array(4),_i=new Float64Array(3),ei=new Float64Array(3),im=[0,0,0,1];function am(s){let t=s.angle*Ge;s.end=[0,0,Math.sin(t/2),Math.cos(t/2)];let[e,n]=H1(s);s.mid=fc([0,0,0,1],[Math.sin(e/2),0,0,Math.cos(e/2)],[0,Math.sin(n/2),0,Math.cos(n/2)]),fc(s.mid,[...s.mid],s.end);let i=-(s.turn||0)*Ge;s.turnQ=s.turn?[0,Math.sin(i/2),0,Math.cos(i/2)]:null,s.pos=new Float64Array(3),s.rot=new Float64Array([0,0,0,1]),s.prevPos=new Float64Array(3),s.prevRot=new Float64Array([0,0,0,1]),s.localRot=new Float64Array([0,0,0,1]),s.phase=-1}function Fa(s,t,e,n,i,r){let a=n*e,o=(t-(s.t-e))/(2*e);s.phase=o;let l=B1+z1*s.start,c=i[0],h=i[1],u=i[2];s.turnQ&&(In(ei,s.turnQ,c,h,u),c=ei[0],h=ei[1],u=ei[2]);let f=s.x,d,g;if(o<0)f=s.flipX,d=l,g=Oi+a+U1*(s.t-e-t),_i[0]=f,_i[1]=d,_i[2]=-g,s.localRot.set(im);else{s.flipX!==s.x&&o<.25&&(f=Ca(s.flipX,s.x,rm(o*4)));let x=O1+s.topY+r,p=2*o-1;d=x-(x-l)*p*p,s.flipY&&o<.25&&(d+=(.5-Math.cos(o*8*Math.PI)*.5)*s.flipY);let m=-u;if(g=Ca(Oi+a+m*Math.min(1,o*2),Oi-a+m,o),o>.75){let _=(o-.75)/.25;g-=k1*_*_*_}if(_i[0]=f,_i[1]=d,_i[2]=-g,o<.5)if(o<.125?dc(Na,im,s.mid,Math.sin(o*Math.PI*4)):dc(Na,s.mid,s.end,o<.375?Math.sin((o-.125)*Math.PI*2):1),s.kind==="note"&&!s.chain){let _=Ca(h,d,.8),y=c-f,M=_-d,T=u+g,b=1/Math.sqrt(y*y+M*M+T*T);y*=b,M*=b,T*=b,zs(ei,Na,0,1,0);let v=ei[1]*T-ei[2]*M,S=ei[2]*y-ei[0]*T,C=ei[0]*M-ei[1]*y,A=1/Math.sqrt(v*v+S*S+C*C);v*=A,S*=A,C*=A,Xp(em,v,S,C,M*C-T*S,T*v-y*C,y*S-M*v,y,M,T),dc(s.localRot,Na,em,o*2)}else s.localRot.set(Na)}s.turnQ?(zs(s.pos,s.turnQ,_i[0],_i[1],_i[2]),fc(nm,s.turnQ,s.localRot),s.rot.set(nm)):(s.pos.set(_i),s.rot.set(s.localRot))}var sm={0:s=>s,1:s=>s*s,2:s=>s*(2-s),3:rm,4:s=>1-Math.cos(s*Math.PI/2),5:s=>Math.sin(s*Math.PI/2),6:s=>.5-Math.cos(s*Math.PI)/2,7:s=>s**3,8:s=>1-(1-s)**3,9:s=>s<.5?4*s**3:1-(2-2*s)**3/2,10:s=>s**4,11:s=>1-(1-s)**4,12:s=>s<.5?8*s**4:1-(2-2*s)**4/2,13:s=>s**5,14:s=>1-(1-s)**5,15:s=>s<.5?16*s**5:1-(2-2*s)**5/2};function om(s,t,e,n,i){let r=0,a=0,o=0;for(;o<s.length&&s[o].t<=t;)s[o].hold||(r=s[o].d),a=s[o].t,o++;let l=s[o];if(l&&!l.hold&&l.ease>=0){let h=_e((t-a)/Math.max(1e-6,l.t-a),0,1);r=Ca(r,l.d,(sm[l.ease]||sm[0])(h))}let c=Math.max(.01,e+r);return i.njs=c,i.half=n/Math.min(1,c/e),i}var XT=new Float64Array(3),ni=new Float64Array(3),Bi=new Float64Array(3),Mi=new Float64Array(3),zi=new Float64Array(3);function um(s,t){let e=t.prev,n=t.cur,i=s.prevPos,r=s.prevRot,a=s.pos,o=s.rot;In(ni,r,t.hx[e]-i[0],t.hy[e]-i[1],t.hz[e]-i[2]),In(Bi,r,t.tx[e]-i[0],t.ty[e]-i[1],t.tz[e]-i[2]),In(Mi,o,t.hx[n]-a[0],t.hy[n]-a[1],t.hz[n]-a[2]),In(zi,o,t.tx[n]-a[0],t.ty[n]-a[1],t.tz[n]-a[2])}function fm(){let s=Bi[0]-ni[0],t=Bi[1]-ni[1],e=Bi[2]-ni[2],n=zi[0]-Mi[0],i=zi[1]-Mi[1],r=zi[2]-Mi[2],a=(s*n+t*i+e*r)/Math.sqrt((s*s+t*t+e*e)*(n*n+i*i+r*r)+1e-12),o=Math.acos(a>1?1:a<-1?-1:a);return Math.min(24,1+Math.floor(o/.105))}function dm(s){for(let t=0;t<3;t++){let e=Math.min(ni[t],Bi[t],Mi[t],zi[t]),n=Math.max(ni[t],Bi[t],Mi[t],zi[t]);if(e>s||n<-s)return!1}return!0}function lm(s,t,e){let n=Bi[0]-ni[0],i=Bi[1]-ni[1],r=Bi[2]-ni[2],a=zi[0]-Mi[0],o=zi[1]-Mi[1],l=zi[2]-Mi[2],c=Math.sqrt(n*n+i*i+r*r),h=Math.sqrt(a*a+o*o+l*l),u=(n*a+i*o+r*l)/(c*h+1e-12);u=u>1?1:u<-1?-1:u;let f=Math.acos(u),d=1-s,g=s;if(f>.001&&f<3.1){let x=Math.sin(f);d=Math.sin((1-s)*f)/x,g=Math.sin(s*f)/x}for(let x=0;x<3;x++)t[x]=ni[x]+(Mi[x]-ni[x])*s;e[0]=t[0]+n*d+a*g,e[1]=t[1]+i*d+o*g,e[2]=t[2]+r*d+l*g}var Ou=new Float64Array(3),Ua=new Float64Array(3),Oa=new Float64Array(3),Bu=new Float64Array(3);function pm(s,t){lm(s/t,Ou,Ua),lm((s+1)/t,Oa,Bu)}var Cr=new Float64Array(3),Pr=new Float64Array(3),Ir=new Float64Array(3),We=[new Float64Array(3),new Float64Array(3),new Float64Array(3)];function ks(s,t,e,n,i,r){let a=s*Cr[0]+t*Cr[1]+e*Cr[2],o=s*Pr[0]+t*Pr[1]+e*Pr[2],l=s*Ir[0]+t*Ir[1]+e*Ir[2],c=n*Math.abs(s)+i*Math.abs(t)+r*Math.abs(e);return Math.min(a,o,l)>c||Math.max(a,o,l)<-c}function cm(s,t,e,n,i,r,a){for(let h=0;h<3;h++){let u=h===2?n:0;Cr[h]=s[h]-u,Pr[h]=t[h]-u,Ir[h]=e[h]-u,We[0][h]=Pr[h]-Cr[h],We[1][h]=Ir[h]-Pr[h],We[2][h]=Cr[h]-Ir[h]}if(ks(1,0,0,i,r,a)||ks(0,1,0,i,r,a)||ks(0,0,1,i,r,a))return!1;for(let h=0;h<3;h++){let u=We[h][0],f=We[h][1],d=We[h][2];if(ks(0,-d,f,i,r,a)||ks(d,0,-u,i,r,a)||ks(-f,u,0,i,r,a))return!1}let o=We[0][1]*We[1][2]-We[0][2]*We[1][1],l=We[0][2]*We[1][0]-We[0][0]*We[1][2],c=We[0][0]*We[1][1]-We[0][1]*We[1][0];return!ks(o,l,c,i,r,a)}function Ba(s,t,e,n){return cm(Ou,Ua,Oa,s,t,e,n)||cm(Ua,Bu,Oa,s,t,e,n)}function hm(s,t,e){let n=[t[0]-s[0],t[1]-s[1],t[2]-s[2]],i=[e[0]-s[0],e[1]-s[1],e[2]-s[2]],r=-(n[0]*s[0]+n[1]*s[1]+n[2]*s[2]),a=-(i[0]*s[0]+i[1]*s[1]+i[2]*s[2]),o=(p,m)=>{let _=s[0]+n[0]*p+i[0]*m,y=s[1]+n[1]*p+i[1]*m,M=s[2]+n[2]*p+i[2]*m;return _*_+y*y+M*M};if(r<=0&&a<=0)return o(0,0);let l=-(n[0]*t[0]+n[1]*t[1]+n[2]*t[2]),c=-(i[0]*t[0]+i[1]*t[1]+i[2]*t[2]);if(l>=0&&c<=l)return o(1,0);let h=r*c-l*a;if(h<=0&&r>=0&&l<=0)return o(r/(r-l),0);let u=-(n[0]*e[0]+n[1]*e[1]+n[2]*e[2]),f=-(i[0]*e[0]+i[1]*e[1]+i[2]*e[2]);if(f>=0&&u<=f)return o(0,1);let d=u*a-r*f;if(d<=0&&a>=0&&f<=0)return o(0,a/(a-f));let g=l*f-u*c;if(g<=0&&c-l>=0&&u-f>=0){let p=(c-l)/(c-l+(u-f));return o(1-p,p)}let x=1/(g+d+h);return o(d*x,h*x)}function mm(s){let t=s*s;return hm(Ou,Ua,Oa)<=t||hm(Ua,Bu,Oa)<=t}var V1=.15,G1=60,W1=.18,us={cut:.01,link:.002,miss:-.15,bad:-.1,bomb:-.15,missLink:-.03,badLink:-.025,wall:1.3},X1=[2,4,8],Re=new Float64Array(3),xc=class{constructor(){this.reset()}reset(){this.level=0,this.fill=0}get value(){return 1<<this.level}hit(){return this.level<3&&++this.fill>=X1[this.level]&&(this.level++,this.fill=0),this.value}drop(){this.fill=0,this.level>0&&this.level--}},gm=s=>pc(s.speed,2,30)*(.65+.35*s.preSwing()),fs=s=>s.kind==="link"?20:s.chain?85:115;function zu(s,t,e,n){if(s.kind==="link")return 20;let i=Math.round(15*(1-Math.min(1,n/.3))),r=s.arcTail?70:Math.round(70*t);if(s.chain)return r+i;let a=s.arcHead?30:Math.round(30*e);return r+a+i}function vm(s){return s>=.9?"SS":s>=.8?"S":s>=.65?"A":s>=.5?"B":s>=.35?"C":s>=.2?"D":"E"}var Lr=class{constructor(t,e){this.chart=t,this.opts=e,this.lift=vc(e.height||1.8),this.jump={njs:e.njs,half:e.half},t.objects.forEach(am),this.sabers=[new Da,new Da],this.swings=Array.from({length:24},()=>new gc),this.active=[],this.walls=[],this.events=[],this.reset(0)}reset(t){this.next=0,this.nextWall=0,this.active.length=0,this.walls.length=0,this.events.length=0,this.sabers.forEach(n=>n.reset()),this.swings.forEach(n=>{n.active=!1}),this.meter=new xc,this.maxMeter=new xc,this.score=0,this.maxScore=0,this.combo=0,this.maxCombo=0,this.energy=.5,this.failed=!1,this.inWall=!1,this.wallTouch=[!1,!1],this.tally={cut:0,bad:0,miss:0,bomb:0,wall:0,accSum:0,accN:0,preSum:0,postSum:0,swingN:0,early:0,timeN:0};let e=this.chart.objects;for(let n of e)n.state=0;for(;this.next<e.length&&e[this.next].t<t;)e[this.next++].state=3;for(;this.nextWall<this.chart.walls.length&&this.chart.walls[this.nextWall].end<t;)this.nextWall++;this.time=t}step(t,e,n,i){let r=Math.max(0,t-this.time);this.time=t;let{chart:a,jump:o}=this;a.njs.length&&om(a.njs,t,this.opts.njs,this.opts.half,o);for(let h=0;h<2;h++){let u=e[h];u?this.sabers[h].add(i,u[0],u[1],u[2],u[3],u[4],u[5]):this.sabers[h].reset()}for(let h of this.swings)h.active&&!h.update()&&this.finishSwing(h);let l=a.objects;for(;this.next<l.length&&l[this.next].t-o.half-Uu<=t;){let h=l[this.next++];h.state=1,Fa(h,t,o.half,o.njs,n,this.lift),this.active.push(h)}for(let h of this.active)h.prevPos.set(h.pos),h.prevRot.set(h.rot),Fa(h,t,o.half,o.njs,n,this.lift);e[0]&&this.cutWith(0,t),e[1]&&this.cutWith(1,t);let c=0;for(let h=0;h<this.active.length;h++){let u=this.active[h];u.state===1&&t>=u.t+V1&&(u.kind==="bomb"?t>u.t+o.half&&(u.state=3):this.miss(u,t)),(u.state===1||u.state===2&&t<u.t+o.half*.9)&&(this.active[c++]=u)}this.active.length=c,this.stepWalls(t,r,n)}cutWith(t,e){let n=this.sabers[t];if(n.count<2)return;let i=this.hits||(this.hits=[]);i.length=0;for(let r of this.active){if(r.state!==1||r.phase<0||(um(r,n),!dm(1)))continue;let a=fm(),o=-1,l=-1;for(let c=0;c<a&&(o<0||l<0);c++)if(pm(c,a),r.kind==="bomb"){if(mm(W1)){o=l=c;break}}else r.kind==="link"?(o<0&&Ba(.2,.4,.2,.4)&&(o=c),l<0&&Ba(0,.2,.1,.2)&&(l=c)):(o<0&&Ba(.25,.4,r.dot?.4:.25,.5)&&(o=c),l<0&&Ba(0,.2,.2,.2)&&(l=c));(o>=0||l>=0)&&i.push({o:r,good:o,bad:l,at:(o>=0?o:l)/a})}i.length>1&&i.sort((r,a)=>r.at-a.at||r.o.t-a.o.t);for(let r of i)this.judge(r,n,t,e)}judge(t,e,n,i){let{o:r}=t;if(r.state!==1)return;if(r.kind==="bomb"){r.state=4,this.tally.bomb++,this.break(us.bomb),this.emit("bomb",r,n);return}let a=e.cur,o=e.prev;In(Re,r.rot,e.tx[a]-e.tx[o],e.ty[a]-e.ty[o],e.tz[a]-e.tz[o]);let l=Math.abs(Re[2])>Math.abs(Re[0])*10&&Math.abs(Re[2])>Math.abs(Re[1])*10,c=Math.atan2(Re[1],Re[0])*Ra+90,h=c>180?c-360:c,u=e.speed>Qp,f=r.dot||!l&&Math.abs(h)<=G1,d=r.c===n,g=u&&f&&d,x=e.nx[a],p=e.ny[a],m=e.nz[a],_=x*(r.pos[0]-e.hx[a])+p*(r.pos[1]-e.hy[a])+m*(r.pos[2]-e.hz[a]);if(g&&t.good>=0){r.state=4;let y=this.meter.hit();this.combo++,this.maxCombo=Math.max(this.maxCombo,this.combo),this.energy=Math.min(1,this.energy+(r.kind==="link"?us.link:us.cut)),this.tally.cut++;let M=fs(r)*this.maxMeter.hit(),T=this.emit("cut",r,n);if(T.mult=y,this.cutInfo(T,e,_,i),this.tally.early+=i-r.t,this.tally.timeN++,r.kind==="link"){this.score+=20*y,this.maxScore+=M;let v=this.emit("score",r,n);v.points=20,v.max=20,v.pre=1,v.post=1,v.acc=1;return}let b=this.swings.find(v=>!v.active)||this.swings[0];b.active&&this.finishSwing(b),b.start(e,r,Math.abs(_)),b.mult=y,b.most=M,b.hand=n,b.speed=e.speed}else if(!g&&t.bad>=0){r.state=4,this.tally.bad++,this.maxScore+=fs(r)*this.maxMeter.hit(),this.break(r.kind==="link"?us.badLink:us.bad);let y=this.emit("bad",r,n);y.why=d?f?"slow":"direction":"color",this.cutInfo(y,e,_,i)}}cutInfo(t,e,n,i){let r=e.cur,a=e.prev;t.nx=e.nx[r],t.ny=e.ny[r],t.nz=e.nz[r],t.side=n,t.speed=e.speed,t.power=gm(e),t.centre=1-Math.min(1,Math.abs(n)/.3),t.dx=e.tx[r]-e.tx[a],t.dy=e.ty[r]-e.ty[a],t.dz=e.tz[r]-e.tz[a],t.late=i-t.o.t}swinging(t){return this.sabers[t.c].count>2?gm(this.sabers[t.c]):0}harder(){return 0}goesOn(t){let e=this.swings.find(n=>n.active&&n.note===t);return!e||e.post>.7||e.saber.speed>Math.max(1.5,e.speed*.2)}finishSwing(t){t.active=!1;let e=t.note,n=zu(e,t.pre,t.post,t.dist);this.score+=n*t.mult,this.maxScore+=t.most;let i=this.tally;i.accSum+=15*(1-Math.min(1,t.dist/.3)),i.accN++,!e.arcTail&&!e.arcHead&&!e.chain&&(i.preSum+=t.pre,i.postSum+=t.post,i.swingN++);let r=this.emit("score",e,t.hand);r.points=n,r.max=fs(e),r.pre=t.pre,r.post=t.post,r.acc=1-Math.min(1,t.dist/.3)}finish(){for(let t of this.swings)t.active&&this.finishSwing(t)}miss(t){t.state=2,this.tally.miss++,this.maxScore+=fs(t)*this.maxMeter.hit(),this.break(t.kind==="link"?us.missLink:us.miss),this.emit("miss",t,t.c)}break(t){this.combo=0,this.meter.drop(),this.drain(-t)}drain(t){this.energy=Math.max(0,this.energy-t),this.energy<=0&&!this.failed&&!this.opts.noFail&&(this.failed=!0,this.emit("fail",null,0))}wallBox(t,e,n,i){let{njs:r,half:a}=this.jump,o=t.x>=1e3||t.x<=-1e3?(t.x-1e3*Math.sign(t.x))/1e3:t.x,l=Math.abs(t.w)>=1e3?(t.w-1e3)/1e3:t.w,c=t.y>=1e3?(t.y-1e3)/1e3:Math.min(2,Math.max(0,t.y)),h=t.h>=1e3?(t.h-1e3)/1e3:Math.min(5-c,t.h),u=-1.2+o*.6;i[0]=Math.min(u,u+l*.6),i[1]=Math.max(u,u+l*.6),i[2]=.1+c*.6+(c>0?this.lift:0),i[3]=i[2]+h*.6;let f=d=>{let g=d-e;return Oi-.25+(g<=a?g*r:a*r+(g-a)*200)};return i[4]=f(t.t)-n[2],i[5]=Math.min(f(t.end),f(t.t)+Math.max(.02,(t.end-t.t)*r))-n[2],t.end-t.t>0&&t.t-e<=a&&(i[5]=Math.min(f(t.end),i[4]+200)),i}stepWalls(t,e,n){let{chart:i,jump:r}=this;for(;this.nextWall<i.walls.length&&i.walls[this.nextWall].t-r.half-Uu<=t;){let l=i.walls[this.nextWall++];l.box=l.box||new Float64Array(6);let c=-(l.turn||0)*Ge;l.turnQ=l.turnQ||[0,Math.sin(c/2),0,Math.cos(c/2)],this.walls.push(l)}let a=0,o=!1;this.wallTouch[0]=this.wallTouch[1]=!1;for(let l of this.walls){if(t>l.end+r.half*.6)continue;this.walls[a++]=l;let c=this.wallBox(l,t,n,l.box);if(!(c[4]>2||c[5]<-2)){In(Re,l.turnQ,n[0],n[1],n[2]),Re[0]>c[0]&&Re[0]<c[1]&&Re[1]>c[2]&&Re[1]<c[3]&&-Re[2]>c[4]&&-Re[2]<c[5]&&(o=!0);for(let h=0;h<2;h++){let u=this.sabers[h];u.count&&this.bladeInBox(u,l.turnQ,c)&&(this.wallTouch[h]=!0)}}}this.walls.length=a,o&&(this.inWall||(this.tally.wall++,this.combo=0,this.meter.drop(),this.emit("wall",null,0)),this.drain(us.wall*e)),this.inWall=o}bladeInBox(t,e,n){let i=t.cur;for(let r=.2;r<=1;r+=.2)if(In(Re,e,t.hx[i]+(t.tx[i]-t.hx[i])*r,t.hy[i]+(t.ty[i]-t.hy[i])*r,t.hz[i]+(t.tz[i]-t.hz[i])*r),Re[0]>n[0]&&Re[0]<n[1]&&Re[1]>n[2]&&Re[1]<n[3]&&-Re[2]>n[4]&&-Re[2]<n[5])return!0;return!1}emit(t,e,n){let i={type:t,o:e,hand:n};return e&&(i.x=e.pos[0],i.y=e.pos[1],i.z=e.pos[2]),this.events.push(i),i}get percent(){return this.maxScore?this.score/this.maxScore:1}get done(){return this.next>=this.chart.objects.length&&!this.active.some(t=>t.state===1)}};var q1=[180,0,-90,90,-135,135,-45,45,0],xm=["Easy","Normal","Hard","Expert","ExpertPlus"],q=(s,t=0)=>typeof s=="number"&&isFinite(s)?s:t,oe=s=>Array.isArray(s)?s:[];function Vu(s){let t=s.replace(/^\uFEFF/,"").replace(/\u0000+/g,"");try{return JSON.parse(t)}catch{let n=Math.max(t.lastIndexOf("}"),t.lastIndexOf("]"));return JSON.parse(t.slice(t.indexOf("{"),n+1))}}function ym(s){let t=s.version&&s.version.startsWith("4"),e={diffs:[],version:s.version||s._version||"2.0.0"};if(t){let n=s.song||{},i=s.audio||{};e.title=n.title||"",e.sub=n.subTitle||"",e.artist=n.author||"",e.bpm=q(i.bpm,120),e.audioFile=i.songFilename,e.audioData=i.audioDataFilename,e.cover=s.coverImageFilename,e.offset=0;let r=new Set;for(let a of oe(s.difficultyBeatmaps)){for(let o of oe(a.beatmapAuthors?.mappers))r.add(o);e.diffs.push({mode:a.characteristic||"Standard",name:a.difficulty,label:a.customData?.difficultyLabel||"",file:a.beatmapDataFilename,lights:a.lightshowDataFilename,njs:q(a.noteJumpMovementSpeed),offset:q(a.noteJumpStartBeatOffset)})}e.mapper=[...r].join(", ")}else{e.title=s._songName||"",e.sub=s._songSubName||"",e.artist=s._songAuthorName||"",e.mapper=s._levelAuthorName||"",e.bpm=q(s._beatsPerMinute,120),e.audioFile=s._songFilename,e.cover=s._coverImageFilename,e.offset=q(s._songTimeOffset),e.shuffle=q(s._shuffle),e.shufflePeriod=q(s._shufflePeriod,.5);for(let n of oe(s._difficultyBeatmapSets))for(let i of oe(n._difficultyBeatmaps))e.diffs.push({mode:n._beatmapCharacteristicName||"Standard",name:i._difficulty,label:i._customData?._difficultyLabel||"",requires:oe(i._customData?._requirements),file:i._beatmapFilename,njs:q(i._noteJumpMovementSpeed),offset:q(i._noteJumpStartBeatOffset)})}return e.diffs.sort((n,i)=>xm.indexOf(n.name)-xm.indexOf(i.name)),e}function $1(s,t){let e=t.filter(i=>i.bpm>0).sort((i,r)=>i.beat-r.beat),n=[{beat:0,time:0,bpm:s}];for(let i of e){let r=n[n.length-1];if(i.beat<=r.beat){r.bpm=i.bpm;continue}n.push({beat:i.beat,time:r.time+(i.beat-r.beat)*60/r.bpm,bpm:i.bpm})}return n}function Y1(s,t){let e=q(s.songFrequency,44100),n=oe(s.bpmData).map(a=>({si:a.si,ei:a.ei,sb:a.sb,eb:a.eb}));n.length||(n=oe(s._regions).map(a=>({si:a._startSampleIndex,ei:a._endSampleIndex,sb:a._startBeat,eb:a._endBeat})));let i=q(s.songFrequency,q(s._songFrequency,e)),r=[];for(let a of n){let o=(a.ei-a.si)/i;o<=0||a.eb<=a.sb||r.push({beat:a.sb,time:a.si/i,bpm:(a.eb-a.sb)/o*60})}return r.length?r:[{beat:0,time:0,bpm:t}]}function Z1(s,t){let e=s.length-1;for(;e>0&&s[e].beat>t;)e--;return s[e].time+(t-s[e].beat)*60/s[e].bpm}function J1(s,t){return!s.shuffle||!s.shufflePeriod?t:Math.floor(t/s.shufflePeriod)%2?t+s.shuffle*s.shufflePeriod:t}function K1(s){let t={notes:[],bombs:[],walls:[],arcs:[],chains:[],turns:[],tempo:[],njs:[],lights:[]};for(let n of oe(s._notes)){if(n._customData?._fake)continue;let i={b:q(n._time),x:q(n._lineIndex),y:q(n._lineLayer),d:q(n._cutDirection),a:0};n._type===3?t.bombs.push(i):(n._type===0||n._type===1)&&t.notes.push({...i,c:n._type})}for(let n of oe(s._obstacles)){if(n._customData?._fake)continue;let i=n._type===2,r=n._type===1;t.walls.push({b:q(n._time),dur:q(n._duration),x:q(n._lineIndex),w:q(n._width,1),y:i?q(n._lineLayer):r?2:0,h:i?q(n._height,5):r?3:5})}for(let n of oe(s._sliders))t.arcs.push({c:q(n._colorType),b:q(n._headTime),x:q(n._headLineIndex),y:q(n._headLineLayer),d:q(n._headCutDirection),mu:q(n._headControlPointLengthMultiplier,1),tb:q(n._tailTime),tx:q(n._tailLineIndex),ty:q(n._tailLineLayer),td:q(n._tailCutDirection),tmu:q(n._tailControlPointLengthMultiplier,1),mid:q(n._sliderMidAnchorMode)});let e=[-60,-45,-30,-15,15,30,45,60];for(let n of oe(s._events))n._type===14||n._type===15?t.turns.push({b:q(n._time),early:n._type===14,r:e[n._value]??0}):n._type===100?t.tempo.push({beat:q(n._time),bpm:q(n._floatValue)}):t.lights.push({b:q(n._time),t:n._type,v:q(n._value),f:q(n._floatValue,1)});return t}function j1(s,t){for(let e of oe(s.basicBeatmapEvents))t.lights.push({b:q(e.b),t:q(e.et),v:q(e.i),f:q(e.f,1)});for(let e of oe(s.colorBoostBeatmapEvents))t.lights.push({b:q(e.b),t:5,v:e.o?1:0,f:1})}function Q1(s){let t={notes:[],bombs:[],walls:[],arcs:[],chains:[],turns:[],tempo:[],njs:[],lights:[]};for(let e of oe(s.colorNotes))t.notes.push({b:q(e.b),x:q(e.x),y:q(e.y),c:q(e.c),d:q(e.d),a:q(e.a)});for(let e of oe(s.bombNotes))t.bombs.push({b:q(e.b),x:q(e.x),y:q(e.y)});for(let e of oe(s.obstacles))t.walls.push({b:q(e.b),dur:q(e.d),x:q(e.x),y:q(e.y),w:q(e.w,1),h:q(e.h,5)});for(let e of oe(s.sliders))t.arcs.push({c:q(e.c),b:q(e.b),x:q(e.x),y:q(e.y),d:q(e.d),mu:q(e.mu,1),tb:q(e.tb),tx:q(e.tx),ty:q(e.ty),td:q(e.tc),tmu:q(e.tmu,1),mid:q(e.m)});for(let e of oe(s.burstSliders))t.chains.push({c:q(e.c),b:q(e.b),x:q(e.x),y:q(e.y),d:q(e.d),tb:q(e.tb),tx:q(e.tx),ty:q(e.ty),n:q(e.sc,1),s:q(e.s,1)});for(let e of oe(s.rotationEvents))t.turns.push({b:q(e.b),early:e.e===0,r:q(e.r)});for(let e of oe(s.bpmEvents))t.tempo.push({beat:q(e.b),bpm:q(e.m)});return j1(s,t),t}function tM(s,t){let e={notes:[],bombs:[],walls:[],arcs:[],chains:[],turns:[],tempo:[],njs:[],lights:[]},n=(a,o)=>oe(a)[q(o)]||{},i=a=>q(a.r);for(let a of oe(s.colorNotes)){let o=n(s.colorNotesData,a.i);e.notes.push({b:q(a.b),x:q(o.x),y:q(o.y),c:q(o.c),d:q(o.d),a:q(o.a),r:i(a)})}for(let a of oe(s.bombNotes)){let o=n(s.bombNotesData,a.i);e.bombs.push({b:q(a.b),x:q(o.x),y:q(o.y),r:i(a)})}for(let a of oe(s.obstacles)){let o=n(s.obstaclesData,a.i);e.walls.push({b:q(a.b),dur:q(o.d),x:q(o.x),y:q(o.y),w:q(o.w,1),h:q(o.h,5),r:i(a)})}for(let a of oe(s.arcs)){let o=n(s.colorNotesData,a.hi),l=n(s.colorNotesData,a.ti),c=n(s.arcsData,a.ai);e.arcs.push({c:q(o.c),b:q(a.hb),x:q(o.x),y:q(o.y),d:q(o.d),mu:q(c.m,1),tb:q(a.tb),tx:q(l.x),ty:q(l.y),td:q(l.d),tmu:q(c.tm,1),mid:q(c.a),r:q(a.hr),tr:q(a.tr)})}for(let a of oe(s.chains)){let o=n(s.colorNotesData,a.i),l=n(s.chainsData,a.ci);e.chains.push({c:q(o.c),b:q(a.hb),x:q(o.x),y:q(o.y),d:q(o.d),tb:q(a.tb),tx:q(l.tx),ty:q(l.ty),n:q(l.c,1),s:q(l.s,1),r:q(a.hr)})}for(let a of oe(s.spawnRotations)){let o=n(s.spawnRotationsData,a.i);e.turns.push({b:q(a.b),early:q(o.t)===0,r:q(o.r)})}for(let a of oe(s.njsEvents)){let o=n(s.njsEventData,a.i);e.njs.push({b:q(a.b),hold:q(o.p)>0,ease:q(o.e,-1),d:q(o.d)})}let r=t||{};for(let a of oe(r.basicEvents)){let o=n(r.basicEventsData,a.i);e.lights.push({b:q(a.b),t:q(o.t),v:q(o.i),f:q(o.f,1)})}for(let a of oe(r.colorBoostEvents)){let o=n(r.colorBoostEventsData,a.i);e.lights.push({b:q(a.b),t:5,v:q(o.b),f:1})}return e}function eM(s){let t=[0,1,3,2,5,4,7,6,8],e=i=>Math.abs(i)>=1e3?5e3-i:3-i,n=i=>i>=1e3?1e3+(360-(i-1e3))%360:t[i]??i;for(let i of[...s.notes,...s.bombs,...s.arcs,...s.chains])i.x=e(i.x),i.c!==void 0&&(i.c=1-i.c),i.d!==void 0&&(i.d=n(i.d)),i.a&&(i.a=-i.a),i.tx!==void 0&&(i.tx=e(i.tx)),i.td!==void 0&&(i.td=n(i.td)),i.mid&&(i.mid=3-i.mid),i.r&&(i.r=-i.r);for(let i of s.walls)i.x=4-i.x-i.w,i.r&&(i.r=-i.r);for(let i of s.turns)i.r=-i.r}var ds=.001,ku=s=>[Math.sin(s*Math.PI/180),-Math.cos(s*Math.PI/180)];function Dr(s){return-.9+(Math.abs(s)>=1e3?(s-1e3*Math.sign(s))/1e3:s)*.6}function Hs(s,t=0){if(s>=1e3){let e=(s-1e3)%360;return e>180&&(e-=360),-e}return(q1[Math.min(8,Math.max(0,s))]??0)+t}function yc(s){return Math.abs(s)>=1e3?Math.max(0,Math.min(2,Math.round((Math.abs(s)-1e3)/1e3))):Math.max(0,Math.min(2,Math.round(s)))}function _m(s,t,e={}){let n=s.version||s._version||"2.0.0",i=parseInt(n,10),r=i>=4?tM(s,e.lightshow):i===3||s.colorNotes?Q1(s):K1(s);e.mirror&&eM(r);let a=i>=4&&e.audioData?Y1(e.audioData,t.bpm):$1(t.bpm,r.tempo),o=y=>Z1(a,J1(t,y))+(t.offset||0),l=r.turns.map(y=>({t:o(y.b),early:y.early,r:y.r})).sort((y,M)=>y.t-M.t),c=(y,M=0)=>{let T=M;for(let b of l)if(b.t<y-ds||b.early&&b.t<=y+ds)T+=b.r;else if(b.t>y+ds)break;return T},h=[];for(let y of r.notes){let M=o(y.b);h.push({kind:"note",t:M,c:y.c,dot:y.d===8,row:yc(y.y),lane:y.x,layer:y.y,x:Dr(y.x),angle:Hs(y.d,y.a),dir:y.d,turn:c(M,y.r),arcHead:!1,arcTail:!1,chain:null})}for(let y of r.bombs){let M=o(y.b);h.push({kind:"bomb",t:M,c:-1,dot:!0,row:yc(y.y),lane:y.x,layer:y.y,x:Dr(y.x),angle:0,dir:8,turn:c(M,y.r)})}h.sort((y,M)=>y.t-M.t||y.c-M.c);let u=nM(h);for(let y of u)iM(y);let f=r.arcs.map(y=>{let M=o(y.b),T=o(y.tb),b={t:M,end:T,c:y.c,turn:c(M,y.r),x0:Dr(y.x),row0:yc(y.y),x1:Dr(y.tx),row1:yc(y.ty),v0:y.d===8?[0,0]:ku(Hs(y.d)),v1:y.td===8?[0,0]:ku(Hs(y.td)),m0:y.mu,m1:y.tmu,mid:y.mid,a0:Hs(y.d),sameLine:!1,start0:0,start1:0,head:!1},v=Hu(h,M,y.x,y.y,y.c),S=Hu(h,T,y.tx,y.ty,y.c);v&&(v.arcHead=!0,b.start0=v.start,b.head=!0),S&&(S.arcTail=!0,b.start1=S.start);let C=Math.abs(Hs(y.d)-Hs(y.td));return b.sameLine=(C<ds||Math.abs(C-180)<ds)&&y.x===y.tx,b}).filter(y=>y.end>y.t),d=[];for(let y of r.chains){let M=o(y.b),T=o(y.tb),b=Hu(h,M,y.x,y.y,y.c);b&&(b.chain=y);let v=c(M,y.r),S=y.s<.001?1:y.s,C=[Dr(y.x),Nr(y.y)],A=[Dr(y.tx),Nr(y.ty)],P=Math.hypot(A[0]-C[0],A[1]-C[1]),N=ku(Hs(y.d)),D=[C[0]+N[0]*P/2,C[1]+N[1]*P/2];for(let U=1;U<y.n;U++){let B=U/(y.n-1),z=B*S,k=(1-z)**2*C[0]+2*(1-z)*z*D[0]+z*z*A[0],J=(1-z)**2*C[1]+2*(1-z)*z*D[1]+z*z*A[1],W=2*(1-z)*(D[0]-C[0])+2*z*(A[0]-D[0]),Q=2*(1-z)*(D[1]-C[1])+2*z*(A[1]-D[1]);d.push({kind:"link",t:M+(T-M)*B,c:y.c,dot:!0,x:k,topY:J,row:0,lane:y.x,layer:y.y,dir:8,angle:Math.atan2(W,-Q)*180/Math.PI,turn:v,start:b?b.start:0,flipX:k,flipY:0})}}let g=h.concat(d).sort((y,M)=>y.t-M.t||y.c-M.c);g.forEach((y,M)=>{y.id=M});let x=r.walls.map(y=>{let M=o(y.b),T=o(y.b+y.dur);return{t:Math.min(M,T),end:Math.max(M,T),x:y.x,w:y.w,y:y.y,h:y.h,turn:c(M,y.r)}}).filter(y=>y.w!==0&&y.h!==0).sort((y,M)=>y.t-M.t),p=r.lights.map(y=>({t:o(y.b),type:y.t,v:y.v,f:y.f})).sort((y,M)=>y.t-M.t),m=r.njs.map(y=>({t:o(y.b),hold:y.hold,ease:y.ease,d:y.d})).sort((y,M)=>y.t-M.t),_=g.length?g[g.length-1].t:0;return{version:n,objects:g,walls:x,arcs:f,lights:p,njs:m,tempo:a,turns:l,counts:{notes:h.filter(y=>y.kind==="note").length,bombs:h.filter(y=>y.kind==="bomb").length,links:d.length,walls:x.length,arcs:f.length},last:Math.max(_,x.reduce((y,M)=>Math.max(y,Math.min(M.end,M.t+30)),0))}}function Nr(s){return Math.abs(s)>=1e3?(Math.abs(s)-1e3)/1e3*.55*Math.sign(s):s<=0?0:s===1?.55:1.05+(s-2)*.55}function Hu(s,t,e,n,i){let r=0,a=s.length;for(;r<a;){let o=r+a>>1;s[o].t<t-ds?r=o+1:a=o}for(let o=r;o<s.length&&s[o].t<=t+ds;o++){let l=s[o];if(l.kind==="note"&&l.lane===e&&l.layer===n&&l.c===i)return l}return null}function nM(s){let t=[],e=null;for(let n of s)(!e||n.t-e[0].t>ds)&&t.push(e=[]),e.push(n);return t}function iM(s){for(let n of s)n.topY=Nr(n.layer),n.flipX=n.x,n.flipY=0;let t=new Map;for(let n of s)t.has(n.lane)||t.set(n.lane,[]),t.get(n.lane).push(n);for(let n of t.values())n.sort((i,r)=>i.layer-r.layer),n.forEach((i,r)=>{i.start=Math.min(r,2)});let e=s.filter(n=>n.kind==="note");if(e.length===2&&e[0].c!==e[1].c){let[n,i]=e[0].c===0?e:[e[1],e[0]];if(n.lane>i.lane){n.flipX=i.x,i.flipX=n.x;let r=n.layer>i.layer||n.layer===i.layer&&n.lane<2;n.flipY=r?.45:-.15,i.flipY=r?-.15:.45}}for(let n of[0,1])sM(e.filter(i=>i.c===n))}function sM(s){if(s.length!==2)return;let[t,e]=s;if(!t.dot&&!e.dot&&t.dir!==e.dir)return;t.dot&&!e.dot&&([t,e]=[e,t]);let n=e.x-t.x,i=e.topY-t.topY;if(Math.hypot(n,i)<.01)return;let r=Math.atan2(n,-i)*180/Math.PI,a=l=>((l+180)%360+360)%360-180;if(t.dot){r>90&&(r-=180),r<-90&&(r+=180),t.angle=e.angle=r;return}let o=a(r-t.angle);o>90&&(o-=180),o<-90&&(o+=180),Math.abs(o)<=40&&(t.angle+=o,e.angle=e.dot?t.angle:e.angle+o)}function Mm(s,t,e){let n=60/t,i=4;for(;s*n*i>17.999;)i/=2;return i+=e,i<.25&&(i=.25),i*n}function bm(s){return s.njs>0?s.njs:{Easy:10,Normal:10,Hard:10,Expert:12,ExpertPlus:16}[s.name]||10}var Sm=105,wm=68,rM=.62,aM=0,za=class{constructor(t,e=1.8){let n=vc(e);this.keys=[0,1].map(i=>{let r=[],a=t.objects.filter(o=>o.kind!=="bomb"&&o.c===i);for(let o=0;o<a.length;o++){let l=a[o],c=r[r.length-1],h=.85+l.topY+n,u=(l.turn||0)*Ge;if(c&&l.t-c.last<.075){let d=c.parts[0];c.parts.push({x:l.x,y:h,t:l.t}),c.last=l.t;let g=l.x-d.x,x=h-d.y;l.t-d.t>.004&&Math.hypot(g,x)>.1&&d.dot&&(c.dir=Math.atan2(g,-x)),c.x=c.parts.reduce((p,m)=>p+m.x,0)/c.parts.length,c.y=c.parts.reduce((p,m)=>p+m.y,0)/c.parts.length,c.t=(d.t+l.t)/2;continue}let f=l.angle*Ge;l.dot&&l.kind==="note"&&(f=c?c.dir+Math.PI:0),r.push({t:l.t,last:l.t,x:l.x,y:h,dir:f,turn:u,parts:[{x:l.x,y:h,t:l.t,dot:l.dot}]})}return r}),this.idx=[0,0],this.out=[new Float64Array(6),new Float64Array(6)],this.head=[0,1.7*(e/1.8),0]}reset(){this.idx=[0,0]}blade(t,e,n){let i=e*Ge,r=Math.sin(t.dir),a=-Math.cos(t.dir),o=Math.sin(i),l=Math.cos(i);n[0]=r*o,n[1]=a*o,n[2]=-l}pose(t,e){let n=this.keys[t],i=this.out[t],r=this.idx[t];for(;r<n.length&&n[r].last<e;)r++;this.idx[t]=r;let a=n[r-1],o=n[r],l={x:t?.3:-.3,y:1.05,dir:0},c,h,u,f=a||null;if(!o&&!a)return this.write(i,l.x,l.y,[0,.45,-.9],0),i;let d=a&&o?o.t-a.last:9,g=Math.min(.09,d*.42),x=Math.min(.13,d*.55),p=[0,0,0];if(f&&e-f.last<=g){let U=_e((e-f.last)/g,0,1);return this.blade(f,wm*(1-(1-U)**1.6)+this.speedAt(f),p),[c,h,u]=[f.x,f.y,p],this.write(i,c,h,u,f.turn),i}if(o&&o.t-e<=x){let U=_e((o.t-e)/x,0,1),B=e>=o.t;return this.blade(o,B?0:-Sm*U**1.15,p),this.write(i,o.x,o.y,p,o.turn),i}let m=f?f.last+g:e-1,_=o?o.t-x:e+1,y=_e((e-m)/Math.max(1e-4,_-m),0,1);y=y*y*(3-2*y);let M=[0,.45,-.9],T=[0,.45,-.9],b=l.x,v=l.y,S=l.x,C=l.y,A=0,P=0;if(f&&(this.blade(f,wm,M),b=f.x,v=f.y,A=f.turn,P=A),o&&(this.blade(o,-Sm,T),S=o.x,C=o.y,P=o.turn,f||(A=P)),_-m>1.2){let U=_e((e-m)/.5,0,1)*_e((_-e)/.5,0,1),B=e-m<_-e?[b,v,M]:[S,C,T],z=[0,1,2].map(k=>B[2][k]*(1-U)+[0,.45,-.9][k]*U);return this.write(i,B[0]*(1-U)+l.x*U,B[1]*(1-U)+l.y*U,z,e-m<_-e?A:P),i}let D=[0,1,2].map(U=>M[U]*(1-y)+T[U]*y);return Math.hypot(...D)<.35&&(D[2]-=.6),this.write(i,b+(S-b)*y,v+(C-v)*y,D,A+(P-A)*y),i}speedAt(){return aM}write(t,e,n,i,r){let a=Math.hypot(i[0],i[1],i[2])||1,o=i[0]/a,l=i[1]/a,c=i[2]/a,h=-(Oi-rM),u=e+o*.1,f=n+l*.1,d=Math.cos(r),g=Math.sin(r),x=(p,m,_,y)=>{t[p]=m*d-y*g,t[p+1]=_,t[p+2]=m*g+y*d};x(0,u,f,h),x(3,u+o,f+l,h+c)}};var ka=new L;function Hn(s,t,e,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;ka.copy(t),ka[n]=0,ka.normalize();let c=.5*a/(a+o),h=1-ka.angleTo(s)/l;return Math.sign(ka[e])===1?h*c:o/(a+o)+c+c*(1-h)}var Ha=class s extends pn{constructor(t=1,e=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new L,p=.5/a;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),d[_+0]=Hn(x,c,"z","y",r,n),d[_+1]=1-Hn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[_+0]=1-Hn(x,c,"z","y",r,n),d[_+1]=1-Hn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[_+0]=1-Hn(x,c,"x","z",r,t),d[_+1]=Hn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[_+0]=1-Hn(x,c,"x","z",r,t),d[_+1]=1-Hn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[_+0]=1-Hn(x,c,"x","y",r,t),d[_+1]=1-Hn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[_+0]=Hn(x,c,"x","y",r,t),d[_+1]=1-Hn(x,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var oM="#ff4438",lM="#2f86ff",Xe=[new Rt(oM),new Rt(lM)],rA=new Rt("#ffc21f"),aA=new Rt("#ffffff");var ln=512;function cM(){let s=7,t=()=>(s=s*16807%2147483647,s/2147483647),e=(l,c)=>{let h=Float32Array.from({length:l*c},t);return(u,f)=>{let d=u*l,g=f*c,x=Math.floor(d),p=Math.floor(g),m=d-x,_=g-p;m=m*m*(3-2*m),_=_*_*(3-2*_);let y=(M,T)=>h[T%c*l+M%l];return(y(x,p)*(1-m)+y(x+1,p)*m)*(1-_)+(y(x,p+1)*(1-m)+y(x+1,p+1)*m)*_}},n=[[4,4],[8,8],[16,16],[32,32],[64,64]].map(([l,c])=>e(l,c)),i=[[128,128],[256,256]].map(([l,c])=>e(l,c)),r=[[2,32],[4,64],[8,128],[16,256]].map(([l,c])=>e(l,c)),a=new Uint8Array(ln*ln*4);for(let l=0;l<ln;l++)for(let c=0;c<ln;c++){let h=c/ln,u=l/ln,f=0,d=.5,g=0;for(let m of n)f+=m(h,u)*d,g+=d,d*=.55;let x=(l*ln+c)*4;a[x]=255*Math.min(1,Math.max(0,(f/g-.5)*1.7+.5)),a[x+1]=255*(i[0](h,u)*.5+i[1](h,u)*.5);let p=0;d=.5,g=0;for(let m of r)p+=m(h,u)*d,g+=d,d*=.8;a[x+2]=255*p/g,a[x+3]=0}for(let l=0;l<420;l++){let c=t()*ln,h=t()*ln,u=.8+t()**4*3.2;for(let f=-5;f<=5;f++)for(let d=-5;d<=5;d++){let g=Math.max(0,Math.min(1,u-Math.hypot(d,f)+.5)),x=((Math.floor(h)+f+ln)%ln*ln+(Math.floor(c)+d+ln)%ln)*4+3;a[x]=Math.max(a[x],g*255)}}let o=new kn(a,ln,ln,gn);return o.wrapS=o.wrapT=Bn,o.minFilter=Ke,o.magFilter=Fe,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}var Gu=new Bs(512,{generateMipmaps:!0,minFilter:Ke}),de={noise:{value:cM()},time:{value:0},hands:{value:Xe},blade:{value:[0,1,2,3].map(()=>new L(0,-9,0))},bladeOn:{value:new zt},sideL:{value:new Rt},sideR:{value:new Rt},back:{value:new Rt},over:{value:new Rt},probe:{value:Gu.texture}},vn=`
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
`,le=`
  gl_FragColor.rgb = 1.0 - exp(-gl_FragColor.rgb);
  {
    // sRGB with square roots only, which is much cheaper than the exact curve and at most 1% off, in the very darkest parts
    vec3 s1 = sqrt(gl_FragColor.rgb), s2 = sqrt(s1), s3 = sqrt(s2);
    gl_FragColor.rgb = max(0.662002687 * s1 + 0.684122060 * s2 - 0.323583601 * s3 - 0.0225411470 * gl_FragColor.rgb, 0.0);
  }
  gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * gl_FragColor.rgb * (3.0 - 2.0 * gl_FragColor.rgb), 0.6);
  gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 200.0;
`,hM="float soft(float a, float h, float r) { return smoothstep(h + r, h - r, abs(a)); }",ki={hall:`
    uniform samplerCube probe; uniform vec3 over;
    vec3 env(vec3 d, float r) {
      vec4 g = textureLod(probe, d, sqrt(r) * 6.0);
      g *= g * 12.0;
      return back * g.r + sideL * g.g + sideR * g.b + over * g.a;
    }`,shore:`
    ${hM}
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
    }`},ps={transparent:!0,depthWrite:!1,blending:pi,blendSrc:mi,blendDst:xl};function ii(s){return s.onBeforeRender=t=>t.getContext().depthRange(.5,1),s.onAfterRender=t=>t.getContext().depthRange(0,.5),s}var Ga=.47,Fr=256,Ur={h:.72,up:.14},Mc={arrow:0,dot:1,head:2,link:3};function uM(s,t){let e=Ga,n;return s==="link"?n=new Ha(e*.86,e*.21,e*.86,t,e*.07):n=new Ha(e,s==="head"?e*Ur.h:e,e,t,e*.105),s==="head"&&n.translate(0,e*Ur.up,0),n.deleteAttribute("uv"),n.clearGroups(),n}var Xu=s=>Object.fromEntries(Object.keys(Mc).map(t=>[t,uM(t,s)]));var fM=`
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
    vec2 c = kind > 1.5 ? vec2(0.0, ${(Ga*Ur.up).toFixed(4)}) : vec2(0.0);
    vec2 h = vec2(0.188, kind > 1.5 ? ${(.188-Ga*(1-Ur.h)/2).toFixed(4)} : 0.188);
    float face = rbox(p - c, h, 0.034);
    if (kind > 0.5 && kind < 1.5) return vec2(length(p) - 0.068, face);
    // It lies by the side where the blade goes in and points the way it runs.
    return vec2(arrow(p), face);
  }
`,dM=`
  uniform vec3 half3[4];
  varying vec3 vE; // the eye, seen from the block
  varying vec3 vRx; varying vec3 vRy; // the block's own right and up, in the world
  vec3 world(vec3 d) { return vRx * d.x + vRy * d.y + cross(vRx, vRy) * d.z; }

  vec3 surface(vec3 p, vec3 n, vec3 w, vec3 col, float kind, float cap) {
    vec3 h = half3[int(kind + 0.5)];
    vec3 mid = vec3(0.0, kind > 1.5 && kind < 2.5 ? ${(Ga*Ur.up).toFixed(4)} : 0.0, 0.0);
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
`,pM=[[.5,.5,.5],[.5,.5,.5],[.5,Ur.h/2,.5],[.43,.105,.43]].map(s=>new L(...s).multiplyScalar(Ga)),qu={...de,half3:{value:pM}},$u=s=>`
  #define THROUGH ${s==="hall"?"2.0":"0.8"} // the sky over the pier is far brighter than the quarry
  ${vn}${ki[s]}${fM}${dM}`,mM=`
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
`,Em=(s,t,e)=>new kt({defines:e?{PLAIN:1}:{},uniforms:{...qu,kind:{value:Mc[t]}},vertexShader:mM,fragmentShader:`
    precision highp float;
    uniform float kind;
    varying vec3 vP; varying vec3 vN; varying vec3 vW; varying float vHand; varying float vMirror;
    ${$u(s)}
    void main() {
      vec3 col = vHand < 0.5 ? hands[0] : hands[1];
      vec3 c = surface(vP, normalize(vN), vW, col, kind, 0.0);
      if (vMirror < 0.0) c *= exp(-vW.y * 0.55);
      gl_FragColor = vec4(c, 1.0);
      ${le}
    }`});function gM(){let t=[new _r(.17,3)],e=new _r(1,0).attributes.position,n=new Set,i=new L(0,1,0);for(let a=0;a<e.count;a++){let o=new L().fromBufferAttribute(e,a).normalize(),l=o.toArray().map(h=>h.toFixed(2)).join();if(n.has(l))continue;n.add(l);let c=new Di(.008,.042,.13,10,1).toNonIndexed();c.translate(0,.17+.05,0),c.applyQuaternion(new fe().setFromUnitVectors(i,o)),t.push(c)}let r=new ie;for(let a of["position","normal"]){if(a==="normal"){let o=t[0];for(let l=0;l<o.attributes.position.count;l++){let c=new L().fromBufferAttribute(o.attributes.position,l).normalize();o.attributes.normal.setXYZ(l,c.x,c.y,c.z)}}r.setAttribute(a,new Ft(t.flatMap(o=>[...o.attributes[a].array]),3))}return r}var vM=s=>new kt({uniforms:{...de},vertexShader:`varying vec3 vN; varying vec3 vV; varying vec3 vW; varying float vR; void main(){ vN = mat3(instanceMatrix) * normal; vR = length(position);
    vec4 w = instanceMatrix * vec4(position, 1.0); vW = w.xyz; vV = vec3(cameraPosition.x, cameraPosition.y * modelMatrix[1][1], cameraPosition.z) - vW;
    gl_Position = projectionMatrix * modelViewMatrix * w; }`,fragmentShader:`precision highp float; varying vec3 vN; varying vec3 vV; varying vec3 vW; varying float vR;
    ${vn}${ki[s]}
    void main(){ vec3 N = normalize(vN), V = normalize(vV);
      float f = 0.2 + 0.8 * pow(1.0 - max(dot(N, V), 0.0), 3.0);
      vec3 c = env(reflect(-V, N), 0.12) * f * vec3(1.0, 0.97, 0.93) + 0.012 + bladeLight(vW, N) * 0.03;
      // The tips are hot, so a bomb shows up in front of anything dark.
      c += vec3(2.6, 1.25, 0.35) * smoothstep(0.215, 0.285, vR);
      gl_FragColor = vec4(c, 1.0);
      ${le}
    }`}),Tm=new ee,Wu=new fe,Am=new L,xM=new L(1,1,1),yM=new fe,_M=new L(.3,1,.1).normalize(),_c=class{constructor(t,e){this.size=1;let n=Xu(2);this.sets={};let i=(a,o,l)=>{let c=new an,h=new is(o,c,Fr);h.instanceMatrix.setUsage(je);let u=new is(o,c,Fr);ii(u),u.instanceMatrix=h.instanceMatrix;for(let f of[h,u])f.frustumCulled=!1,f.count=0;t.add(h),e.add(u),this.sets[a]={mesh:h,twin:u,hand:l}};for(let[a,o]of Object.entries(n)){let l=new Ve(new Float32Array(Fr),1).setUsage(je);o.setAttribute("hand",l),i(a,o,l)}i("bomb",gM(),null);let r=new An;r.setAttribute("position",new Ft([-1,0,1,1,0,1,1,0,-1,-1,0,1,1,0,-1,-1,0,-1],3)),this.spot=new Ve(new Float32Array(Fr*4),4).setUsage(je),r.setAttribute("spot",this.spot),this.spots=new Lt(r,new kt({...ps,uniforms:{...de,power:{value:1}},vertexShader:`attribute vec4 spot; varying vec2 vU; varying float vH; varying float vK; void main(){ vU = position.xz; vH = spot.w; vK = 0.35 / (0.35 + spot.y * spot.y);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(spot.x + position.x * (0.55 + spot.y * 0.5), 0.006, spot.z + position.z * (0.55 + spot.y * 0.5), 1.0); }`,fragmentShader:`precision highp float; varying vec2 vU; varying float vH; varying float vK; uniform vec3 hands[2]; uniform float power;
        void main(){ float d = max(0.0, 1.0 - dot(vU, vU)); gl_FragColor = vec4((vH < 0.5 ? hands[0] : hands[1]) * d * d * d * vK * power, 1.0); ${le} }`})),this.spots.frustumCulled=!1,this.spots.renderOrder=2,ii(this.spots),t.add(this.spots)}setLook(t){for(let[e,n]of Object.entries(this.sets))n.mesh.material.dispose(),n.twin.material.dispose(),n.mesh.material=e==="bomb"?vM(t):Em(t,e),n.twin.material=e==="bomb"?n.mesh.material:Em(t,e,!0);this.spots.material.uniforms.power.value=t==="hall"?.34:.5}update(t,e){let n=this.sets,i=0;for(let r in n)n[r].mesh.count=0;for(let r of t){let a=r.kind==="bomb"?n.bomb:r.kind==="link"?n.link:r.chain?n.head:r.dot?n.dot:n.arrow,{mesh:o,hand:l}=a;o.count>=Fr||(Am.set(r.pos[0],r.pos[1],r.pos[2]),Wu.set(r.rot[0],r.rot[1],r.rot[2],r.rot[3]),r.kind==="bomb"?Wu.multiply(yM.setFromAxisAngle(_M,e*1.3+r.id)):r.kind!=="link"&&i<Fr&&this.spot.setXYZW(i++,r.pos[0],r.pos[1],r.pos[2],r.c),Tm.compose(Am,Wu,xM.setScalar(this.size)),o.setMatrixAt(o.count,Tm),l&&(l.array[o.count]=r.c),o.count++)}for(let r in n){let{mesh:a,twin:o,hand:l}=n[r];o.count=a.count,a.visible=o.visible=a.count>0,a.count&&(Va(a.instanceMatrix,a.count*16),l&&Va(l,a.count))}this.spots.geometry.instanceCount=i,this.spots.visible=i>0,i&&Va(this.spot,i*4)}clear(){for(let t in this.sets){let{mesh:e,twin:n}=this.sets[t];e.count=n.count=0,e.visible=n.visible=!1}this.spots.visible=!1}};function Va(s,t,e=0){s.clearUpdateRanges(),s.addUpdateRange(e,t),s.needsUpdate=!0}var Rm=72e3,Yu=.5,bc=1536,Or=new fe,Sc=new L,MM=new fe,Pm={value:1},Cm=(s,t)=>new kt({defines:t?{PLAIN:1}:{},uniforms:{...qu,scale:Pm},vertexShader:`
    uniform float time; uniform float scale;
    attribute vec4 info; attribute vec3 origin; attribute vec3 vel; attribute vec4 axis; attribute vec4 pose;
    varying vec3 vP; varying vec3 vN; varying vec3 vW; varying vec3 vE; varying vec3 vRx; varying vec3 vRy; varying vec4 vI; varying float vMirror;
    vec3 turn(vec3 v, vec3 k, float a) { float c = cos(a), s = sin(a); return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c); }
    vec3 rot(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
    void main() {
      float age = time - info.z;
      vI = vec4(info.xy, age, info.w); vP = position; vN = normal; vW = vec3(0.0); vE = vec3(0.0); vRx = vec3(1.0, 0.0, 0.0); vRy = vec3(0.0, 1.0, 0.0); vMirror = modelMatrix[1][1];
      if (age < 0.0 || age > ${Yu.toFixed(2)}) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      float a = axis.w * age;
      float size = scale * (1.0 - smoothstep(0.08, ${Yu.toFixed(2)}, age));
      vRx = turn(rot(pose, vRx), axis.xyz, a); vRy = turn(rot(pose, vRy), axis.xyz, a);
      mat3 R = mat3(vRx, vRy, cross(vRx, vRy));
      vec3 base = origin + vel * age + vec3(0.0, -7.0, 0.0) * age * age;
      vW = base + R * position * size;
      vE = (vec3(cameraPosition.x, cameraPosition.y * vMirror, cameraPosition.z) - base) * R / max(size, 0.05);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(vW, 1.0);
    }`,fragmentShader:`
    precision highp float;
    varying vec3 vP; varying vec3 vN; varying vec3 vW; varying vec4 vI; varying float vMirror;
    ${$u(s)}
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
      ${le}
    }`}),wc=class{constructor(t,e){this.size=Pm,this.shapes={};for(let[r,a]of Object.entries(Xu(1)))this.shapes[r]={pos:a.attributes.position.array,nor:a.attributes.normal.array,kind:Mc[r]};let n=new ie,i=(r,a)=>{let o=new He(new Float32Array(Rm*a),a).setUsage(je);return n.setAttribute(r,o),o};this.a={position:i("position",3),normal:i("normal",3),info:i("info",4),origin:i("origin",3),vel:i("vel",3),axis:i("axis",4),pose:i("pose",4)},this.a.info.array.fill(-100),this.head=0,this.born=-9,this.mesh=new Lt(n,new an),this.twin=new Lt(n,this.mesh.material),this.mesh.frustumCulled=this.twin.frustumCulled=!1,t.add(this.mesh),e.add(ii(this.twin)),this.makeSparks(t)}setLook(t){this.mesh.material.dispose(),this.twin.material.dispose(),this.mat=this.mesh.material=Cm(t),this.twin.material=Cm(t,!0)}makeSparks(t){let e=new An;e.setAttribute("position",new Ft([0,-1,0,1,-1,0,1,1,0,0,-1,0,1,1,0,0,1,0],3));let n=(r,a)=>{let o=new Ve(new Float32Array(bc*a),a).setUsage(je);return e.setAttribute(r,o),o};this.s={from:n("from",4),dir:n("dir",4)};for(let r=0;r<bc;r++)this.s.from.array[r*4+3]=-100;e.instanceCount=bc,this.sparkHead=0,this.sparkMat=new kt({transparent:!0,depthWrite:!1,blending:Ds,uniforms:{...de},vertexShader:`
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
          ${le}
        }`});let i=new Lt(e,this.sparkMat);i.frustumCulled=!1,t.add(i)}split(t,e,n,i,r){let a=this.shapes[t];this.born=i,Or.set(e.rot[0],e.rot[1],e.rot[2],e.rot[3]),Sc.set(n.nx,n.ny,n.nz).applyQuaternion(MM.copy(Or).invert());let o=-n.side;o=Math.max(-.2,Math.min(.2,o));let l=Math.hypot(n.dx,n.dy,n.dz)||1,c=Math.min(3.2,.9+n.speed*.07);for(let u of[1,-1]){let f=this.head,d=this.clip(a,Sc.x*u,Sc.y*u,Sc.z*u,o*u,n.hand,i);if(!d)continue;let g=n.dx/l*c+n.nx*u*3,x=n.dy/l*c+n.ny*u*2.6+.6,p=n.dz/l*c*.5+n.nz*u*2.6-.6,m=4+Math.min(5,n.speed*.25);this.fill(f,d,e.pos,[g,x,p],[n.dx/l*u,n.dy/l*u,n.dz/l*u,-m])}let h=e.kind==="link"?4:8+Math.min(16,Math.round(n.speed));this.sparks(e.pos,[n.dx/l,n.dy/l,n.dz/l],[n.nx,n.ny,n.nz],h,n.speed,n.hand,i)}fill(t,e,n,i,r){let{origin:a,vel:o,axis:l,pose:c}=this.a;for(let h=t;h<t+e;h++)a.array.set(n,h*3),o.array.set(i,h*3),l.array.set(r,h*4),c.array[h*4]=Or.x,c.array[h*4+1]=Or.y,c.array[h*4+2]=Or.z,c.array[h*4+3]=Or.w;for(let h in this.a){let u=this.a[h];u.addUpdateRange(t*u.itemSize,e*u.itemSize),u.needsUpdate=!0}}clip(t,e,n,i,r,a,o){let{pos:l,nor:c,kind:h}=t,u=l.length/3*4+12;this.head+u>Rm&&(this.head=0);let f=this.head,d=f,g=this.a.position.array,x=this.a.normal.array,p=this.a.info.array,m=[],_=(C,A,P,N,D,U,B)=>{g[d*3]=C,g[d*3+1]=A,g[d*3+2]=P,x[d*3]=N,x[d*3+1]=D,x[d*3+2]=U,p[d*4]=B,p[d*4+1]=a,p[d*4+2]=o,p[d*4+3]=h,d++},y=[],M=[],T=[],b=[],v=[],S=[];for(let C=0;C<l.length;C+=9){y.length=M.length=T.length=b.length=v.length=S.length=0;for(let A=0;A<3;A++){let P=C+A*3,N=C+(A+1)%3*3,D=e*l[P]+n*l[P+1]+i*l[P+2]-r,U=e*l[N]+n*l[N+1]+i*l[N+2]-r;if(D>=0&&(y.push(l[P]),M.push(l[P+1]),T.push(l[P+2]),b.push(c[P]),v.push(c[P+1]),S.push(c[P+2])),D>=0!=U>=0){let B=D/(D-U),z=l[P]+(l[N]-l[P])*B,k=l[P+1]+(l[N+1]-l[P+1])*B,J=l[P+2]+(l[N+2]-l[P+2])*B;y.push(z),M.push(k),T.push(J),b.push(c[P]+(c[N]-c[P])*B),v.push(c[P+1]+(c[N+1]-c[P+1])*B),S.push(c[P+2]+(c[N+2]-c[P+2])*B),m.push([z,k,J])}}for(let A=1;A+1<y.length;A++)for(let P of[0,A,A+1])_(y[P],M[P],T[P],b[P],v[P],S[P],0)}if(m.length>2){let C=0,A=0,P=0;for(let z of m)C+=z[0],A+=z[1],P+=z[2];C/=m.length,A/=m.length,P/=m.length;let N=Math.abs(e)<.8?[0,-i,n]:[i,0,-e],D=Math.hypot(...N);N[0]/=D,N[1]/=D,N[2]/=D;let U=[n*N[2]-i*N[1],i*N[0]-e*N[2],e*N[1]-n*N[0]];for(let z of m){let k=z[0]-C,J=z[1]-A,W=z[2]-P;z[3]=Math.atan2(k*U[0]+J*U[1]+W*U[2],k*N[0]+J*N[1]+W*N[2])}m.sort((z,k)=>k[3]-z[3]);let B=m[m.length-1];for(let z of m)if(!(Math.abs(z[3]-B[3])<1e-4)){if(d+3>f+u)break;_(C,A,P,-e,-n,-i,2),_(B[0],B[1],B[2],-e,-n,-i,2),_(z[0],z[1],z[2],-e,-n,-i,2),B=z}}return this.head=d,d-f}sparks(t,e,n,i,r,a,o){let{from:l,dir:c}=this.s;this.sparkHead+i>bc&&(this.sparkHead=0);let h=this.sparkHead,u=Math.min(9,2.5+r*.35);for(let f=0;f<i;f++){let d=(h+f)*4,g=Math.random()-.5;l.array[d]=t[0]+e[0]*g*.42,l.array[d+1]=t[1]+e[1]*g*.42,l.array[d+2]=t[2]+e[2]*g*.42+.2,l.array[d+3]=o;let x=u*(.35+Math.random()*.9),p=(Math.random()-.5)*u*.45;c.array[d]=e[0]*x+n[0]*p+(Math.random()-.5)*1.6,c.array[d+1]=e[1]*x+n[1]*p+(Math.random()-.5)*1.6,c.array[d+2]=e[2]*x+n[2]*p+Math.random()*1.8,c.array[d+3]=a}this.sparkHead+=i;for(let f of[l,c])f.addUpdateRange(h*4,i*4),f.needsUpdate=!0}burst(t,e){for(let n=0;n<6;n++){let i=n/6*Math.PI*2;this.sparks(t,[Math.cos(i),Math.sin(i),.2],[-Math.sin(i),Math.cos(i),0],10,12,2,e)}}frame(t){this.mesh.visible=this.twin.visible=t-this.born<Yu+.1&&t>=this.born}clear(){for(let t=2;t<this.a.info.array.length;t+=4)this.a.info.array[t]=-100;this.a.info.clearUpdateRanges(),this.a.info.needsUpdate=!0}};var Hi=40,Ac=3,xn=4,Im=.13,Zu=Hi*Ac,Lm=new L,Ju=new L,Ec=new ee,Ku=new L,Dm=new L,Tc=new L,ju=class{constructor(t,e){this.h=new Float32Array(Hi*3),this.t=new Float32Array(Hi*3),this.time=new Float32Array(Hi),this.n=0;let n=new ie;this.pos=new He(new Float32Array(Zu*(xn+1)*3),3).setUsage(je),this.uv=new He(new Float32Array(Zu*(xn+1)*2),2).setUsage(je),n.setAttribute("position",this.pos),n.setAttribute("uv",this.uv);let i=[];for(let r=0;r+1<Zu;r++)for(let a=0;a<xn;a++){let o=r*(xn+1)+a;i.push(o,o+1,o+xn+1,o+1,o+xn+2,o+xn+1)}n.setIndex(i),this.mesh=new Lt(n,new kt({side:be,...ps,uniforms:{col:{value:e}},vertexShader:"varying vec2 vU; varying float vD; void main(){ vU = uv; vec4 e = modelViewMatrix * vec4(position, 1.0); vD = length(e.xyz); gl_Position = projectionMatrix * e; }",fragmentShader:`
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
          ${le}
        }`})),this.mesh.frustumCulled=!1,t.add(this.mesh)}push(t,e){let{h:n,t:i}=this;n.copyWithin(3,0,(Hi-1)*3),i.copyWithin(3,0,(Hi-1)*3),this.time.copyWithin(1,0,Hi-1);for(let r=0;r<3;r++)n[r]=e[r],i[r]=e[r+3];this.time[0]=t,this.n=Math.min(Hi,this.n+1),this.build(t)}build(t){let e=0;for(;e<this.n&&t-this.time[e]<=Im;)e++;e<this.n&&e<Hi&&e++;let n=this.pos.array,i=this.uv.array,r=Math.max(0,(e-1)*Ac+1),a=(l,c,h)=>l[Math.min(e-1,Math.max(0,c))*3+h];for(let l=0;l<r;l++){let c=Math.floor(l/Ac),h=l/Ac-c,u=this.time[c],f=this.time[Math.min(e-1,c+1)],d=Math.min(1,(t-(u+(f-u)*h))/Im);for(let g=0;g<=xn;g++){let x=.12+.88*g/xn,p=(l*(xn+1)+g)*3;for(let m=0;m<3;m++){let _=Nm(a(this.h,c-1,m),a(this.h,c,m),a(this.h,c+1,m),a(this.h,c+2,m),h),y=Nm(a(this.t,c-1,m),a(this.t,c,m),a(this.t,c+1,m),a(this.t,c+2,m),h);n[p+m]=_+(y-_)*x}i[(l*(xn+1)+g)*2]=d,i[(l*(xn+1)+g)*2+1]=x}}let o=Math.max(0,r-1)*xn*6;this.mesh.geometry.setDrawRange(0,o),this.mesh.visible=o>0,o&&(this.pos.clearUpdateRanges(),this.pos.addUpdateRange(0,r*(xn+1)*3),this.pos.needsUpdate=!0,this.uv.clearUpdateRanges(),this.uv.addUpdateRange(0,r*(xn+1)*2),this.uv.needsUpdate=!0)}clear(){this.n=0,this.mesh.visible=!1}};function Nm(s,t,e,n,i){return t+.5*i*(e-s+i*(2*s-5*t+4*e-n+i*(3*(t-e)+n-s)))}var bM={hall:[[-.028,.0095,0],[-.026,.0165,0],[-.012,.0185,0],[-.004,.0185,0],[-.003,.0145,0],[.004,.0145,0],[.005,.0172,2],[.011,.0172,2],[.012,.0145,0],[.018,.0145,0],[.02,.0158,1],[.118,.0148,1],[.12,.0165,0],[.128,.0178,0],[.142,.0178,0],[.148,.015,0],[.15,0,0]],shore:[[-.022,.0088,2],[-.02,.012,2],[-.016,.0135,0],[0,.0168,0],[.02,.0172,1],[.075,.0152,1],[.13,.0172,1],[.134,.0174,0],[.152,.0168,0],[.162,.011,0],[.164,0,0]]};function SM(s){let e=[],n=[],i=[];for(let a=0;a+1<s.length;a++){let[o,l,c]=s[a],[h,u,f]=s[a+1],d=Math.hypot(h-o,u-l)||1,g=(h-o)/d,x=-(u-l)/d;for(let p=0;p<24;p++){let m=[];for(let[_,y,M]of[[p,o,l],[p+1,o,l],[p+1,h,u],[p,h,u]]){let T=_/24*Math.PI*2;m.push([[Math.cos(T)*M,Math.sin(T)*M,y],[Math.cos(T)*g,Math.sin(T)*g,x]])}for(let _ of[0,1,2,0,2,3])e.push(...m[_][0]),n.push(...m[_][1]),i.push(c===f?c:Math.min(c,f))}}let r=new ie;return r.setAttribute("position",new Ft(e,3)),r.setAttribute("normal",new Ft(n,3)),r.setAttribute("mat",new Ft(i,1)),r}function wM(s,t){let e=new Ne;e.add(new Lt(SM(bM[t]),new kt({side:be,uniforms:{...de,col:{value:s}},vertexShader:"attribute float mat; varying vec3 vN; varying vec3 vP; varying vec3 vV; varying float vM; void main(){ vP = position; vM = mat; vec4 w = modelMatrix * vec4(position, 1.0); vV = cameraPosition - w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
      precision highp float; varying vec3 vN; varying vec3 vP; varying vec3 vV; varying float vM; uniform vec3 col;
      ${vn}${ki[t]}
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
        ${le}
      }`})));let n=new Ne;e.add(n);let i=new Di(.0075,.0088,.97,14,1,!0);i.rotateX(-Math.PI/2),i.translate(0,0,-.505);let r=new Is(.0075,14,6,0,Math.PI*2,0,Math.PI/2);r.rotateX(-Math.PI/2),r.translate(0,0,-.99);let a=new kt({uniforms:{col:{value:s}},vertexShader:"varying vec3 vN; varying vec3 vV; void main(){ vec4 e = modelViewMatrix * vec4(position, 1.0); vV = -e.xyz; vN = normalMatrix * normal; gl_Position = projectionMatrix * e; }",fragmentShader:`precision highp float; uniform vec3 col; varying vec3 vN; varying vec3 vV;
      void main(){ float k = max(dot(normalize(vN), normalize(vV)), 0.0); gl_FragColor = vec4(mix(col * 2.6, vec3(4.2) + col, smoothstep(0.35, 0.85, k)), 1.0); ${le} }`});n.add(new Lt(i,a),new Lt(r,a));let o=new Lt(new Oe(2,1),new kt({...ps,side:be,uniforms:{col:{value:s}},vertexShader:`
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
        ${le}
      }`}));return o.renderOrder=7,n.add(o),e.userData.blade=n,e.traverse(l=>{l.frustumCulled=!1}),e}var Rc=class{constructor(t){this.scene=t,this.models=[],this.ribbons=Xe.map(e=>new ju(t,e)),this.rays=Xe.map(()=>{let e=new ie().setAttribute("position",new Ft([0,0,-.06,0,0,-1],3)),n=new yr(e,new ss({color:"#8d8f94"}));return n.visible=!1,n.frustumCulled=!1,n.matrixAutoUpdate=!1,t.add(n),n}),this.dot=new Lt(new da(.009,20),new an({color:"#ffffff",depthTest:!1})),this.dot.renderOrder=20,this.dot.visible=!1,t.add(this.dot)}setLook(t){for(let e of this.models)this.scene.remove(e),e.traverse(n=>{n.geometry?.dispose(),n.material?.dispose()});this.models=Xe.map(e=>{let n=wM(e,t);return n.matrixAutoUpdate=!1,n.visible=!1,this.scene.add(n),n})}pose(t,e,n,i,r){let a=this.models[t];a.visible=!0,Tc.set(e[0]-e[3],e[1]-e[4],e[2]-e[5]).normalize(),Ku.copy(n).cross(Tc).normalize(),Dm.copy(Tc).cross(Ku),Ec.makeBasis(Ku,Dm,Tc).setPosition(e[0],e[1],e[2]),a.matrix.copy(Ec),a.matrixWorldNeedsUpdate=!0,de.blade.value[t*2].set(e[0],e[1],e[2]),de.blade.value[t*2+1].set(e[3],e[4],e[5]),de.bladeOn.value.setComponent(t,1),r?this.ribbons[t].push(i,e):this.ribbons[t].clear()}hide(t){this.models[t]&&(this.models[t].visible=!1),de.bladeOn.value.setComponent(t,0),this.ribbons[t].clear()}ray(t,e,n,i,r=0){let a=this.rays[t];a.visible=i>r,a.visible&&(Lm.copy(e).addScaledVector(n,i),Ec.lookAt(e,Lm,Ju.set(0,1,0)).setPosition(Ju.copy(e).addScaledVector(n,r)).scale(Ju.set(1,1,i-r)),a.matrix.copy(Ec),a.matrixWorldNeedsUpdate=!0)}noRays(){this.rays.forEach(t=>{t.visible=!1}),this.dot.visible=!1}};var Vs={back:0,over:1,leftNear:2,leftFar:3,rightNear:4,rightFar:5,lane:6,work:7},cn=1024,Cc=3,Br=()=>(Cc=Cc*16807%2147483647,Cc/2147483647),Vi=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],Wa=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],Fm=s=>Math.hypot(...s),Xa=s=>{let t=Fm(s)||1;return s.map(e=>e/t)};function Um(){Cc=3;let s=[],t=(d,g,x,p,m={})=>{let _=Xa(Wa(Vi(d[1],d[0]),Vi(d[3],d[0])));Fm(Vi(d[1],d[0]))<1e-6&&(_=Xa(Wa(Vi(d[2],d[1]),Vi(d[3],d[1])))),_[0]*g[0]+_[1]*g[1]+_[2]*g[2]<0&&(d=[d[0],d[3],d[2],d[1]],_=_.map(y=>-y)),s.push({p:d,n:_,kind:x,density:p,group:-1,...m})},e=[[[0,3,7,4],"x0"],[[1,5,6,2],"x1"],[[0,1,2,3],"z0"],[[4,7,6,5],"z1"],[[3,2,6,7],"y1"],[[0,4,5,1],"y0"]],n=(d,g,x,p,m,_,{top:y=[0,0,0,0],low:M=[0,0],yaw:T=0,skip:b="",d:v=7,kind:S=0}={})=>{let C=[[d,x+M[0],m],[g,x+M[1],m],[g+y[1],p,m+y[2]],[d-y[0],p,m+y[2]],[d,x+M[0],_],[g,x+M[1],_],[g+y[1],p,_-y[3]],[d-y[0],p,_-y[3]]],A=(d+g)/2,P=(m+_)/2,N=T*Math.PI/180;for(let B of C){let z=B[0]-A,k=B[2]-P;B[0]=A+z*Math.cos(N)+k*Math.sin(N),B[2]=P-z*Math.sin(N)+k*Math.cos(N)}let D=C.reduce((B,z)=>B.map((k,J)=>k+z[J]/8),[0,0,0]),U=Br();for(let[B,z]of e){if(b.includes(z))continue;let k=B.map(W=>C[W]),J=k.reduce((W,Q)=>W.map((mt,_t)=>mt+Q[_t]/4),[0,0,0]);t(k,Vi(J,D),S,v,{id:U})}},i=(d,g,x,p,m,_={})=>{let y=Xa(Vi(g,d)),M=Xa(Wa(y,Math.abs(y[1])>.9?[0,0,1]:[0,1,0])),T=Wa(M,y),b=(S,C,A)=>S.map((P,N)=>P+M[N]*C*x*.5+T[N]*A*p*.5),v=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let S=0;S<4;S++){let[C,A]=[v[S],v[(S+1)%4]],P=M.map((N,D)=>N*(C[0]+A[0])+T[D]*(C[1]+A[1]));t([b(d,...C),b(d,...A),b(g,...A),b(g,...C)],P,m,_.d||6,_)}for(let[S,C]of[[d,-1],[g,1]])t(v.map(A=>b(S,...A)),y.map(A=>A*C),m,6,_)};n(-14,-8.2,0,9,10,-8,{top:[0,.7,0,0],skip:"x0 y0 z0 y1"}),n(7.4,14,0,9,10,-4.8,{top:[.4,0,0,.5],skip:"x1 y0 z0 y1"}),n(-22,-13.2,0,14.5,-8,-25,{skip:"x0 y0 z0 z1 y1"}),n(-14,14,8.4,9.4,10,-6.4,{low:[0,.5],skip:"x0 x1 y1 z0"}),n(-22,30,14,15,-6.4,-26,{skip:"x0 x1 y1 z0 z1",d:4}),n(-14,14,0,9,11,10,{skip:"x0 x1 y0 y1 z0",d:4}),n(-13.2,-7.3,0,1.55,-10.4,-24.6,{skip:"x0 y0 z1"}),n(-13.2,-10,1.55,3.4,-15.2,-24.6,{skip:"x0 y0 z1"}),n(-9.7,-8.1,1.55,2.65,-17,-20.4,{yaw:7,skip:"y0"}),n(-9.4,-5.1,0,14.5,-25.4,-30,{top:[1.6,1.5,.5,0],skip:"y0 y1"}),n(-16,13,7.4,14.5,-26,-29.6,{low:[-.5,1.4],skip:"y1"}),n(-22,-9.4,0,14.5,-25,-30,{skip:"x0 y0 y1 z1"}),n(10.2,30,5.4,14.5,-4.8,-24,{low:[0,-.8],skip:"x1 y1 z1"}),n(5.7,9.6,0,14.5,-11.6,-15.6,{top:[1.1,1.4,.7,.4],yaw:5,skip:"y0 y1"}),n(26,30,0,6,-4.8,-24,{skip:"x1 y0 y1 z0 z1",d:4}),n(14,30,0,9,-3.8,-4.8,{skip:"x0 x1 y0 y1 z0",d:4}),n(8.4,30,0,14.5,-24,-34,{top:[.6,0,0,0],skip:"x1 y0 y1"}),n(12.4,15.6,0,1.3,-17.6,-20,{yaw:-11,skip:"y0"});let r=-61;n(-22,-14.6,0,18,-30,r,{skip:"x0 y0 y1 z0 z1",d:4}),n(10.4,22,0,18,-34,r,{skip:"x1 y0 y1 z0 z1",d:4}),n(-22,22,0,18,r,r-1,{skip:"x0 x1 y0 y1 z1",d:4}),n(-14.6,-6.2,0,2.3,-38,r,{skip:"x0 y0 z1",d:4}),n(-14.6,-9.4,2.3,4.9,-44,r,{skip:"x0 y0 z1",d:4}),n(-14.6,-11.4,4.9,8.2,-50,r,{skip:"x0 y0 z1",d:4}),n(4.4,10.4,0,1.7,-46,r,{skip:"x1 y0 z1",d:4}),n(6.6,10.4,1.7,4.4,-52,r,{skip:"x1 y0 z1",d:4}),n(-22,.5,17,18,-29.6,r,{skip:"x0 y1 z0 z1",d:3}),n(7.6,22,17,18,-29.6,r,{skip:"x1 y1 z0 z1",d:3}),n(.5,7.6,17,24,-29.6,-46.5,{skip:"x0 x1 y1 z0",d:3}),n(.5,7.6,17,24,-56.5,r,{skip:"x0 x1 y1 z1",d:3}),n(-.5,.5,18,24,-46.5,-56.5,{skip:"x0 y1 y0 z0 z1",d:3}),n(7.6,8.6,18,24,-46.5,-56.5,{skip:"x1 y1 y0 z0 z1",d:3}),n(-4.75,-2.5,.06,2.62,-7.35,-7.62,{yaw:13,d:14}),n(-4.4,-4.15,0,.06,-7.2,-7.8,{yaw:13,kind:2,skip:"y0"}),n(-3.1,-2.85,0,.06,-7.2,-7.8,{yaw:13,kind:2,skip:"y0"}),n(2.55,4.35,0,2.1,-6.7,-7.5,{yaw:-10,d:14,skip:"y0"}),n(4.4,6.3,0,1.2,-1.6,-4.3,{yaw:5,d:12,skip:"y0"}),n(4.7,5.9,1.2,1.95,-2,-3.7,{yaw:-8,d:12,skip:"y0"}),n(-5.9,-3.9,0,.17,-1.1,-4,{yaw:-4,d:12,skip:"y0"}),n(-5.8,-3.85,.19,.36,-1.2,-4.05,{yaw:-1,d:12}),n(-5.95,-4,.38,.55,-1.05,-3.9,{yaw:-7,d:12});let a=[-7,0,-5.4],o=[-7.75,4.4,-5.7];for(let d of[-.21,.21])i([a[0],a[1],a[2]+d],[o[0],o[1],o[2]+d],.035,.07,3);for(let d=1;d<14;d++){let g=d/14.4,x=a.map((p,m)=>p+(o[m]-p)*g);i([x[0],x[1],x[2]-.2],[x[0],x[1],x[2]+.2],.03,.03,3,{d:4})}for(let d of[-1,1])i([d*1.24,.045,.9],[d*1.24,.045,-30],.045,.07,3,{d:8}),i([d*1.24,.045,-30],[d*1.24,.045,-60],.045,.07,3,{d:3});for(let d=.4;d>-44;d-=.86+Br()*.12){let g=1.5+Br()*.16,x=(Br()-.5)*.12;n(x-g,x+g,-.02,.014,d+.085,d-.085,{yaw:(Br()-.5)*2.4,kind:2,skip:"y0",d:d>-20?8:4})}let l=[-22,-6.5,6.5,30],c=[11,3,-14,-32,-61];for(let d=0;d<3;d++)for(let g=0;g<4;g++)t([[l[d],0,c[g]],[l[d+1],0,c[g]],[l[d+1],0,c[g+1]],[l[d],0,c[g+1]]],[0,1,0],1,d===1&&g===1?12:d===1&&g===2?8:4,{id:.5});let h=[],u=(d,g,x,p=1,m=.07)=>{h.push({g:Vs[d],a:g,b:x,w:m}),i(g,x,m,m,4,{group:Vs[d],power:p,d:0})};u("leftNear",[-8,.9,-1.2],[-7.62,6.6,-4.4]),u("leftNear",[-7.75,1.6,-12.2],[-9.5,7.6,-14.4]),u("leftNear",[-13,8.3,-11],[-13,5.6,-20],1),u("leftFar",[-8.3,.5,-25.1],[-6.3,6.9,-25.1],1.1),u("leftFar",[-9,5,-45],[-13,10.4,-49],2),u("leftFar",[-14.4,3.2,-36],[-14.4,11.5,-33],2),u("rightNear",[7.28,6.6,.6],[7.25,3.1,-4]),u("rightNear",[5.62,.05,-10.9],[6.35,5.6,-11.35],1.2),u("rightFar",[12,0,-10.5],[12.5,5.2,-11.6],1.3),u("rightFar",[17,.1,-21.5],[21.5,3.8,-22.6],1.6),u("rightFar",[10.2,4.6,-48],[10.2,12,-44],2),u("over",[-5.6,10.6,-10.2],[-1.7,9.6,-12.4],1),u("over",[1.2,11.6,-17.2],[4.9,12.2,-15.2],1),u("over",[-3.4,9.9,-21.8],[.2,11.1,-21],1),u("lane",[-1.78,.05,-2.6],[-1.66,.05,-6],.55,.05),u("lane",[1.72,.05,-9.6],[1.92,.05,-14.4],.7,.05),u("lane",[-1.7,.05,-19],[-1.95,.05,-25],.9,.05),t([[1,23.6,-47],[7.2,23.6,-47],[7.2,23.6,-56],[1,23.6,-56]],[0,-1,0],4,0,{group:Vs.back,power:1.5,hidden:!0});for(let d of[[-6.6,3,2],[6.4,2.75,-3.1],[15.5,4.6,-15]]){t([[d[0]-.07,d[1],d[2]-.07],[d[0]+.07,d[1],d[2]-.07],[d[0]+.07,d[1],d[2]+.07],[d[0]-.07,d[1],d[2]+.07]],[0,-1,0],4,0,{group:Vs.work,power:26});for(let[g,x]of[[1,0],[-1,0],[0,1],[0,-1]]){let p=[d[0]+g*.07,d[1]+.07,d[2]+x*.07];t([[p[0]-x*.07,p[1]-.07,p[2]-g*.07],[p[0]+x*.07,p[1]-.07,p[2]+g*.07],[p[0]+x*.07,p[1]+.07,p[2]+g*.07],[p[0]-x*.07,p[1]+.07,p[2]-g*.07]],[g,0,x],4,0,{group:Vs.work,power:26})}}let f=(d,g)=>i(d,g,.012,.012,3,{d:1,thin:!0});for(let[d,g]of[[[-5.1,10.5,-10.5],14],[[-2.2,9.75,-12.1],14],[[1.7,11.7,-16.9],14],[[4.4,12.1,-15.5],14],[[-2.9,10.1,-21.7],14],[[-.3,10.95,-21.1],14],[[-6.6,3.14,2],8.45],[[6.4,2.89,-3.1],8.8],[[15.5,4.74,-15],5.2]])f(d,[d[0]+(Br()-.5)*.2,g,d[2]]);return EM(s),{quads:s,lamps:h}}function EM(s){let e=[];for(let a of s){let o=Xa(Vi(a.p[1],a.p[0])),l=Wa(a.n,o),c=a.p.map(f=>{let d=Vi(f,a.p[0]);return[d[0]*o[0]+d[1]*o[1]+d[2]*o[2],d[0]*l[0]+d[1]*l[1]+d[2]*l[2]]}),h=Math.min(...c.map(f=>f[0])),u=Math.min(...c.map(f=>f[1]));if(a.local=c.map(([f,d])=>[f-h,d-u]),a.size=[Math.max(...a.local.map(f=>f[0])),Math.max(...a.local.map(f=>f[1]))],a.origin=a.p[0].map((f,d)=>f+o[d]*h+l[d]*u),a.e=o,a.f=l,a.kind===4){a.rect=[0,0,0,0];continue}a.tex=a.size.map(f=>Math.max(2,Math.ceil(f*a.density*1.3)+1)),e.push(a)}e.sort((a,o)=>o.tex[1]-a.tex[1]||o.tex[0]-a.tex[0]);let n=0,i=0,r=0;for(let a of e){let[o,l]=a.tex;n+o+2>cn&&(n=0,i+=r,r=0),a.rect=[n+1,i+1,o,l],n+=o+2,r=Math.max(r,l+2)}s.height=i+r;for(let a of e)a.uv=a.local.map(([o,l])=>[(a.rect[0]+.5+o/(a.size[0]||1)*(a.rect[2]-1))/cn,(a.rect[1]+.5+l/(a.size[1]||1)*(a.rect[3]-1))/cn])}var bi=[26,7,13,12,13,13,6,2.2],TM=`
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
`;async function AM(){let s=async(o,l)=>{let c=await(await fetch(`quarry/${o}`)).blob();return createImageBitmap(c,{colorSpaceConversion:l,premultiplyAlpha:"none"})},[t,e]=await Promise.all([s("light.webp","none"),s("stone.webp","none")]),n=document.createElement("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d",{willReadFrequently:!0});i.drawImage(t,0,0);let r=[];for(let o=0;o<2;o++){let l=new Uint8Array(cn*cn*4);for(let h=0;h<4;h++){let u=i.getImageData(h*cn,o*cn,cn,cn).data;for(let f=0;f<cn*cn;f++)l[f*4+h]=u[f*4]}let c=new kn(l,cn,cn,gn);c.minFilter=c.magFilter=Fe,c.needsUpdate=!0,r.push(c)}let a=new Ue(e);return a.flipY=!1,a.wrapS=a.wrapT=Bn,a.anisotropy=2,a.minFilter=Ke,a.needsUpdate=!0,[...r,a]}var Qu=s=>{let t=new kn(new Uint8Array([s,s,s,s]),1,1);return t.needsUpdate=!0,t},Pc=class{rest=.2;white=new Rt(.93,.95,1);constructor(t,e,n,i){this.lamps=n,this.light=Array.from({length:8},()=>new L),this.solid=[];let r=this.u={...de,lightA:{value:Qu(0)},lightB:{value:Qu(0)},stone:{value:Qu(150)},lamp:{value:this.light},lit:{value:null}};this.sheet=new Ze(cn,cn,{type:mn,depthBuffer:!1}),r.lit.value=this.sheet.texture,this.mixer=new ui,this.mixer.add(new Lt(new Oe(2,2),new kt({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:TM}))),this.mixer.children[0].frustumCulled=!1;let a=new Ni,o=i.render.bind(i);this.scene=t,t.onBeforeRender=m=>{let _=m.xr.enabled,y=m.getRenderTarget();m.xr.enabled=!1,m.setRenderTarget(this.sheet),o(this.mixer,a),m.setRenderTarget(y),m.xr.enabled=_},this.ready=AM().then(([m,_,y])=>{r.lightA.value=m,r.lightB.value=_,r.stone.value=y,this.look(i)});let{quads:l,lamps:c}=Um(),h=(m,_,y,M)=>{let T=new ie,b={position:[],normal:[],uvL:[],face:[],kind:[]};for(let v of m)for(let S of[0,1,2,0,2,3])b.position.push(...v.p[S]),b.normal.push(...v.n),b.uvL.push(...v.uv?v.uv[S]:[0,0]),b.face.push(v.local[S][0],v.local[S][1],v.size[0],v.size[1]),b.kind.push(v.kind===4?4+v.group:v.kind,((v.id??.3)*7.31+v.n[0]*.37+v.n[2]*.21)%1);for(let[v,S]of[["position",3],["normal",3],["uvL",2],["face",4],["kind",2]])T.setAttribute(v,new Ft(b[v],S));for(let v of M){let S=ii(new Lt(T,_));S.frustumCulled=!1,S.renderOrder=y,v.add(S),this.solid.push([v,S])}return T};this.stones=[];let u=m=>m.p.reduce((_,y)=>_+Math.hypot(y[0],y[2]-0)/4,0),f=l.filter(m=>m.kind!==1&&!m.hidden).sort((m,_)=>u(m)-u(_)),d=m=>new kt({uniforms:r,defines:m?{PLAIN:1}:{},vertexShader:`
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
        ${vn}${Om}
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
          ${le}
        }`});this.stones.push(h(f,d(!1),.1,[t])),h(f,d(!0),.2,[e]),this.stones.push(h(l.filter(m=>m.kind===1),new kt({uniforms:r,side:be,transparent:!0,blending:pi,blendSrc:mi,blendDst:ga,vertexShader:"attribute vec2 uvL; varying vec2 vL; varying vec3 vP; void main(){ vP = position; vL = uvL; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        precision highp float; varying vec2 vL; varying vec3 vP; uniform sampler2D stone;
        ${vn}${Om}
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
          ${le}
          gl_FragColor.a = pow(r, 0.62);
        }`}),1,[t]));let g=new Di(1,1,1,4,1,!0).rotateY(Math.PI/4).scale(3.1*Math.SQRT2,23.5,4.5*Math.SQRT2).translate(4.1,11.75,-51.5),x=ii(new Lt(g,new kt({...ps,side:be,uniforms:r,vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`precision highp float; varying vec3 vP; varying vec3 vN; uniform vec3 lamp[8]; uniform sampler2D noise;
        void main() { float d = texture2D(noise, vP.xy * vec2(0.02, 0.006)).r; float f = abs(dot(normalize(cameraPosition - vP), normalize(vN))); gl_FragColor = vec4(lamp[0] * 0.02 * (0.6 + 0.8 * d) * smoothstep(0.0, 0.5, f) * smoothstep(0.0, 9.0, vP.y), 1.0); ${le} }`})));x.frustumCulled=!1,x.renderOrder=2,t.add(x),this.solid.push([t,x]);let p=new An;p.setAttribute("position",new Ft([-1,0,0,1,0,0,1,1,0,-1,0,0,1,1,0,-1,1,0],3)),p.setAttribute("from",new Ve(new Float32Array(c.flatMap(m=>[...m.a,m.g])),4)),p.setAttribute("to",new Ve(new Float32Array(c.flatMap(m=>[...m.b,m.g===Vs.lane?.22:.62])),4));for(let m of[t,e]){let _=ii(new Lt(p,this.solid.halo??=new kt({...ps,side:be,uniforms:r,vertexShader:`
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
          void main() { float d = length(vec2(vU.x, max(max(-vU.y, vU.y - vL), 0.0))); float k = max(0.03 / (0.03 + d * d) - 0.0291, 0.0) * smoothstep(1.0, 0.7, d); gl_FragColor = vec4(vC * k * 0.16, 1.0); ${le} }`})));_.frustumCulled=!1,_.renderOrder=m===t?2:0,m.add(_),this.solid.push([m,_])}}look(t){if(this.gone)return;let e=new kt({side:be,uniforms:this.u,vertexShader:"attribute vec2 uvL; attribute vec2 kind; varying vec2 vL; varying vec2 vK; void main(){ vL = uvL; vK = kind; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        precision highp float; precision highp int;
        varying vec2 vL; varying vec2 vK; uniform sampler2D lightA; uniform sampler2D lightB;
        void main() {
          vec4 g;
          if (vK.x > 3.5) {
            int i = int(vK.x - 3.5);
            float full = ${Math.min(...bi.slice(1,6)).toFixed(1)} * 1.5;
            g = i == 0 ? vec4(full, 0.0, 0.0, 0.0) : i == 2 || i == 3 ? vec4(0.0, full, 0.0, 0.0) : i == 4 || i == 5 ? vec4(0.0, 0.0, full, 0.0) : vec4(0.0, 0.0, 0.0, full);
          } else {
            vec4 a = texture2D(lightA, vL), b = texture2D(lightB, vL);
            a *= a; b *= b;
            g = vec4(${bi[0]}.0 * a.r, ${bi[2]}.0 * a.b + ${bi[3]}.0 * a.a, ${bi[4]}.0 * b.r + ${bi[5]}.0 * b.g, ${bi[1]}.0 * a.g + ${bi[6]}.0 * b.b) * (vK.x > 0.5 ? 0.15 : 0.45);
          }
          gl_FragColor = sqrt(min(g / 12.0, 1.0));
        }`}),n=new ui;for(let r of this.stones){let a=new Lt(r,e);a.frustumCulled=!1,n.add(a)}let i=new ls(.05,120,Gu);i.position.set(0,1.25,-2.5),i.update(t,n),e.dispose()}frame(){let{lamps:t,light:e}=this;[[0,0],[1,2],[2,0],[2,6],[3,0],[3,6],[4,2]].forEach(([i,r],a)=>e[a].copy(t[i][r]).multiplyScalar(bi[a])),e[7].set(1,.7,.42).multiplyScalar(bi[7])}dispose(){this.gone=!0,this.scene.onBeforeRender=()=>{},this.sheet.dispose(),this.mixer.children[0].geometry.dispose(),this.mixer.children[0].material.dispose();for(let[t,e]of this.solid)t.remove(e),e.geometry.dispose(),e.material.dispose();for(let t of["lightA","lightB","stone"])this.u[t].value.dispose()}};var ms=1.34,Ic=.9,RM=12,CM=`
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
`;function PM(s){let t=new Ze(4096,512,{type:mn,depthBuffer:!1,wrapS:Bn}),e=new ui,n=new Lt(new Oe(2,2),new kt({depthTest:!1,depthWrite:!1,blending:Fi,uniforms:{...de},vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`precision highp float; varying vec2 vU; ${vn}${CM}
      void main() {
        float a = (vU.x - 0.5) * 6.2831853, y = vU.y * vU.y, r = sqrt(max(1.0 - y * y, 0.0));
        vec3 d = vec3(sin(a) * r, y, -cos(a) * r);
        vec3 c = sky(d, vec3(0.0));
        gl_FragColor = vec4(c, sky(d, vec3(1.0)).r - c.r);
      }`}));n.frustumCulled=!1,e.add(n);let i=s.xr.enabled,r=s.getRenderTarget();return s.xr.enabled=!1,s.setRenderTarget(t),s.render(e,new Ni),s.setRenderTarget(r),s.xr.enabled=i,n.geometry.dispose(),n.material.dispose(),t}var Lc=class{rest=.42;constructor(t,e,n,i){this.scene=t,this.solid=[];let r={...de,left:{value:n[2]},right:{value:n[3]},over:{value:n[1]},end:{value:n[0][0]},lane:{value:n[4]}},a=(p,m,_)=>{let y=ii(new Lt(p,m));return y.frustumCulled=!1,y.renderOrder=_,t.add(y),this.solid.push([t,y]),y};this.sky=PM(i),a(new Is(200,48,32),new kt({side:Je,depthWrite:!1,depthTest:!1,uniforms:{...r,painted:{value:this.sky.texture}},vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p; }",fragmentShader:`
        precision highp float; varying vec3 vD; uniform vec3 end; uniform sampler2D painted;
        ${vn}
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
            vec2 at = cameraPosition.xz + d.xz / down * (cameraPosition.y + ${Ic.toFixed(1)});
            float far = 1.0 / down;
            float s = exp(-far * 0.012);
            vec2 r = (texture2D(noise, at * vec2(0.016, 0.055) + vec2(0.002, 0.009) * time).rg + texture2D(noise, at * vec2(0.05, 0.17) - vec2(0.004, 0.013) * time).rg - 1.0);
            vec3 m = normalize(vec3(d.x + r.x * 0.05 * s, down + (0.012 + abs(r.y) * 0.1 + r.x * 0.035) * s, d.z));
            float f = 0.06 + 0.86 * pow(1.0 - down, 5.0);
            c = sky(m, end) * f + vec3(0.003, 0.008, 0.01);
          }
          gl_FragColor = vec4(c, 1.0);
          ${le}
        }`}),-10);let o=74,l=1.5,c=[],h=[],u=(p,m,_,y,M)=>{for(let T of[p,m,_,p,_,y])c.push(...T),h.push(...M)};u([-ms,0,l],[ms,0,l],[ms,0,l-o],[-ms,0,l-o],[0,1,0]);for(let p of[-1,1])u([p*ms,0,l],[p*ms,-.05,l],[p*ms,-.05,l-o],[p*ms,0,l-o],[p,0,0]);let f=(p,m,_,y,M,T)=>{u([p,_,M],[m,_,M],[m,y,M],[p,y,M],[0,0,1]),u([p,_,M],[p,y,M],[p,y,T],[p,_,T],[-1,0,0]),u([m,_,M],[m,y,M],[m,y,T],[m,_,T],[1,0,0])};for(let p of[-1,1]){f(p*1.12-.07,p*1.12+.07,-.3,-.05,l-.1,l-o);for(let m=-.5;m>l-o;m-=4.2)f(p*1.12-.09,p*1.12+.09,-Ic-1.2,-.05,m,m-.18)}let d=new ie;d.setAttribute("position",new Ft(c,3)),d.setAttribute("normal",new Ft(h,3)),a(d,new kt({side:be,uniforms:r,vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        precision highp float; varying vec3 vP; varying vec3 vN; uniform vec3 end; uniform vec3 lane[12]; uniform vec3 left[12]; uniform vec3 right[12];
        ${vn}${ki.shore}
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
          ${le}
        }`}),0);let g=[];for(let p=0;p<RM;p++)for(let m of[-1,1]){let _=Math.sin(p*12.9+m*4.1)*.5;g.push([m,p,m*((p<3?5.8+p*1.3:7.3+p*.3)+_*.5),-3.2-p*5.6-_,3.2+1.5*Math.abs(Math.sin(p*5.3+m))+p*.12]),p<7&&g.push([m*2,p,m*(11+p*1.1-_*2),-9-p*9+_*3,4.6+1.8*Math.abs(Math.sin(p*3.1+m*2))])}let x=new An;x.setAttribute("position",new Ft([-1,0,0,1,0,0,1,1,0,-1,0,0,1,1,0,-1,1,0],3)),x.setAttribute("pole",new Ve(new Float32Array(g.flatMap(([,,p,m,_])=>[p,m,_,0])),4)),x.setAttribute("who",new Ve(new Float32Array(g.flatMap(([p,m])=>[p,m])),2));for(let p of[!0,!1])a(x,new kt({transparent:!0,depthWrite:!1,blending:pi,blendSrc:mi,blendDst:Fs,uniforms:r,vertexShader:`
          attribute vec4 pole; attribute vec2 who; varying vec2 vU; varying vec3 vC; varying float vH; varying float vD; varying float vW;
          uniform vec3 left[12]; uniform vec3 right[12]; uniform vec3 over[12];
          void main() {
            int i = int(who.y);
            vC = abs(who.x) > 1.5 ? over[i] : who.x < 0.0 ? left[i] : right[i];
            vH = pole.z + ${Ic.toFixed(1)};
            vec3 base = vec3(pole.x, ${(-Ic).toFixed(1)}, pole.y);
            vec3 to = cameraPosition - base; to.y = 0.0;
            vD = length(to);
            vec3 side = normalize(vec3(to.z, 0.0, -to.x));
            vW = 0.85;
            vU = vec2(position.x * vW, position.y * (vH + 0.8));
            gl_Position = projectionMatrix * viewMatrix * vec4(base + side * vU.x + vec3(0.0, ${p?"-":""}vU.y, 0.0), 1.0);
          }`,fragmentShader:`
          precision highp float; varying vec2 vU; varying vec3 vC; varying float vH; varying float vD; varying float vW;
          ${vn}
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
            ${le}
            gl_FragColor.a = max(shaft, tube) * ${p?"0.6 * broken":"mix(0.35, 1.0, air)"};
          }`}),p?-9:-8)}frame(){}dispose(){this.sky.dispose();for(let[t,e]of this.solid)t.remove(e),e.geometry.dispose(),e.material.dispose()}};var Gi=5,Bm=12,Dc=96,IM=3,tf={hall:Pc,shore:Lc},Nc=class{constructor(t,e,n){this.white=zm,this.scene=t,this.renderer=n,this.mirror=e,this.level=new Float32Array(Gi),this.target=new Float32Array(Gi),this.fade=new Float32Array(Gi),this.colors=Array.from({length:Gi},(i,r)=>new Rt().copy(Xe[r%2])),this.moving=!0,this.past=Array.from({length:Gi},()=>new Float32Array(Dc*3)),this.at=0,this.clock=0,this.lamps=Array.from({length:Gi},()=>Array.from({length:Bm},()=>new L)),this.step=0,this.wide=0,this.idle()}setLook(t){this.place?.dispose(),this.place=new tf[t](this.scene,this.mirror,this.lamps,this.renderer),this.still=!0,this.white=this.place.white??zm}idle(){this.events=null,this.own=!1,this.target.fill(this.place?.rest??.3),this.fade.fill(2),this.colors.forEach(t=>t.copy(this.white))}start(t){this.events=t.lights,this.i=0,this.own=t.lights.filter(e=>e.type<=4).length<24+t.objects.length/8,this.own&&(this.colors[2].copy(Xe[0]),this.colors[3].copy(Xe[1]),this.colors[4].copy(this.white)),this.target.fill(.06),this.target[0]=.25}seek(t){for(this.i=0;this.events&&this.i<this.events.length&&this.events[this.i].t<t;)this.i++}event(t){let{type:e,v:n}=t;if(e<=4){let i=e;if(n===0){this.target[i]=0,this.fade[i]=14;return}let r=n>=9?-1:n>=5?0:1;r>=0?this.colors[i].copy(Xe[r]):this.colors[i].copy(this.white);let a=(n-1)%4,o=Math.min(1,t.f||0)*.85;(a===0||a===3)&&(this.target[i]=o*.6,this.fade[i]=9,a===0&&(this.level[i]=Math.max(this.level[i],o*.6))),a===1&&(this.level[i]=o,this.target[i]=o*.55,this.fade[i]=5),a===2&&(this.level[i]=o,this.target[i]=0,this.fade[i]=3)}else e===8?this.step^=1:e===9&&(this.wide^=1)}pulse(t){if(!this.own)return;let e=t===0?2:3;this.level[e]=Math.min(.8,this.level[e]+.28),this.fade[e]=3,this.level[0]=Math.min(.7,this.level[0]+.12),this.fade[0]=2.2,this.target[e]=.1,this.target[0]=.25}frame(t,e){if(this.events)for(;this.i<this.events.length&&this.events[this.i].t<=t;)this.event(this.events[this.i++]);for(let i=0;i<Gi;i++)this.level[i]+=(this.target[i]-this.level[i])*(1-Math.exp(-e*(this.fade[i]||4)));for(this.clock+=e*72;this.clock>=1;){this.clock-=1,this.at=(this.at+1)%Dc;for(let i=0;i<Gi;i++){let r=this.moving?this.colors[i]:this.white,a=this.moving?this.level[i]:.25;this.past[i][this.at*3]=r.r*a,this.past[i][this.at*3+1]=r.g*a,this.past[i][this.at*3+2]=r.b*a}}for(let i=0;i<Gi;i++)for(let r=0;r<Bm;r++){let a=(this.at-r*IM+Dc*2)%Dc*3,o=LM[i]*Math.max(0,1-6*Math.max(this.past[i][a],this.past[i][a+1],this.past[i][a+2]));this.lamps[i][r].set(this.past[i][a]+this.white.r*o,this.past[i][a+1]+this.white.g*o,this.past[i][a+2]+this.white.b*o)}let n=(i,r)=>{let a=this.lamps[r][1];i.value.setRGB(a.x,a.y,a.z)};n(de.sideL,2),n(de.sideR,3),n(de.back,0),n(de.over,1),this.place?.frame(e)}},LM=[.17,.05,.07,.07,.03],zm=new Rt(1,.86,.68);var km=96,DM=new ee,Hm=new L,ef=new fe,Vm=new L,NM=s=>new kt({transparent:!0,depthWrite:!1,side:di,blending:pi,blendSrc:mi,blendDst:Fs,uniforms:{...de},vertexShader:`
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
    ${vn}${ki[s]}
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
      vec3 ice = ${s==="hall"?"vec3(0.8, 0.95, 1.0)":"vec3(1.0, 0.9, 0.76)"};
      float top = vO.y > 0.5 ? 1.0 : 0.55;
      vec3 c = env(reflect(-V, N), 0.1) * f * 0.6 + ice * (0.012 + 0.2 * band * (0.4 + rough) * top + 0.75 * rim * top);
      gl_FragColor = vec4(c, 1.0);
      ${le}
      gl_FragColor.a = clamp(0.34 + 0.4 * band + rim, 0.0, 1.0);
    }`}),Fc=class{constructor(t){let e=new pn(1,1,1);this.mesh=new is(e,new an,km),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(je),this.mesh.count=0,this.mesh.renderOrder=5,t.add(this.mesh)}setLook(t){this.mesh.material.dispose(),this.mesh.material=NM(t)}update(t){let e=0;for(let n of t){let i=n.box;if(e>=km||i[5]<-4)continue;let r=Math.max(i[4],-4),a=Math.max(.02,Math.min(i[5],90)-r);ef.set(n.turnQ[0],n.turnQ[1],n.turnQ[2],n.turnQ[3]),Hm.set((i[0]+i[1])/2,(i[2]+i[3])/2,-(r+a/2)).applyQuaternion(ef),Vm.set(i[1]-i[0],i[3]-i[2],a),this.mesh.setMatrixAt(e++,DM.compose(Hm,ef,Vm))}this.mesh.count=e,this.mesh.visible=e>0,this.mesh.instanceMatrix.needsUpdate=e>0}},zr=36,Uc=class{setLook(){}constructor(t){this.scene=new Ne,this.scale=this.scene.scale,this.position=this.scene.position,t.add(this.scene),this.mat=new kt({transparent:!0,depthWrite:!1,blending:Ds,side:be,uniforms:{t:{value:0},njs:{value:10},seen:{value:1},headZ:{value:0},lift:{value:0},colA:{value:Xe[0]},colB:{value:Xe[1]},held:{value:new zt}},vertexShader:`
        uniform float t; uniform float njs; uniform float seen; uniform float headZ; uniform float lift; uniform vec2 held;
        attribute vec4 info; // hand, across, along, turn
        varying vec2 vU; varying float vHand; varying float vNear; varying float vHeld;
        void main() {
          float d = position.z - t; // seconds until this point meets the player
          float ahead = ${Oi.toFixed(2)} + headZ + d * njs;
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
          ${le}
        }`}),this.mesh=null}load(t,e){if(this.mesh&&(this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh=null),this.list=t.arcs,!t.arcs.length)return;let n=[],i=[],r=[],a=.028;for(let l of t.arcs){let c=FM(l,e),h=n.length/3;l.first=r.length,c.forEach(([u,f,d],g)=>{for(let[x,p]of[[-a,0],[a,0],[0,-a],[0,a]])n.push(u+x,f+p,d),i.push(l.c,0,g/(c.length-1),-(l.turn||0)*Math.PI/180);if(g){let x=h+(g-1)*4,p=h+g*4;r.push(x,x+1,p,x+1,p+1,p,x+2,x+3,p+2,x+3,p+3,p+2)}}),l.count=r.length-l.first}let o=new ie;o.setAttribute("position",new Ft(n,3)),o.setAttribute("info",new Ft(i,4)),o.setIndex(r),this.mesh=new Lt(o,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,this.scene.add(this.mesh)}update(t,e,n,i,r){if(!this.mesh)return;let a=-1,o=0;for(let c of this.list)if(!(c.end<t-.05)){if(c.t>t+e.half+.1)break;a<0&&(a=c.first),o=Math.max(o,c.first+c.count)}if(this.mesh.visible=a>=0,a<0)return;this.mesh.geometry.setDrawRange(a,o-a);let l=this.mat.uniforms;l.t.value=t,l.njs.value=e.njs,l.seen.value=e.half,l.headZ.value=-n[2],l.lift.value=i,l.held.value.set(r[0],r[1])}};function FM(s,t){let e=.85+Nr(s.row0),n=.85+Nr(s.row1),i=(s.end-s.t)*t,r=[s.x0,e,0],a=[s.x1,n,i],o=[r[0]+s.v0[0]*s.m0*2.5,r[1]+s.v0[1]*s.m0*2.5,0],l=[a[0]-s.v1[0]*s.m1*2.5,a[1]-s.v1[1]*s.m1*2.5,i],c=(f,d,g,x,p)=>f.map((m,_)=>(1-p)**3*f[_]+3*(1-p)**2*p*d[_]+3*(1-p)*p*p*g[_]+p**3*x[_]),h=f=>f<.5?2*f*f:1-2*(1-f)*(1-f),u=[];if(s.mid&&s.sameLine){let f=(s.a0+(s.mid===1?-90:90))*Math.PI/180,d=[(r[0]+a[0])/2+Math.sin(f)*2.5,(r[1]+a[1])/2-Math.cos(f)*2.5,i/2],g=(Math.abs(o[0]-d[0])+Math.abs(l[0]-d[0]))*.25*(o[0]<l[0]?-1:1)*(Math.abs(o[0]-l[0])<.01?0:1),x=(Math.abs(o[1]-d[1])+Math.abs(l[1]-d[1]))*.25*(o[1]<l[1]?-1:1)*(Math.abs(o[1]-l[1])<.01?0:1),p=i*.15,m=[d[0]+g,d[1]+x,d[2]-p],_=[d[0]-g,d[1]-x,d[2]+p];for(let y=0;y<zr;y++)u.push(c(r,o,m,d,h(y/zr)));for(let y=0;y<=zr;y++)u.push(c(d,_,l,a,h(y/zr)))}else for(let f=0;f<=zr;f++)u.push(c(r,o,l,a,h(f/zr)));return u.map(f=>[f[0],f[1],s.t+(i?f[2]/t:0)])}var af='"Big Shoulders Stencil"',UM="0123456789\xD7.%,-:".split(""),OM=["combo","miss","SS","S","A","B","C","D","E","wrong way","wrong hand","too slow","wrong finger"],Gm=420;function BM(){let t=document.createElement("canvas");t.width=t.height=1024;let e=t.getContext("2d");e.fillStyle="#fff",e.textBaseline="alphabetic";let n={},i=150;e.font=`800 ${i}px ${af}`;let r=8,a=i;for(let l of[...UM,...OM]){let c=Math.ceil(e.measureText(l).width);r+c+16>1024&&(r=8,a+=i*1.12),e.fillText(l,r,a),n[l]={u:(r-6)/1024,v:1-(a+i*.24)/1024,w:(c+12)/1024,h:i*1.08/1024,adv:c/i,full:(c+12)/i,tall:1.08},r+=c+16}let o=new Ii(t);return o.colorSpace=Pn,o.generateMipmaps=!0,o.minFilter=Ke,o.anisotropy=4,{tex:o,map:n}}var rf=class{constructor(t){let{tex:e,map:n}=BM();this.map=n;let i=new An;i.setAttribute("position",new Ft([0,0,0,1,0,0,1,1,0,0,0,0,1,1,0,0,1,0],3));let r=(a,o)=>{let l=new Ve(new Float32Array(Gm*o),o).setUsage(je);return i.setAttribute(a,l),l};this.a={rect:r("rect",4),place:r("place",4),size:r("size",2),tint:r("tint",4)},this.geo=i,this.mesh=new Lt(i,new kt({transparent:!0,depthWrite:!1,uniforms:{map:{value:e}},vertexShader:`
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
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=8,t.add(this.mesh),this.n=0}width(t){let e=0;for(let n of t)e+=this.map[n]?.adv||0;return e}text(t,e,n,i,r,a,o=1,l=.5,c=0){let h=-this.width(t)*r*l,u=Math.cos(c),f=Math.sin(c);for(let d of t){let g=this.map[d];if(!g||this.n>=Gm)continue;let x=this.n++,p=h-6/150*r;this.a.rect.setXYZW(x,g.u,g.v,g.w,g.h),this.a.place.setXYZW(x,e+p*u,n-.24*r,i-p*f,c),this.a.size.setXY(x,g.full*r,g.tall*r),this.a.tint.setXYZW(x,a.r,a.g,a.b,o),h+=g.adv*r}}begin(){this.n=0}end(){if(this.geo.instanceCount=this.n,this.mesh.visible=this.n>0,this.n)for(let t in this.a)Va(this.a[t],this.n*this.a[t].itemSize)}},nf=new Rt("#ffffff"),kr=new Rt("#c3c4c6"),sf=new Map;function Wm(s){let t=sf.get(s);return t||(t=String(s).split(""),sf.size<4e3&&sf.set(s,t)),t}var qa=(s,t,e,n,i,r,a=0)=>{let o=n*Math.PI/180;return[s+Math.sin(o)*e+Math.cos(o)*a,i,t+Math.cos(o)*e-Math.sin(o)*a,o,r]},Xm={hall:{combo:qa(-3.625,-7.485,.15,13,1.24,1.15),word:qa(-3.625,-7.485,.15,13,.86,.34),mult:qa(3.45,-7.1,.415,-10,.98,1),pct:qa(3.45,-7.1,.415,-10,.6,.34),bar:qa(-3.625,-7.485,.15,13,.6,1.5)},shore:{combo:[-3.1,1.95,-6.4,.42,.95],word:[-3.1,1.52,-6.4,.42,.34],mult:[3.1,1.95,-6.4,-.42,.95],pct:[3.1,1.52,-6.4,-.42,.34],bar:[-3.1,1.32,-6.4,.42,1.3]}},zM=new Rt("#000000"),qm=40,kM=.65,Oc=class{constructor(t){this.g=new rf(t),this.group=new Ne,t.add(this.group),this.shift=[0,0],this.pops=Array.from({length:qm},()=>({born:-9})),this.pop=0,this.bar=new Lt(new Oe(1,1),new kt({uniforms:{k:{value:.5}},vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`precision mediump float; varying vec2 vU; uniform float k;
        void main(){ float on = step(vU.x, k); vec3 c = k < 0.25 ? vec3(1.0, 0.76, 0.12) : vec3(1.0); gl_FragColor = vec4(mix(vec3(0.08), c, on), 1.0);
        #include <colorspace_fragment>
        }`})),this.bar.scale.set(1.3,.045,1),this.bar.position.set(-3.1,1.32,-6.4),this.bar.rotation.y=.42,this.group.add(this.bar),this.group.visible=!1}stand(t){this.places=t,this.setLook(this.look)}setLook(t){this.look=t,this.at=this.places||Xm[t];let[e,n,i,r,a]=this.at.bar;this.bar.scale.set(a,.045,1),this.bar.position.set(e,n,i),this.bar.rotation.y=r,kr.set(t==="hall"?"#b4b5b8":"#f3ece2")}show(t){this.group.visible=t,t||(this.g.begin(),this.g.end(),this.pops.forEach(e=>{e.born=-9}))}add(t,e,n,i,r,a){let o=this.pops[this.pop];this.pop=(this.pop+1)%qm,o.parts=t,o.x=e,o.y=n,o.born=i,o.h=r,o.color=a}points(t,e){let n=t.points/t.max,i=n>.995?.32:.2+.08*n;this.add(Wm(t.points),t.x,t.y,e,i,n>.9?nf:kr)}word(t,e,n){this.add([t],e.x,e.y,n,.3,t==="miss"?kr:Xe[e.o.c]||kr)}frame(t,e){let{g:n}=this;n.begin();for(let l of this.pops){let c=(e-l.born)/kM;if(c<0||c>1)continue;let h=1-(1-c)**4,u=l.x+(Math.sign(l.x||1)*(1.7+Math.abs(l.x)*1.05)-l.x)*h,f=l.y+(.12+Math.max(l.y-.8,0)*.45-l.y)*h;n.text(l.parts,u,f,-1.6-6.8*h,l.h*(1+h*.5),l.color,Math.min(1,c*14,(1-c)*4))}let[i,r]=this.shift;this.bar.position.set(this.at.bar[0]+i,this.at.bar[1]+r,this.at.bar[2]);let a=(l,[c,h,u,f,d],g)=>{let x=c+i,p=h+r;this.at===Xm.hall&&n.text(l,x-d*.016,p+d*.018,u-.004,d,zM,.75,.5,f),n.text(l,x,p,u,d,g,1,.5,f)};a(Wm(t.combo),this.at.combo,nf),a(HM,this.at.word,kr),a(VM[t.meter.level],this.at.mult,nf);let o=Math.round(t.percent*1e3);o!==this.lastPct&&(this.lastPct=o,this.pctParts=`${(o/10).toFixed(1)}%`.split("")),a(this.pctParts,this.at.pct,kr),n.end(),this.bar.material.uniforms.k.value=t.energy}},HM=["combo"],VM=[1,2,4,8].map(s=>["\xD7",String(s)]);var Jt=1920,qe=1200,$a=2.5,$m=$a*qe/Jt,Wi=[0,1.5,-2.35],bn={y:.68,z:-1.93,w:2.86,d:.36},of=.36,lf=.46,Hr=2048,Bc=176,GM='"Big Shoulders Stencil", ',Se='"Sofia Sans Extra Condensed", "Noto Sans CJK JP", "Noto Sans CJK KR", sans-serif',cf='"Sofia Sans", "Noto Sans CJK JP", "Noto Sans CJK KR", sans-serif',Ce="#1b1917",gs="#5d574f",Xi="#c9c2b6",Gs="#a32a1c",Vr=(s,t)=>{let e=document.createElement("canvas");return e.width=s,e.height=t,e};function WM(s,t){let e=Vr(s/2,t/2),n=e.getContext("2d"),i=n.createImageData(e.width,e.height),r=9,a=()=>(r=r*16807%2147483647,r/2147483647),o=24,l=Math.ceil(e.width/o)+2,c=Float32Array.from({length:l*(Math.ceil(e.height/o)+2)},a);for(let h=0;h<e.height;h++)for(let u=0;u<e.width;u++){let f=Math.floor(u/o),d=Math.floor(h/o),g=u%o/o,x=h%o/o,p=(c[d*l+f]*(1-g)+c[d*l+f+1]*g)*(1-x)+(c[(d+1)*l+f]*(1-g)+c[(d+1)*l+f+1]*g)*x,m=a()*.75+p*.55;i.data[(h*e.width+u)*4+3]=m>1.02?130:m>.93?45:14}return n.putImageData(i,0,0),e}var zc=(s,t)=>new kt({uniforms:{map:s,size:{value:new zt(1,1)}},vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = (modelMatrix * vec4(position, 1.0)).xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`precision highp float; varying vec3 vP; varying vec3 vN; uniform sampler2D map;
    void main() { vec2 q = abs(vN.y) > 0.6 ? vP.xz : abs(vN.x) > 0.6 ? vP.zy : vP.xy; vec3 t = texture2D(map, q * 0.31 + 0.2).rgb;
      float l = 0.2 + 0.62 * max(vN.y, 0.0) + 0.3 * max(vN.z, 0.0); l *= 0.25 + 0.75 * smoothstep(0.0, ${t.toFixed(2)}, vP.y);
      gl_FragColor = vec4(vec3(0.62, 0.57, 0.5) * (0.3 + 1.1 * t.r) * (0.5 + t.g) * l, 1.0); ${le} }`}),kc=class{constructor(t,e){this.canvas=Vr(Jt,qe),this.out=this.canvas.getContext("2d"),this.paint=Vr(Jt,qe),this.c=this.paint.getContext("2d"),this.wear=WM(Jt,qe),this.ground=null;let n=c=>{let h=new Ii(c);return h.colorSpace=fn,h.anisotropy=Math.min(8,e.capabilities.getMaxAnisotropy()),h.minFilter=Ke,h};this.tex=n(this.canvas),this.group=new Ne;let i=new kn(new Uint8Array([150,130,128,255]),1,1);i.needsUpdate=!0,this.rock={value:i},this.mesh=new Lt(new Oe($a,$m),new an({map:this.tex,toneMapped:!1})),this.mesh.position.set(...Wi);let r=new Lt(new pn($a,$m,.16).translate(Wi[0],Wi[1],Wi[2]-.0815),zc(this.rock,1)),a=new Lt(new pn($a+.5,.74,.42).translate(Wi[0]-.06,.37,Wi[2]-.05),zc(this.rock,1.1));this.group.add(this.mesh,r,a),this.shelf=new Ne,this.group.add(this.shelf),this.shelf.add(new Lt(new pn(bn.w,bn.y,bn.d).translate(0,bn.y/2,bn.z),zc(this.rock,.7))),this.labels=Vr(Hr,Bc),this.lc=this.labels.getContext("2d"),this.labelTex=n(this.labels);let o=new Lt(new Oe(bn.w,bn.w*Bc/Hr),new an({map:this.labelTex,transparent:!0,depthWrite:!1,toneMapped:!1}));o.position.set(0,bn.y-bn.w*Bc/Hr/2-.012,bn.z+bn.d/2+.002),this.shelf.add(o),this.tiles=Array.from({length:6},(c,h)=>{let u=Vr(256,256),f=n(u),d=new Lt(new pn(of,of,.035),[0,1,2,3,4,5].map(g=>g===4?new an({map:f,toneMapped:!1}):zc(this.rock,.1)));return d.rotation.x=-.2,d.position.set((h-2.5)*lf,0,0),this.shelf.add(d),{mesh:d,c:u,tex:f,up:0,id:null,act:null,key:null}});let l=new Lt(new Oe(4.4,2.2).rotateX(-Math.PI/2).translate(0,.02,-2.1),new kt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"precision mediump float; varying vec2 vU; void main(){ vec2 d = max(abs(vU) - vec2(0.6, 0.12), 0.0) / vec2(0.4, 0.88); gl_FragColor = vec4(0.0, 0.0, 0.0, 0.85 * pow(max(1.0 - length(d), 0.0), 1.6)); }"}));l.renderOrder=3,this.group.add(l),this.ring=new ca(new ie().setAttribute("position",new Ft(new Float32Array(90),3)),new ss({color:Ce})),this.ring.position.set(Wi[0],Wi[1],Wi[2]+.004),this.ring.frustumCulled=!1,this.group.add(this.ring),t.add(this.group),this.areas=[],this.songs=[],this.hover=null,this.dirty=!0,this.screen=null,this.ray=new Ls}setLook(){}async setStone(t){let e=await createImageBitmap(await(await fetch(t)).blob()),n=new Ue(e);n.wrapS=n.wrapT=Bn,n.minFilter=Ke,n.needsUpdate=!0,this.rock.value=n;let i=Vr(Jt,qe),r=i.getContext("2d",{willReadFrequently:!0});r.drawImage(e,0,0,Jt,Jt*.85);let a=r.getImageData(0,0,Jt,qe);for(let o=0;o<qe;o++)for(let l=0;l<Jt;l++){let c=(o*Jt+l)*4,h=(.62+.62*(a.data[c]/255))*(.8+.4*(a.data[c+1]/255)),u=1.06-.26*Math.hypot(l/Jt-.36,(o/qe-.3)*.9)-Math.max(0,o/qe-.72)*.9;a.data[c]=196*h*u,a.data[c+1]=187*h*u,a.data[c+2]=173*h*u,a.data[c+3]=255}r.putImageData(a,0,0),this.ground=i,this.refresh()}set visible(t){this.group.visible=t,t||this.over(null)}get visible(){return this.group.visible}refresh(){this.dirty=!0}draw(){if(!this.visible||!this.screen)return!1;for(let i of this.tiles){let r=this.hover?.id===i.id&&i.id?1:i.on?.55:0;i.up+=(r-i.up)*.25,i.mesh.position.y=bn.y+of/2-.004+i.up*.055,i.mesh.position.z=bn.z+.02+i.up*.05}if(!this.dirty)return!1;this.dirty=!1,this.areas.length=0,this.songs=[],this.c.clearRect(0,0,Jt,qe),this.pictures=[],this.screen(this);let{c:t,out:e}=this;t.globalCompositeOperation="destination-out",t.drawImage(this.wear,0,0,Jt,qe),t.globalCompositeOperation="source-over",this.ground?e.drawImage(this.ground,0,0):(e.fillStyle=Xi,e.fillRect(0,0,Jt,qe)),e.drawImage(this.paint,0,0);for(let i of this.pictures)i(e);this.tex.needsUpdate=!0,this.shelf.visible=this.songs.length>0,this.drawShelf();let n=this.hover?.id;return this.hover=null,n&&this.over(this.areas.find(i=>i.id===n)||this.tiles.find(i=>i.id===n)||null),!0}drawShelf(){let{lc:t}=this;t.clearRect(0,0,Hr,Bc);let e=Hr/bn.w;this.tiles.forEach((n,i)=>{let r=this.songs[i];if(n.mesh.visible=!!r,n.id=r?r.id:null,n.act=r?.act,n.on=r?.on,!r)return;let a=`${r.id}${!!r.img}`;n.key!==a&&(n.key=a,r.paint(n.c.getContext("2d"),256),n.tex.needsUpdate=!0);let o=Hr/2+(i-2.5)*lf*e,l=(lf-.03)*e;t.textAlign="center",r.on&&(t.fillStyle=Ce,t.fillRect(o-l/2-4,6,l+8,156));let c=(u,f,d,g,x,p)=>{t.font=`${x} ${f}px ${p}`,t.fillStyle=g,t.fillText(this.fit(u,l-18,t),o,d)};t.font=`800 62px ${Se}`;let h=r.title.split(" ");if(h.length>1&&t.measureText(r.title).width>l-18){let u=1,f=1/0;for(let d=1;d<h.length;d++){let g=Math.max(t.measureText(h.slice(0,d).join(" ")).width,t.measureText(h.slice(d).join(" ")).width);g<f&&(f=g,u=d)}if(t.font=`800 44px ${Se}`,f*44/62>l-18)for(u=h.length-1;u>1&&t.measureText(h.slice(0,u).join(" ")).width>l-18;)u--;c(h.slice(0,u).join(" "),44,46,r.on?Xi:Ce,800,Se),c(h.slice(u).join(" "),44,88,r.on?Xi:Ce,800,Se)}else c(r.title,62,74,r.on?Xi:Ce,800,Se);c(r.by,36,126,r.on?"#a69f94":"#3d3832",700,cf)}),this.labelTex.needsUpdate=!0}area(t,e,n,i,r,a,o=0){this.areas.push({id:t,x:e-o,y:n-o,w:i+o*2,h:r+o*2,act:a})}meet(t,e){if(!this.visible)return null;this.ray.set(t,e),this.group.updateWorldMatrix(!0,!0);let n=[this.mesh];if(this.shelf.visible)for(let a of this.tiles)a.mesh.visible&&n.push(a.mesh);let i=this.ray.intersectObjects(n,!1)[0];if(!i)return null;let r=this.tiles.find(a=>a.mesh===i.object);return{x:i.uv.x*Jt,y:(1-i.uv.y)*qe,tile:r,dist:i.distance,point:i.point}}find(t){if(!t)return null;if(t.tile)return t.tile;for(let e=this.areas.length-1;e>=0;e--){let n=this.areas[e];if(t.x>=n.x&&t.x<=n.x+n.w&&t.y>=n.y&&t.y<=n.y+n.h)return n}return null}over(t){if(t?.id===this.hover?.id||(this.hover=t,this.ring.visible=!!t&&!t.mesh,!t))return!1;if(t.mesh)return!0;let e=$a/Jt,n=this.ring.geometry.attributes.position,i=0;for(let r of[0,1.5,3]){let a=(t.x-4-r-Jt/2)*e,o=(t.x+t.w+4+r-Jt/2)*e,l=(qe/2-t.y+4+r)*e,c=(qe/2-t.y-t.h-4-r)*e;for(let[h,u]of[[a,l],[o,l],[o,l],[o,c],[o,c],[a,c],[a,c],[a,l]])n.setXYZ(i++,h,u,0)}return this.ring.geometry.setDrawRange(0,i),n.needsUpdate=!0,!0}type(t,e=700,n=cf,i=""){this.c.font=`${e} ${t}px ${n===Se&&/^[ -~]*$/.test(i)?GM+Se:n}`}text(t,e,n,{size:i=36,weight:r=700,face:a=cf,color:o=Ce,align:l="left",max:c=0}={}){let{c:h}=this;this.type(i,r,a,t),h.fillStyle=o,h.textAlign=l,h.textBaseline="alphabetic",h.fillText(c?this.fit(t,c):t,e,n)}measure(t,e,n,i){return this.type(e,n,i,t),this.c.measureText(t).width}fit(t,e,n=this.c){if(n.measureText(t).width<=e)return t;let i=0,r=t.length;for(;i<r;){let a=i+r+1>>1;n.measureText(`${t.slice(0,a).trimEnd()}\u2026`).width<=e?i=a:r=a-1}return`${t.slice(0,i).trimEnd()}\u2026`}title(t,e,n,i,r,a,o){let l=null;for(let c of o){this.type(c,800,Se,t);let h=[""];for(let u of t.split(/(?<=\s)/)){let f=h[h.length-1];f&&this.c.measureText((f+u).trimEnd()).width>i&&h.length<a?h.push(u):h[h.length-1]=f+u}if(l={size:c,out:h},h.length*c*.9<=r&&h.every(u=>this.c.measureText(u.trimEnd()).width<=i))break}return l.out.forEach((c,h)=>this.text(c.trimEnd(),e,n+l.size*(.78+h*.9),{size:l.size,weight:800,face:Se,max:i})),l.out.length*l.size*.9}rect(t,e,n,i,r){this.c.fillStyle=r,this.c.fillRect(t,e,n,i)}};var Ym="kerf.settings",Hc={music:.8,hits:.7,audioOffset:0,hitTiming:"auto",hit:"slice",hitName:"",angle:5,toeIn:7,reach:6,buzz:1,height:0,rate:90,sharp:1,arena:"moving",look:"hall",noFail:!1,mirror:!1,move:"still",lean:"normal",leant:0,dodged:0,fingers:"any"},it={...Hc};try{Object.assign(it,JSON.parse(localStorage.getItem(Ym)||"{}"))}catch{}it.straight||(it.angle===20&&(it.angle=Hc.angle),it.straight=1);it.move==="tilt"&&(it.move="lean");it.move!=="lean"&&(it.move="still");var Vc=()=>{try{localStorage.setItem(Ym,JSON.stringify(it))}catch{}},Zm="kerf.best",Ya={};try{Ya=JSON.parse(localStorage.getItem(Zm)||"{}")}catch{}var Gc=(s,t)=>Ya[`${s.hash}/${t.mode}/${t.name}`];function Jm(s,t,e){let n=`${s.hash}/${t.mode}/${t.name}`,i=Ya[n];if(i&&i.score>=e.score)return!1;Ya[n]={score:e.score,percent:e.percent,rank:e.rank,full:e.full};try{localStorage.setItem(Zm,JSON.stringify(Ya))}catch{}return!0}var Km={},XM=(function(s,t,e,n){var i=new Worker(Km[t]||(Km[t]=URL.createObjectURL(new Blob([s+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return i.onmessage=function(r){var a=r.data,o=a.$e$;if(o){var l=new Error(o[0]);l.code=o[1],l.stack=o[2],n(l,null)}else n(null,a)},i.postMessage(e),i}),yn=Uint8Array,Ws=Uint16Array,Qm=Int32Array,ff=new yn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),df=new yn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),t0=new yn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),e0=function(s,t){for(var e=new Ws(31),n=0;n<31;++n)e[n]=t+=1<<s[n-1];for(var i=new Qm(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)i[r]=r-e[n]<<5|n;return{b:e,r:i}},n0=e0(ff,2),pf=n0.b,qM=n0.r;pf[28]=258,qM[258]=28;var i0=e0(df,0),s0=i0.b,HA=i0.r,$c=new Ws(32768);for(re=0;re<32768;++re)qi=(re&43690)>>1|(re&21845)<<1,qi=(qi&52428)>>2|(qi&13107)<<2,qi=(qi&61680)>>4|(qi&3855)<<4,$c[re]=((qi&65280)>>8|(qi&255)<<8)>>1;var qi,re,Gr=(function(s,t,e){for(var n=s.length,i=0,r=new Ws(t);i<n;++i)s[i]&&++r[s[i]-1];var a=new Ws(t);for(i=1;i<t;++i)a[i]=a[i-1]+r[i-1]<<1;var o;if(e){o=new Ws(1<<t);var l=15-t;for(i=0;i<n;++i)if(s[i])for(var c=i<<4|s[i],h=t-s[i],u=a[s[i]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)o[$c[u]>>l]=c}else for(o=new Ws(n),i=0;i<n;++i)s[i]&&(o[i]=$c[a[s[i]-1]++]>>15-s[i]);return o}),Ka=new yn(288);for(re=0;re<144;++re)Ka[re]=8;var re;for(re=144;re<256;++re)Ka[re]=9;var re;for(re=256;re<280;++re)Ka[re]=7;var re;for(re=280;re<288;++re)Ka[re]=8;var re,r0=new yn(32);for(re=0;re<32;++re)r0[re]=5;var re;var a0=Gr(Ka,9,1);var o0=Gr(r0,5,1),Xc=function(s){for(var t=s[0],e=1;e<s.length;++e)s[e]>t&&(t=s[e]);return t},Vn=function(s,t,e){var n=t/8|0;return(s[n]|s[n+1]<<8)>>(t&7)&e},qc=function(s,t){var e=t/8|0;return(s[e]|s[e+1]<<8|s[e+2]<<16)>>(t&7)},l0=function(s){return(s+7)/8|0},Ja=function(s,t,e){return(t==null||t<0)&&(t=0),(e==null||e>s.length)&&(e=s.length),new yn(s.subarray(t,e))};var c0=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],hn=function(s,t,e){var n=new Error(t||c0[s]);if(n.code=s,Error.captureStackTrace&&Error.captureStackTrace(n,hn),!e)throw n;return n},h0=function(s,t,e,n){var i=s.length,r=n?n.length:0,a=i*8,o=!e,l=t.i,c=o||l!=2,h=t.f||0,u=t.p||0,f=t.b||0,d=t.l,g=t.d,x=t.m,p=t.n;if(!i||h&&!d)return o?new yn(0):e.subarray(0,t.b||0);o&&(e=new yn(i*3));var m=function(Pt){var ne=e.length;if(Pt>ne){var ce=new yn(Math.max(ne*2,Pt));ce.set(e),e=ce}};do{if(!d){h=Vn(s,u,1);var _=Vn(s,u+1,3);if(u+=3,_)if(_==1)d=a0,g=o0,x=9,p=5;else if(_==2){var b=Vn(s,u,31)+257,v=Vn(s,u+10,15)+4,S=b+Vn(s,u+5,31)+1;u+=14;for(var C=new yn(S),A=new yn(19),P=0;P<v;++P)A[t0[P]]=Vn(s,u+P*3,7);u+=v*3;for(var N=Xc(A),D=(1<<N)-1,U=Gr(A,N,1),P=0;P<S;){var B=U[Vn(s,u,D)];u+=B&15;var y=B>>4;if(y<16)C[P++]=y;else{var z=0,k=0;for(y==16?(k=3+Vn(s,u,3),u+=2,z=C[P-1]):y==17?(k=3+Vn(s,u,7),u+=3):y==18&&(k=11+Vn(s,u,127),u+=7);k--;)C[P++]=z}}var J=C.subarray(0,b),W=C.subarray(b);x=Xc(J),p=Xc(W),d=Gr(J,x,1),g=Gr(W,p,1)}else hn(1);else{var y=l0(u)+4,M=s[y-4]|s[y-3]<<8,T=y+M;if(T>i){l&&hn(0);break}c&&m(f+M),e.set(s.subarray(y,Math.min(T,y+e.length-f)),f),t.b=f+=M,t.p=u=T*8,t.f=h;continue}if(u>a){l&&hn(0);break}}c&&m(f+131072);for(var Q=(1<<x)-1,mt=(1<<p)-1,_t=u;;_t=u){var z=d[qc(s,u)&Q],Wt=z>>4;if(u+=z&15,u>a){l&&hn(0);break}if(z||hn(2),Wt<256)e[f++]=Wt;else if(Wt==256){_t=u,d=null;break}else{var K=Wt-254;if(Wt>264){var P=Wt-257,ut=ff[P];K=Vn(s,u,(1<<ut)-1)+pf[P],u+=ut}var Mt=g[qc(s,u)&mt],At=Mt>>4;Mt||hn(3),u+=Mt&15;var W=s0[At];if(At>3){var ut=df[At];W+=qc(s,u)&(1<<ut)-1,u+=ut}if(u>a){l&&hn(0);break}c&&m(f+131072);var dt=f+K;if(f<W){var Ht=r-W,we=Math.min(W,dt);for(Ht+f<0&&hn(3);f<we;++f)e[f]=n[Ht+f]}for(;f<dt;++f)e[f]=e[f-W]}}t.l=d,t.p=_t,t.b=f,t.f=h,d&&(h=1,t.m=x,t.d=g,t.n=p)}while(!h&&(c||f<e.length));return f!=e.length&&o?Ja(e,0,f):e.subarray(0,f)};var $M=new yn(0);var YM=function(s,t){var e={};for(var n in s)e[n]=s[n];for(var n in t)e[n]=t[n];return e},ZM=function(s,t,e){for(var n=s(),i=s.toString(),r=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),a=0;a<n.length;++a){var o=n[a],l=r[a];if(typeof o=="function"){t+=";"+l+"=";var c=o.toString();if(o.prototype)if(c.indexOf("[native code]")!=-1){var h=c.indexOf(" ",8)+1;t+=c.slice(h,c.indexOf("(",h))}else{t+=c;for(var u in o.prototype)t+=";"+l+".prototype."+u+"="+o.prototype[u].toString()}else t+=c}else e[l]=o}return t},Wc=[],JM=function(s,t,e,n,i){if(!Wc[n]){for(var r="",a={},o=0;o<s.length;++o)r=ZM(s[o],r,a);Wc[n]={c:r,e:a}}var l=YM({},Wc[n].e);return XM(Wc[n].c+";$x$="+e.toString()+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];"+t+"}",n,l,i)},KM=function(){return[yn,Ws,Qm,ff,df,t0,pf,s0,a0,o0,$c,c0,Gr,Xc,Vn,qc,l0,Ja,hn,h0,mf,u0,f0]};var u0=function(s){return postMessage(s,[s.buffer])},f0=function(s){return s&&{out:s.size&&new yn(s.size),dictionary:s.dictionary}},jM=function(s,t,e,n,i,r){var a=JM(e,"onmessage=$x$",n,i,function(o,l){a.terminate(),r(o,l)});return a.postMessage([s,t],t.consume?[s.buffer]:[]),function(){a.terminate()}};var Si=function(s,t){return s[t]|s[t+1]<<8},Gn=function(s,t){return(s[t]|s[t+1]<<8|s[t+2]<<16|s[t+3]<<24)>>>0},Za=function(s,t){return Gn(s,t)+Gn(s,t+4)*4294967296};function QM(s,t,e){return e||(e=t,t={}),typeof e!="function"&&hn(7),jM(s,t,[KM],function(n){return u0(mf(n.data[0],f0(n.data[1])))},1,e)}function mf(s,t){return h0(s,{i:2},t&&t.out,t&&t.dictionary)}var uf=typeof TextDecoder<"u"&&new TextDecoder,tb=0;try{uf.decode($M,{stream:!0}),tb=1}catch{}var eb=function(s){for(var t="",e=0;;){var n=s[e++],i=(n>127)+(n>223)+(n>239);if(e+i>s.length)return{s:t,r:Ja(s,e-1)};i?i==3?(n=((n&15)<<18|(s[e++]&63)<<12|(s[e++]&63)<<6|s[e++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):i&1?t+=String.fromCharCode((n&31)<<6|s[e++]&63):t+=String.fromCharCode((n&15)<<12|(s[e++]&63)<<6|s[e++]&63):t+=String.fromCharCode(n)}};function jm(s,t){if(t){for(var e="",n=0;n<s.length;n+=16384)e+=String.fromCharCode.apply(null,s.subarray(n,n+16384));return e}else{if(uf)return uf.decode(s);var i=eb(s),r=i.s,e=i.r;return e.length&&hn(8),r}}var nb=function(s,t){return t+30+Si(s,t+26)+Si(s,t+28)},ib=function(s,t,e){return t?jm(s):e?e(s):jm(s,!0)},sb=function(s){return new Date((s>>25)+1980,(s>>21&15)-1,s>>16&31,s>>11&31,s>>5&63,(s&31)<<1)},rb=function(s,t,e){var n=Si(s,t+28),i=Si(s,t+30),r=ib(s.subarray(t+46,t+46+n),Si(s,t+8)&2048,e),a=t+46+n,o=ab(s,a,i,Gn(s,t+20),Gn(s,t+24),Gn(s,t+42)),l=o[0],c=o[1],h=o[2];return[Si(s,t+10),sb(Gn(s,t+12)),l,c,r,a+i+Si(s,t+32),Gn(s,t+38),h]},ab=function(s,t,e,n,i,r){var a=n==4294967295,o=i==4294967295,l=r==4294967295,c=t+e,h=a+o+l;if(h){for(;t+4<c;t+=4+Si(s,t+2))if(Si(s,t)==1)return[a?Za(s,t+4+8*o):n,o?Za(s,t+4):i,l?Za(s,t+4+8*(o+a)):r,1]}return[n,i,r,0]};var hf=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(s){s()};function d0(s,t,e){e||(e=t,t={}),typeof e!="function"&&hn(7);var n=[],i=function(){for(var _=0;_<n.length;++_)n[_]()},r=Object.create(null),a=function(_,y){hf(function(){e(_,y)})};hf(function(){a=e});for(var o=s.length,l=o-22;Gn(s,l)!=101010256;--l)if(l<0||o-l>65558)return a(hn(13,0,1),null),i;var c=Si(s,l+8),h=Gn(s,l+16);if(Gn(s,l-20)==117853008){var u=Za(s,l-12);Gn(s,u)==101075792&&(c=Gn(s,u+32),h=Za(s,u+48))}if(c)for(var f=c,d=t&&t.filter,g=t&&t.filenameDecoder,x=function(_){var y,M=function(B,z){B?(_=f,i(),a(B,null)):(z&&(r[y]=z),--c||a(null,r))};try{var T=rb(s,h,g),b=T[0],v=T[1],S=T[2],C=T[3],A=T[4],P=T[5],N=T[6],D=T[7],U=nb(s,D);y=A,h=P,(h>o||U+S>o||b==8&&C>S*1032)&&hn(13),!d||d({name:y,compression:b,mtime:v,attrs:N,size:S,originalSize:C})?b?b==8?C<524288||S>.8*C?hf(function(){try{M(null,mf(s.subarray(U,U+S),{out:new yn(C)}))}catch(B){M(B,null)}}):n.push(QM(Ja(s,U,U+S),{size:C,consume:!0},M)):hn(14,"unknown compression type "+b):M(null,Ja(s,U,U+S)):M(null,null)}catch(B){M(B,null)}p=_},p,m=0;m<f;++m)x(m),m=p;else a(null,r);return i}var ob="https://api.beatsaver.com",Yc=6;function lb(s){let t=(s.versions||[]).find(i=>i.state==="Published")||s.versions?.[0];if(!t)return null;let e=s.metadata||{},n=(t.diffs||[]).filter(i=>i.characteristic!=="Lightshow"&&!i.ne&&!i.me&&!i.vivify&&i.notes>0).map(i=>({mode:i.characteristic,name:i.difficulty,label:i.label||"",njs:i.njs,nps:i.nps,notes:i.notes}));return n.length?{id:s.id,hash:t.hash,title:e.songName||s.name,sub:e.songSubName||"",artist:e.songAuthorName||"",mapper:e.levelAuthorName||s.uploader?.name||"",bpm:e.bpm,length:e.duration,cover:t.coverURL,zip:t.downloadURL,diffs:n}:null}var cb={top:"Rating",new:"Latest",picked:"Curated"},p0=20,hb=8,gf=null;async function ub(s,t,e){let n=new URLSearchParams({sortOrder:t?"Relevance":cb[s]||"Rating",noodle:"false",me:"false",vivify:"false",pageSize:String(p0)});t?n.set("q",t):s==="picked"&&n.set("curated","true");let i;try{i=await fetch(`${ob}/search/text/${e}?${n}`)}catch{throw new Error("Can't reach Beat Saver. Check your connection.")}if(!i.ok)throw new Error(i.status===429?"Beat Saver is asking for a short break. Try again in a minute.":`Beat Saver answered with error ${i.status}.`);let r=await i.json(),a=r.docs||[];return{songs:a.map(lb).filter(Boolean),last:a.length<p0||r.info?.pages!==void 0&&e+1>=r.info.pages}}async function g0(s,t,e){let n=`${s}|${t}`;(e===0||gf?.key!==n)&&(gf={key:n,songs:[],next:0,end:!1});let i=gf;for(let a=0;a<hb&&!i.end&&i.songs.length<(e+1)*Yc;a++){let o=await ub(s,t,i.next);i.next++,i.end=o.last;for(let l of o.songs)i.songs.some(c=>c.hash===l.hash)||i.songs.push(l)}let r=Math.ceil(i.songs.length/Yc);return{songs:i.songs.slice(e*Yc,(e+1)*Yc),pages:i.end?r:Math.max(r,e+2)}}async function v0(s,t){let e;try{e=await fetch(s)}catch{throw new Error("The download didn't start. Check your connection.")}if(!e.ok)throw new Error(e.status===404?"This chart was removed from Beat Saver.":`The download failed with error ${e.status}.`);let n=+e.headers.get("content-length")||0;if(!e.body)return new Uint8Array(await e.arrayBuffer());let i=e.body.getReader(),r=[],a=0;for(;;){let{done:c,value:h}=await i.read();if(c)break;r.push(h),a+=h.length,t?.(a,n)}let o=new Uint8Array(a),l=0;for(let c of r)o.set(c,l),l+=c.length;return o}var m0=s=>new TextDecoder().decode(s),Wr=class s{static async open(t){let e=await new Promise((n,i)=>{d0(t,{filter:r=>r.originalSize<2e8},(r,a)=>r?i(new Error("This file isn't a chart archive.")):n(a))});return new s(e)}constructor(t){this.files=new Map;for(let[n,i]of Object.entries(t))this.files.set(n.split("/").pop().toLowerCase(),i);let e=this.files.get("info.dat");if(!e)throw new Error("There is no Info.dat in this archive, so it holds no chart.");if(this.info=ym(Vu(m0(e))),this.info.diffs=this.info.diffs.filter(n=>n.mode!=="Lightshow"&&this.get(n.file)&&!(n.requires||[]).some(i=>/noodle|mapping ext|vivify/i.test(i))),!this.info.diffs.length)throw new Error("Every difficulty of this chart needs a mod that only runs in Beat Saber.")}get(t){return t?this.files.get(t.split("/").pop().toLowerCase()):void 0}json(t){let e=this.get(t);return e?Vu(m0(e)):void 0}chart(t,e){return _m(this.json(t.file),this.info,{audioData:this.json(this.info.audioData),lightshow:this.json(t.lights),mirror:e})}audio(){let t=this.get(this.info.audioFile);if(!t)throw new Error("This chart's song file is missing.");return t.slice().buffer}coverBlob(){let t=this.get(this.info.cover);return t?new Blob([t]):null}},fb=()=>new Promise((s,t)=>{let e=indexedDB.open("kerf",1);e.onupgradeneeded=()=>{e.result.createObjectStore("songs",{keyPath:"key"}),e.result.createObjectStore("zips")},e.onsuccess=()=>s(e.result),e.onerror=()=>t(e.error)}),ja=async(s,t,e)=>{let n=await fb();return new Promise((i,r)=>{let a=n.transaction(s,t),o=e(a);a.oncomplete=()=>{n.close(),i(o?.result)},a.onerror=a.onabort=()=>{n.close(),r(a.error)}})},$i={async list(){try{return(await ja(["songs"],"readonly",s=>s.objectStore("songs").getAll())).sort((s,t)=>t.at-s.at)}catch{return[]}},async zip(s){try{return await ja(["zips"],"readonly",t=>t.objectStore("zips").get(s))}catch{return null}},async keep(s,t){try{await ja(["zips"],"readwrite",e=>{e.objectStore("zips").put(t,s)})}catch{}},async add(s,t){try{return await ja(["songs","zips"],"readwrite",e=>{e.objectStore("songs").put({...s,key:s.hash,at:Date.now()}),e.objectStore("zips").put(t,s.hash)}),!0}catch{return!1}},async remove(s){try{await ja(["songs","zips"],"readwrite",t=>{t.objectStore("songs").delete(s),t.objectStore("zips").delete(s)})}catch{}}},Qa=new Map,vf={ok:!1};function Zc(s,t){if(!s)return null;let e=Qa.get(s);if(e!==void 0)return e.ready?e.img:null;let n={ready:!1,img:null};return Qa.set(s,n),fetch(s).then(i=>i.blob()).then(i=>createImageBitmap(i,{resizeWidth:512,resizeHeight:512,resizeQuality:"high"})).then(i=>{n.img=i,n.ready=!0,t()}).catch(()=>{if(!vf.ok){n.ready=!0,t();return}let i=new Image;i.onload=()=>{n.img=i,n.ready=!0,t()},i.onerror=()=>{n.ready=!0,t()},i.src=s}),null}async function xf(s,t,e){let n=s.coverBlob();if(!(!n||Qa.get(t)?.img))try{let i=await createImageBitmap(n,{resizeWidth:512,resizeHeight:512,resizeQuality:"high"});Qa.set(t,{ready:!0,img:i}),e?.()}catch{}}var Jc=s=>Qa.get(s)?.img||null;var Xs={slice:"Slice",snap:"Snap",spark:"Spark",own:"Your own"},db={slice:10,snap:5,spark:5},pb=.006,x0="own-hit",y0=s=>new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(2,1,44100).decodeAudioData(s);async function _0(s){if(s==="own"){let t=await $i.zip(x0);if(t)return[await b0(t)];s="slice"}return Promise.all(Array.from({length:db[s]},async(t,e)=>{let n=await fetch(new URL(`hits/${s}${e+1}.wav?4`,document.baseURI));if(!n.ok)throw new Error(`No hit sound: ${n.status}`);return{buffer:await y0(await n.arrayBuffer()),lead:pb,gain:1}}))}async function M0(s){if(s.size>12e6)throw new Error("That file is too big for a hit sound. Pick a short one.");let t=new Uint8Array(await s.arrayBuffer()),e=await b0(t).catch(()=>{throw new Error("This browser can't play that file. Try a WAV or an MP3.")});return await $i.keep(x0,t),e}async function b0(s){let t=await y0(new Uint8Array(s).slice().buffer),e=t.sampleRate,n=Array.from({length:t.numberOfChannels},(d,g)=>t.getChannelData(g)),i=Math.round(e/1e3),r=[];for(let d=0;d+i<=Math.min(t.length,e*20);d+=i){let g=0;for(let x of n)for(let p=d;p<d+i;p++)g+=x[p]*x[p];r.push(Math.sqrt(g/i/n.length))}let a=Math.max(...r);if(!(a>1e-4))throw new Error("silent");let o=r.findIndex(d=>d>a*.3),l=Math.max(0,o-60)*i,c=r.slice(o,o+150),h=Math.sqrt(c.reduce((d,g)=>d+g*g,0)/c.length),u=Math.min(t.length-l,Math.round(e*1.6)),f=new AudioBuffer({length:u,numberOfChannels:Math.min(2,n.length),sampleRate:e});for(let d=0;d<f.numberOfChannels;d++){let g=n[d].slice(l,l+u),x=Math.min(u,Math.round(e*.1));if(l+u<t.length)for(let p=0;p<x;p++)g[u-1-p]*=p/x;f.copyToChannel(g,d)}return{buffer:f,lead:(o*i-l)/e,gain:Math.min(3,.14/h)}}var It=84,$s=s=>s.name==="ExpertPlus"?"Expert+":s.name,mb={Standard:"Standard",OneSaber:"One saber",NoArrows:"No arrows","90Degree":"90\xB0","360Degree":"360\xB0",Lawless:"Lawless",Legacy:"Legacy"},yf=s=>mb[s]||s,qs=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,S0=s=>String(s).replace(/\B(?=(\d{3})+$)/g," ");function tn(s,t,e,n,i,r,{size:a=52,on:o=!1,align:l="left",color:c=Ce}={}){let h=s.measure(e,a,800,Se),u=l==="right"?n-h:l==="center"?n-h/2:n;return o&&s.rect(u-18,i-a*.86,h+36,a*1.12,Ce),s.text(e,u,i,{size:a,weight:800,face:Se,color:o?Xi:c}),s.area(t,u-18,i-a*.92,h+36,a*1.24,r),h}function vs(s,t,e,n,i,r,a,o,{on:l=!1,size:c=38}={}){l?s.rect(n,i,r,a,Ce):(s.c.strokeStyle=Ce,s.c.lineWidth=5,s.c.strokeRect(n+2.5,i+2.5,r-5,a-5)),s.text(e,n+r/2,i+a/2+c*.35,{size:c,weight:800,face:Se,align:"center",color:l?Xi:Ce,max:r-24}),s.area(t,n,i,r,a,o)}var gb=(s,t)=>(e,n)=>{if(e.save(),t){let i=Math.max(n/t.width,n/t.height);e.drawImage(t,(n-t.width*i)/2,(n-t.height*i)/2,t.width*i,t.height*i)}else{e.fillStyle="#8d867b",e.fillRect(0,0,n,n),e.fillStyle=Ce,e.textAlign="center";let i=s.title.trim().slice(0,2);e.font=`800 ${n*.62}px "Big Shoulders Stencil", ${Se}`,e.fillText(i,n/2,n*.71,n*.86)}e.restore()},vb=(s,t)=>Zc(t.cover,()=>s.refresh())||Jc(t.hash);function xb(s,t,e,n,i,r,a){let o=Math.max(1,t*1.5);s.c.fillStyle=a;for(let l=0;l<Math.round(o);l++)s.c.fillRect(e+l*i/o,n,Math.max(3,Math.min(8,i/o*.42)),r)}function yb(s,t){s.songs=t.list.slice(0,6).map(i=>{let r=vb(s,i);return{id:`song-${i.hash}`,title:i.title,by:i.mapper,img:r,on:t.song?.hash===i.hash,act:()=>t.pick(i),paint:gb(i,r)}});let e=It,n=905;for(let[i,r]of[["top","Top rated"],["new","New"],["picked","Curated"],["saved","Downloaded"]])e+=tn(s,`tab-${i}`,r,e,n,()=>t.setTab(i),{on:t.tab===i&&!t.query})+58;if(t.query?tn(s,"unsearch",`\u201C${t.query.slice(0,16)}\u201D \xD7`.replace(/[“”]/g,'"'),e,n,()=>t.search(""),{on:!0}):tn(s,"search","Search",e,n,()=>t.openKeys()),t.pages>1||t.page>0){let i=(r,a,o,l)=>{let{c}=s;c.strokeStyle=l?Ce:"#a39b8e",c.lineWidth=11,c.beginPath(),c.moveTo(a-12*o,n-46),c.lineTo(a+12*o,n-20),c.lineTo(a-12*o,n+6),c.stroke(),l&&s.area(r,a-40,n-60,80,80,()=>t.turn(o))};i("page-up",Jt-It-178,-1,t.page>0),s.text(String(t.page+1),Jt-It-98,n,{size:56,weight:800,face:Se,align:"center"}),i("page-down",Jt-It-18,1,t.page+1<t.pages)}}function w0(s,t){if(yb(s,t),tn(s,"settings","Settings",Jt-It,124,()=>t.show("settings"),{align:"right"}),t.message){s.title(t.message,It,190,1300,420,3,[120,100,84]),t.retry&&tn(s,"retry","Try again",It,660,t.retry,{size:84,color:Gs});return}if(!t.song){t.busy&&s.text("Loading songs",It,300,{size:110,weight:800,face:Se});return}let e=t.song,n=1210,r=74+s.title(e.title,It-4,74,n-It-70,430,2,[300,250,210,176,150,128])+66;e.artist&&(s.text(e.artist,It,r,{size:62,max:n-It-70}),r+=66),s.text(`Mapped by ${e.mapper}`,It,r,{size:46,color:gs,max:n-It-70}),r+=62,s.text(`${qs(e.length)}, ${Math.round(e.bpm)} bpm`,It,r,{size:46,color:gs}),t.tab==="saved"&&!t.query&&tn(s,"delete","Delete",It+420,r,()=>t.forget(e),{size:46,color:Gs});let a=n,o=Jt-It-a,l=196,c=[...new Set(e.diffs.map(d=>d.mode))];if(c.length>1){let d=a;for(let g of c.slice(0,4))d+=tn(s,`mode-${g}`,yf(g),d,l+44,()=>t.setMode(g),{size:44,on:g===t.mode})+44;l+=84}let h=e.diffs.filter(d=>d.mode===t.mode),u=Math.min(96,(690-l)/Math.max(1,h.length));h.forEach((d,g)=>{let x=t.diff===d,p=l+g*u,m=x?Xi:Ce;x&&s.rect(a-18,p,o+36,u-6,Ce),s.text($s(d),a,p+u*.66,{size:Math.min(64,u*.72),weight:800,face:Se,color:m}),d.nps&&(xb(s,d.nps,a+230,p+u*.24,o-370,u*.42,x?Xi:"#7d766b"),s.text(`${d.nps.toFixed(1)}/s`,a+o,p+u*.62,{size:Math.min(42,u*.5),align:"right",color:m})),s.area(`diff-${g}`,a-18,p,o+36,u-6,()=>t.setDiff(d))});let f=t.diff&&Gc(e,t.diff);f&&s.text(`Best ${S0(f.score)}, ${(f.percent*100).toFixed(1)}%${f.full?", full combo":""}`,a,745,{size:40,color:gs}),t.load?(s.text(t.load.text,a,800,{size:46}),s.rect(a,816,o,10,"#a39b8e"),t.load.part>0&&s.rect(a,816,o*t.load.part,10,Gs)):t.diff&&t.canPlay&&tn(s,"watch","Watch it played",a,806,()=>t.play({watch:!0}),{size:52})}function E0(s,t){tn(s,"settings","Songs",Jt-It,124,()=>t.show("songs"),{align:"right"}),s.text("Settings",It,130,{size:110,weight:800,face:Se});let e=it,n=(h,u,f,d,g=0)=>x=>{e[h]=+Math.min(d,Math.max(f,e[h]+u*x)).toFixed(g),t.changed(h)},i=(h,u)=>f=>{e[h]=u[(u.indexOf(e[h])+f+u.length)%u.length],t.changed(h)},r=h=>`${Math.round(h*100)}%`,a=(h,u)=>`${h>0?"+":""}${h}${u}`,o=[["Music",r(e.music),n("music",.05,0,1,2)],["Hit volume",r(e.hits),n("hits",.05,0,1,2)],["Hit sound",Xs[e.hit]||Xs.slice,i("hit",e.hitName?Object.keys(Xs):["slice","snap","spark"])],["Hit sounds play",{auto:"Automatic",beat:"On the beat",cut:"On the cut"}[e.hitTiming],i("hitTiming",["auto","beat","cut"])],["Sound delay",a(e.audioOffset," ms"),n("audioOffset",5,-200,400)],null,["Frame rate",`${e.rate}`,i("rate",t.rates)],["Sharpness",r(e.sharp),i("sharp",[.8,.9,1,1.1,1.2,1.3,1.4])]],l=[["Saber tilt",`${e.angle}\xB0`,n("angle",1,-60,90)],["Saber turn",`${e.toeIn}\xB0`,n("toeIn",1,-30,30)],["Saber reach",a(e.reach," cm"),n("reach",1,-15,20)],["Vibration",r(e.buzz),n("buzz",.1,0,1,1)],["Height",e.height?`${e.height.toFixed(2)} m`:`Automatic${t.measured?`, ${t.measured.toFixed(2)} m`:""}`,h=>{e.height=+Math.min(2.4,Math.max(1,(e.height||t.measured||1.8)+h*.01)).toFixed(2),t.changed("height")}],["Place",{hall:"Quarry",shore:"Pier"}[e.look],i("look",["hall","shore"])],["Lights",e.arena==="moving"?"Follow the song":"Still",i("arena",["moving","still"])],["No fail",e.noFail?"On":"Off",i("noFail",[!1,!0])],["Left-handed charts",e.mirror?"On":"Off",i("mirror",[!1,!0])]],c=(h,u,f,d)=>h.forEach((g,x)=>{let p=206+x*104;if(!g){tn(s,"sync","Set the delay by tapping along",u,p+54,()=>t.show("sync"),{size:48,color:Gs});return}s.text(g[0],u,p+54,{size:42});let m=76,_=u+f-440;vs(s,`${d}${x}-`,"-",_,p,m,m,()=>g[2](-1),{size:60}),s.text(g[1],_+220,p+54,{size:38,align:"center",max:270}),vs(s,`${d}${x}+`,"+",_+440-m,p,m,m,()=>g[2](1),{size:60})});c(o,It,850,"l"),c(l,1e3,Jt-It-1e3,"r"),tn(s,"defaults","Reset all",It,qe-66,()=>t.resetSettings(),{size:52}),e.height&&tn(s,"autoheight","Measure my height",Jt-It,qe-66,()=>{e.height=0,t.changed("height")},{size:52,align:"right"})}var _b=["1234567890","qwertyuiop","asdfghjkl","zxcvbnm"];function T0(s,t){s.text(t.typed||"Song, artist, mapper or key",It,170,{size:104,weight:800,face:Se,color:t.typed?Ce:"#857d71",max:Jt-It*2-420}),s.rect(It,196,Jt-It*2-380,9,Ce),tn(s,"cancel","Cancel",Jt-It,170,()=>t.show("songs"),{size:76,align:"right"}),_b.forEach((n,i)=>{let a=(Jt-n.length*174+12)/2;[...n].forEach((o,l)=>vs(s,`k-${o}`,o,a+l*174,262+i*156,162,142,()=>t.key(o),{size:84}))});let e=886;vs(s,"k-back","Delete",It,e,330,142,()=>t.key("back"),{size:72}),vs(s,"k-space","Space",It+350,e,860,142,()=>t.key(" "),{size:72}),vs(s,"k-go","Search",It+1230,e,Jt-It*2-1230,142,()=>t.search(t.typed),{size:72,on:!0})}function A0(s,t){let e=t.song,n=s.title(e.title,It-4,90,Jt-It*2,500,2,[330,280,230,190,150]);s.text(`${$s(t.diff)}, ${qs(Math.max(0,t.t))} of ${qs(e.length)}`,It,90+n+80,{size:66,color:gs}),t.waiting||(tn(s,"again","Start over",It,960,()=>t.again(),{size:120}),tn(s,"quit","Leave",It+640,960,()=>t.leave(),{size:120}))}function R0(s,t){let e=t.result,n=t.song;s.text(e.failed?"Failed":e.rank,It-10,e.failed?380:446,{size:e.failed?300:480,weight:800,face:Se,color:e.failed?Ce:Gs}),s.text(S0(e.score),It,640,{size:170,weight:800,face:Se}),s.text(`${(e.percent*100).toFixed(1)}%${e.newBest?", new best":""}`,It,730,{size:66});let i=860,r=s.title(n.title,i-4,84,Jt-i-It,230,2,[170,140,112,96]);s.text($s(t.diff),i,84+r+62,{size:54,color:gs});let a=[["Cut",`${e.cut} of ${e.total}`],["Longest combo",e.full?`${e.maxCombo}, no breaks`:String(e.maxCombo)],["Missed",String(e.miss)],["Bad cuts",String(e.bad)]];if(e.bomb&&a.push(["Bombs hit",String(e.bomb)]),a.forEach(([o,l],c)=>{let h=480+c*66;s.text(o,i,h,{size:44,color:gs}),s.text(l,i+325,h,{size:44})}),e.swingN){let l=(c,h,u,f)=>{s.text(c,1450,f,{size:32,color:gs}),s.text(`${h.toFixed(1)} of ${u}`,Jt-It,f,{size:32,align:"right"}),s.rect(1450,f+16,Jt-It-1450,16,"#a39b8e"),s.rect(1450,f+16,(Jt-It-1450)*h/u,16,Ce)};l("Wind-up",e.pre*70,70,480),l("Follow-through",e.post*30,30,584),l("Center",e.acc,15,688)}if(e.timeN>20){let o=Math.round(e.early*1e3);s.text(o===0?"On average you cut right on the beat":`On average you cut ${Math.abs(o)} ms ${o<0?"before":"after"} the beat`,It,860,{size:46})}tn(s,"songs","Songs",It,1040,()=>t.leave(),{size:120})}function C0(s,t){let e=t.sync;s.text("Sound delay",It,170,{size:150,weight:800,face:Se}),s.text("Pull the trigger on every tick you hear.",It,262,{size:52}),s.text(`${it.audioOffset>0?"+":""}${it.audioOffset} ms`,It,580,{size:320,weight:800,face:Se});let n=e.taps.length;for(let i=0;i<16;i++)s.rect(It+i*60,660,i<n?26:8,70,Ce);e.result!==null&&s.text(e.result,It,830,{size:52,color:Gs}),vs(s,"s-","-",1300,400,150,150,()=>t.nudge(-5),{size:110}),vs(s,"s+","+",1480,400,150,150,()=>t.nudge(5),{size:110}),tn(s,"done","Done",It,1040,()=>t.show("settings"),{size:120})}var P0=.47,Xr=new fe,_f=new zn,to=new L,eo=new L,Mf=new L,bf=new L,Kc=class{constructor(t){this.block={kind:"note",dot:!1,chain:!1,c:1,id:0,pos:[0,0,0],rot:[0,0,0,1]},this.list=[],this.act=null,this.gone=0,this.was=[new Float64Array(6),new Float64Array(6)],this.sphere=new Qn(new L,P0*.68),this.canvas=document.createElement("canvas"),this.canvas.width=512,this.canvas.height=112,this.tex=new Ii(this.canvas),this.tex.colorSpace=Pn,this.word=new Lt(new Oe(.72,.1575),new kt({transparent:!0,depthWrite:!1,uniforms:{map:{value:this.tex}},vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`precision highp float; varying vec2 vU; uniform sampler2D map; void main(){ float k = texture2D(map, vU).a; gl_FragColor = vec4(vec3(2.4), k); ${le} }`})),this.word.renderOrder=6,this.word.visible=!1,t.add(this.word)}hide(){this.list.length=0,this.act=null,this.word.visible=!1}letter(t){if(t===this.label)return;this.label=t;let e=this.canvas.getContext("2d");e.clearRect(0,0,512,112),e.font='800 96px "Big Shoulders Stencil"',e.textAlign="center",e.fillText(t,256,88),this.tex.needsUpdate=!0}frame(t,e,n){if(this.gone>0){if(this.gone-=n,this.list.length=0,this.word.visible=!1,this.gone<=0){this.gone=0;let c=this.taken;this.taken=null,c?.()}return null}if(this.act=t?.[1]||null,this.word.visible=!!t,this.list.length=t?1:0,!t)return null;this.list[0]=this.block,this.letter(t[0]);let i=this.block,r=!!e.session;i.c=r?e.pointer.hand:1;let a=i.c?1:-1,o=e.now;e.phone?e.phone.offerSpot(i,o):r?(i.pos[0]=.8*a,i.pos[1]=Math.max(.75,e.head[1]*.66)+Math.sin(o*1.3)*.012,i.pos[2]=-1.05):(i.pos[0]=1.98,i.pos[1]=1.16+Math.sin(o*1.3)*.012,i.pos[2]=-2.2),e.phone?_f.set(.1,-.22+Math.sin(o*.7)*.05,0,"YXZ"):_f.set(r?-.35:.06,-Math.atan2(i.pos[0],-i.pos[2])*(r?.9:.55)+Math.sin(o*.7)*.05,0,"YXZ"),Xr.setFromEuler(_f),i.rot[0]=Xr.x,i.rot[1]=Xr.y,i.rot[2]=Xr.z,i.rot[3]=Xr.w,this.sphere.center.set(...i.pos),this.word.position.set(i.pos[0],i.pos[1]+(r?.36:e.phone?-.42:-.36),i.pos[2]),e.phone?this.word.quaternion.identity():this.word.quaternion.copy(Xr);let l=null;for(let c=0;c<2;c++){let h=e.poses[c],u=this.was[c];if(r&&e.live[c]&&n>0){to.set(h[0],h[1],h[2]),eo.set(h[3],h[4],h[5]).sub(to),Mf.copy(this.sphere.center).sub(to);let f=Math.min(1,Math.max(0,Mf.dot(eo)/eo.lengthSq())),d=Mf.addScaledVector(eo,-f).length();bf.set(h[0]-u[0],h[1]-u[1],h[2]-u[2]).multiplyScalar(1-f).addScaledVector(to.set(h[3]-u[3],h[4]-u[4],h[5]-u[5]),f).divideScalar(n);let g=bf.length();if(d<P0*.42&&g>3&&g<60){let x=bf.clone().divideScalar(g),p=eo.clone().normalize().cross(x).normalize();l={nx:p.x,ny:p.y,nz:p.z,side:0,dx:x.x,dy:x.y,dz:x.z,speed:g,hand:c}}}u.set(h)}return l}take(){this.taken=this.act,this.act=null,this.gone=.28}meet(t){if(!this.list.length||this.gone)return null;let e=t.intersectSphere(this.sphere,to.clone());return e?{point:e,dist:e.distanceTo(t.origin)}:null}};var Qc=Math.PI/180,Rf={small:8,normal:12,big:17},bb=1.25,jc=.55,Sb=.04,wb=.1,Sf=17,Eb=.74,wf=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],Ef=s=>{let t=Math.hypot(...s)||1;return[s[0]/t,s[1]/t,s[2]/t]},Tb=()=>(screen.orientation?.angle??window.orientation??0)*Qc;async function N0(){let s=window.DeviceOrientationEvent;if(!s)return!1;if(typeof s.requestPermission!="function")return!0;try{return await s.requestPermission()==="granted"}catch{return!1}}function Ab(s,t,e){let n=s*Qc,i=t*Qc,r=Math.cos(n)*Math.sin(i),a=-Math.sin(n),o=Math.cos(e),l=Math.sin(e);return[r*o-a*l,r*l+a*o,-Math.cos(n)*Math.cos(i)]}var th=class{constructor(){this.at=-1,this.now=[0,-1,0],this.rest=null,this.fresh=0,this.side=0,this.duck=!1,this.over=0,this.tip=0,this.onTurn=t=>this.turn(t)}start(){window.addEventListener("deviceorientation",this.onTurn)}stop(){window.removeEventListener("deviceorientation",this.onTurn),this.at=-1}get live(){return this.at>0}turn(t){t.beta===null||t.gamma===null||(this.now=Ab(t.beta,t.gamma,Tb()),this.at<0&&this.centre(),this.at=t.timeStamp||1)}centre(){this.rest=this.now,this.fresh=1.2,this.side=0,this.duck=!1,this.over=this.tip=0}frame(t,e,n){if(!this.live||!this.rest)return;let i=this.rest,r=this.now,a=Math.hypot(i[0],i[1])<.35,o=Ef(a?[1-i[0]*i[0],-i[0]*i[1],-i[0]*i[2]]:[-i[1],i[0],0]),l=[i[1]*o[2]-i[2]*o[1],i[2]*o[0]-i[0]*o[2],i[0]*o[1]-i[1]*o[0]],c=wf(r,i),h=1-Math.exp(-t/(n?wb:Sb)),u=e*Qc;this.over+=(Math.atan2(wf(r,o),c)/u-this.over)*h,this.tip+=(Math.atan2(wf(r,l),c)/(u*bb)-this.tip)*h;let{over:f,tip:d}=this;this.side&&f*this.side<jc&&(this.side=0),!this.side&&Math.abs(f)>1&&(this.side=Math.sign(f)),this.duck=Math.abs(d)>(this.duck?jc:1),this.fresh-=t;let g=!this.side&&!this.duck&&Math.abs(f)<jc&&Math.abs(d)<jc,x=1-Math.exp(-t/(this.fresh>0?.3:g?5:45));this.rest=Ef(i.map((p,m)=>p+(r[m]-p)*x))}},io=class{constructor(){this.x=0,this.v=0}to(t,e){let n=Math.max(1,Math.ceil(e/.006)),i=e/n;for(let r=0;r<n;r++)this.v+=((t-this.x)*Sf*Sf-2*Eb*Sf*this.v)*i,this.x+=this.v*i;return this.x}},I0=1.2,L0=.14,Tf=1.6,Af=1.05,Rb=.15,Cb=.3,Pb=.13,D0=(s,t)=>s.end-s.t>=Rb&&t[1]>-I0&&t[0]<I0&&t[2]<Tf&&t[3]>Af;function no(s,t,e){let[n,i,r]=s?[.3,1.05,.72]:[-.08,.08,0],a=e.filter(l=>(t?l[2]<Af:l[2]<Tf)&&l[3]>(t?Af:Tf)-.2),o=null;for(let l=n;l<=i+1e-6;l+=.04){let c=s?l*s:l;a.some(h=>c+L0>h[0]&&c-L0<h[1])||(o===null||Math.abs(Math.abs(c)-r)<Math.abs(Math.abs(o)-r))&&(o=c)}return o}var so=class{constructor(){this.x=0,this.in=0,this.hit=!1,this.near=null,this.passed=0}step(t,e,n,i,r){let a=[],o=[],l=null;for(let u of n)t>u.end||u.t-t>1.6||!D0(u,u.box)||(u.t-t<Cb&&o.push(u.box),u.t<=t&&a.push(u.box),(!l||u.t<l.t)&&(l=u));let c=no(i,r,o);if(this.x=c??(i?i*.72:0),this.near=l,l){let u=n.filter(d=>D0(d,d.box)&&d.t<l.t+.25&&d.end>l.t).map(d=>d.box),f=[["",0,!1],["left",-1,!1],["right",1,!1],["duck",0,!0]].filter(([,d,g])=>no(d,g,u)!==null);this.way=f.length?f[0][0]:"",this.group=u,this.safe=no(i,r,u)!==null,this.left=Math.max(0,l.t-t)}else this.way="",this.group=null,this.safe=!0;let h=a.length&&no(i,r,a)===null&&[[0,!1],[-1,!1],[1,!1],[0,!0]].some(([u,f])=>no(u,f,a)!==null);return this.in=h?this.in+e:0,this.hit=this.in>Pb,l!==this.last&&(this.asked&&!this.hurt&&this.passed++,this.last=l,this.asked=this.hurt=!1),l&&t>=l.t&&this.way&&(this.asked=!0),this.hit&&(this.hurt=!0),this.hit}};var Ys={size:1.24,tall:{kx:1,ky:1.28},wide:{kx:1.12,ky:1.14}},Yi=1.38,F0=-.9,ro=4*.6-.02,Ib=1.62,Lb=270;function U0(s,t,e={top:0,right:0,bottom:0,left:0}){let n=t>s,{kx:i,ky:r}=n?Ys.tall:Ys.wide,a=(Ib-.58)*r+.58,o=Math.max(e.bottom,8),l=Math.min(Lb,s/(ro*i),n?t/(a*1.7):(t-o-6)/a),c=n?Math.min(t*.63,t-o-a*l/2-20):(t-o+4)/2,h=n?t*.3:t*.24;return{kx:i,ky:r,px:l,at:c,back:n?4.4:3.1,high:Yi+(c-h)/l}}var Db=.47*Ys.size,Nb=.16,Fb=.13,Ub=.065,Ob=60,eh=2.4,Bb=.9,zb=.6,O0=.64,kb=.62,Hb=14,Cf=34,Vb=.8,Pf=.35,If=s=>pc(s,eh,50),xs=new Float64Array(3),ys={x:0,y:0,z:0},Lf={x:0,y:0,z:0},Gb=new Float64Array([0,-50,0]),nh=class{constructor(t){this.id=t,this.x=[],this.y=[],this.t=[],this.down=!0,this.color=-1,this.only=-1}add(t,e,n){this.x.push(t),this.y.push(e),this.t.push(n),this.x.length>90&&(this.x.splice(0,30),this.y.splice(0,30),this.t.splice(0,30),this.seen=Math.max(0,(this.seen||0)-30))}},ih=class extends Lr{constructor(t,e,n){super(t,e),this.view=n,this.fingers=[],this.dodge=new so}reset(t){super.reset(t),this.runs=[],this.fingers=[],this.dodge=new so}step(t,e,n,i){this.headNow=n;for(let a of this.fingers){for(let o=Math.max(1,a.seen||1);o<a.x.length;o++)this.segment(a,o);a.seen=a.x.length}let r=0;for(let a of this.runs)this.follow(a,t)||(this.runs[r++]=a);this.runs.length=r,this.fingers=this.fingers.filter(a=>a.down||a.seen<a.x.length),super.step(t,Wb,n,i);for(let a of this.active)this.spread(a);for(let a of this.events)(a.type==="cut"||a.type==="bad"||a.type==="bomb")&&this.spread(a.o)}spread(t){let{kx:e,ky:n}=this.view;t.turnQ?(In(xs,t.turnQ,t.pos[0],t.pos[1],t.pos[2]),zs(t.pos,t.turnQ,xs[0]*e,xs[1],xs[2])):t.pos[0]*=e,t.pos[1]=Yi+(t.pos[1]-Yi)*n}stepWalls(t,e){super.stepWalls(t,e,Gb);let{lean:n}=this.view;if(!n)return;let{dodge:i}=this,r=i.step(t,e,this.walls,n.side,n.duck);r&&!this.touching&&(this.tally.wall++,this.combo=0,this.meter.drop(),this.emit("wall",null,0)),r&&this.drain(Vb*e),this.touching=r}expects(t,e){return this.onGlass(t,e,wi)?this.fingers.some(n=>{let i=n.x.length-1;if(i<1||!n.down||e-n.t[i]>.05)return!1;let r=i-1;for(;r>0&&n.t[i]-n.t[r]<.03;)r--;let a=n.x[i]-n.x[r],o=n.y[i]-n.y[r],l=Math.hypot(a,o);if(l/Math.max(.004,n.t[i]-n.t[r])<eh*wi.size)return!1;let c=wi.x-n.x[i],h=wi.y-n.y[i],u=(c*a+h*o)/l;return u>0&&u<wi.size*3&&Math.abs(c*o-h*a)/l<wi.size*.5}):!1}onGlass(t,e,n){return Fa(t,e,this.jump.half,this.jump.njs,this.headNow,this.lift),this.spread(t),this.view.point(t.pos[0],t.pos[1],t.pos[2],ys),ys.z<.15?!1:(zs(xs,t.rot,0,-.235,0),this.view.point(t.pos[0]+xs[0],t.pos[1]+xs[1],t.pos[2]+xs[2],Lf),n.x=ys.x,n.y=ys.y,n.far=ys.z,n.dir=Math.atan2(Lf.y-ys.y,Lf.x-ys.x),n.size=Db*this.view.scale(ys.z),!0)}segment(t,e){let n=t.x[e-1],i=t.y[e-1],r=t.x[e],a=t.y[e],o=Math.hypot(r-n,a-i);if(o<.5)return;let l=t.t[e-1],c=t.t[e],h=e-1;for(;h>0&&c-t.t[h]<.035&&Math.hypot(r-t.x[h],a-t.y[h])<60;)h--;let u=Math.atan2(a-t.y[h],r-t.x[h]),f=Math.hypot(r-t.x[h],a-t.y[h])/Math.max(.004,c-t.t[h]),d=[];for(let g of this.active){if(g.state!==1||c<g.t-Nb||l>g.t+Fb)continue;let x=(l+c)/2,p=null;if(!this.onGlass(g,g.t,_s))continue;let m=Math.min(x,g.t+.04);for(let _ of[m,g.t]){if(_===m?!this.onGlass(g,_,wi):_-m<.02)continue;let{x:y,y:M,size:T,dir:b}=_===m?wi:_s,v=Math.max(0,Math.min(1,((y-n)*(r-n)+(M-i)*(a-i))/(o*o))),S=Math.hypot(n+(r-n)*v-y,i+(a-i)*v-M),C=g.kind==="bomb"?T*.36:Math.max(T*(g.kind==="link"?.75:kb),Cf);if(S<=C&&(!p||S<p.d)&&(p={o:g,u:v,d:S,t:l+(c-l)*v,size:T,dir:b,x:y,y:M,px:n+(r-n)*v,py:i+(a-i)*v}),g.kind==="bomb")break}p&&d.push(p)}d.length>1&&d.sort((g,x)=>g.o.t-x.o.t||g.u-x.u);for(let g of d)this.cut(t,e,g,u,f)}cut(t,e,n,i,r){let{o:a}=n;if(a.state!==1)return;let o=n.t-a.t;if(a.kind==="bomb"){if(Math.abs(o)>.06)return;a.state=4,this.tally.bomb++,this.break(-.15),this.emit("bomb",a,a.c);return}let l=Math.max(n.size,Cf*1.3);if(r<eh*l*(a.kind==="link"?.5:1))return;let c=Math.abs((i-n.dir)*Ra)%360;c>180&&(c=360-c);let h=t.only<0||t.only===a.c;if(!(h&&(a.dot||a.kind==="link"||c<=Ob))){if(a.kind==="link"||Math.abs(o)>Ub||n.d>n.size*.4)return;a.state=4,this.tally.bad++,this.maxScore+=fs(a)*this.maxMeter.hit(),this.break(-.1),this.info(this.emit("bad",a,a.c),t,e,n,i).why=h?"direction":"color";return}a.state=4;let f=this.meter.hit();this.combo++,this.maxCombo=Math.max(this.maxCombo,this.combo),this.energy=Math.min(1,this.energy+(a.kind==="link"?.002:.01)),this.tally.cut++,this.tally.early+=o,this.tally.timeN++;let d=fs(a)*this.maxMeter.hit();t.color=a.c;let g=this.info(this.emit("cut",a,a.c),t,e,n,i);g.mult=f;let x=this.before(t,e,n,i),p=this.rooms(n,i);if(g.power=If(r/l),g.centre=1,a.kind==="link"){this.score+=20*f,this.maxScore+=d;let v=this.emit("score",a,a.c);v.points=v.max=20,v.pre=v.post=v.acc=1;return}let m=-Math.sin(i),_=Math.cos(i),y=Math.max(0,e-1),M=v=>Math.abs((v.x-t.x[y])*m+(v.y-t.y[y])*_)/l;this.onGlass(a,Math.max(a.t,Math.min(n.t,a.t+.04)),_s)||(_s.x=1e9);let T=Math.min(M(n),M(_s));g.centre=1-Math.min(1,T/O0),this.onGlass(a,Math.max(a.t,n.t),_s);let b=Math.max(0,(n.x-n.px)*Math.cos(i)+(n.y-n.py)*Math.sin(i),Math.min(l*1.2,(_s.x-n.px)*Math.cos(i)+(_s.y-n.py)*Math.sin(i)));this.runs.push({f:t,o:a,i:e,way:i,size:l,mult:f,most:d,t:n.t,dist:T,ran:x,ahead:b,rooms:p,quick:Math.max(0,r/l-6)*.04,pre:0,post:0,at:n.u})}swinging(t,e){let n=0;if(!this.onGlass(t,e,wi))return 0;for(let i of this.fingers)n=Math.max(n,If(this.pace(i,e)/Math.max(wi.size,Cf*1.3)));return n}harder(t,e){let n=this.runs.find(i=>i.o===t);return!n||e-n.t>.12?0:n.top=Math.max(n.top||0,If(this.pace(n.f,e)/n.size))}goesOn(t,e){let n=this.runs.find(i=>i.o===t);return!n||n.post>.7||n.f.down&&this.pace(n.f,e)>eh*n.size*.6}pace(t,e){let n=t.x.length-1;if(n<1||!t.down||e-t.t[n]>.05)return 0;let i=n-1;for(;i>0&&t.t[n]-t.t[i]<.03;)i--;return Math.hypot(t.x[n]-t.x[i],t.y[n]-t.y[i])/Math.max(.004,t.t[n]-t.t[i])}rooms(t,e){let{w:n,h:i}=this.view,r=(a,o)=>Math.max(12,Math.min(Math.abs(a)<1e-6?1e9:((a>0?n:0)-t.x)/a,Math.abs(o)<1e-6?1e9:((o>0?i:0)-t.y)/o)-Hb);return[r(-Math.cos(e),-Math.sin(e)),r(Math.cos(e),Math.sin(e))]}before(t,e,n,i){let r=Math.hypot(t.x[e]-t.x[e-1],t.y[e]-t.y[e-1])*n.u;for(let a=e-1;a>0&&!(n.t-t.t[a-1]>Pf);a--){let o=t.x[a]-t.x[a-1],l=t.y[a]-t.y[a-1],c=o*Math.cos(i)+l*Math.sin(i);if(c<-1.5)break;r+=Math.max(0,c)}return r}follow(t,e){let{f:n}=t,i=0,r=!n.down;for(let a=t.i;a<n.x.length;a++){if(a<1)continue;let o=n.x[a]-n.x[a-1],l=n.y[a]-n.y[a-1],c=(o*Math.cos(t.way)+l*Math.sin(t.way))*(a===t.i?1-t.at:1);if(c<-1.5||n.t[a]-t.t>Pf){r=!0;break}i+=Math.max(0,c)}return t.pre=Math.min(1,(t.ran+Math.min(i,t.ahead))/Math.min(Bb*t.size,t.rooms[0])+t.quick),t.post=Math.min(1,Math.max(0,i-t.ahead)/Math.min(zb*t.size,t.rooms[1])),t.post<1&&!r&&e-t.t<Pf?!1:(this.finishRun(t),!0)}finishRun(t){let{o:e}=t,n=Math.min(1,t.dist/O0),i=zu(e,t.pre,t.post,n*.3);this.score+=i*t.mult,this.maxScore+=t.most;let r=this.tally;r.accSum+=15*(1-n),r.accN++,!e.arcTail&&!e.arcHead&&!e.chain&&(r.preSum+=t.pre,r.postSum+=t.post,r.swingN++);let a=this.emit("score",e,e.c);a.points=i,a.max=fs(e),a.pre=t.pre,a.post=t.post,a.acc=1-n}finish(){for(let t of this.runs)this.finishRun(t);this.runs=[],super.finish()}info(t,e,n,i,r){let a=this.view.plane(i.x,i.y,r);t.nx=a.nx,t.ny=a.ny,t.nz=a.nz,t.dx=a.dx,t.dy=a.dy,t.dz=a.dz;let o=-Math.sin(r),l=Math.cos(r);return t.side=((i.x-e.x[n])*o+(i.y-e.y[n])*l)/i.size*.47,t.speed=8,t.late=i.t-t.o.t,t}},Wb=[null,null],_s={x:0,y:0,far:0,dir:0,size:0},wi={x:0,y:0,far:0,dir:0,size:0};var B0=900,Xb=.12,qb=7,sh=class{constructor(t){let e=this.geo=new ie,n=(i,r)=>{let a=new He(new Float32Array(B0*r),r).setUsage(je);return e.setAttribute(i,a),a};this.p=n("position",3),this.e=n("edge",2),this.c=n("tint",3),this.mesh=new Lt(e,new kt({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"attribute vec2 edge; attribute vec3 tint; varying vec2 vE; varying vec3 vC; void main(){ vE = edge; vC = tint; gl_Position = vec4(position, 1.0); }",fragmentShader:`precision mediump float; varying vec2 vE; varying vec3 vC;
        void main(){ float d = abs(vE.x); float core = smoothstep(0.62, 0.34, d); gl_FragColor = vec4(mix(vC, vec3(1.0), core), smoothstep(1.0, 0.72, d) * (1.0 - vE.y * vE.y)); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=30,t.add(this.mesh),this.list=[]}frame(t,e,n,i){let r=0,a=(o,l,c,h,u)=>{this.p.setXYZ(r,o/n*2-1,1-l/i*2,0),this.e.setXY(r,c,h),this.c.setXYZ(r,u.r,u.g,u.b),r++};for(let o of t){let{px:l,py:c,pt:h}=o,u=o.color<0?$b:Xe[o.color],f=l.length,d=null;for(let g=f-1;g>=0;g--){let x=(e-h[g])/1e3/Xb,p=Math.max(0,g-1),m=Math.min(f-1,g+1),_=-(c[m]-c[p]),y=l[m]-l[p],M=Math.hypot(_,y);if(M<.01)continue;let T=qb*Math.max(0,1-x)/M;_*=T,y*=T;let b=[l[g]+_,c[g]+y,l[g]-_,c[g]-y,Math.min(1,Math.max(0,x))];if(d&&r+6<=B0&&(a(d[0],d[1],1,d[4],u),a(d[2],d[3],-1,d[4],u),a(b[0],b[1],1,b[4],u),a(b[0],b[1],1,b[4],u),a(d[2],d[3],-1,d[4],u),a(b[2],b[3],-1,b[4],u)),d=b,x>1)break}}this.geo.setDrawRange(0,r),this.mesh.visible=r>0,r&&(this.p.needsUpdate=this.e.needsUpdate=this.c.needsUpdate=!0)}},$b=new Rt("#ffffff");var z0=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1,k0=()=>navigator.standalone===!0||matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches,H0=()=>z0()&&!k0();function V0(){z0()||k0()||document.fullscreenElement||document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{})}function G0(){document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}var pt=(s,t,...e)=>{let n=document.createElement(s);return t&&(n.className=t),n.append(...e.filter(i=>i!=null)),n},Ae=(s,t,e="")=>{let n=pt("button",`word ${e}`,s);return n.type="button",n.onclick=t,n},W0=s=>String(s).replace(/\B(?=(\d{3})+$)/g," "),Df=s=>({...s,mode:`${s.mode}/touch`}),rh=class{constructor(){this.lanes=Array.from({length:4},()=>pt("i")),this.me=pt("b"),this.word=pt("span"),this.box=pt("div","rail",...this.lanes,this.me,this.word),this.box.hidden=!0}fit(t){Object.assign(this,{w:t.w,h:t.h,at:t.at});let e=ro*t.kx*t.px,n=t.at+(Yi-.33)*t.ky*t.px*.74+12,i=Math.min(n,t.h-t.edge.bottom-10);this.box.style.cssText=`width:${e}px;left:${t.left+(t.w-e)/2}px;top:${t.top+i}px`}put(t,e,n){this.box.hidden=!1;let i=n?.group?Math.max(0,1-n.left/1.1):0;this.lanes.forEach((r,a)=>{let o=-1.2+a*.6+.05,l=o+.5,c=i>0&&n.group.some(h=>h[0]<l&&h[1]>o&&(!e||h[2]<1.05));r.style.opacity=c?.35+.65*i:0}),this.me.style.left=`${50+t/2.4*100}%`,this.me.className=`${e?"low":""}${n?.hit?" hit":""}`,this.word.textContent=n&&i>0&&it.dodged<4&&!n.safe&&{left:"Lean left",right:"Lean right",duck:"Tip to duck"}[n.way]||""}},ah=class{constructor(t,e){this.app=t,this.phone=e,this.slab=pt("main","slab"),this.slab.id="slab",this.bar=pt("div","ingame",Ae("Pause",()=>t.pause())),this.guide=new rh,document.body.append(this.slab,this.bar,this.guide.box),vf.ok=!0,this.key=""}free(){let t=this.slab.getBoundingClientRect(),{w:e,h:n,edge:i,left:r,top:a}=this.phone,o=t.right-r,l=t.bottom-a;return this.phone.tall?{x:0,y:l,w:e,h:n-l-i.bottom/2}:{x:o,y:0,w:e-o-i.right,h:n-i.bottom/2}}paint(){this.queued||(this.queued=!0,queueMicrotask(()=>{this.queued=!1,this.draw()}))}draw(){let{app:t}=this,e=t.state==="playing"||t.state==="loading"||t.state==="paused"&&t.waiting>0;if(document.body.classList.toggle("out",e),e)return;let n=this.asking?"ask":t.state==="paused"?"pause":t.state==="results"?"results":t.view==="keys"?"songs":t.view;n!==this.view&&(this.slab.replaceChildren(),this.view=n,this.key="",this.slab.dataset.view=n),n==="ask"?this.askDraw():this[n]()}songs(){let{app:t,slab:e}=this;if(!e.firstChild){this.find=pt("input","find"),Object.assign(this.find,{type:"search",placeholder:"Search songs",enterKeyHint:"search",autocomplete:"off",spellcheck:!1}),this.find.setAttribute("aria-label","Search Beat Saver");let a=()=>{this.find.value.trim()!==t.query&&t.search(this.find.value)};this.find.onkeydown=o=>{o.key==="Enter"&&(o.preventDefault(),this.find.blur())},this.find.onblur=a,this.tabs=pt("nav","tabs"),this.list=pt("div","list"),this.list.onscroll=()=>{this.list.scrollTop+this.list.clientHeight>this.list.scrollHeight-160&&this.fetchMore()},this.foot=pt("div","foot"),e.append(pt("div","top",this.find,H0()?Ae("Full screen",()=>t.show("home")):null,Ae("Settings",()=>t.show("settings"))),this.tabs,this.list,this.foot)}document.activeElement!==this.find&&(this.find.value=t.query),this.tabs.replaceChildren(...[["top","Top rated"],["new","New"],["picked","Curated"],["saved","Downloaded"]].map(([a,o])=>Ae(o,()=>t.setTab(a),t.tab===a&&!t.query?"on":"")));let n=`${t.tab}|${t.query}`;n!==this.key&&(this.key=n,this.all=[],this.list.scrollTop=0),t.page===0&&!t.busy&&(this.all[0]?.hash!==t.list[0]?.hash||t.tab==="saved")&&(this.all=[]);for(let a of t.list)this.all.some(o=>o.hash===a.hash)||this.all.push(a);let i=this.all.map(a=>this.row(a));t.message?i.push(pt("p","say",t.message,t.retry?Ae("Try again",t.retry,"red"):null)):t.busy&&!this.all.length&&i.push(pt("p","say","Loading songs"));let r=this.list.scrollTop;this.list.replaceChildren(...i),this.list.scrollTop=r,this.list.scrollHeight<this.list.clientHeight+160&&this.fetchMore(),this.paintFoot()}fetchMore(){let{app:t}=this;t.busy||t.message||t.page+1>=t.pages||t.turn(1)}row(t){let{app:e}=this,n=pt("canvas","pic"),i=n.width=n.height=168,r=Zc(t.cover,()=>this.paint())||Jc(t.hash),a=n.getContext("2d");if(r){let l=Math.max(i/r.width,i/r.height);a.drawImage(r,(i-r.width*l)/2,(i-r.height*l)/2,r.width*l,r.height*l)}else a.fillStyle="#8d867b",a.fillRect(0,0,i,i),a.fillStyle="#1b1917",a.textAlign="center",a.font=`800 ${i*.6}px "Big Shoulders Stencil", "Sofia Sans Extra Condensed"`,a.fillText(t.title.trim().slice(0,2),i/2,i*.7,i*.86);let o=pt("button",`song${e.song?.hash===t.hash?" on":""}`,n,pt("span","names",pt("b","",t.title),pt("span","",`${t.artist?`${t.artist}, `:""}mapped by ${t.mapper}`)),pt("span","len",qs(t.length)));return o.type="button",o.onclick=()=>e.pick(t),o}paintFoot(){let{app:t,foot:e}=this,n=t.song;if(!n||t.message){e.replaceChildren();return}if(t.load){let a=pt("i");a.style.width=`${Math.round((t.load.part||0)*100)}%`,e.replaceChildren(pt("p","load",t.load.text,pt("span","bar",a)));return}let i=[...new Set(n.diffs.map(a=>a.mode))],r=t.diff&&Gc(n,Df(t.diff));e.replaceChildren(...[i.length>1?pt("nav","tabs small",...i.map(a=>Ae(yf(a),()=>t.setMode(a),a===t.mode?"on":""))):null,pt("nav","diffs",...n.diffs.filter(a=>a.mode===t.mode).map(a=>{let o=Ae($s(a),()=>t.setDiff(a),t.diff===a?"on":"");return a.nps&&o.append(pt("small","",`${a.nps.toFixed(1)}/s`)),o})),r?pt("p","best",`Best ${W0(r.score)}, ${(r.percent*100).toFixed(1)}%${r.full?", full combo":""}`):null,t.tab==="saved"&&!t.query?Ae("Delete",()=>t.forget(n),"red"):null].filter(Boolean))}ask(){return new Promise(t=>{this.asking=t,this.draw()})}askDraw(){let{app:t,phone:e,slab:n}=this;if(n.firstChild)return;let i=()=>{let h=this.asking;this.asking=null,this.learn=null,h()},r=pt("p","say2","Lean the phone like a steering wheel to get past walls. Hold it however you like."),a=pt("nav","acts"),o=Ae("Play without leaning",()=>{it.move="still",t.changed("move"),i()}),l=Ae("Allow and play",()=>{a.querySelectorAll("button").forEach(h=>{h.disabled=!0}),e.allow().then(h=>{if(h){it.leant?i():c();return}r.textContent="Your phone didn\u2019t share its motion sensors, so walls won\u2019t count. To change that, reload the page and allow motion when it asks.",a.replaceChildren(Ae("Play",i,"big"))})},"big"),c=()=>{let h=new rh,u=[["Lean left",x=>x.side<0],["Now right",x=>x.side>0],["Tip it away from you to duck",x=>x.duck&&!x.side]],f=0,d=0;e.motion.centre();let g=Ae("Skip",()=>{it.leant=1,t.changed("leant"),i()},"big");r.textContent=u[0][0],r.className="say2 task",h.box.classList.add("try"),n.insertBefore(h.box,a),a.replaceChildren(g),this.learn=x=>{let p=e.motion;h.put(p.side*.72,p.duck,null),!(f>=u.length)&&(d=u[f][1](p)?d+x:0,!(d<.12)&&(d=0,f++,r.textContent=f<u.length?u[f][0]:"That\u2019s all of it.",f===u.length&&(g.textContent="Play")))}};n.append(pt("h1","","Lean to dodge"),r,a),e.motion.live?c():a.append(l,o)}rail(t,e){this.learn?.(e);let{guide:n,phone:i}=this;if(n.box.hidden=!t,!t)return;(n.w!==i.w||n.h!==i.h||n.at!==i.at)&&n.fit(i);let r=t.dodge;n.put(r.x,i.lean?.duck,r),r.passed>(this.seen||0)&&(it.dodged+=1,Vc()),this.seen=r.passed}pause(){let{app:t,slab:e}=this;e.firstChild||e.append(pt("h1","",t.song.title),pt("p","dim",`${$s(t.diff)}, ${qs(Math.max(0,t.t))} of ${qs(t.song.length)}`),pt("nav","acts",Ae("Start over",()=>t.again()),Ae("Songs",()=>t.leave())))}results(){let{app:t,slab:e}=this;if(e.firstChild)return;let n=t.result,i=(a,o)=>pt("p","line",pt("span","",a),pt("b","",o)),r=n.timeN>20?Math.round(n.early*1e3):0;e.append(pt("div","score",pt("h1",n.failed?"red":"red rank",n.failed?"Failed":n.rank),pt("div","",pt("b","sum",W0(n.score)),pt("p","",`${(n.percent*100).toFixed(1)}%${n.newBest?", new best":""}`))),pt("h2","",t.song.title),pt("p","dim",$s(t.diff)),pt("div","lines",i("Cut",`${n.cut} of ${n.total}`),i("Longest combo",n.maxCombo),i("Missed",n.miss),i("Wrong way",n.bad),...n.swingN?[i("Run-up",`${(n.pre*70).toFixed(0)} of 70`),i("Follow-through",`${(n.post*30).toFixed(0)} of 30`),i("Center",`${n.acc.toFixed(0)} of 15`)]:[]),...Math.abs(r)>=12?[pt("p","dim",`On average you cut ${Math.abs(r)} ms ${r<0?"before":"after"} the beat`)]:[],pt("nav","acts",Ae("Songs",()=>t.leave())))}home(){let{app:t,slab:e}=this;e.firstChild||e.append(pt("div","top",pt("h1","","Full screen"),Ae("Songs",()=>t.show("songs"))),pt("p","say2","Safari only gives web pages the whole screen when they\u2019re opened from the Home Screen."),pt("ol","steps",pt("li","","Tap ",pt("b","","Share")," in Safari. On newer iPhones it\u2019s behind the \xB7\xB7\xB7 button."),pt("li","","Pick ",pt("b","","Add to Home Screen"),"."),pt("li","","Open Kerf from there.")),pt("p","say2","Songs you downloaded here have to be downloaded again there."))}settings(){let{app:t,slab:e,phone:n}=this,i=e.querySelector(".rows")?.scrollTop||0,r=(c,h,u,f,d=2)=>g=>{it[c]=+Math.min(f,Math.max(u,it[c]+h*g)).toFixed(d),t.changed(c)},a=(c,h=!1,u=!0)=>()=>{it[c]=it[c]===h?u:h,t.changed(c)},o=c=>`${Math.round(c*100)}%`,l=(c,h,u,f)=>pt("div","row",pt("span","",c),f?pt("span","set",Ae("\u2212",()=>u(-1),"key"),pt("b","",h),Ae("+",()=>u(1),"key")):Ae(h,u,"val"));e.replaceChildren(pt("div","top",pt("h1","","Settings"),Ae("Songs",()=>t.show("songs"))),pt("div","rows",l("Music",o(it.music),r("music",.05,0,1),!0),l("Hit volume",o(it.hits),r("hits",.05,0,1),!0),l("Hit sound",it.hit==="own"?it.hitName||"Your own":Xs[it.hit],()=>{let c=it.hitName?Object.keys(Xs):["slice","snap","spark"];it.hit=c[(c.indexOf(it.hit)+1)%c.length],t.changed("hit")}),pt("div","row",this.hitRow()),l("Sound delay",`${it.audioOffset>0?"+":""}${it.audioOffset} ms`,r("audioOffset",5,-200,400,0),!0),pt("div","row",Ae("Set the delay by tapping along",()=>t.show("sync"),"red")),l("Lean to dodge walls",it.move==="lean"?"On":"Off",()=>{it.move=it.move==="lean"?"still":"lean",t.changed("move"),n.setMove()}),...it.move==="lean"?[l("How far to lean",{small:"A little",normal:"Normal",big:"A lot"}[it.lean],()=>{it.lean={small:"normal",normal:"big",big:"small"}[it.lean],t.changed("lean")})]:[],l("Fingers",it.fingers==="any"?"Any color":"Left red, right blue",a("fingers","any","sides")),...n.canTick?[l("Vibration",it.buzz>0?"On":"Off",()=>{it.buzz=it.buzz>0?0:1,t.changed("buzz")})]:[],l("Place",{hall:"Quarry",shore:"Pier"}[it.look],a("look","hall","shore")),l("Lights",it.arena==="moving"?"Follow the song":"Still",a("arena","moving","still")),l("No fail",it.noFail?"On":"Off",a("noFail")),l("Left-handed charts",it.mirror?"On":"Off",a("mirror")),pt("div","row",this.fileRow()))),e.querySelector(".rows").scrollTop=i}hitRow(){let t=pt("input");Object.assign(t,{type:"file",accept:"audio/*,.wav,.mp3,.ogg,.m4a,.flac"});let e=pt("label","word red","Use your own hit sound",t);return t.onchange=async()=>{let n=t.files[0];if(!n)return;let i=await this.app.openHit(n);i&&(e.firstChild.textContent=i)},e}fileRow(){let t=pt("input");return Object.assign(t,{type:"file",accept:".zip,application/zip"}),t.onchange=async()=>{let e=t.files[0];e&&this.app.openFile(new Uint8Array(await e.arrayBuffer()),e.name.replace(/\.zip$/i,""))},pt("label","word","Open a chart file",t)}sync(){let{app:t,slab:e}=this,{sync:n}=t;if(!e.firstChild){this.ticks=pt("div","ticks"),this.ms=pt("b","sum"),this.told=pt("p","say2");let i=pt("button","pad","Tap on every tick");i.type="button",i.addEventListener("touchstart",r=>{r.preventDefault(),t.audio.wake(),t.tap(r.timeStamp)},{passive:!1}),e.append(pt("div","top",pt("h1","","Sound delay"),Ae("Done",()=>t.show("settings"))),this.ms,this.ticks,this.told,i)}this.ms.textContent=`${it.audioOffset} ms`,this.ticks.replaceChildren(...Array.from({length:16},(i,r)=>pt("i",r<n.taps.length?"on":""))),this.told.textContent=n.result||""}};var Ms=null,X0=-1e9;function Yb(){let s=document.createElement("input");return s.type="checkbox","switch"in s?(s.setAttribute("switch",""),s.tabIndex=-1,Ms=document.createElement("label"),Ms.setAttribute("aria-hidden","true"),Ms.style.display="none",Ms.append(s),document.head.append(Ms),!0):!1}var q0=()=>!!navigator.vibrate||!!Ms||Yb();function $0(s){let t=performance.now();t-X0<45||(X0=t,navigator.vibrate?navigator.vibrate(s):Ms&&Ms.click())}var Ff=()=>navigator.maxTouchPoints>0&&matchMedia("(pointer: coarse)").matches&&!/OculusBrowser|Quest|PicoBrowser|Wolvic|VR/i.test(navigator.userAgent),Zb=.62,Jb=.34,Y0=7.5,Kb=10,Zs=new L,jb=new L,Nf=new fe,Qb=new L(0,1,0),oh=document.createElement("div");oh.style.cssText="position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";function Z0(){oh.isConnected||document.body.append(oh);let s=getComputedStyle(oh);return{top:parseFloat(s.paddingTop)||0,right:parseFloat(s.paddingRight)||0,bottom:parseFloat(s.paddingBottom)||0,left:parseFloat(s.paddingLeft)||0}}var lh=class{constructor(t,e){this.app=t,this.canvas=e,this.motion=new th,this.lean=null,this.aside=new io,this.dip=new io,this.trails=new sh(t.scene),this.fingers=new Map,this.eye3=new L,this.gone=[],this.turn=0,this.in=0,this.idle={x:0,y:0,set:!1},this.canTick=q0(),this.screens=new ah(t,this),t.panel.group.visible=!1;let n=()=>this.screens.paint();this.panel={hover:null,get visible(){return!document.body.classList.contains("out")},set visible(i){n()},refresh:n,draw(){},setLook(){},over(){},meet(){return null},find(){return null},set screen(i){}},document.body.classList.add("phone"),this.bind(),this.slow=0,this.sharp=Math.min(2,window.devicePixelRatio)}bind(){let t=this.canvas,e=(r,a)=>{r.preventDefault();let o=performance.now(),l=Math.abs(o-r.timeStamp)<400?r.timeStamp:o;for(let c of r.changedTouches)a(c,l)},n={passive:!1};t.addEventListener("touchstart",r=>e(r,(a,o)=>{let l=new nh(a.identifier);l.px=[],l.py=[],l.pt=[],this.fingers.set(a.identifier,l),this.paintFinger(l,a.clientX),this.touch(l,a.clientX-this.left,a.clientY-this.top,o)}),n),t.addEventListener("touchmove",r=>e(r,(a,o)=>{let l=this.fingers.get(a.identifier);l&&this.touch(l,a.clientX-this.left,a.clientY-this.top,o)}),n);let i=r=>e(r,(a,o)=>{let l=this.fingers.get(a.identifier);l&&(this.fingers.delete(a.identifier),l.down=!1,this.gone.push(l),r.type==="touchend"&&(this.app.audio.wake().catch(()=>{}),Math.max(...l.px.map((h,u)=>Math.hypot(h-l.px[0],l.py[u]-l.py[0])))<Kb&&o-l.pt[0]<400&&this.tap(l.px[0],l.py[0],o)))});t.addEventListener("touchend",i,n),t.addEventListener("touchcancel",i,n);for(let r of["gesturestart","gesturechange"])document.addEventListener(r,a=>a.preventDefault());document.addEventListener("visibilitychange",()=>{!document.hidden&&this.app.state==="playing"&&this.stayAwake()})}paintFinger(t,e){if(it.fingers!=="sides"){t.only=-1;return}let n=null;for(let i of this.fingers.values())i!==t&&i.only>=0&&(n=i);t.only=n?1-n.only:e<this.w/2?0:1,t.color=t.only}touch(t,e,n,i){let{app:r}=this,a=t.px.length-1;if(a>=0&&Math.hypot(e-t.px[a],n-t.py[a])>.25*Math.max(4,i-t.pt[a])&&(t.fast=performance.now()),t.px.push(e),t.py.push(n),t.pt.push(i),t.px.length>60&&(t.px.splice(0,20),t.py.splice(0,20),t.pt.splice(0,20)),r.state==="playing"&&!r.watching){let o=r.game,l=r.audio.songTime(i);o.fingers.includes(t)||(t.x=[],t.y=[],t.t=[],t.seen=0,o.fingers.push(t)),t.add(e,n,t.t.length?Math.max(t.t[t.t.length-1]+1e-4,l):l)}else this.slice(t)}slice(t){let{offer:e}=this.app,n=t.px.length;if(n<2||!e.act||!e.list.length)return;this.point(...e.block.pos,_n);let i=this.scale(_n.z)*.3,r=n-1,a=t.px[r-1],o=t.py[r-1],l=t.px[r]-a,c=t.py[r]-o,h=Math.hypot(l,c);if(h<2)return;let u=Math.min(1,Math.max(0,((_n.x-a)*l+(_n.y-o)*c)/(h*h))),f=h/Math.max(1,t.pt[r]-t.pt[r-1]);if(Math.hypot(a+l*u-_n.x,o+c*u-_n.y)>i||f<.25)return;let d=Math.atan2(c,l),g=this.plane(_n.x,_n.y,d),x=((_n.x-a)*-Math.sin(d)+(_n.y-o)*Math.cos(d))/this.scale(_n.z);t.color=e.block.c,this.app.takeOffer({...g,side:x,speed:8,hand:e.block.c})}tap(t,e,n){let{app:i}=this;if(i.state!=="playing"){if(i.view==="sync"){i.tap(n);return}!i.offer.act||!i.offer.list.length||(this.point(...i.offer.block.pos,_n),Math.hypot(_n.x-t,_n.y-e)<this.scale(_n.z)*.3&&i.takeOffer())}}point(t,e,n,i){let{camera:r}=this.app;Zs.set(t,e,n).applyMatrix4(r.matrixWorldInverse);let a=this.focal/Math.max(.01,-Zs.z);return i.x=this.cx+Zs.x*a,i.y=this.cy-Zs.y*a,i.z=-Zs.z,i}scale(t){return this.focal/Math.max(.05,t)}plane(t,e,n){let{camera:i}=this.app,r=Zs.set(Math.cos(n),-Math.sin(n),0).applyQuaternion(i.quaternion),a=jb.set((t-this.cx)/this.focal,(this.cy-e)/this.focal,-1).applyQuaternion(i.quaternion),o=r.y*a.z-r.z*a.y,l=r.z*a.x-r.x*a.z,c=r.x*a.y-r.y*a.x,h=new L(-Math.sin(n),-Math.cos(n),0).applyQuaternion(i.quaternion),u=(o*h.x+l*h.y+c*h.z<0?-1:1)/Math.hypot(o,l,c);return{nx:o*u,ny:l*u,nz:c*u,dx:r.x,dy:r.y,dz:r.z}}resize(){let{app:t,motion:e}=this,n=this.canvas.getBoundingClientRect(),i=this.w=Math.round(n.width)||window.innerWidth,r=this.h=Math.round(n.height)||window.innerHeight;this.left=n.left,this.top=n.top;let a=this.edge=Z0(),o=window.visualViewport,l=document.activeElement?.tagName==="INPUT";this.covered=o&&!l&&Math.abs(o.scale-1)<.02?Math.max(0,Math.round(n.bottom-o.offsetTop-o.height)):0,a.bottom=Math.max(a.bottom,this.covered),document.body.style.setProperty("--covered",`${this.covered}px`),t.renderer.setPixelRatio(this.sharp),t.renderer.setSize(i,r,!1);let c=r>i;this.tall!==void 0&&c!==this.tall&&setTimeout(()=>e.live&&e.centre(),350),this.tall=c,Object.assign(this,U0(i,r,a)),t.notes.size=t.debris.size.value=Ys.size;for(let u of[t.walls.mesh,t.arcs])this.fit(u);document.body.classList.toggle("tall",c);let{in:h}=this;this.in=1,this.frustum(0,0,0),this.numbers(),this.in=h,this.idle.set=!1}watch(){let t=this.canvas.getBoundingClientRect(),e=Math.abs(t.width-this.w)<1&&Math.abs(t.height-this.h)<1&&Math.abs(t.left-this.left)<1&&Math.abs(t.top-this.top)<1;if(this.beat=(this.beat||0)+1,e&&this.beat%20===0){let n=Z0();e=n.left===this.edge.left&&n.right===this.edge.right&&n.top===this.edge.top&&(this.covered||n.bottom===this.edge.bottom);let i=window.visualViewport;i&&document.activeElement?.tagName!=="INPUT"&&Math.abs(i.scale-1)<.02&&Math.abs(Math.max(0,t.bottom-i.offsetTop-i.height)-this.covered)>1&&(e=!1)}e||this.resize()}fit(t){t.scale.set(this.kx,this.ky,1),t.position.y=Yi*(1-this.ky)}frustum(t,e,n){let i=this.app.camera,r=this.back+n;if(this.eye3.set(t,this.high+e,F0+r),this.focal=this.px*r,this.cx=this.w/2+t*this.px,this.cy=this.at-(this.eye3.y-Yi)*this.px,this.in<1){let a=this.in*this.in*(3-2*this.in);this.cx+=(this.idle.x-this.cx)*(1-a),this.cy+=(this.idle.y-this.cy)*(1-a),this.eye3.y+=(1.5-this.eye3.y)*(1-a)}i.aspect=this.w/this.h,i.fov=2*Math.atan(this.h/2/this.focal)/Ge,i.setViewOffset(this.w,this.h,this.w/2-this.cx,this.h/2-this.cy,this.w,this.h)}numbers(){let{w:t,h:e,focal:n,eye3:i}=this,r=Y0,a=r/n,o=this.edge,l=(c,h,u)=>[i.x+(c-this.cx)*a,i.y-(h-this.cy)*a,i.z-r,0,u*a];if(this.tall){let c=Math.max(o.top,8)+92;this.app.hud.stand({combo:l(t*.27,c,46),word:l(t*.27,c+21,20),mult:l(t*.73,c,46),pct:l(t*.73,c+21,20),bar:l(t/2,c+40,t*.68)})}else{let c=(t-ro*this.kx*this.px)/2,h=(Math.max(o.left,8)+c)/2,u=t-(Math.max(o.right,8)+c)/2,f=e*.36;this.app.hud.stand({combo:l(h,f,46),word:l(h,f+21,20),mult:l(u,f,46),pct:l(u,f+21,20),bar:l(h,f+38,Math.min(96,c*.7))})}}camera(t,e){let{app:n,motion:i}=this;this.watch();let r=n.camera,a=performance.now(),o=!1;for(let p of this.fingers.values())p.fast&&a-p.fast<130&&(o=!0);let l=n.state==="playing"||n.state==="paused"&&n.waiting>0;if(this.in=Math.min(1,Math.max(0,this.in+(l?e:-e)/.6)),!l){let p=this.screens.free(),m=this.idle.set?1-Math.exp(-e*10):1;this.idle.x+=(p.x+p.w/2-this.idle.x)*m,this.idle.y+=(p.y+p.h*.4-this.idle.y)*m,this.idle.set=!0}let c=n.chart?.turns&&n.state==="playing"?n.game.active.find(p=>p.state===1&&p.kind!=="bomb"):null,h=l?c?-(c.turn||0)*Ge:this.turn:0;this.turn+=(h-this.turn)*(1-Math.exp(-e*7)),this.lean=it.move==="lean"&&i.live?i:null;let u=0,f=0;if(this.lean){let{side:p,duck:m}=i;i.frame(e,Rf[it.lean]||Rf.normal,o),(i.side!==p||i.duck&&!m)&&this.buzz(8);let _=Math.min(1,Math.abs(i.over)),y=i.side||_<.5?0:(_-.5)*.24*Math.sign(i.over);u=((l&&n.game?.dodge?n.game.dodge.x:i.side*.72)+y)*Zb,f=i.duck?-Jb:0}let d=this.aside.to(u,e)*this.in,g=this.dip.to(f,e)*this.in;this.frustum(d,Math.max(.4-this.high,g),0);let x=1-Y0/this.back;n.hud.shift[0]=d*x,n.hud.shift[1]=Math.max(.4-this.high,g)*x,this.screens.rail(l&&this.lean?n.game:null,e),Nf.setFromAxisAngle(Qb,this.turn),r.position.copy(Zs.copy(this.eye3).applyQuaternion(Nf)),r.quaternion.copy(Nf),r.updateMatrixWorld(!0),this.trails.frame([...this.fingers.values(),...this.gone],a,this.w,this.h),this.gone=this.gone.filter(p=>a-p.pt[p.pt.length-1]<160),n.state==="playing"&&this.pace(e)}pace(t){this.slow+=((t>.0215?1:0)-this.slow)*.02,!(this.slow<.35||this.sharp<=1||this.app.t<1)&&(this.slow=0,this.sharp=Math.max(1,this.sharp-.25),this.app.renderer.setPixelRatio(this.sharp),this.app.renderer.setSize(this.w,this.h,!1))}offerSpot(t,e){let n=this.screens.free(),i=2.3,r=this.app.camera,a=i/this.focal,o=Math.min(n.w*.5,n.h*.52,170),l=.47*Ys.size*this.focal/o,c=l/i;t.pos[0]=r.position.x+(n.x+n.w/2-this.cx)*a*c,t.pos[1]=r.position.y-(n.y+n.h*.43-this.cy)*a*c+Math.sin(e*1.3)*.012,t.pos[2]=r.position.z-l}async ready(){V0();try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}it.move==="lean"&&(!this.motion.live||!it.leant)&&await this.screens.ask(),this.carryOn()}allow(){let t=Promise.resolve(this.motion.live||N0());return this.app.audio.wake().catch(()=>{}),t.then(async e=>{if(e&&!this.motion.live){this.motion.start();for(let n=0;n<25&&!this.motion.live;n++)await new Promise(i=>setTimeout(i,20))}return!this.motion.live&&it.move!=="still"&&(it.move="still",this.app.changed("move")),this.motion.live})}setMove(){it.move==="lean"&&this.allow()}carryOn(){this.motion.live&&this.motion.centre(),this.stayAwake(),this.screens.paint()}rest(){G0(),this.lock?.release().catch(()=>{}),this.lock=null}drop(){for(let t of this.fingers.values())t.down=!1;this.fingers.clear(),this.gone=[],this.rest()}async stayAwake(){try{this.lock=await navigator.wakeLock?.request("screen")}catch{}}buzz(t){it.buzz>0&&this.canTick&&$0(t)}game(t,e){t.turns=t.objects.some(n=>n.turn),this.turn=0;for(let n of this.fingers.values())n.x=[],n.y=[],n.t=[],n.seen=0;return new ih(t,e,this)}},_n={x:0,y:0,z:0};var ch=new ns,tS=.19,J0=s=>s.dx/(Math.hypot(s.dx,s.dy,s.dz)||1),Uf=.006,eS=1.8,fh=class{Bot=za;settings=it;constructor(t){this.renderer=new cc({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio)),this.renderer.setClearColor("#000"),this.renderer.getContext().depthRange(0,.5),this.renderer.xr.enabled=!0,this.renderer.xr.setReferenceSpaceType("local-floor"),this.scene=new ui,this.camera=new dn(66,1,.05,260),this.audio=new mc,this.audio.volume={music:it.music,hits:it.hits},this.audio.userOffset=it.audioOffset/1e3,this.mirror=new Ne,this.mirror.scale.y=-1,this.scene.add(this.mirror),this.stage=new Nc(this.scene,this.mirror,this.renderer),this.stage.moving=it.arena==="moving",this.notes=new _c(this.scene,this.mirror),this.debris=new wc(this.scene,this.mirror),this.walls=new Fc(this.scene),this.arcs=new Uc(this.scene),this.sabers=new Rc(this.scene),this.hud=new Oc(this.scene),this.panel=new kc(this.scene,this.renderer),Ff()||this.panel.setStone("quarry/stone.webp").catch(()=>{}),this.offer=new Kc(this.scene),this.phone=Ff()?new lh(this,t):null,this.phone&&(this.panel=this.phone.panel),this.setLook(),this.head=new Float64Array([0,1.7,0]),this.poses=[new Float64Array(6),new Float64Array(6)],this.live=[!1,!1],this.ups=[new L(0,1,0),new L(0,1,0)],this.pointer={hand:1,origin:new L,dir:new L,at:null},this.sources=[null,null],this.stick=0,this.heights=[],this.measured=0,this.rates=[72,90,120],this.state="menu",this.view="songs",this.tab="top",this.query="",this.typed="",this.page=0,this.pages=1,this.list=[],this.ringing=[],this.song=null,this.mode="Standard",this.diff=null,this.sync={taps:[],result:null,next:0,ticks:[]},this.stats={frames:0,slow:0,js:new Float32Array(4096),gap:new Float32Array(4096)},this.last=0,this.t=0,this.now=0,this.show("songs"),this.phone||this.bindPage(t),document.addEventListener("visibilitychange",()=>document.hidden?this.gone():this.back()),window.addEventListener("pagehide",()=>this.gone()),window.addEventListener("pageshow",e=>{e.persisted&&this.back()}),this.trips=0,this.keepPicture(t),this.resize(),window.addEventListener("resize",()=>this.resize()),this.broken=0,this.renderer.setAnimationLoop((e,n)=>{try{this.frame(e,n),this.broken=0}catch(i){this.broken++||console.error(i),this.broken===20&&this.game&&(this.leave(),this.message="That chart broke the game. Try another one.",this.panel.refresh())}}),this.fetchList(),this.loadHit()}resize(){let t=window.innerWidth,e=window.innerHeight;if(!this.renderer.xr.isPresenting){if(this.phone){this.phone.resize();return}this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.fov=_e(2*Math.atan(Math.max(1.15,2.1/this.camera.aspect)/2.1)/Ge,46,100),this.camera.updateProjectionMatrix()}}bindPage(t){let e=new zt,n=new Ls,i=r=>{if(this.renderer.xr.isPresenting)return;e.set(r.clientX/window.innerWidth*2-1,1-r.clientY/window.innerHeight*2),n.setFromCamera(e,this.camera),this.aimed=this.offer.meet(n.ray);let a=this.aimed?this.offer:this.panel.find(this.panel.meet(n.ray.origin,n.ray.direction));this.panel.over(this.aimed?null:a),t.style.cursor=a?"pointer":"default"};t.addEventListener("pointermove",i),t.addEventListener("click",r=>{i(r),this.press()}),t.addEventListener("wheel",r=>{this.view==="songs"&&this.state==="menu"&&this.wheel(r.deltaY)},{passive:!0}),window.addEventListener("keydown",r=>{if(!(r.ctrlKey||r.metaKey||r.altKey||r.target!==document.body)){if(this.state==="playing"&&(r.key==="Escape"||r.key===" ")){r.preventDefault(),this.pause();return}if(this.state==="paused"&&(r.key==="Escape"||r.key===" ")){r.preventDefault(),this.resume();return}if(this.state==="menu"){if(this.view==="songs"&&/^[\p{L}\p{N}]$/u.test(r.key)&&(this.openKeys(),this.typed=""),this.view==="songs"&&r.key==="Enter"){r.preventDefault(),this.takeOffer();return}this.view==="keys"&&(r.key==="Backspace"?this.key("back"):r.key==="Enter"?this.search(this.typed):r.key==="Escape"?this.show("songs"):r.key.length===1&&this.key(r.key),r.key===" "&&r.preventDefault())}}})}wheel(t){let e=performance.now();e-(this.wheelAt||0)<350||(this.wheelAt=e,this.turn(t>0?1:-1))}async enter(){await this.audio.wake(),this.renderer.xr.setFramebufferScaleFactor(it.sharp);let t=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]});this.session=t,this.centred=!1,this.sharpAtStart=it.sharp,t.addEventListener("end",()=>{this.session=null,this.pause(),this.sabers.noRays(),this.sabers.hide(0),this.sabers.hide(1),this.live.fill(!1),setTimeout(()=>this.resize(),50),this.onSession?.(!1)}),t.addEventListener("visibilitychange",()=>{t.visibilityState!=="visible"&&this.pause()}),t.addEventListener("selectstart",e=>{e.inputSource.handedness!=="none"&&(this.pointer.hand=e.inputSource.handedness==="left"?0:1,this.tapAt=performance.now(),this.press())}),await this.renderer.xr.setSession(t),t.supportedFrameRates?.length&&(this.rates=[...t.supportedFrameRates].map(Math.round)),this.setRate(),this.baseSpace=this.renderer.xr.getReferenceSpace(),this.baseSpace.addEventListener?.("reset",()=>{this.centred=!1}),this.panel.refresh(),this.onSession?.(!0)}setRate(){let t=this.session;if(!t?.updateTargetFrameRate||!t.supportedFrameRates)return;let e=[...t.supportedFrameRates].map(Math.round),n=e.includes(it.rate)?it.rate:e.filter(i=>i<=it.rate).pop()||e[e.length-1];t.updateTargetFrameRate(n).catch(()=>{})}centre(t){let e=t.getViewerPose(this.baseSpace);if(!e)return;let{position:n,orientation:i}=e.transform,r=Math.atan2(2*(i.w*i.y+i.x*i.z),1-2*(i.y*i.y+i.x*i.x)),a=new XRRigidTransform({x:n.x,y:0,z:n.z},{x:0,y:Math.sin(r/2),z:0,w:Math.cos(r/2)});this.renderer.xr.setReferenceSpace(this.baseSpace.getOffsetReferenceSpace(a)),this.centred=!0}frame(t,e){let n=performance.now(),i=t;if(e){let o=e.predictedDisplayTime;i=o&&Math.abs(o-n)<120?o:t}else i=t+16;let r=_e((i-this.last)/1e3,0,.1);this.last=i,this.now=i/1e3,this.audio.tick(n),this.phone?.camera(i,r),e&&this.session&&this.readHands(e),this.state==="playing"?this.play1(i,r):this.menuFrame(r),de.time.value=this.now%3600,this.debris.frame(this.now%3600),this.stage.frame(this.t,r),!e&&!this.phone&&this.flatCamera(),this.panel.draw();let a=performance.now()-n;if(this.renderer.render(this.scene,this.camera),this.state==="playing"){let o=this.stats,l=o.frames++%4096;o.js[l]=a,o.draw=performance.now()-n,o.gap[l]=r*1e3}}flatCamera(){let t=this.camera,e=this.state==="playing"||this.state==="paused"&&this.waiting>0,n=e?1.95:1.36,i=e?2.05:0,r=this.flatZ===void 0?1:.12;this.flatZ=this.flatZ===void 0?i:this.flatZ+(i-this.flatZ)*r,this.flatY=this.flatY===void 0?n:this.flatY+(n-this.flatY)*r,t.position.set(e?0:.2,this.flatY,this.flatZ),t.rotation.set(e?-.13:0,0,0)}readHands(t){let e=this.renderer.xr;this.centred||this.centre(t);let n=e.getReferenceSpace(),i=t.getViewerPose(n);if(i){let a=i.transform.position;this.head[0]=a.x,this.head[1]=a.y,this.head[2]=a.z,this.state==="menu"&&a.y>.6&&(this.heights.push(a.y),this.heights.length>240&&this.heights.shift())}this.live[0]=this.live[1]=!1;let r=0;for(let a of this.session.inputSources){let o=a.handedness==="left"?0:a.handedness==="right"?1:-1;if(o<0||a.hand||!a.gripSpace)continue;this.sources[o]=a;let l=t.getPose(a.gripSpace,n);if(l&&(this.bladeFrom(o,l.transform),this.live[o]=!l.emulatedPosition||!0),o===this.pointer.hand&&l){let f=this.poses[o];this.pointer.origin.set(f[0],f[1],f[2]),this.pointer.dir.set(f[3]-f[0],f[4]-f[1],f[5]-f[2]).normalize()}let c=a.gamepad;if(!c)continue;let h=(c.buttons[4]?.pressed||c.buttons[5]?.pressed)??!1;h&&!a.menuWas&&(this.state==="playing"?this.pause():this.state==="paused"&&this.resume()),a.menuWas=h,Math.abs(c.axes[3]||0)>Math.abs(r)&&(r=c.axes[3]);let u=c.buttons[3]?.pressed;u&&!a.clickWas&&this.state!=="playing"&&(this.centred=!1),a.clickWas=u}this.state==="menu"&&this.view==="songs"&&(Math.abs(r)>.6&&this.stick===0&&(this.turn(r>0?1:-1),this.stick=1),Math.abs(r)<.3&&(this.stick=0))}bladeFrom(t,e){let{position:n,orientation:i}=e;hh.set(i.x,i.y,i.z,i.w);let r=t?1:-1;K0.set(-it.angle*Ge,r*it.toeIn*Ge,0,"YXZ"),hh.multiply(nS.setFromEuler(K0)),Js.set(0,0,-1).applyQuaternion(hh);let a=it.reach/100,o=this.poses[t];o[0]=n.x+Js.x*a,o[1]=n.y+Js.y*a,o[2]=n.z+Js.z*a,o[3]=o[0]+Js.x,o[4]=o[1]+Js.y,o[5]=o[2]+Js.z,this.ups[t].set(0,1,0).applyQuaternion(hh)}menuFrame(t){if(this.showOffer(t),this.session){for(let r=0;r<2;r++)this.live[r]?this.sabers.pose(r,this.poses[r],this.ups[r],this.now,!0):this.sabers.hide(r);ch.set(this.pointer.origin,this.pointer.dir);let e=this.offer.meet(ch),n=e||this.panel.meet(this.pointer.origin,this.pointer.dir),i=e?null:this.panel.find(n);!!e!=!!this.aimed&&e&&this.buzz(this.pointer.hand,.15,12),this.aimed=e,this.panel.over(i)&&this.buzz(this.pointer.hand,.15,12);for(let r=0;r<2;r++)this.sabers.ray(r,this.pointer.origin,this.pointer.dir,r===this.pointer.hand&&this.live[r]?n?n.dist:3:0,1);this.sabers.dot.visible=!!n,n&&this.sabers.dot.position.copy(n.point).addScaledVector(this.pointer.dir,-.004)}else this.sabers.noRays(),this.state!=="paused"&&(this.sabers.hide(0),this.sabers.hide(1));if(this.view==="sync"&&this.state==="menu"&&this.syncFrame(),this.waiting){if(this.audio.asleep){this.late=(this.late||0)+t,this.late>2.5&&(this.late=0,this.hold());return}this.late=0,this.waiting-=t,this.waiting<=0&&this.go()}}showOffer(t){let e=this.state==="menu"&&this.view==="songs"&&this.song&&this.diff&&!this.message&&!this.load,n=null;e?n=this.canPlay?["Play",()=>this.play()]:["Watch",()=>this.play({watch:!0})]:this.state==="paused"&&!this.waiting?n=["Resume",()=>this.resume()]:this.state==="results"&&(n=["Play again",()=>this.again()]);let i=this.offer.frame(n,this,t);this.notes.update(this.offer.list,this.now),i&&this.takeOffer(i)}takeOffer(t=null){let{offer:e}=this;if(!e.act||e.gone)return;this.audio.wake();let n=t||{nx:.94,ny:.34,nz:0,side:0,dx:.34,dy:-.94,dz:0,speed:7,hand:e.block.c};this.debris.split("arrow",e.block,n,this.now%3600,0),this.audio.hit(),this.buzz(n.hand,1,100),e.take()}press(){if(this.audio.wake(),this.state==="playing"){this.session||this.pause();return}if(this.session&&(ch.set(this.pointer.origin,this.pointer.dir),this.aimed=this.offer.meet(ch)),this.aimed){this.takeOffer();return}if(this.session){let e=this.panel.find(this.panel.meet(this.pointer.origin,this.pointer.dir));this.panel.over(e)}let t=this.panel.hover;if(this.view==="sync"&&this.state==="menu"&&(!t||t.id==="none")){this.tap(this.tapAt||performance.now());return}t&&(this.audio.sound("tap",{gain:.35}),this.buzz(this.pointer.hand,.4,20),t.act(),this.panel.refresh())}buzz(t,e,n){if(this.phone){e>.5&&this.phone.buzz(n>200?60:n>120?30:n<50?6:12);return}let i=this.sources[t]?.gamepad,r=e*it.buzz;if(!(!i||r<=0||!this.session))try{(i.hapticActuators?.[0]||i.vibrationActuator)?.pulse?.(Math.min(1,r),n)}catch{}}show(t){this.view=t,t==="sync"?this.startSync():this.sync.on&&(this.sync.on=!1),this.panel.screen=e=>({songs:w0,settings:E0,keys:T0,sync:C0,pause:A0,results:R0})[this.view](e,this),t==="settings"&&this.heights.length&&(this.measured=this.readHeight()),this.panel.refresh()}readHeight(){if(!this.heights.length)return 0;let t=[...this.heights].sort((e,n)=>e-n);return Math.round((t[Math.floor(t.length*.8)]+.1)*100)/100}setTab(t){this.tab=t,this.query="",this.page=0,this.view="songs",this.show("songs"),this.fetchList()}openKeys(){this.typed=this.query,this.show("keys")}key(t){this.typed=t==="back"?this.typed.slice(0,-1):(this.typed+t).slice(0,60),this.panel.refresh()}search(t){this.query=t.trim(),this.page=0,this.show("songs"),this.fetchList()}turn(t){let e=_e(this.page+t,0,Math.max(0,this.pages-1));e===this.page||this.busy||(this.page=e,this.fetchList())}async fetchList(){let t=this.ticket=(this.ticket||0)+1;this.busy=!0,this.message=null,this.retry=null,this.list=[],this.panel.refresh();try{let e;if(this.tab==="saved"&&!this.query){let n=await $i.list();e={songs:n.slice(this.page*6,this.page*6+6),pages:Math.ceil(n.length/6)},n.length||(this.message="No downloaded charts yet")}else e=await g0(this.tab,this.query,this.page);if(t!==this.ticket)return;this.list=e.songs,this.pages=e.pages,!e.songs.length&&!this.message&&(this.message=`Nothing found for "${this.query}"`),e.songs.length&&!(this.phone&&this.page>0)&&!e.songs.some(n=>n.hash===this.song?.hash)&&this.pick(e.songs[0])}catch(e){if(t!==this.ticket)return;this.message=e.message,this.retry=()=>this.fetchList(),this.pages=this.page+1}this.busy=!1,this.panel.refresh()}pick(t){if(this.load)return;this.song=t;let e=t.diffs.map(n=>n.mode);e.includes(this.mode)||(this.mode=e.includes("Standard")?"Standard":e[0]),this.setMode(this.mode)}setMode(t){this.mode=t;let e=this.song.diffs.filter(i=>i.mode===t),n=this.wanted||"Hard";this.diff=e.find(i=>i.name===n)||e[Math.min(e.length-1,1)],this.panel.refresh()}setDiff(t){this.diff=t,this.wanted=t.name,this.panel.refresh()}async forget(t){await $i.remove(t.hash),this.song=null,this.diff=null,this.fetchList()}get canPlay(){return!!this.session||this.vrReady||!!this.phone}changed(t){Vc(),this.audio.setVolume(it.music,it.hits),this.audio.userOffset=it.audioOffset/1e3,this.stage.moving=it.arena==="moving",t==="hits"&&this.audio.hit(),t==="hit"&&this.loadHit(!0),t==="buzz"&&(this.buzz(0,1,100),this.buzz(1,1,100)),t==="rate"&&this.setRate(),this.setLook(),this.panel.refresh()}setLook(){let t=it.look in tf?it.look:"hall";if(this.look!==t){this.look=t,this.mirror.visible=t==="hall";for(let e of[this.stage,this.notes,this.debris,this.walls,this.arcs,this.sabers,this.hud,this.panel])e.setLook(t);this.state==="menu"&&this.stage.idle(),this.panel.refresh()}}resetSettings(){Object.assign(it,Hc),this.changed("rate"),this.loadHit()}async openFile(t,e){await this.audio.wake();try{let n=await Wr.open(t),i=n.info,r=await crypto.subtle.digest("SHA-1",t).then(l=>[...new Uint8Array(l)].map(c=>c.toString(16).padStart(2,"0")).join("")),a={id:"",hash:r,title:i.title||e,sub:i.sub,artist:i.artist,mapper:i.mapper||"unknown",bpm:i.bpm,length:0,cover:null,zip:null,diffs:i.diffs.map(l=>({mode:l.mode,name:l.name,label:l.label,njs:l.njs,notes:0,nps:0}))},o=0;for(let l of a.diffs){let c=n.chart(i.diffs.find(h=>h.mode===l.mode&&h.name===l.name));l.notes=c.counts.notes,o=Math.max(o,c.last),l.nps=c.last?c.counts.notes/c.last:0}return a.length=Math.round(o+3),this.packed={hash:r,pack:n},await xf(n,r),await $i.add(a,t),this.tab="saved",this.query="",this.page=0,this.show("songs"),this.pick(a),await this.fetchList(),null}catch(n){return this.message=n.message,this.list=[],this.show("songs"),n.message}}async play({watch:t=!1,again:e=!1}={}){if(this.load)return;let{song:n,diff:i,trips:r}=this,a=(o,l=null)=>{this.load={text:o,part:l},this.panel.refresh()};try{if(a("Loading"),this.phone?await this.phone.ready():!t&&!this.session&&await this.enter(),await this.audio.wake(),this.packed?.hash!==n.hash){let c=await $i.zip(n.hash);if(c)this.packed={hash:n.hash,pack:await Wr.open(c)};else{let h=0;c=await v0(n.zip,(u,f)=>{let d=(u/1e6).toFixed(1);performance.now()-h<120||(h=performance.now(),a(f?`${d} of ${(f/1e6).toFixed(1)} MB`:`${d} MB`,f?u/f:null))}),a("Loading"),this.packed={hash:n.hash,pack:await Wr.open(c)},await $i.add(n,c)}this.buffer=null}let{pack:o}=this.packed,l=o.info.diffs.find(c=>c.mode===i.mode&&c.name===i.name);if(!l)throw new Error("This difficulty needs a mod that only runs in Beat Saber.");await xf(o,n.hash),this.buffer||(this.buffer=await this.audio.decode(o.audio())),this.watching=t,this.begin(o,l)}catch(o){if(this.load=null,this.phone&&this.trips>r&&!e){for(;document.hidden;)await new Promise(l=>setTimeout(l,200));if(this.song===n&&this.diff===i&&this.state==="menu"){this.play({watch:t,again:!0});return}}this.message=o.message,this.list=[],this.retry=()=>this.fetchList(),this.phone?.rest(),this.panel.refresh()}}begin(t,e){let n=t.chart(e,it.mirror&&!this.watching);this.chart=n;let i=bm(e),r=Mm(i,t.info.bpm,e.offset);this.height=it.height||this.readHeight()||1.8,this.watching&&(this.height=1.8);let a={njs:i,half:r,height:_e(this.height,1,2.4),noFail:it.noFail||this.watching};this.game=this.phone?this.phone.game(n,a):new Lr(n,a),this.bot=this.watching?new za(n,1.8):null,this.arcs.load(n,i),this.stage.start(n),this.oneHand=e.mode==="OneSaber"?n.objects.some(l=>l.c===0)?0:1:-1,this.failAt=0;let o=n.objects[0]?.t??0;this.from=Math.min(0,o-Math.max(2.6,r+1.6)),this.warm(),this.stats.frames=0,this.phone&&(document.hidden||this.audio.asleep)?(this.t=this.from,this.hud.show(!0),this.hold()):this.go()}warm(){let t=[];this.scene.traverse(e=>{e.visible||(t.push(e),e.visible=!0)}),this.renderer.compile(this.scene,this.camera),t.forEach(e=>{e.visible=!1})}go(){this.waiting=0,this.load=null,this.audio.userOffset=it.audioOffset/1e3,this.audio.play(this.buffer,this.from,.12),this.stage.seek(this.from),this.t=this.from,this.state="playing",this.panel.visible=!1,this.offer.hide(),this.sabers.noRays(),this.hud.show(!0),this.game.sabers.forEach(t=>t.reset()),this.renderer.xr.setFoveation(.6),this.soundT=-9,this.hitRate=0,this.ringing=[],document.body.classList.add("playing")}play1(t,e){let{game:n,audio:i}=this;if(this.phone&&i.stalled(performance.now())){this.pause(),i.rest();return}let r=i.songTime(t);if(r<this.t&&(r=Math.max(this.t,r)),this.t=r,this.bot){this.head.set(this.bot.head);for(let o=0;o<2;o++)this.poses[o].set(this.bot.pose(o,r)),this.live[o]=!0,this.ups[o].set(0,1,.01)}let a=[0,1].map(o=>this.live[o]&&this.oneHand!==1-o?this.poses[o]:null);n.step(r,a,this.head,t/1e3),this.failAt||this.hitSounds(r);for(let o of n.events)this.react(o,r);n.events.length=0,this.feel(r,t,a),this.notes.update(this.phone?n.active.filter(o=>o.pos[2]<(o.state===1?.35:.1)||o.turn):n.active,r),this.walls.update(n.walls),this.arcs.update(r,n.jump,this.head,n.lift,this.held),this.hud.frame(n,this.now);for(let o=0;o<2;o++)a[o]?this.sabers.pose(o,a[o],this.ups[o],this.now,!0):this.sabers.hide(o);this.failAt&&this.now>this.failAt?this.end(!0):!this.failAt&&n.done&&r>this.chart.last+eS&&this.end(!1)}hitSounds(t){let{game:e,audio:n}=this,i=[0,0],r=n.lead+Uf+.012;for(let o of e.active){if(o.kind==="bomb"||o.state!==1)continue;let l=o.t-t;l<tS&&l>-.05&&o.kind==="note"&&(i[o.c]=Math.max(i[o.c],e.swinging(o,t))),!(it.hitTiming==="cut"||o.sounded===e||l>r||l<-.05)&&((this.phone?!e.expects(o,t):it.hitTiming==="auto"&&e.sabers[o.c].speed<3)||this.hitSound(o,n.ctxAt(o.t)-Uf,{power:e.swinging(o,t),centre:.8}))}for(let o=0;o<2;o++)n.air(o,n.lead<.07&&!this.noAir?i[o]:0,this.phone?0:e.sabers[o].tx[e.sabers[o].cur]*.4||0);let a=0;for(let o of this.ringing){let{o:l}=o,c=t-l.t;if(l.state===1){if(c>.07){o.hush(.03);continue}let h=e.swinging(l,t);Math.abs(h-o.power)>.05&&o.shape(h,.8,.012)}else{if(l.state!==4||c>.6)continue;if(e.goesOn(l,t)){let h=e.harder(l,t);h>o.power+.04&&o.shape(h,o.centre,.01)}else{o.hush(.045);continue}}this.ringing[a++]=o}this.ringing.length=a}hitSound(t,e,n){t.sounded=this.game;let i=t.kind==="link",r=9,a=!1;for(let h of this.game.active)h===t||h.kind!=="note"||(Math.abs(h.t-t.t)<.004?a=!0:h.t>t.t&&(r=Math.min(r,h.t-t.t)));Math.abs(t.t-this.soundT)<.004?a=!0:i||(this.since=Math.max(0,t.t-this.soundT),this.soundT=t.t,this.hitRate=Zp(this.hitRate,this.since));let o=_e(t.x*.35,-.5,.5),l=i?{gain:.34,until:.04,fade:.025}:Yp(a,this.since,r,this.hitRate),c=this.audio.hit({at:e,pan:o,power:n.power,centre:n.centre,...l});c&&(c.o=t,this.ringing.push(c),n.type==="cut"&&c.sweep(o+J0(n)*.4))}loadHit(t=!1){let e=it.hit;return _0(e).then(n=>{it.hit===e&&(this.audio.hits.cut=n,t&&this.audio.hit())}).catch(n=>{console.warn(n.message)})}async openHit(t){this.audio.wake().catch(()=>{});try{return this.audio.hits.cut=[await M0(t)],it.hit="own",it.hitName=t.name.replace(/\.[a-z0-9]+$/i,"").slice(0,40),this.changed("own"),this.audio.hit(),null}catch(e){return e.message}}react(t,e){let{audio:n}=this,i=this.now%3600,r=()=>t.o.kind==="link"?"link":t.o.chain?"head":t.o.dot?"dot":"arrow";switch(t.type){case"cut":{this.debris.split(r(),t.o,t,i,this.game.jump.njs);let a=t.o.kind==="link";if(this.buzz(t.hand,a?.55:1,a?30:100),t.o.sounded!==this.game){let o=it.hitTiming==="cut"?0:n.ctxAt(t.o.t)-Uf;this.hitSound(t.o,o,t)}else{let o=this.ringing.find(l=>l.o===t.o);o&&(o.shape(t.power,t.centre,.008),o.sweep(o.pan.pan.value+J0(t)*.4))}this.stage.pulse(t.hand);break}case"score":t.o.kind!=="link"&&this.hud.points(t,this.now);break;case"bad":this.debris.split(r(),t.o,t,i,this.game.jump.njs),this.buzz(t.hand,1,170),this.ringing.find(a=>a.o===t.o)?.hush(.012),n.sound("bad",{gain:.9}),this.hud.word({color:this.phone?"wrong finger":"wrong hand",direction:"wrong way",slow:"too slow"}[t.why],t,this.now);break;case"miss":this.hud.word("miss",t,this.now);break;case"bomb":this.debris.burst(t.o.pos,i),this.buzz(t.hand,1,260),n.sound("bomb");break;case"wall":this.phone&&(n.sound("bad",{gain:.5}),this.buzz(0,1,170));break;case"fail":this.failAt=this.now+1.6,n.fadeOut(1.5);break;default:}}feel(t,e,n){let i=this.held||(this.held=[0,0]);i[0]=i[1]=0;for(let a of this.chart.arcs){if(a.t>t)break;a.end>t&&(i[a.c]=1)}if(e-(this.feltAt||0)<40)return;this.feltAt=e;let r=this.game;for(let a=0;a<2;a++)r.wallTouch[a]?this.buzz(a,.5,45):i[a]&&this.buzz(a,.22,45);n[0]&&n[1]&&sS(n[0],n[1],uh)&&(this.buzz(0,.35,45),this.buzz(1,.35,45),this.debris.sparks([uh.x,uh.y,uh.z-.2],[0,1,0],[1,0,0],4,4,2,this.now%3600))}gone(){this.trips++,this.pause(),this.waiting&&this.hold(),this.phone&&(this.audio.rest(),this.phone.drop(),this.state==="menu"&&this.view==="sync"&&this.show("settings"))}back(){this.phone&&(window.scrollTo(0,0),this.phone.resize(),this.message&&this.retry&&this.state==="menu"&&this.retry(),this.lost&&this.rescue(),this.panel.refresh())}keepPicture(t){t.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.lost=!0,this.pause(),document.hidden||this.rescue()}),t.addEventListener("webglcontextrestored",()=>{this.lost=!1;let{look:e}=this;this.look=null,this.setLook(e),this.resize()})}rescue(){clearTimeout(this.saving),this.saving=setTimeout(()=>{if(!this.lost||document.hidden)return;let t=0;try{t=+sessionStorage.getItem("kerf.reload")||0,sessionStorage.setItem("kerf.reload",Date.now())}catch{}Date.now()-t>6e4&&window.location.reload()},3e3)}hold(){this.waiting=0,this.load=null,this.state="paused",document.body.classList.remove("playing"),this.panel.visible=!0,this.show("pause")}pause(){this.state!=="playing"||this.failAt||(this.state="paused",document.body.classList.remove("playing"),this.audio.stop(),this.panel.visible=!0,this.show("pause"),this.renderer.xr.setFoveation(0))}resume(){this.state!=="paused"||this.waiting||(this.from=this.t,this.panel.visible=!1,this.offer.hide(),this.sabers.noRays(),this.waiting=1.2,this.phone?.carryOn())}again(){this.state="loading",this.clearField();let{pack:t}=this.packed;this.phone?.carryOn(),this.begin(t,t.info.diffs.find(e=>e.mode===this.diff.mode&&e.name===this.diff.name))}clearField(){document.body.classList.remove("playing"),this.notes.clear(),this.debris.clear(),this.walls.update([]),this.arcs.load({arcs:[]},1)}leave(){this.audio.stop(),this.clearField(),this.state="menu",this.hud.show(!1),this.stage.idle(),this.panel.visible=!0,this.watching=!1,this.phone?.rest(),this.renderer.xr.setFoveation(0),this.show("songs"),(this.tab==="saved"||!this.list.length)&&this.fetchList()}end(t){let e=this.game;e.finish();let n=e.tally;if(this.audio.stop(),this.clearField(),this.watching){this.leave();return}let i=this.chart.counts.notes+this.chart.counts.links,r={failed:t,score:e.score,percent:e.percent,rank:vm(e.percent),cut:n.cut,total:i,miss:n.miss,bad:n.bad,bomb:n.bomb,maxCombo:e.maxCombo,full:!t&&n.miss+n.bad+n.bomb+n.wall===0&&n.cut===i,pre:n.swingN?n.preSum/n.swingN:0,post:n.swingN?n.postSum/n.swingN:0,acc:n.accN?n.accSum/n.accN:0,swingN:n.swingN,early:n.timeN?n.early/n.timeN:0,timeN:n.timeN};r.newBest=!t&&!it.noFail&&Jm(this.song,this.phone?Df(this.diff):this.diff,r),this.result=r,this.state="results",this.hud.show(!1),this.stage.idle(),this.panel.visible=!0,this.renderer.xr.setFoveation(0),this.show("results")}startSync(){this.sync={on:!0,taps:[],result:null,next:0,ticks:[]},this.audio.measureLatency()}syncFrame(){let{sync:t,audio:e}=this;if(!e.ctx)return;let n=e.ctx.currentTime;for(t.next<n&&(t.next=n+.4);t.next<n+.3;)e.sound("tick",{at:t.next,gain:1}),t.ticks.push(t.next),t.ticks.length>12&&t.ticks.shift(),t.next+=.6}tap(t){let{sync:e,audio:n}=this,i=t/1e3+n.offset-n.latency,r=9;for(let a of e.ticks)Math.abs(i-a)<Math.abs(r)&&(r=i-a);if(!(Math.abs(r)>.35)){if(e.taps.length>=16&&(e.taps=[]),e.taps.push(r),e.taps.length===16){let a=e.taps.slice(3).sort((c,h)=>c-h),o=a[a.length>>1];a[Math.floor(a.length*.8)]-a[Math.floor(a.length*.2)]>.09?e.result="Those taps were too uneven to use. Tap 16 more.":(it.audioOffset=Math.round(o*1e3/5)*5,this.changed("audioOffset"),e.result=`Set to ${it.audioOffset} ms from your taps.`)}this.panel.refresh()}}nudge(t){it.audioOffset=_e(it.audioOffset+t,-200,400),this.changed("audioOffset")}},hh=new fe,nS=new fe,K0=new zn,Js=new L,uh=new L,Of=new Mr,Bf=new Mr,iS=new L;function sS(s,t,e){return Of.start.set(s[0],s[1],s[2]),Of.end.set(s[3],s[4],s[5]),Bf.start.set(t[0],t[1],t[2]),Bf.end.set(t[3],t[4],t[5]),Of.distanceSqToLine3(Bf,e,iS)<.03*.03}var Zi=s=>document.getElementById(s);async function rS(){await Promise.all([`800 100px ${af}`,'800 100px "Sofia Sans Extra Condensed"','500 40px "Sofia Sans"','700 40px "Sofia Sans"'].map(i=>document.fonts.load(i,"Aa0")));let s;try{s=new fh(Zi("view"))}catch(i){console.error(i),Zi("bar").replaceChildren("Kerf needs 3D graphics, and this browser has them turned off or doesn\u2019t have them.");return}if(window.kerf=s,s.phone){Zi("bar").remove();return}let t=Zi("vr");navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)?(s.vrReady=!0,s.panel.refresh(),t.hidden=!1,t.onclick=()=>s.enter().catch(i=>{Zi("note").textContent=`VR didn't start: ${i.message}`})):Zi("note").textContent="No headset found. You can still watch charts being played.",s.onSession=i=>document.body.classList.toggle("in-vr",i);let n=async i=>{i&&s.openFile(new Uint8Array(await i.arrayBuffer()),i.name.replace(/\.zip$/i,""))};Zi("file").onchange=i=>{n(i.target.files[0]),i.target.value=""},Zi("hit").onchange=async i=>{let r=i.target.files[0];r&&(Zi("note").textContent=await s.openHit(r)||`Hit sound: ${r.name}`),i.target.value=""},window.addEventListener("dragover",i=>i.preventDefault()),window.addEventListener("drop",i=>{i.preventDefault(),n(i.dataTransfer.files[0])})}rS();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
