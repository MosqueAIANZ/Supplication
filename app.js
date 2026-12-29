var yf=0,_u=1,vf=2;var Xs=1,Mf=2,Yr=3,ni=0,Ge=1,je=2,qs=0,Zr=1,gi=2,xu=3,yu=4,Sf=5;var Ys=100,bf=101,Ef=102,Tf=103,wf=104,Af=200,Rf=201,Cf=202,If=203,vu=204,Mu=205,Pf=206,Lf=207,Df=208,Nf=209,Uf=210,Ff=211,Of=212,Bf=213,zf=214,Ll=0,Dl=1,Nl=2,Lr=3,Ul=4,Fl=5,Ol=6,Bl=7,fc=0,kf=1,Hf=2,Oi=0,Su=1,bu=2,Eu=3,_o=4,Tu=5,wu=6,Au=7;var Ru=300,es=301,Rs=302,xo=303,yo=304,Fn=1e3,Ci=1001,zl=1002,Ke=1003,pc=1004;var Cu=1005;var In=1006,Gf=1007;var Zs=1008;var Bn=1009,Iu=1010,Pu=1011,$r=1012,mc=1013,_i=1014,Mn=1015,xi=1016,gc=1017,_c=1018,$s=1020,Lu=35902,Du=35899,Nu=1021,Uu=1022,qn=1023,Pi=1026,Bi=1027,xc=1028,yc=1029,Cs=1030,vc=1031;var Mc=1033,vo=33776,Mo=33777,So=33778,bo=33779,Sc=35840,bc=35841,Ec=35842,Tc=35843,wc=36196,Ac=37492,Rc=37496,Cc=37488,Ic=37489,Eo=37490,Pc=37491,Lc=37808,Dc=37809,Nc=37810,Uc=37811,Fc=37812,Oc=37813,Bc=37814,zc=37815,kc=37816,Hc=37817,Gc=37818,Vc=37819,Wc=37820,Xc=37821,qc=36492,Yc=36494,Zc=36495,$c=36283,Jc=36284,To=36285,Kc=36286;var Ga=2300,kl=2301,Il=2302,ru=2303,au=2400,ou=2401,lu=2402;var Vf=3200;var wo=0,Wf=1,yi="",en="srgb",Va="srgb-linear",Wa="linear",Ue="srgb";var Pl=7680;var Xf=519,qf=512,Yf=513,Zf=514,Fu=515,$f=516,Jf=517,Ou=518,Bu=519,zu=35044,Ao=35048;var ku="300 es",jn=2e3,Dr=2001;function Fm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Om={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Om.Float16Array=Float16Array);function Bm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kf(){let i=Xa("canvas");return i.style.display="block",i}var Ud={},Nr=null;function qa(...i){let t="THREE."+i.shift();Nr?Nr("log",t,...i):console.log(t,...i)}function jf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function le(...i){i=jf(i);let t="THREE."+i.shift();if(Nr)Nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=jf(i);let t="THREE."+i.shift();if(Nr)Nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in Ud||(Ud[t]=!0,le(...i))}function Qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var tp={[Ll]:Ll,[Nl]:Ol,[Ul]:Ul,[Lr]:Fl,[Dl]:Dl,[Ol]:Nl,[Bl]:Bl,[Fl]:Lr},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ph=Math.PI/180,Hl=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function zm(i,t){return(i%t+t)%t}function Lh(i,t,e){return(1-e)*i+e*t}function jc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ep(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function np(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Qc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var yt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*y;m<0&&(u=-u,f=-f,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);g=Math.sin(g*v)/w,o=Math.sin(o*v)/w,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+y*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dh.copy(this).projectOnVector(t),this.sub(Dh)}reflect(t){return this.sub(Dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dh=new z,Fd=new On,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],y=s[0],m=s[3],g=s[6],v=s[1],w=s[4],M=s[7],R=s[2],b=s[5],_=s[8];return r[0]=a*y+o*v+l*R,r[3]=a*m+o*w+l*b,r[6]=a*g+o*M+l*_,r[1]=c*y+h*v+d*R,r[4]=c*m+h*w+d*b,r[7]=c*g+h*M+d*_,r[2]=u*y+f*v+p*R,r[5]=u*m+f*w+p*b,r[8]=u*g+f*M+p*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nh.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nh.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nh=new de,Od=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bd=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function km(){let i={enabled:!0,workingColorSpace:Va,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ue&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ue&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Va]:{primaries:t,whitePoint:n,transfer:Wa,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:Od,fromXYZ:Bd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var we=km();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,Gl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fr===void 0&&(fr=Xa("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hm=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uh(s[a].image)):r.push(Uh(s[a]))}else r=Uh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var Gm=0,Fh=new z,Pn=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=In,a=Zs,o=qn,l=Bn,c=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Is(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fh).x}get height(){return this.source.getSize(Fh).y}get depth(){return this.source.getSize(Fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fn:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case zl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fn:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case zl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Ru;Pn.DEFAULT_ANISOTROPY=1;var He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(f+1)/2,R=(g+1)/2,b=(h+u)/4,_=(d+y)/4,S=(p+m)/4;return w>M&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=_/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-y)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vl=class extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ya=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wl=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ae=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,y,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,p,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/pr.setFromMatrixColumn(t,0).length(),r=1/pr.setFromMatrixColumn(t,1).length(),a=1/pr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,y=c*d;e[0]=u+y*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,y=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vm,t,Wm)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),_s.crossVectors(n,kn),_s.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),_s.crossVectors(n,kn)),_s.normalize(),Qo.crossVectors(kn,_s),s[0]=_s.x,s[4]=Qo.x,s[8]=kn.x,s[1]=_s.y,s[5]=Qo.y,s[9]=kn.y,s[2]=_s.z,s[6]=Qo.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],y=n[6],m=n[10],g=n[14],v=n[3],w=n[7],M=n[11],R=n[15],b=s[0],_=s[4],S=s[8],D=s[12],A=s[1],U=s[5],H=s[9],F=s[13],W=s[2],Y=s[6],Z=s[10],O=s[14],j=s[3],q=s[7],nt=s[11],gt=s[15];return r[0]=a*b+o*A+l*W+c*j,r[4]=a*_+o*U+l*Y+c*q,r[8]=a*S+o*H+l*Z+c*nt,r[12]=a*D+o*F+l*O+c*gt,r[1]=h*b+d*A+u*W+f*j,r[5]=h*_+d*U+u*Y+f*q,r[9]=h*S+d*H+u*Z+f*nt,r[13]=h*D+d*F+u*O+f*gt,r[2]=p*b+y*A+m*W+g*j,r[6]=p*_+y*U+m*Y+g*q,r[10]=p*S+y*H+m*Z+g*nt,r[14]=p*D+y*F+m*O+g*gt,r[3]=v*b+w*A+M*W+R*j,r[7]=v*_+w*U+M*Y+R*q,r[11]=v*S+w*H+M*Z+R*nt,r[15]=v*D+w*F+M*O+R*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],y=t[7],m=t[11],g=t[15],v=l*f-c*u,w=o*f-c*d,M=o*u-l*d,R=a*f-c*h,b=a*u-l*h,_=a*d-o*h;return e*(y*v-m*w+g*M)-n*(p*v-m*R+g*b)+s*(p*w-y*R+g*_)-r*(p*M-y*b+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],y=t[13],m=t[14],g=t[15],v=e*o-n*a,w=e*l-s*a,M=e*c-r*a,R=n*l-s*o,b=n*c-r*o,_=s*c-r*l,S=h*y-d*p,D=h*m-u*p,A=h*g-f*p,U=d*m-u*y,H=d*g-f*y,F=u*g-f*m,W=v*F-w*H+M*U+R*A-b*D+_*S;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/W;return t[0]=(o*F-l*H+c*U)*Y,t[1]=(s*H-n*F-r*U)*Y,t[2]=(y*_-m*b+g*R)*Y,t[3]=(u*b-d*_-f*R)*Y,t[4]=(l*A-a*F-c*D)*Y,t[5]=(e*F-s*A+r*D)*Y,t[6]=(m*M-p*_-g*w)*Y,t[7]=(h*_-u*M+f*w)*Y,t[8]=(a*H-o*A+c*S)*Y,t[9]=(n*A-e*H-r*S)*Y,t[10]=(p*b-y*M+g*v)*Y,t[11]=(d*M-h*b-f*v)*Y,t[12]=(o*D-a*U-l*S)*Y,t[13]=(e*U-n*D+s*S)*Y,t[14]=(y*w-p*R-m*v)*Y,t[15]=(h*R-d*w+u*v)*Y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,y=a*h,m=a*d,g=o*d,v=l*c,w=l*h,M=l*d,R=n.x,b=n.y,_=n.z;return s[0]=(1-(y+g))*R,s[1]=(f+M)*R,s[2]=(p-w)*R,s[3]=0,s[4]=(f-M)*b,s[5]=(1-(u+g))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(p+w)*_,s[9]=(m-v)*_,s[10]=(1-(u+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=pr.set(s[0],s[1],s[2]).length(),o=pr.set(s[4],s[5],s[6]).length(),l=pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ci.copy(this);let c=1/a,h=1/o,d=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,e.setFromRotationMatrix(ci),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=jn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===jn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Dr)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=jn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===jn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Dr)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},pr=new z,ci=new Ae,Vm=new z(0,0,0),Wm=new z(1,1,1),_s=new z,Qo=new z,kn=new z,zd=new Ae,kd=new On,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kd.setFromEuler(this),this.setFromQuaternion(kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xm=0,Hd=new z,mr=new On,Xi=new Ae,tl=new z,Ia=new z,qm=new z,Ym=new On,Gd=new z(1,0,0),Vd=new z(0,1,0),Wd=new z(0,0,1),Xd={type:"added"},Zm={type:"removed"},gr={type:"childadded",child:null},Oh={type:"childremoved",child:null},Bh=!0,zh=!0,vn=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Vn,n=new On,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new de}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=Bh,this.matrixWorldAutoUpdate=zh,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(Gd,t)}rotateY(t){return this.rotateOnAxis(Vd,t)}rotateZ(t){return this.rotateOnAxis(Wd,t)}translateOnAxis(t,e){return Hd.copy(t).applyQuaternion(this.quaternion),this.position.add(Hd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gd,t)}translateY(t){return this.translateOnAxis(Vd,t)}translateZ(t){return this.translateOnAxis(Wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tl.copy(t):tl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ia,tl,this.up):Xi.lookAt(tl,Ia,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Xi),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xd),gr.child=t,this.dispatchEvent(gr),gr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zm),Oh.child=t,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xd),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,t,qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,Ym,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zh=t}};vn.DEFAULT_UP=new z(0,1,0);var Tn=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$m={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($m)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function kh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=zm(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=kh(a,r,t+1/3),this.g=kh(a,r,t),this.b=kh(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=ip[t.toLowerCase()];return n!==void 0?this.setHex(n,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return we.workingToColorSpace(bn.copy(this),t),Math.round(_e(bn.r*255,0,255))*65536+Math.round(_e(bn.g*255,0,255))*256+Math.round(_e(bn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(bn.copy(this),e);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=en){we.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,s=bn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Fs),hi.s===0&&(hi.h=Fs.h),Fs.s===0&&(Fs.h=hi.h);let n=Lh(hi.h,Fs.h,e),s=Lh(hi.s,Fs.s,e),r=Lh(hi.l,Fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new te;te.NAMES=ip;var Hs=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new z,qi=new z,Hh=new z,Yi=new z,_r=new z,xr=new z,qd=new z,Gh=new z,Vh=new z,Wh=new z,Xh=new He,qh=new He,Yh=new He,Or=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ui.subVectors(t,e),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ui.subVectors(s,e),qi.subVectors(n,e),Hh.subVectors(t,e);let a=ui.dot(ui),o=ui.dot(qi),l=ui.dot(Hh),c=qi.dot(qi),h=qi.dot(Hh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Xh.setScalar(0),qh.setScalar(0),Yh.setScalar(0),Xh.fromBufferAttribute(t,e),qh.fromBufferAttribute(t,n),Yh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xh,r.x),a.addScaledVector(qh,r.y),a.addScaledVector(Yh,r.z),a}static isFrontFacing(t,e,n,s){return ui.subVectors(n,e),qi.subVectors(t,e),ui.cross(qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),ui.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;_r.subVectors(s,n),xr.subVectors(r,n),Gh.subVectors(t,n);let l=_r.dot(Gh),c=xr.dot(Gh);if(l<=0&&c<=0)return e.copy(n);Vh.subVectors(t,s);let h=_r.dot(Vh),d=xr.dot(Vh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(_r,a);Wh.subVectors(t,r);let f=_r.dot(Wh),p=xr.dot(Wh);if(p>=0&&f<=p)return e.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(xr,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return qd.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(qd,o);let g=1/(m+y+u);return a=y*g,o=u*g,e.copy(n).addScaledVector(_r,a).addScaledVector(xr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Di=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),el.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),el.copy(n.boundingBox)),el.applyMatrix4(t.matrixWorld),this.union(el)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Pa),nl.subVectors(this.max,Pa),yr.subVectors(t.a,Pa),vr.subVectors(t.b,Pa),Mr.subVectors(t.c,Pa),!Zh(Jm,yr,vr,Mr,nl)))return!1;xs.subVectors(vr,yr),ys.subVectors(Mr,vr),Os.subVectors(yr,Mr);let e=[0,-xs.z,xs.y,0,-ys.z,ys.y,0,-Os.z,Os.y,xs.z,0,-xs.x,ys.z,0,-ys.x,Os.z,0,-Os.x,-xs.y,xs.x,0,-ys.y,ys.x,0,-Os.y,Os.x,0];return Zh(e,yr,vr,Mr,nl)?(il.crossVectors(xs,ys),e=[il.x,il.y,il.z],Zh(e,yr,vr,Mr,nl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new z,new z,new z,new z,new z,new z,new z,new z],di=new z,el=new Di,yr=new z,vr=new z,Mr=new z,xs=new z,ys=new z,Os=new z,Pa=new z,nl=new z,il=new z,Bs=new z,Jm=[1,0,0,0,1,0,0,0,1];function Zh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bs.fromArray(i,r);let o=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cn=new z,sl=new yt,Km=0,Re=class extends Li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Km++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zu,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=t!==void 0?Qc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sl.fromBufferAttribute(this,e),sl.applyMatrix3(t),this.setXY(e,sl.x,sl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ep(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):np(t,this.array)}};var Br=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zr=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},jm=new Di,La=new z,$h=new z,Ms=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):jm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);let e=La.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(La,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add($h)),this.expandByPoint(La.copy(t.center).sub($h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qm=0,Kn=new Ae,Jh=new vn,Sr=new z,Hn=new Di,Da=new Di,Ai=new z,rl=new z,al=new z,Ce=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fm(t)?zr:Br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return Jh.lookAt(t),Jh.updateMatrix(),this.applyMatrix4(Jh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(rl.addVectors(this.boundingBox.min,Hn.min),al.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(rl),this.boundingBox.expandByPoint(al)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(rl.addVectors(Hn.min,Da.min),al.addVectors(Hn.max,Da.max),Hn.expandByPoint(rl),Hn.expandByPoint(al)):(Hn.expandByPoint(Da.min),Hn.expandByPoint(Da.max))}Hn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ai.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ai));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ai.fromBufferAttribute(o,c),l&&(Sr.fromBufferAttribute(t,c),Ai.add(Sr)),s=Math.max(s,n.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Re(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new z,l[D]=new z;let h=new z,d=new z,u=new z,f=new yt,p=new yt,y=new yt,m=new z,g=new z;function v(D,A,U){c[D]=c[A]=c[U]=1,h.fromBufferAttribute(n,D),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,U),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,A),y.fromBufferAttribute(r,U),d.sub(h),u.sub(h),p.sub(f),y.sub(f);let H=1/(p.x*y.y-y.x*p.y);isFinite(H)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(u,-p.y).multiplyScalar(H),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(H),o[D].add(m),o[A].add(m),o[U].add(m),l[D].add(g),l[A].add(g),l[U].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,A=w.length;D<A;++D){let U=w[D],H=U.start,F=U.count;for(let W=H,Y=Math.min(t.count,H+F);W<Y;W+=3)v(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let M=new z,R=new z,b=new z,_=new z;function S(D){b.fromBufferAttribute(s,D),_.copy(b);let A=o[D];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),R.crossVectors(_,A);let H=R.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,H)}for(let D=0,A=n.count;D<A;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,d=new z;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ai.fromBufferAttribute(t,e),Ai.normalize(),t.setXYZ(e,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Re(u,h,d)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$a=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zu,this.updateRanges=[],this.version=0,this.uuid=Is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Is()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Cn=new z,kr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Qc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){qa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){qa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ep(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):np(t,this.data.array)}},Kh=new z,t0=new z,e0=new de,fi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Kh.subVectors(n,e).cross(t0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||e0.getNormalMatrix(t),s=this.coplanarPoint(Kh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},n0=0,Ni=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=Zr,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vu,this.blendDst=Mu,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pl,this.stencilZFail=Pl,this.stencilZPass=Pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ui=class extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},br,Na=new z,Er=new z,Tr=new z,wr=new yt,Ua=new yt,sp=new Ae,ol=new z,Fa=new z,ll=new z,Zd=new yt,jh=new yt,$d=new yt,Fi=class extends vn{constructor(t=new Ui){if(super(),this.isSprite=!0,this.type="Sprite",br===void 0){br=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $a(e,5);br.setIndex([0,1,2,0,2,3]),br.setAttribute("position",new kr(n,3,0,!1)),br.setAttribute("uv",new kr(n,2,3,!1))}this.geometry=br,this.material=t,this.center=new yt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),sp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Tr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;cl(ol.set(-.5,-.5,0),Tr,a,Er,s,r),cl(Fa.set(.5,-.5,0),Tr,a,Er,s,r),cl(ll.set(.5,.5,0),Tr,a,Er,s,r),Zd.set(0,0),jh.set(1,0),$d.set(1,1);let o=t.ray.intersectTriangle(ol,Fa,ll,!1,Na);if(o===null&&(cl(Fa.set(-.5,.5,0),Tr,a,Er,s,r),jh.set(0,1),o=t.ray.intersectTriangle(ol,ll,Fa,!1,Na),o===null))return;let l=t.ray.origin.distanceTo(Na);l<t.near||l>t.far||e.push({distance:l,point:Na.clone(),uv:Or.getInterpolation(Na,ol,Fa,ll,Zd,jh,$d,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function cl(i,t,e,n,s,r){wr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ua.x=r*wr.x-s*wr.y,Ua.y=s*wr.x+r*wr.y):Ua.copy(wr),i.copy(t),i.x+=Ua.x,i.y+=Ua.y,i.applyMatrix4(sp)}var $i=new z,Qh=new z,hl=new z,ul=new z,Xl=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qh.copy(t).add(e).multiplyScalar(.5),hl.copy(e).sub(t).normalize(),ul.copy(this.origin).sub(Qh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(hl),o=ul.dot(this.direction),l=-ul.dot(hl),c=ul.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Qh).addScaledVector(hl,u),f}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);let n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,y=e.y-a.y,m=e.z-a.z,g=n.x-a.x,v=n.y-a.y,w=n.z-a.z,M=Math.abs(l),R=Math.abs(c),b=Math.abs(h),_,S,D,A,U,H,F,W,Y,Z,O,j;if(M>=R&&M>=b?(D=l,H=d,Y=p,j=g,l>=0?(_=c,S=h,A=u,U=f,F=y,W=m,Z=v,O=w):(_=h,S=c,A=f,U=u,F=m,W=y,Z=w,O=v)):R>=b?(D=c,H=u,Y=y,j=v,c>=0?(_=h,S=l,A=f,U=d,F=m,W=p,Z=w,O=g):(_=l,S=h,A=d,U=f,F=p,W=m,Z=g,O=w)):(D=h,H=f,Y=m,j=w,h>=0?(_=l,S=c,A=d,U=u,F=p,W=y,Z=g,O=v):(_=c,S=l,A=u,U=d,F=y,W=p,Z=v,O=g)),D===0)return null;let q=_/D,nt=S/D,gt=1/D,At=A-q*H,Ht=U-nt*H,it=F-q*Y,Tt=W-nt*Y,wt=Z-q*j,Et=O-nt*j,Mt=wt*Tt-Et*it,Xt=At*Et-Ht*wt,ce=it*Ht-Tt*At;if(s){if(Mt<0||Xt<0||ce<0)return null}else if((Mt<0||Xt<0||ce<0)&&(Mt>0||Xt>0||ce>0))return null;let _t=Mt+Xt+ce;if(_t===0)return null;let ft=gt*(Mt*H+Xt*Y+ce*j);return(_t>0?ft<0:ft>0)?null:this.at(ft/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jd=new Ae,zs=new Xl,dl=new Ms,Kd=new z,fl=new z,pl=new z,ml=new z,jd=new z,Qd=new z,tf=new z,gl=new yt,_l=new yt,xl=new yt,tu=new He,yl=new He,ef=new z,vl=new z,Ie=class extends vn{constructor(t=new Ce,e=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){yl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(tu.fromBufferAttribute(a[c],e),o?yl.addScaledVector(tu,d):yl.addScaledVector(tu.sub(n),d))}n.add(yl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(dl.containsPoint(zs.origin)===!1&&(zs.intersectSphere(dl,Kd)===null||zs.origin.distanceToSquared(Kd)>(t.far-t.near)**2))&&(Jd.copy(r).invert(),zs.copy(t.ray).applyMatrix4(Jd),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,R=w;M<R;M+=3){let b=o.getX(M),_=o.getX(M+1),S=o.getX(M+2);s=Ml(this,g,t,n,c,h,d,b,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let v=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);s=Ml(this,a,t,n,c,h,d,v,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=u.length;p<y;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,R=w;M<R;M+=3){let b=M,_=M+1,S=M+2;s=Ml(this,g,t,n,c,h,d,b,_,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let v=m,w=m+1,M=m+2;s=Ml(this,a,t,n,c,h,d,v,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function i0(i,t,e,n,s,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ni,o),l===null)return null;vl.copy(o),vl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vl);return c<e.near||c>e.far?null:{distance:c,point:vl.clone(),object:i}}function Ml(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,fl),i.getVertexAttribute("position",l,pl),i.getVertexAttribute("position",c,ml);let h=i0(i,t,e,n,fl,pl,ml,ef);if(h){let d=new z;Or.getBarycoord(ef,fl,pl,ml,d),s&&(i.getVertexAttribute("uv",o,gl),i.getVertexAttribute("uv",l,_l),i.getVertexAttribute("uv",c,xl),h.uv=new yt().addScaledVector(gl,d.x).addScaledVector(_l,d.y).addScaledVector(xl,d.z)),r&&(i.getVertexAttribute("uv1",o,gl),i.getVertexAttribute("uv1",l,_l),i.getVertexAttribute("uv1",c,xl),h.uv1=new yt().addScaledVector(gl,d.x).addScaledVector(_l,d.y).addScaledVector(xl,d.z)),a&&(i.getVertexAttribute("normal",o,jd),i.getVertexAttribute("normal",l,Qd),i.getVertexAttribute("normal",c,tf),h.normal=new z().addScaledVector(jd,d.x).addScaledVector(Qd,d.y).addScaledVector(tf,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};Or.getNormal(fl,pl,ml,u.normal),h.face=u,h.barycoord=d}return h}var Gs=class extends Pn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ke,h=Ke,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends Re{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new Ae,nf=new Ae,Sl=[],sf=new Di,s0=new Ae,Oa=new Ie,Ba=new Ms,bs=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),sf.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(sf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ar),Ba.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(n),t.ray.intersectsSphere(Ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),nf.multiplyMatrices(n,Ar),Oa.matrixWorld=nf,Oa.raycast(t,Sl);for(let a=0,o=Sl.length;a<o;a++){let l=Sl[a];l.instanceId=r,l.object=this,e.push(l)}Sl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(s*this.count),s,this.count,xc,Mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ks=new Ms,r0=new yt(.5,.5),bl=new z,Es=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],y=r[9],m=r[10],g=r[11],v=r[12],w=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,g-p,R-v).normalize(),s[1].setComponents(c+a,f+h,g+p,R+v).normalize(),s[2].setComponents(c+o,f+d,g+y,R+w).normalize(),s[3].setComponents(c-o,f-d,g-y,R-w).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,f-u,g-m,R-M).normalize();else if(s[4].setComponents(c-l,f-u,g-m,R-M).normalize(),e===jn)s[5].setComponents(c+l,f+u,g+m,R+M).normalize();else if(e===Dr)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=r0.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(bl.x=s.normal.x>0?t.max.x:t.min.x,bl.y=s.normal.y>0?t.max.y:t.min.y,bl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rf=new Ae,ql=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];rf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Es),n[s].setFromProjectionMatrix(rf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Es),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ja=class extends Pn{constructor(t=[],e=es,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ln=class extends Pn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ki=class extends Pn{constructor(t,e,n=_i,s,r,a,o=Ke,l=Ke,c,h=Pi,d=1){if(h!==Pi&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ka=class extends Ki{constructor(t,e=_i,n=es,s,r,a=Ke,o=Ke,l,c=Pi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ja=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xe=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2));function p(y,m,g,v,w,M,R,b,_,S,D){let A=M/_,U=R/S,H=M/2,F=R/2,W=b/2,Y=_+1,Z=S+1,O=0,j=0,q=new z;for(let nt=0;nt<Z;nt++){let gt=nt*U-F;for(let At=0;At<Y;At++){let Ht=At*A-H;q[y]=Ht*v,q[m]=gt*w,q[g]=W,c.push(q.x,q.y,q.z),q[y]=0,q[m]=0,q[g]=b>0?1:-1,h.push(q.x,q.y,q.z),d.push(At/_),d.push(1-nt/S),O+=1}}for(let nt=0;nt<S;nt++)for(let gt=0;gt<_;gt++){let At=u+gt+Y*nt,Ht=u+gt+Y*(nt+1),it=u+(gt+1)+Y*(nt+1),Tt=u+(gt+1)+Y*nt;l.push(At,Ht,Tt),l.push(Ht,it,Tt),j+=6}o.addGroup(f,j,D),f+=j,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var pi=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new z,h=new yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ne=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,y=[],m=n/2,g=0;v(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new pe(d,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(f,2));function v(){let M=new z,R=new z,b=0,_=(e-t)/n;for(let S=0;S<=r;S++){let D=[],A=S/r,U=A*(e-t)+t;for(let H=0;H<=s;H++){let F=H/s,W=F*l+o,Y=Math.sin(W),Z=Math.cos(W);R.x=U*Y,R.y=-A*n+m,R.z=U*Z,d.push(R.x,R.y,R.z),M.set(Y,_,Z).normalize(),u.push(M.x,M.y,M.z),f.push(F,1-A),D.push(p++)}y.push(D)}for(let S=0;S<s;S++)for(let D=0;D<r;D++){let A=y[D][S],U=y[D+1][S],H=y[D+1][S+1],F=y[D][S+1];(t>0||D!==0)&&(h.push(A,U,F),b+=3),(e>0||D!==r-1)&&(h.push(U,H,F),b+=3)}c.addGroup(g,b,0),g+=b}function w(M){let R=p,b=new yt,_=new z,S=0,D=M===!0?t:e,A=M===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,m*A,0),u.push(0,A,0),f.push(.5,.5),p++;let U=p;for(let H=0;H<=s;H++){let W=H/s*l+o,Y=Math.cos(W),Z=Math.sin(W);_.x=D*Z,_.y=m*A,_.z=D*Y,d.push(_.x,_.y,_.z),u.push(0,A,0),b.x=Y*.5+.5,b.y=Z*.5*A+.5,f.push(b.x,b.y),p++}for(let H=0;H<s;H++){let F=R+H,W=U+H;M===!0?h.push(W,W+1,F):h.push(W+1,W,F),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qa=class i extends Ne{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yl=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let w=new z,M=new z,R=new z;for(let b=0;b<e.length;b+=3)f(e[b+0],w),f(e[b+1],M),f(e[b+2],R),l(w,M,R,v)}function l(v,w,M,R){let b=R+1,_=[];for(let S=0;S<=b;S++){_[S]=[];let D=v.clone().lerp(M,S/b),A=w.clone().lerp(M,S/b),U=b-S;for(let H=0;H<=U;H++)H===0&&S===b?_[S][H]=D:_[S][H]=D.clone().lerp(A,H/U)}for(let S=0;S<b;S++)for(let D=0;D<2*(b-S)-1;D++){let A=Math.floor(D/2);D%2===0?(u(_[S][A+1]),u(_[S+1][A]),u(_[S][A])):(u(_[S][A+1]),u(_[S+1][A+1]),u(_[S+1][A]))}}function c(v){let w=new z;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(v),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let v=new z;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let M=m(v)/2/Math.PI+.5,R=g(v)/Math.PI+.5;a.push(M,1-R)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){let w=a[v+0],M=a[v+2],R=a[v+4],b=Math.max(w,M,R),_=Math.min(w,M,R);b>.9&&_<.1&&(w<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,w){let M=v*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function p(){let v=new z,w=new z,M=new z,R=new z,b=new yt,_=new yt,S=new yt;for(let D=0,A=0;D<r.length;D+=9,A+=6){v.set(r[D+0],r[D+1],r[D+2]),w.set(r[D+3],r[D+4],r[D+5]),M.set(r[D+6],r[D+7],r[D+8]),b.set(a[A+0],a[A+1]),_.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),R.copy(v).add(w).add(M).divideScalar(3);let U=m(R);y(b,A+0,v,U),y(_,A+2,w,U),y(S,A+4,M,U)}}function y(v,w,M,R){R<0&&v.x===1&&(a[w]=v.x-1),M.x===0&&M.z===0&&(a[w]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new yt:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],a=[],o=new z,l=new Ae;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(_e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(_e(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hr=class extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zl=class extends Hr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hu(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var af=new z,of=new z,eu=new Hu,nu=new Hu,iu=new Hu,$l=class extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(of.subVectors(s[0],s[1]).add(s[0]),c=of);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(af.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=af),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),eu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,y,m),nu.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,y,m),iu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(eu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),nu.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),iu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(eu.calc(l),nu.calc(l),iu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function a0(i,t){let e=1-i;return e*e*t}function o0(i,t){return 2*(1-i)*i*t}function l0(i,t){return i*i*t}function ka(i,t,e,n){return a0(i,t)+o0(i,e)+l0(i,n)}function c0(i,t){let e=1-i;return e*e*e*t}function h0(i,t){let e=1-i;return 3*e*e*i*t}function u0(i,t){return 3*(1-i)*i*i*t}function d0(i,t){return i*i*i*t}function Ha(i,t,e,n,s){return c0(i,t)+h0(i,e)+u0(i,n)+d0(i,s)}var to=class extends Wn{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ha(t,s.x,r.x,a.x,o.x),Ha(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jl=class extends Wn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ha(t,s.x,r.x,a.x,o.x),Ha(t,s.y,r.y,a.y,o.y),Ha(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends Wn{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kl=class extends Wn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends Wn{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ka(t,s.x,r.x,a.x),ka(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jl=class extends Wn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ka(t,s.x,r.x,a.x),ka(t,s.y,r.y,a.y),ka(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(lf(o,l.x,c.x,h.x,d.x),lf(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},cu=Object.freeze({__proto__:null,ArcCurve:Zl,CatmullRomCurve3:$l,CubicBezierCurve:to,CubicBezierCurve3:Jl,EllipseCurve:Hr,LineCurve:eo,LineCurve3:Kl,QuadraticBezierCurve:no,QuadraticBezierCurve3:jl,SplineCurve:io}),Ql=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new cu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},mi=class extends Ql{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new eo(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new no(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new to(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new io(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Hr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Dn=class extends mi{constructor(t){super(t),this.uuid=Is(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new mi().fromJSON(s))}return this}};function f0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=rp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=x0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],p=i[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return so(r,a,e,o,l,c,0),a}function rp(i,t,e,n,s){let r;if(s===C0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=cf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=cf(a/n|0,i[a],i[a+1],r);return r&&Gr(r,r.next)&&(ao(r),r=r.next),r}function Vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gr(e,e.next)||Je(e.prev,e,e.next)===0)){if(ao(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function so(i,t,e,n,s,r,a){if(!i)return;!a&&r&&b0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?m0(i,n,s,r):p0(i)){t.push(l.i,i.i,c.i),ao(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=g0(Vs(i),t),so(i,t,e,n,s,r,2)):a===2&&_0(i,t,e,n,s,r):so(Vs(i),t,e,n,s,r,1);break}}}function p0(i){let t=i.prev,e=i,n=i.next;if(Je(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&za(s,o,r,l,a,c,p.x,p.y)&&Je(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function m0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Je(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),y=Math.max(o,l,c),m=Math.max(h,d,u),g=hu(f,p,t,e,n),v=hu(y,m,t,e,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=g&&M&&M.z<=v;){if(w.x>=f&&w.x<=y&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&za(o,h,l,d,c,u,w.x,w.y)&&Je(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&za(o,h,l,d,c,u,M.x,M.y)&&Je(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=y&&w.y>=p&&w.y<=m&&w!==s&&w!==a&&za(o,h,l,d,c,u,w.x,w.y)&&Je(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=y&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&za(o,h,l,d,c,u,M.x,M.y)&&Je(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function g0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Gr(n,s)&&op(n,e,e.next,s)&&ro(n,s)&&ro(s,n)&&(t.push(n.i,e.i,s.i),ao(e),ao(e.next),e=i=s),e=e.next}while(e!==i);return Vs(e)}function _0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&w0(a,o)){let l=lp(a,o);a=Vs(a,a.next),l=Vs(l,l.next),so(a,t,e,n,s,r,0),so(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function x0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=rp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(T0(c))}s.sort(y0);for(let r=0;r<s.length;r++)e=v0(s[r],e);return e}function y0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function v0(i,t){let e=M0(i,t);if(!e)return t;let n=lp(e,i);return Vs(n,n.next),Vs(e,e.next)}function M0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Gr(i,e))return e;do{if(Gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&ap(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);ro(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&S0(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function S0(i,t){return Je(i.prev,i,t.prev)<0&&Je(t.next,i,i.next)<0}function b0(i,t,e,n){let s=i;do s.z===0&&(s.z=hu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,E0(s)}function E0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function hu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function T0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ap(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function za(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&ap(i,t,e,n,s,r,a,o)}function w0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!A0(i,t)&&(ro(i,t)&&ro(t,i)&&R0(i,t)&&(Je(i.prev,i,t.prev)||Je(i,t.prev,t))||Gr(i,t)&&Je(i.prev,i,i.next)>0&&Je(t.prev,t,t.next)>0)}function Je(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gr(i,t){return i.x===t.x&&i.y===t.y}function op(i,t,e,n){let s=Tl(Je(i,t,e)),r=Tl(Je(i,t,n)),a=Tl(Je(e,n,i)),o=Tl(Je(e,n,t));return!!(s!==r&&a!==o||s===0&&El(i,e,t)||r===0&&El(i,n,t)||a===0&&El(e,i,n)||o===0&&El(e,t,n))}function El(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Tl(i){return i>0?1:i<0?-1:0}function A0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&op(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ro(i,t){return Je(i.prev,i,i.next)<0?Je(i,t,i.next)>=0&&Je(i,i.prev,t)>=0:Je(i,t,i.prev)<0||Je(i,i.next,t)<0}function R0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lp(i,t){let e=uu(i.i,i.x,i.y),n=uu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function cf(i,t,e,n){let s=uu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function C0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var du=class{static triangulate(t,e,n=2){return f0(t,e,n)}},Ii=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];hf(t),uf(n,t);let a=t.length;e.forEach(hf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,uf(n,e[l]);let o=du.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function hf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function uf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ti=class i extends Ce{constructor(t=new Dn([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:I0,w,M=!1,R,b,_,S;if(g){w=g.getSpacedPoints(h),M=!0,u=!1;let X=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,X),b=new z,_=new z,S=new z}u||(m=0,f=0,p=0,y=0);let D=o.extractPoints(c),A=D.shape,U=D.holes;!Ii.isClockWise(A)&&(A=A.reverse());for(let X=0,ot=U.length;X<ot;X++){let ct=U[X];Ii.isClockWise(ct)&&(U[X]=ct.reverse())}function F(X){let ct=10000000000000001e-36,G=X[0];for(let k=1;k<=X.length;k++){let et=k%X.length,$=X[et],tt=$.x-G.x,ut=$.y-G.y,pt=tt*tt+ut*ut,L=Math.max(Math.abs($.x),Math.abs($.y),Math.abs(G.x),Math.abs(G.y)),Pt=ct*L*L;if(pt<=Pt){X.splice(et,1),k--;continue}G=$}}F(A),U.forEach(F);let W=U.length,Y=A;for(let X=0;X<W;X++){let ot=U[X];A=A.concat(ot)}function Z(X,ot,ct){return ot||oe("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(ot,ct)}let O=A.length;function j(X,ot,ct){let G,k,et,$=X.x-ot.x,tt=X.y-ot.y,ut=ct.x-X.x,pt=ct.y-X.y,L=$*$+tt*tt,Pt=$*pt-tt*ut;if(Math.abs(Pt)>Number.EPSILON){let qt=Math.sqrt(L),Gt=Math.sqrt(ut*ut+pt*pt),lt=ot.x-tt/qt,se=ot.y+$/qt,$t=ct.x-pt/Gt,ee=ct.y+ut/Gt,C=(($t-lt)*pt-(ee-se)*ut)/($*pt-tt*ut);G=lt+$*C-X.x,k=se+tt*C-X.y;let E=G*G+k*k;if(E<=2)return new yt(G,k);et=Math.sqrt(E/2)}else{let qt=!1;$>Number.EPSILON?ut>Number.EPSILON&&(qt=!0):$<-Number.EPSILON?ut<-Number.EPSILON&&(qt=!0):Math.sign(tt)===Math.sign(pt)&&(qt=!0),qt?(G=-tt,k=$,et=Math.sqrt(L)):(G=$,k=tt,et=Math.sqrt(L/2))}return new yt(G/et,k/et)}let q=[];for(let X=0,ot=Y.length,ct=ot-1,G=X+1;X<ot;X++,ct++,G++)ct===ot&&(ct=0),G===ot&&(G=0),q[X]=j(Y[X],Y[ct],Y[G]);let nt=[],gt,At=q.concat();for(let X=0,ot=W;X<ot;X++){let ct=U[X];gt=[];for(let G=0,k=ct.length,et=k-1,$=G+1;G<k;G++,et++,$++)et===k&&(et=0),$===k&&($=0),gt[G]=j(ct[G],ct[et],ct[$]);nt.push(gt),At=At.concat(gt)}let Ht;if(m===0)Ht=Ii.triangulateShape(Y,U);else{let X=[],ot=[];for(let ct=0;ct<m;ct++){let G=ct/m,k=f*Math.cos(G*Math.PI/2),et=p*Math.sin(G*Math.PI/2)+y;for(let $=0,tt=Y.length;$<tt;$++){let ut=Z(Y[$],q[$],et);Xt(ut.x,ut.y,-k),G===0&&X.push(ut)}for(let $=0,tt=W;$<tt;$++){let ut=U[$];gt=nt[$];let pt=[];for(let L=0,Pt=ut.length;L<Pt;L++){let qt=Z(ut[L],gt[L],et);Xt(qt.x,qt.y,-k),G===0&&pt.push(qt)}G===0&&ot.push(pt)}}Ht=Ii.triangulateShape(X,ot)}let it=Ht.length,Tt=p+y;for(let X=0;X<O;X++){let ot=u?Z(A[X],At[X],Tt):A[X];M?(_.copy(R.normals[0]).multiplyScalar(ot.x),b.copy(R.binormals[0]).multiplyScalar(ot.y),S.copy(w[0]).add(_).add(b),Xt(S.x,S.y,S.z)):Xt(ot.x,ot.y,0)}for(let X=1;X<=h;X++)for(let ot=0;ot<O;ot++){let ct=u?Z(A[ot],At[ot],Tt):A[ot];M?(_.copy(R.normals[X]).multiplyScalar(ct.x),b.copy(R.binormals[X]).multiplyScalar(ct.y),S.copy(w[X]).add(_).add(b),Xt(S.x,S.y,S.z)):Xt(ct.x,ct.y,d/h*X)}for(let X=m-1;X>=0;X--){let ot=X/m,ct=f*Math.cos(ot*Math.PI/2),G=p*Math.sin(ot*Math.PI/2)+y;for(let k=0,et=Y.length;k<et;k++){let $=Z(Y[k],q[k],G);Xt($.x,$.y,d+ct)}for(let k=0,et=U.length;k<et;k++){let $=U[k];gt=nt[k];for(let tt=0,ut=$.length;tt<ut;tt++){let pt=Z($[tt],gt[tt],G);M?Xt(pt.x,pt.y+w[h-1].y,w[h-1].x+ct):Xt(pt.x,pt.y,d+ct)}}}wt(),Et();function wt(){let X=s.length/3;if(u){let ot=0,ct=O*ot;for(let G=0;G<it;G++){let k=Ht[G];ce(k[2]+ct,k[1]+ct,k[0]+ct)}ot=h+m*2,ct=O*ot;for(let G=0;G<it;G++){let k=Ht[G];ce(k[0]+ct,k[1]+ct,k[2]+ct)}}else{for(let ot=0;ot<it;ot++){let ct=Ht[ot];ce(ct[2],ct[1],ct[0])}for(let ot=0;ot<it;ot++){let ct=Ht[ot];ce(ct[0]+O*h,ct[1]+O*h,ct[2]+O*h)}}n.addGroup(X,s.length/3-X,0)}function Et(){let X=s.length/3,ot=0;Mt(Y,ot),ot+=Y.length;for(let ct=0,G=U.length;ct<G;ct++){let k=U[ct];Mt(k,ot),ot+=k.length}n.addGroup(X,s.length/3-X,1)}function Mt(X,ot){let ct=X.length;for(;--ct>=0;){let G=ct,k=ct-1;k<0&&(k=X.length-1);for(let et=0,$=h+m*2;et<$;et++){let tt=O*et,ut=O*(et+1),pt=ot+G+tt,L=ot+k+tt,Pt=ot+k+ut,qt=ot+G+ut;_t(pt,L,Pt,qt)}}}function Xt(X,ot,ct){l.push(X),l.push(ot),l.push(ct)}function ce(X,ot,ct){ft(X),ft(ot),ft(ct);let G=s.length/3,k=v.generateTopUV(n,s,G-3,G-2,G-1);xt(k[0]),xt(k[1]),xt(k[2])}function _t(X,ot,ct,G){ft(X),ft(ot),ft(G),ft(ot),ft(ct),ft(G);let k=s.length/3,et=v.generateSideWallUV(n,s,k-6,k-3,k-2,k-1);xt(et[0]),xt(et[1]),xt(et[3]),xt(et[1]),xt(et[2]),xt(et[3])}function ft(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function xt(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return P0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new cu[s.type]().fromJSON(s)),new i(n,t.options)}},I0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new yt(r,a),new yt(o,l),new yt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],y=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new yt(a,1-l),new yt(c,1-d),new yt(u,1-p),new yt(y,1-g)]:[new yt(o,1-l),new yt(h,1-d),new yt(f,1-p),new yt(m,1-g)]}};function P0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vr=class i extends Ce{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new z,u=new yt,f=new z,p=new z,y=new z,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(p)}for(let v=0;v<=e;v++){let w=n+v*h*s,M=Math.sin(w),R=Math.cos(w);for(let b=0;b<=t.length-1;b++){d.x=t[b].x*M,d.y=t[b].y,d.z=t[b].x*R,a.push(d.x,d.y,d.z),u.x=v/e,u.y=b/(t.length-1),o.push(u.x,u.y);let _=l[3*b+0]*M,S=l[3*b+1],D=l[3*b+0]*R;c.push(_,S,D)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let M=w+v*t.length,R=M,b=M+t.length,_=M+t.length+1,S=M+1;r.push(R,b,S),r.push(_,S,b)}this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("uv",new pe(o,2)),this.setAttribute("normal",new pe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ws=class i extends Yl{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Me=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let w=0;w<c;w++){let M=w*d-r;p.push(M,-v,0),y.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let w=v+c*g,M=v+c*(g+1),R=v+1+c*(g+1),b=v+1+c*g;f.push(w,M,b),f.push(M,R,b)}this.setIndex(f),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(y,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ji=class i extends Ce{constructor(t=new Dn([new yt(0,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new pe(s,3)),this.setAttribute("normal",new pe(r,3)),this.setAttribute("uv",new pe(a,2));function c(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;Ii.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];Ii.isClockWise(v)===!0&&(p[m]=v.reverse())}let y=Ii.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=y.length;m<g;m++){let v=y[m],w=v[0]+d,M=v[1]+d,R=v[2]+d;n.push(w,M,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return L0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function L0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var hn=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new z,u=new z,f=[],p=[],y=[],m=[];for(let g=0;g<=n;g++){let v=[],w=g/n,M=a+w*o,R=t*Math.cos(M),b=Math.sqrt(t*t-R*R),_=0;g===0&&a===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let D=S/e,A=s+D*r;d.x=-b*Math.cos(A),d.y=R,d.z=b*Math.sin(A),p.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(D+_,1-w),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let w=h[g][v+1],M=h[g][v],R=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&f.push(w,M,b),(g!==n-1||l<Math.PI)&&f.push(M,R,b)}this.setIndex(f),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(y,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qi=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new z,f=new z,p=new z;for(let y=0;y<=n;y++){let m=a+y/n*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,w=(s+1)*(y-1)+m,M=(s+1)*y+m;l.push(g,v,M),l.push(v,w,M)}this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(df(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(df(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function wn(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let s in n)t[s]=n[s]}return t}function df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function D0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var cp={clone:Js,merge:wn},N0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N0,this.fragmentShader=U0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=D0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new te().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new He().fromArray(s.value);break;case"m3":this.uniforms[n].value=new de().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ae().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tc=class extends ei{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ye=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},oo=class extends Ye{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var lo=class extends Ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wo,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=fc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wr=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ec=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Rr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nc=class extends Ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ou:r=t,o=2*e-n;break;case lu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ou:a=t,l=2*n-e;break;case lu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),y=p*p,m=y*p,g=-u*m+2*u*y-u*p,v=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*p+1,w=(-1-f)*m+(1.5+f)*y+.5*p,M=f*m-f*y;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+v*a[c+R]+w*a[l+R]+M*a[d+R];return r}},ic=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},sc=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rc=class extends Ts{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-e)/(s-e),y=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let y=a[c+p],m=a[l+p],g=f*u+p*2,v=d[g],w=d[g+1],M=t*u+p*2,R=h[M],b=h[M+1],_=O0(n,e,v,R,s);r[p]=hp(_,y,w,b,m)}return r}};function hp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function F0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function O0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=hp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=F0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rr(e,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rr(t.times,Array),values:Rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wl(t.settings)&&(n.settings={inTangents:Rr(t.settings.inTangents,Array),outTangents:Rr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ga:e=this.InterpolantFactoryMethodDiscrete;break;case kl:e=this.InterpolantFactoryMethodLinear;break;case Il:e=this.InterpolantFactoryMethodSmooth;break;case ru:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return le("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ga;case this.InterpolantFactoryMethodLinear:return kl;case this.InterpolantFactoryMethodSmooth:return Il;case this.InterpolantFactoryMethodBezier:return ru}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wl(this.settings)&&(ff(this.settings.inTangents,t),ff(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wl(this.settings)&&(pf(this.settings.inTangents,t),pf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){oe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Bm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Il,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let y=e[d+p];if(y!==e[u+p]||y!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ff(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=kl;var ws=class extends Xn{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Ga;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};ac.prototype.ValueTypeName="color";var oc=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};oc.prototype.ValueTypeName="number";var lc=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)On.slerpFlat(r,0,a,c-o,a,c,l);return r}},co=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Xn{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Ga;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Xn{constructor(t,e,n,s){super(t,e,n,s)}};cc.prototype.ValueTypeName="vector";var hc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},up=new hc,uc=class{constructor(t){this.manager=t!==void 0?t:up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ho=class extends Xr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},su=new Ae,mf=new z,gf=new z,uo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mf.setFromMatrixPosition(t.matrixWorld),e.position.copy(mf),gf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){su.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(su,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(su)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Al=new z,Rl=new On,Ri=new z,fo=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Al,Rl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Rl,Ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Al,Rl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Al,Rl,Ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vs=new z,_f=new yt,xf=new yt,En=class extends fo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ph*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hl*2*Math.atan(Math.tan(Ph*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,_f,xf),e.subVectors(xf,_f)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ph*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var fu=class extends uo{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},ts=class extends Xr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},po=class extends fo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pu=class extends uo{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mo=class extends Xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new pu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var go=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Cr=-90,Ir=1,qr=class extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Cr,Ir,t,e);s.layers=this.layers,this.add(s);let r=new En(Cr,Ir,t,e);r.layers=this.layers,this.add(r);let a=new En(Cr,Ir,t,e);a.layers=this.layers,this.add(a);let o=new En(Cr,Ir,t,e);o.layers=this.layers,this.add(o);let l=new En(Cr,Ir,t,e);l.layers=this.layers,this.add(l);let c=new En(Cr,Ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dc=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Vu="\\[\\]\\.:\\/",B0=new RegExp("["+Vu+"]","g"),Wu="[^"+Vu+"]",z0="[^"+Vu.replace("\\.","")+"]",k0=/((?:WC+[\/:])*)/.source.replace("WC",Wu),H0=/(WCOD+)?/.source.replace("WCOD",z0),G0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wu),V0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wu),W0=new RegExp("^"+k0+H0+G0+V0+"$"),X0=["material","materials","bones","map"],Cl=["__proto__","constructor","prototype"],mu=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(B0,"")}static parseTrackName(t){let e=W0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);X0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cl.includes(n)||Cl.includes(e.objectIndex)||Cl.includes(s)||Cl.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=mu;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var UM=new Float32Array(1);var gu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Xu(i,t,e,n){let s=q0(n);switch(e){case Nu:return i*t;case xc:return i*t/s.components*s.byteLength;case yc:return i*t/s.components*s.byteLength;case Cs:return i*t*2/s.components*s.byteLength;case vc:return i*t*2/s.components*s.byteLength;case Uu:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case Mc:return i*t*4/s.components*s.byteLength;case vo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case So:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:case Tc:return Math.max(i,16)*Math.max(t,8)/4;case Sc:case Ec:return Math.max(i,8)*Math.max(t,8)/2;case wc:case Ac:case Cc:case Ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Rc:case Eo:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qc:case Yc:case Zc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $c:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case To:case Kc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function q0(i){switch(i){case Bn:case Iu:return{byteLength:1,components:1};case $r:case Pu:case xi:return{byteLength:2,components:1};case gc:case _c:return{byteLength:2,components:4};case _i:case mc:case Mn:return{byteLength:4,components:1};case Lu:case Du:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function j0(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let y=u[f],m=u[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,y=u.length;p<y;p++){let m=u[p];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tg=`#ifdef USE_ALPHAHASH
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
#endif`,eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ng=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rg=`#ifdef USE_AOMAP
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
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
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
#endif`,lg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dg=`#ifdef USE_IRIDESCENCE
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
#endif`,fg=`#ifdef USE_BUMPMAP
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sg=`#define PI 3.141592653589793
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
} // validated`,bg=`vec3 transformedNormal = objectNormal;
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
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wg=`#ifdef USE_ANISOTROPY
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
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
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
#endif`,Jg=`uniform sampler2D dfgLUT;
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
}`,Kg=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l_=`#if defined( USE_POINTS_UV )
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
#endif`,c_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d_=`#if defined( USE_MORPHCOLORS )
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
#endif`,f_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p_=`#ifdef USE_MORPHTARGETS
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
#endif`,m_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,__=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M_=`#ifdef USE_NORMALMAP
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
#endif`,S_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O_=`float getShadowMask() {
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
}`,B_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z_=`#ifdef USE_SKINNING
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
#endif`,k_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,G_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q_=`#ifdef USE_TRANSMISSION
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
#endif`,Y_=`#ifdef USE_TRANSMISSION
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q_=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform float backgroundBlurriness;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`#include <common>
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
}`,rx=`#if DEPTH_PACKING == 3200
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
}`,ax=`#define DISTANCE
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
}`,ox=`#define DISTANCE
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`uniform float scale;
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
}`,ux=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,fx=`uniform vec3 diffuse;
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
}`,px=`#define LAMBERT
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define MATCAP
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
}`,_x=`#define MATCAP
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
}`,xx=`#define NORMAL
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
}`,yx=`#define NORMAL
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
}`,vx=`#define PHONG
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define STANDARD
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
}`,bx=`#define STANDARD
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
}`,Ex=`#define TOON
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
}`,Tx=`#define TOON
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
}`,wx=`uniform float size;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Cx=`uniform vec3 color;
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
}`,Ix=`uniform float rotation;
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
}`,Px=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Q0,alphahash_pars_fragment:tg,alphamap_fragment:eg,alphamap_pars_fragment:ng,alphatest_fragment:ig,alphatest_pars_fragment:sg,aomap_fragment:rg,aomap_pars_fragment:ag,batching_pars_vertex:og,batching_vertex:lg,begin_vertex:cg,beginnormal_vertex:hg,bsdfs:ug,iridescence_fragment:dg,bumpmap_pars_fragment:fg,clipping_planes_fragment:pg,clipping_planes_pars_fragment:mg,clipping_planes_pars_vertex:gg,clipping_planes_vertex:_g,color_fragment:xg,color_pars_fragment:yg,color_pars_vertex:vg,color_vertex:Mg,common:Sg,defaultnormal_vertex:bg,displacementmap_pars_vertex:Eg,displacementmap_vertex:Tg,emissivemap_fragment:wg,emissivemap_pars_fragment:Ag,colorspace_fragment:Rg,colorspace_pars_fragment:Cg,envmap_fragment:Ig,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Lg,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Wg,envmap_vertex:Ng,fog_vertex:Ug,fog_pars_vertex:Fg,fog_fragment:Og,fog_pars_fragment:Bg,gradientmap_pars_fragment:zg,lightmap_pars_fragment:kg,lights_lambert_fragment:Hg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Vg,lights_toon_fragment:Xg,lights_toon_pars_fragment:qg,lights_phong_fragment:Yg,lights_phong_pars_fragment:Zg,lights_physical_fragment:$g,lights_physical_pars_fragment:Jg,lights_fragment_begin:Kg,lights_fragment_maps:jg,lights_fragment_end:Qg,lightprobes_pars_fragment:t_,logdepthbuf_fragment:e_,logdepthbuf_pars_fragment:n_,logdepthbuf_pars_vertex:i_,logdepthbuf_vertex:s_,map_fragment:r_,map_pars_fragment:a_,map_particle_fragment:o_,map_particle_pars_fragment:l_,metalnessmap_fragment:c_,metalnessmap_pars_fragment:h_,morphinstance_vertex:u_,morphcolor_vertex:d_,morphnormal_vertex:f_,morphtarget_pars_vertex:p_,morphtarget_vertex:m_,normal_fragment_begin:g_,normal_fragment_maps:__,normal_pars_fragment:x_,normal_pars_vertex:y_,normal_vertex:v_,normalmap_pars_fragment:M_,clearcoat_normal_fragment_begin:S_,clearcoat_normal_fragment_maps:b_,clearcoat_pars_fragment:E_,iridescence_pars_fragment:T_,opaque_fragment:w_,packing:A_,premultiplied_alpha_fragment:R_,project_vertex:C_,dithering_fragment:I_,dithering_pars_fragment:P_,roughnessmap_fragment:L_,roughnessmap_pars_fragment:D_,shadowmap_pars_fragment:N_,shadowmap_pars_vertex:U_,shadowmap_vertex:F_,shadowmask_pars_fragment:O_,skinbase_vertex:B_,skinning_pars_vertex:z_,skinning_vertex:k_,skinnormal_vertex:H_,specularmap_fragment:G_,specularmap_pars_fragment:V_,tonemapping_fragment:W_,tonemapping_pars_fragment:X_,transmission_fragment:q_,transmission_pars_fragment:Y_,uv_pars_fragment:Z_,uv_pars_vertex:$_,uv_vertex:J_,worldpos_vertex:K_,background_vert:j_,background_frag:Q_,backgroundCube_vert:tx,backgroundCube_frag:ex,cube_vert:nx,cube_frag:ix,depth_vert:sx,depth_frag:rx,distance_vert:ax,distance_frag:ox,equirect_vert:lx,equirect_frag:cx,linedashed_vert:hx,linedashed_frag:ux,meshbasic_vert:dx,meshbasic_frag:fx,meshlambert_vert:px,meshlambert_frag:mx,meshmatcap_vert:gx,meshmatcap_frag:_x,meshnormal_vert:xx,meshnormal_frag:yx,meshphong_vert:vx,meshphong_frag:Mx,meshphysical_vert:Sx,meshphysical_frag:bx,meshtoon_vert:Ex,meshtoon_frag:Tx,points_vert:wx,points_frag:Ax,shadow_vert:Rx,shadow_frag:Cx,sprite_vert:Ix,sprite_frag:Px},Io=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ja(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xe(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:qs});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===Zs&&(e.minFilter=In),new qr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},nh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qr(1,10,null),this._boxMesh=new Ie(new xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===es||t.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=fp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ih(i,t,e){return new Io(i,{minFilter:Zs,generateMipmaps:t,type:xi,colorSpace:Va,depthBuffer:e})}function jr(i,t,e){return new ei({name:i,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:Ge,blending:qs,depthTest:!1,depthWrite:!1})}function dp(i){return jr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fp(i){return jr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Lx=256,pp=256,Dx=512,Zu=class{constructor(t){this._cubeMapGenerator=new nh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(jc(6/r),16),Lx),o=Math.min(2*a,pp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ih(a,!1,!1),n.texture.minFilter=In);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Nx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===es||t.mapping===Rs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(jc(s),pp),Dx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ih(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Nx(){return jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Wt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ki={basic:{uniforms:wn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:wn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:wn([Wt.common,Wt.specularmap,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,Wt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:wn([Wt.common,Wt.envmap,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.roughnessmap,Wt.metalnessmap,Wt.fog,Wt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:wn([Wt.common,Wt.aomap,Wt.lightmap,Wt.emissivemap,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.gradientmap,Wt.fog,Wt.lights,{emissive:{value:new te(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:wn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,Wt.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:wn([Wt.points,Wt.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:wn([Wt.common,Wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:wn([Wt.common,Wt.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:wn([Wt.common,Wt.bumpmap,Wt.normalmap,Wt.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:wn([Wt.sprite,Wt.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:wn([Wt.common,Wt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:wn([Wt.lights,Wt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};ki.physical={uniforms:wn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var th={r:0,b:0,g:0},Ux=new Ae,Np=new de;Np.set(-1,0,0,0,1,0,0,0,1);function Fx(i,t,e,n,s,r){let a=new te(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function y(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let _=b.mapping;(_===es||_===Rs||_===xo||_===yo)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(R):b=t.get(b)}return b}function m(R){let b=R.background,_=f.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(R,_));let S=R.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==S){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new Zu(i)),_.renderTarget=p.fromTexture(b,S,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(R){let b=!1,_=y(R);_===null?w(a,o):_&&_.isColor&&(w(_,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(R,b){let _=y(b);_&&_.isCubeTexture?(c===void 0&&(c=new Ie(new xe(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:Js(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Np),c.material.toneMapped=we.getTransfer(_.colorSpace)!==Ue,(h!==_||d!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ie(new Me(2,2),new ei({name:"BackgroundMaterial",uniforms:Js(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=we.getTransfer(_.colorSpace)!==Ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function w(R,b){R.getRGB(th,Gu(i)),e.buffers.color.setClear(th.r,th.g,th.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),o=b,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,w(a,o)},render:g,addToRenderList:v,dispose:M}}function Ox(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,H,F,W,Y){let Z=!1,O=d(U,W,F,H);r!==O&&(r=O,c(r.object)),Z=f(U,W,F,Y),Z&&p(U,W,F,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,M(U,H,F,W),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,H,F,W){let Y=W.wireframe===!0,Z=n[H.id];Z===void 0&&(Z={},n[H.id]=Z);let O=U.isInstancedMesh===!0?U.id:0,j=Z[O];j===void 0&&(j={},Z[O]=j);let q=j[F.id];q===void 0&&(q={},j[F.id]=q);let nt=q[Y];return nt===void 0&&(nt=u(l()),q[Y]=nt),nt}function u(U){let H=[],F=[],W=[];for(let Y=0;Y<e;Y++)H[Y]=0,F[Y]=0,W[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:F,attributeDivisors:W,object:U,attributes:{},index:null}}function f(U,H,F,W){let Y=r.attributes,Z=H.attributes,O=0,j=F.getAttributes();for(let q in j)if(j[q].location>=0){let gt=Y[q],At=Z[q];if(At===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(At=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(At=U.instanceColor)),gt===void 0||gt.attribute!==At||At&&gt.data!==At.data)return!0;O++}return r.attributesNum!==O||r.index!==W}function p(U,H,F,W){let Y={},Z=H.attributes,O=0,j=F.getAttributes();for(let q in j)if(j[q].location>=0){let gt=Z[q];gt===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(gt=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(gt=U.instanceColor));let At={};At.attribute=gt,gt&&gt.data&&(At.data=gt.data),Y[q]=At,O++}r.attributes=Y,r.attributesNum=O,r.index=W}function y(){let U=r.newAttributes;for(let H=0,F=U.length;H<F;H++)U[H]=0}function m(U){g(U,0)}function g(U,H){let F=r.newAttributes,W=r.enabledAttributes,Y=r.attributeDivisors;F[U]=1,W[U]===0&&(i.enableVertexAttribArray(U),W[U]=1),Y[U]!==H&&(i.vertexAttribDivisor(U,H),Y[U]=H)}function v(){let U=r.newAttributes,H=r.enabledAttributes;for(let F=0,W=H.length;F<W;F++)H[F]!==U[F]&&(i.disableVertexAttribArray(F),H[F]=0)}function w(U,H,F,W,Y,Z,O){O===!0?i.vertexAttribIPointer(U,H,F,Y,Z):i.vertexAttribPointer(U,H,F,W,Y,Z)}function M(U,H,F,W){y();let Y=W.attributes,Z=F.getAttributes(),O=H.defaultAttributeValues;for(let j in Z){let q=Z[j];if(q.location>=0){let nt=Y[j];if(nt===void 0&&(j==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),j==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),nt!==void 0){let gt=nt.normalized,At=nt.itemSize,Ht=t.get(nt);if(Ht===void 0)continue;let it=Ht.buffer,Tt=Ht.type,wt=Ht.bytesPerElement,Et=Tt===i.INT||Tt===i.UNSIGNED_INT||nt.gpuType===mc;if(nt.isInterleavedBufferAttribute){let Mt=nt.data,Xt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,ce=nt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let _t=0;_t<q.locationSize;_t++)g(q.location+_t,Mt.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let _t=0;_t<q.locationSize;_t++)m(q.location+_t);i.bindBuffer(i.ARRAY_BUFFER,it);for(let _t=0;_t<q.locationSize;_t++)w(q.location+_t,At/q.locationSize,Tt,gt,Xt*wt,(ce+At/q.locationSize*_t)*wt,Et)}else{if(nt.isInstancedBufferAttribute){for(let Mt=0;Mt<q.locationSize;Mt++)g(q.location+Mt,nt.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Mt=0;Mt<q.locationSize;Mt++)m(q.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let Mt=0;Mt<q.locationSize;Mt++)w(q.location+Mt,At/q.locationSize,Tt,gt,At*wt,At/q.locationSize*Mt*wt,Et)}}else if(O!==void 0){let gt=O[j];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(q.location,gt);break;case 3:i.vertexAttrib3fv(q.location,gt);break;case 4:i.vertexAttrib4fv(q.location,gt);break;default:i.vertexAttrib1fv(q.location,gt)}}}}v()}function R(){D();for(let U in n){let H=n[U];for(let F in H){let W=H[F];for(let Y in W){let Z=W[Y];for(let O in Z)h(Z[O].object),delete Z[O];delete W[Y]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let H=n[U.id];for(let F in H){let W=H[F];for(let Y in W){let Z=W[Y];for(let O in Z)h(Z[O].object),delete Z[O];delete W[Y]}}delete n[U.id]}function _(U){for(let H in n){let F=n[H];for(let W in F){let Y=F[W];if(Y[U.id]===void 0)continue;let Z=Y[U.id];for(let O in Z)h(Z[O].object),delete Z[O];delete Y[U.id]}}}function S(U){for(let H in n){let F=n[H],W=U.isInstancedMesh===!0?U.id:0,Y=F[W];if(Y!==void 0){for(let Z in Y){let O=Y[Z];for(let j in O)h(O[j].object),delete O[j];delete Y[Z]}delete F[W],Object.keys(F).length===0&&delete n[H]}}}function D(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function Bx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==qn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Bn&&_!==Mn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:R,samples:b}}function kx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fi,o=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,w=v*4,M=g.clippingState||null;l.value=M,M=h(p,u,w,f);for(let R=0;R!==w;++R)M[R]=e[R];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=f+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,M=f;w!==y;++w,M+=4)a.copy(d[w]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var mp=256,Hx=3,Gx=20,Up=256,Fp=16,Vx=3,Wx=new z,Xx=new te,Kr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Wx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Xx));let m=new qr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mp,jc(t))}_fromTexture(t,e){t.mapping===es||t.mapping===Rs?this._setSize(t.image.length===0?mp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ih(t,!1,!1),n=Math.log2(t)-Hx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ih(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qx(),this._integrationMaterial=Yx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Vx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Up*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function qx(){return jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Yx(){return jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fp}},`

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
	`)}function Zx(){return jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gx}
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
	`)}function $x(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===xo||f===yo)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let y=new Io(p.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===xo||f===yo,y=f===es||f===Rs;if(p||y){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Kr(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new Kr(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===xo?u.mapping=es:f===yo&&(u.mapping=Rs),u}function l(u){let f=0,p=6;for(let y=0;y<p;y++)u[y]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Jx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function Kx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function d(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,w=m.count>=65535?zr:Br,M=new w(Math.ceil(v/3)*6,1),R=M.array;if(y!==null){let _=y.array;g=y.version;for(let S=0,D=0;S<v;S+=3){let A=_[S+0],U=_[S+1],H=_[S+2];R[D++]=A,R[D++]=U,R[D++]=U,R[D++]=H,R[D++]=H,R[D++]=A}}else{g=m.version;for(let _=0,S=0;_<v;_+=3){let D=_+0,A=_+1,U=_+2;R[S++]=D,R[S++]=A,R[S++]=A,R[S++]=U,R[S++]=U,R[S++]=D}}M.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function u(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function jx(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=u[m];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ty(i,t,e){let n=new WeakMap,s=new He;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let D=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),y===!0&&(w=3);let M=o.attributes.position.count*w,R=1;M>t.maxTextureSize&&(R=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*R*4*d),_=new Ya(b,M,R,d);_.type=Mn,_.needsUpdate=!0;let S=w*4;for(let A=0;A<d;A++){let U=m[A],H=g[A],F=v[A],W=M*R*4*A;for(let Y=0;Y<U.count;Y++){let Z=Y*S;f===!0&&(s.fromBufferAttribute(U,Y),b[W+Z+0]=s.x,b[W+Z+1]=s.y,b[W+Z+2]=s.z,b[W+Z+3]=0),p===!0&&(s.fromBufferAttribute(H,Y),b[W+Z+4]=s.x,b[W+Z+5]=s.y,b[W+Z+6]=s.z,b[W+Z+7]=0),y===!0&&(s.fromBufferAttribute(F,Y),b[W+Z+8]=s.x,b[W+Z+9]=s.y,b[W+Z+10]=s.z,b[W+Z+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new yt(M,R)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ey(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ny={[Su]:"LINEAR_TONE_MAPPING",[bu]:"REINHARD_TONE_MAPPING",[Eu]:"CINEON_TONE_MAPPING",[_o]:"ACES_FILMIC_TONE_MAPPING",[wu]:"AGX_TONE_MAPPING",[Au]:"NEUTRAL_TONE_MAPPING",[Tu]:"CUSTOM_TONE_MAPPING"};function iy(i,t,e,n,s,r){let a=new Gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ce;h.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pe([0,2,0,0,2,0],2));let d=new tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ie(h,d),f=new po(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,v=null,w=[],M=!1,R=performance.now();this.setSize=function(b,_){a.setSize(b,_),o!==null&&o.setSize(b,_),l!==null&&l.setSize(b,_);for(let S=0;S<w.length;S++){let D=w[S];D.setSize&&D.setSize(b,_)}},this.setEffects=function(b){w=b,M=w.length>0&&w[0].isRenderPass===!0;let _=a.width,S=a.height;w.length>0&&o===null&&(o=new Gn(_,S,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(_,S,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&w.some(A=>A.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ki(_,S),r===!0&&(c.format=Bi,c.type=$s)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let A=0;A<w.length;A++){let U=w[A];U.setSize&&U.setSize(_,S),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,_){if(m||b.toneMapping===Oi&&w.length===0)return!1;if(v=_,_!==null){let S=_.width,D=_.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=Oi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let _=performance.now(),S=(_-R)/1e3;R=_;let D=a,A=o;for(let U=0;U<w.length;U++){let H=w[U];H.enabled!==!1&&(H.render(b,A,D,S),H.needsSwap!==!1&&(D=A,A=A===o?l:o))}if(p!==b.outputColorSpace||y!==b.toneMapping){p=b.outputColorSpace,y=b.toneMapping,d.defines={},we.getTransfer(p)===Ue&&(d.defines.SRGB_TRANSFER="");let U=ny[y];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(v),b.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Op=new Pn,Bp=new Ki(1,1),zp=new Ka(1),kp=new Ya,Hp=new Wl,Gp=new Ja,gp=[],_p=[],xp=new Float32Array(16),yp=new Float32Array(9),vp=new Float32Array(4);function Qr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gp[s];if(r===void 0&&(r=new Float32Array(s),gp[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rh(i,t){let e=_p[t];e===void 0&&(e=new Int32Array(t),_p[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function ly(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;vp.set(n),i.uniformMatrix2fv(this.addr,!1,vp),fn(e,n)}}function cy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;yp.set(n),i.uniformMatrix3fv(this.addr,!1,yp),fn(e,n)}}function hy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;xp.set(n),i.uniformMatrix4fv(this.addr,!1,xp),fn(e,n)}}function uy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function my(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function xy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function ah(i){return i.version===0&&(i.compareFunction=Bu,i.needsUpdate=!0),i}function yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ah(Bp):r=Op,e.setTexture2D(t||r,s)}function vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hp,s)}function My(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ah(zp):r=Gp,e.setTextureCube(t||r,s)}function Sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kp,s)}function by(i){switch(i){case 5126:return sy;case 35664:return ry;case 35665:return ay;case 35666:return oy;case 35674:return ly;case 35675:return cy;case 35676:return hy;case 5124:case 35670:return uy;case 35667:case 35671:return dy;case 35668:case 35672:return fy;case 35669:case 35673:return py;case 5125:return my;case 36294:return gy;case 36295:return _y;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return My;case 36289:case 36303:case 36311:case 36292:return Sy}}function Ey(i,t){i.uniform1fv(this.addr,t)}function Ty(i,t){let e=Qr(t,this.size,2);i.uniform2fv(this.addr,e)}function wy(i,t){let e=Qr(t,this.size,3);i.uniform3fv(this.addr,e)}function Ay(i,t){let e=Qr(t,this.size,4);i.uniform4fv(this.addr,e)}function Ry(i,t){let e=Qr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cy(i,t){let e=Qr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Iy(i,t){let e=Qr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Py(i,t){i.uniform1iv(this.addr,t)}function Ly(i,t){i.uniform2iv(this.addr,t)}function Dy(i,t){i.uniform3iv(this.addr,t)}function Ny(i,t){i.uniform4iv(this.addr,t)}function Uy(i,t){i.uniform1uiv(this.addr,t)}function Fy(i,t){i.uniform2uiv(this.addr,t)}function Oy(i,t){i.uniform3uiv(this.addr,t)}function By(i,t){i.uniform4uiv(this.addr,t)}function zy(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ah(Bp):a=Op;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ky(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hp,r[a])}function Hy(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ah(zp):a=Gp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Gy(i,t,e){let n=this.cache,s=t.length,r=rh(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kp,r[a])}function Vy(i){switch(i){case 5126:return Ey;case 35664:return Ty;case 35665:return wy;case 35666:return Ay;case 35674:return Ry;case 35675:return Cy;case 35676:return Iy;case 5124:case 35670:return Py;case 35667:case 35671:return Ly;case 35668:case 35672:return Dy;case 35669:case 35673:return Ny;case 5125:return Uy;case 36294:return Fy;case 36295:return Oy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return ky;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Gy}}var $u=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=by(e.type)}},Ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vy(e.type)}},Ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},qu=/(\w+)(\])?(\[|\.)?/g;function Mp(i,t){i.seq.push(t),i.map[t.id]=t}function Wy(i,t,e){let n=i.name,s=n.length;for(qu.lastIndex=0;;){let r=qu.exec(n),a=qu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mp(e,c===void 0?new $u(o,i,t):new Ju(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Ku(o),Mp(e,d)),e=d}}}var Jr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Wy(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Sp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Xy=37297,qy=0;function Yy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bp=new de;function Zy(i){we._getMatrix(bp,we.workingColorSpace,i);let t=`mat3( ${bp.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case Wa:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ep(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Yy(i.getShaderSource(t),o)}else return r}function $y(i,t){let e=Zy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jy={[Su]:"Linear",[bu]:"Reinhard",[Eu]:"Cineon",[_o]:"ACESFilmic",[wu]:"AgX",[Au]:"Neutral",[Tu]:"Custom"};function Ky(i,t){let e=Jy[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var eh=new z;function jy(){we.getLuminanceCoefficients(eh);let i=eh.x.toFixed(4),t=eh.y.toFixed(4),e=eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function tv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ev(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Co(i){return i!==""}function Tp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function wp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(i){return i.replace(nv,iv)}function iv(i,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ju(e)}var sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(i){return i.replace(sv,rv)}function rv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var av={[Xs]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function ov(i){return av[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lv={[Rs]:"ENVMAP_MODE_REFRACTION"};function cv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hv={[fc]:"ENVMAP_BLENDING_MULTIPLY",[kf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function uv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hv[i.combine]||"ENVMAP_BLENDING_NONE"}function dv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ov(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cv(e),d=uv(e),u=Qy(e),f=tv(r),p=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Co).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Co).join(`
`),m.length>0&&(m+=`
`)):(y=[Rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),m=[Rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?ye.tonemapping_pars_fragment:"",e.toneMapping!==Oi?Ky("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,$y("linearToOutputTexel",e.outputColorSpace),jy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Co).join(`
`)),a=ju(a),a=Tp(a,e),a=wp(a,e),o=ju(o),o=Tp(o,e),o=wp(o,e),a=Ap(a),o=Ap(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===ku?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ku?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+y+a,w=g+m+o,M=Sp(s,s.VERTEX_SHADER,v),R=Sp(s,s.FRAGMENT_SHADER,w);s.attachShader(p,M),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(A){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",H=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(R)||"",W=U.trim(),Y=H.trim(),Z=F.trim(),O=!0,j=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,R);else{let q=Ep(s,M,"vertex"),nt=Ep(s,R,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+W+`
`+q+`
`+nt)}else W!==""?le("WebGLProgram: Program Info Log:",W):(Y===""||Z==="")&&(j=!1);j&&(A.diagnostics={runnable:O,programLog:W,vertexShader:{log:Y,prefix:y},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(M),s.deleteShader(R),_=new Jr(s,p),S=ev(s,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,Xy)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qy++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=R,this}var fv=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new td(t),e.set(t,n)),n}},td=class{constructor(t){this.id=fv++,this.code=t,this.usedTimes=0}};function pv(i){return i===Cs||i===Eo||i===To}function mv(i,t,e,n,s,r){let a=new Za,o=new Qu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,D,A,U,H){let F=A.fog,W=U.geometry,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=t.get(_.envMap||Y,Z),j=u[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&le("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let nt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,gt=nt!==void 0?nt.length:0,At=0;W.morphAttributes.position!==void 0&&(At=1),W.morphAttributes.normal!==void 0&&(At=2),W.morphAttributes.color!==void 0&&(At=3);let Ht,it,Tt,wt;if(j){let zt=ki[j];Ht=zt.vertexShader,it=zt.fragmentShader}else{Ht=_.vertexShader,it=_.fragmentShader;let zt=o.getVertexShaderStage(_),me=o.getFragmentShaderStage(_);o.update(_,zt,me),Tt=zt.id,wt=me.id}let Et=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Xt=U.isInstancedMesh===!0,ce=U.isBatchedMesh===!0,_t=!!_.map,ft=!!_.matcap,xt=!!O,X=xt&&O.isPMREMTexture===!0,ot=!!_.aoMap,ct=!!_.lightMap,G=!!_.bumpMap&&_.wireframe===!1,k=!!_.normalMap,et=!!_.displacementMap,$=!!_.emissiveMap,tt=!!_.metalnessMap,ut=!!_.roughnessMap,pt=_.anisotropy>0,L=_.clearcoat>0,Pt=_.diffuseRoughness>0,qt=_.dispersion>0,Gt=_.retroreflectivity>0,lt=_.iridescence>0,se=_.sheen>0,$t=_.transmission>0,ee=pt&&!!_.anisotropyMap,C=L&&!!_.clearcoatMap,E=L&&!!_.clearcoatNormalMap,J=L&&!!_.clearcoatRoughnessMap,St=Pt&&!!_.diffuseRoughnessMap,mt=lt&&!!_.iridescenceMap,Lt=lt&&!!_.iridescenceThicknessMap,Ut=se&&!!_.sheenColorMap,ht=se&&!!_.sheenRoughnessMap,dt=!!_.specularMap,Dt=!!_.specularColorMap,Jt=!!_.specularIntensityMap,B=$t&&!!_.transmissionMap,at=$t&&!!_.thicknessMap,vt=!!_.gradientMap,Ct=!!_.alphaMap,Bt=_.alphaTest>0,kt=!!_.alphaHash,re=!!_.extensions,bt=Oi;_.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(bt=i.toneMapping);let ue=X?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Qt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Ht,fragmentShader:it,defines:_.defines,customVertexShaderID:Tt,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:ce,batchingColor:ce&&U._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&U.instanceColor!==null,instancingMorph:Xt&&U.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:_t,matcap:ft,envMap:xt,envMapMode:xt&&O.mapping,envMapPMREM:X,envMapMaxLod:X?ue.length-1:null,envMapSize:X?ue[0].width:null,aoMap:ot,lightMap:ct,bumpMap:G,normalMap:k,displacementMap:et,emissiveMap:$,normalMapObjectSpace:k&&_.normalMapType===Wf,normalMapTangentSpace:k&&_.normalMapType===wo,packedNormalMap:k&&_.normalMapType===wo&&pv(_.normalMap.format),metalnessMap:tt,roughnessMap:ut,anisotropy:pt,anisotropyMap:ee,clearcoat:L,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:J,diffuseRoughness:Pt,diffuseRoughnessMap:St,dispersion:qt,retroreflection:Gt,iridescence:lt,iridescenceMap:mt,iridescenceThicknessMap:Lt,sheen:se,sheenColorMap:Ut,sheenRoughnessMap:ht,specularMap:dt,specularColorMap:Dt,specularIntensityMap:Jt,transmission:$t,transmissionMap:B,thicknessMap:at,gradientMap:vt,opaque:_.transparent===!1&&_.blending===Zr&&_.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Bt,alphaHash:kt,combine:_.combine,mapUv:_t&&f(_.map.channel),aoMapUv:ot&&f(_.aoMap.channel),lightMapUv:ct&&f(_.lightMap.channel),bumpMapUv:G&&f(_.bumpMap.channel),normalMapUv:k&&f(_.normalMap.channel),displacementMapUv:et&&f(_.displacementMap.channel),emissiveMapUv:$&&f(_.emissiveMap.channel),metalnessMapUv:tt&&f(_.metalnessMap.channel),roughnessMapUv:ut&&f(_.roughnessMap.channel),anisotropyMapUv:ee&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ht&&f(_.sheenRoughnessMap.channel),specularMapUv:dt&&f(_.specularMap.channel),specularColorMapUv:Dt&&f(_.specularColorMap.channel),specularIntensityMapUv:Jt&&f(_.specularIntensityMap.channel),transmissionMapUv:B&&f(_.transmissionMap.channel),thicknessMapUv:at&&f(_.thicknessMap.channel),alphaMapUv:Ct&&f(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(k||pt),vertexNormals:!!W.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(_t||Ct),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||W.attributes.normal===void 0&&k===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:At,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:_t&&_.map.isVideoTexture===!0&&we.getTransfer(_.map.colorSpace)===Ue,decodeVideoTextureEmissive:$&&_.emissiveMap.isVideoTexture===!0&&we.getTransfer(_.emissiveMap.colorSpace)===Ue,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===je,flipSided:_.side===Ge,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:re&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&_.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function y(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)S.push(D),S.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let S=u[_.type],D;if(S){let A=ki[S];D=cp.clone(A.uniforms)}else D=_.uniforms;return D}function w(_,S){let D=h.get(S);return D!==void 0?++D.usedTimes:(D=new dv(i,S,_,s),c.push(D),h.set(S,D)),D}function M(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:b}}function gv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ip(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,y,m,g){let v=i[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:g},i[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=a(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,f,p,y,m,g,v){v.reversedDepth===!0&&(m=-m);let w=o(u,f,p,y,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(u,f,p,y,m,g){let v=o(u,f,p,y,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||_v),n.length>1&&n.sort(f||Cp),s.length>1&&s.sort(f||Cp)}function d(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function xv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Ip,i.set(n,[a])):s>=r.length?(a=new Ip,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new te};break;case"SpotLight":e={position:new z,direction:new z,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new te,groundColor:new te};break;case"RectAreaLight":e={color:new te,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function vv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mv=0;function Sv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bv(i){let t=new yv,e=vv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Ae,a=new Ae;function o(c){let h=0,d=0,u=0,f=0,p=0,y=0,m=0,g=0,v=0,w=0,M=0,R=0,b=0,_=0,S=0,D=0;c.sort(Sv);for(let U=0,H=c.length;U<H;U++){let F=c[U],W=F.color,Y=F.intensity,Z=F.distance,O=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Cs?O=F.shadow.map.texture:O=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=W.r*Y,d+=W.g*Y,u+=W.b*Y;else if(F.isSunLight){let j=t.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let q=F.shadow,nt=e.get(F);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=nt,n.sunShadowMap[p]=O;let gt=q.getViewportCount();for(let At=0;At<gt;At++)n.sunShadowMatrix[y+At]=q.getMatrix(At),n.sunShadowCascade[y+At]=q._cascadeData[At];y+=gt,p++}n.sun[f]=j,f++}else if(F.isDirectionalLight){let j=t.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let q=F.shadow,nt=e.get(F);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize=q.mapSize,n.directionalShadow[m]=nt,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=F.shadow.matrix,R++}n.directional[m]=j,m++}else if(F.isSpotLight){let j=t.get(F);j.position.setFromMatrixPosition(F.matrixWorld),j.color.copy(W).multiplyScalar(Y),j.distance=Z,j.coneCos=Math.cos(F.angle),j.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),j.decay=F.decay,n.spot[v]=j;let q=F.shadow;if(F.map&&(n.spotLightMap[S]=F.map,S++,q.updateMatrices(F),F.castShadow&&D++),n.spotLightMatrix[v]=q.matrix,F.castShadow){let nt=e.get(F);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize=q.mapSize,n.spotShadow[v]=nt,n.spotShadowMap[v]=O,_++}v++}else if(F.isRectAreaLight){let j=t.get(F);j.color.copy(W).multiplyScalar(Y),j.halfWidth.set(F.width*.5,0,0),j.halfHeight.set(0,F.height*.5,0),n.rectArea[w]=j,w++}else if(F.isPointLight){let j=t.get(F);if(j.color.copy(F.color).multiplyScalar(F.intensity),j.distance=F.distance,j.decay=F.decay,F.castShadow){let q=F.shadow,nt=e.get(F);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize=q.mapSize,nt.shadowCameraNear=q.camera.near,nt.shadowCameraFar=q.camera.far,n.pointShadow[g]=nt,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=F.shadow.matrix,b++}n.point[g]=j,g++}else if(F.isHemisphereLight){let j=t.get(F);j.skyColor.copy(F.color).multiplyScalar(Y),j.groundColor.copy(F.groundColor).multiplyScalar(Y),n.hemi[M]=j,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Wt.LTC_FLOAT_1,n.rectAreaLTC2=Wt.LTC_FLOAT_2):(n.rectAreaLTC1=Wt.LTC_HALF_1,n.rectAreaLTC2=Wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let A=n.hash;(A.sunLength!==f||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==w||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==R||A.numPointShadows!==b||A.numSpotShadows!==_||A.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-D,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=D,A.sunLength=f,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=w,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=R,A.numPointShadows=b,A.numSpotShadows=_,A.numSpotMaps=S,n.version=Mv++)}function l(c,h){let d=0,u=0,f=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let M=c[v];if(M.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),u++}else if(M.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Pp(i){let t=new bv(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ev(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Pp(i),t.set(s,[o])):r>=a.length?(o=new Pp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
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
}`,Av=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Rv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Lp=new Ae,Ro=new z,Yu=new z;function Cv(i,t,e){let n=new Es,s=new yt,r=new yt,a=new He,o=new Wr,l=new ec,c={},h=e.maxTextureSize,d={[ni]:Ge,[Ge]:ni,[je]:je},u=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Tv,fragmentShader:wv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ce;p.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ie(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let g=this.type;this.render=function(b,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Mf&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let D=i.getRenderTarget(),A=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),H=i.state;H.setBlending(qs),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=g!==this.type;F&&_.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(Y=>Y.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,Y=b.length;W<Y;W++){let Z=b[W],O=Z.shadow;if(O===void 0){le("WebGLShadowMap:",Z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let j=O.getFrameExtents();s.multiply(j),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,O.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=q,O.map===null||F===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Yr){if(Z.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Gn(s.x,s.y,{format:Cs,type:xi,minFilter:In,magFilter:In,generateMipmaps:!1}),O.map.texture.name=Z.name+".shadowMap",O.map.depthTexture=new Ki(s.x,s.y,Mn),O.map.depthTexture.name=Z.name+".shadowMapDepth",O.map.depthTexture.format=Pi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ke,O.map.depthTexture.magFilter=Ke}else Z.isPointLight?(O.map=new Io(s.x),O.map.depthTexture=new Ka(s.x,_i)):(O.map=new Gn(s.x,s.y),O.map.depthTexture=new Ki(s.x,s.y,_i)),O.map.depthTexture.name=Z.name+".shadowMap",O.map.depthTexture.format=Pi,this.type===Xs?(O.map.depthTexture.compareFunction=q?Ou:Fu,O.map.depthTexture.minFilter=In,O.map.depthTexture.magFilter=In):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ke,O.map.depthTexture.magFilter=Ke);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let nt=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();Z.isPointLight!==!0&&O.updateMatrices(Z,S);let gt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let At=0;At<nt;At++){let Ht=O.getCamera(At);if(Z.isPointLight){let it=O.camera,Tt=O.matrix,wt=Z.distance||it.far;wt!==it.far&&(it.far=wt,it.updateProjectionMatrix()),Ro.setFromMatrixPosition(Z.matrixWorld),it.position.copy(Ro),Yu.copy(it.position),Yu.add(Av[At]),it.up.copy(Rv[At]),it.lookAt(Yu),it.updateMatrixWorld(),Tt.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Lp.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Lp,it.coordinateSystem,it.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,At),i.clear();else{At===0&&(i.setRenderTarget(O.map),i.clear());let it=O.getViewport(At);a.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),H.viewport(a)}n=O.getFrustum(At),M(_,S,Ht,Z,gt,this.type)}O.isPointLightShadow!==!0&&this.type===Yr&&v(O,S),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(D,A,U)};function v(b,_){let S=t.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Gn(s.x,s.y,{format:Cs,type:xi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(_,null,S,f,y,null)}function w(b,_,S,D){let A=null,U=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)A=U;else if(A=S.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=A.uuid,F=_.uuid,W=c[H];W===void 0&&(W={},c[H]=W);let Y=W[F];Y===void 0&&(Y=A.clone(),W[F]=Y,_.addEventListener("dispose",R)),A=Y}if(A.visible=_.visible,A.wireframe=_.wireframe,D===Yr?A.side=_.shadowSide!==null?_.shadowSide:_.side:A.side=_.shadowSide!==null?_.shadowSide:d[_.side],A.alphaMap=_.alphaMap,A.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,A.map=_.map,A.clipShadows=_.clipShadows,A.clippingPlanes=_.clippingPlanes,A.clipIntersection=_.clipIntersection,A.displacementMap=_.displacementMap,A.displacementScale=_.displacementScale,A.displacementBias=_.displacementBias,A.wireframeLinewidth=_.wireframeLinewidth,A.linewidth=_.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let H=i.properties.get(A);H.light=S}return A}function M(b,_,S,D,A,U){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===Yr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let W=t.update(b),Y=b.material;if(Array.isArray(Y)){let Z=W.groups;for(let O=0,j=Z.length;O<j;O++){let q=Z[O],nt=Y[q.materialIndex];if(nt&&nt.visible){let gt=w(b,nt,D,U);b.onBeforeShadow(i,b,_,S,W,gt,q),i.renderBufferDirect(S,null,W,gt,b,q),b.onAfterShadow(i,b,_,S,W,gt,q)}}}else if(Y.visible){let Z=w(b,Y,D,U);b.onBeforeShadow(i,b,_,S,W,Z,null),i.renderBufferDirect(S,null,W,Z,b,null),b.onAfterShadow(i,b,_,S,W,Z,null)}}let F=b.children;for(let W=0,Y=F.length;W<Y;W++)M(F[W],_,S,D,A,U)}function R(b){b.target.removeEventListener("dispose",R);for(let S in c){let D=c[S],A=b.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}function Iv(i,t){function e(){let B=!1,at=new He,vt=null,Ct=new He(0,0,0,0);return{setMask:function(Bt){vt!==Bt&&!B&&(i.colorMask(Bt,Bt,Bt,Bt),vt=Bt)},setLocked:function(Bt){B=Bt},setClear:function(Bt,kt,re,bt,ue){ue===!0&&(Bt*=bt,kt*=bt,re*=bt),at.set(Bt,kt,re,bt),Ct.equals(at)===!1&&(i.clearColor(Bt,kt,re,bt),Ct.copy(at))},reset:function(){B=!1,vt=null,Ct.set(-1,0,0,0)}}}function n(){let B=!1,at=!1,vt=null,Ct=null,Bt=null;return{setReversed:function(kt){if(at!==kt){let re=t.get("EXT_clip_control");kt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),at=kt;let bt=Bt;Bt=null,this.setClear(bt)}},getReversed:function(){return at},setTest:function(kt){kt?Mt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(kt){vt!==kt&&!B&&(i.depthMask(kt),vt=kt)},setFunc:function(kt){if(at&&(kt=tp[kt]),Ct!==kt){switch(kt){case Ll:i.depthFunc(i.NEVER);break;case Dl:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case Ul:i.depthFunc(i.EQUAL);break;case Fl:i.depthFunc(i.GEQUAL);break;case Ol:i.depthFunc(i.GREATER);break;case Bl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=kt}},setLocked:function(kt){B=kt},setClear:function(kt){Bt!==kt&&(Bt=kt,at&&(kt=1-kt),i.clearDepth(kt))},reset:function(){B=!1,vt=null,Ct=null,Bt=null,at=!1}}}function s(){let B=!1,at=null,vt=null,Ct=null,Bt=null,kt=null,re=null,bt=null,ue=null;return{setTest:function(Qt){B||(Qt?Mt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Qt){at!==Qt&&!B&&(i.stencilMask(Qt),at=Qt)},setFunc:function(Qt,zt,me){(vt!==Qt||Ct!==zt||Bt!==me)&&(i.stencilFunc(Qt,zt,me),vt=Qt,Ct=zt,Bt=me)},setOp:function(Qt,zt,me){(kt!==Qt||re!==zt||bt!==me)&&(i.stencilOp(Qt,zt,me),kt=Qt,re=zt,bt=me)},setLocked:function(Qt){B=Qt},setClear:function(Qt){ue!==Qt&&(i.clearStencil(Qt),ue=Qt)},reset:function(){B=!1,at=null,vt=null,Ct=null,Bt=null,kt=null,re=null,bt=null,ue=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],y=null,m=!1,g=null,v=null,w=null,M=null,R=null,b=null,_=null,S=new te(0,0,0),D=0,A=!1,U=null,H=null,F=null,W=null,Y=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,j=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=j>=2);let nt=null,gt={},At=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),it=new He().fromArray(At),Tt=new He().fromArray(Ht);function wt(B,at,vt,Ct){let Bt=new Uint8Array(4),kt=i.createTexture();i.bindTexture(B,kt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<vt;re++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(at+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return kt}let Et={};Et[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),a.setFunc(Lr),k(!1),et(_u),Mt(i.CULL_FACE),ct(qs);function Mt(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Xt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function ce(B,at){return B===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===at&&u[i.READ_FRAMEBUFFER]===at?!1:(i.bindFramebuffer(i.FRAMEBUFFER,at),u[i.DRAW_FRAMEBUFFER]=at,u[i.READ_FRAMEBUFFER]=at,!0):u[B]===at?!1:(i.bindFramebuffer(B,at),u[B]=at,!0)}function _t(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),u[B]||null}function ft(B,at){let vt=p,Ct=!1;if(B){vt=f.get(at),vt===void 0&&(vt=[],f.set(at,vt));let Bt=B.textures;if(vt.length!==Bt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,re=Bt.length;kt<re;kt++)vt[kt]=i.COLOR_ATTACHMENT0+kt;vt.length=Bt.length,Ct=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(vt)}function xt(B){return y!==B?(i.useProgram(B),y=B,!0):!1}let X={[Ys]:i.FUNC_ADD,[bf]:i.FUNC_SUBTRACT,[Ef]:i.FUNC_REVERSE_SUBTRACT};X[Tf]=i.MIN,X[wf]=i.MAX;let ot={[Af]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[vu]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Df]:i.DST_COLOR,[Pf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[Mu]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Lf]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[zf]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(B,at,vt,Ct,Bt,kt,re,bt,ue,Qt){if(B===qs){m===!0&&(Xt(i.BLEND),m=!1);return}if(m===!1&&(Mt(i.BLEND),m=!0),B!==Sf){if(B!==g||Qt!==A){if((v!==Ys||R!==Ys)&&(i.blendEquation(i.FUNC_ADD),v=Ys,R=Ys),Qt)switch(B){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFunc(i.ONE,i.ONE);break;case xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",B);break}else switch(B){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xu:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yu:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",B);break}w=null,M=null,b=null,_=null,S.set(0,0,0),D=0,g=B,A=Qt}return}Bt=Bt||at,kt=kt||vt,re=re||Ct,(at!==v||Bt!==R)&&(i.blendEquationSeparate(X[at],X[Bt]),v=at,R=Bt),(vt!==w||Ct!==M||kt!==b||re!==_)&&(i.blendFuncSeparate(ot[vt],ot[Ct],ot[kt],ot[re]),w=vt,M=Ct,b=kt,_=re),(bt.equals(S)===!1||ue!==D)&&(i.blendColor(bt.r,bt.g,bt.b,ue),S.copy(bt),D=ue),g=B,A=!1}function G(B,at){B.side===je?Xt(i.CULL_FACE):Mt(i.CULL_FACE);let vt=B.side===Ge;at&&(vt=!vt),k(vt),B.blending===Zr&&B.transparent===!1?ct(qs):ct(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ct=B.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),tt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function k(B){U!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),U=B)}function et(B){B!==yf?(Mt(i.CULL_FACE),B!==H&&(B===_u?i.cullFace(i.BACK):B===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),H=B}function $(B){B!==F&&(O&&i.lineWidth(B),F=B)}function tt(B,at,vt){B?(Mt(i.POLYGON_OFFSET_FILL),(W!==at||Y!==vt)&&(W=at,Y=vt,a.getReversed()&&(at=-at,vt=-vt),i.polygonOffset(at,vt))):Xt(i.POLYGON_OFFSET_FILL)}function ut(B){B?Mt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function pt(B){B===void 0&&(B=i.TEXTURE0+Z-1),nt!==B&&(i.activeTexture(B),nt=B)}function L(B,at,vt){vt===void 0&&(nt===null?vt=i.TEXTURE0+Z-1:vt=nt);let Ct=gt[vt];Ct===void 0&&(Ct={type:void 0,texture:void 0},gt[vt]=Ct),(Ct.type!==B||Ct.texture!==at)&&(nt!==vt&&(i.activeTexture(vt),nt=vt),i.bindTexture(B,at||Et[B]),Ct.type=B,Ct.texture=at)}function Pt(){let B=gt[nt];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function qt(){try{i.compressedTexImage2D(...arguments)}catch(B){oe("WebGLState:",B)}}function Gt(){try{i.compressedTexImage3D(...arguments)}catch(B){oe("WebGLState:",B)}}function lt(){try{i.texSubImage2D(...arguments)}catch(B){oe("WebGLState:",B)}}function se(){try{i.texSubImage3D(...arguments)}catch(B){oe("WebGLState:",B)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(B){oe("WebGLState:",B)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(B){oe("WebGLState:",B)}}function C(){try{i.texStorage2D(...arguments)}catch(B){oe("WebGLState:",B)}}function E(){try{i.texStorage3D(...arguments)}catch(B){oe("WebGLState:",B)}}function J(){try{i.texImage2D(...arguments)}catch(B){oe("WebGLState:",B)}}function St(){try{i.texImage3D(...arguments)}catch(B){oe("WebGLState:",B)}}function mt(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function Lt(B,at){d[B]!==at&&(i.pixelStorei(B,at),d[B]=at)}function Ut(B){it.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),it.copy(B))}function ht(B){Tt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Tt.copy(B))}function dt(B,at){let vt=c.get(at);vt===void 0&&(vt=new WeakMap,c.set(at,vt));let Ct=vt.get(B);Ct===void 0&&(Ct=i.getUniformBlockIndex(at,B.name),i.uniformBlockBinding(at,Ct,Ct),vt.set(B,Ct))}function Dt(B,at,vt){let Bt=c.get(at).get(B);l[Bt]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Bt,vt),l[Bt]=vt)}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},nt=null,gt={},u={},l={},f=new WeakMap,p=[],y=null,m=!1,g=null,v=null,w=null,M=null,R=null,b=null,_=null,S=new te(0,0,0),D=0,A=!1,U=null,H=null,F=null,W=null,Y=null,it.set(0,0,i.canvas.width,i.canvas.height),Tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Mt,disable:Xt,bindFramebuffer:ce,getBoundFramebuffer:_t,drawBuffers:ft,useProgram:xt,setBlending:ct,setMaterial:G,setFlipSided:k,setCullFace:et,setLineWidth:$,setPolygonOffset:tt,setScissorTest:ut,activeTexture:pt,bindTexture:L,unbindTexture:Pt,compressedTexImage2D:qt,compressedTexImage3D:Gt,texImage2D:J,texImage3D:St,pixelStorei:Lt,getParameter:mt,updateUBOMapping:dt,uniformBlockBinding:Dt,texStorage2D:C,texStorage3D:E,texSubImage2D:lt,texSubImage3D:se,compressedTexSubImage2D:$t,compressedTexSubImage3D:ee,scissor:Ut,viewport:ht,reset:Jt}}function Pv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,y=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return m?new OffscreenCanvas(C,E):Xa("canvas")}function v(C,E,J){let St=1,mt=ee(C);if((mt.width>J||mt.height>J)&&(St=J/Math.max(mt.width,mt.height)),St<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Lt=Math.floor(St*mt.width),Ut=Math.floor(St*mt.height);u===void 0&&(u=g(Lt,Ut));let ht=E?g(Lt,Ut):u;return ht.width=Lt,ht.height=Ut,ht.getContext("2d").drawImage(C,0,0,Lt,Ut),le("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Lt+"x"+Ut+")."),ht}else return"data"in C&&le("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),C;return C}function w(C){return C.type===Mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,E,J,St,mt,Lt=!1){if(C!==null){if(i[C]!==void 0)return i[C];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ut;St&&(Ut=t.get("EXT_texture_norm16"),Ut||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=E;if(E===i.RED&&(J===i.FLOAT&&(ht=i.R32F),J===i.HALF_FLOAT&&(ht=i.R16F),J===i.UNSIGNED_BYTE&&(ht=i.R8),J===i.UNSIGNED_SHORT&&Ut&&(ht=Ut.R16_EXT),J===i.SHORT&&Ut&&(ht=Ut.R16_SNORM_EXT)),E===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ht=i.R8UI),J===i.UNSIGNED_SHORT&&(ht=i.R16UI),J===i.UNSIGNED_INT&&(ht=i.R32UI),J===i.BYTE&&(ht=i.R8I),J===i.SHORT&&(ht=i.R16I),J===i.INT&&(ht=i.R32I)),E===i.RG&&(J===i.FLOAT&&(ht=i.RG32F),J===i.HALF_FLOAT&&(ht=i.RG16F),J===i.UNSIGNED_BYTE&&(ht=i.RG8),J===i.UNSIGNED_SHORT&&Ut&&(ht=Ut.RG16_EXT),J===i.SHORT&&Ut&&(ht=Ut.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ht=i.RG8UI),J===i.UNSIGNED_SHORT&&(ht=i.RG16UI),J===i.UNSIGNED_INT&&(ht=i.RG32UI),J===i.BYTE&&(ht=i.RG8I),J===i.SHORT&&(ht=i.RG16I),J===i.INT&&(ht=i.RG32I)),E===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),J===i.UNSIGNED_INT&&(ht=i.RGB32UI),J===i.BYTE&&(ht=i.RGB8I),J===i.SHORT&&(ht=i.RGB16I),J===i.INT&&(ht=i.RGB32I)),E===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),J===i.UNSIGNED_INT&&(ht=i.RGBA32UI),J===i.BYTE&&(ht=i.RGBA8I),J===i.SHORT&&(ht=i.RGBA16I),J===i.INT&&(ht=i.RGBA32I)),E===i.RGB&&(J===i.UNSIGNED_SHORT&&Ut&&(ht=Ut.RGB16_EXT),J===i.SHORT&&Ut&&(ht=Ut.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),E===i.RGBA){let dt=Lt?Wa:we.getTransfer(mt);J===i.FLOAT&&(ht=i.RGBA32F),J===i.HALF_FLOAT&&(ht=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ht=dt===Ue?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ut&&(ht=Ut.RGBA16_EXT),J===i.SHORT&&Ut&&(ht=Ut.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function _(C,E){let J;return C?E===null||E===_i||E===$s?J=i.DEPTH24_STENCIL8:E===Mn?J=i.DEPTH32F_STENCIL8:E===$r&&(J=i.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===_i||E===$s?J=i.DEPTH_COMPONENT24:E===Mn?J=i.DEPTH_COMPONENT32F:E===$r&&(J=i.DEPTH_COMPONENT16),J}function S(C,E){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ke&&C.minFilter!==In?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function D(C){let E=new WeakRef(C);n.get(C).__ref=E,p.add(E),y.register(C,E,E)}function A(C){let E=n.get(C).__ref;E!==void 0&&(p.delete(E),y.unregister(E))}function U(C){F(C.target)}function H(C){W(C.target)}function F(C){C.removeEventListener("dispose",U),A(C),Z(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function W(C){C.removeEventListener("dispose",H),A(C),j(C)}function Y(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?W(E):F(E))}p.clear(),d.clear()}function Z(C){let E=n.get(C);if(E.__webglInit===void 0)return;let J=C.source,St=f.get(J);if(St){let mt=St[E.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&O(C),Object.keys(St).length===0&&f.delete(J)}n.remove(C)}function O(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let J=C.source,St=f.get(J);delete St[E.__cacheKey],a.memory.textures--}function j(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let J=C.depthTexture;if(J&&J.renderTarget===C&&F(J),C.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(E.__webglFramebuffer[mt]))for(let Lt=0;Lt<E.__webglFramebuffer[mt].length;Lt++)i.deleteFramebuffer(E.__webglFramebuffer[mt][Lt]);else i.deleteFramebuffer(E.__webglFramebuffer[mt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[mt])}else{if(Array.isArray(E.__webglFramebuffer))for(let mt=0;mt<E.__webglFramebuffer.length;mt++)i.deleteFramebuffer(E.__webglFramebuffer[mt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let mt=0;mt<E.__webglColorRenderbuffer.length;mt++)E.__webglColorRenderbuffer[mt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[mt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let St=C.textures;for(let mt=0,Lt=St.length;mt<Lt;mt++){let Ut=n.get(St[mt]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),a.memory.textures--),n.remove(St[mt])}n.remove(C)}let q=0;function nt(){q=0}function gt(){return q}function At(C){q=C}function Ht(){let C=q;return C>=s.maxTextures&&le("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,C}function it(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function Tt(C,E){let J=n.get(C);if(C.isVideoTexture&&se(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&J.__version!==C.version){let St=C.image;if(St===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(J,C,E);return}}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+E)}function wt(C,E){let J=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){ct(J,C,E);return}else C.isExternalTexture&&(J.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+E)}function Et(C,E){let J=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){ct(J,C,E);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+E)}function Mt(C,E){let J=n.get(C);if(C.version>0&&J.__version!==C.version){G(J,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+E)}let Xt={[Fn]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[zl]:i.MIRRORED_REPEAT},ce={[Ke]:i.NEAREST,[pc]:i.NEAREST_MIPMAP_NEAREST,[Cu]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[Gf]:i.LINEAR_MIPMAP_NEAREST,[Zs]:i.LINEAR_MIPMAP_LINEAR},_t={[qf]:i.NEVER,[Bu]:i.ALWAYS,[Yf]:i.LESS,[Fu]:i.LEQUAL,[Zf]:i.EQUAL,[Ou]:i.GEQUAL,[$f]:i.GREATER,[Jf]:i.NOTEQUAL};function ft(C,E){let J=E.magFilter,St=E.minFilter;if(E.type===Mn&&E.format!==Pi&&E.format!==Bi&&t.has("OES_texture_float_linear")===!1&&((J!==Ke||St!==Ke&&St!==pc)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Ke,St=St!==Ke&&St!==In&&E.mipmaps.length>0?pc:Ke),i.texParameteri(C,i.TEXTURE_WRAP_S,Xt[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Xt[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Xt[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ce[J]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ce[St]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,_t[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ke||E.minFilter!==Cu&&E.minFilter!==Zs||E.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function xt(C,E){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",U),D(E));let St=E.source,mt=f.get(St);mt===void 0&&(mt={},f.set(St,mt));let Lt=it(E);if(Lt!==C.__cacheKey){mt[Lt]===void 0&&(mt[Lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),mt[Lt].usedTimes++;let Ut=mt[C.__cacheKey];Ut!==void 0&&(mt[C.__cacheKey].usedTimes--,Ut.usedTimes===0&&O(E)),C.__cacheKey=Lt,C.__webglTexture=mt[Lt].texture}return J}function X(C,E,J){return Math.floor(Math.floor(C/J)/E)}function ot(C,E,J,St){let Lt=C.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,J,St,E.data);else{Lt.sort((Jt,B)=>Jt.start-B.start);let Ut=0;for(let Jt=1;Jt<Lt.length;Jt++){let B=Lt[Ut],at=Lt[Jt],vt=B.start+B.count,Ct=X(at.start,E.width,4),Bt=X(B.start,E.width,4);at.start<=vt+1&&Ct===Bt&&X(at.start+at.count-1,E.width,4)===Ct?B.count=Math.max(B.count,at.start+at.count-B.start):(++Ut,Lt[Ut]=at)}Lt.length=Ut+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),Dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Jt=0,B=Lt.length;Jt<B;Jt++){let at=Lt[Jt],vt=Math.floor(at.start/4),Ct=Math.ceil(at.count/4),Bt=vt%E.width,kt=Math.floor(vt/E.width),re=Ct,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(i.TEXTURE_2D,0,Bt,kt,re,bt,J,St,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function ct(C,E,J){let St=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(St=i.TEXTURE_3D);let mt=xt(C,E),Lt=E.source;e.bindTexture(St,C.__webglTexture,i.TEXTURE0+J);let Ut=n.get(Lt);if(Lt.version!==Ut.__version||mt===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let bt=we.getPrimaries(we.workingColorSpace),ue=E.colorSpace===yi?null:we.getPrimaries(E.colorSpace),Qt=E.colorSpace===yi||bt===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let dt=v(E.image,!1,s.maxTextureSize);dt=$t(E,dt);let Dt=r.convert(E.format,E.colorSpace),Jt=r.convert(E.type),B=b(E.internalFormat,Dt,Jt,E.normalized,E.colorSpace,E.isVideoTexture);ft(St,E);let at,vt=E.mipmaps,Ct=E.isVideoTexture!==!0,Bt=Ut.__version===void 0||mt===!0,kt=Lt.dataReady,re=S(E,dt);if(E.isDepthTexture)B=_(E.format===Bi,E.type),Bt&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,B,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,B,dt.width,dt.height,0,Dt,Jt,null));else if(E.isDataTexture)if(vt.length>0){Ct&&Bt&&e.texStorage2D(i.TEXTURE_2D,re,B,vt[0].width,vt[0].height);for(let bt=0,ue=vt.length;bt<ue;bt++)at=vt[bt],Ct?kt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,at.width,at.height,Dt,Jt,at.data):e.texImage2D(i.TEXTURE_2D,bt,B,at.width,at.height,0,Dt,Jt,at.data);E.generateMipmaps=!1}else Ct?(Bt&&e.texStorage2D(i.TEXTURE_2D,re,B,dt.width,dt.height),kt&&ot(E,dt,Dt,Jt)):e.texImage2D(i.TEXTURE_2D,0,B,dt.width,dt.height,0,Dt,Jt,dt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ct&&Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,B,vt[0].width,vt[0].height,dt.depth);for(let bt=0,ue=vt.length;bt<ue;bt++)if(at=vt[bt],E.format!==qn)if(Dt!==null)if(Ct){if(kt)if(E.layerUpdates.size>0){let Qt=Xu(at.width,at.height,E.format,E.type);for(let zt of E.layerUpdates){let me=at.data.subarray(zt*Qt/at.data.BYTES_PER_ELEMENT,(zt+1)*Qt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,zt,at.width,at.height,1,Dt,me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,at.width,at.height,dt.depth,Dt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,B,at.width,at.height,dt.depth,0,at.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,at.width,at.height,dt.depth,Dt,Jt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,B,at.width,at.height,dt.depth,0,Dt,Jt,at.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ct&&Bt&&e.texStorage2D(i.TEXTURE_2D,re,B,vt[0].width,vt[0].height);for(let bt=0,ue=vt.length;bt<ue;bt++)at=vt[bt],E.format!==qn?Dt!==null?Ct?kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,at.width,at.height,Dt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,B,at.width,at.height,0,at.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?kt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,at.width,at.height,Dt,Jt,at.data):e.texImage2D(i.TEXTURE_2D,bt,B,at.width,at.height,0,Dt,Jt,at.data)}else if(E.isDataArrayTexture)if(Ct){if(Bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,B,dt.width,dt.height,dt.depth),kt)if(E.layerUpdates.size>0){let bt=Xu(dt.width,dt.height,E.format,E.type);for(let ue of E.layerUpdates){let Qt=dt.data.subarray(ue*bt/dt.data.BYTES_PER_ELEMENT,(ue+1)*bt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,dt.width,dt.height,1,Dt,Jt,Qt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Dt,Jt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,dt.width,dt.height,dt.depth,0,Dt,Jt,dt.data);else if(E.isData3DTexture)Ct?(Bt&&e.texStorage3D(i.TEXTURE_3D,re,B,dt.width,dt.height,dt.depth),kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Dt,Jt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,B,dt.width,dt.height,dt.depth,0,Dt,Jt,dt.data);else if(E.isFramebufferTexture){if(Bt)if(Ct)e.texStorage2D(i.TEXTURE_2D,re,B,dt.width,dt.height);else{let bt=dt.width,ue=dt.height;for(let Qt=0;Qt<re;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,B,bt,ue,0,Dt,Jt,null),bt>>=1,ue>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let bt=i.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==bt){bt.appendChild(dt),d.add(E),bt.onpaint=me=>{let tn=me.changedElements;for(let mn of d)tn.includes(mn.image)&&(mn.needsUpdate=!0)},bt.requestPaint();return}let ue;try{ue=bt.getElementImageDefaultSize(dt)}catch(me){if(me.name!=="InvalidStateError")throw me;bt.requestPaint();return}let Qt=Math.ceil(ue.width),zt=Math.ceil(ue.height);if(Qt===0||zt===0)return;(Bt||C.__width!==Qt||C.__height!==zt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qt,zt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Qt,C.__height=zt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,dt,{width:Qt,height:zt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Ct&&Bt){let bt=ee(vt[0]);e.texStorage2D(i.TEXTURE_2D,re,B,bt.width,bt.height)}for(let bt=0,ue=vt.length;bt<ue;bt++)at=vt[bt],Ct?kt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Dt,Jt,at):e.texImage2D(i.TEXTURE_2D,bt,B,Dt,Jt,at);E.generateMipmaps=!1}else if(Ct){if(Bt){let bt=ee(dt);e.texStorage2D(i.TEXTURE_2D,re,B,bt.width,bt.height)}kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Jt,dt)}else e.texImage2D(i.TEXTURE_2D,0,B,Dt,Jt,dt);w(E)&&E.mipmapsAutoUpdate===!0&&M(St),Ut.__version=Lt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function G(C,E,J){if(E.image.length!==6)return;let St=xt(C,E),mt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+J);let Lt=n.get(mt);if(mt.version!==Lt.__version||St===!0){e.activeTexture(i.TEXTURE0+J);let Ut=we.getPrimaries(we.workingColorSpace),ht=E.colorSpace===yi?null:we.getPrimaries(E.colorSpace),dt=E.colorSpace===yi||Ut===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Dt=E.isCompressedTexture||E.image[0].isCompressedTexture,Jt=E.image[0]&&E.image[0].isDataTexture,B=[];for(let zt=0;zt<6;zt++)!Dt&&!Jt?B[zt]=v(E.image[zt],!0,s.maxCubemapSize):B[zt]=Jt?E.image[zt].image:E.image[zt],B[zt]=$t(E,B[zt]);let at=B[0],vt=r.convert(E.format,E.colorSpace),Ct=r.convert(E.type),Bt=b(E.internalFormat,vt,Ct,E.normalized,E.colorSpace),kt=E.isVideoTexture!==!0,re=Lt.__version===void 0||St===!0,bt=mt.dataReady,ue=S(E,at);ft(i.TEXTURE_CUBE_MAP,E);let Qt;if(E.isDepthTexture){if(Bt=_(E.format===Bi,E.type),re)if(kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Bt,at.width,at.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Bt,at.width,at.height,0,vt,Ct,null)}else if(Dt){kt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Bt,at.width,at.height);for(let zt=0;zt<6;zt++){Qt=B[zt].mipmaps;for(let me=0;me<Qt.length;me++){let tn=Qt[me];E.format!==qn?vt!==null?kt?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,me,0,0,tn.width,tn.height,vt,tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,me,Bt,tn.width,tn.height,0,tn.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,me,0,0,tn.width,tn.height,vt,Ct,tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,me,Bt,tn.width,tn.height,0,vt,Ct,tn.data)}}}else{if(Qt=E.mipmaps,kt&&re){Qt.length>0&&ue++;let zt=ee(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Bt,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(Jt){kt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,B[zt].width,B[zt].height,vt,Ct,B[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Bt,B[zt].width,B[zt].height,0,vt,Ct,B[zt].data);for(let me=0;me<Qt.length;me++){let mn=Qt[me].image[zt].image;kt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,me+1,0,0,mn.width,mn.height,vt,Ct,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,me+1,Bt,mn.width,mn.height,0,vt,Ct,mn.data)}}else{kt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,vt,Ct,B[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Bt,vt,Ct,B[zt]);for(let me=0;me<Qt.length;me++){let tn=Qt[me];kt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,me+1,0,0,vt,Ct,tn.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,me+1,Bt,vt,Ct,tn.image[zt])}}}w(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Lt.__version=mt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function k(C,E,J,St,mt,Lt){let Ut=r.convert(J.format,J.colorSpace),ht=r.convert(J.type),dt=b(J.internalFormat,Ut,ht,J.normalized,J.colorSpace),Dt=n.get(E),Jt=n.get(J);if(Jt.__renderTarget=E,!Dt.__hasExternalTextures){let B=Math.max(1,E.width>>Lt),at=Math.max(1,E.height>>Lt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,Lt,dt,B,at,E.depth,0,Ut,ht,null):e.texImage2D(mt,Lt,dt,B,at,0,Ut,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),lt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,mt,Jt.__webglTexture,0,Gt(E)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,mt,Jt.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(C,E,J){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let St=E.depthTexture,mt=St&&St.isDepthTexture?St.type:null,Lt=_(E.stencilBuffer,mt),Ut=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(E),Lt,E.width,E.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(E),Lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,C)}else{let St=E.textures;for(let mt=0;mt<St.length;mt++){let Lt=St[mt],Ut=r.convert(Lt.format,Lt.colorSpace),ht=r.convert(Lt.type),dt=b(Lt.internalFormat,Ut,ht,Lt.normalized,Lt.colorSpace);lt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(E),dt,E.width,E.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(E),dt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,dt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(C,E,J){let St=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=n.get(E.depthTexture);mt.__renderTarget=E;let Lt=St?E.depthTexture.image[0]:E.depthTexture.image;(!mt.__webglTexture||Lt.width!==E.width||Lt.height!==E.height)&&(Lt.width=E.width,Lt.height=E.height,E.depthTexture.needsUpdate=!0),St?Mt(E.depthTexture,0):Tt(E.depthTexture,0);let Ut=mt.__webglTexture,ht=Gt(E),dt=St?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Dt=E.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Pi)lt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,dt,Ut,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,dt,Ut,0);else if(E.depthTexture.format===Bi)lt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,dt,Ut,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,dt,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(C){let E=n.get(C),J=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let St=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),St){let mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,St.removeEventListener("dispose",mt)};St.addEventListener("dispose",mt),E.__depthDisposeCallback=mt}E.__boundDepthTexture=St}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(J)for(let St=0;St<6;St++)$(E.__webglFramebuffer[St],C,St);else C.texture.mipmaps.length>0?$(E.__webglFramebuffer[0],C,0):$(E.__webglFramebuffer,C,0);else if(J){E.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[St]),E.__webglDepthbuffer[St]===void 0)E.__webglDepthbuffer[St]=i.createRenderbuffer(),et(E.__webglDepthbuffer[St],C,!1);else{let mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=E.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Lt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),et(E.__webglDepthbuffer,C,!1);else{let mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,Lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(C,E,J){let St=n.get(C);E!==void 0&&k(St.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&tt(C)}function pt(C){let E=C.texture,J=n.get(C),St=n.get(E);C.addEventListener("dispose",H),D(C);let mt=C.textures,Lt=C.isWebGLCubeRenderTarget===!0,Ut=mt.length>1;if(Ut||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=E.version,a.memory.textures++),Lt){J.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(E.mipmaps.length>0){J.__webglFramebuffer[ht]=[];for(let dt=0;dt<E.mipmaps.length;dt++)J.__webglFramebuffer[ht][dt]=i.createFramebuffer()}else J.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(E.mipmaps.length>0){J.__webglFramebuffer=[];for(let ht=0;ht<E.mipmaps.length;ht++)J.__webglFramebuffer[ht]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let ht=0,dt=mt.length;ht<dt;ht++){let Dt=n.get(mt[ht]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&lt(C)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ht=0;ht<mt.length;ht++){let dt=mt[ht];J.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ht]);let Dt=r.convert(dt.format,dt.colorSpace),Jt=r.convert(dt.type),B=b(dt.internalFormat,Dt,Jt,dt.normalized,dt.colorSpace,C.isXRRenderTarget===!0),at=Gt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,B,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,J.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),et(J.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),ft(i.TEXTURE_CUBE_MAP,E);for(let ht=0;ht<6;ht++)if(E.mipmaps.length>0)for(let dt=0;dt<E.mipmaps.length;dt++)k(J.__webglFramebuffer[ht][dt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,dt);else k(J.__webglFramebuffer[ht],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);w(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let ht=0,dt=mt.length;ht<dt;ht++){let Dt=mt[ht],Jt=n.get(Dt),B=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(B=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Jt.__webglTexture),ft(B,Dt),k(J.__webglFramebuffer,C,Dt,i.COLOR_ATTACHMENT0+ht,B,0),w(Dt)&&M(B)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,St.__webglTexture),ft(ht,E),E.mipmaps.length>0)for(let dt=0;dt<E.mipmaps.length;dt++)k(J.__webglFramebuffer[dt],C,E,i.COLOR_ATTACHMENT0,ht,dt);else k(J.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,ht,0);w(E)?M(ht):E.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&tt(C)}function L(C){let E=C.textures;for(let J=0,St=E.length;J<St;J++){let mt=E[J];if(w(mt)&&mt.mipmapsAutoUpdate===!0){let Lt=R(C),Ut=n.get(mt).__webglTexture;e.bindTexture(Lt,Ut),M(Lt),e.unbindTexture()}}}let Pt=[];function qt(C){if(C.samples>0){if(lt(C)===!1){let E=C.textures,J=C.width,St=C.height,mt=i.COLOR_BUFFER_BIT,Lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(C),ht=E.length>1;if(ht)for(let Dt=0;Dt<E.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Dt=0;Dt<E.length;Dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);let Jt=n.get(E[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,J,St,0,0,J,St,mt,i.NEAREST),l===!0&&(Pt.length=0,Pt.push(i.COLOR_ATTACHMENT0+Dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Pt.push(Lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Dt=0;Dt<E.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);let Jt=n.get(E[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Gt(C){return Math.min(s.maxSamples,C.samples)}function lt(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function se(C){let E=a.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function $t(C,E){let J=C.colorSpace,St=C.format,mt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==Va&&J!==yi&&(we.getTransfer(J)===Ue?(St!==qn||mt!==Bn)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",J)),E}function ee(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=nt,this.getTextureUnits=gt,this.setTextureUnits=At,this.setTexture2D=Tt,this.setTexture2DArray=wt,this.setTexture3D=Et,this.setTextureCube=Mt,this.rebindTextures=ut,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=k,this.useMultisampledRTT=lt,this.dispose=Y}function Lv(i,t){function e(n,s=yi){let r,a=we.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Du)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Iu)return i.BYTE;if(n===Pu)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===mc)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===Nu)return i.ALPHA;if(n===Uu)return i.RGB;if(n===qn)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===xc)return i.RED;if(n===yc)return i.RED_INTEGER;if(n===Cs)return i.RG;if(n===vc)return i.RG_INTEGER;if(n===Mc)return i.RGBA_INTEGER;if(n===vo||n===Mo||n===So||n===bo)if(a===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sc||n===bc||n===Ec||n===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wc||n===Ac||n===Rc||n===Cc||n===Ic||n===Eo||n===Pc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wc||n===Ac)return a===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Rc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Cc)return r.COMPRESSED_R11_EAC;if(n===Ic)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===Pc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return a===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Yc||n===Zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qc)return a===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===Jc||n===To||n===Kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nv=`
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

}`,ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ja(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ei({vertexShader:Dv,fragmentShader:Nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nd=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,y=typeof XRWebGLBinding<"u",m=new ed,g={},v=e.getContextAttributes(),w=null,M=null,R=[],b=[],_=new yt,S=null,D=null,A=new En;A.viewport=new He;let U=new En;U.viewport=new He;let H=[A,U],F=new dc,W=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let Tt=R[it];return Tt===void 0&&(Tt=new Fr,R[it]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(it){let Tt=R[it];return Tt===void 0&&(Tt=new Fr,R[it]=Tt),Tt.getGripSpace()},this.getHand=function(it){let Tt=R[it];return Tt===void 0&&(Tt=new Fr,R[it]=Tt),Tt.getHandSpace()};function Z(it){let Tt=b.indexOf(it.inputSource);if(Tt===-1)return;let wt=R[Tt];wt!==void 0&&(wt.update(it.inputSource,it.frame,c||a),wt.dispatchEvent({type:it.type,data:it.inputSource}))}function O(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",j);for(let it=0;it<R.length;it++){let Tt=b[it];Tt!==null&&(b[it]=null,R[it].disconnect(Tt))}W=null,Y=null,m.reset();for(let it in g)delete g[it];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,M=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),D!==null){let it=D.camera;it.fov=D.fov,it.zoom=D.zoom,it.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Et=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?Bi:Pi,Et=v.stencil?$s:_i);let Xt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Xt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Gn(u.textureWidth,u.textureHeight,{format:qn,type:Bn,depthTexture:new Ki(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Gn(f.framebufferWidth,f.framebufferHeight,{format:qn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(it){for(let Tt=0;Tt<it.removed.length;Tt++){let wt=it.removed[Tt],Et=b.indexOf(wt);Et>=0&&(b[Et]=null,R[Et].disconnect(wt))}for(let Tt=0;Tt<it.added.length;Tt++){let wt=it.added[Tt],Et=b.indexOf(wt);if(Et===-1){for(let Xt=0;Xt<R.length;Xt++)if(Xt>=b.length){b.push(wt),Et=Xt;break}else if(b[Xt]===null){b[Xt]=wt,Et=Xt;break}if(Et===-1)break}let Mt=R[Et];Mt&&Mt.connect(wt)}}function q(it,Tt){Tt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(Tt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let Tt=it.near,wt=it.far;m.texture!==null&&(m.depthNear>0&&(Tt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),F.near=U.near=A.near=Tt,F.far=U.far=A.far=wt,(W!==F.near||Y!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),W=F.near,Y=F.far),F.layers.mask=it.layers.mask|6,A.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;let Et=it.parent,Mt=F.cameras;q(F,Et);for(let Xt=0;Xt<Mt.length;Xt++)q(Mt[Xt],Et);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),D===null&&it.isPerspectiveCamera&&(D={camera:it,fov:it.fov,zoom:it.zoom}),nt(it,F,Et)};function nt(it,Tt,wt){wt===null?it.matrix.copy(Tt.matrixWorld):(it.matrix.copy(wt.matrixWorld),it.matrix.invert(),it.matrix.multiply(Tt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(Tt.projectionMatrix),it.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Hl*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(it){l=it,u!==null&&(u.fixedFoveation=it),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(it){return g[it]};let gt=null;function At(it,Tt){if(h=Tt.getViewerPose(c||a),p=Tt,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Et=!1;wt.length!==F.cameras.length&&(F.cameras.length=0,Et=!0);for(let _t=0;_t<wt.length;_t++){let ft=wt[_t],xt=null;if(f!==null)xt=f.getViewport(ft);else{let ot=d.getViewSubImage(u,ft);xt=ot.viewport,_t===0&&(t.setRenderTargetTextures(M,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(M))}let X=H[_t];X===void 0&&(X=new En,X.layers.enable(_t),X.viewport=new He,H[_t]=X),X.matrix.fromArray(ft.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(ft.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(xt.x,xt.y,xt.width,xt.height),_t===0&&(F.matrix.copy(X.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Et===!0&&F.cameras.push(X)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let _t=d.getDepthInformation(wt[0]);_t&&_t.isValid&&_t.texture&&m.init(_t,s.renderState)}if(Mt&&Mt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let _t=0;_t<wt.length;_t++){let ft=wt[_t].camera;if(ft){let xt=g[ft];xt||(xt=new ja,g[ft]=xt);let X=d.getCameraImage(ft);xt.sourceTexture=X}}}}for(let wt=0;wt<R.length;wt++){let Et=b[wt],Mt=R[wt];Et!==null&&Mt!==void 0&&Mt.update(Et,Tt,c||a)}gt&&gt(it,Tt),Tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Tt}),p=null}let Ht=new Dp;Ht.setAnimationLoop(At),this.setAnimationLoop=function(it){gt=it},this.dispose=function(){}}},Uv=new Ae,Vp=new de;Vp.set(-1,0,0,0,1,0,0,0,1);function Fv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Gu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ge&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ge&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),w=v.envMap,M=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ge&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ov(i,t,e,n){let s={},r={};function a(v,w){let M=w.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,w){let M=s[v.id];M===void 0&&(p(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let R=w.program;n.updateUBOMapping(v,R);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let w=i.createBuffer(),M=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],M=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,_=M.length;b<_;b++){let S=M[b];if(Array.isArray(S))for(let D=0,A=S.length;D<A;D++)h(S[D],b,D,R);else h(S,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,M,R){if(u(v,w,M,R)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let D=0;D<_.length;D++){let A=_[D],U=y(A,!0);d(A,v.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function d(v,w,M){typeof v=="number"||typeof v=="boolean"?w[M]=v:v.isMatrix3?(w[M]=v.elements[0],w[M+1]=v.elements[1],w[M+2]=v.elements[2],w[M+3]=0,w[M+4]=v.elements[3],w[M+5]=v.elements[4],w[M+6]=v.elements[5],w[M+7]=0,w[M+8]=v.elements[6],w[M+9]=v.elements[7],w[M+10]=v.elements[8],w[M+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-M),M):v.toArray(w,M)}function u(v,w,M,R){let b=v.value,_=w+"_"+M;if(Array.isArray(b)){R[_]===void 0&&(R[_]=[]);let S=R[_],D=!1;for(let A=0;A<b.length;A++)f(b[A],S,A)===!0&&(D=!0);return D}return f(b,R,_)}function f(v,w,M){if(w[M]===void 0)return typeof v=="number"||typeof v=="boolean"?w[M]=v:ArrayBuffer.isView(v)?w[M]=v.slice():w[M]=v.clone(),!0;{let R=w[M];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return w[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function p(v){let w=v.uniforms,M=0,R=16;for(let _=0,S=w.length;_<S;_++){let D=Array.isArray(w[_])?w[_]:[w[_]];for(let A=0,U=D.length;A<U;A++){let H=D[A],F=Array.isArray(H.value)?H.value:[H.value],W=Array.isArray(w[_])||Array.isArray(H.value),Y=M;for(let O=0,j=F.length;O<j;O++){let q=F[O],nt=y(q,W),gt=M%R,At=gt%nt.boundary,Ht=gt+At;M+=At,Ht!==0&&R-Ht<nt.storage&&(M+=R-Ht),O===0&&(Y=M),M+=nt.storage}let Z=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Z((M-Y)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Y}}let b=M%R;return b>0&&(M+=R-b),v.__size=M,v.__cache={},this}function y(v,w){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):le("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let w=v.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var Bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function zv(){return zi===null&&(zi=new Gs(Bv,16,16,Cs,xi),zi.name="DFG_LUT",zi.minFilter=In,zi.magFilter=In,zi.wrapS=Ci,zi.wrapT=Ci,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var sh=class{constructor(t={}){let{canvas:e=Kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Bn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=f,m=new Set([Mc,vc,yc]),g=new Set([Bn,_i,$r,$s,gc,_c]),v=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,_=[],S=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,H=null,F=null,W=null,Y=null;this._outputColorSpace=en;let Z=0,O=0,j=null,q=-1,nt=null,gt=new He,At=new He,Ht=null,it=new te(0),Tt=0,wt=e.width,Et=e.height,Mt=1,Xt=null,ce=null,_t=new He(0,0,wt,Et),ft=new He(0,0,wt,Et),xt=!1,X=new Es,ot=new ql,ct=!1,G=!1,k=new Ae,et=new z,$=new He,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function pt(){return j===null?Mt:1}let L=n;function Pt(T,V){return e.getContext(T,V)}let qt,Gt,lt,se,$t,ee,C,E,J,St,mt,Lt,Ut,ht,dt,Dt,Jt,B,at,vt,Ct,Bt,kt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),L===null){let V="webgl2";if(L=Pt(V,T),L===null)throw Pt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(T){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),oe("WebGLRenderer: "+T.message),T}function re(){qt=new Jx(L),qt.init(),Ct=new Lv(L,qt),Gt=new zx(L,qt,t,Ct),lt=new Iv(L,qt),Gt.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),F=L.createFramebuffer(),W=L.createFramebuffer(),Y=L.createFramebuffer(),se=new Qx(L),$t=new gv,ee=new Pv(L,qt,lt,$t,Gt,Ct,se),C=new $x(A),E=new j0(L),Bt=new Ox(L,E),J=new Kx(L,E,se,Bt),St=new ey(L,J,E,Bt,se),B=new ty(L,Gt,ee),dt=new kx($t),mt=new mv(A,C,qt,Gt,Bt,dt),Lt=new Fv(A,$t),Ut=new xv,ht=new Ev(qt),Jt=new Fx(A,C,lt,St,p,l),Dt=new Cv(A,St,Gt),kt=new Ov(L,se,Gt,lt),at=new Bx(L,qt,se),vt=new jx(L,qt,se),se.programs=mt.programs,A.capabilities=Gt,A.extensions=qt,A.properties=$t,A.renderLists=Ut,A.shadowMap=Dt,A.state=lt,A.info=se}y!==Bn&&(D=new iy(y,e.width,e.height,o,s,r));let bt=new nd(A,L);this.xr=bt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=qt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=qt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(T){T===void 0||T===Mt||(Mt=T,this.setSize(wt,Et,!1))},this.getSize=function(T){return T.set(wt,Et)},this.setSize=function(T,V,st=!0){if(bt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=T,Et=V,e.width=Math.floor(T*Mt),e.height=Math.floor(V*Mt),st===!0&&(e.style.width=T+"px",e.style.height=V+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.getDrawingBufferSize=function(T){return T.set(wt*Mt,Et*Mt).floor()},this.setDrawingBufferSize=function(T,V,st){wt=T,Et=V,Mt=st,e.width=Math.floor(T*st),e.height=Math.floor(V*st),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,T,V)},this.setEffects=function(T){if(y===Bn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let V=0;V<T.length;V++)if(T[V].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(gt)},this.getViewport=function(T){return T.copy(_t)},this.setViewport=function(T,V,st,K){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,V,st,K),lt.viewport(gt.copy(_t).multiplyScalar(pt()).round())},this.getScissor=function(T){return T.copy(ft)},this.setScissor=function(T,V,st,K){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,V,st,K),lt.scissor(At.copy(ft).multiplyScalar(pt()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(T){lt.setScissorTest(xt=T)},this.setOpaqueSort=function(T){Xt=T},this.setTransparentSort=function(T){ce=T},this.getClearColor=function(T){return T.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(T=!0,V=!0,st=!0){let K=0;if(T){let Q=!1;if(j!==null){let Ft=j.texture.format;Q=m.has(Ft)}if(Q){let Ft=j.texture.type,Kt=g.has(Ft),Ot=Jt.getClearColor(),Vt=Jt.getClearAlpha(),ne=Ot.r,ae=Ot.g,ve=Ot.b;Kt?(v[0]=ne,v[1]=ae,v[2]=ve,v[3]=Vt,L.clearBufferuiv(L.COLOR,0,v)):(w[0]=ne,w[1]=ae,w[2]=ve,w[3]=Vt,L.clearBufferiv(L.COLOR,0,w))}else K|=L.COLOR_BUFFER_BIT}V&&(K|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(K|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&L.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),H=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),D!==null&&D.dispose(),Jt.dispose(),Ut.dispose(),ht.dispose(),ee.dispose(),$t.dispose(),C.dispose(),St.dispose(),J.dispose(),Bt.dispose(),kt.dispose(),mt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Sa),bt.removeEventListener("sessionend",cr),Wi.stop()};function ue(T){T.preventDefault(),qa("WebGLRenderer: Context Lost."),U=!0}function Qt(){qa("WebGLRenderer: Context Restored."),U=!1;let T=se.autoReset,V=Dt.enabled,st=Dt.autoUpdate,K=Dt.needsUpdate,Q=Dt.type;re(),se.autoReset=T,Dt.enabled=V,Dt.autoUpdate=st,Dt.needsUpdate=K,Dt.type=Q}function zt(T){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function me(T){let V=T.target;V.removeEventListener("dispose",me),tn(V)}function tn(T){mn(T),$t.remove(T)}function mn(T){let V=$t.get(T).programs;V!==void 0&&(V.forEach(function(st){mt.releaseProgram(st)}),(T.isShaderMaterial||T.isNodeMaterial)&&mt.releaseShaderCache(T))}this.renderBufferDirect=function(T,V,st,K,Q,Ft){V===null&&(V=tt);let Kt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ot=qo(T,V,st,K,Q);lt.setMaterial(K,Kt);let Vt=st.index,ne=1;if(K.wireframe===!0){if(Vt=J.getWireframeAttribute(st),Vt===void 0)return;ne=2}let ae=st.drawRange,ve=st.attributes.position,jt=ae.start*ne,he=(ae.start+ae.count)*ne;Ft!==null&&(jt=Math.max(jt,Ft.start*ne),he=Math.min(he,(Ft.start+Ft.count)*ne)),Vt!==null?(jt=Math.max(jt,0),he=Math.min(he,Vt.count)):ve!=null&&(jt=Math.max(jt,0),he=Math.min(he,ve.count));let Le=he-jt;if(Le<0||Le===1/0)return;Bt.setup(Q,K,Ot,st,Vt);let be,De=at;if(Vt!==null&&(be=E.get(Vt),De=vt,De.setIndex(be)),Q.isMesh)K.wireframe===!0?(lt.setLineWidth(K.wireframeLinewidth*pt()),De.setMode(L.LINES)):De.setMode(L.TRIANGLES);else if(Q.isLine){let un=K.linewidth;un===void 0&&(un=1),lt.setLineWidth(un*pt()),Q.isLineSegments?De.setMode(L.LINES):Q.isLineLoop?De.setMode(L.LINE_LOOP):De.setMode(L.LINE_STRIP)}else Q.isPoints?De.setMode(L.POINTS):Q.isSprite&&De.setMode(L.TRIANGLES);if(Q.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))De.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let un=Q._multiDrawStarts,Zt=Q._multiDrawCounts,yn=Q._multiDrawCount,Te=Vt?E.get(Vt).bytesPerElement:1,$n=$t.get(K).currentProgram.getUniforms();for(let gn=0;gn<yn;gn++)$n.setValue(L,"_gl_DrawID",gn),De.render(un[gn]/Te,Zt[gn])}else if(Q.isInstancedMesh)De.renderInstances(jt,Le,Q.count);else if(st.isInstancedBufferGeometry){let un=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Zt=Math.min(st.instanceCount,un);De.renderInstances(jt,Le,Zt)}else De.render(jt,Le)};function va(T,V,st,K){H!==null&&T.isNodeMaterial&&H.setObject(K,T),ct===!0&&dt.setState(T,st,!1),T.transparent===!0&&T.side===je&&T.forceSinglePass===!1?(T.side=Ge,T.needsUpdate=!0,Ei(T,V,K),T.side=ni,T.needsUpdate=!0,Ei(T,V,K),T.side=je):Ei(T,V,K)}this.compile=function(T,V,st=null){st===null&&(st=T),H!==null&&H.renderStart(T,V,st),b=ht.get(st),b.init(V),S.push(b),st.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),T!==st&&T.traverseVisible(function(Q){Q.isLight&&Q.layers.test(V.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),H!==null&&H.updateLights(b.state.lightsArray),G=this.localClippingEnabled,ct=dt.init(this.clippingPlanes,G),ct===!0&&dt.setGlobalState(this.clippingPlanes,V),H!==null&&Dt.render(b.state.shadowsArray,st,V);let K=new Set;return T.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ft=Q.material;if(Ft)if(Array.isArray(Ft))for(let Kt=0;Kt<Ft.length;Kt++){let Ot=Ft[Kt];va(Ot,st,V,Q),K.add(Ot)}else va(Ft,st,V,Q),K.add(Ft)}),b=S.pop(),H!==null&&H.renderEnd(),K},this.compileAsync=function(T,V,st=null){let K=this.compile(T,V,st);return new Promise(Q=>{function Ft(){if(K.forEach(function(Kt){let Vt=$t.get(Kt).currentProgram;(Vt===void 0||Vt.isReady())&&K.delete(Kt)}),K.size===0){Q(T);return}setTimeout(Ft,10)}qt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let lr=null;function Ma(T){lr&&lr(T)}function Sa(){Wi.stop()}function cr(){Wi.start()}let Wi=new Dp;Wi.setAnimationLoop(Ma),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(T){lr=T,bt.setAnimationLoop(T),T===null?Wi.stop():Wi.start()},bt.addEventListener("sessionstart",Sa),bt.addEventListener("sessionend",cr),this.render=function(T,V){if(V!==void 0&&V.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;H!==null&&H.renderStart(T,V);let st=bt.enabled===!0&&bt.isPresenting===!0,K=D!==null&&(j===null||st)&&D.begin(A,j);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(V),V=bt.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,V,j),b=ht.get(T,S.length),b.init(V),b.state.textureUnits=ee.getTextureUnits(),S.push(b),k.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ot.setFromArrayCamera(V):X.setFromProjectionMatrix(k,jn,V.reversedDepth),G=this.localClippingEnabled,ct=dt.init(this.clippingPlanes,G),R=Ut.get(T,_.length),R.init(),_.push(R),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let Kt=A.xr.getDepthSensingMesh();Kt!==null&&ba(Kt,V,-1/0,A.sortObjects)}ba(T,V,0,A.sortObjects),R.finish(),H!==null&&H.updateLights(b.state.lightsArray),A.sortObjects===!0&&R.sort(Xt,ce),ut=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,ut&&Jt.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),ct===!0&&dt.beginShadows();let Q=b.state.shadowsArray;if(Dt.render(Q,T,V),ct===!0&&dt.endShadows(),(K&&D.hasRenderPass())===!1){let Kt=R.opaque,Ot=R.transmissive;if(b.setupLights(),V.isArrayCamera){let Vt=V.cameras;if(Ot.length>0)for(let ne=0,ae=Vt.length;ne<ae;ne++){let ve=Vt[ne];ms(Kt,Ot,T,ve)}ut&&Jt.render(T);for(let ne=0,ae=Vt.length;ne<ae;ne++){let ve=Vt[ne];hr(R,T,ve,ve.viewport)}}else Ot.length>0&&ms(Kt,Ot,T,V),ut&&Jt.render(T),hr(R,T,V)}j!==null&&O===0&&(ee.updateMultisampleRenderTarget(j),ee.updateRenderTargetMipmap(j)),K&&D.end(A),T.isScene===!0&&T.onAfterRender(A,T,V),Bt.resetDefaultState(),q=-1,nt=null,S.pop(),S.length>0?(b=S[S.length-1],ee.setTextureUnits(b.state.textureUnits),ct===!0&&dt.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,H!==null&&H.renderEnd()};function ba(T,V,st,K){if(T.visible===!1)return;if(T.layers.test(V.layers)){if(T.isGroup)st=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(V);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Kt=V.isArrayCamera?ot:X;if(!T.frustumCulled||T.intersectsFrustum(Kt)){K&&$.setFromMatrixPosition(T.matrixWorld).applyMatrix4(k);let Ot=St.update(T),Vt=T.material;Vt.visible&&R.push(T,Ot,Vt,st,$.z,null,V)}}else if(T.isMesh||T.isLine||T.isPoints){let Kt=V.isArrayCamera?ot:X;if(!T.frustumCulled||T.intersectsFrustum(Kt)){let Ot=St.update(T),Vt=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),$.copy(T.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),$.copy(Ot.boundingSphere.center)),$.applyMatrix4(T.matrixWorld).applyMatrix4(k)),Array.isArray(Vt)){let ne=Ot.groups;for(let ae=0,ve=ne.length;ae<ve;ae++){let jt=ne[ae],he=Vt[jt.materialIndex];he&&he.visible&&R.push(T,Ot,he,st,$.z,jt,V)}}else Vt.visible&&R.push(T,Ot,Vt,st,$.z,null,V)}}}let Ft=T.children;for(let Kt=0,Ot=Ft.length;Kt<Ot;Kt++)ba(Ft[Kt],V,st,K)}function hr(T,V,st,K){let{opaque:Q,transmissive:Ft,transparent:Kt}=T;b.setupLightsView(st),ct===!0&&dt.setGlobalState(A.clippingPlanes,st),K&&lt.viewport(gt.copy(K)),Q.length>0&&ur(Q,V,st),Ft.length>0&&ur(Ft,V,st),Kt.length>0&&ur(Kt,V,st),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function ms(T,V,st,K){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let jt=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new Gn(1,1,{generateMipmaps:!0,type:jt?xi:Bn,minFilter:Zs,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Ft=b.state.transmissionRenderTarget[K.id],Kt=K.viewport||gt;Ft.setSize(Kt.z*A.transmissionResolutionScale,Kt.w*A.transmissionResolutionScale);let Ot=A.getRenderTarget(),Vt=A.getActiveCubeFace(),ne=A.getActiveMipmapLevel();A.setRenderTarget(Ft),A.getClearColor(it),Tt=A.getClearAlpha(),Tt<1&&A.setClearColor(16777215,.5),A.clear(),ut&&Jt.render(st);let ae=A.toneMapping;A.toneMapping=Oi;let ve=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),ct===!0&&dt.setGlobalState(A.clippingPlanes,K),ur(T,st,K),ee.updateMultisampleRenderTarget(Ft),ee.updateRenderTargetMipmap(Ft),qt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let he=0,Le=V.length;he<Le;he++){let be=V[he],{object:De,geometry:un,material:Zt,group:yn}=be;if(Zt.side===je&&De.layers.test(K.layers)){let Te=Zt.side;Zt.side=Ge,Zt.needsUpdate=!0,Ea(De,st,K,un,Zt,yn),Zt.side=Te,Zt.needsUpdate=!0,jt=!0}}jt===!0&&(ee.updateMultisampleRenderTarget(Ft),ee.updateRenderTargetMipmap(Ft))}A.setRenderTarget(Ot,Vt,ne),A.setClearColor(it,Tt),ve!==void 0&&(K.viewport=ve),A.toneMapping=ae}function ur(T,V,st){let K=V.isScene===!0?V.overrideMaterial:null;for(let Q=0,Ft=T.length;Q<Ft;Q++){let Kt=T[Q],{object:Ot,geometry:Vt,group:ne}=Kt,ae=Kt.material;ae.allowOverride===!0&&K!==null&&(ae=K),Ot.layers.test(st.layers)&&Ea(Ot,V,st,Vt,ae,ne)}}function Ea(T,V,st,K,Q,Ft){H!==null&&Q.isNodeMaterial&&H.setObject(T,Q),T.onBeforeRender(A,V,st,K,Q,Ft),T.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Q.onBeforeRender(A,V,st,K,T,Ft),Q.transparent===!0&&Q.side===je&&Q.forceSinglePass===!1?(Q.side=Ge,Q.needsUpdate=!0,A.renderBufferDirect(st,V,K,Q,T,Ft),Q.side=ni,Q.needsUpdate=!0,A.renderBufferDirect(st,V,K,Q,T,Ft),Q.side=je):A.renderBufferDirect(st,V,K,Q,T,Ft),T.onAfterRender(A,V,st,K,Q,Ft)}function Ta(T){let V=0;for(let st of T)st.texture!==null&&V++;return V}function Ei(T,V,st){V.isScene!==!0&&(V=tt);let K=$t.get(T),Q=b.state.lights,Ft=b.state.shadowsArray,Kt=Q.state.version,Ot=mt.getParameters(T,Q.state,Ft,V,st,b.state.lightProbeGridArray),Vt=mt.getProgramCacheKey(Ot),ne=K.programs;K.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?V.environment:null,K.fog=V.fog;let ae=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;K.envMap=C.get(T.envMap||K.environment,ae),K.envMapRotation=K.environment!==null&&T.envMap===null?V.environmentRotation:T.envMapRotation,ne===void 0&&(T.addEventListener("dispose",me),ne=new Map,K.programs=ne,K.programVariants=new Map);let ve=ne.get(Vt);if(ve!==void 0){if(K.currentProgram===ve&&K.lightsStateVersion===Kt)return Ra(T,Ot),ve}else Ot.uniforms=mt.getUniforms(T),H!==null&&T.isNodeMaterial&&H.build(T,st,Ot),T.onBeforeCompile(Ot,A),ve=mt.acquireProgram(Ot,Vt),ne.set(Vt,ve),K.uniforms=Ot.uniforms;let jt=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(jt.clippingPlanes=dt.uniform),Ra(T,Ot),K.needsLights=Zo(T),K.lightsStateVersion=Kt,K.needsLights&&(jt.ambientLightColor.value=Q.state.ambient,jt.sunLights.value=Q.state.sun,jt.sunLightShadows.value=Q.state.sunShadow,jt.directionalLights.value=Q.state.directional,jt.directionalLightShadows.value=Q.state.directionalShadow,jt.spotLights.value=Q.state.spot,jt.spotLightShadows.value=Q.state.spotShadow,jt.rectAreaLights.value=Q.state.rectArea,jt.ltc_1.value=Q.state.rectAreaLTC1,jt.ltc_2.value=Q.state.rectAreaLTC2,jt.pointLights.value=Q.state.point,jt.pointLightShadows.value=Q.state.pointShadow,jt.hemisphereLights.value=Q.state.hemi,jt.sunShadowMatrix.value=Q.state.sunShadowMatrix,jt.sunShadowCascade.value=Q.state.sunShadowCascade,jt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,jt.spotLightMatrix.value=Q.state.spotLightMatrix,jt.spotLightMap.value=Q.state.spotLightMap,jt.pointShadowMatrix.value=Q.state.pointShadowMatrix),K.numLightProbeGrids=Ta(b.state.lightProbeGridArray),K.currentProgram=ve,K.uniformsList=null,ve}function wa(T,V,st,K,Q){let Ft=$t.get(T),Kt=Ft.currentProgram.id+","+K+","+Q,Ot=Ft.programVariants.get(Kt);return Ot===void 0?(Ot=Ei(T,V,st),Ft.programVariants.set(Kt,Ot)):(Ft.currentProgram=Ot,Ft.uniformsList=null,Ft.outputColorSpace=K,Ft.toneMapping=Q),Ot}function Aa(T){if(T.uniformsList===null){let V=T.currentProgram.getUniforms();T.uniformsList=Jr.seqWithValue(V.seq,T.uniforms)}return T.uniformsList}function Ra(T,V){let st=$t.get(T);st.outputColorSpace=V.outputColorSpace,st.batching=V.batching,st.batchingColor=V.batchingColor,st.instancing=V.instancing,st.instancingColor=V.instancingColor,st.instancingMorph=V.instancingMorph,st.skinning=V.skinning,st.morphTargets=V.morphTargets,st.morphNormals=V.morphNormals,st.morphColors=V.morphColors,st.morphTargetsCount=V.morphTargetsCount,st.numClippingPlanes=V.numClippingPlanes,st.numIntersection=V.numClipIntersection,st.vertexAlphas=V.vertexAlphas,st.vertexTangents=V.vertexTangents,st.toneMapping=V.toneMapping}function qo(T,V,st,K,Q){V.isScene!==!0&&(V=tt),ee.resetTextureUnits();let Ft=V.fog,Kt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?V.environment:null,Ot=j===null?A.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:we.workingColorSpace,Vt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,ne=C.get(K.envMap||Kt,Vt),ae=K.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ve=!!st.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),jt=!!st.morphAttributes.position,he=!!st.morphAttributes.normal,Le=!!st.morphAttributes.color,be=Oi;K.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(be=A.toneMapping);let De=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,un=De!==void 0?De.length:0,Zt=$t.get(K),yn=b.state.lights;if(ct===!0&&(G===!0||T!==nt)){let ke=T===nt&&K.id===q;dt.setState(K,T,ke)}let Te=!1,$n=!1;K.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==yn.state.version||Q.isBatchedMesh&&Zt.batching===!1||!Q.isBatchedMesh&&Zt.batching===!0||Q.isBatchedMesh&&Zt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Zt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Zt.instancing===!1||!Q.isInstancedMesh&&Zt.instancing===!0||Q.isSkinnedMesh&&Zt.skinning===!1||!Q.isSkinnedMesh&&Zt.skinning===!0||Q.isInstancedMesh&&Zt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Zt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Zt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Zt.instancingMorph===!1&&Q.morphTexture!==null||Zt.envMap!==ne||K.fog===!0&&Zt.fog!==Ft||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==dt.numPlanes||Zt.numIntersection!==dt.numIntersection)||Zt.vertexAlphas!==ae||Zt.vertexTangents!==ve||Zt.morphTargets!==jt||Zt.morphNormals!==he||Zt.morphColors!==Le||Zt.morphTargetsCount!==un||Zt.numLightProbeGrids!==Ta(b.state.lightProbeGridArray)?Te=!0:(Zt.outputColorSpace!==Ot||Zt.toneMapping!==be)&&($n=!0):(Te=!0,Zt.__version=K.version);let gn=Zt.currentProgram;(Te===!0||$n===!0)&&(gn=$n===!0?wa(K,V,Q,Ot,be):Ei(K,V,Q),H&&K.isNodeMaterial&&H.onUpdateProgram(K,gn,Zt));let dr=!1,Ti=!1,wi=!1,Ee=gn.getUniforms(),$e=Zt.uniforms;if(lt.useProgram(gn.program)&&(dr=!0,Ti=!0,wi=!0),K.id!==q&&(q=K.id,Ti=!0),dr||nt!==T){lt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ee.setValue(L,"projectionMatrix",T.projectionMatrix),Ee.setValue(L,"viewMatrix",T.matrixWorldInverse);let rn=Ee.map.cameraPosition;rn!==void 0&&rn.setValue(L,et.setFromMatrixPosition(T.matrixWorld)),Gt.logarithmicDepthBuffer&&Ee.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ee.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),nt!==T&&(nt=T,Ti=!0,wi=!0)}if(Zt.needsLights&&(yn.state.sunShadowMap.length>0&&Ee.setValue(L,"sunShadowMap",yn.state.sunShadowMap,ee),yn.state.directionalShadowMap.length>0&&Ee.setValue(L,"directionalShadowMap",yn.state.directionalShadowMap,ee),yn.state.spotShadowMap.length>0&&Ee.setValue(L,"spotShadowMap",yn.state.spotShadowMap,ee),yn.state.pointShadowMap.length>0&&Ee.setValue(L,"pointShadowMap",yn.state.pointShadowMap,ee)),Q.isSkinnedMesh){Ee.setOptional(L,Q,"bindMatrix"),Ee.setOptional(L,Q,"bindMatrixInverse");let ke=Q.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Ee.setValue(L,"boneTexture",ke.boneTexture,ee))}Q.isBatchedMesh&&(Ee.setOptional(L,Q,"batchingTexture"),Ee.setValue(L,"batchingTexture",Q._matricesTexture,ee),Ee.setOptional(L,Q,"batchingIdTexture"),Ee.setValue(L,"batchingIdTexture",Q._indirectTexture,ee),Ee.setOptional(L,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ee.setValue(L,"batchingColorTexture",Q._colorsTexture,ee));let Rn=st.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&B.update(Q,st,gn),(Ti||Zt.receiveShadow!==Q.receiveShadow)&&(Zt.receiveShadow=Q.receiveShadow,Ee.setValue(L,"receiveShadow",Q.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&V.environment!==null&&($e.envMapIntensity.value=V.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=zv()),Ti){if(Ee.setValue(L,"toneMappingExposure",A.toneMappingExposure),Zt.needsLights&&Yo($e,wi),Ft&&K.fog===!0&&Lt.refreshFogUniforms($e,Ft),Lt.refreshMaterialUniforms($e,K,Mt,Et,b.state.transmissionRenderTarget[T.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let ke=M,rn=0;for(let Jn of b.state.lightProbeGridArray)Jn.texture!==null&&(ke.textures[rn]=Jn.texture,ke.min[rn]=Jn.boundingBox.min,ke.max[rn]=Jn.boundingBox.max,ke.resolution[rn]=Jn.resolution,ke.intensity[rn]=Jn.intensity,rn++);for(let Jn in ke)ke[Jn].length=rn;$e.probesSH.value=ke.textures,$e.probesMin.value=ke.min,$e.probesMax.value=ke.max,$e.probesResolution.value=ke.resolution,$e.probesIntensity.value=ke.intensity}Jr.upload(L,Aa(Zt),$e,ee)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Jr.upload(L,Aa(Zt),$e,ee),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ee.setValue(L,"center",Q.center),Ee.setValue(L,"modelViewMatrix",Q.modelViewMatrix),Ee.setValue(L,"normalMatrix",Q.normalMatrix),Ee.setValue(L,"modelMatrix",Q.matrixWorld),K.uniformsGroups!==void 0){let ke=K.uniformsGroups;for(let rn=0,Jn=ke.length;rn<Jn;rn++){let Jo=ke[rn];kt.update(Jo,gn),kt.bind(Jo,gn)}}return gn}function Yo(T,V){T.ambientLightColor.needsUpdate=V,T.sunLights.needsUpdate=V,T.sunLightShadows.needsUpdate=V,T.directionalLights.needsUpdate=V,T.directionalLightShadows.needsUpdate=V,T.pointLights.needsUpdate=V,T.pointLightShadows.needsUpdate=V,T.spotLights.needsUpdate=V,T.spotLightShadows.needsUpdate=V,T.rectAreaLights.needsUpdate=V,T.hemisphereLights.needsUpdate=V}function Zo(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(T,V,st){let K=$t.get(T);K.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),$t.get(T.texture).__webglTexture=V,$t.get(T.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:st,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,V){let st=$t.get(T);st.__webglFramebuffer=V,st.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(T,V=0,st=0){j=T,Z=V,O=st;let K=null,Q=!1,Ft=!1;if(T){let Ot=$t.get(T);if(Ot.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(L.FRAMEBUFFER,Ot.__webglFramebuffer),gt.copy(T.viewport),At.copy(T.scissor),Ht=T.scissorTest,lt.viewport(gt),lt.scissor(At),lt.setScissorTest(Ht),q=-1;return}else if(Ot.__webglFramebuffer===void 0)ee.setupRenderTarget(T);else if(Ot.__hasExternalTextures)ee.rebindTextures(T,$t.get(T.texture).__webglTexture,$t.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ae=T.depthTexture;if(Ot.__boundDepthTexture!==ae){if(ae!==null&&$t.has(ae)&&(T.width!==ae.image.width||T.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(T)}}let Vt=T.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Ft=!0);let ne=$t.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ne[V])?K=ne[V][st]:K=ne[V],Q=!0):T.samples>0&&ee.useMultisampledRTT(T)===!1?K=$t.get(T).__webglMultisampledFramebuffer:Array.isArray(ne)?K=ne[st]:K=ne,gt.copy(T.viewport),At.copy(T.scissor),Ht=T.scissorTest}else gt.copy(_t).multiplyScalar(Mt).round(),At.copy(ft).multiplyScalar(Mt).round(),Ht=xt;if(st!==0&&(K=F),lt.bindFramebuffer(L.FRAMEBUFFER,K)&&lt.drawBuffers(T,K),lt.viewport(gt),lt.scissor(At),lt.setScissorTest(Ht),Q){let Ot=$t.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ot.__webglTexture,st)}else if(Ft){let Ot=V;for(let Vt=0;Vt<T.textures.length;Vt++){let ne=$t.get(T.textures[Vt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Vt,ne.__webglTexture,st,Ot)}}else if(T!==null&&st!==0){let Ot=$t.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ot.__webglTexture,st)}q=-1};function $o(T){let V=$t.get(T);return(V.__readFormat!==T.format||V.__readType!==T.type)&&(V.__readFormat=T.format,V.__readType=T.type,V.__formatReadable=Gt.textureFormatReadable(T.format),V.__typeReadable=Gt.textureTypeReadable(T.type)),V}this.readRenderTargetPixels=function(T,V,st,K,Q,Ft,Kt,Ot=0){if(!(T&&T.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=$t.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Kt!==void 0&&(Vt=Vt[Kt]),Array.isArray(Vt)&&(Vt=Vt[0]),Vt){let ne=lt.getBoundFramebuffer(L.READ_FRAMEBUFFER);lt.bindFramebuffer(L.READ_FRAMEBUFFER,Vt);try{let ae=T.textures[Ot],ve=ae.format,jt=ae.type;T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ot);let he=$o(ae);if(he.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=T.width-K&&st>=0&&st<=T.height-Q&&L.readPixels(V,st,K,Q,Ct.convert(ve),Ct.convert(jt),Ft)}finally{lt.bindFramebuffer(L.READ_FRAMEBUFFER,ne)}}},this.readRenderTargetPixelsAsync=async function(T,V,st,K,Q,Ft,Kt,Ot=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=$t.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Kt!==void 0&&(Vt=Vt[Kt]),Array.isArray(Vt)&&(Vt=Vt[0]),Vt)if(V>=0&&V<=T.width-K&&st>=0&&st<=T.height-Q){let ne=lt.getBoundFramebuffer(L.READ_FRAMEBUFFER);lt.bindFramebuffer(L.READ_FRAMEBUFFER,Vt);let ae=T.textures[Ot],ve=ae.format,jt=ae.type;T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ot);let he=$o(ae);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Le),L.bufferData(L.PIXEL_PACK_BUFFER,Ft.byteLength,L.STREAM_READ),L.readPixels(V,st,K,Q,Ct.convert(ve),Ct.convert(jt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(L.READ_FRAMEBUFFER,ne);let be=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Qf(L,be,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Le),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ft),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Le),L.deleteSync(be),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,V=null,st=0){let K=Math.pow(2,-st),Q=Math.floor(T.image.width*K),Ft=Math.floor(T.image.height*K),Kt=V!==null?V.x:0,Ot=V!==null?V.y:0;ee.setTexture2D(T,0),lt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,st,0,0,Kt,Ot,Q,Ft),lt.unbindTexture()},this.copyTextureToTexture=function(T,V,st=null,K=null,Q=0,Ft=0){let Kt,Ot,Vt,ne,ae,ve,jt,he,Le,be=T.isCompressedTexture?T.mipmaps[Ft]:T.image;if(st!==null)Kt=st.max.x-st.min.x,Ot=st.max.y-st.min.y,Vt=st.isBox3?st.max.z-st.min.z:1,ne=st.min.x,ae=st.min.y,ve=st.isBox3?st.min.z:0;else{let Ee=Math.pow(2,-Q);Kt=Math.floor(T.width*Ee),Ot=Math.floor(T.height*Ee),T.isDataArrayTexture?Vt=be.depth:T.isData3DTexture?Vt=Math.floor(be.depth*Ee):Vt=1,ne=0,ae=0,ve=0}K!==null?(jt=K.x,he=K.y,Le=K.z):(jt=0,he=0,Le=0);let De=Ct.convert(V.format),un=Ct.convert(V.type),Zt;V.isData3DTexture?(ee.setTexture3D(V,0),Zt=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ee.setTexture2DArray(V,0),Zt=L.TEXTURE_2D_ARRAY):(ee.setTexture2D(V,0),Zt=L.TEXTURE_2D),lt.activeTexture(L.TEXTURE0),lt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),lt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),lt.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let yn=lt.getParameter(L.UNPACK_ROW_LENGTH),Te=lt.getParameter(L.UNPACK_IMAGE_HEIGHT),$n=lt.getParameter(L.UNPACK_SKIP_PIXELS),gn=lt.getParameter(L.UNPACK_SKIP_ROWS),dr=lt.getParameter(L.UNPACK_SKIP_IMAGES);lt.pixelStorei(L.UNPACK_ROW_LENGTH,be.width),lt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,be.height),lt.pixelStorei(L.UNPACK_SKIP_PIXELS,ne),lt.pixelStorei(L.UNPACK_SKIP_ROWS,ae),lt.pixelStorei(L.UNPACK_SKIP_IMAGES,ve);let Ti=T.isDataArrayTexture||T.isData3DTexture,wi=V.isDataArrayTexture||V.isData3DTexture;if(T.isDepthTexture){let Ee=$t.get(T),$e=$t.get(V),Rn=$t.get(Ee.__renderTarget),ke=$t.get($e.__renderTarget);lt.bindFramebuffer(L.READ_FRAMEBUFFER,Rn.__webglFramebuffer),lt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let rn=0;rn<Vt;rn++)Ti&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$t.get(T).__webglTexture,Q,ve+rn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$t.get(V).__webglTexture,Ft,Le+rn)),L.blitFramebuffer(ne,ae,ne+Kt,ae+Ot,jt,he,jt+Kt,he+Ot,L.DEPTH_BUFFER_BIT,L.NEAREST);lt.bindFramebuffer(L.READ_FRAMEBUFFER,null),lt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Q!==0||T.isRenderTargetTexture||$t.has(T)){let Ee=$t.get(T),$e=$t.get(V);lt.bindFramebuffer(L.READ_FRAMEBUFFER,W),lt.bindFramebuffer(L.DRAW_FRAMEBUFFER,Y);for(let Rn=0;Rn<Vt;Rn++)Ti?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.__webglTexture,Q,ve+Rn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ee.__webglTexture,Q),wi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$e.__webglTexture,Ft,Le+Rn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$e.__webglTexture,Ft),Q!==0?L.blitFramebuffer(ne,ae,ne+Kt,ae+Ot,jt,he,jt+Kt,he+Ot,L.COLOR_BUFFER_BIT,L.NEAREST):wi?L.copyTexSubImage3D(Zt,Ft,jt,he,Le+Rn,ne,ae,Kt,Ot):L.copyTexSubImage2D(Zt,Ft,jt,he,ne,ae,Kt,Ot);lt.bindFramebuffer(L.READ_FRAMEBUFFER,null),lt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else wi?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Zt,Ft,jt,he,Le,Kt,Ot,Vt,De,un,be.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(Zt,Ft,jt,he,Le,be.width,be.height,Vt,De,be.data):L.texSubImage3D(Zt,Ft,jt,he,Le,Kt,Ot,Vt,De,un,be):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ft,jt,he,Kt,Ot,De,un,be.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ft,jt,he,be.width,be.height,De,be.data):L.texSubImage2D(L.TEXTURE_2D,Ft,jt,he,Kt,Ot,De,un,be);lt.pixelStorei(L.UNPACK_ROW_LENGTH,yn),lt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Te),lt.pixelStorei(L.UNPACK_SKIP_PIXELS,$n),lt.pixelStorei(L.UNPACK_SKIP_ROWS,gn),lt.pixelStorei(L.UNPACK_SKIP_IMAGES,dr),Ft===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&L.generateMipmap(Zt),lt.unbindTexture()},this.initRenderTarget=function(T){$t.get(T).__webglFramebuffer===void 0&&ee.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ee.setTextureCube(T,0):T.isData3DTexture?ee.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ee.setTexture2DArray(T,0):ee.setTexture2D(T,0),lt.unbindTexture()},this.resetState=function(){Z=0,O=0,j=null,lt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var oh=class extends Hs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new xe;t.deleteAttribute("uv");let e=new Ye({side:Ge}),n=new Ye,s=new ts(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ie(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new bs(t,n,6),o=new vn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ie(t,ta(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ie(t,ta(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ie(t,ta(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Ie(t,ta(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Ie(t,ta(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Ie(t,ta(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ta(i){return new lo({color:0,emissive:16777215,emissiveIntensity:i})}var Lo={Shafi:"shafi",Hanafi:"hanafi"};function Wp(i){switch(i){case Lo.Shafi:return 1;case Lo.Hanafi:return 2;default:throw"Invalid Madhab"}}var id={MiddleOfTheNight:"middleofthenight",SeventhOfTheNight:"seventhofthenight",TwilightAngle:"twilightangle",recommended(i){return i.latitude>48?id.SeventhOfTheNight:id.MiddleOfTheNight}},ea=id;var ns=class{constructor(t,e){this.latitude=t,this.longitude=e}};var is={Nearest:"nearest",Up:"up",None:"none"};function ss(i,t){let e=i.getFullYear(),n=i.getMonth(),s=i.getDate()+t,r=i.getHours(),a=i.getMinutes(),o=i.getSeconds();return new Date(e,n,s,r,a,o)}function Ps(i,t){return Yn(i,t*60)}function Yn(i,t){return new Date(i.getTime()+t*1e3)}function vi(i,t=is.Nearest){let e=i.getUTCSeconds(),n=e>=30?60-e:-1*e;return t===is.Up?n=60-e:t===is.None&&(n=0),Yn(i,n)}function lh(i){return!(i%4!==0||i%100===0&&i%400!==0)}function sd(i){let t=0,n=[31,lh(i.getFullYear())?29:28,31,30,31,30,31,31,30,31,30,31];for(let s=0;s<i.getMonth();s++)t+=n[s];return t+=i.getDate(),t}function rd(i){return i instanceof Date&&!isNaN(i.valueOf())}function Pe(i){return i*Math.PI/180}function rs(i){return i*180/Math.PI}function ch(i,t){return i-t*Math.floor(i/t)}function An(i){return ch(i,360)}function Xp(i){return i>=-180&&i<=180?i:i-360*Math.round(i/360)}var na={General:"general",Ahmer:"ahmer",Abyad:"abyad"};var as={meanSolarLongitude(i){let t=i,e=280.4664567,n=36000.76983*t,s=3032e-7*Math.pow(t,2),r=e+n+s;return An(r)},meanLunarLongitude(i){let t=i,e=218.3165,n=481267.8813*t,s=e+n;return An(s)},ascendingLunarNodeLongitude(i){let t=i,e=125.04452,n=1934.136261*t,s=.0020708*Math.pow(t,2),r=Math.pow(t,3)/45e4,a=e-n+s+r;return An(a)},meanSolarAnomaly(i){let t=i,e=357.52911,n=35999.05029*t,s=1537e-7*Math.pow(t,2),r=e+n-s;return An(r)},solarEquationOfTheCenter(i,t){let e=i,n=Pe(t),s=(1.914602-.004817*e-14e-6*Math.pow(e,2))*Math.sin(n),r=(.019993-101e-6*e)*Math.sin(2*n),a=289e-6*Math.sin(3*n);return s+r+a},apparentSolarLongitude(i,t){let e=i,s=t+as.solarEquationOfTheCenter(e,as.meanSolarAnomaly(e)),r=125.04-1934.136*e,a=s-.00569-.00478*Math.sin(Pe(r));return An(a)},meanObliquityOfTheEcliptic(i){let t=i,e=23.439291,n=.013004167*t,s=1639e-10*Math.pow(t,2),r=5036e-10*Math.pow(t,3);return e-n-s+r},apparentObliquityOfTheEcliptic(i,t){let e=i,n=t,s=125.04-1934.136*e;return n+.00256*Math.cos(Pe(s))},meanSiderealTime(i){let t=i,e=t*36525+2451545,n=280.46061837,s=360.98564736629*(e-2451545),r=387933e-9*Math.pow(t,2),a=Math.pow(t,3)/3871e4,o=n+s+r-a;return An(o)},nutationInLongitude(i,t,e,n){let s=t,r=e,a=n,o=-17.2/3600*Math.sin(Pe(a)),l=1.32/3600*Math.sin(2*Pe(s)),c=.23/3600*Math.sin(2*Pe(r)),h=.21/3600*Math.sin(2*Pe(a));return o-l-c+h},nutationInObliquity(i,t,e,n){let s=t,r=e,a=n,o=9.2/3600*Math.cos(Pe(a)),l=.57/3600*Math.cos(2*Pe(s)),c=.1/3600*Math.cos(2*Pe(r)),h=.09/3600*Math.cos(2*Pe(a));return o+l+c-h},altitudeOfCelestialBody(i,t,e){let n=i,s=t,r=e,a=Math.sin(Pe(n))*Math.sin(Pe(s)),o=Math.cos(Pe(n))*Math.cos(Pe(s))*Math.cos(Pe(r));return rs(Math.asin(a+o))},approximateTransit(i,t,e){let n=i,s=t,r=e,a=n*-1,o=ch((r+a-s)/360,1),l=ch((12-n/15)/24,1);return o-l>.5?o-1:l-o>.5?o+1:o},correctedTransit(i,t,e,n,s,r){let a=i,o=t,l=e,c=n,h=s,d=r,u=o*-1,f=An(l+360.985647*a),p=An(as.interpolateAngles(c,h,d,a)),m=Xp(f-u-p)/-360;return(a+m)*24},correctedHourAngle(i,t,e,n,s,r,a,o,l,c,h){let d=i,u=t,f=s,p=r,y=a,m=o,g=l,v=c,w=h,M=e.longitude*-1,R=Math.sin(Pe(u))-Math.sin(Pe(e.latitude))*Math.sin(Pe(g)),b=Math.cos(Pe(e.latitude))*Math.cos(Pe(g)),_=rs(Math.acos(R/b)),S=n?d+_/360:d-_/360,D=An(f+360.985647*S),A=An(as.interpolateAngles(p,y,m,S)),U=as.interpolate(g,v,w,S),H=D-M-A,W=as.altitudeOfCelestialBody(e.latitude,U,H)-u,Y=360*Math.cos(Pe(U))*Math.cos(Pe(e.latitude))*Math.sin(Pe(H)),Z=W/Y;return(S+Z)*24},interpolate(i,t,e,n){let s=i-t,r=e-i,a=r-s;return i+n/2*(s+r+n*a)},interpolateAngles(i,t,e,n){let s=An(i-t),r=An(e-i),a=r-s;return i+n/2*(s+r+n*a)},julianDay(i,t,e,n=0){let s=Math.trunc,r=s(t>2?i:i-1),a=s(t>2?t:t+12),o=e+n/24,l=s(r/100),c=s(2-l+s(l/4)),h=s(365.25*(r+4716)),d=s(30.6001*(a+1));return h+d+o+c-1524.5},julianCentury(i){return(i-2451545)/36525},seasonAdjustedMorningTwilight(i,t,e,n){let s=75+.5209090909090909*Math.abs(i),r=75+19.44/55*Math.abs(i),a=75+32.74/55*Math.abs(i),o=75+48.1/55*Math.abs(i),l=(function(){let c=as.daysSinceSolstice(t,e,i);return c<91?s+(r-s)/91*c:c<137?r+(a-r)/46*(c-91):c<183?a+(o-a)/46*(c-137):c<229?o+(a-o)/46*(c-183):c<275?a+(r-a)/46*(c-229):r+(s-r)/91*(c-275)})();return Yn(n,Math.round(l*-60))},seasonAdjustedEveningTwilight(i,t,e,n,s){let r,a,o,l;s===na.Ahmer?(r=62+17.4/55*Math.abs(i),a=62-7.16/55*Math.abs(i),o=62+5.12/55*Math.abs(i),l=62+19.44/55*Math.abs(i)):s===na.Abyad?(r=75+25.6/55*Math.abs(i),a=75+7.16/55*Math.abs(i),o=75+36.84/55*Math.abs(i),l=75+81.84/55*Math.abs(i)):(r=75+25.6/55*Math.abs(i),a=75+2.05/55*Math.abs(i),o=75-9.21/55*Math.abs(i),l=75+6.14/55*Math.abs(i));let c=(function(){let h=as.daysSinceSolstice(t,e,i);return h<91?r+(a-r)/91*h:h<137?a+(o-a)/46*(h-91):h<183?o+(l-o)/46*(h-137):h<229?l+(o-l)/46*(h-183):h<275?o+(a-o)/46*(h-229):a+(r-a)/91*(h-275)})();return Yn(n,Math.round(c*60))},daysSinceSolstice(i,t,e){let n,r=lh(t)?173:172,a=lh(t)?366:365;return e>=0?(n=i+10,n>=a&&(n=n-a)):(n=i-r,n<0&&(n=n+a)),n}},on=as;var Ks=class{constructor(t){let e=on.julianCentury(t),n=on.meanSolarLongitude(e),s=on.meanLunarLongitude(e),r=on.ascendingLunarNodeLongitude(e),a=Pe(on.apparentSolarLongitude(e,n)),o=on.meanSiderealTime(e),l=on.nutationInLongitude(e,n,s,r),c=on.nutationInObliquity(e,n,s,r),h=on.meanObliquityOfTheEcliptic(e),d=Pe(on.apparentObliquityOfTheEcliptic(e,h));this.declination=rs(Math.asin(Math.sin(d)*Math.sin(a))),this.rightAscension=An(rs(Math.atan2(Math.cos(d)*Math.sin(a),Math.cos(a)))),this.apparentSiderealTime=o+l*3600*Math.cos(Pe(h+c))/3600}};var Zn=class{constructor(t,e){let n=on.julianDay(t.getFullYear(),t.getMonth()+1,t.getDate(),0);this.observer=e,this.solar=new Ks(n),this.prevSolar=new Ks(n-1),this.nextSolar=new Ks(n+1);let s=on.approximateTransit(e.longitude,this.solar.apparentSiderealTime,this.solar.rightAscension),r=-50/60;this.approxTransit=s,this.transit=on.correctedTransit(s,e.longitude,this.solar.apparentSiderealTime,this.solar.rightAscension,this.prevSolar.rightAscension,this.nextSolar.rightAscension),this.sunrise=on.correctedHourAngle(s,r,e,!1,this.solar.apparentSiderealTime,this.solar.rightAscension,this.prevSolar.rightAscension,this.nextSolar.rightAscension,this.solar.declination,this.prevSolar.declination,this.nextSolar.declination),this.sunset=on.correctedHourAngle(s,r,e,!0,this.solar.apparentSiderealTime,this.solar.rightAscension,this.prevSolar.rightAscension,this.nextSolar.rightAscension,this.solar.declination,this.prevSolar.declination,this.nextSolar.declination)}hourAngle(t,e){return on.correctedHourAngle(this.approxTransit,t,this.observer,e,this.solar.apparentSiderealTime,this.solar.rightAscension,this.prevSolar.rightAscension,this.nextSolar.rightAscension,this.solar.declination,this.prevSolar.declination,this.nextSolar.declination)}afternoon(t){let e=Math.abs(this.observer.latitude-this.solar.declination),n=t+Math.tan(Pe(e)),s=rs(Math.atan(1/n));return this.hourAngle(s,!0)}};var js={AqrabBalad:"AqrabBalad",AqrabYaum:"AqrabYaum",Unresolved:"Unresolved"},qp=.5,kv=65,hh=i=>!isNaN(i.sunrise)&&!isNaN(i.sunset),Yp=(i,t,e=1,n=1)=>{if(e>Math.ceil(365/2))return null;let s=new Date(t.getTime());s.setDate(s.getDate()+n*e);let r=ss(s,1),a=new Zn(s,i),o=new Zn(r,i);return!hh(a)||!hh(o)?Yp(i,t,e+(n>0?0:1),-n):{date:t,tomorrow:r,coordinates:i,solarTime:a,tomorrowSolarTime:o}},Zp=(i,t,e)=>{let n=new Zn(t,{...i,latitude:e}),s=ss(t,1),r=new Zn(s,{...i,latitude:e});return!hh(n)||!hh(r)?Math.abs(e)>=kv?Zp(i,t,e-Math.sign(e)*qp):null:{date:t,tomorrow:s,coordinates:new ns(e,i.longitude),solarTime:n,tomorrowSolarTime:r}},$p=(i,t,e)=>{let n={date:t,tomorrow:ss(t,1),coordinates:e,solarTime:new Zn(t,e),tomorrowSolarTime:new Zn(ss(t,1),e)};switch(i){case js.AqrabYaum:return Yp(e,t)||n;case js.AqrabBalad:{let{latitude:s}=e;return Zp(e,t,s-Math.sign(s)*qp)||n}default:return n}};var _n=class{madhab=Lo.Shafi;highLatitudeRule=ea.MiddleOfTheNight;adjustments={fajr:0,sunrise:0,dhuhr:0,asr:0,maghrib:0,isha:0};methodAdjustments={fajr:0,sunrise:0,dhuhr:0,asr:0,maghrib:0,isha:0};polarCircleResolution=js.Unresolved;rounding=is.Nearest;shafaq=na.General;constructor(t,e=0,n=0,s=0,r=0){this.method=t,this.fajrAngle=e,this.ishaAngle=n,this.ishaInterval=s,this.maghribAngle=r,this.method===null&&(this.method="Other")}nightPortions(){switch(this.highLatitudeRule){case ea.MiddleOfTheNight:return{fajr:1/2,isha:1/2};case ea.SeventhOfTheNight:return{fajr:1/7,isha:1/7};case ea.TwilightAngle:return{fajr:this.fajrAngle/60,isha:this.ishaAngle/60};default:throw`Invalid high latitude rule found when attempting to compute night portions: ${this.highLatitudeRule}`}}};var Hv={MuslimWorldLeague(){let i=new _n("MuslimWorldLeague",18,17);return i.methodAdjustments.dhuhr=1,i},Egyptian(){let i=new _n("Egyptian",19.5,17.5);return i.methodAdjustments.dhuhr=1,i},Karachi(){let i=new _n("Karachi",18,18);return i.methodAdjustments.dhuhr=1,i},UmmAlQura(){return new _n("UmmAlQura",18.5,0,90)},Dubai(){let i=new _n("Dubai",18.2,18.2);return i.methodAdjustments={...i.methodAdjustments,sunrise:-3,dhuhr:3,asr:3,maghrib:3},i},MoonsightingCommittee(){let i=new _n("MoonsightingCommittee",18,18);return i.methodAdjustments={...i.methodAdjustments,dhuhr:5,maghrib:3},i},NorthAmerica(){let i=new _n("NorthAmerica",15,15);return i.methodAdjustments.dhuhr=1,i},Kuwait(){return new _n("Kuwait",18,17.5)},Qatar(){return new _n("Qatar",18,0,90)},Singapore(){let i=new _n("Singapore",20,18);return i.methodAdjustments.dhuhr=1,i.rounding=is.Up,i},Tehran(){return new _n("Tehran",17.7,14,0,4.5)},Turkey(){let i=new _n("Turkey",18,17);return i.methodAdjustments={...i.methodAdjustments,sunrise:-7,dhuhr:5,asr:4,maghrib:7},i},Other(){return new _n("Other",0,0)}},ad=Hv;var Gv={Fajr:"fajr",Sunrise:"sunrise",Dhuhr:"dhuhr",Asr:"asr",Maghrib:"maghrib",Isha:"isha",None:"none"},nn=Gv;var Nn=class{constructor(t){return this.hours=Math.floor(t),this.minutes=Math.floor((t-this.hours)*60),this.seconds=Math.floor((t-(this.hours+this.minutes/60))*60*60),this}utcDate(t,e,n){return new Date(Date.UTC(t,e,n,this.hours,this.minutes,this.seconds))}};var Jp=55,os=class{constructor(t,e,n){this.coordinates=t,this.date=e,this.calculationParameters=n;let s=new Zn(e,t),r,a,o,l,c,h,d,u;o=new Nn(s.transit).utcDate(e.getFullYear(),e.getMonth(),e.getDate()),a=new Nn(s.sunrise).utcDate(e.getFullYear(),e.getMonth(),e.getDate()),c=new Nn(s.sunset).utcDate(e.getFullYear(),e.getMonth(),e.getDate());let f=ss(e,1),p=new Zn(f,t),y=n.polarCircleResolution;if((!rd(a)||!rd(c)||isNaN(p.sunrise))&&y!==js.Unresolved){let D=$p(y,e,t);s=D.solarTime,p=D.tomorrowSolarTime;let A=[e.getFullYear(),e.getMonth(),e.getDate()];o=new Nn(s.transit).utcDate(...A),a=new Nn(s.sunrise).utcDate(...A),c=new Nn(s.sunset).utcDate(...A)}l=new Nn(s.afternoon(Wp(n.madhab))).utcDate(e.getFullYear(),e.getMonth(),e.getDate());let m=new Nn(p.sunrise).utcDate(f.getFullYear(),f.getMonth(),f.getDate()),g=(Number(m)-Number(c))/1e3;r=new Nn(s.hourAngle(-1*n.fajrAngle,!1)).utcDate(e.getFullYear(),e.getMonth(),e.getDate()),n.method==="MoonsightingCommittee"&&t.latitude>=Jp&&(u=g/7,r=Yn(a,-u));let v=(function(){return n.method==="MoonsightingCommittee"?on.seasonAdjustedMorningTwilight(t.latitude,sd(e),e.getFullYear(),a):(u=n.nightPortions().fajr*g,Yn(a,-u))})();if((isNaN(r.getTime())||v>r)&&(r=v),n.ishaInterval>0)d=Ps(c,n.ishaInterval);else{d=new Nn(s.hourAngle(-1*n.ishaAngle,!0)).utcDate(e.getFullYear(),e.getMonth(),e.getDate()),n.method==="MoonsightingCommittee"&&t.latitude>=Jp&&(u=g/7,d=Yn(c,u));let D=(function(){return n.method==="MoonsightingCommittee"?on.seasonAdjustedEveningTwilight(t.latitude,sd(e),e.getFullYear(),c,n.shafaq):(u=n.nightPortions().isha*g,Yn(c,u))})();(isNaN(d.getTime())||D<d)&&(d=D)}if(h=c,n.maghribAngle){let D=new Nn(s.hourAngle(-1*n.maghribAngle,!0)).utcDate(e.getFullYear(),e.getMonth(),e.getDate());c<D&&d>D&&(h=D)}let w=(n.adjustments.fajr||0)+(n.methodAdjustments.fajr||0),M=(n.adjustments.sunrise||0)+(n.methodAdjustments.sunrise||0),R=(n.adjustments.dhuhr||0)+(n.methodAdjustments.dhuhr||0),b=(n.adjustments.asr||0)+(n.methodAdjustments.asr||0),_=(n.adjustments.maghrib||0)+(n.methodAdjustments.maghrib||0),S=(n.adjustments.isha||0)+(n.methodAdjustments.isha||0);this.fajr=vi(Ps(r,w),n.rounding),this.sunrise=vi(Ps(a,M),n.rounding),this.dhuhr=vi(Ps(o,R),n.rounding),this.asr=vi(Ps(l,b),n.rounding),this.sunset=vi(c,n.rounding),this.maghrib=vi(Ps(h,_),n.rounding),this.isha=vi(Ps(d,S),n.rounding)}timeForPrayer(t){return t===nn.Fajr?this.fajr:t===nn.Sunrise?this.sunrise:t===nn.Dhuhr?this.dhuhr:t===nn.Asr?this.asr:t===nn.Maghrib?this.maghrib:t===nn.Isha?this.isha:null}currentPrayer(t=new Date){return t>=this.isha?nn.Isha:t>=this.maghrib?nn.Maghrib:t>=this.asr?nn.Asr:t>=this.dhuhr?nn.Dhuhr:t>=this.sunrise?nn.Sunrise:t>=this.fajr?nn.Fajr:nn.None}nextPrayer(t=new Date){return t>=this.isha?nn.None:t>=this.maghrib?nn.Isha:t>=this.asr?nn.Maghrib:t>=this.dhuhr?nn.Asr:t>=this.sunrise?nn.Dhuhr:t>=this.fajr?nn.Sunrise:nn.Fajr}};var ia=class{constructor(t){let e=t.date,n=ss(e,1),r=(new os(t.coordinates,n,t.calculationParameters).fajr.getTime()-t.maghrib.getTime())/1e3;this.middleOfTheNight=vi(Yn(t.maghrib,r/2)),this.lastThirdOfTheNight=vi(Yn(t.maghrib,r*(2/3)))}};var We={stand:{foot:[0,.1,.11],knee:[.02,.5,.1],hip:[-.01,.93,.08],neck:[-.01,1.435,0],head:[.035,1.575,0],elbow:[-.01,1.12,.27],hand:[.185,1.13,.035],dir:[.12,.1,-1],palm:[-1,0,0],look:[.38,0,0]},ruku:{foot:[0,.1,.12],knee:[-.03,.5,.12],hip:[-.15,.93,.08],neck:[.36,.995,0],head:[.5,.985,0],elbow:[.2,.73,.25],hand:[.05,.53,.13],dir:[.3,-1,.05],palm:[-1,-.3,0],look:[1.3,0,0]},sujud:{foot:[-.47,.12,.12],knee:[0,.1,.13],hip:[-.13,.55,.09],neck:[.36,.27,0],head:[.5,.125,0],elbow:[.33,.2,.3],hand:[.52,.03,.23],dir:[1,0,-.05],palm:[0,-1,0],look:[1.75,0,0]},sit:{foot:[-.36,.06,.1],knee:[.27,.13,.17],hip:[-.2,.27,.08],neck:[-.16,.775,0],head:[-.115,.915,0],elbow:[-.12,.47,.25],hand:[.13,.285,.15],dir:[1,-.12,-.12],palm:[0,-1,0],look:[.3,0,0]}};We.sujud.feet=[1.8,0,0];We.sit.feet=[Math.PI,0,0];We.stand.feet=We.ruku.feet=[0,0,0];We.dua={...We.sit,elbow:[-.02,.52,.23],hand:[.17,.74,.095],dir:[.45,.88,-.08],palm:[-.9,.4,-.2],look:[.12,0,0]};We.read={...We.sit,elbow:[-.04,.47,.24],hand:[.2,.53,.12],dir:[.6,.6,-.45],palm:[-.2,.5,-1],look:[.5,0,0]};We.up={...We.stand,elbow:[-.02,1.13,.26],hand:[.05,.83,.25],dir:[.1,-1,-.03],palm:[0,0,-1],look:[.15,0,0]};We.raise={...We.stand,elbow:[.02,1.15,.31],hand:[.07,1.5,.19],dir:[0,1,-.06],palm:[1,0,0],look:[.2,0,0]};We.call={...We.stand,elbow:[.08,1.35,.37],hand:[.03,1.59,.13],dir:[-.25,.9,-.5],palm:[.6,0,-1],look:[-.12,0,0]};We.callR=We.callL=We.call;var Vv={salamR:-1,salamL:1,callR:-.55,callL:.55},Wv=Object.keys(We.stand),Kp=["#c4936f","#c99a76","#a97652","#b88460","#8f5f42","#cfa27f","#9d6a49","#c08d69","#ad7a56","#7f5238","#c79671","#b58160","#bd8963","#c99c78"],Xv=["#8b8781","#1d1510","#221913","#15100d","#120d0b","#3a271a","#1a1310","#57504a","#241a14","#0f0c0b","#2b1d14","#1b1411","#19110d","#2a1c13"],jp=[1.02,1,.97,1.03,.985,1.015,.96,1,1.035,.975,1.01,.99,1.02,.98],qv=[1.06,.97,1.02,.95,1.05,.98,1.08,1.03,.96,1,1.05,.98,1.03,.97],Ve=(i,t,e)=>i+(t-i)*e,uh=[[-.09,.055,.058],[-.02,.0585,.0625],[.03,.084,.074],[.085,.14,.09],[.15,.182,.102],[.3,.2,.118],[.5,.188,.122],[.75,.176,.122],[.95,.186,.134],[1.1,.196,.14],[1.5,.2,.138],[2,.2,.134]];function Yv(i){let t=1;for(;t<uh.length-1&&i>uh[t][0];)t++;let e=uh[t-1],n=uh[t],s=Math.min(1,Math.max(0,(i-e[0])/(n[0]-e[0]))),r=s*s*(3-2*s);return[Ve(e[1],n[1],r),Ve(e[2],n[2],r)]}var ra=36,aa=30,oa=14,la=30,Ls=18,Ds=14;function Zv(){let i=[],t=0;for(let[e,n]of[[ra,aa],[oa,la],[Ls,Ds],[Ls,Ds]]){for(let s=0;s<e-1;s++)for(let r=0;r<n;r++){let a=t+s*n+r,o=t+s*n+(r+1)%n;i.push(a,a+n,o,o,a+n,o+n)}t+=e*n}return[new Uint16Array(i),t]}var[ud,fh]=Zv();function $v(i,t,e,n,s){let r=Math.hypot(t[0]-i[0],t[1]-i[1]),a=Math.hypot(e[0]-t[0],e[1]-t[1]),o=Math.min(.45,s/r),l=Math.min(.45,s/a),c=(p,y,m)=>[Ve(p[0],y[0],m),Ve(p[1],y[1],m),y[0]-p[0],y[1]-p[1]];if(n<=1-o)return c(i,t,n);if(n>=1+l)return c(t,e,n-1);let h=(n-1+o)/(o+l),d=c(i,t,1-o),u=c(t,e,l),f=1-h;return[f*f*d[0]+2*f*h*t[0]+h*h*u[0],f*f*d[1]+2*f*h*t[1]+h*h*u[1],f*(t[0]-d[0])+h*(u[0]-t[0]),f*(t[1]-d[1])+h*(u[1]-t[1])]}var sa=new z,ii=new z,si=new z,Qp=new Ae;function ph(i,t,e,n){let s=0,r=(y,m,g)=>{i[s++]=y,i[s++]=Math.max(m,.012),i[s++]=g},{neck:a,hip:o,knee:l,foot:c}=t,h=Math.min(1,Math.max(0,((l[0]-o[0])*(c[0]-l[0])+(l[1]-o[1])*(c[1]-l[1]))/(.42*.4)*.5+.5)),d=1-h;for(let y=0;y<ra;y++){let m=ra-7,g=Ve(1.97,1.96,h),v=Math.min(1,y/m),w=Math.max(0,y-m-1)/5,M=v<.36?-.05+v/.36*.25:.2+(v-.36)/.64*(g-.2),R=Math.sqrt(Math.max(0,1-w*w)),[b,_,S,D]=$v(a,o,l,M+w*.26*d,.16),A=Math.hypot(S,D)||1,U=-D/A,H=S/A,[F,W]=Yv(M),Y=F*R,Z=W*R,O=Math.min(1,Math.max(0,(M-.25)*1.2));for(let j=0;j<aa;j++){let q=j/aa*Math.PI*2,nt=Math.cos(q),gt=Math.sin(q),At=1+O*(.018*Math.cos(q*5+e)+.012*Math.cos(q*9+e*2.3))+d*O*.035*Math.sin(M*17+gt*2+e),Ht=Math.sign(nt)*Math.pow(Math.abs(nt),.88)*Y*n*At,it=gt*Z*At+(M<.35&&M>0?-.012*Math.sin(M/.35*Math.PI):0);r(Ht,_+H*it,-(b+U*it))}}for(let y=0;y<oa;y++){let m=y/(oa-1),g=m*m,v=Ve(Ve(.07,-.12,h),Ve(1.06,.77,h),m),w=Ve(l[0],c[0],v),M=Ve(l[1],Ve(c[1]-.045,c[1],d),v),R=c[0]-l[0],b=c[1]-l[1],_=Math.hypot(R,b),S=-b/_,D=R/_,A=Ve(Ve(.2,.185,d),Ve(.215,.2,d),m),U=Ve(Ve(.134,.1,d),Ve(.168,.085,d),m);for(let H=0;H<la;H++){let F=H/la*Math.PI*2,W=Math.cos(F),Y=Math.sin(F),Z=1+.018*Math.cos(F*5+e)+.012*Math.cos(F*9+e*2.3)+g*h*(.05*Math.cos(F*7+e)+.035*Math.cos(F*12+e*1.7)),O=Y*U*Z;r(Math.sign(W)*Math.pow(Math.abs(W),.88)*A*n*Z,M+D*O,-(w+S*O))}}let u=o[0]-a[0],f=o[1]-a[1],p=Math.hypot(u,f);for(let y of[-1,1]){let m=[a[0]+u/p*.085,a[1]+f/p*.1,.118*n],g=t.elbow,v=t.hand,w=t.dir,M=Math.hypot(...w)||1,R=[v[0]-w[0]/M*.07,v[1]-w[1]/M*.07,v[2]-w[2]/M*.07];si.set(1,0,0);for(let b=0;b<Ls;b++){let _=Math.max(0,b-2.6)/(Ls-3.6),S=b<3?(b-2.6)*.055:_*2,D=.3,A,U,H=(Z,O,j)=>[0,1,2].map(q=>Ve(Z[q],O[q],j)),F=(Z,O)=>[0,1,2].map(j=>Z[j]-O[j]);if(S<1-D)A=H(m,g,S),U=F(g,m);else if(S>1+D)A=H(g,R,S-1),U=F(R,g);else{let Z=(S-1+D)/(2*D),O=H(m,g,1-D),j=H(g,R,D);A=H(H(O,g,Z),H(g,j,Z),Z),U=F(H(g,j,Z),H(O,g,Z))}sa.set(U[2]*y,U[1],-U[0]).normalize(),si.addScaledVector(sa,-si.dot(sa)).normalize(),ii.crossVectors(sa,si);let W=(_<.5?Ve(.088,.073,Math.min(1,_*2.4)):Ve(.073,.068,(_-.5)*2))*Math.sqrt(Math.min(1,b/2.6+.02)),Y=1+.05*Math.sin(_*40+e)*Math.exp(-Math.pow((_-.5)*5,2));for(let Z=0;Z<Ds;Z++){let O=Z/Ds*Math.PI*2,j=Math.cos(O)*W*Y,q=Math.sin(O)*W*Y*(1+.05*Math.cos(O*3+e));r(A[2]*y+si.x*j+ii.x*q,A[1]+si.y*j+ii.y*q,-A[0]+si.z*j+ii.z*q)}}}}function mh(i,t,e,n=0,s=0){return ii.set(i.dir[2]*t,i.dir[1],-i.dir[0]).normalize(),si.set(-i.palm[2]*t,-i.palm[1],i.palm[0]),si.addScaledVector(ii,-si.dot(ii)).normalize(),sa.crossVectors(ii,si).multiplyScalar(-t),e.makeBasis(sa,ii,si).setPosition(i.hand[2]*t-ii.x*.08,i.hand[1]-ii.y*.08+n+s*.3,-i.hand[0]-ii.z*.08-s)}function dd(i){let t=[],e=n=>(n=Math.min(1,Math.max(0,n)),n*n*(3-2*n));for(let n=0;n<i.length;n+=3){let s=e((-.028-i[n+1])/.095)*e((i[n+2]+.072)/.02);s>0&&t.push([n,s])}return t}var tm=new Ae,dh=new z;function fd(i,t,e,n,s){let r=n.neck[0]-n.hip[0],a=n.neck[1]-n.hip[1],o=Math.hypot(r,a),l=r/o,c=a/o;tm.copy(s).invert();for(let[h,d]of e){let u=i[h],f=i[h+2]-.018,p=Math.max(1,Math.hypot(u/.0475,f/.0495));u/=p,f=f/p+.004;let y=i[h+1]*1.12+.128;dh.set(u,n.neck[1]+c*y+l*f,-(n.neck[0]+l*y)+c*f).applyMatrix4(tm),t[h]=Ve(i[h],dh.x,d),t[h+1]=Ve(i[h+1],dh.y,d),t[h+2]=Ve(i[h+2],dh.z,d)}}var ca=9,ri=20,pd=()=>{let i=[];for(let t=0;t<ca-1;t++)for(let e=0;e<ri;e++){let n=t*ri+e,s=t*ri+(e+1)%ri;i.push(n,s,n+ri,s,s+ri,n+ri)}return i},od=new z,Do=new z,ld=new z,cd=new z,Qs=new z;function md(i,t,e){let n=t.neck[0]-t.hip[0],s=t.neck[1]-t.hip[1],r=Math.hypot(n,s),a=n/r,o=s/r;od.set(0,o,-a),Do.set(0,a,o),ld.set(0,1,0).transformDirection(e),cd.set(0,0,1).transformDirection(e),Qs.set(0,-.035,.002).applyMatrix4(e);let l=t.neck[1]-o*.045+Do.y*.003,c=-t.neck[0]+a*.045+Do.z*.003,h=Math.hypot(Qs.y-l,Qs.z-c)*.4,d=0;for(let u=0;u<ca;u++){let f=u/(ca-1),p=1-f,y=p*p*p,m=3*p*p*f,g=3*p*f*f,v=f*f*f,w=y*l+m*(l+od.y*h)+g*(Qs.y-ld.y*h)+v*Qs.y,M=y*c+m*(c+od.z*h)+g*(Qs.z-ld.z*h)+v*Qs.z,R=Do.y*p+cd.y*f,b=Do.z*p+cd.z*f,_=.0478-.003*Math.sin(f*Math.PI),S=.05-.004*Math.sin(f*Math.PI);for(let D=0;D<ri;D++){let A=D/ri*Math.PI*2;i[d++]=Math.cos(A)*_,i[d++]=w+R*Math.sin(A)*S,i[d++]=M+b*Math.sin(A)*S}}}var gd=(i,t)=>new Ne(.052,.037,.42,i,t,!0).translate(0,.21,0),hd=new z,em=new z,Jv=new On,Kv=new z(0,1,0),jv=new z(1,1,1);function _d(i,t,e,n){return hd.set(i[2]*e*.85,i[1]-.01,-i[0]),em.set(t[2]*e,t[1],-t[0]).sub(hd).normalize(),n.compose(hd,Jv.setFromUnitVectors(Kv,em),jv)}function Qv(i,t){let e=document.createElement("canvas");e.width=320,e.height=110;let n=e.getContext("2d");n.textAlign="center",n.lineJoin="round",n.strokeStyle="rgba(20,12,6,.75)",n.fillStyle="#fff6e2",n.font="400 28px 'Reem Kufi'",n.lineWidth=6,n.strokeText(i,160,36),n.fillText(i,160,36),n.font="600 46px 'Reem Kufi'",n.lineWidth=8,n.strokeText(t,160,86),n.fillText(t,160,86);let s=new Ln(e);s.colorSpace=en;let r=new Fi(new Ui({map:s,depthTest:!1,transparent:!0,toneMapped:!1}));return r.scale.set(.66,.227,1),r.renderOrder=5,r}function tM(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");t.fillStyle="#dfd8ce",t.fillRect(0,0,128,128);for(let[n,s]of[[19,"#21130b"],[16,"#4a2d19"],[8,"#080505"]])t.fillStyle=s,t.beginPath(),t.arc(64,64,n,0,7),t.fill();let e=new Ln(i);return e.colorSpace=en,e}function eM(){let i=document.createElement("canvas");i.width=128,i.height=180;let t=i.getContext("2d");t.fillStyle="#fbf4df",t.fillRect(0,0,128,180),t.strokeStyle="#2f7d5c",t.lineWidth=5,t.strokeRect(8,8,112,164),t.strokeStyle="#c69a3f",t.lineWidth=2,t.strokeRect(13,13,102,154),t.fillStyle="#2a241c";for(let n=26;n<160;n+=11)for(let s=20;s<106;s+=5+(s*7+n)%9)t.fillRect(s,n+(s*3+n)%3,3+(s+n)%6,3);let e=new Ln(i);return e.colorSpace=en,e}function nm(i,t,e,n){let s=(v,w)=>new w(Uint8Array.from(atob(v),M=>M.charCodeAt(0)).buffer),r=Object.fromEntries(Object.keys(t).filter(v=>v!=="eyes"&&v!=="low").map(v=>{let w=new Ce,M=s(t[v].p,Int16Array),R=new Float32Array(M.length);for(let b=0;b<M.length;b++)R[b]=M[b]/1e4;if(w.setAttribute("position",new Re(R,3)),w.setIndex(new Re(s(t[v].i,Uint16Array),1)),t[v].c){let b=s(t[v].c,Uint8Array),_=new Float32Array(b.length);for(let S=0;S<b.length;S++)_[S]=b[S]/255;w.setAttribute("color",new Re(_,3))}return w.computeVertexNormals(),[v,w]})),a=new Ye({color:"#f4f1ea",roughness:.92,side:je}),o=new Ye({color:"#fbf9f3",roughness:1}),l=new Ye({map:tM(),roughness:.12}),c=new hn(.0142,20,14,Math.PI,Math.PI),h=new Ye({map:eM(),roughness:.9}),d=new Ye({color:"#14543a",roughness:.5}),u=document.createElement("canvas");u.width=u.height=64;let f=u.getContext("2d"),p=f.createRadialGradient(32,32,4,32,32,32);p.addColorStop(0,"rgba(20,4,4,.75)"),p.addColorStop(1,"rgba(20,4,4,0)"),f.fillStyle=p,f.fillRect(0,0,64,64);let y=new an({map:new Ln(u),transparent:!0,depthWrite:!1}),m=gd(12,3),g=dd(r.head.attributes.position.array);return e.map((v,w)=>{let M=new Tn;i.add(M),M.scale.setScalar(jp[w]);let R=(xt,X,ot=M,ct=!0)=>{let G=new Ie(xt,X);return G.castShadow=ct,G.receiveShadow=!0,ot.add(G),G},b=new Ye({color:Kp[w],roughness:.58}),_=new Ye({color:Kp[w],roughness:.58,vertexColors:!0}),S=new Ye({color:Xv[w],roughness:.95,vertexColors:!0}),D=new Ce;D.setIndex(new Re(ud,1));let A=new Re(new Float32Array(fh*3),3).setUsage(Ao);D.setAttribute("position",A);let U=R(D,a);U.frustumCulled=!1;let H=new Tn;M.add(H),H.scale.set(.97+w*5%7*.011,1,.98+w*3%5*.01);let F=new Ce;F.setIndex(r.head.index),F.setAttribute("color",r.head.attributes.color),F.setAttribute("position",r.head.attributes.position.clone()),F.setAttribute("normal",r.head.attributes.normal.clone());let W=new Ce;W.setIndex(pd()),W.setAttribute("position",new Re(new Float32Array(ca*ri*3),3)),R(W,b).frustumCulled=!1,R(F,_,H);let Y=9;R(r.beard,S,H,!1).scale.set(1,1+w%4*.02-.02,1+w%3*.012-.008),R(r.brows,S,H,!1);for(let xt of t.eyes)R(c,l,H,!1).position.set(...xt);let O=R(r.cap,w?o:a,H);if(!w){O.scale.set(1.035,1.03,1.035);let xt=16,X=48,ot=[],ct=[];for(let k=0;k<xt;k++)for(let et=0;et<X;et++){let $=k/(xt-1),tt=(et/(X-1)-.5)*Ve(4.75,4.1,$),ut=$*$*(3-2*$),pt=1+$*(.05*Math.cos(tt*9)+.03*Math.cos(tt*15+1));if(ot.push(Math.sin(tt)*Ve(.0875,.165,ut)*pt,Ve(.088,-.2,$)-.05*$*Math.cos(tt),Math.cos(tt)*Ve(.119,.15,ut)*pt+.004),k<xt-1&&et<X-1){let L=k*X+et;ct.push(L,L+X,L+1,L+1,L+X,L+X+1)}}let G=new Ce;G.setAttribute("position",new pe(ot,3)),G.setIndex(ct),G.computeVertexNormals(),R(G,a,H)}let j=[-1,1].map(xt=>{let X=R(r.hand,b,M,!1);return X.matrixAutoUpdate=!1,[xt,X]}),q=[-1,1].map(xt=>{let X=R(r.foot,b,M,!1);return X.scale.x=-xt,[xt,X]}),nt=[-1,1].map(xt=>[xt,R(m,b,M,!1)]),gt=R(new Ne(.0035,.007,.2,6),new Ye({color:"#d9d2c2",roughness:1}),M,!1),At=new Tn;M.add(At);for(let xt of[-1,1]){let X=new Tn;R(new xe(.135,.008,.19),d,X);let ot=R(new xe(.125,.012,.178),h,X);ot.position.y=.009,X.position.x=xt*.064,X.rotation.z=xt*.16,At.add(X)}let Ht=new Ie(new Me(1,1),y);Ht.rotation.x=-Math.PI/2,Ht.renderOrder=1,M.add(Ht);let[it,Tt]=v.split(" "),wt=Qv(it,Tt);i.add(wt);let Et=structuredClone(We.sit),Mt=[n[w][0],n[w][1],0],Xt=0,ce=0,_t=0,ft=(xt,X,ot,ct,G)=>{let k=We[xt]||We.sit,et=0;for(let lt of Wv)for(let se=0;se<3;se++){let $t=(k[lt][se]-Et[lt][se])*ct;Et[lt][se]+=$t,et+=Math.abs($t)}for(let lt=0;lt<3;lt++)Mt[lt]+=(X[lt]-Mt[lt])*ct*.6;Xt+=(ot-Xt)*ct*.6,ce+=((Vv[xt]||0)*1.15-ce)*ct;let $=Math.sin(G/1e3*1.3+w*1.7)*.0025;(et>4e-4||_t<3)&&(_t=et>4e-4?0:_t+1,ph(A.array,Et,w*1.37,qv[w]),A.needsUpdate=!0,D.computeVertexNormals()),H.position.set(0,Et.head[1]+$,-Et.head[0]),H.rotation.set(-Et.look[0]+$*4,ce,0,"YXZ"),(_t<3||Math.abs(ce-Y)>.004)&&(Y=ce,H.updateMatrix(),fd(r.head.attributes.position.array,F.attributes.position.array,g,Et,H.matrix),F.attributes.position.needsUpdate=!0,md(W.attributes.position.array,Et,H.matrix),W.attributes.position.needsUpdate=!0,W.computeVertexNormals(),_t&&F.computeVertexNormals());for(let[lt,se]of j){let $t=(xt==="stand"||xt.startsWith?.("stand"))&&lt>0?.028:0;mh(Et,lt,Qp,$,$t),se.matrix.copy(Qp),se.matrixWorldNeedsUpdate=!0}for(let[lt,se]of q)se.position.set(Et.foot[2]*lt*.85,Et.foot[1],-Et.foot[0]),se.rotation.set(-Et.feet[0],-lt*.12*(1-Et.feet[0]/3),0);for(let[lt,se]of nt)se.matrixAutoUpdate=!1,_d(Et.foot,Et.knee,lt,se.matrix),se.matrixWorldNeedsUpdate=!0;let tt=Et.hip[0]-Et.neck[0],ut=Et.hip[1]-Et.neck[1],pt=Math.hypot(tt,ut),L=-ut/pt,Pt=tt/pt;gt.position.set(0,Et.neck[1]+ut/pt*.13+Pt*.098,-(Et.neck[0]+tt/pt*.13+L*.098)),gt.rotation.x=Math.atan2(tt,-ut)*-1+.06,At.visible=xt==="read",At.position.set(0,Et.hand[1]+.045,-Et.hand[0]-.035),At.rotation.x=.75;let qt=Math.min(Et.hip[1],1),Gt=1.05-qt*.35;Ht.position.set(0,.006,-(Et.knee[0]+Et.hip[0])/2+(qt<.7?.02:0)),Ht.scale.set(.85,Gt+(Et.neck[1]<.5?.5:0),1),M.position.set(Mt[0],Mt[2],Mt[1]),M.rotation.y=Xt,wt.position.set(Mt[0],Mt[2]+Math.max(Et.head[1],Et.hip[1])*jp[w]+.27,Mt[1]-(Xt>1?-1:1)*Et.head[0])};return ft.at=()=>new z(Mt[0],Mt[2]+Et.neck[1],Mt[1]),ft.label=wt,ft})}function gh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ce;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=im(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][u]);let p=im(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function im(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Mn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Re(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let y=h.getComponent(u,p);o.setComponent(u+d,p,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var nM=new Float64Array(1),XE=new Int32Array(nM.buffer);var iM=25.2048,sM=55.2708,rM=258.3,ai=Math.PI/180;function sm(i,t,e=0){let n=23.439*ai,s=t*ai,r=e*ai,a=Math.atan2(Math.sin(s)*Math.cos(n)-Math.tan(r)*Math.sin(n),Math.cos(s)),o=Math.asin(Math.sin(r)*Math.cos(n)+Math.cos(r)*Math.sin(n)*Math.sin(s)),l=(280.46062+360.98564737*i+sM)*ai-a,c=iM*ai,h=Math.asin(Math.sin(c)*Math.sin(o)+Math.cos(c)*Math.cos(o)*Math.cos(l)),d=Math.atan2(-Math.sin(l),Math.tan(o)*Math.cos(c)-Math.sin(c)*Math.cos(l))-rM*ai;return new z(Math.sin(d)*Math.cos(h),Math.sin(h),-Math.cos(d)*Math.cos(h))}function aM(i){let t=(i-144e5)/864e5-10957.5,e=(357.528+.9856003*t)*ai,n=280.46+.9856474*t+1.915*Math.sin(e)+.02*Math.sin(2*e),s=(134.963+13.064993*t)*ai,r=(93.272+13.22935*t)*ai,a=(297.85+12.190749*t)*ai,o=218.316+13.176396*t+6.289*Math.sin(s)+1.274*Math.sin(2*a-s)+.658*Math.sin(2*a);return{sun:sm(t,n),moon:sm(t,o,5.128*Math.sin(r)),lit:(1-Math.cos((o-n)*ai))/2}}var ls=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Ln(n);return s.colorSpace=en,s.anisotropy=8,s},rm=i=>()=>(i=i*16807%2147483647)/2147483647;function am(i,{W:t,BACK:e,FRONT:n,DOOR_Z:s}){let r=new Tn;i.add(r);let a=rm(77),o={top:{value:new te},low:{value:new te},sun:{value:new z(0,1,0)},moon:{value:new z(0,1,0)},night:{value:0},warm:{value:0},time:{value:0}},l=new Ie(new hn(70,48,24),new ei({side:Ge,depthWrite:!1,toneMapped:!1,uniforms:o,vertexShader:"varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 top, low, sun, moon; uniform float night, warm, time; varying vec3 d;
      float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(vec3(i, 1.)), hash(vec3(i + vec2(1, 0), 1.)), f.x), mix(hash(vec3(i + vec2(0, 1), 1.)), hash(vec3(i + 1., 1.)), f.x), f.y); }
      void main() {
        vec3 v = normalize(d); float h = max(v.y, 0.), near = max(dot(v, sun), 0.);
        vec3 c = mix(low, top, pow(h, .55));
        c += vec3(1., .42, .12) * warm * pow(near, 5.) * (1. - h) * .55;
        vec2 q = v.xz / (h + .12) * 1.6 + time * .004; float cloud = noise(q) * .55 + noise(q * 2.3 + 7.) * .3 + noise(q * 5.1) * .15;
        c = mix(c, mix(low * 1.15 + .04, vec3(1., .62, .42), warm * .6), smoothstep(.56, .86, cloud) * smoothstep(.02, .2, h) * (1. - night * .85) * .7);
        c += vec3(1., .93, .75) * (smoothstep(.99955, .99985, dot(v, sun)) * 2. + pow(near, 260.) * .6) * step(-.02, sun.y);
        vec3 cell = floor(v * 90.); float s = hash(cell); vec3 at = (cell + .5) / 90.; c += vec3(.9, .95, 1.) * step(.992, s) * smoothstep(.0045, .0, distance(v, normalize(at) * length(v))) * night * (.6 + .4 * sin(time * 2. + s * 900.)) * smoothstep(.03, .25, h);
        float r = .024; vec3 e = v - moon * dot(v, moon); float m = length(e) / r;                  // the moon is a ball lit by the sun
        if (dot(v, moon) > 0. && moon.y > -.03) { if (m < 1.) { vec3 n = normalize(e / r - moon * sqrt(1. - m * m)); float l = smoothstep(-.03, .12, dot(n, sun)); c = mix(c, vec3(1., .96, .85) * (.85 + .15 * noise(e.xy / r * 3. + e.z / r * 2.)), l * mix(.35, 1., night)); } c += vec3(.55, .62, .8) * exp(-m * .5) * .16 * night; }
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`}));l.position.set(0,-2,7),l.renderOrder=-10,r.add(l);let c=G=>(k,et,$)=>{k.clearRect(0,0,et,$);let tt=rm(5),ut=0;for(let[pt,L]of[["#a9b7cb",.62],["#8b9cb6",.42]])for(ut=0;ut<et;){let Pt=14+tt()*34,qt=$*(L*(.35+tt()*tt()*1.1)),Gt=$-qt;if(k.fillStyle=pt,G?tt()<.3||tt():(k.fillRect(ut,Gt,Pt,qt),tt()<.3?k.fillRect(ut+Pt/2-1,Gt-18,2,18):tt()),G)for(let lt=Gt+4;lt<$-8;lt+=6)for(let se=ut+3;se<ut+Pt-3;se+=5)tt()<.34&&(k.fillStyle=tt()<.7?"#ffd48a":"#cfe4ff",k.fillRect(se,lt,2,3));ut+=Pt+tt()*26}for(let pt of[.18,.57,.83]){let L=et*pt;if(G){k.fillStyle="#8dffb0";for(let Pt of[-46,46])k.fillRect(L+Pt-5,$*.45,10,4);k.fillStyle="#ffe2a0";for(let Pt=-32;Pt<34;Pt+=9)k.fillRect(L+Pt,$*.82,4,12)}else{k.fillStyle="#e4dccb";for(let Pt of[-46,46])k.fillRect(L+Pt-4,$*.3,8,$*.7),k.fillRect(L+Pt-7,$*.46,14,5),k.beginPath(),k.moveTo(L+Pt-5,$*.3),k.lineTo(L+Pt,$*.17),k.lineTo(L+Pt+5,$*.3),k.fill();k.fillRect(L-38,$*.74,76,$*.26),k.beginPath(),k.arc(L,$*.74,24,Math.PI,0),k.fill()}}},h=(G,k)=>{G.wrapS=Fn,G.repeat.x=2;let et=new Ie(new Ne(62,62,13,64,1,!0),new an({map:G,side:Ge,transparent:!0,depthWrite:!1,toneMapped:!1,...k}));return et.position.set(0,5.2,7),et.renderOrder=-9,r.add(et),et.material},d=h(ls(2048,256,c(!1))),u=h(ls(2048,256,c(!0)),{blending:gi}),f={value:0},p=G=>new an({toneMapped:!1,...G}),y=p({map:ls(512,512,(G,k,et)=>{G.fillStyle="#5d8f3e",G.fillRect(0,0,k,et);for(let $=0;$<9e3;$++)G.fillStyle=["#6fa349","#4c7a33","#7fb356","#42702f"][a()*4|0],G.globalAlpha=.5,G.fillRect(a()*k,a()*et,1.5,4);G.globalAlpha=1})});y.map.wrapS=y.map.wrapT=Fn,y.map.repeat.set(34,34);let m=p({map:ls(256,256,(G,k,et)=>{for(let $=0;$<4;$++)for(let tt=0;tt<4;tt++){let ut=205+a()*26|0;G.fillStyle=`rgb(${ut},${ut-9},${ut-26})`,G.fillRect(tt*64,$*64,64,64),G.strokeStyle="#a3967d",G.lineWidth=3,G.strokeRect(tt*64,$*64,64,64)}})});m.map.wrapS=m.map.wrapT=Fn;let g=p({map:ls(64,256,(G,k,et)=>{let $=G.createLinearGradient(0,0,k,0);$.addColorStop(0,"#4d3a27"),$.addColorStop(.4,"#a08160"),$.addColorStop(1,"#45331f"),G.fillStyle=$,G.fillRect(0,0,k,et);for(let tt=0;tt<et;tt+=16){G.strokeStyle="#3c2c1b",G.lineWidth=3,G.beginPath();for(let ut=0;ut<=k;ut+=16)G.lineTo(ut,tt+ut/16%2*9);G.stroke()}})});g.map.wrapS=g.map.wrapT=Fn;let v=ls(256,128,(G,k,et)=>{G.clearRect(0,0,k,et);for(let $=0;$<46;$++)for(let tt of[-1,1]){let ut=4+$*5.1,pt=et*.46*Math.sin(Math.min(1,($+6)/18)*1.57)*(1-Math.pow($/46,3)*.75);G.strokeStyle=["#5f8f3a","#79a94a","#4c7a30"][($+(tt>0))%3],G.lineWidth=3.1,G.beginPath(),G.moveTo(ut,et/2),G.lineTo(Math.min(k,ut+pt*.55),et/2+tt*pt),G.stroke()}G.strokeStyle="#a9b765",G.lineWidth=4,G.beginPath(),G.moveTo(0,et/2),G.lineTo(k,et/2),G.stroke()}),w=ls(256,256,(G,k,et)=>{G.clearRect(0,0,k,et);for(let $=0;$<420;$++){let tt=a()*6.28,ut=Math.sqrt(a())*106;G.save(),G.translate(k/2+Math.cos(tt)*ut,et/2+Math.sin(tt)*ut),G.rotate(a()*6.28),G.fillStyle=["#3f6d2c","#588a3a","#73a549","#35602a","#86b558"][a()*5|0],G.beginPath(),G.ellipse(0,0,11,4.6,0,0,7),G.fill(),G.restore()}}),M=G=>{let k=p({map:G,alphaTest:.45,side:je,vertexColors:!0});return k.onBeforeCompile=et=>{et.uniforms.wind=f,et.vertexShader=`uniform float wind;
`+et.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float hi = max(0., position.y - 1.); transformed.x += sin(wind * .9 + position.z * .7 + position.y) * .022 * hi; transformed.z += cos(wind * .7 + position.x) * .014 * hi;`)},k},R=M(v),b=M(w),_=[],S=[],D=[],A=(G,k)=>{let et=G.attributes.position,$=new Float32Array(et.count*3);for(let tt=0;tt<et.count;tt++)$.fill(k(et.getX(tt),et.getY(tt),et.getZ(tt)),tt*3,tt*3+3);return G.setAttribute("color",new Re($,3)),G},U=(G,k,et)=>{let $=(a()-.5)*.5,tt=a()*6.28,ut=new Ne(.13,.2,et,9,6,!0),pt=ut.attributes.position;for(let Pt=0;Pt<pt.count;Pt++){let qt=pt.getY(Pt)+et/2;pt.setXYZ(Pt,pt.getX(Pt)+$*(qt/et)**2,qt,pt.getZ(Pt))}ut.attributes.uv.array.forEach((Pt,qt,Gt)=>{qt%2&&(Gt[qt]=Pt*et/1.2)}),_.push(ut.translate(G,0,k));let L=24;for(let Pt=0;Pt<L;Pt++){let qt=Pt/L,Gt=1.05-qt*1.75,lt=2+a()*.5,se=new Me(lt,.85,6,2),$t=se.attributes.position;for(let ee=0;ee<$t.count;ee++){let C=$t.getX(ee)/lt+.5,E=$t.getY(ee);$t.setXYZ(ee,C*lt*Math.cos(Gt*(1-C*.5)),Math.sin(Gt)*C*lt-C*C*(1.15+qt*.5)-Math.abs(E)*.45,E)}A(se,(ee,C,E)=>.62+.38*Math.min(1,Math.max(0,1-qt*.7+Math.hypot(ee,E)*.12))),S.push(se.rotateY(tt+Pt*2.39996).translate(G+$,et,k))}},H=(G,k,et,$)=>{_.push(new Ne(.09,.17,et,8,1,!0).translate(G,et/2,k));for(let tt=0;tt<3;tt++)_.push(new Ne(.03,.08,$*1.2,6,1,!0).translate(0,$*.6,0).rotateZ(.7).rotateY(tt*2.1+G).translate(G,et*.85,k));for(let tt=0;tt<46;tt++){let ut=a()*6.28,pt=Math.acos(1-a()*1.5),L=$*(.55+a()*.45),Pt=$*(.75+a()*.35),qt=Math.sin(pt)*Math.cos(ut)*L,Gt=Math.cos(pt)*L*.75,lt=Math.sin(pt)*Math.sin(ut)*L;D.push(A(new Me(Pt,Pt),()=>.5+.5*Math.min(1,Math.max(0,.5+Gt/$*.7))).rotateX(a()*3).rotateY(a()*6.28).translate(G+qt,et+$*.55+Gt,k+lt))}};for(let G of[-1,1]){for(let k=e-3;k<n+3;k+=3.3)Math.abs(k-s)>1.9&&U(G*(t+3.4+a()*.8),k+a()*.6,3.6+a()*1.3);for(let k=e-5;k<n+6;k+=4.1)Math.abs(k-s)>2.6&&H(G*(t+8+a()*3),k+a(),2+a()*.7,1.7+a()*.6);for(let k=n+3;k<n+20;k+=3.6)U(G*5.7,k,3.8+a());for(let k=n+5;k<n+22;k+=5)H(G*(10+a()*3),k,2.3,2)}for(let G of[-9,-6.2,-3,.4,3.4,6.4,9.2])(Math.abs(G)>5?U:H)(G,e-4.5-a()*2,Math.abs(G)>5?4.2:2.2,1.9);let F=[],W=[],Y=(G,k,et,$)=>{F.push(A(new xe(et,.5,$,Math.ceil(et/.5),1,Math.ceil($/.5)),(tt,ut)=>.55+(ut>0?.4:0)).translate(G,.25,k));for(let tt=0;tt<(et+$)*7;tt++)W.push([G+(a()-.5)*et,.5+a()*.05,k+(a()-.5)*$])};for(let G of[-1,1])Y(G*(t+1.9),(e+s-1.8)/2,.7,s-1.8-e),Y(G*(t+1.9),(n+s+1.8)/2,.7,n-s-1.8),Y(G*4.75,n+11,.6,16);let Z=w.clone();Z.wrapS=Z.wrapT=Fn,Z.repeat.set(9,1.2);let O=p({map:Z,vertexColors:!0}),j=p({vertexColors:!0}),q=W.map(([G,k,et],$)=>{let tt=new Ws(.045,0).translate(G,k,et),ut=new te(["#f2f0ff","#e84a7a","#ffcf4a","#d9468f"][$%4]),pt=tt.attributes.position.count,L=new Float32Array(pt*3);for(let Pt=0;Pt<pt;Pt++)L.set([ut.r,ut.g,ut.b],Pt*3);return tt.setAttribute("color",new Re(L,3)),tt}),nt=(G,k)=>{let et=new Ie(gh(G.map($=>$.index?$.toNonIndexed():$)),k);return r.add(et),et};nt(_,g),nt(S,R),nt(D,b),nt(F,O),nt(q,j);let gt=new Ie(new pi(66,48).rotateX(-Math.PI/2),y);gt.position.set(0,-.05,7),r.add(gt);let At=(G,k,et,$)=>{let tt=new Me(et,$).rotateX(-Math.PI/2),ut=tt.attributes.uv;for(let pt=0;pt<ut.count;pt++)ut.setXY(pt,ut.getX(pt)*et/2,ut.getY(pt)*$/2);return tt.translate(G,-.03,k)};nt([At(0,n+13,8.6,26),...[-1,1].flatMap(G=>[At(G*(t+9),s,18,3.2),At(G*(t+.75),(n+e)/2,1.5,n-e)])],m);let Ht=[],it=new Ui({map:ls(128,128,G=>{let k=G.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,"rgba(255,244,214,1)"),k.addColorStop(.12,"rgba(255,218,140,.85)"),k.addColorStop(.4,"rgba(255,180,90,.22)"),k.addColorStop(1,"rgba(255,160,70,0)"),G.fillStyle=k,G.fillRect(0,0,128,128)}),blending:gi,transparent:!0,depthWrite:!1,toneMapped:!1}),Tt=(G,k)=>{Ht.push(new Ne(.03,.05,1.9,7).translate(G,.95,k)),Ht.push(new hn(.1,10,8).translate(G,1.95,k));let et=new Fi(it);et.position.set(G,1.95,k),et.scale.setScalar(1.9),r.add(et);let $=new Ie(new pi(2.1,24).rotateX(-Math.PI/2),wt);$.position.set(G,-.02,k),r.add($)},wt=new an({map:ls(64,64,G=>{let k=G.createRadialGradient(32,32,0,32,32,32);k.addColorStop(0,"rgba(255,205,120,.55)"),k.addColorStop(1,"rgba(255,190,100,0)"),G.fillStyle=k,G.fillRect(0,0,64,64)}),blending:gi,transparent:!0,depthWrite:!1,toneMapped:!1});for(let G of[-1,1]){for(let k of[e+2,s-2,s+2,9.8,16.4])Tt(G*(t+2.7),k);for(let k of[n+3,n+9,n+15])Tt(G*4,k)}nt(Ht,p({color:"#2b2f3d"}));let Et=[y,m,g,R,b,O,j],Mt=new te("#fff6e2"),Xt=new te("#ff9f6b"),ce=new te("#4a6ab8"),_t=new te,ft=G=>new te(G),xt=[ft("#2f7fd0"),ft("#bfe0f3")],X=[ft("#3d4f93"),ft("#f3a27a")],ot=[ft("#050a1e"),ft("#15264d")],ct=-1e9;return{world:r,tick(G){if(f.value=o.time.value=G/1e3%5e4,Math.abs(G-ct)<5e3)return;ct=G;let{sun:k,moon:et}=aM(G),$=Math.asin(k.y)/ai,tt=(Pt,qt)=>{let Gt=Math.min(1,Math.max(0,($-Pt)/(qt-Pt)));return Gt*Gt*(3-2*Gt)},ut=tt(-1,14),pt=tt(-15,-1),L=1-tt(-13,-4);o.sun.value.copy(k),o.moon.value.copy(et),o.night.value=L,o.warm.value=pt*(1-tt(3,18));for(let[Pt,qt]of[[0,o.top],[1,o.low]])qt.value.copy(ot[Pt]).lerp(X[Pt],pt).lerp(xt[Pt],ut);_t.copy(ce).multiplyScalar(.3).lerp(Xt.clone().multiplyScalar(.5),pt).lerp(Mt,ut);for(let Pt of Et)Pt.color.copy(_t);d.color.copy(o.low.value).lerp(ft("#ffffff"),ut*.45).multiplyScalar(.45+ut*.5),u.opacity=L,it.opacity=1-tt(-2,2),wt.opacity=(1-tt(-2,2))*.8}}}var da=.72,xh=3.3,Ze=20,fe=7.6,ie=-5.2,sn=6.2,ha=3.5,No=.2,tr=[2.55,-4.35,1.12],ua="#c79a45";function Oe(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Ln(s);return r.colorSpace=en,r.anisotropy=8,n&&(r.wrapS=r.wrapT=Fn,r.repeat.set(...n)),r}var Se=(i,t,e,n,s,r=8,a=0)=>{i.beginPath();for(let o=0;o<r*2;o++){let l=o*Math.PI/r+a,c=o%2?s:n;i.lineTo(t+Math.cos(l)*c,e+Math.sin(l)*c)}i.closePath()};function xd(i,t,e,n,s,r,a=128){i.fillStyle=n,i.fillRect(0,0,t,e);for(let o=0;o<=e;o+=a)for(let l=0;l<=t;l+=a)Se(i,l+a/2,o+a/2,a*.46,a*.33,8,Math.PI/8),i.fillStyle=s,i.fill(),i.lineWidth=a*.03,i.strokeStyle=r,i.stroke(),Se(i,l+a/2,o+a/2,a*.27,a*.16,8),i.fillStyle=n,i.fill(),i.stroke(),i.beginPath(),i.arc(l+a/2,o+a/2,a*.07,0,7),i.fillStyle=r,i.fill(),Se(i,l,o,a*.2,a*.1,4,0),i.fillStyle=s,i.fill(),i.stroke()}function yd(i,t,e,n,s,r=1){i.fillStyle=n,i.fillRect(0,0,t,e);let a=r,o=()=>(a=a*16807%2147483647)/2147483647;for(let l=0;l<26;l++){let c=o()*t,h=o()*e,d=.6+o()*.5;i.beginPath(),i.moveTo(c,h);for(let u=0;u<40;u++)d+=(o()-.5)*.5,c+=Math.cos(d)*t/50,h+=Math.sin(d)*e/50,i.lineTo(c,h);i.strokeStyle=s,i.globalAlpha=.05+o()*.14,i.lineWidth=.5+o()*3,i.stroke()}i.globalAlpha=1}function hs(i,t,e,n,s,r){for(let[a,o,l,c]of[[r,e*.22,e*.3,1.1],[s,-e*.16,-e*.22,1],[n,0,0,.82]])i.save(),i.translate(o,l),i.lineWidth=e*c,i.strokeStyle=a,t(),i.stroke(),i.restore()}function oM(i,t,e,n,s,r,a,o,l){i.fillStyle=s,i.fillRect(0,0,t,e),i.lineJoin="round";let c=n*.5;for(let h=0;h<=e;h+=n)for(let d=0;d<=t;d+=n){let u=d+n/2,f=h+n/2;for(let p=0;p<8;p++){let y=p*Math.PI/4+Math.PI/8;i.save(),i.translate(u,f),i.rotate(y);let m=()=>{i.beginPath(),i.moveTo(c*.1,0),i.quadraticCurveTo(c*.27,-c*.13,c*.46,0),i.quadraticCurveTo(c*.27,c*.13,c*.1,0)};m(),i.fillStyle=p%2?l:r,i.fill(),hs(i,m,n*.012,a,a,o),i.restore()}hs(i,()=>Se(i,u,f,c*.72,c*.53,8),n*.045,r,a,o),hs(i,()=>{i.beginPath();for(let p of[0,Math.PI/4])for(let y=0;y<=4;y++){let m=y*Math.PI/2+p;i[y?"lineTo":"moveTo"](u+Math.cos(m)*c,f+Math.sin(m)*c)}},n*.04,r,a,o),hs(i,()=>Se(i,d,h,c*.33,c*.16,4,Math.PI/4),n*.03,r,a,o),i.beginPath(),i.arc(u,f,n*.035,0,7),i.fillStyle=l,i.fill()}}function Uo(i,t,e,n,s,r,a,o,l){let c=Math.hypot(n-t,s-e),h=Math.max(2,Math.round(c/(r*1.9))),d=c/h;i.save(),i.translate(t,e),i.rotate(Math.atan2(s-e,n-t)),i.strokeStyle=a,i.lineWidth=r*.1,i.beginPath(),i.moveTo(0,0);for(let u=0;u<h;u++)i.quadraticCurveTo((u+.5)*d,u%2?r*.75:-r*.75,(u+1)*d,0);i.stroke();for(let u=0;u<h;u++){let f=u%2?1:-1,p=(u+.5)*d;for(let y of[-1,1])i.fillStyle=o,i.beginPath(),i.ellipse(p+y*d*.3,f*r*.02,r*.22,r*.09,y*f*.7,0,7),i.fill();i.fillStyle=l;for(let y=0;y<6;y++){let m=y*Math.PI/3;i.beginPath(),i.arc(p+Math.cos(m)*r*.13,-f*r*.1+Math.sin(m)*r*.13,r*.09,0,7),i.fill()}i.fillStyle=a,i.beginPath(),i.arc(p,-f*r*.1,r*.07,0,7),i.fill()}i.restore()}function lM(i,t,e,n,s,r="#dfe9ff",a="#224590"){let o=(h,d,u)=>"#"+[1,3,5].map(f=>Math.round(parseInt(h.slice(f,f+2),16)*(1-u)+parseInt(d.slice(f,f+2),16)*u).toString(16).padStart(2,"0")).join(""),l=e/n,c=t/s;i.fillStyle=a,i.fillRect(0,0,t,e);for(let h=0;h<n;h++)for(let d=-1;d<=s;d++){let u=(d+(h%2?.5:0))*c,f=h*l,p=h/Math.max(1,n-1),y=o(r,a,p),m=()=>{i.beginPath(),i.moveTo(u,f+l*1.25),i.lineTo(u,f+l*.62),i.quadraticCurveTo(u+c*.06,f+l*.24,u+c/2,f),i.quadraticCurveTo(u+c*.94,f+l*.24,u+c,f+l*.62),i.lineTo(u+c,f+l*1.25),i.closePath()},g=i.createLinearGradient(u,0,u+c,0);g.addColorStop(0,o(y,"#1b120a",.62)),g.addColorStop(.42,o(y,"#ffffff",.2)),g.addColorStop(.58,o(y,"#ffffff",.28)),g.addColorStop(1,o(y,"#1b120a",.5)),m(),i.fillStyle=g,i.fill();let v=i.createLinearGradient(0,f,0,f+l*1.2);v.addColorStop(0,"rgba(15,8,3,.62)"),v.addColorStop(.55,"rgba(15,8,3,.08)"),v.addColorStop(1,"rgba(255,235,190,.18)"),m(),i.fillStyle=v,i.fill(),i.lineWidth=Math.max(2,c*.05),i.strokeStyle="#d9ad58",m(),i.stroke(),Se(i,u+c/2,f+l*.66,c*.13,c*.06),i.fillStyle="#f7dd9c",i.fill()}}function _h(i,t,e,n,s){let a=document.createElement("canvas");a.width=t/8,a.height=e/8;let o=a.getContext("2d");for(let c=0;c<46;c++){let h=Math.random()*t/8,d=Math.random()*e/8,u=(.06+Math.random()*.2)*t/8;for(let f of[-t/8,0,t/8])for(let p of[-e/8,0,e/8]){let y=o.createRadialGradient(h+f,d+p,0,h+f,d+p,u),m=c%2?"150,185,255":"0,4,24";y.addColorStop(0,`rgba(${m},${n})`),y.addColorStop(1,`rgba(${m},0)`),o.fillStyle=y,o.fillRect(h+f-u,d+p-u,u*2,u*2)}}i.imageSmoothingQuality="high",i.drawImage(a,0,0,t,e);let l=i.getImageData(0,0,t,e);for(let c=0;c<l.data.length;c+=4){let h=(Math.random()-.5)*s;l.data[c]+=h,l.data[c+1]+=h,l.data[c+2]+=h*1.3}i.putImageData(l,0,0)}var Fo=(i,t,e,n,s,r)=>{i.beginPath(),i.moveTo(n,e-r),i.lineTo(n,e*.37),i.bezierCurveTo(n,e*.24,t*.36,e*.2,t/2,s),i.bezierCurveTo(t*.64,e*.2,t-n,e*.24,t-n,e*.37),i.lineTo(t-n,e-r),i.closePath()};function cM(i,t,e){i.fillStyle="#0b1f4e",i.fillRect(0,0,t,e),Fo(i,t,e,t*.1,e*.08,e*.05),i.fillStyle="#102a66",i.fill(),i.lineWidth=t*.012,i.strokeStyle="#b8944f",i.stroke(),Fo(i,t,e,t*.15,e*.115,e*.07),i.lineWidth=t*.006,i.strokeStyle="#5f7fc0",i.stroke();for(let n of[0,t])Se(i,n,e*.1,t*.13,t*.06),i.fillStyle="#b8944f",i.fill(),Se(i,n,e*.1,t*.08,t*.04),i.fillStyle="#0b1f4e",i.fill();i.globalAlpha=.5;for(let n=e*.34;n<e*.9;n+=e*.085)for(let s=0;s<4;s++){let r=t*(.26+s*.16);Se(i,r,n+s%2*e*.042,t*.03,t*.013),i.fillStyle="#3d62b0",i.fill()}i.globalAlpha=1,i.fillStyle="#c9a35a",i.fillRect(0,e*.966,t,e*.008),i.fillRect(0,e*.99,t,e*.004),Uo(i,0,e*.982,t,e*.982,t*.04,"#8fa9dd","#5f7fc0","#e6cf97"),_h(i,t,e,.1,13)}function hM(i,t,e,n){let s="#d9b266",r="#f3e3b8",a="#0f2a75",o=n?"#1b3fae":"#1c46b4";i.fillStyle=o,i.fillRect(0,0,t,e),i.fillStyle=a,i.fillRect(t*.035,t*.035,t*.93,e-t*.07),i.fillStyle=o,i.fillRect(t*.145,t*.145,t*.71,e-t*.29);for(let[p,y]of[[.035,.009],[.05,.004],[.132,.004],[.147,.009]])hs(i,()=>{i.beginPath(),i.rect(t*p,t*p,t*(1-2*p),e-t*2*p)},t*y,s,r,"#07153f");let l=t*.09,c=e-l;for(let[p,y,m,g]of[[l,l,t-l,l],[l,c,t-l,c],[l,l,l,c],[t-l,l,t-l,c]])Uo(i,p,y,m,g,t*.07,s,"#7fa0ee",r);for(let p of[l,t-l])for(let y of[l,c])Se(i,p,y,t*.05,t*.028),i.fillStyle=s,i.fill(),Se(i,p,y,t*.025,t*.012),i.fillStyle=a,i.fill();i.save(),i.beginPath(),i.rect(t*.155,t*.155,t*.69,e-t*.31),i.clip(),i.globalAlpha=.75;for(let p of[0,1])for(let y=0;y<3;y++){let m=p?t*(.82-y*.1):t*(.18+y*.1),g=e*(.11+y*.016);Se(i,m,g,t*.035,t*.017,6),i.fillStyle=y%2?r:s,i.fill()}i.globalAlpha=1,Fo(i,t,e,t*.2,e*.1,e*.115);let h=i.createLinearGradient(0,e*.1,0,e*.9);h.addColorStop(0,"#0d2468"),h.addColorStop(1,"#173b9c"),i.fillStyle=h,i.fill(),hs(i,()=>Fo(i,t,e,t*.2,e*.1,e*.115),t*.016,s,r,"#07153f"),hs(i,()=>Fo(i,t,e,t*.235,e*.125,e*.13),t*.006,r,r,"#07153f"),i.restore();let d=t/2;hs(i,()=>{i.beginPath(),i.moveTo(d,e*.13),i.lineTo(d,e*.215)},t*.007,s,r,"#07153f");let u=()=>{i.beginPath(),i.moveTo(d-t*.055,e*.215),i.lineTo(d+t*.055,e*.215),i.lineTo(d+t*.03,e*.24),i.quadraticCurveTo(d+t*.1,e*.262,d+t*.045,e*.292),i.lineTo(d+t*.06,e*.305),i.lineTo(d-t*.06,e*.305),i.lineTo(d-t*.045,e*.292),i.quadraticCurveTo(d-t*.1,e*.262,d-t*.03,e*.24),i.closePath()};u(),i.fillStyle=s,i.fill(),hs(i,u,t*.007,r,r,"#07153f"),Se(i,d,e*.265,t*.028,t*.013),i.fillStyle=a,i.fill();let f=e*.545;for(let[p,y,m]of[[.2,16,s],[.175,16,a],[.15,8,s],[.115,8,"#1c46b4"],[.07,8,r],[.035,8,a]])Se(i,d,f,t*p,t*p*.72,y),i.fillStyle=m,i.fill();for(let p=0;p<8;p++){let y=p*Math.PI/4;i.save(),i.translate(d+Math.cos(y)*t*.24,f+Math.sin(y)*t*.24),i.rotate(y),i.beginPath(),i.moveTo(-t*.03,0),i.quadraticCurveTo(0,-t*.035,t*.045,0),i.quadraticCurveTo(0,t*.035,-t*.03,0),i.fillStyle=p%2?s:r,i.fill(),i.restore()}for(let p of[.4,.7,.8])for(let y of[-1,1]){let m=d+y*t*.17;Se(i,m,e*p,t*.032,t*.014,6),i.fillStyle=s,i.fill()}if(Uo(i,t*.26,e*.855,t*.74,e*.855,t*.06,s,"#7fa0ee",r),n)for(let p of[.36,.74])Uo(i,t*.27,e*p,t*.73,e*p,t*.05,s,"#7fa0ee",r);_h(i,t,e,.13,15)}var Hi=(i,t,e=.62)=>{let n=new Dn,s=i/2;return n.moveTo(-s,0),n.lineTo(-s,t),n.bezierCurveTo(-s,t+s*.75,-s*.45,t+s*(.72+e*.5),0,t+s*(.9+e)),n.bezierCurveTo(s*.45,t+s*(.72+e*.5),s,t+s*.75,s,t),n.lineTo(s,0),n},cs=(i,t,e=0,n=0)=>new mi(Hi(i,t).getPoints(20).map(s=>new yt(s.x+e,s.y+n)));function om(i,t,e){let n=x=>new Ye({roughness:.8,...x}),s=n({color:"#d6a448",metalness:1,roughness:.26}),r=n({color:"#5a3420",roughness:.55}),a=n({color:"#3a2013",roughness:.6}),o=(x,I)=>{let P=x.clone();return P.colorSpace=yi,{map:x,bumpMap:P,...I}},l=n({color:"#86a8e2",roughness:.9}),c=n({map:Oe(512,512,(x,I,P)=>yd(x,I,P,"#4a78c8","#cfdffa",7),[1,1]),roughness:.35}),h=(x,I,P=0,N=0,rt=0,It=!1)=>{let Yt=new Ie(x,I);return Yt.position.set(P,N,rt),Yt.receiveShadow=!0,Yt.castShadow=It,i.add(Yt),Yt},d=(x,I,P)=>h(gh(x.map(N=>N.index?N.toNonIndexed():N)),I,0,0,0,P),u=(x,I,P,N,rt=0)=>(x.rotateY(rt),x.translate(I,P,N),x),f=Oe(1024,1024,(x,I,P)=>{yd(x,I,P,"#d5dff0","#5d7db8",3),x.strokeStyle="rgba(48,78,140,.4)",x.lineWidth=3;for(let N=0;N<=2;N++)x.beginPath(),x.moveTo(N*I/2,0),x.lineTo(N*I/2,P),x.moveTo(0,N*P/2),x.lineTo(I,N*P/2),x.stroke();for(let N of[0,I/2,I])for(let rt of[0,P/2,P])Se(x,N,rt,58,34),x.fillStyle="#1b3774",x.fill(),Se(x,N,rt,34,18),x.fillStyle="#c9a052",x.fill()},[6,7]);h(new Me(fe*2,Ze-ie).rotateX(-Math.PI/2),n({map:f,roughness:.13,metalness:.05,envMapIntensity:1.6}),0,0,(Ze+ie)/2);let p=(x,I,P)=>new oo({...o(x,{bumpScale:I}),roughness:1,sheen:1,sheenRoughness:.42,sheenColor:new te("#2c4fb8"),envMapIntensity:.5,...P}),y=3.15+.62,m=y-1.75*5+.3,g=da*14.5,v=Oe(512,974,cM,[14.5,(y-m)/1.75]);v.offset.x=.25;let w=v.clone();w.repeat.set(14.5,8),h(new Me(g,y-m).rotateX(-Math.PI/2),p(v,1.2),0,.005,(y+m)/2),h(new Me(g,14).rotateX(-Math.PI/2),p(w,1.2),0,.005,y+7);let M=Oe(1024,128,(x,I,P)=>{x.fillStyle="#0a1a45",x.fillRect(0,0,I,P);for(let N of[8,P-16])x.fillStyle="#c9a35a",x.fillRect(0,N,I,8);Uo(x,0,P/2,I,P/2,62,"#c9a35a","#6d8fd8","#f0dfb4"),_h(x,I,P,.08,14)},[6,1]),R=[],b=y+14-m;for(let x of[-1,1])R.push(u(new Me(b,.3).rotateX(-Math.PI/2),x*(g/2-.15),.009,m+b/2,Math.PI/2));R.push(u(new Me(g,.3).rotateX(-Math.PI/2),0,.01,m+.15),u(new Me(g,.3).rotateX(-Math.PI/2),0,.01,y+13.85)),d(R,p(M,1));let _=[!1,!0].map(x=>Oe(640,x?1120:1216,(I,P,N)=>hM(I,P,N,x))),S=Oe(512,64,(x,I,P)=>{x.clearRect(0,0,I,P);for(let N=0;N<I;N+=8){let rt=P*(.72+Math.random()*.26),It=(Math.random()-.5)*7;x.strokeStyle=["#f1e2ba","#dcc083","#c9a35a"][N/8%3],x.lineWidth=5,x.beginPath(),x.moveTo(N+4,0),x.quadraticCurveTo(N+4,rt/2,N+4+It,rt),x.stroke()}x.fillStyle="#c9a35a",x.fillRect(0,0,I,7)}),D=[[],[]],A=[],U=[];e.forEach(([x,I],P)=>{let N=P?.69:1.12,rt=P?1.56:1.96,It=I-(P?.2:.26),Yt=P?Math.sin(P*12.9)*.012:0;D[P?0:1].push(u(new Me(N,rt).rotateX(-Math.PI/2),x,.0245,It,Yt)),A.push(u(new xe(N+.012,.018,rt+.012),x,.015,It,Yt));for(let Nt of[-1,1]){let ge=new Me(N,.075).rotateX(-Math.PI/2);Nt<0&&ge.rotateY(Math.PI),ge.translate(0,.013,Nt*(rt/2+.038)),U.push(u(ge,x,0,It,Yt))}}),D.forEach((x,I)=>d(x,p(_[I],2.2,{sheenRoughness:.34,sheenColor:new te("#4a72e0")}))),d(A,n({color:"#b48c43",roughness:.7})),d(U,n({map:S,alphaTest:.4,roughness:.9,side:je}));let H=new Dn;H.moveTo(-fe,0),H.lineTo(-fe,sn),H.lineTo(fe,sn),H.lineTo(fe,0),H.holes.push(cs(1.9,1.75,0,.001));for(let x of[-6.1,6.1])H.holes.push(cs(1.1,1.9,x,1));let F=(x,I)=>{let P=x.attributes.position,N=x.attributes.uv;for(let rt=0;rt<P.count;rt++)N.setXY(rt,P.getX(rt)/I,P.getY(rt)/I);return x};h(F(new ji(H,20),3),c,0,0,ie);let W=Oe(512,512,(x,I,P)=>xd(x,I,P,"#112a61","#204696","#dcb765"),[1,1]),Y=Oe(512,512,(x,I,P)=>xd(x,I,P,"#112a61","#204696","#a8c6ff"),[1,1]);Y.repeat.set(1.6,1.6);let Z=n({map:Y,roughness:.3});for(let[x,I]of[[-(fe+1.35)/2,fe-1.35],[(fe+1.35)/2,fe-1.35]]){let P=new Me(I,.95);F(P,1.2),h(P,Z,x,.475,ie+.012)}let O=new Ne(.95,.95,1.78,32,1,!0,Math.PI/2,Math.PI),j=Oe(1024,512,(x,I,P)=>xd(x,I,P,"#0f3f63","#2854b3","#e3bd68"),[1.5,1.78]);h(O,n({map:j,roughness:.25,side:Ge}),0,.89,ie).scale.z=.8,h(new pi(1,40,0,Math.PI).rotateX(-Math.PI/2),p(Oe(256,256,(x,I,P)=>{x.fillStyle="#12307e",x.fillRect(0,0,I,P),Se(x,I/2,P*.3,50,28),x.fillStyle="#d9b266",x.fill(),_h(x,I,P,.1,14)}),1),0,.006,ie).scale.z=.8;let q=Oe(2048,1024,(x,I,P)=>lM(x,I,P,7,28));h(new hn(.95,32,16,Math.PI,Math.PI,0,Math.PI/2),n(o(q,{bumpScale:2,roughness:.38,side:Ge})),0,1.75,ie).scale.set(1,1.55,.8);let gt=(x,I,P,N,rt,It,Yt=.1)=>{let Nt=Hi(x+P*2,I+P*.2);return Nt.holes.push(cs(x,I,0,.001)),h(new ti(Nt,{depth:Yt,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:20}),It,N,rt,ie+.005,!0)};gt(1.9,1.75,.1,0,0,s),gt(2.12,1.77,.26,0,0,n({map:W,roughness:.3}),.06),gt(2.66,1.83,.07,0,0,s,.11),d([-1.5,1.5].flatMap(x=>[u(new Ne(.075,.085,2,20),x,1.1,ie+.16),u(new Ne(.13,.08,.2,20),x,2.2,ie+.16),u(new Ne(.1,.14,.16,20),x,.08,ie+.16)]),s,!0);let At=Oe(1024,1024,(x,I,P)=>{oM(x,I,P,512,"#16398c","#c9dafa","#ffffff","#0a1c50","#e0b65c")}),Ht=(x,I)=>{let P=At.clone();return P.wrapS=P.wrapT=Fn,P.repeat.set(x,I),n(o(P,{bumpScale:5,roughness:.8}))},it=[],Tt=[],wt=(x,I,P,N)=>{let rt=new Me(P,N),It=rt.attributes.position,Yt=rt.attributes.uv;for(let Nt=0;Nt<It.count;Nt++)Yt.setXY(Nt,It.getX(Nt),It.getY(Nt));it.push(u(rt,x,I,ie+.02));for(let[Nt,ge,Fe,qe]of[[0,N/2,P+.1,.05],[0,-N/2,P+.1,.05],[P/2,0,.05,N],[-P/2,0,.05,N]])Tt.push(u(new xe(Fe,qe,.06),x+Nt,I+ge,ie+.03))};for(let x of[-1,1])wt(x*3.62,2.62,3.1,3.02),wt(x*6.62,5.42,1.7,.6);wt(0,5.42,11.2,.6),d(it,Ht(.8,.8)),d(Tt,s,!0);let Et=3,Mt=[],Xt=[],ce=(x,I)=>{let N=Math.floor(x/.3)-I%2,rt=sn-.42+I*.14,It=new Dn([[-x/2,0],[x/2,0],[x/2,.15],[-x/2,.15]].map(Nt=>new yt(...Nt)));for(let Nt=0;Nt<N;Nt++){let ge=(Nt-(N-1)/2)*.3,Fe=.3*.4;It.holes.push(new mi([[-Fe,.012],[-Fe,.06],[-Fe*.6,.105],[0,.135],[Fe*.6,.105],[Fe,.06],[Fe,.012]].map(([qe,Un])=>new yt(ge+qe,Un))))}let Yt=new ti(It,{depth:.1,bevelEnabled:!1});return Yt.translate(0,rt,.04+I*.1),Yt},_t=(x,I)=>(I?(x.rotateY(-I*Math.PI/2),x.translate(I*fe,0,(Ze+ie)/2)):x.translate(0,0,ie),x);for(let x of[0,-1,1]){let I=x?Ze-ie:fe*2;for(let P=0;P<Et;P++){Mt.push(_t(ce(I,P),x));let N=new Me(I,.15);N.translate(0,sn-.42+P*.14+.075,.045+P*.1),Xt.push(_t(N,x))}}d(Mt,n({color:"#dbe6fb",roughness:.7})),d(Xt,n({color:"#1e3d7f",roughness:.5}));let ft=(x,I,P,N,rt,It)=>Oe(I,P,Yt=>{Yt.fillStyle=rt,Yt.fillRect(0,0,I,P),Yt.strokeStyle=ua,Yt.lineWidth=P*.05,Yt.strokeRect(P*.05,P*.05,I-P*.1,P-P*.1),Yt.fillStyle=It,Yt.textAlign="center",Yt.textBaseline="middle",Yt.direction="rtl";let Nt=N;do Yt.font=`${Nt}px Amiri`,Nt-=2;while(Yt.measureText(x).width>I*.93);Yt.fillText(x,I/2,P*.53)});h(new Me(11.6,.62),n({map:ft(t.band,2048,110,78,"#102553","#f3d58c"),roughness:.5}),0,4.62,ie+.03),d([4.27,4.97].map(x=>u(new xe(fe*2,.06,.1),0,x,ie+.05)),s);let xt=x=>Oe(256,256,(I,P)=>{I.fillStyle="#0c1d42",I.beginPath(),I.arc(P/2,P/2,126,0,7),I.fill(),I.strokeStyle=ua,I.lineWidth=12,I.beginPath(),I.arc(P/2,P/2,116,0,7),I.stroke(),I.fillStyle="#f6d88e",I.textAlign="center",I.textBaseline="middle",I.font="104px Amiri",I.fillText(x,P/2,P*.5)});for(let[x,I]of[[1.62,"\u0627\u0644\u0644\u0647"],[-1.62,"\u0645\u062D\u0645\u062F"]])h(new pi(.36,40),n({map:xt(I),roughness:.4}),x,3.72,ie+.04);let X=Oe(512,1024,(x,I,P)=>{let N=["#0b46b8","#1f86e0","#123a9a","#e0a52c","#38b2ea","#2a2fa0"];x.fillStyle="#e9b54a",x.fillRect(0,0,I,P);let It=0;for(let Nt=0;Nt<=P;Nt+=128)for(let ge=0;ge<=I;ge+=128){let Fe=ge+64,qe=Nt+64;for(let Un=0;Un<8;Un++){let zn=Un*Math.PI/4;x.beginPath(),x.moveTo(Fe,qe),x.arc(Fe,qe,62,zn-.39,zn+.39),x.fillStyle=N[(It+Un%2*2)%6],x.fill()}Se(x,Fe,qe,46,27,8,Math.PI/8),x.fillStyle=N[(It+4)%6],x.fill(),Se(x,Fe,qe,25,14),x.fillStyle="#ffe7a1",x.fill(),It+=1+(ge===0),Se(x,ge,Nt,34,15,4,0),x.fillStyle="#fff0bf",x.fill()}let Yt=x.createRadialGradient(I/2,P*.42,20,I/2,P*.42,P*.62);Yt.addColorStop(0,"rgba(255,255,240,.42)"),Yt.addColorStop(1,"rgba(10,10,40,.3)"),x.fillStyle=Yt,x.fillRect(0,0,I,P),x.strokeStyle="#1c120a",x.lineJoin="round";for(let Nt=0;Nt<=P;Nt+=128)for(let ge=0;ge<=I;ge+=128){let Fe=ge+64,qe=Nt+64;x.lineWidth=7,Se(x,Fe,qe,46,27,8,Math.PI/8),x.stroke(),x.lineWidth=4,Se(x,Fe,qe,25,14),x.stroke(),Se(x,ge,Nt,34,15,4,0),x.stroke(),x.lineWidth=6;for(let Un=0;Un<8;Un++){let zn=Un*Math.PI/4+.39;x.beginPath(),x.moveTo(Fe+Math.cos(zn)*27,qe+Math.sin(zn)*27),x.lineTo(Fe+Math.cos(zn)*90,qe+Math.sin(zn)*90),x.stroke()}}x.lineWidth=16,x.beginPath(),x.moveTo(I/2,0),x.lineTo(I/2,P);for(let Nt of[.3,.6])x.moveTo(0,P*Nt),x.lineTo(I,P*Nt);x.stroke()}),ot=Oe(768,1024,(x,I,P)=>{let N=Nt=>(Nt/1.5+.5)*I,rt=Nt=>P-Nt/3.14*P,It=()=>{x.beginPath(),Hi(1.5,2).getPoints(24).forEach((Nt,ge)=>x[ge?"lineTo":"moveTo"](N(Nt.x),rt(Nt.y))),x.closePath()};x.clearRect(0,0,I,P),x.fillStyle="rgba(200,225,255,.05)",x.fillRect(0,0,I,P),x.save(),It(),x.clip();let Yt=x.createPattern(X.image,"repeat");Yt.setTransform(new DOMMatrix().scale(.62)),x.lineWidth=150,x.strokeStyle=Yt,x.globalAlpha=.95,It(),x.stroke(),x.globalAlpha=1,x.lineWidth=170,x.globalCompositeOperation="destination-over",x.strokeStyle=ua,It(),x.stroke(),x.globalCompositeOperation="source-over",x.strokeStyle="#a97c2e",x.lineWidth=9,x.beginPath(),x.moveTo(I/2,0),x.lineTo(I/2,P);for(let Nt of[.36,.68])x.moveTo(0,P*Nt),x.lineTo(I,P*Nt);x.stroke(),x.fillStyle="#c79a45";for(let Nt of[.36,.68])Se(x,I/2,P*Nt,26,15),x.fill();x.strokeStyle="#5a3d14",x.lineWidth=14,It(),x.stroke(),x.restore()}),ct=new an({map:ot,transparent:!0,depthWrite:!1,side:je}),G=(x,I)=>{let P=new ji(Hi(x,I),20),N=P.attributes.position,rt=P.attributes.uv;for(let It=0;It<N.count;It++)rt.setXY(It,N.getX(It)/x+.5,N.getY(It)/(I+x*.76));return P};d([-6.1,6.1].map(x=>u(G(1.1,1.9),x,1,ie-.12)),ct);let k=new Dn,et=Ze-ie;k.moveTo(0,0),k.lineTo(0,sn),k.lineTo(et,sn),k.lineTo(et,0);let $=[1.9,5.2,8.5,11.8,15.1,18.4,21.7],tt=$.splice(2,1)[0];for(let x of $)k.holes.push(cs(1.5,2,x,1.05));k.holes.push(cs(1.8,2.05,tt,.001));let ut=[[ie,ie+tt-1],[ie+tt+1,Ze]],pt=F(new ji(k,20),3),L=[];for(let x of[-1,1]){let I=h(pt,x<0?c:new Ye({map:c.map,roughness:.35,side:Ge}),x*fe,0,ie);I.rotation.y=-Math.PI/2,x<0&&(I.material=new Ye({map:c.map,roughness:.35,side:ni})),I.material.side=x<0?Ge:ni;for(let P of $)L.push(u(G(1.5,2),x*(fe+.1),1.05,ie+P,-x*Math.PI/2));for(let[P,N]of ut){let rt=new Me(N-P,.95);F(rt,1.2);let It=h(rt,Z,x*(fe-.012),.475,(P+N)/2);It.rotation.y=-x*Math.PI/2}}d(L,ct);let Pt=[],qt=[];for(let x of[-1,1])for(let I of $){let P=Hi(1.86,2.03);P.holes.push(cs(1.5,2,0,.001));let N=new ti(P,{depth:.07,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:14});N.rotateY(-x*Math.PI/2),N.translate(x*(fe-.01),1.05,ie+I),Pt.push(N),qt.push(u(new xe(.2,.08,2.05),x*(fe-.08),1.02,ie+I))}d(Pt,Ht(2.2,2.2),!0),d(qt,s,!0);let Gt=[];for(let x of[-1,1]){for(let[I,P]of ut)Gt.push(u(new xe(.07,.05,P-I),x*(fe-.03),.97,(I+P)/2),u(new xe(.1,.1,P-I),x*(fe-.05),.05,(I+P)/2));Gt.push(u(new xe(.06,.05,et),x*(fe-.03),4.27,(Ze+ie)/2),u(new xe(.06,.05,et),x*(fe-.03),4.97,(Ze+ie)/2))}for(let x of[-1,1])Gt.push(u(new xe(fe-1.42,.05,.07),x*(fe+1.42)/2,.97,ie+.03));d(Gt,s);let lt=Oe(1024,128,(x,I,P)=>{x.fillStyle="#102553",x.fillRect(0,0,I,P);for(let N=64;N<I;N+=128)Se(x,N,P/2,50,30),x.fillStyle="#1f4085",x.fill(),x.strokeStyle="#d9b266",x.lineWidth=4,x.stroke(),Se(x,N,P/2,24,12),x.fillStyle="#f3d58c",x.fill(),Se(x,N+64,P/2,20,9,4),x.fill()},[14,1]);d([-1,1].map(x=>u(new Me(et,.64),x*(fe-.015),4.62,(Ze+ie)/2,-x*Math.PI/2)),n({map:lt,roughness:.4}));let se=[],$t=[];for(let x of[-1,1]){let I=Hi(2.24,2.08);I.holes.push(cs(1.8,2.05,0,.001));let P=new ti(I,{depth:.1,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:16});P.rotateY(-x*Math.PI/2),P.translate(x*(fe-.01),0,ie+tt),$t.push(P);for(let N of[-1,1]){let rt=new xe(.86,2.1,.06);rt.translate(.43,1.05,0),rt.rotateY(x>0?N*.22:Math.PI-N*.22),se.push(u(rt,x*(fe+.05),0,ie+tt+N*.93))}}d($t,s,!0);let ee=Oe(256,256,(x,I,P)=>{x.fillStyle="#4b2a18",x.fillRect(0,0,I,P);for(let N=0;N<=P;N+=64)for(let rt=0;rt<=I;rt+=64)Se(x,rt+32,N+32,29,17),x.strokeStyle="#b98a48",x.lineWidth=3,x.stroke(),Se(x,rt+32,N+32,13,7),x.fillStyle="#8a5a2c",x.fill()},[2.2,2.2]),C=(x,I=Ze)=>(x.rotateY(Math.PI),x.translate(0,0,I),x),E=[[0,2.3,2.2],[-3.7,1.7,2],[3.7,1.7,2]],J=new Dn;J.moveTo(-fe,0),J.lineTo(-fe,sn),J.lineTo(fe,sn),J.lineTo(fe,0);for(let[x,I,P]of E)J.holes.push(cs(I,P,x,.001));h(C(F(new ji(J,20),3)),new Ye({map:c.map,roughness:.35}),0,0,0);let St=[],mt=[],Lt=[],Ut=[],ht=[],dt=[new xe(11.6,.06,.07),new xe(11.6,.06,.07)];for(let[x,I,P]of E){for(let[N,rt,It]of[[.34,.08,Ut],[.12,.16,St]]){let Yt=Hi(I+N*2,P+N*.15);Yt.holes.push(cs(I,P,0,.001));let Nt=new ti(Yt,{depth:rt,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1,curveSegments:18});Nt.translate(x,0,-.01),It.push(C(Nt))}for(let N of[-1,1]){let rt=new xe(I/2,P+.1,.06);rt.translate(-N*I/4,(P+.1)/2,0),rt.rotateY(N*1.35),mt.push(u(rt,x+N*(I/2+.02),0,Ze+.1))}}for(let[x,I]of[[-fe,-4.9],[-2.5,-1.5],[1.5,2.5],[4.9,fe]]){let P=F(new Me(I-x,.95),1.2);P.translate((x+I)/2,.475,.012),Lt.push(C(P));let N=new xe(I-x,.05,.07);N.translate((x+I)/2,.97,.03),ht.push(C(N))}dt.forEach((x,I)=>{x.translate(0,[4.3,4.94][I],.03),ht.push(C(x))});let Dt=(x,I,P,N)=>{let rt=new Me(x,I),It=rt.attributes.position,Yt=rt.attributes.uv;for(let Nt=0;Nt<It.count;Nt++)Yt.setXY(Nt,It.getX(Nt),It.getY(Nt));return rt.translate(P,N,.02),C(rt)};d([Dt(14.8,.6,0,5.42),Dt(1.6,2.9,6.5,2.65),Dt(1.6,2.9,-6.5,2.65)],Ht(.8,.8)),d(Ut,Ht(1.6,1.6),!0),d(St,s,!0),d(ht,s),d(Lt,Z),d(mt,n({map:ee,roughness:.5}),!0),h(C(new Me(11.6,.6)),n({map:ft(t.door,2048,106,84,"#0a1f57","#f3d58c"),roughness:.5}),0,4.62,-.03);let Jt=[];for(let x=0;x<3;x++)Jt.push(C(ce(fe*2,x)));d(Jt,n({color:"#dbe6fb",roughness:.7}));let B=[],at=[[],[],[]];for(let x of[-1,1]){let I=x*6.55,P=Ze-.28;for(let N of[.06,.42,.78])B.push(u(new xe(1.7,.04,.36),I,N+.001,P));for(let N of[-.85,.85])B.push(u(new xe(.04,.86,.36),I+N,.43,P));for(let[N,rt]of[.08,.44,.8].entries())for(let It=0;It<6;It++)if((It*7+N*3+(x>0))%5)for(let Yt of[-.055,.055]){let Nt=new hn(.5,8,6).scale(.09,.09,.25);at[(It+N)%3].push(u(Nt,I-.68+It*.27+Yt,rt+.035,P))}}d(B,r,!0),["#2a1c14","#5b3a22","#15171c"].forEach((x,I)=>d(at[I],n({color:x,roughness:.6})));let vt=[-3.6,-.2,3.2,6.6,10,13.4,16.8],Ct=[],Bt=[],kt=[];for(let x of[-1,1]){for(let N of vt)Ct.push(u(new Ne(.2,.23,2.7,24),x*5.55,1.65,N)),Bt.push(u(new Ne(.36,.21,.34,8),x*5.55,3.15,N),u(new xe(.74,.1,.74),x*5.55,3.37,N),u(new Ne(.27,.36,.26,8),x*5.55,.16,N),u(new Qi(.225,.025,8,24).rotateX(Math.PI/2),x*5.55,2.94,N));let I=new Dn;I.moveTo(-5.3,0),I.lineTo(-5.3,sn-3.42),I.lineTo(Ze,sn-3.42),I.lineTo(Ze,0);for(let N of vt)I.holes.push(new mi([...Hi(2.75,.12,.5).getPoints(18)].map(rt=>new yt(rt.x+N+1.7,rt.y+.001))));I.holes.push(new mi([...Hi(2.4,.1,.4).getPoints(18)].map(N=>new yt(N.x+6.95,N.y+.001)))),I.holes.pop(),kt.push(u(new ti(I,{depth:.4,bevelEnabled:!1,curveSegments:18}),0,0,0));let P=kt.at(-1);P.translate(0,3.42,-.2),P.rotateY(-Math.PI/2),P.translate(x*5.55,0,0)}let re=[],bt=[],ue=Hi(2.75,.12,.5).getPoints(18).slice(2),Qt=17,zt=x=>{let I=1+x*(ue.length-3),P=Math.floor(I);return ue[P].clone().lerp(ue[Math.min(P+1,ue.length-1)],I-P)},me=x=>{let I=zt(Math.max(0,x-.02)),P=zt(Math.min(1,x+.02)),N=P.sub(I).normalize(),rt=new yt(N.y,-N.x),It=zt(x);return rt.dot(It.clone().sub(new yt(0,.3)))<0?rt.negate():rt};for(let x=0;x<Qt;x++){let I=[0,.5,1].map(It=>(x+It)/Qt),P=I.map(zt),N=I.map(It=>zt(It).add(me(It).multiplyScalar(.34))),rt=new Dn([...P,...N.reverse()]);for(let It of[-1,1])for(let Yt of vt){let Nt=new ti(rt,{depth:.44,bevelEnabled:!1});Nt.translate(Yt+1.7,3.42,-.22),Nt.rotateY(-Math.PI/2),Nt.translate(It*5.55,0,0),(x%2?bt:re).push(Nt)}}d(re,n({color:"#eef3fd",roughness:.6})),d(bt,n({color:"#1d3b7b",roughness:.5})),d(Ct,n({map:Oe(256,512,(x,I,P)=>yd(x,I,P,"#e4ebf7","#4a6db0",11)),roughness:.18}),!0),d(Bt,s,!0),d(kt,l);let tn=Oe(512,512,(x,I,P)=>{x.fillStyle="#c3d4f3",x.fillRect(0,0,I,P),x.strokeStyle="#b98d3f",x.lineWidth=10,x.strokeRect(14,14,I-28,P-28),x.lineWidth=3,x.strokeRect(34,34,I-68,P-68),Se(x,I/2,P/2,190,120),x.fillStyle="#1a3672",x.fill(),x.lineWidth=8,x.stroke(),Se(x,I/2,P/2,125,75,8,Math.PI/8),x.fillStyle="#c3d4f3",x.fill(),x.stroke(),Se(x,I/2,P/2,66,34),x.fillStyle="#b98d3f",x.fill();for(let N of[70,I-70])for(let rt of[70,P-70])Se(x,N,rt,34,16),x.fillStyle="#1a3672",x.fill()},[1,1]),mn=new Dn;mn.moveTo(-fe,ie),mn.lineTo(fe,ie),mn.lineTo(fe,Ze),mn.lineTo(-fe,Ze);let va=new mi;va.absarc(0,No,ha,0,Math.PI*2,!0),mn.holes.push(va);let lr=F(new ji(mn,48),1.9);lr.rotateX(Math.PI/2),h(lr,n({map:tn,roughness:.9,side:ni}),0,sn,0);let Ma=Oe(2048,128,(x,I,P)=>{x.fillStyle="#102553",x.fillRect(0,0,I,P),x.fillStyle=ua,x.fillRect(0,0,I,7),x.fillRect(0,P-7,I,7),x.fillStyle="#f3d58c",x.textAlign="center",x.textBaseline="middle",x.direction="rtl";let N=74;do x.font=`${N}px Amiri`,N-=2;while(x.measureText(t.ring).width>I*.47);for(let rt of[I/4,I*3/4])x.fillText(t.ring,rt,P*.53)});Ma.wrapS=Fn,Ma.repeat.x=-1,h(new Ne(ha,ha,.62,64,1,!0),n({map:Ma,side:Ge,roughness:.6}),0,sn+.31,No);let Sa=Oe(2048,1024,(x,I,P)=>{let N=x.createLinearGradient(0,0,0,P);N.addColorStop(0,"#fff0c4"),N.addColorStop(.12,"#d6ad5a"),N.addColorStop(.3,"#1e3f85"),N.addColorStop(1,"#11285a"),x.fillStyle=N,x.fillRect(0,0,I,P);let rt=24;for(let It=0;It<rt;It++){let Yt=(It+.5)*I/rt;x.strokeStyle=ua,x.lineWidth=7,x.beginPath(),x.moveTo(It*I/rt,0),x.lineTo(It*I/rt,P),x.stroke(),x.fillStyle="#cfe9ff";let Nt=I/rt*.28;x.beginPath(),x.moveTo(Yt-Nt,P*.96),x.lineTo(Yt-Nt,P*.84),x.quadraticCurveTo(Yt-Nt,P*.77,Yt,P*.735),x.quadraticCurveTo(Yt+Nt,P*.77,Yt+Nt,P*.84),x.lineTo(Yt+Nt,P*.96),x.fill(),x.lineWidth=5,x.stroke();for(let ge=0;ge<5;ge++){let Fe=P*(.36+ge*.078),qe=16+ge*4;Se(x,Yt,Fe,qe,qe*.5),x.fillStyle=ge%2?"#e9c877":"#f6ecd2",x.fill()}}for(let It of[.31,.71,.985])x.fillStyle=ua,x.fillRect(0,P*It,I,9)});h(new hn(ha,64,32,0,Math.PI*2,0,Math.PI/2),n({map:Sa,side:Ge,roughness:.55,emissive:"#ffffff",emissiveMap:Sa,emissiveIntensity:.16}),0,sn+.62,No).scale.y=.92,d([sn+.02,sn+.62].map(x=>{let I=new Qi(ha-.03,.06,10,72);return I.rotateX(Math.PI/2),I.translate(0,x,No),I}),s);let cr=new an({color:new te("#ffe2ae").multiplyScalar(1.08),toneMapped:!1}),Wi=n({color:"#ffffff",roughness:.05,metalness:.1,transparent:!0,opacity:.6,emissive:"#ffdca0",emissiveIntensity:.35}),ba=Oe(128,128,x=>{let I=x.createRadialGradient(64,64,0,64,64,64);I.addColorStop(0,"rgba(255,226,170,.9)"),I.addColorStop(.25,"rgba(255,200,120,.3)"),I.addColorStop(1,"rgba(255,180,90,0)"),x.fillStyle=I,x.fillRect(0,0,128,128)}),hr=new Ui({map:ba,blending:gi,depthWrite:!1,transparent:!0,toneMapped:!1}),ms=(x,I,P,N,rt,It)=>{let Yt=[u(new Ne(.015,.015,It-I,6),x,(It+I)/2,P),u(new hn(.13*N,20,14),x,I-.5*N,P),u(new Ne(.03*N,.06*N,1.05*N,12),x,I-.05*N,P)],Nt=[],ge=[];for(let[qe,Un,zn]of rt){let Us=qe*N,Ca=I+Un*N,Ih=new Qi(Us,.028*N,8,56);Ih.rotateX(Math.PI/2),Ih.translate(x,Ca,P),Yt.push(Ih);for(let Ko=0;Ko<zn;Ko++){let jo=Ko/zn*Math.PI*2,Ld=x+Math.cos(jo)*Us,Dd=P+Math.sin(jo)*Us;Yt.push(u(new Ne(.045*N,.02*N,.06*N,8),Ld,Ca+.045*N,Dd)),Nt.push(u(new hn(.036*N,10,8).scale(1,1.8,1),Ld,Ca+.13*N,Dd));for(let gs of[0,.5]){let Nd=jo+gs/zn*Math.PI*2;ge.push(u(new Ws(.032*N).scale(1,2.1,1),x+Math.cos(Nd)*Us,Ca-.11*N-gs*.05,P+Math.sin(Nd)*Us))}if(Ko%2===0){let gs=new Ne(.01*N,.01*N,Us,5);gs.rotateZ(Math.PI/2),gs.translate(Us/2,0,0),gs.rotateY(-jo),gs.translate(x,Ca,P),Yt.push(gs)}}}d(Yt,s),d(Nt,cr),d(ge,Wi);let Fe=new Fi(hr);Fe.position.set(x,I+.05,P),Fe.scale.setScalar(3.1*N),i.add(Fe)};ms(0,5.45,10.2,.7,[[1,-.12,16],[.62,.2,10]],sn),ms(0,5.5,15.6,.6,[[.9,-.12,14],[.5,.2,8]],sn),ms(0,4.55,No,1.1,[[1.15,-.12,20],[.78,.2,14],[.42,.48,8]],sn+.62+ha*.9);for(let x of[-3.6,3.6])ms(x,4.75,-2.6,.62,[[.75,-.1,12],[.42,.22,8]],sn);for(let x of[-3.6,3.6])ms(x,4.75,4.6,.62,[[.75,-.1,12],[.42,.22,8]],sn);let ur=Oe(512,256,(x,I,P)=>{let N=x.createLinearGradient(0,0,0,P);N.addColorStop(0,"#ffd98a"),N.addColorStop(.5,"#fff3cf"),N.addColorStop(1,"#f0a640"),x.fillStyle=N,x.fillRect(0,0,I,P);for(let rt=32;rt<I;rt+=64)Se(x,rt,P*.5,27,15),x.fillStyle="#155f9a",x.fill(),x.strokeStyle="#b07a22",x.lineWidth=4,x.stroke(),Se(x,rt,P*.5,12,6),x.fillStyle="#c23a2a",x.fill();for(let rt of[.16,.82])x.fillStyle="#12507e",x.fillRect(0,P*rt,I,P*.07),x.fillStyle="#d9a441",x.fillRect(0,P*rt-5,I,5),x.fillRect(0,P*(rt+.07),I,5)}),Ea=new an({map:ur}),Ta=[],Ei=[],wa=[],Aa=(x,I,P,N,rt)=>{let It=new Vr([[.05,-.2],[.1,-.17],[.06,-.12],[.15,-.02],[.16,.05],[.08,.13],[.13,.24]].map(([Yt,Nt])=>new yt(Yt*N,Nt*N)),20);Ta.push(u(It,x,I,P));for(let Yt=0;Yt<3;Yt++){let Nt=Yt*2.094,ge=new Ne(.005,.005,.42*N,4);ge.translate(0,.21*N,0),ge.rotateX(-.3),ge.rotateY(Nt),Ei.push(u(ge,x+Math.sin(Nt)*.125*N,I+.22*N,P+Math.cos(Nt)*.125*N))}Ei.push(u(new Ne(.007,.007,rt-I-.6*N,5),x,(rt+I+.6*N)/2,P),u(new hn(.035*N,10,8),x,I+.62*N,P),u(new Qi(.13*N,.012*N,6,20).rotateX(Math.PI/2),x,I+.24*N,P),u(new Ne(.07*N,.045*N,.03*N,12),x,I-.21*N,P)),wa.push([x,I+.03,P,1.1*N])};for(let x of[-1,1])for(let I of vt)Aa(x*5.55,3.35,I+1.7,1.15,5.3);Aa(0,2.28,ie+.02,.72,3.1);let Ra=[],qo=[];for(let x of[-1.8,1.8]){let I=ie+.42,P=new Vr([[.17,0],[.17,.04],[.07,.1],[.035,.2],[.06,.32],[.03,.42],[.03,.85],[.065,.95],[.03,1.03],[.12,1.12],[.12,1.15],[.04,1.15]].map(N=>new yt(...N)),20);Ei.push(u(P,x,0,I)),Ra.push(u(new Ne(.036,.04,.5,14),x,1.4,I)),qo.push(u(new hn(.022,10,8).scale(1,2.4,1),x,1.7,I)),wa.push([x,1.7,I,.8])}d(Ta,Ea),d(Ei,s,!0),d(Ra,n({color:"#f6ead0",roughness:.5,emissive:"#ffb765",emissiveIntensity:.12}),!0),d(qo,cr);for(let[x,I,P,N]of wa){let rt=new Fi(hr);rt.position.set(x,I,P),rt.scale.setScalar(N),i.add(rt)}let Yo=(x,I=128,P=128)=>new an({map:Oe(I,P,x),transparent:!0,depthWrite:!1,toneMapped:!1}),Zo=Yo((x,I,P)=>{x.clearRect(0,0,I,P);let N=x.createLinearGradient(0,P,0,0);N.addColorStop(0,"rgba(18,10,4,.62)"),N.addColorStop(.35,"rgba(18,10,4,.24)"),N.addColorStop(1,"rgba(18,10,4,0)"),x.fillStyle=N,x.fillRect(0,0,I,P)},4,128),$o=Yo(x=>{x.clearRect(0,0,128,128);let I=x.createRadialGradient(64,64,14,64,64,64);I.addColorStop(0,"rgba(12,7,3,.7)"),I.addColorStop(.45,"rgba(12,7,3,.32)"),I.addColorStop(1,"rgba(12,7,3,0)"),x.fillStyle=I,x.fillRect(0,0,128,128)}),T=[],V=[],st=(x,I)=>{let P=new Me(x,I);return P.translate(0,I/2,0),P},K=(Ze+ie)/2,Q=Ze-ie;T.push(u(st(fe*2,1.1).rotateX(Math.PI/2),0,.012,ie),u(st(fe*2,.9),0,0,ie+.035),u(st(fe*2,1.3).rotateX(Math.PI),0,sn-.42,ie+.037));for(let x of[-1,1]){let I=st(Q,1.1).rotateX(-Math.PI/2);T.push(u(I,x*fe,.0125,K,x*Math.PI/2));let P=st(Q,.9);T.push(u(P,x*(fe-.02),0,K,-x*Math.PI/2));let N=st(Q,1.3).rotateX(Math.PI);T.push(u(N,x*(fe-.022),sn-.42,K,x*Math.PI/2));for(let rt of vt)V.push(u(new Me(1.7,1.7).rotateX(-Math.PI/2),x*5.55,.0135,rt))}V.push(u(new Me(1.7,3.6).rotateX(-Math.PI/2),tr[0],.0138,tr[1]+.75));for(let x of[-4.75,4.75])V.push(u(new Me(1.9,1.2).rotateX(-Math.PI/2),x,.0138,ie+.3));e.forEach(([x,I])=>V.push(u(new Me(.8,.95).rotateX(-Math.PI/2),x,.0255,I+.12))),Zo.side=je;let Ft=d(T,Zo),Kt=d(V,$o);Ft.receiveShadow=Kt.receiveShadow=!1,Ft.renderOrder=1,Kt.renderOrder=2;let Ot=new an({map:Oe(64,256,(x,I,P)=>{x.clearRect(0,0,I,P);let N=x.createLinearGradient(0,0,0,P);N.addColorStop(0,"rgba(255,240,205,.5)"),N.addColorStop(1,"rgba(255,240,205,0)"),x.fillStyle=N,x.fillRect(0,0,I,P),x.globalCompositeOperation="destination-in";let rt=x.createLinearGradient(0,0,I,0);rt.addColorStop(0,"rgba(0,0,0,0)"),rt.addColorStop(.3,"#000"),rt.addColorStop(.7,"#000"),rt.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=rt,x.fillRect(0,0,I,P)}),transparent:!0,depthWrite:!1,blending:gi,side:je,opacity:0}),Vt=new an({map:Oe(256,512,(x,I,P)=>{x.fillStyle="#fff3da",x.fillRect(0,0,I,P),x.filter="blur(9px) saturate(1.3)",x.globalAlpha=.4,x.drawImage(X.image,0,0,I,P),x.filter="none",x.globalAlpha=1,x.globalCompositeOperation="destination-in",x.setTransform(I/2,0,0,P/2,I/2,P/2);let N=x.createRadialGradient(0,0,.15,0,0,.98);N.addColorStop(0,"rgba(0,0,0,.95)"),N.addColorStop(.6,"rgba(0,0,0,.45)"),N.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=N,x.fillRect(-1,-1,2,2)}),transparent:!0,depthWrite:!1,blending:gi,opacity:0}),ne=[],ae=[];for(let x of $.slice(0,3)){let I=ie+x;for(let N of[-.4,0,.4]){let rt=new Ce,It=[-fe+.1,3.3,I+N-.35],Yt=[-fe+.1,3.3,I+N+.35];rt.setAttribute("position",new pe([...It,...Yt,-3.1,0,I+N-1.35,-3.1,0,I+N-.45],3)),rt.setAttribute("uv",new pe([0,1,1,1,0,0,1,0],2)),rt.setAttribute("normal",new pe([0,1,0,0,1,0,0,1,0,0,1,0],3)),rt.setIndex([0,2,1,1,2,3]),ne.push(rt)}let P=new Me(1.5,2.7).rotateX(-Math.PI/2);P.rotateY(-Math.PI/2),ae.push(u(P,-3.55,.0275,I-.65))}let ve=d(ae,Vt),jt=d(ne,Ot);ve.receiveShadow=jt.receiveShadow=!1,ve.renderOrder=3,jt.renderOrder=4;let[he,Le,be]=tr,De=[],un=[],Zt=[];for(let x=0;x<5;x++)De.push(u(new xe(.95,be/5*(x+1),.3),he,be/10*(x+1),Le+1.45-x*.28));De.push(u(new xe(.95,be,.75),he,be/2,Le-.1));for(let x of[-.5,.5]){let I=new Dn;I.moveTo(-.45,0),I.lineTo(-.45,be+.85),I.lineTo(.3,be+.85),I.lineTo(1.7,.95),I.lineTo(1.7,0);let P=new ti(I,{depth:.05,bevelEnabled:!1});P.rotateY(-Math.PI/2),P.translate(he+x+.025,0,Le),un.push(P)}d(se,n({map:ee,roughness:.5}),!0),d(De,r,!0),d(un,n({map:ee,roughness:.5}),!0);for(let x of[-.5,.5])for(let I of[-.42,.27])Zt.push(u(new Ne(.03,.035,2.05,10),he+x,be+1.02,Le+I));for(let x of[-.5,.5])Zt.push(u(new hn(.07,12,10),he+x,1.03,Le+1.7));Zt.push(u(new xe(1.2,.1,.92),he,be+2.08,Le-.07),u(new Qa(.03,.3,8),he,be+3.02,Le-.07)),d(Zt,s,!0);let yn=h(new hn(.47,24,14,0,Math.PI*2,0,Math.PI/2),n({color:"#1e3f85",roughness:.35}),he,be+2.13,Le-.07,!0);yn.scale.y=1.55;for(let x of[-4.75,4.75]){let I=[.35,.85,1.35];d([u(new xe(1.1,1.65,.05),x,.83,ie+.08),...I.map(N=>u(new xe(1.1,.04,.32),x,N-.12,ie+.22)),...[-.55,.55].map(N=>u(new xe(.04,1.65,.32),x+N,.83,ie+.22))],a,!0),["#162d5e","#7a1f2b","#1d3f6e","#8a6a24"].forEach((N,rt)=>d(I.flatMap((It,Yt)=>[0,1,2,3].map(Nt=>u(new xe(.055,.26,.2),x-.46+(Nt*4+rt+Yt)%16*.061,It+.035,ie+.22))),n({color:N,roughness:.5})))}let Te=document.createElement("canvas");Te.width=640,Te.height=800;let $n=new Ln(Te);$n.colorSpace=en,$n.anisotropy=8,h(new xe(1.86,2.3,.1),n({color:"#15110d",roughness:.35,metalness:.4}),-2.95,2.27,ie+.06,!0),d([[1.96,.05,0,1.17],[1.96,.05,0,-1.17],[.05,2.38,.97,0],[.05,2.38,-.97,0]].map(([x,I,P,N])=>u(new xe(x,I,.14),-2.95+P,2.27+N,ie+.07)),s),h(new Me(1.76,2.2),new an({map:$n,toneMapped:!1}),-2.95,2.27,ie+.115);let gn=Oe(512,512,(x,I)=>{let P=I/2;x.fillStyle="#fbf6e8",x.beginPath(),x.arc(P,P,250,0,7),x.fill(),Se(x,P,P,150,96,8,Math.PI/8),x.fillStyle="#d6e0f5",x.fill(),x.strokeStyle="#1e3f85",x.lineWidth=4,x.stroke(),x.fillStyle="#102145",x.textAlign="center",x.textBaseline="middle",x.font="600 58px 'Reem Kufi'";for(let N=1;N<=12;N++){let rt=N*Math.PI/6;x.fillText(N,P+Math.sin(rt)*192,P-Math.cos(rt)*192)}for(let N=0;N<60;N++){let rt=N*Math.PI/30,It=N%5?234:226;x.lineWidth=N%5?3:8,x.strokeStyle="#102145",x.beginPath(),x.moveTo(P+Math.sin(rt)*It,P-Math.cos(rt)*It),x.lineTo(P+Math.sin(rt)*244,P-Math.cos(rt)*244),x.stroke()}}),dr=-2.95,Ti=3.84,wi=.345,Ee=new Tn;Ee.position.set(dr,Ti,ie+.05),i.add(Ee);let $e=(x,I,P)=>{let N=new Ie(x,I);return N.position.z=P,Ee.add(N),N};$e(new Qi(wi,.035,14,56),s,.04),$e(new pi(wi,56),n({map:gn,roughness:.5}),.03);let Rn=(x,I,P,N)=>{let rt=x*.72,It=new Me(I,rt);return It.translate(0,rt*.4,0),$e(It,new an({color:P,side:je}),N)},ke=Rn(.28,.032,"#102145",.045),rn=Rn(.42,.022,"#102145",.05),Jn=Rn(.46,.009,"#b3261e",.055);$e(new pi(.025,20),s,.06);let Jo=am(i,{W:fe,BACK:ie,FRONT:Ze,DOOR_Z:xh}),Pd=-1;return{glass:ct,outside:Jo,halo:hr,lampGlass:cr,beam:Ot,tint:Vt,lampBody:Ea,tick(x){let I=x.t/1e3;Jn.rotation.z=-(Math.floor(I)%60)*Math.PI/30,rn.rotation.z=-(I/60%60)*Math.PI/30,ke.rotation.z=-(I/3600%12)*Math.PI/6;let P=Math.floor(I);if(P===Pd)return;Pd=P;let N=Te.getContext("2d"),rt=640;N.fillStyle="#040913",N.fillRect(0,0,rt,800),N.textBaseline="alphabetic",N.textAlign="center";let It=(Yt,Nt,ge,Fe,qe,Un=600,zn="center")=>{N.textAlign=zn,N.fillStyle=qe,N.font=`${Un} ${Fe}px 'Reem Kufi'`,N.fillText(Yt,Nt,ge,600)};It(x.name,rt/2,50,31,"#f2cd7c"),N.shadowColor="#ff3b2f",N.shadowBlur=18,It(x.clock,rt/2,172,128,"#ff5a48"),N.shadowBlur=0,It(x.day,rt/2,218,27,"#d6e0f5",400),It(x.hijri,rt/2,252,27,"#a8bdea",400),N.fillStyle="#19336b",N.fillRect(30,270,rt-60,3),x.rows.forEach(([Yt,Nt,ge],Fe)=>{let qe=316+Fe*47;ge&&(N.fillStyle="#11285b",N.fillRect(30,qe-35,rt-60,46)),It(Yt,54,qe,35,ge?"#fff3c9":"#d6e0f5",ge?600:400,"left"),It(Nt,rt-54,qe,37,ge?"#ffd766":"#a2b9eb",600,"right")}),N.fillStyle="#19336b",N.fillRect(30,624,rt-60,3),It(`Next: ${x.next}`,rt/2,664,30,"#d6e0f5",400),N.shadowColor="#5580de",N.shadowBlur=14,It(x.left,rt/2,738,74,"#82a6f3"),N.shadowBlur=0,It(x.caller,rt/2,780,26,"#f2cd7c",400),$n.needsUpdate=!0}}}var Oo=12,lm=1.08,uM=1.15,dM=1.75,fM=-.35,pM=10,Mh=480,vd=["stand","ruku","up","raise","sujud","sit","dua","salamR","salamL"],yh=vd.length,mM=["#f6f4ee","#f6f4ee","#f3f1ea","#fbfaf6","#f6f4ee","#efe6d2","#dfe5ee","#cfd8e6","#d8cdb8","#b9c3d2","#8d97a8","#e6e0d4"],gM=["#c4936f","#a97652","#b88460","#8f5f42","#cfa27f","#7a4d33","#c79671","#6b432c","#d6ab8a"],_M=["#15100d","#221913","#120d0b","#3a271a","#57504a","#8b8781","#1a1310"],xM=["#fbf9f3","#fbf9f3","#fbf9f3","#efe9da","#e4e9f2","#2f3f66","#3b3027"];function cm(i){let t=2166136261;for(let e of i)t=Math.imul(t^e.charCodeAt(0),16777619);return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function hm(i){let t=[];for(let e=0;e<pM;e++){let n=fM+e*dM,s=i.filter(a=>Math.abs(a[1]-n)<.1).map(a=>a[0]),r=s.length%2||!s.length?0:.5;for(let a=-6+r;a<=6-r;a++){let o=a*da;s.some(l=>Math.abs(l-o)<da*.6)||t.push([o,n,e])}}return t.sort((e,n)=>e[2]-n[2]||Math.abs(e[0])-Math.abs(n[0]))}function um(i,t,e,n,s){let r=cm(i),a=hm(s),o=n.reduce((_,S)=>_+S[1],0),l=e.out.filter(_=>_.type==="led"),c=e.out[0].type==="azan"?e.out[0].dur:0,h;l.length?e.out.some(_=>_.type==="iqamah")?h=a.length:h=8+r()*12|0:h=2+r()*5|0;let d=l.length?l[0].start:0,u=l.length?l.at(-1).start+l.at(-1).dur:0,f=e.out.find(_=>_.type==="iqamah")?.start??d,p=e.out.filter(_=>_.type==="dua"),y=Math.max(u,p.length?p.at(-1).start+p.at(-1).dur:0),m=[];for(let _=0;_<h;_++)m.push(l.length?r()<.1?d-16+r()*14:(c?30-Mh:-20)+Math.pow(r(),.8)*(f-(c?65-Mh:10)):10+r()*420);m.sort((_,S)=>_-S);let g=(_,S,D,A)=>{let U=D,H=(W,Y)=>vh(W,(Y-W.t)*W.speed),F=S.reach.at(-1)/S.speed;for(let W=0;W<700;W++){S.t=U;let Y=_.filter(O=>O.t<U+F&&U<O.t+O.reach.at(-1)/O.speed),Z=!1;for(let O=U;O<U+F&&!Z;O+=.3){let j=H(S,O);Z=Y.some(q=>{if(O<q.t||O>q.t+q.reach.at(-1)/q.speed)return!1;let nt=H(q,O);return Math.hypot(j[0]-nt[0],j[1]-nt[1])<.62})}if(!Z)break;U+=.7}return _.push(S),U},v=[],w=[],M=m.map((_,S)=>{let[D,A]=a[S],U=D<-.1?-1:D>.1?1:r()<.5?-1:1,H=A+.8+r()*.14,F=U*(6.5+r()*.35),W=r()<.6?(r()-.5)*1.3:U*(3.7+(r()-.5)*.6),Y=r()<.78,Z=r()<.65,O=ft=>{let xt=[0];for(let X=1;X<ft.length;X++)xt.push(xt[X-1]+Math.hypot(ft[X][0]-ft[X-1][0],ft[X][1]-ft[X-1][1]));return xt},j=[[U*14,xh+(r()-.5)*.5],[F,xh+(r()-.5)*.3],[F,H],[D,H],[D,A]],q=Y?[[W,Ze+9],[W,Ze-1.6],[D,Math.max(A+2.2,17.5)],[D,A]]:j,nt=O(q),gt=Z?[[D,A],[D,H],[F,H],[F,17.5],[U*4.8,17.5],[W,Ze-1.8],[W,Ze+9]]:j.toReversed(),At=O(gt),Ht=uM*(.9+r()*.22);for(let ft of w)ft.main&&ft.z<A-.5&&Math.abs(ft.x-D)<.5&&(_=Math.max(_,ft.there-(A-ft.z)/ft.speed+1.5-nt.at(-1)/Ht));_=g(v,{path:q,reach:nt,speed:Ht},_,!0);let it=nt.at(-1)/Ht,Tt=_+it,wt=[],Et=r()*.5,Mt=Math.max(Tt+2,c+4+r()*25),Xt,ce=Tt<-20&&/dhuhr|jumuah|maghrib/.test(t);if(!l.length)wt.push(Tt+2,Tt+o+6+r()*8),Xt=wt[1]+o+5+r()*120;else{let ft=t.endsWith("fajr")||t==="asr",xt=c&&Tt<-20&&!ce;xt&&wt.push(Tt+2),(!xt||t.endsWith("fajr"))&&Mt+o<f-3&&wt.push(xt?Math.max(Mt,wt[0]+o+5):Mt);let X=r();X<.06?Xt=u+25+r()*90:X<.14&&!ft?(wt.push(u+25+r()*90),Xt=wt.at(-1)+o+4+r()*25):X<.55||ft?Xt=y+3+r()*50:(wt.push(y+4+r()*20),Xt=wt.at(-1)+o+4+r()*20)}let _t={at:_,there:Tt,walk:it,speed:Ht,path:q,reach:nt,out:{path:gt,reach:At},gone:At.at(-1)/Ht,main:Y,alone:wt,until:ce?Tt:wt[0]<d||!l.length?wt[0]:f,leave:Xt,slow:Et,x:D,z:A,side:U};return w.push(_t),_t}),R=[];for(let _ of[...M].sort((S,D)=>S.leave-D.leave))_.leave=g(R,{..._.out,speed:_.speed},_.leave+1.5,!1)-1.5;let b=l.length?M.filter(_=>_.there<d+12):M;return{people:b,own:n,ownTime:o,n:b.length}}function vh({path:i,reach:t},e){e=Math.min(t.at(-1),Math.max(0,e));let n=1;for(;n<t.length-1&&e>t[n];)n++;let s=(e-t[n-1])/(t[n]-t[n-1]||1),r=i[n-1],a=i[n];return[r[0]+(a[0]-r[0])*s,r[1]+(a[1]-r[1])*s]}function Md(i,t,e,n,s){if(n<i.at||n>i.leave+1.5+i.gone)return null;let a=n<i.there;if(a||n>i.leave+1.5){let l=a?i:i.out,c=(n-(a?i.at:i.leave+1.5))*i.speed,h=[-.35,-.12,.12,.35].map(g=>vh(l,c+g)),d=h.reduce((g,v)=>g+v[0],0)/4,u=h.reduce((g,v)=>g+v[1],0)/4,f=vh(l,c-.3),p=vh(l,c+.3),y=p[0]-f[0],m=p[1]-f[1];return[d,u,Math.hypot(y,m)<.05?0:Math.atan2(-y,-m),"walk",c]}let o="sit";if(n>i.leave||n<i.until)o="up";else{let l=i.alone.find(c=>n>=c&&n<c+t.ownTime);if(l!==void 0)o=s(t.own,n-l)[0];else{let c=e.out.find(h=>n>=h.start&&n<h.start+h.dur);c?.type==="iqamah"?o="stand":c?.type==="led"?o=n-Math.max(c.start,i.there)<1.8?"raise":s(c.steps,n-c.start-.7-i.slow)[0]:c?.type==="dua"&&(o="dua")}}return[i.x,i.z,0,o,0]}function dm(i,t,e){let n=Object.fromEntries(Object.entries(t.low).map(([_t,ft])=>{let xt=(ot,ct)=>new ct(Uint8Array.from(atob(ot),G=>G.charCodeAt(0)).buffer),X=new Ce;return X.setAttribute("position",new Re(Float32Array.from(xt(ft.p,Int16Array),ot=>ot/1e4),3)),X.setIndex(new Re(xt(ft.i,Uint16Array),1)),X.computeVertexNormals(),[_t,{g:X,c:ft.c&&Float32Array.from(xt(ft.c,Uint8Array),ot=>ot/255)}]})),s=new Ce;s.setIndex(pd()),s.setAttribute("position",new Re(new Float32Array(ca*ri*3),3)),n.throat={g:s},n.shin={g:gd(7,1)},n.eye={g:new hn(.0135,6,4)};let r=[],a=[],o=[],l=[],c=0,h=0;for(let[_t,ft,xt]of[[ra,aa,[0,1,2,3,4,6,8,11,14,18,22,26,29,31,32,33,34,35]],[oa,la,[0,3,6,9,11,13]],[Ls,Ds,[0,1,2,3,5,7,9,11,13,15,17]],[Ls,Ds,[0,1,2,3,5,7,9,11,13,15,17]]]){let X=ft/2|0;for(let ot of xt)for(let ct=0;ct<X;ct++)r.push(h+ot*ft+ct*2);for(let ot=0;ot<xt.length-1;ot++)for(let ct=0;ct<X;ct++){let G=c+ot*X+ct,k=c+ot*X+(ct+1)%X;a.push(G,G+X,k,k,G+X,k+X)}c+=xt.length*X,h+=_t*ft}for(let _t=0;_t<c;_t++)o.push(0),l.push(1,1,1);let d=[["head",1],["throat",1],["beard",2],["cap",3],["eye",4,0],["eye",4,1],["hand",1,-1],["hand",1,1],["foot",1,-1],["foot",1,1],["shin",1,-1],["shin",1,1]].map(([_t,ft,xt])=>{let{g:X,c:ot}=n[_t],ct=X.attributes.position.count,G=_t==="hand"&&mh(We.stand,xt,new Ae).determinant()<0||_t==="foot"&&xt>0,k=X.index.array;for(let et=0;et<k.length;et+=3)a.push(c+k[et],c+k[et+(G?2:1)],c+k[et+(G?1:2)]);for(let et=0;et<ct;et++)o.push(ft),l.push(...ot?ot.slice(et*3,et*3+3):[1,1,1]);return c+=ct,{name:_t,g:X,side:xt}}),u=n.head.g.attributes.position.array.slice(),f=dd(u),p=c,y=yh+Oo,m=new Float32Array(p*y*2*4),g=new Float32Array(fh*3),v=new Float32Array(fh*3),w=new Ce;w.setIndex(new Re(ud,1)),w.setAttribute("position",new Re(g,3));let M=new Ae,R=new z,b=new On,_=new z(1,1,1),S=(_t,ft,xt,X,ot)=>{let ct=0,G=(tt,ut)=>{let pt=(_t*2*p+ct)*4,L=((_t*2+1)*p+ct)*4;m.set([tt.x,tt.y,tt.z,1],pt),m.set([ut.x,ut.y,ut.z,0],L),ct++};ph(g,ft,1.3,1);let k=(ra*aa+oa*la)*3,et=Ls*Ds*3;if(ot)for(let tt of[0,1])ph(v,ot[tt],1.3,1),g.set(v.subarray(k+tt*et,k+(tt+1)*et),k+tt*et);if(X)for(let tt=0;tt<k;tt+=3){let ut=Math.min(1,Math.max(0,(.95-g[tt+1])/.85)),pt=Math.min(1,Math.max(0,g[tt]/.14*.5+.5));g[tt+2]-=ut*ut*.8*(X[0][0]*(1-pt)+X[1][0]*pt)}w.attributes.position.needsUpdate=!0,w.computeVertexNormals();let $=w.attributes.normal.array;for(let tt of r)G(R.set(g[tt*3],g[tt*3+1],g[tt*3+2]),new z($[tt*3],$[tt*3+1],$[tt*3+2]));for(let{name:tt,g:ut,side:pt}of d){let L=ot?ot[pt>0?1:0]:ft;if(tt==="hand")mh(L,pt,M,0,ft===We.stand&&pt>0?.028:0);else if(tt==="shin"){let Gt=X?X[pt>0?1:0]:[ft.foot[0],ft.foot[1]];_d([Gt[0],Gt[1],ft.foot[2]],[ft.knee[0]+(X?Gt[0]*.45+.03:0),ft.knee[1],ft.knee[2]],pt,M)}else if(tt==="foot"){let Gt=X?X[pt>0?1:0]:[ft.foot[0],ft.foot[1],ft.feet[0]];M.compose(R.set(ft.foot[2]*pt*.85,Gt[1],-Gt[0]),b.setFromEuler(new Vn(-Gt[2],-pt*.12*(1-Gt[2]/3),0)),new z(-pt,1,1))}else M.compose(R.set(0,ft.head[1],-ft.head[0]),b.setFromEuler(new Vn(-ft.look[0],xt,0,"YXZ")),_),tt==="eye"&&M.multiply(new Ae().makeTranslation(...t.eyes[pt]));tt==="throat"&&(md(ut.attributes.position.array,ft,M),ut.computeVertexNormals(),M.identity()),tt==="head"&&(fd(u,ut.attributes.position.array,f,ft,M),ut.computeVertexNormals());let Pt=ut.attributes.position,qt=ut.attributes.normal;for(let Gt=0;Gt<Pt.count;Gt++)G(new z().fromBufferAttribute(Pt,Gt).applyMatrix4(M),new z().fromBufferAttribute(qt,Gt).transformDirection(M))}};vd.forEach((_t,ft)=>S(ft,We[_t]||We.sit,{salamR:-1.15,salamL:1.15}[_t]||0));for(let _t=0;_t<Oo;_t++){let ft=_t/Oo*Math.PI*2,xt=.012*Math.cos(ft*2),X=et=>ft+(et?Math.PI:0),ot=We.up,ct={...ot,hip:[ot.hip[0],ot.hip[1]+xt,ot.hip[2]],neck:[ot.neck[0]+.03,ot.neck[1]+xt,0],head:[ot.head[0]+.04,ot.head[1]+xt,0]},G=[0,1].map(et=>{let $=Math.cos(X(et)),tt=Math.max(0,-Math.sin(X(et)));return[lm/4*$,.1+tt*.075,$<-.3?(-$-.3)*.7:0]}),k=[0,1].map(et=>{let $=-Math.cos(X(et));return{...ct,elbow:[-.03+$*.07,1.13+xt,.26],hand:[.06+$*.19,.85+Math.abs($)*.025+xt,.25],dir:[.12+$*.55,-1,-.03]}});S(yh+_t,ct,0,G,k)}let D=new Gs(m,p,y*2,qn,Mn);D.needsUpdate=!0;let A=hm(e).length,U=new go;U.setIndex(a),U.instanceCount=A,U.setAttribute("position",new Re(new Float32Array(p*3),3)),U.setAttribute("normal",new Re(new Float32Array(p*3),3)),U.setAttribute("aId",new pe(o.flatMap((_t,ft)=>[ft,_t]),2)),U.setAttribute("aTint",new pe(l,3));let H=_t=>new Ss(new Float32Array(A*_t),_t),F=H(3).setUsage(Ao),W={iRobe:H(3),iSkin:H(3),iHair:H(3),iCap:H(3)};U.setAttribute("iPose",F);for(let _t in W)U.setAttribute(_t,W[_t]);let Y=`attribute vec2 aId; attribute vec3 iPose; uniform highp sampler2D poses;
vec3 posed(float r) { int i = int(aId.x + .5); return mix(texelFetch(poses, ivec2(i, int(iPose.x + .5) * 2 + int(r)), 0).xyz, texelFetch(poses, ivec2(i, int(iPose.y + .5) * 2 + int(r)), 0).xyz, iPose.z); }
`,Z=(_t,ft)=>(_t.onBeforeCompile=xt=>{xt.uniforms.poses={value:D},xt.vertexShader=(ft?`attribute vec3 aTint, iRobe, iSkin, iHair, iCap; varying vec3 vTint;
`:"")+Y+xt.vertexShader.replace("#include <begin_vertex>","vec3 transformed = posed(0.);").replace("#include <beginnormal_vertex>","vec3 objectNormal = normalize(posed(1.));"+(ft?" float k = aId.y; vTint = aTint * (k < .5 ? iRobe : k < 1.5 ? iSkin : k < 2.5 ? iHair : k < 3.5 ? iCap : vec3(.02, .012, .01));":"")),ft&&(xt.fragmentShader=`varying vec3 vTint;
`+xt.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb *= vTint;"))},_t),O=new bs(U,Z(new Ye({roughness:.85,side:je}),!0),A);O.frustumCulled=!1,O.castShadow=O.receiveShadow=!0,O.customDepthMaterial=Z(new Wr({side:je}),!1),i.add(O);let j=document.createElement("canvas");j.width=j.height=64;let q=j.getContext("2d"),nt=q.createRadialGradient(32,32,4,32,32,32);nt.addColorStop(0,"rgba(4,8,24,.7)"),nt.addColorStop(1,"rgba(4,8,24,0)"),q.fillStyle=nt,q.fillRect(0,0,64,64);let gt=new bs(new Me(1,1).rotateX(-Math.PI/2),new an({map:new Ln(j),transparent:!0,depthWrite:!1}),A);gt.frustumCulled=!1,gt.renderOrder=1,i.add(gt);let At=Array.from({length:A},()=>({a:5,b:5,f:1})),Ht=new z,it=Object.fromEntries(Object.keys(W).map(_t=>[_t,new Float32Array(A*3)])),Tt=new z(0,1,0),wt=new te,Et=[],Mt="";function Xt(_t){Mt=_t;let ft=cm(_t+"clothes"),xt=X=>X[ft()*X.length|0];for(let X=0;X<A;X++){let ot=xt(_M);for(let[ct,G]of[["iRobe",xt(mM)],["iSkin",xt(gM)],["iHair",ot],["iCap",ft()<.22?ot:xt(xM)]])wt.set(G),it[ct].set([wt.r,wt.g,wt.b],X*3);Et[X]=.94+ft()*.1,At[X]={a:5,b:5,f:1}}}let ce=0;return{update(_t,ft,xt,X,ot,ct,G){if(!ft)return O.visible=gt.visible=!1,ce=0,[0,0];_t!==Mt&&Xt(_t);let k=0,et=0;ce=0;let $=G.position;G.getWorldDirection(Ht);for(let tt=0;tt<A;tt++){let ut=ft.people[tt],pt=ut&&Md(ut,ft,xt,X,ct),L=At[tt];if(!pt||Math.hypot(pt[0]-$.x,pt[1]-$.z)<1.5){pt&&k++;continue}if(k++,pt[3]!=="walk"&&(ce=Math.max(ce,pt[1])),pt[3]==="walk"){let Gt=(pt[4]/lm%1+1)%1*Oo,lt=Math.floor(Gt);L.a=yh+lt,L.b=yh+(lt+1)%Oo,L.f=Gt-lt,L.want="walk"}else{let Gt=vd.indexOf(pt[3]);(Gt!==L.b||L.want==="walk")&&(L.a=L.f<.5&&L.want!=="walk"?L.a:L.b,L.b=Gt,L.f=0,L.want=pt[3]),L.f=Math.min(1,L.f+ot/(L.a===5&&L.b<4||L.b===4?1.05:.75))}if((pt[0]-$.x)*Ht.x+(pt[1]-$.z)*Ht.z<-1)continue;let Pt=L.want==="walk"?L.f:L.f*L.f*(3-2*L.f);F.setXYZ(et,L.a,L.b,Pt);for(let Gt in W)W[Gt].array.set(it[Gt].subarray(tt*3,tt*3+3),et*3);M.compose(R.set(pt[0],0,pt[1]),b.setFromAxisAngle(Tt,pt[2]),_.setScalar(Et[tt])),O.setMatrixAt(et,M),_.setScalar(1);let qt=["sit","dua","sujud","salamR","salamL"].includes(pt[3]);M.makeScale(.72,1,qt?1.05:.75).setPosition(pt[0],.0145,pt[1]-(qt?.05:0)),gt.setMatrixAt(et++,M)}O.count=gt.count=et,U.instanceCount=et;for(let tt in W)W[tt].needsUpdate=!0;return O.visible=gt.visible=k>0,O.instanceMatrix.needsUpdate=gt.instanceMatrix.needsUpdate=F.needsUpdate=!0,[k,ce]}}}var fm=`https://raw.githubusercontent.com/${location.hostname.split(".")[0]}/${location.pathname.split("/")[1]}/main/prayer-log/`,rr=14,Ah=["tahajjud","fajr","ishraq","dhuhr","asr","maghrib","isha"],Go=["fajr","dhuhr","asr","maghrib","isha"],ga=864e5,li=new URLSearchParams(location.search),Be=i=>document.getElementById(i),Sm=i=>i[0].toUpperCase()+i.slice(1),bi=i=>new Date(i).toISOString().slice(0,10),bm=()=>Date.now()+4*36e5,yM=li.get("at")?Date.parse(li.get("at")+"Z")-bm():0,Si=()=>bm()+yM,Rt,Id={},sr=0,xn=null,ze=null,nr=null,Ns=0,pm=new ns(25.2048,55.2708),mm=ad.Dubai(),Em={},Tm=[];function vM(i){let[t,e,n]=i.split("-").map(Number),s=d=>new Date(+d+4*36e5).toISOString().slice(11,16),r=new os(pm,new Date(t,e-1,n),mm),a=new os(pm,new Date(t,e-1,n-1),mm),o={tahajjud:s(new ia(a).lastThirdOfTheNight)};for(let d of["fajr","sunrise","dhuhr","asr","maghrib","isha"])o[d]=Em[i]?.[d]||s(r[d]);let l=Date.parse(i+"T00:00Z"),c=Tm.findLast(d=>d.start<=l),h=c?(l-c.start)/ga+1:0;return o.ishraq=new Date(Date.parse(`${i}T${o.sunrise}Z`)+20*6e4).toISOString().slice(11,16),o.ramadan=String(c&&h<=c.days?h:0),o}var Vi=new Proxy({},{get:(i,t)=>i[t]??=vM(t)}),gm=i=>{let[t,...e]=i.trim().split(`
`).map(n=>n.split(","));return e.map(n=>Object.fromEntries(t.map((s,r)=>[s,n[r]])))},_m=260,MM=420,wm=i=>i.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\s،.]/g,"").length,SM=i=>i===Rt.ruku||i===Rt.sujud,oi=i=>Rt.seconds[i]?Rt.seconds[i]+.4:Rt.voice[i]?Rt.voice[i][1]*1.08+.3:Math.max(2,wm(i)*(SM(i)?3:1)/9+1);function wd(i,t,e,n=!1,s=!1){let r=[],a=l=>r.push([l,oi(Rt.takbir),Rt.takbir]),o=(l,c)=>r.push([l,oi(c),c,"",n]);a("raise"),o("stand",Rt.thana);for(let l=1;l<=t;l++){let c=n&&(s||i==="Fard"&&l>2);l>1&&a("stand");for(let h of Rt.fatiha)r.push(["stand",n&&!c&&h===Rt.ameen?Rt.voice.everyone[1]+.4:oi(h),h,"",c]);if(i!=="Fard"||l<=2)for(let[h,d]of i==="Taraweeh"?e[l-1]:Rt.quran[e[l-1]].map(u=>[u,oi(u)]))r.push(["stand",d,h,"",c]);i.startsWith("Witr")&&l===t&&(a("raise"),r.push(["stand",oi(Rt.qunut),Rt.qunut])),a("ruku"),o("ruku",Rt.ruku),r.push(["up",oi(Rt.rising.join(" ")),Rt.rising.join(" ")]),a("sujud"),o("sujud",Rt.sujud),a("sit"),o("sit",Rt.between),a("sujud"),o("sujud",Rt.sujud),(l===t||l%2===0)&&(a("sit"),o("sit",Rt.tashahhud))}return o("sit",Rt.salawat),o("sit",Rt.closing),r.push(["salamR",oi(Rt.salam),Rt.salam],["salamL",oi(Rt.salam),Rt.salam]),r}var Vo=i=>i.reduce((t,e)=>t+e[1],0),us=(i,t="sit",e=0)=>i.map(n=>[t,e||oi(n),n]),ir=i=>Rt.voice["ameen:"+i],Am=i=>ir(i)?[["dua",ir(i)[2],i],["dua",ir(i)[1]-ir(i)[2]+.6,Rt.ameen]]:us([i],"dua"),bM=3400;function EM(i){let t=+(Vi[bi(Date.parse(i+"T00:00Z")+ga)]||{}).ramadan||1,e=Vi[bi(Date.parse(i+"T00:00Z")+(31-t)*ga)],n=e?.ramadan==="30"?30:29,s=Rt.taraweeh[n],r=(t-1)*20,a=h=>ze?ze.verses[ze.places[h][0]][ze.places[h][1]]:"\u2026",o=[];for(let h=s[r];h<s[r+20];h++)o.push(wm(a(h)));let l=o.reduce((h,d)=>h+d,0),c=h=>{let d=[];for(let u=s[r+h];u<s[r+h+1];u++)d.push([a(u),o[u-s[r]]/l*bM]);return d};return Array.from({length:20},(h,d)=>c(d))}var Sd=i=>{let t=[];for(let e=0;e<i.length;){let n=1;for(;i[e+n]===i[e];)n++;for(let s=1;s<=n;s++)t.push(["sit",oi(i[e]),i[e],n>3?`${s} of ${n}`:""]);e+=n}return t},Rm={};function _a(i,t,e){return Rm[i+t+e]||=TM(i,t,e)}function TM(i,t,e){let n=t==="ramadan isha"?EM(e):null,s=0,r=[],a=0,o=(c,h,d,u=0)=>{let f=Vo(d)+u;r.push({type:c,label:h,steps:d,start:a,dur:f}),a+=f};Go.includes(i)&&(o("azan","calls the adhan",us(i==="fajr"?Rt.fajrAzan:Rt.azan,"call",_m/(i==="fajr"?Rt.fajrAzan:Rt.azan).length)),o("rest","Everyone makes the dua after the adhan",us([Rt.answer])));for(let[c,h,d]of Rt.forms[t]){let u=c==="Taraweeh"?n.slice(s,s+=h):d,f=Rt.led.includes(c);if(c==="Fard"){if(t==="jumuah"){o("azan","calls the adhan before the Imam on the minbar",us(Rt.azan,"call",_m/Rt.azan.length)),r.at(-1).minbar=!0;let p=Rt.khutbahs[(Date.parse(e+"T00:00Z")/ga+719163)%(7*Rt.khutbahs.length)/7|0],y=us([Rt.praise,...Rt.khutbah,...p],"stand");o("khutbah","gives the first khutbah",y,Math.max(0,MM-Vo(y))),o("khutbahSit","sits between the two khutbahs",us([""],"sit",8)),o("khutbah","gives the second khutbah",us([Rt.praise,Rt.salawat,...Rt.khutbah2],"stand"))}o("iqamah","gives the iqamah",us(Rt.iqamah,"stand"))}if(f?o("led",`leads ${h} rakah ${c}`,wd(c,h,u,!0,c==="Fard"&&(i==="asr"||t==="dhuhr")),2):o("solo",`Individually: ${h} rakah ${c}`,wd(c,h,u),12),c==="Fard"&&(o("rest","Adhkar after the prayer",Sd(Rt.adhkar)),i==="fajr"&&o("rest","Morning adhkar",Sd(Rt.morning)),i==="asr"&&o("rest","Evening adhkar",Sd(Rt.evening))),c==="Fard")for(let p=1;p<=Rt.asmaTimes;p++)o("rest",`The names of Allah, Asma ul Husna, ${p} of ${Rt.asmaTimes}`,us(Rt.asma,"sit"));c==="Fard"&&Rt.familyDua.forEach(([p,y])=>o("dua",p,y.flatMap(Am)))}return{out:r,dur:a}}function ar(i,t){let e=new Date(t+"T00:00Z").getUTCDay()===5,n=Vi[bi(Date.parse(t+"T00:00Z")+ga)];return i==="tahajjud"&&+Vi[t].ramadan?"ramadan tahajjud":i==="isha"&&n&&+n.ramadan?"ramadan isha":e&&i==="fajr"?"friday fajr":e&&i==="dhuhr"?"jumuah":i}var bh=(i,t)=>t==="jumuah"?"Jumu'ah":Sm(i);function Xo(i){let t=[];for(let n of[-1,0,1]){let s=bi(i+n*ga),r=Vi[s];if(r)for(let a of Ah)t.push({prayer:a,day:s,at:Date.parse(`${s}T${r[a]}Z`)})}let e=t.findIndex(n=>n.at>i);return e<0?{}:{last:t[e-1],next:t[e]}}var pa=i=>i?Rt.names[i-1]:Rt.imam;function wM(i){let t=Id[i.day+i.prayer];return t&&t.azan?[Rt.imam,...Rt.names].indexOf(t.azan):sr%rr}function Wo(i){let t,e,n,s;if(xn)t={prayer:xn.prayer,day:bi(i)},e=xn.form,s=_a(t.prayer,e,t.day),n=(xn.offset+(i-xn.since)/1e3)%s.dur;else{if(t=Xo(i).last,!t)return null;e=ar(t.prayer,t.day),s=_a(t.prayer,e,t.day),n=(i-t.at)/1e3}let r=s.out.find(h=>n>=h.start&&n<h.start+h.dur);if(!r)return null;let a=s.out.findLast(h=>h.type==="led"&&h.start<r.start),o=a&&!s.out.some(h=>h.type==="solo"&&h.start>a.start&&h.start<r.start),l=xn?xn.caller:wM(t),c=n-r.start;return{seg:r,t:r.type==="azan"?Math.min(r.dur-.1,c*r.dur/Im(l,t.prayer)[1]):c,st:c,item:t,form:e,caller:l,turned:o}}function ps(i,t){if(t<0)return["stand",0,""];for(let e of i){if(t<e[1])return e;t-=e[1]}return["sit",0,""]}var Sh=900,Eh,xa,bd={};function AM(i){let{last:t,next:e}=Xo(i);if(!t||!e)return null;if(bd.at===t.at)return bd;let n=ar(t.prayer,t.day),s=(e.at-t.at)/1e3,r=Rt.begins[n],a=[];for(let o=(Sh-t.at/1e3%Sh)%Sh;o<s;o+=Sh)o>r&&o+Rt.duaSeconds<=s&&a.push(o);return bd={at:t.at,key:t.day+t.prayer,begins:r,duas:a,length:s,room:s-r-a.length*Rt.duaSeconds}}function Rh(i,t){let e=xn?null:AM(i);if(!e)return null;let n=(i-e.at)/1e3;if(n<e.begins||e.room<=0)return null;let s=e.duas.filter(f=>f<=n),r=s.length>0&&n<s.at(-1)+Rt.duaSeconds,a=(r?s.at(-1):n)-e.begins-(s.length-r)*Rt.duaSeconds,o=Math.floor(e.room*(470+5*t)/6e3),c=(nr?nr.before[t]+(nr.after===e.key?0:nr.now[t]):0)+o*a/e.room,h=r?ps(xa,Math.min(n-s.at(-1),Vo(xa)-.01)):null,d=e.duas.find(f=>f>n),u={mode:"read",nextDua:d&&e.at+d*1e3};if(ze){let f=Math.floor(c)%ze.steps.length,p=f;for(;ze.steps[p]<0;)p--;let[y,m]=ze.places[ze.steps[p]];if(Object.assign(u,{at:p,name:ze.names[y],verse:m+1,text:ze.verses[y][m],done:Math.floor(c/ze.steps.length)}),f>p&&!h){let g=ps(Eh,(c%1+f-p-1)/Rt.sajdahSteps*(Vo(Eh)-.01));return Object.assign(u,{mode:"sujud",text:g[2],about:g[3]})}}return h?Object.assign(u,{mode:"dua",text:h[2],about:h[3],since:e.at+s.at(-1)*1e3}):u}var RM="https://everyayah.com/data/",fa="https://cdn.aladhan.com/audio/adhans/",Cm=[["Abdurrahmaan_As-Sudais_192kbps","Abdurrahman As-Sudais"],["Alafasy_128kbps","Mishary Alafasy"],["MaherAlMuaiqly128kbps","Maher Al-Muaiqly"],["Husary_128kbps","Mahmoud Al-Husary"],["Minshawy_Murattal_128kbps","Mohamed Al-Minshawi"],["Abdul_Basit_Murattal_192kbps","Abdul Basit"],["Saood_ash-Shuraym_128kbps","Saud Ash-Shuraim"],["Abu_Bakr_Ash-Shaatree_128kbps","Abu Bakr Ash-Shaatree"],["Hudhaify_128kbps","Ali Al-Hudhaify"],["Yasser_Ad-Dussary_128kbps","Yasser Ad-Dussary"],["Hani_Rifai_192kbps","Hani Ar-Rifai"],["Nasser_Alqatami_128kbps","Nasser Al-Qatami"],["Muhammad_Ayyoub_128kbps","Muhammad Ayyub"],["Muhammad_Jibreel_128kbps","Muhammad Jibreel"]],xm=[[fa+"a11-mansour-al-zahrani.mp3",131.5,"Mansour Al-Zahrani"],[fa+"a1.mp3",213.6,"Ahmad Al-Nafees"],[fa+"a9.mp3",257,"Mishary Alafasy"],[fa+"a2.mp3",237.8,"Hafiz Mustafa Ozcan"],[fa+"a4.mp3",215.2,"Mishary Alafasy"],[fa+"a7.mp3",242.5,"Mishary Alafasy"]],CM=["https://raw.githubusercontent.com/AalianKhan/adhans/master/adhan_fajr.mp3",242.6,"Fajr adhan recording"],Im=(i,t)=>t==="fajr"?CM:xm[i%xm.length],Pm="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=",Qe=new Audio,Ad=new Audio;Qe.preload=Ad.preload="auto";var pn=null,ln=null,ma=0,or=!1,Rd="",Gi=null,ds=[],zo=null,Cd=(i,[t,e])=>`${RM}${Cm[i][0]}/${String(t+1).padStart(3,"0")}${String(e+1).padStart(3,"0")}.mp3`,IM=[.93,1.08,1,.96,1.13,.98,1.05,.945,1.1,1.02,.97,1.15,1.035,.985],Mi=!0,Ch=!1,fs={mark:"",n:-1};function Lm(i,t,e){let n=0,s=t;for(;n<i.length&&s>=i[n][1];)s-=i[n++][1];if(fs.mark===e){if(n>fs.n+1&&n-fs.n<=6)n=fs.n+1,s=0;else if(n<=fs.n)return null}if(t<0||!i[n])return null;let r=fs;return fs={mark:e,n},{n,left:s,after:r.mark===e&&r.n===n-1}}function Dm(){fs={mark:"",n:-1},ma++,or=!1,ln=null,Rd="",Gi=null,ds=[],Qe.onended=Qe.onerror=null,Qe.pause()}function ko(i){let t=Si(),e=pn!==null&&i!==null&&or&&ln?.src,n=e&&Wo(t);if(n?!["solo","rest"].includes(n.seg.type):e&&ln.led&&Rh(t,0)?.mode==="dua"){Ns=pn=i;return}if(Dm(),i===null||i===pn){pn=null;return}Ns=pn=i,ya(),ln?.src||(Qe.src=Pm,Qe.play().catch(()=>{}))}function Ho(i,t){let e=++ma,n=()=>{e===ma&&(or=!1,ya())};or=!0,ln=t;let s=t.place||!t.src&&zo?.get(t.text);s&&(t.src=Cd(i,s),t.voice=Cm[i][1]);let r=!t.src&&Rt.voice[t.text];if(r&&(t.src="voice/"+r[0],t.voice="recorded Arabic voice"),t.src){Qe.onended=n,Qe.onerror=()=>{let a=s&&ze?ze.places.findIndex(o=>o[0]===s[0]&&o[1]===s[1])+1:0;if(e!==ma||!a||t.backup)return setTimeout(n,1500);t.backup=!0,t.voice="Mishary Alafasy",t.src=`https://cdn.islamic.network/quran/audio/128/ar.alafasy/${a}.mp3`,Qe.src=t.src,Qe.play().catch(()=>{})},Qe.src=t.src,Qe.preservesPitch=Qe.mozPreservesPitch=Qe.webkitPreservesPitch=!r,Qe.defaultPlaybackRate=Qe.playbackRate=r?IM[i]:1,t.from>(t.led?.7:3)?Qe.onloadedmetadata=()=>{e===ma&&t.from<Qe.duration&&(Qe.currentTime=t.from)}:Qe.onloadedmetadata=null,Qe.play().catch(a=>{e===ma&&a.name==="NotAllowedError"&&(ko(null),Mi=!0)});return}setTimeout(n,t.text?oi(t.text)*1e3:500)}function ym(i,t,e){let n=Lm(i,t,e);if(!n)return;let{n:s,left:r,after:a}=n,o=i[s][2],l=o===Rt.ameen;if(l&&a)return;let c=l?i[s-1][2]:o,h=ir(c);h?Ho(0,{text:c,src:"voice/"+h[0],voice:"Sheikh Imam, and everyone together",led:!0,from:r+(l?h[2]:0)}):Ho(0,{text:o,led:!0})}function ya(){if(pn===null||or||!Rt)return;let i=Si(),t=pn,e=Wo(i);if(e){if(Gi=null,ds=[],e.seg.type==="azan"){let u="azan"+e.item.day+e.item.prayer+e.seg.start;if(u===Rd)return;let[f,,p]=Im(e.caller,e.item.prayer);return Rd=u,Ho(e.caller,{src:f,voice:p,from:e.st})}if(e.seg.type==="dua")return ym(e.seg.steps,e.t,"dua"+e.seg.start);let r=["led","khutbah","khutbahSit"].includes(e.seg.type)?0:e.seg.type==="iqamah"?e.caller:t,a=e.t-(e.seg.type==="solo"?t*5%rr*.95:0),o=Lm(e.seg.steps,a,e.item.day+e.form+e.seg.start);if(!o)return;let l=o.n,c=e.seg.steps[l][2],h=zo?.get(e.seg.steps[l+1]?.[2]);h&&(Ad.src=Cd(r,h));let d=e.seg.type==="led"&&c===Rt.ameen&&Rt.voice.everyone;if(e.seg.steps[l][4]&&!(Ch&&!t))return;c&&c!=="\u2026"&&Ho(r,d&&!e.seg.steps[l][4]?{text:c,src:"voice/"+d[0],voice:"everyone together"}:{text:c});return}let n=Rh(i,t);if(!n||!ze)return;if(n.mode==="dua")return ym(xa,(i-n.since)/1e3,"dua"+n.since);let s=()=>(t?Eh:xa.filter(r=>r[2]!==Rt.ameen)).map(([,,r,a])=>({text:r,about:a,mode:"sujud",...!t&&ir(r)&&{src:"voice/"+ir(r)[0],voice:"Sheikh Imam, and everyone together"}}));if(Gi===null&&(Gi=n.at,ds=[]),!ds.length){Gi%=ze.steps.length;let r=ze.steps[Gi];if(r<0){let a=o=>({text:o,mode:"sujud",about:"tasbih"});ds=[a(Rt.takbir),a(Rt.sujud),...s(),a(Rt.takbir)],Gi+=Rt.sajdahSteps}else{let a=ze.places[r];!a[1]&&a[0]&&a[0]!==8&&ds.push({place:[0,0],shows:a,mode:"read"}),ds.push({place:a,shows:a,mode:"read"}),Gi++;let o=ze.steps[Gi%ze.steps.length];o>=0&&(Ad.src=Cd(t,ze.places[o]))}}Ho(t,ds.shift())}function Nm(i,t){let e=Rh(i,t);if(!e||t!==pn||!ln?.mode||!ze)return e;let n=ln.shows&&{name:ze.names[ln.shows[0]],verse:ln.shows[1]+1,text:ze.verses[ln.place[0]][ln.place[1]]};return{...e,mode:ln.mode,text:ln.text,about:ln.about,...n}}var Ed={},Th=0;function Um(i){if(!Rt)return null;let t,e,n;if(xn)t={prayer:xn.prayer,day:bi(i)},e=xn.form,n=(xn.offset+(i-xn.since)/1e3)%_a(t.prayer,e,t.day).dur;else{let{last:a,next:o}=Xo(i);if(!a||!o)return null;t=o.at-i<Mh*1e3?o:a,e=ar(t.prayer,t.day),n=(i-t.at)/1e3}let s=t.day+e,r=_a(t.prayer,e,t.day);return Ed[s]||(Ed={[s]:um(s,e,r,wd("Sunnah",2,["109","112"]),er)}),{id:s,tl:r,e:n,group:Ed[s]}}var er=[[0,-2.7]];[[2,1,12,13,3],[4,5,6,7],[8,9,10,11]].forEach((i,t)=>i.forEach((e,n)=>{er[e]=[(n-(i.length-1)/2)*da,-.35+t*1.75]}));function PM(i){let t=Vi[bi(i)];if(!t)return["day","day",0,1];let e=o=>Date.parse(`${bi(i)}T${t[o]}Z`),n=6e4,s=[[e("fajr")-20*n,"night",.05],[e("sunrise")-10*n,"dawn",.4],[e("sunrise")+50*n,"day",1],[e("maghrib")-60*n,"day",1],[e("maghrib"),"dusk",.45],[e("maghrib")+50*n,"night",.05]];if(i<=s[0][0]||i>=s[5][0])return["night","night",0,.05];let r=s.findIndex(o=>o[0]>i)-1,a=(i-s[r][0])/(s[r+1][0]-s[r][0]);return[s[r][1],s[r+1][1],a,s[r][2]+(s[r+1][2]-s[r][2])*a]}function LM(i){let{next:t}=Xo(i);if(!t)return{t:i,name:"",clock:wh(i),day:"",hijri:"",rows:[],next:"",left:"",caller:""};let e=Math.ceil((t.at-i)/1e3),n=o=>String(o).padStart(2,"0"),s=bi(i),r=new Date(i),a=(o,l)=>new Intl.DateTimeFormat("en-GB"+o,{timeZone:"UTC",day:"numeric",month:"long",year:"numeric",...l}).format(r);return{t:i,name:"Mosque of Ibn Azhar and Naseem",clock:wh(i)+":"+n(r.getUTCSeconds()),day:a("",{weekday:"long"}),hijri:a("-u-ca-islamic-umalqura"),rows:Ah.map(o=>[bh(o,ar(o,s)),Vi[s][o],t.day===s&&t.prayer===o]),next:bh(t.prayer,ar(t.prayer,t.day)),left:`${n(e/3600|0)}:${n((e/60|0)%60)}:${n(e%60)}`,caller:Go.includes(t.prayer)?`Adhan by ${pa(sr%rr)}`:""}}function DM(){let i=Be("scene"),t=new sh({canvas:i,antialias:!0,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=Xs,t.toneMapping=_o,t.toneMappingExposure=.86;let e=new Hs,n=new En(46,1,.1,80);e.background=new te("#0a1636"),window.gl=t;let s=new Kr(t),r=s.fromScene(new oh,.04).texture;e.environment=r,e.environmentIntensity=.32;let a=new ho("#eef3ff","#2c4688",1),o=new mo("#fff",1);o.position.set(-4.5,10,5.5),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:22}),o.shadow.normalBias=.03,o.shadow.bias=-5e-4;let l=new ts("#ffe2ba",1,22,1.4),c=new ts("#ffdcae",1,9,1.6);l.position.set(0,4.6,.2),c.position.set(0,2.6,-4.2);let h=new ts("#ffe2ba",1,20,1.4);h.position.set(0,4.6,13),e.add(a,o,o.target,l,c,h);let d=om(e,Rt.wall,er),u=nm(e,Rt.people,[Rt.imam,...Rt.names],er),f=dm(e,Rt.people,er),[p,y,m]=(li.get("look")||".3,.2,1").split(",").map(Number),g=null,v=new Map,w=0;i.addEventListener("pointerdown",O=>{i.setPointerCapture(O.pointerId),v.set(O.pointerId,O),g=[O.clientX,O.clientY],w=0}),i.addEventListener("pointermove",O=>{if(v.has(O.pointerId)){if(v.set(O.pointerId,O),v.size===2){let[j,q]=[...v.values()],nt=Math.hypot(j.clientX-q.clientX,j.clientY-q.clientY);w&&(m=Math.min(1.5,Math.max(.45,m*w/nt))),w=nt;return}if(b.on){b.angle=Math.min(.9,Math.max(-.7,b.angle+(O.clientX-g[0])*.004)),b.lift=Math.min(.35,Math.max(-.2,b.lift+(O.clientY-g[1])*.003)),g=[O.clientX,O.clientY];return}p-=(O.clientX-g[0])*.006,y=Math.min(1.25,Math.max(-.02,y+(O.clientY-g[1])*.004)),g=[O.clientX,O.clientY],p=Math.min(1.45,Math.max(-1.45,p))}});for(let O of["pointerup","pointercancel"])i.addEventListener(O,j=>{v.delete(j.pointerId),w=0;let q=[...v.values()][0];q&&(g=[q.clientX,q.clientY])});let M={on:!1,mix:0,angle:0,lift:.1,zoom:1},R=()=>{[p,M.angle]=[M.angle,p],[y,M.lift]=[M.lift,y],[m,M.zoom]=[M.zoom,m],M.on=!M.on},b={on:!1,mix:0,angle:0,lift:0},_=()=>{Be("turn").textContent=b.on?"See mihrab":M.on?"See garden":"See door"};Be("turn").onclick=()=>{b.on?b.on=!1:(M.on&&(b.on=!0),R()),_()},li.has("door")&&(R(),M.mix=1,_()),li.has("garden")&&(b.on=!0,b.mix=1,_());let S=null;i.addEventListener("pointerdown",O=>{S=[O.clientX,O.clientY]}),i.addEventListener("pointerup",O=>{if(!S||Math.hypot(O.clientX-S[0],O.clientY-S[1])>8)return;let j=i.getBoundingClientRect(),q=60,nt=-1;u.forEach((gt,At)=>{let Ht=gt.at().project(n),it=Math.hypot((Ht.x+1)/2*j.width-O.clientX+j.left,(1-Ht.y)/2*j.height-O.clientY+j.top);it<q&&(q=it,nt=At)}),nt>=0&&(Mi=!1,Ch=!nt,nt===pn&&Wo(Si())?.seg.type==="led"?(or||(fs={mark:"",n:-1}),ya()):ko(nt),Bo(Si()))}),i.addEventListener("wheel",O=>{O.preventDefault(),m=Math.min(1.5,Math.max(.45,m*Math.exp(O.deltaY*.001)))},{passive:!1});let D=0,A=0,U=!1,H=9,F="",W=2,Y=1/60,Z=0;return(O,j)=>{let q=i.clientWidth,nt=i.clientHeight,gt=Math.min(devicePixelRatio,W);Y+=((j||.016)-Y)*.03,++Z>120&&(Z=0,Y>1/24&&W>1&&(W=Math.max(1,W-.35))),(i.width!==Math.floor(q*gt)||i.height!==Math.floor(nt*gt))&&(t.setPixelRatio(gt),t.setSize(q,nt,!1));let At=document.body.classList.contains("clean")?nt*.88:Math.max(nt*.5,Be("state").getBoundingClientRect().top);A=A&&!li.has("still")?A+(At-A)*.12:At;let Ht=q/A;n.aspect=Ht,n.setViewOffset(q,A,0,0,q,nt);let it=Um(O),[Tt,wt]=it?f.update(it.id,it.group,it.tl,it.e,j,ps,n):f.update();Th=Tt;let[Et,Mt,Xt]=M.on?[M.angle,M.lift,M.zoom]:[p,y,m],ce=wt?(wt+4.6)/(Math.cos(Et)*Math.cos(Mt)||1):0;D=li.has("still")?ce:D+(ce-D)*(1-Math.exp(-j*.8));let _t=Math.min(13.2,Math.max(8.6,7.9/Math.min(Math.max(Ht,.6),1),D))*Xt;n.position.set(Math.sin(Et)*Math.cos(Mt)*_t,1.35+Math.sin(Mt)*_t,.3+Math.cos(Et)*Math.cos(Mt)*_t),n.position.x=Math.min(4.7,Math.max(-4.7,n.position.x));let ft=new z(0,2.3-Mt*2.2,-.6);n.fov=46,M.mix=Math.min(1,Math.max(0,M.mix+(M.on?1:-1)*j/1.8));let xt=M.mix*M.mix*(3-2*M.mix);if(xt>0){let[ut,pt,L]=M.on?[p,y,m]:[M.angle,M.lift,M.zoom],Pt=new z(.7,3.35,-4),qt=Pt.clone().add(new z(-Math.sin(ut)*10,-.6-pt*10,Math.cos(ut)*10));n.position.lerp(Pt,xt),ft.lerp(qt,xt),n.fov=46+(Math.min(64,50*L)-46)*xt}b.mix=Math.min(1,Math.max(0,b.mix+(b.on?1:-1)*j/1.8));let X=b.mix*b.mix*(3-2*b.mix);if(X>0){let ut=new z(-4.35,1.95,4.95),pt=-2.02-b.angle;n.position.lerp(ut,X),ft.lerp(ut.clone().add(new z(Math.sin(pt)*8,b.lift*8,Math.cos(pt)*8)),X),n.fov+=(64-n.fov)*X}if(Math.abs(o.target.position.z-xt*9)>.01&&(o.target.position.z=xt*9,o.position.z=5.5+xt*9,o.target.updateMatrixWorld()),n.lookAt(ft),li.get("cam")){let ut=li.get("cam").split(",").map(Number);n.position.set(ut[0],ut[1],ut[2]),n.lookAt(ut[3],ut[4],ut[5]),n.fov=ut[6],n.clearViewOffset(),n.aspect=q/nt}n.updateProjectionMatrix();let[ot,ct,G,k]=PM(O),et=ot+ct+G.toFixed(2);et!==F&&(F=et,d.glass.color.setScalar(.3+k*.8),a.intensity=.42+k*.42,a.color.set("#ffe2b8").lerp(new te("#ffffff"),k),o.intensity=1+k*1.5,o.color.set("#ffd9a3").lerp(new te("#fff6e8"),k),l.intensity=34-16*k,h.intensity=34-16*k,c.intensity=9-4*k,d.halo.opacity=.85-k*.35,d.beam.opacity=k*.3,d.tint.opacity=k*.55,d.lampBody.color.setScalar(1.25-k*.3),Math.abs(k-H)>.12&&(H=k,U=!0)),d.tick(LM(O)),d.outside.tick(O);let $=Wo(O),tt=1-Math.exp(-j*5);if(u.forEach((ut,pt)=>{let L=$?null:Nm(O,pt),Pt=L?L.mode:"sit",qt=[er[pt][0],er[pt][1],0],Gt=0;if($){let{seg:lt,t:se}=$;if(lt.type==="azan"&&pt===$.caller){let $t=ps(lt.steps,se)[2].replace(/[\u064B-\u0652\u0670]/g,"");Pt=$t.startsWith("\u062D\u064A \u0639\u0644\u0649 \u0627\u0644\u0635\u0644")?"callR":$t.startsWith("\u062D\u064A \u0639\u0644\u0649 \u0627\u0644\u0641\u0644")?"callL":"call"}!pt&&lt.type==="rest"&&$.turned&&(Gt=Math.PI),lt.type==="iqamah"&&(Pt="stand"),lt.type==="dua"&&(Pt="dua"),lt.type==="led"&&(Pt=ps(lt.steps,se-(pt?.7+pt%4*.08:0))[0]),lt.type==="solo"&&(Pt=ps(lt.steps,se-pt*5%rr*.95)[0]),(lt.type.startsWith("khutbah")||lt.minbar)&&!pt&&(qt=[tr[0],tr[1]-.1,tr[2]],Gt=Math.PI,Pt=lt.type==="khutbah"?"up":"sit")}ut(Pt,qt,Gt,tt,O)}),U){U=!1;let ut=e.environment;e.environment=s.fromScene(e,0,.1,60,{size:256,position:new z(0,2.4,2)}).texture,ut!==r&&ut.dispose(),e.environmentIntensity=.85}t.render(e,n)}}var wh=i=>new Date(i).toISOString().slice(11,16),vm="";function Bo(i){let{last:t,next:e}=Xo(i);if(!e){Be("state").textContent="The timetable has ended. It needs extending.";return}let n=!xn&&t&&Go.includes(t.prayer)&&!Id[t.day+t.prayer]&&i-t.at<20*6e4,s=Math.ceil((e.at-i)/1e3),r=f=>String(f).padStart(2,"0");Be("nextName").textContent=`${bh(e.prayer,ar(e.prayer,e.day))} at ${wh(e.at)}`,Be("by").textContent=Go.includes(e.prayer)?`Adhan by ${pa((sr+(n?1:0))%rr)}`:"",Be("count").textContent=`${r(s/3600|0)}:${r((s/60|0)%60)}:${r(s%60)}`,Be("clock").textContent=new Date(i).toISOString().slice(11,19);let a=Wo(i),o,l="",c="";if(a){let{seg:f}=a;if(o=["led","khutbah","khutbahSit"].includes(f.type)?`${Rt.imam} ${f.label}`:["azan","iqamah"].includes(f.type)?`${pa(a.caller)} ${f.label}`:f.type==="dua"?`${Rt.imam} makes dua: ${f.label}`:f.label,f.type!=="solo"){let y=ps(f.steps,a.t);l=y[2],y[3]&&(o+=`, ${y[3]}`),f.type==="dua"&&l===Rt.ameen&&(o="Everyone says Ameen together")}else pn!==null&&(l=ln?.text||(ln?.place&&ze?ze.verses[ln.place[0]][ln.place[1]]:""))}else{let f=Nm(i,Ns),p=pa(Ns);f?f.mode==="dua"?o=f.text===Rt.ameen?"Everyone says Ameen together":`${Rt.imam} makes dua: ${f.about}`:f.mode==="sujud"?o=`${p} in sajdah tilawah, making dua: ${f.about}`:o=f.name?`${p} recites ${f.name}, verse ${f.verse}`:"Everyone recites Quran individually":o="Everyone has finished praying",f&&(l=f.text||"",c=`${f.nextDua?`Next dua at ${wh(f.nextDua)}`:"They recite until the adhan"}${f.done?`. Quran completed ${f.done===1?"once":f.done+" times"}`:""}`)}Be("state").textContent!==o&&(Be("state").textContent=o),Be("arabic").textContent!==l&&(Be("arabic").textContent=l,Be("arabic").hidden=!l),Be("arabic").className=l.length>90?"long":"",!c&&a&&a.seg.type==="dua"&&!Mi&&(c="The Imam makes dua and everyone says Ameen"),!c&&a&&a.seg.type==="led"&&pn!==null&&!(Ch&&!pn)&&ps(a.seg.steps,a.t)[4]&&(c="Said quietly, as in the Sunnah. Tap Sheikh Imam to hear him close"),c||(c=a&&a.seg.type==="solo"&&pn!==null?`Listening to ${pa(pn)}`:Mi?"Tap anywhere for sound":"Tap anyone to hear him"),Th&&(c+=`. ${rr+Th} in the mosque`),Mi&&(c="Tap anywhere for sound"),Be("hint").textContent=c+(pn!==null&&ln?.voice?`. Voice: ${ln.voice}`:"");let h=pn===null?`Listen to ${pa(Ns)}`:"Stop sound";Be("sound").textContent!==h&&(Be("sound").textContent=h),Be("mode").hidden=!xn;let d=bi(i),u=d+(t?t.prayer+t.day:"");u!==vm&&Vi[d]&&(vm=u,Be("times").replaceChildren(...Ah.map(f=>{let p=document.createElement("li"),y=document.createElement("b");return p.textContent=bh(f,ar(f,d)),y.textContent=Vi[d][f],p.append(y),t&&t.day===d&&t.prayer===f&&(p.className="on"),p})))}async function Mm(){let i={},t=0,e=null,n=new Date(Si()),s=a=>new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth()-a,1)).toISOString().slice(0,7),r=[s(1),s(0)];try{let a=await Promise.all(r.map(async c=>{let h=await fetch(fm+c+".csv");if(h.status===404)return"";if(!h.ok)throw Error(h.status);return h.text()}));for(let c of a.join(`
`).split(`
`)){let[h,d,u,f,p,y]=c.split(",");/^\d{4}-/.test(h)&&(i[h+d]=e={date:h,prayer:d,due:u,began:f,prayed:p,azan:y},Go.includes(d)&&t++)}Id=i,sr=t;let o=Object.values(i).findLast(c=>c.azan);o&&(sr=[Rt.imam,...Rt.names].indexOf(o.azan)+1);let l=await fetch(fm+"quran.json");l.ok&&(nr=await l.json(),nr.azans!==void 0&&(sr=nr.azans)),Be("record").textContent=e?`Last recorded on GitHub: ${Sm(e.prayer)}, due ${e.due.slice(0,5)}, began ${e.began.slice(0,5)}, ${e.prayed} prayed`:"Nothing recorded on GitHub yet"}catch{Be("record").textContent="The GitHub record could not be loaded"}}function Td(i){for(let s of document.querySelectorAll("#views button"))s.setAttribute("aria-pressed",s.dataset.view===i);if(Dm(),i==="live")return xn=null,ya();let[t,e,n]={adhan:["dhuhr","dhuhr","azan"],sunnah:["dhuhr","dhuhr","solo"],salah:["maghrib","maghrib","led"],khutbah:["dhuhr","jumuah","khutbah"],dua:["dhuhr","dhuhr","dua"]}[i];xn={prayer:t,form:e,since:Si(),caller:sr%rr,offset:_a(t,e,bi(Si())).out.find(s=>s.type===n).start},ya()}async function NM(){let[i,t,e,n,s]=await Promise.all([fetch("data.json").then(h=>h.json()),fetch("voice.json").then(h=>h.json()),fetch("people.json").then(h=>h.json()),fetch("published.csv").then(h=>h.text()),fetch("ramadan.csv").then(h=>h.text()),document.fonts.load("600 20px 'Reem Kufi'"),document.fonts.load("400 20px 'Reem Kufi'"),document.fonts.load("20px Amiri","\u0627\u0644\u0644\u0647")]);Rt=i,Rt.voice=t,Rt.people=e,Eh=i.familyDua.flatMap(([h,d])=>[...d.map(u=>["dua",oi(u),u,h]),["dua",2,i.ameen,h]]),xa=i.familyDua.flatMap(([h,d])=>d.flatMap(Am).map(([u,f,p])=>[u,f,p,h])),Em=Object.fromEntries(gm(n).map(h=>[h.date,h])),Tm=gm(s).map(h=>({start:Date.parse(h.start+"T00:00Z"),days:+h.days})),Be("sound").addEventListener("click",()=>{Mi=Ch=!1,ko(pn===null?Ns:null),Bo(Si())}),setInterval(ya,150),Be("views").addEventListener("click",h=>h.target.dataset.view&&Td(h.target.dataset.view)),fetch("quran.json").then(h=>h.json()).then(h=>{let d=[],u=[],f=new Set(Rt.sajdahs.map(String));h.verses.forEach((p,y)=>p.forEach((m,g)=>{if(u.push(d.length),d.push([y,g]),f.has(`${y+1},${g+1}`))for(let v=0;v<Rt.sajdahSteps;v++)u.push(-1)})),zo=new Map,d.forEach(p=>{let y=h.verses[p[0]][p[1]];zo.has(y)||zo.set(y,p)}),ze={...h,places:d,steps:u},Rm={}});let r=null;for(let[h,d]of[["hide",!0],["show",!1]])Be(h).onclick=()=>{document.body.classList.toggle("clean",d),Be(d?"show":"hide").focus({preventScroll:!0})};try{r=DM()}catch(h){console.error(h),Be("nogl").hidden=!1}if(li.has("still")){let h=li.get("view");h&&(Td(h),xn.offset+=+li.get("still"));let d=Si();Bo(d);for(let u=0;u<2;u++)r(d,60);window.ready=!0;return}window.mosque={times:Vi,gathering:Um,present:()=>Th,whereabouts:(h,d,u,f)=>Md(h,d,u,f,ps),info:()=>window.gl?.info.render,audio:()=>({listening:pn,clip:ln,queue:ds.length,cursor:Gi,busy:or,playing:!Qe.paused,time:Qe.currentTime}),reciting:Rh,begins:()=>Object.fromEntries(Object.keys(Rt.forms).map(h=>[h,Math.ceil(_a(Ah.find(d=>h.endsWith(d))||"dhuhr",h,h==="ramadan isha"?"2027-02-12":"2027-01-01").dur)])),dua:Vo(xa),quran:()=>ze};let a=h=>{!Mi||h.target.closest?.("#sound")||(Mi=!1,pn===null&&ko(Ns),Bo(Si()))};for(let h of["pointerup","click","keydown"])document.addEventListener(h,a);Td("live"),await Promise.race([Mm(),new Promise(h=>setTimeout(h,2500))]),setInterval(Mm,5*6e4),Mi&&new Audio(Pm).play().then(()=>{Mi&&(Mi=!1,ko(Ns))},()=>{});let o=performance.now(),l=0,c=h=>{let d=Math.min(.1,(h-o)/1e3);o=h;let u=Si();r&&r(u,Math.max(d,0)),h-l>200&&(l=h,Bo(u)),requestAnimationFrame(c)};requestAnimationFrame(c)}NM().catch(i=>{console.error(i),Be("state").textContent="The page could not load. Please refresh."});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
