(()=>{var qu=0,Af=1,Xu=2;var Ns=1,Yu=2,Sa=3,ir=0,Yt=1,Ft=2,wr=0,Ma=1,pi=2,Cf=3,Ef=4,Zu=5;var Tr=100,Ju=101,Ku=102,$u=103,ju=104,Qu=200,e0=201,t0=202,n0=203,Rf=204,Pf=205,i0=206,r0=207,a0=208,s0=209,o0=210,l0=211,f0=212,c0=213,u0=214,Xo=0,Yo=1,Zo=2,aa=3,Jo=4,Ko=5,$o=6,jo=7,Fs=0,d0=1,h0=2,mi=0,If=1,Lf=2,Df=3,Nf=4,Ff=5,Uf=6,Bf=7;var Of=300,Ar=301,ba=302,Cl=303,El=304,Zi=1e3,fi=1001,Qo=1002,qt=1003,p0=1004;var Us=1005;var cn=1006,Rl=1007;var Di=1008;var Rn=1009,kf=1010,zf=1011,wa=1012,Pl=1013,ei=1014,qn=1015,ti=1016,Il=1017,Ll=1018,Cr=1020,Gf=35902,Hf=35899,Vf=1021,Wf=1022,ni=1023,Ri=1026,Ni=1027,Dl=1028,Nl=1029,rr=1030,Fl=1031;var Ul=1033,Bs=33776,Os=33777,ks=33778,zs=33779,Bl=35840,Ol=35841,kl=35842,zl=35843,Gl=36196,Hl=37492,Vl=37496,Wl=37488,ql=37489,Gs=37490,Xl=37491,Yl=37808,Zl=37809,Jl=37810,Kl=37811,$l=37812,jl=37813,Ql=37814,e1=37815,t1=37816,n1=37817,i1=37818,r1=37819,a1=37820,s1=37821,o1=36492,l1=36494,f1=36495,c1=36283,u1=36284,Hs=36285,d1=36286;var es=2300,el=2301,Ho=2302,hf=2303,pf=2400,mf=2401,gf=2402;var m0=3200;var Ta=0,g0=1,Fi="",Wt="srgb",ts="srgb-linear",ns="linear",_t="srgb";var Vo=7680;var x0=519,v0=512,y0=513,_0=514,qf=515,S0=516,M0=517,Xf=518,Yf=519,Zf=35044;var Jf="300 es",Wn=2e3,sa=2001;function Mh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function bh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function b0(){let i=oa("canvas");return i.style.display="block",i}var ru={},la=null;function is(...i){let e="THREE."+i.shift();la?la("log",e,...i):console.log(e,...i)}function w0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=w0(i);let e="THREE."+i.shift();if(la)la("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=w0(i);let e="THREE."+i.shift();if(la)la("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function $a(...i){let e=i.join(" ");e in ru||(ru[e]=!0,je(...i))}function T0(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var A0={[Xo]:Xo,[Zo]:$o,[Jo]:Jo,[aa]:Ko,[Yo]:Yo,[$o]:Zo,[jo]:jo,[Ko]:aa},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wo=Math.PI/180,tl=180/Math.PI;function ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function wh(i,e){return(i%e+e)%e}function k1(i,e,t){return(1-t)*i+t*e}function C0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function h1(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function E0(i,e){if(e.constructor===Float32Array)return i;let t=h1(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function R0(i,e){if(e.constructor===Float32Array)return i;let t=h1(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ve=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let l=n[r+0],f=n[r+1],c=n[r+2],u=n[r+3],d=a[s+0],h=a[s+1],g=a[s+2],x=a[s+3];if(u!==x||l!==d||f!==h||c!==g){let m=l*d+f*h+c*g+u*x;m<0&&(d=-d,h=-h,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);p=Math.sin(p*_)/w,o=Math.sin(o*_)/w,l=l*p+d*o,f=f*p+h*o,c=c*p+g*o,u=u*p+x*o}else{l=l*p+d*o,f=f*p+h*o,c=c*p+g*o,u=u*p+x*o;let _=1/Math.sqrt(l*l+f*f+c*c+u*u);l*=_,f*=_,c*=_,u*=_}}e[t]=l,e[t+1]=f,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],l=n[r+1],f=n[r+2],c=n[r+3],u=a[s],d=a[s+1],h=a[s+2],g=a[s+3];return e[t]=o*g+c*u+l*h-f*d,e[t+1]=l*g+c*d+f*u-o*h,e[t+2]=f*g+c*h+o*d-l*u,e[t+3]=c*g-o*u-l*d-f*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,f=o(n/2),c=o(r/2),u=o(a/2),d=l(n/2),h=l(r/2),g=l(a/2);switch(s){case"XYZ":this._x=d*c*u+f*h*g,this._y=f*h*u-d*c*g,this._z=f*c*g+d*h*u,this._w=f*c*u-d*h*g;break;case"YXZ":this._x=d*c*u+f*h*g,this._y=f*h*u-d*c*g,this._z=f*c*g-d*h*u,this._w=f*c*u+d*h*g;break;case"ZXY":this._x=d*c*u-f*h*g,this._y=f*h*u+d*c*g,this._z=f*c*g+d*h*u,this._w=f*c*u-d*h*g;break;case"ZYX":this._x=d*c*u-f*h*g,this._y=f*h*u+d*c*g,this._z=f*c*g-d*h*u,this._w=f*c*u+d*h*g;break;case"YZX":this._x=d*c*u+f*h*g,this._y=f*h*u+d*c*g,this._z=f*c*g-d*h*u,this._w=f*c*u-d*h*g;break;case"XZY":this._x=d*c*u-f*h*g,this._y=f*h*u-d*c*g,this._z=f*c*g+d*h*u,this._w=f*c*u+d*h*g;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],f=t[2],c=t[6],u=t[10],d=n+o+u;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(c-l)*h,this._y=(a-f)*h,this._z=(s-r)*h}else if(n>o&&n>u){let h=2*Math.sqrt(1+n-o-u);this._w=(c-l)/h,this._x=.25*h,this._y=(r+s)/h,this._z=(a+f)/h}else if(o>u){let h=2*Math.sqrt(1+o-n-u);this._w=(a-f)/h,this._x=(r+s)/h,this._y=.25*h,this._z=(l+c)/h}else{let h=2*Math.sqrt(1+u-n-o);this._w=(s-r)/h,this._x=(a+f)/h,this._y=(l+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,f=t._z,c=t._w;return this._x=n*c+s*o+r*f-a*l,this._y=r*c+s*l+a*o-n*f,this._z=a*c+s*f+n*l-r*o,this._w=s*c-n*o-r*l-a*f,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){let f=Math.acos(o),c=Math.sin(f);l=Math.sin(l*f)/c,t=Math.sin(t*f)/c,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(au.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(au.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,f=2*(s*r-o*n),c=2*(o*t-a*r),u=2*(a*n-s*t);return this.x=t+l*f+s*u-o*c,this.y=n+l*c+o*f-a*u,this.z=r+l*u+a*c-s*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-n*l,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return z1.copy(this).projectOnVector(e),this.sub(z1)}reflect(e){return this.sub(z1.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},z1=new H,au=new Cn,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,a,s,o,l,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,f)}set(e,t,n,r,a,s,o,l,f){let c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=a,c[5]=l,c[6]=n,c[7]=s,c[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],l=n[6],f=n[1],c=n[4],u=n[7],d=n[2],h=n[5],g=n[8],x=r[0],m=r[3],p=r[6],_=r[1],w=r[4],y=r[7],P=r[2],C=r[5],v=r[8];return a[0]=s*x+o*_+l*P,a[3]=s*m+o*w+l*C,a[6]=s*p+o*y+l*v,a[1]=f*x+c*_+u*P,a[4]=f*m+c*w+u*C,a[7]=f*p+c*y+u*v,a[2]=d*x+h*_+g*P,a[5]=d*m+h*w+g*C,a[8]=d*p+h*y+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],f=e[7],c=e[8];return t*s*c-t*o*f-n*a*c+n*o*l+r*a*f-r*s*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],f=e[7],c=e[8],u=c*s-o*f,d=o*l-c*a,h=f*a-s*l,g=t*u+n*d+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*f-c*n)*x,e[2]=(o*n-r*s)*x,e[3]=d*x,e[4]=(c*t-r*l)*x,e[5]=(r*a-o*t)*x,e[6]=h*x,e[7]=(n*l-f*t)*x,e[8]=(s*t-n*a)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let l=Math.cos(a),f=Math.sin(a);return this.set(n*l,n*f,-n*(l*s+f*o)+s+e,-r*f,r*l,-r*(-f*s+l*o)+o+t,0,0,1),this}scale(e,t){return $a("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(G1.makeScale(e,t)),this}rotate(e){return $a("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(G1.makeRotation(-e)),this}translate(e,t){return $a("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(G1.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},G1=new it,su=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Th(){let i={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===_t&&(r.r=Ei(r.r),r.g=Ei(r.g),r.b=Ei(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===_t&&(r.r=ra(r.r),r.g=ra(r.g),r.b=ra(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fi?ns:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ts]:{primaries:e,whitePoint:n,transfer:ns,toXYZ:su,fromXYZ:ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:su,fromXYZ:ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var ht=Th();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ra(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kr,nl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{kr===void 0&&(kr=oa("canvas")),kr.width=e.width,kr.height=e.height;let r=kr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Ei(a[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ah=0,fa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(H1(r[s].image)):a.push(H1(r[s]))}else a=H1(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function H1(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Ch=0,V1=new H,on=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,r=fi,a=cn,s=Di,o=ni,l=Rn,f=i.DEFAULT_ANISOTROPY,c=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=ar(),this.name="",this.source=new fa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(V1).x}get height(){return this.source.getSize(V1).y}get depth(){return this.source.getSize(V1).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Of)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zi:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zi:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Of;on.DEFAULT_ANISOTROPY=1;var Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,l=e.elements,f=l[0],c=l[4],u=l[8],d=l[1],h=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(f+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(f+1)/2,y=(h+1)/2,P=(p+1)/2,C=(c+d)/4,v=(u+x)/4,S=(g+m)/4;return w>y&&w>P?w<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(w),r=C/n,a=v/n):y>P?y<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),n=C/r,a=S/r):P<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(P),n=v/a,r=S/a),this.set(n,r,a,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(d-c)/_,this.w=Math.acos((f+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new on({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new fa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends il{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},rs=class extends on{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rl=class extends on{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var vt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,a,s,o,l,f,c,u,d,h,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,l,f,c,u,d,h,g,x,m)}set(e,t,n,r,a,s,o,l,f,c,u,d,h,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=a,p[5]=s,p[9]=o,p[13]=l,p[2]=f,p[6]=c,p[10]=u,p[14]=d,p[3]=h,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/zr.setFromMatrixColumn(e,0).length(),a=1/zr.setFromMatrixColumn(e,1).length(),s=1/zr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(r),f=Math.sin(r),c=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*c,h=s*u,g=o*c,x=o*u;t[0]=l*c,t[4]=-l*u,t[8]=f,t[1]=h+g*f,t[5]=d-x*f,t[9]=-o*l,t[2]=x-d*f,t[6]=g+h*f,t[10]=s*l}else if(e.order==="YXZ"){let d=l*c,h=l*u,g=f*c,x=f*u;t[0]=d+x*o,t[4]=g*o-h,t[8]=s*f,t[1]=s*u,t[5]=s*c,t[9]=-o,t[2]=h*o-g,t[6]=x+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*c,h=l*u,g=f*c,x=f*u;t[0]=d-x*o,t[4]=-s*u,t[8]=g+h*o,t[1]=h+g*o,t[5]=s*c,t[9]=x-d*o,t[2]=-s*f,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*c,h=s*u,g=o*c,x=o*u;t[0]=l*c,t[4]=g*f-h,t[8]=d*f+x,t[1]=l*u,t[5]=x*f+d,t[9]=h*f-g,t[2]=-f,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,h=s*f,g=o*l,x=o*f;t[0]=l*c,t[4]=x-d*u,t[8]=g*u+h,t[1]=u,t[5]=s*c,t[9]=-o*c,t[2]=-f*c,t[6]=h*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=s*l,h=s*f,g=o*l,x=o*f;t[0]=l*c,t[4]=-u,t[8]=f*c,t[1]=d*u+x,t[5]=s*c,t[9]=h*u-g,t[2]=g*u-h,t[6]=o*c,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eh,e,Rh)}lookAt(e,t,n){let r=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Vi.crossVectors(n,Ln),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Vi.crossVectors(n,Ln)),Vi.normalize(),lo.crossVectors(Ln,Vi),r[0]=Vi.x,r[4]=lo.x,r[8]=Ln.x,r[1]=Vi.y,r[5]=lo.y,r[9]=Ln.y,r[2]=Vi.z,r[6]=lo.z,r[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],l=n[8],f=n[12],c=n[1],u=n[5],d=n[9],h=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],w=n[7],y=n[11],P=n[15],C=r[0],v=r[4],S=r[8],z=r[12],T=r[1],D=r[5],N=r[9],U=r[13],L=r[2],b=r[6],I=r[10],E=r[14],B=r[3],F=r[7],k=r[11],q=r[15];return a[0]=s*C+o*T+l*L+f*B,a[4]=s*v+o*D+l*b+f*F,a[8]=s*S+o*N+l*I+f*k,a[12]=s*z+o*U+l*E+f*q,a[1]=c*C+u*T+d*L+h*B,a[5]=c*v+u*D+d*b+h*F,a[9]=c*S+u*N+d*I+h*k,a[13]=c*z+u*U+d*E+h*q,a[2]=g*C+x*T+m*L+p*B,a[6]=g*v+x*D+m*b+p*F,a[10]=g*S+x*N+m*I+p*k,a[14]=g*z+x*U+m*E+p*q,a[3]=_*C+w*T+y*L+P*B,a[7]=_*v+w*D+y*b+P*F,a[11]=_*S+w*N+y*I+P*k,a[15]=_*z+w*U+y*E+P*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],f=e[13],c=e[2],u=e[6],d=e[10],h=e[14],g=e[3],x=e[7],m=e[11],p=e[15],_=l*h-f*d,w=o*h-f*u,y=o*d-l*u,P=s*h-f*c,C=s*d-l*c,v=s*u-o*c;return t*(x*_-m*w+p*y)-n*(g*_-m*P+p*C)+r*(g*w-x*P+p*v)-a*(g*y-x*C+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],f=e[6],c=e[10];return t*(s*c-o*f)-n*(a*c-o*l)+r*(a*f-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],f=e[7],c=e[8],u=e[9],d=e[10],h=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=t*o-n*s,w=t*l-r*s,y=t*f-a*s,P=n*l-r*o,C=n*f-a*o,v=r*f-a*l,S=c*x-u*g,z=c*m-d*g,T=c*p-h*g,D=u*m-d*x,N=u*p-h*x,U=d*p-h*m,L=_*U-w*N+y*D+P*T-C*z+v*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/L;return e[0]=(o*U-l*N+f*D)*b,e[1]=(r*N-n*U-a*D)*b,e[2]=(x*v-m*C+p*P)*b,e[3]=(d*C-u*v-h*P)*b,e[4]=(l*T-s*U-f*z)*b,e[5]=(t*U-r*T+a*z)*b,e[6]=(m*y-g*v-p*w)*b,e[7]=(c*v-d*y+h*w)*b,e[8]=(s*N-o*T+f*S)*b,e[9]=(n*T-t*N-a*S)*b,e[10]=(g*C-x*y+p*_)*b,e[11]=(u*y-c*C-h*_)*b,e[12]=(o*z-s*D-l*S)*b,e[13]=(t*D-n*z+r*S)*b,e[14]=(x*w-g*P-m*_)*b,e[15]=(c*P-u*w+d*_)*b,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,l=e.z,f=a*s,c=a*o;return this.set(f*s+n,f*o-r*l,f*l+r*o,0,f*o+r*l,c*o+n,c*l-r*s,0,f*l-r*o,c*l+r*s,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,f=a+a,c=s+s,u=o+o,d=a*f,h=a*c,g=a*u,x=s*c,m=s*u,p=o*u,_=l*f,w=l*c,y=l*u,P=n.x,C=n.y,v=n.z;return r[0]=(1-(x+p))*P,r[1]=(h+y)*P,r[2]=(g-w)*P,r[3]=0,r[4]=(h-y)*C,r[5]=(1-(d+p))*C,r[6]=(m+_)*C,r[7]=0,r[8]=(g+w)*v,r[9]=(m-_)*v,r[10]=(1-(d+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=zr.set(r[0],r[1],r[2]).length(),o=zr.set(r[4],r[5],r[6]).length(),l=zr.set(r[8],r[9],r[10]).length();a<0&&(s=-s),Kn.copy(this);let f=1/s,c=1/o,u=1/l;return Kn.elements[0]*=f,Kn.elements[1]*=f,Kn.elements[2]*=f,Kn.elements[4]*=c,Kn.elements[5]*=c,Kn.elements[6]*=c,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,r,a,s,o=Wn,l=!1){let f=this.elements,c=2*a/(t-e),u=2*a/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r),g,x;if(l)g=a/(s-a),x=s*a/(s-a);else if(o===Wn)g=-(s+a)/(s-a),x=-2*s*a/(s-a);else if(o===sa)g=-s/(s-a),x=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return f[0]=c,f[4]=0,f[8]=d,f[12]=0,f[1]=0,f[5]=u,f[9]=h,f[13]=0,f[2]=0,f[6]=0,f[10]=g,f[14]=x,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=Wn,l=!1){let f=this.elements,c=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),h=-(n+r)/(n-r),g,x;if(l)g=1/(s-a),x=s/(s-a);else if(o===Wn)g=-2/(s-a),x=-(s+a)/(s-a);else if(o===sa)g=-1/(s-a),x=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return f[0]=c,f[4]=0,f[8]=0,f[12]=d,f[1]=0,f[5]=u,f[9]=0,f[13]=h,f[2]=0,f[6]=0,f[10]=g,f[14]=x,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zr=new H,Kn=new vt,Eh=new H(0,0,0),Rh=new H(1,1,1),Vi=new H,lo=new H,Ln=new H,lu=new vt,fu=new Cn,Qn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],f=r[5],c=r[9],u=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,f),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-s,f)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,f));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,f),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,f),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,h),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fu.setFromEuler(this),this.setFromQuaternion(fu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var as=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ph=0,cu=new H,Gr=new Cn,bi=new vt,fo=new H,za=new H,Ih=new H,Lh=new Cn,uu=new H(1,0,0),du=new H(0,1,0),hu=new H(0,0,1),pu={type:"added"},Dh={type:"removed"},Hr={type:"childadded",child:null},W1={type:"childremoved",child:null},Xt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Qn,n=new Cn,r=new H(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new it}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new as,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(uu,e)}rotateY(e){return this.rotateOnAxis(du,e)}rotateZ(e){return this.rotateOnAxis(hu,e)}translateOnAxis(e,t){return cu.copy(e).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uu,e)}translateY(e){return this.translateOnAxis(du,e)}translateZ(e){return this.translateOnAxis(hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fo.copy(e):fo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(za,fo,this.up):bi.lookAt(fo,za,this.up),this.quaternion.setFromRotationMatrix(bi),r&&(bi.extractRotation(r.matrixWorld),Gr.setFromRotationMatrix(bi),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pu),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dh),W1.child=e,this.dispatchEvent(W1),W1.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pu),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,e,Ih),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,Lh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let f=0,c=l.length;f<c;f++){let u=l[f];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,f=this.material.length;l<f;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),f=s(e.textures),c=s(e.images),u=s(e.shapes),d=s(e.skeletons),h=s(e.animations),g=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),f.length>0&&(n.textures=f),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=r,n;function s(o){let l=[];for(let f in o){let c=o[f];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Xt.DEFAULT_UP=new H(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zt=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nh={type:"move"},ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){s=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(f,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=f.joints["index-finger-tip"],u=f.joints["thumb-tip"],d=c.position.distanceTo(u.position),h=.02,g=.005;f.inputState.pinching&&d>h+g?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&d<=h-g&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nh)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),f!==null&&(f.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},P0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},co={h:0,s:0,l:0};function q1(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=wh(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=q1(s,a,e+1/3),this.g=q1(s,a,e),this.b=q1(s,a,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Wt){function n(a){a!==void 0&&parseFloat(a)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=P0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return ht.workingToColorSpace(xn.copy(this),e),Math.round(ct(xn.r*255,0,255))*65536+Math.round(ct(xn.g*255,0,255))*256+Math.round(ct(xn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(xn.copy(this),t);let n=xn.r,r=xn.g,a=xn.b,s=Math.max(n,r,a),o=Math.min(n,r,a),l,f,c=(o+s)/2;if(o===s)l=0,f=0;else{let u=s-o;switch(f=c<=.5?u/(s+o):u/(2-s-o),s){case n:l=(r-a)/u+(r<a?6:0);break;case r:l=(a-n)/u+2;break;case a:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=f,e.l=c,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Wt){ht.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,r=xn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(co);let n=k1(Wi.h,co.h,t),r=k1(Wi.s,co.s,t),a=k1(Wi.l,co.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new $e;$e.NAMES=P0;var ss=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Pt=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new H,wi=new H,X1=new H,Ti=new H,Vr=new H,Wr=new H,mu=new H,Y1=new H,Z1=new H,J1=new H,K1=new Rt,$1=new Rt,j1=new Rt,li=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),$n.subVectors(e,t),r.cross($n);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){$n.subVectors(r,t),wi.subVectors(n,t),X1.subVectors(e,t);let s=$n.dot($n),o=$n.dot(wi),l=$n.dot(X1),f=wi.dot(wi),c=wi.dot(X1),u=s*f-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,h=(f*l-o*c)*d,g=(s*c-o*l)*d;return a.set(1-h-g,g,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,a,s,o,l){return this.getBarycoord(e,t,n,r,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ti.x),l.addScaledVector(s,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(e,t,n,r,a,s){return K1.setScalar(0),$1.setScalar(0),j1.setScalar(0),K1.fromBufferAttribute(e,t),$1.fromBufferAttribute(e,n),j1.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(K1,a.x),s.addScaledVector($1,a.y),s.addScaledVector(j1,a.z),s}static isFrontFacing(e,t,n,r){return $n.subVectors(n,t),wi.subVectors(e,t),$n.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),$n.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;Vr.subVectors(r,n),Wr.subVectors(a,n),Y1.subVectors(e,n);let l=Vr.dot(Y1),f=Wr.dot(Y1);if(l<=0&&f<=0)return t.copy(n);Z1.subVectors(e,r);let c=Vr.dot(Z1),u=Wr.dot(Z1);if(c>=0&&u<=c)return t.copy(r);let d=l*u-c*f;if(d<=0&&l>=0&&c<=0&&l-c>0)return s=l/(l-c),t.copy(n).addScaledVector(Vr,s);J1.subVectors(e,a);let h=Vr.dot(J1),g=Wr.dot(J1);if(g>=0&&h<=g)return t.copy(a);let x=h*f-l*g;if(x<=0&&f>=0&&g<=0)return o=f/(f-g),t.copy(n).addScaledVector(Wr,o);let m=c*g-h*u;if(m<=0&&u-c>=0&&h-g>=0)return mu.subVectors(a,r),o=(u-c)/(u-c+(h-g)),t.copy(r).addScaledVector(mu,o);let p=1/(m+x+d);return s=x*p,o=d*p,t.copy(n).addScaledVector(Vr,s).addScaledVector(Wr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},di=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,jn):jn.fromBufferAttribute(a,s),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(e.matrixWorld),this.union(uo)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ga),ho.subVectors(this.max,Ga),qr.subVectors(e.a,Ga),Xr.subVectors(e.b,Ga),Yr.subVectors(e.c,Ga),qi.subVectors(Xr,qr),Xi.subVectors(Yr,Xr),gr.subVectors(qr,Yr);let t=[0,-qi.z,qi.y,0,-Xi.z,Xi.y,0,-gr.z,gr.y,qi.z,0,-qi.x,Xi.z,0,-Xi.x,gr.z,0,-gr.x,-qi.y,qi.x,0,-Xi.y,Xi.x,0,-gr.y,gr.x,0];return!Q1(t,qr,Xr,Yr,ho)||(t=[1,0,0,0,1,0,0,0,1],!Q1(t,qr,Xr,Yr,ho))?!1:(po.crossVectors(qi,Xi),t=[po.x,po.y,po.z],Q1(t,qr,Xr,Yr,ho))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new H,new H,new H,new H,new H,new H,new H,new H],jn=new H,uo=new di,qr=new H,Xr=new H,Yr=new H,qi=new H,Xi=new H,gr=new H,Ga=new H,ho=new H,po=new H,xr=new H;function Q1(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){xr.fromArray(i,a);let o=r.x*Math.abs(xr.x)+r.y*Math.abs(xr.y)+r.z*Math.abs(xr.z),l=e.dot(xr),f=t.dot(xr),c=n.dot(xr);if(Math.max(-Math.max(l,f,c),Math.min(l,f,c))>o)return!1}return!0}var jt=new H,mo=new ve,Fh=0,Qt=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zf,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?h1(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXY(t,mo.x,mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):E0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):R0(e,this.array)}};var os=class extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ls=class extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Uh=new di,Ha=new H,ef=new H,hi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Uh.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);let t=Ha.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ha,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(ef)),this.expandByPoint(Ha.copy(e.center).sub(ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bh=0,Vn=new vt,tf=new Xt,Zr=new H,Dn=new di,Va=new di,sn=new H,ft=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mh(e)?ls:os)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new it().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return tf.lookAt(e),tf.updateMatrix(),this.applyMatrix4(tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Dn.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Va.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Dn.min,Va.min),Dn.expandByPoint(sn),sn.addVectors(Dn.max,Va.max),Dn.expandByPoint(sn)):(Dn.expandByPoint(Va.min),Dn.expandByPoint(Va.max))}Dn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)sn.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(sn));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let f=0,c=o.count;f<c;f++)sn.fromBufferAttribute(o,f),l&&(Zr.fromBufferAttribute(e,f),sn.add(Zr)),r=Math.max(r,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new Qt(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let o=[],l=[],f=new Uint8Array(n.count);for(let z=0;z<n.count;z++)o[z]=new H,l[z]=new H;let c=new H,u=new H,d=new H,h=new ve,g=new ve,x=new ve,m=new H,p=new H;function _(z,T,D){f[z]=f[T]=f[D]=1,c.fromBufferAttribute(n,z),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,D),h.fromBufferAttribute(a,z),g.fromBufferAttribute(a,T),x.fromBufferAttribute(a,D),u.sub(c),d.sub(c),g.sub(h),x.sub(h);let N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(N),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(N),o[z].add(m),o[T].add(m),o[D].add(m),l[z].add(p),l[T].add(p),l[D].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let z=0,T=w.length;z<T;++z){let D=w[z],N=D.start,U=D.count;for(let L=N,b=N+U;L<b;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new H,P=new H,C=new H,v=new H;function S(z){C.fromBufferAttribute(r,z),v.copy(C);let T=o[z];y.copy(T),y.sub(C.multiplyScalar(C.dot(T))).normalize(),P.crossVectors(v,T);let N=P.dot(l[z])<0?-1:1;s.setXYZW(z,y.x,y.y,y.z,N)}for(let z=0,T=n.count;z<T;++z)f[z]&&S(z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let r=new H,a=new H,s=new H,o=new H,l=new H,f=new H,c=new H,u=new H;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),s.fromBufferAttribute(t,m),c.subVectors(s,a),u.subVectors(r,a),c.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),f.fromBufferAttribute(n,m),o.add(c),l.add(c),f.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,f.x,f.y,f.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),c.subVectors(s,a),u.subVectors(r,a),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,l){let f=o.array,c=o.itemSize,u=o.normalized,d=new f.constructor(l.length*c),h=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?h=l[x]*o.data.stride+o.offset:h=l[x]*c;for(let p=0;p<c;p++)d[g++]=f[h++]}return new Qt(d,c,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],f=e(l,n);t.setAttribute(o,f)}let a=this.morphAttributes;for(let o in a){let l=[],f=a[o];for(let c=0,u=f.length;c<u;c++){let d=f[c],h=e(d,n);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let f=s[o];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(e[f]=l[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let f=n[l];e.data.attributes[l]=f.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],c=[];for(let u=0,d=f.length;u<d;u++){let h=f[u];c.push(h.toJSON(e.data))}c.length>0&&(r[l]=c,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let f in r){let c=r[f];this.setAttribute(f,c.clone(t))}let a=e.morphAttributes;for(let f in a){let c=[],u=a[f];for(let d=0,h=u.length;d<h;d++)c.push(u[d].clone(t));this.morphAttributes[f]=c}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let f=0,c=s.length;f<c;f++){let u=s[f];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zf,this.updateRanges=[],this.version=0,this.uuid=ar()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=gu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ar()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bn=new H,ua=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?h1(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){is("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){is("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):E0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):R0(e,this.data.array)}},nf=new H,Oh=new H,kh=new it,An=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=nf.subVectors(n,t).cross(Oh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(nf),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kh.getNormalMatrix(e),r=this.coplanarPoint(nf).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},zh=0,Nn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=Ma,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rf,this.blendDst=Pf,this.blendEquation=Tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=x0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vo,this.stencilZFail=Vo,this.stencilZPass=Vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new An().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pi=class extends Nn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jr,Wa=new H,Kr=new H,$r=new H,jr=new ve,qa=new ve,I0=new vt,go=new H,Xa=new H,xo=new H,xu=new ve,rf=new ve,vu=new ve,Ji=class extends Xt{constructor(e=new Pi){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fs(t,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new ua(n,3,0,!1)),Jr.setAttribute("uv",new ua(n,2,3,!1))}this.geometry=Jr,this.material=e,this.center=new ve(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Kr.setFromMatrixScale(this.matrixWorld),I0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Kr.multiplyScalar(-$r.z);let n=this.material.rotation,r,a;n!==0&&(a=Math.cos(n),r=Math.sin(n));let s=this.center;vo(go.set(-.5,-.5,0),$r,s,Kr,r,a),vo(Xa.set(.5,-.5,0),$r,s,Kr,r,a),vo(xo.set(.5,.5,0),$r,s,Kr,r,a),xu.set(0,0),rf.set(1,0),vu.set(1,1);let o=e.ray.intersectTriangle(go,Xa,xo,!1,Wa);if(o===null&&(vo(Xa.set(-.5,.5,0),$r,s,Kr,r,a),rf.set(0,1),o=e.ray.intersectTriangle(go,xo,Xa,!1,Wa),o===null))return;let l=e.ray.origin.distanceTo(Wa);l<e.near||l>e.far||t.push({distance:l,point:Wa.clone(),uv:li.getInterpolation(Wa,go,Xa,xo,xu,rf,vu,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function vo(i,e,t,n,r,a){jr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(qa.x=a*jr.x-r*jr.y,qa.y=r*jr.x+a*jr.y):qa.copy(jr),i.copy(e),i.x+=qa.x,i.y+=qa.y,i.applyMatrix4(I0)}var Ci=new H,af=new H,yo=new H,_o=new H,da=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){af.copy(e).add(t).multiplyScalar(.5),yo.copy(t).sub(e).normalize(),_o.copy(this.origin).sub(af);let a=e.distanceTo(t)*.5,s=-this.direction.dot(yo),o=_o.dot(this.direction),l=-_o.dot(yo),f=_o.lengthSq(),c=Math.abs(1-s*s),u,d,h,g;if(c>0)if(u=s*l-o,d=s*o-l,g=a*c,u>=0)if(d>=-g)if(d<=g){let x=1/c;u*=x,d*=x,h=u*(u+s*d+2*o)+d*(s*u+d+2*l)+f}else d=a,u=Math.max(0,-(s*d+o)),h=-u*u+d*(d+2*l)+f;else d=-a,u=Math.max(0,-(s*d+o)),h=-u*u+d*(d+2*l)+f;else d<=-g?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),h=-u*u+d*(d+2*l)+f):d<=g?(u=0,d=Math.min(Math.max(-a,-l),a),h=d*(d+2*l)+f):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),h=-u*u+d*(d+2*l)+f);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),h=-u*u+d*(d+2*l)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(af).addScaledVector(yo,d),h}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),r=Ci.dot(Ci)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,l,f=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return f>=0?(n=(e.min.x-d.x)*f,r=(e.max.x-d.x)*f):(n=(e.max.x-d.x)*f,r=(e.min.x-d.x)*f),c>=0?(a=(e.min.y-d.y)*c,s=(e.max.y-d.y)*c):(a=(e.max.y-d.y)*c,s=(e.min.y-d.y)*c),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,r,a){let s=this.origin,o=this.direction,l=o.x,f=o.y,c=o.z,u=e.x-s.x,d=e.y-s.y,h=e.z-s.z,g=t.x-s.x,x=t.y-s.y,m=t.z-s.z,p=n.x-s.x,_=n.y-s.y,w=n.z-s.z,y=Math.abs(l),P=Math.abs(f),C=Math.abs(c),v,S,z,T,D,N,U,L,b,I,E,B;if(y>=P&&y>=C?(z=l,N=u,b=g,B=p,l>=0?(v=f,S=c,T=d,D=h,U=x,L=m,I=_,E=w):(v=c,S=f,T=h,D=d,U=m,L=x,I=w,E=_)):P>=C?(z=f,N=d,b=x,B=_,f>=0?(v=c,S=l,T=h,D=u,U=m,L=g,I=w,E=p):(v=l,S=c,T=u,D=h,U=g,L=m,I=p,E=w)):(z=c,N=h,b=m,B=w,c>=0?(v=l,S=f,T=u,D=d,U=g,L=x,I=p,E=_):(v=f,S=l,T=d,D=u,U=x,L=g,I=_,E=p)),z===0)return null;let F=v/z,k=S/z,q=1/z,re=T-F*N,ue=D-k*N,Z=U-F*b,he=L-k*b,Le=I-F*B,Ue=E-k*B,Te=Le*he-Ue*Z,Ve=re*Ue-ue*Le,_e=Z*ue-he*re;if(r){if(Te<0||Ve<0||_e<0)return null}else if((Te<0||Ve<0||_e<0)&&(Te>0||Ve>0||_e>0))return null;let me=Te+Ve+_e;if(me===0)return null;let He=q*(Te*N+Ve*b+_e*B);return(me>0?He<0:He>0)?null:this.at(He/me,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Fs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yu=new vt,vr=new da,So=new hi,_u=new H,Mo=new H,bo=new H,wo=new H,sf=new H,To=new H,Su=new H,Ao=new H,nt=class extends Xt{constructor(e=new ft,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){To.set(0,0,0);for(let l=0,f=a.length;l<f;l++){let c=o[l],u=a[l];c!==0&&(sf.fromBufferAttribute(u,e),s?To.addScaledVector(sf,c):To.addScaledVector(sf.sub(t),c))}t.add(To)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(a),vr.copy(e.ray).recast(e.near),!(So.containsPoint(vr.origin)===!1&&(vr.intersectSphere(So,_u)===null||vr.origin.distanceToSquared(_u)>(e.far-e.near)**2))&&(yu.copy(a).invert(),vr.copy(e.ray).applyMatrix4(yu),!(n.boundingBox!==null&&vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vr)))}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,f=a.attributes.uv,c=a.attributes.uv1,u=a.attributes.normal,d=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=s[m.materialIndex],_=Math.max(m.start,h.start),w=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=_,P=w;y<P;y+=3){let C=o.getX(y),v=o.getX(y+1),S=o.getX(y+2);r=Co(this,p,e,n,f,c,u,C,v,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let _=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);r=Co(this,s,e,n,f,c,u,_,w,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=s[m.materialIndex],_=Math.max(m.start,h.start),w=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=_,P=w;y<P;y+=3){let C=y,v=y+1,S=y+2;r=Co(this,p,e,n,f,c,u,C,v,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let _=m,w=m+1,y=m+2;r=Co(this,s,e,n,f,c,u,_,w,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Gh(i,e,t,n,r,a,s,o){let l;if(e.side===Yt?l=n.intersectTriangle(s,a,r,!0,o):l=n.intersectTriangle(r,a,s,e.side===ir,o),l===null)return null;Ao.copy(o),Ao.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(Ao);return f<t.near||f>t.far?null:{distance:f,point:Ao.clone(),object:i}}function Co(i,e,t,n,r,a,s,o,l,f){i.getVertexPosition(o,Mo),i.getVertexPosition(l,bo),i.getVertexPosition(f,wo);let c=Gh(i,e,t,n,Mo,bo,wo,Su);if(c){let u=new H;li.getBarycoord(Su,Mo,bo,wo,u),r&&(c.uv=li.getInterpolatedAttribute(r,o,l,f,u,new ve)),a&&(c.uv1=li.getInterpolatedAttribute(a,o,l,f,u,new ve)),s&&(c.normal=li.getInterpolatedAttribute(s,o,l,f,u,new H),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:f,normal:new H,materialIndex:0};li.getNormal(Mo,bo,wo,d.normal),c.face=d,c.barycoord=u}return c}var cs=class extends on{constructor(e=null,t=1,n=1,r,a,s,o,l,f=qt,c=qt,u,d){super(null,s,o,l,f,c,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ha=class extends Qt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qr=new vt,Mu=new vt,Eo=[],bu=new di,Hh=new vt,Ya=new nt,Za=new hi,us=class extends nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ha(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Hh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),bu.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),Za.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=n.length+1,s=e*a+1;for(let o=0;o<n.length;o++)n[o]=r[s+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(n),e.ray.intersectsSphere(Za)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Qr),Mu.multiplyMatrices(n,Qr),Ya.matrixWorld=Mu,Ya.raycast(e,Eo);for(let s=0,o=Eo.length;s<o;s++){let l=Eo[s];l.instanceId=a,l.object=this,t.push(l)}Eo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new cs(new Float32Array(r*this.count),r,this.count,Dl,qn));let a=this.morphTexture.source.data.data,s=0;for(let f=0;f<n.length;f++)s+=n[f];let o=this.geometry.morphTargetsRelative?1:1-s,l=r*e;return a[l]=o,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yr=new hi,Vh=new ve(.5,.5),Ro=new H,Ki=class{constructor(e=new An,t=new An,n=new An,r=new An,a=new An,s=new An){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],f=a[3],c=a[4],u=a[5],d=a[6],h=a[7],g=a[8],x=a[9],m=a[10],p=a[11],_=a[12],w=a[13],y=a[14],P=a[15];if(r[0].setComponents(f-s,h-c,p-g,P-_).normalize(),r[1].setComponents(f+s,h+c,p+g,P+_).normalize(),r[2].setComponents(f+o,h+u,p+x,P+w).normalize(),r[3].setComponents(f-o,h-u,p-x,P-w).normalize(),n)r[4].setComponents(l,d,m,y).normalize(),r[5].setComponents(f-l,h-d,p-m,P-y).normalize();else if(r[4].setComponents(f-l,h-d,p-m,P-y).normalize(),t===Wn)r[5].setComponents(f+l,h+d,p+m,P+y).normalize();else if(t===sa)r[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(e){yr.center.set(0,0,0);let t=Vh.distanceTo(e.center);return yr.radius=.7071067811865476+t,yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ro.x=r.normal.x>0?e.max.x:e.min.x,Ro.y=r.normal.y>0?e.max.y:e.min.y,Ro.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wu=new vt,al=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];wu.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ki),n[r].setFromProjectionMatrix(wu,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ki),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ii=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sl=new H,ol=new H,Tu=new vt,Ja=new da,Po=new hi,of=new H,Au=new H,$i=class extends Xt{constructor(e=new ft,t=new Ii){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)sl.fromBufferAttribute(t,r-1),ol.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=sl.distanceTo(ol);e.setAttribute("lineDistance",new Qe(n,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),Po.radius+=a,e.ray.intersectsSphere(Po)===!1)return;Tu.copy(r).invert(),Ja.copy(e.ray).applyMatrix4(Tu);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,f=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,s.start),g=Math.min(c.count,s.start+s.count);for(let x=h,m=g-1;x<m;x+=f){let p=c.getX(x),_=c.getX(x+1),w=Io(this,e,Ja,l,p,_,x);w&&t.push(w)}if(this.isLineLoop){let x=c.getX(g-1),m=c.getX(h),p=Io(this,e,Ja,l,x,m,g-1);p&&t.push(p)}}else{let h=Math.max(0,s.start),g=Math.min(d.count,s.start+s.count);for(let x=h,m=g-1;x<m;x+=f){let p=Io(this,e,Ja,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Io(this,e,Ja,l,g-1,h,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Io(i,e,t,n,r,a,s){let o=i.geometry.attributes.position;if(sl.fromBufferAttribute(o,r),ol.fromBufferAttribute(o,a),t.distanceSqToSegment(sl,ol,of,Au)>n)return;of.applyMatrix4(i.matrixWorld);let f=e.ray.origin.distanceTo(of);if(!(f<e.near||f>e.far))return{distance:f,point:Au.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Cu=new H,Eu=new H,ds=class extends $i{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)Cu.fromBufferAttribute(t,r),Eu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Cu.distanceTo(Eu);e.setAttribute("lineDistance",new Qe(n,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pa=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ru=new vt,xf=new da,Lo=new hi,Do=new H,hs=class extends Xt{constructor(e=new ft,t=new pa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),Lo.radius+=a,e.ray.intersectsSphere(Lo)===!1)return;Ru.copy(r).invert(),xf.copy(e.ray).applyMatrix4(Ru);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,f=n.index,u=n.attributes.position;if(f!==null){let d=Math.max(0,s.start),h=Math.min(f.count,s.start+s.count);for(let g=d,x=h;g<x;g++){let m=f.getX(g);Do.fromBufferAttribute(u,m),Pu(Do,m,l,r,e,t,this)}}else{let d=Math.max(0,s.start),h=Math.min(u.count,s.start+s.count);for(let g=d,x=h;g<x;g++)Do.fromBufferAttribute(u,g),Pu(Do,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Pu(i,e,t,n,r,a,s){let o=xf.distanceSqToPoint(i);if(o<t){let l=new H;xf.closestPointToPoint(i,l),l.applyMatrix4(n);let f=r.ray.origin.distanceTo(l);if(f<r.near||f>r.far)return;a.push({distance:f,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var ps=class extends on{constructor(e=[],t=Ar,n,r,a,s,o,l,f,c){super(e,t,n,r,a,s,o,l,f,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},en=class extends on{constructor(e,t,n,r,a,s,o,l,f){super(e,t,n,r,a,s,o,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fn=class extends on{constructor(e,t,n=ei,r,a,s,o=qt,l=qt,f,c=Ri,u=1){if(c!==Ri&&c!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,a,s,o,l,c,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ms=class extends Fn{constructor(e,t=ei,n=Ar,r,a,s=qt,o=qt,l,f=Ri){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,r,a,s,o,l,f),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gs=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ht=class i extends ft{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],f=[],c=[],u=[],d=0,h=0;g("z","y","x",-1,-1,n,t,e,s,a,0),g("z","y","x",1,-1,n,t,-e,s,a,1),g("x","z","y",1,1,e,n,t,r,s,2),g("x","z","y",1,-1,e,n,-t,r,s,3),g("x","y","z",1,-1,e,t,n,r,a,4),g("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(l),this.setAttribute("position",new Qe(f,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(u,2));function g(x,m,p,_,w,y,P,C,v,S,z){let T=y/v,D=P/S,N=y/2,U=P/2,L=C/2,b=v+1,I=S+1,E=0,B=0,F=new H;for(let k=0;k<I;k++){let q=k*D-U;for(let re=0;re<b;re++){let ue=re*T-N;F[x]=ue*_,F[m]=q*w,F[p]=L,f.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[p]=C>0?1:-1,c.push(F.x,F.y,F.z),u.push(re/v),u.push(1-k/S),E+=1}}for(let k=0;k<S;k++)for(let q=0;q<v;q++){let re=d+q+b*k,ue=d+q+b*(k+1),Z=d+(q+1)+b*(k+1),he=d+(q+1)+b*k;l.push(re,ue,he),l.push(ue,Z,he),B+=6}o.addGroup(h,B,z),h+=B,d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _r=class i extends ft{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],l=[],f=new H,c=new ve;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let h=n+u/t*r;f.x=e*Math.cos(h),f.y=e*Math.sin(h),s.push(f.x,f.y,f.z),o.push(0,0,1),c.x=(s[d]/e+1)/2,c.y=(s[d+1]/e+1)/2,l.push(c.x,c.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nt=class i extends ft{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let f=this;r=Math.floor(r),a=Math.floor(a);let c=[],u=[],d=[],h=[],g=0,x=[],m=n/2,p=0;_(),s===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new Qe(u,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(h,2));function _(){let y=new H,P=new H,C=0,v=(t-e)/n;for(let S=0;S<=a;S++){let z=[],T=S/a,D=T*(t-e)+e;for(let N=0;N<=r;N++){let U=N/r,L=U*l+o,b=Math.sin(L),I=Math.cos(L);P.x=D*b,P.y=-T*n+m,P.z=D*I,u.push(P.x,P.y,P.z),y.set(b,v,I).normalize(),d.push(y.x,y.y,y.z),h.push(U,1-T),z.push(g++)}x.push(z)}for(let S=0;S<r;S++)for(let z=0;z<a;z++){let T=x[z][S],D=x[z+1][S],N=x[z+1][S+1],U=x[z][S+1];(e>0||z!==0)&&(c.push(T,D,U),C+=3),(t>0||z!==a-1)&&(c.push(D,N,U),C+=3)}f.addGroup(p,C,0),p+=C}function w(y){let P=g,C=new ve,v=new H,S=0,z=y===!0?e:t,T=y===!0?1:-1;for(let N=1;N<=r;N++)u.push(0,m*T,0),d.push(0,T,0),h.push(.5,.5),g++;let D=g;for(let N=0;N<=r;N++){let L=N/r*l+o,b=Math.cos(L),I=Math.sin(L);v.x=z*I,v.y=m*T,v.z=z*b,u.push(v.x,v.y,v.z),d.push(0,T,0),C.x=b*.5+.5,C.y=I*.5*T+.5,h.push(C.x,C.y),g++}for(let N=0;N<r;N++){let U=P+N,L=D+N;y===!0?c.push(L,L+1,U):c.push(L+1,L,U),S+=3}f.addGroup(p,S,y===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xs=class i extends Nt{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=Math.PI*2){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var No=new H,Fo=new H,lf=new H,Uo=new li,vs=class extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(Wo*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,f=[0,0,0],c=["a","b","c"],u=new Array(3),d=new Map,h=[];for(let g=0;g<l;g+=3){s?(f[0]=s.getX(g),f[1]=s.getX(g+1),f[2]=s.getX(g+2)):(f[0]=g,f[1]=g+1,f[2]=g+2);let{a:x,b:m,c:p}=Uo;if(x.fromBufferAttribute(o,f[0]),m.fromBufferAttribute(o,f[1]),p.fromBufferAttribute(o,f[2]),Uo.getNormal(lf),u[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let w=(_+1)%3,y=u[_],P=u[w],C=Uo[c[_]],v=Uo[c[w]],S=`${y}_${P}`,z=`${P}_${y}`,T=d.get(z);T?(lf.dot(T.normal)<=a&&(h.push(C.x,C.y,C.z),h.push(v.x,v.y,v.z)),d.set(z,null)):d.has(S)||d.set(S,{index0:f[_],index1:f[w],normal:lf.clone()})}}for(let g of d.values())if(g){let{index0:x,index1:m}=g;No.fromBufferAttribute(o,x),Fo.fromBufferAttribute(o,m),h.push(No.x,No.y,No.z),h.push(Fo.x,Fo.y,Fo.z)}this.setAttribute("position",new Qe(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;t?s=t:s=e*n[a-1];let o=0,l=a-1,f;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),f=n[r]-s,f<0)o=r+1;else if(f>0)l=r-1;else{l=r;break}if(r=l,n[r]===s)return r/(a-1);let c=n[r],d=n[r+1]-c,h=(s-c)/d;return(r+h)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ve:new H);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],a=[],s=[],o=new H,l=new vt;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new H)}a[0]=new H,s[0]=new H;let f=Number.MAX_VALUE,c=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=f&&(f=c,n.set(1,0,0)),u<=f&&(f=u,n.set(0,1,0)),d<=f&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let h=1;h<=e;h++){if(a[h]=a[h-1].clone(),s[h]=s[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ct(r[h-1].dot(r[h]),-1,1));a[h].applyMatrix4(l.makeRotationAxis(o,g))}s[h].crossVectors(r[h],a[h])}if(t===!0){let h=Math.acos(ct(a[0].dot(a[e]),-1,1));h/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(h=-h);for(let g=1;g<=e;g++)a[g].applyMatrix4(l.makeRotationAxis(r[g],h*g)),s[g].crossVectors(r[g],a[g])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ma=class extends Un{constructor(e=0,t=0,n=1,r=1,a=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){let n=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let o=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(o),f=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,h=f-this.aY;l=d*c-h*u+this.aX,f=d*u+h*c+this.aY}return n.set(l,f)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ll=class extends ma{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Kf(){let i=0,e=0,t=0,n=0;function r(a,s,o,l){i=a,e=o,t=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,f){r(s,o,f*(o-a),f*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,f,c,u){let d=(s-a)/f-(o-a)/(f+c)+(o-s)/c,h=(o-s)/c-(l-s)/(c+u)+(l-o)/u;d*=c,h*=c,r(s,o,d,h)},calc:function(a){let s=a*a,o=s*a;return i+e*a+t*s+n*o}}}var Iu=new H,Lu=new H,ff=new Kf,cf=new Kf,uf=new Kf,ji=class extends Un{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let f,c;this.closed||o>0?f=r[(o-1)%a]:(Lu.subVectors(r[0],r[1]).add(r[0]),f=Lu);let u=r[o%a],d=r[(o+1)%a];if(this.closed||o+2<a?c=r[(o+2)%a]:(Iu.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=Iu),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(f.distanceToSquared(u),h),x=Math.pow(u.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(c),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ff.initNonuniformCatmullRom(f.x,u.x,d.x,c.x,g,x,m),cf.initNonuniformCatmullRom(f.y,u.y,d.y,c.y,g,x,m),uf.initNonuniformCatmullRom(f.z,u.z,d.z,c.z,g,x,m)}else this.curveType==="catmullrom"&&(ff.initCatmullRom(f.x,u.x,d.x,c.x,this.tension),cf.initCatmullRom(f.y,u.y,d.y,c.y,this.tension),uf.initCatmullRom(f.z,u.z,d.z,c.z,this.tension));return n.set(ff.calc(l),cf.calc(l),uf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Du(i,e,t,n,r){let a=(n-e)*.5,s=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+a+s)*l+(-3*t+3*n-2*a-s)*o+a*i+t}function Wh(i,e){let t=1-i;return t*t*e}function qh(i,e){return 2*(1-i)*i*e}function Xh(i,e){return i*i*e}function ja(i,e,t,n){return Wh(i,e)+qh(i,t)+Xh(i,n)}function Yh(i,e){let t=1-i;return t*t*t*e}function Zh(i,e){let t=1-i;return 3*t*t*i*e}function Jh(i,e){return 3*(1-i)*i*i*e}function Kh(i,e){return i*i*i*e}function Qa(i,e,t,n,r){return Yh(i,e)+Zh(i,t)+Jh(i,n)+Kh(i,r)}var ys=class extends Un{constructor(e=new ve,t=new ve,n=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ve){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Qa(e,r.x,a.x,s.x,o.x),Qa(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends Un{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(Qa(e,r.x,a.x,s.x,o.x),Qa(e,r.y,a.y,s.y,o.y),Qa(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_s=class extends Un{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Un{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends Un{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(ja(e,r.x,a.x,s.x),ja(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Un{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(ja(e,r.x,a.x,s.x),ja(e,r.y,a.y,s.y),ja(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ms=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],f=r[s],c=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return n.set(Du(o,l.x,f.x,c.x,u.x),Du(o,l.y,f.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ve().fromArray(r))}return this}},vf=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:ji,CubicBezierCurve:ys,CubicBezierCurve3:fl,EllipseCurve:ma,LineCurve:_s,LineCurve3:cl,QuadraticBezierCurve:Ss,QuadraticBezierCurve3:ul,SplineCurve:Ms}),dl=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],l=o.getLength(),f=l===0?0:1-s/l;return o.getPointAt(f,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let f=0;f<l.length;f++){let c=l[f];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new vf[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},bs=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _s(this.currentPoint.clone(),new ve(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new Ss(this.currentPoint.clone(),new ve(e,t),new ve(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new ys(this.currentPoint.clone(),new ve(e,t),new ve(n,r),new ve(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ms(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,l){let f=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+f,t+c,n,r,a,s,o,l),this}absellipse(e,t,n,r,a,s,o,l){let f=new ma(e,t,n,r,a,s,o,l);if(this.curves.length>0){let u=f.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(f);let c=f.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qi=class extends bs{constructor(e){super(e),this.uuid=ar(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new bs().fromJSON(r))}return this}};function $h(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=L0(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,l,f;if(n&&(a=n2(i,e,a,t)),i.length>80*t){o=i[0],l=i[1];let c=o,u=l;for(let d=t;d<r;d+=t){let h=i[d],g=i[d+1];h<o&&(o=h),g<l&&(l=g),h>c&&(c=h),g>u&&(u=g)}f=Math.max(c-o,u-l),f=f!==0?32767/f:0}return ws(a,s,t,o,l,f,0),s}function L0(i,e,t,n,r){let a;if(r===h2(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=Nu(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=Nu(s/n|0,i[s],i[s+1],a);return a&&ga(a,a.next)&&(As(a),a=a.next),a}function Sr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ga(t,t.next)||kt(t.prev,t,t.next)===0)){if(As(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ws(i,e,t,n,r,a,s){if(!i)return;!s&&a&&o2(i,n,r,a);let o=i;for(;i.prev!==i.next;){let l=i.prev,f=i.next;if(a?Qh(i,n,r,a):jh(i)){e.push(l.i,i.i,f.i),As(i),i=f.next,o=f.next;continue}if(i=f,i===o){s?s===1?(i=e2(Sr(i),e),ws(i,e,t,n,r,a,2)):s===2&&t2(i,e,t,n,r,a):ws(Sr(i),e,t,n,r,a,1);break}}}function jh(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,l=t.y,f=n.y,c=Math.min(r,a,s),u=Math.min(o,l,f),d=Math.max(r,a,s),h=Math.max(o,l,f),g=n.next;for(;g!==e;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=h&&Ka(r,o,a,l,s,f,g.x,g.y)&&kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Qh(i,e,t,n){let r=i.prev,a=i,s=i.next;if(kt(r,a,s)>=0)return!1;let o=r.x,l=a.x,f=s.x,c=r.y,u=a.y,d=s.y,h=Math.min(o,l,f),g=Math.min(c,u,d),x=Math.max(o,l,f),m=Math.max(c,u,d),p=yf(h,g,e,t,n),_=yf(x,m,e,t,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=p&&y&&y.z<=_;){if(w.x>=h&&w.x<=x&&w.y>=g&&w.y<=m&&w!==r&&w!==s&&Ka(o,c,l,u,f,d,w.x,w.y)&&kt(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==s&&Ka(o,c,l,u,f,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=p;){if(w.x>=h&&w.x<=x&&w.y>=g&&w.y<=m&&w!==r&&w!==s&&Ka(o,c,l,u,f,d,w.x,w.y)&&kt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=_;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==s&&Ka(o,c,l,u,f,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function e2(i,e){let t=i;do{let n=t.prev,r=t.next.next;!ga(n,r)&&N0(n,t,t.next,r)&&Ts(n,r)&&Ts(r,n)&&(e.push(n.i,t.i,r.i),As(t),As(t.next),t=i=r),t=t.next}while(t!==i);return Sr(t)}function t2(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&c2(s,o)){let l=F0(s,o);s=Sr(s,s.next),l=Sr(l,l.next),ws(s,e,t,n,r,a,0),ws(l,e,t,n,r,a,0);return}o=o.next}s=s.next}while(s!==i)}function n2(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let o=e[a]*n,l=a<s-1?e[a+1]*n:i.length,f=L0(i,o,l,n,!1);f===f.next&&(f.steiner=!0),r.push(f2(f))}r.sort(i2);for(let a=0;a<r.length;a++)t=r2(r[a],t);return t}function i2(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function r2(i,e){let t=a2(i,e);if(!t)return e;let n=F0(t,i);return Sr(n,n.next),Sr(t,t.next)}function a2(i,e){let t=e,n=i.x,r=i.y,a=-1/0,s;if(ga(i,t))return t;do{if(ga(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a&&(a=u,s=t.x<t.next.x?t:t.next,u===n))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,f=s.y,c=1/0;t=s;do{if(n>=t.x&&t.x>=l&&n!==t.x&&D0(r<f?n:a,r,l,f,r<f?a:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Ts(t,i)&&(u<c||u===c&&(t.x>s.x||t.x===s.x&&s2(s,t)))&&(s=t,c=u)}t=t.next}while(t!==o);return s}function s2(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function o2(i,e,t,n){let r=i;do r.z===0&&(r.z=yf(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,l2(r)}function l2(i){let e,t=1;do{let n=i,r;i=null;let a=null;for(e=0;n;){e++;let s=n,o=0;for(let f=0;f<t&&(o++,s=s.nextZ,!!s);f++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||n.z<=s.z)?(r=n,n=n.nextZ,o--):(r=s,s=s.nextZ,l--),a?a.nextZ=r:i=r,r.prevZ=a,a=r;n=s}a.nextZ=null,t*=2}while(e>1);return i}function yf(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function f2(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function D0(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function Ka(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&D0(i,e,t,n,r,a,s,o)}function c2(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!u2(i,e)&&(Ts(i,e)&&Ts(e,i)&&d2(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||ga(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ga(i,e){return i.x===e.x&&i.y===e.y}function N0(i,e,t,n){let r=Oo(kt(i,e,t)),a=Oo(kt(i,e,n)),s=Oo(kt(t,n,i)),o=Oo(kt(t,n,e));return!!(r!==a&&s!==o||r===0&&Bo(i,t,e)||a===0&&Bo(i,n,e)||s===0&&Bo(t,i,n)||o===0&&Bo(t,e,n))}function Bo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Oo(i){return i>0?1:i<0?-1:0}function u2(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&N0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ts(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function d2(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function F0(i,e){let t=_f(i.i,i.x,i.y),n=_f(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Nu(i,e,t,n){let r=_f(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function As(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _f(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h2(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var Sf=class{static triangulate(e,t,n=2){return $h(e,t,n)}},ci=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];Fu(e),Uu(n,e);let s=e.length;t.forEach(Fu);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,Uu(n,t[l]);let o=Sf.triangulate(n,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}};function Fu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Uu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Cs=class i extends ft{constructor(e=new Qi([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++){let f=e[o];s(f)}this.setAttribute("position",new Qe(r,3)),this.setAttribute("uv",new Qe(a,2)),this.computeVertexNormals();function s(o){let l=[],f=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:p2,w,y=!1,P,C,v,S;if(p){w=p.getSpacedPoints(c),y=!0,d=!1;let V=p.isCatmullRomCurve3?p.closed:!1;P=p.computeFrenetFrames(c,V),C=new H,v=new H,S=new H}d||(m=0,h=0,g=0,x=0);let z=o.extractPoints(f),T=z.shape,D=z.holes;if(!ci.isClockWise(T)){T=T.reverse();for(let V=0,ee=D.length;V<ee;V++){let Y=D[V];ci.isClockWise(Y)&&(D[V]=Y.reverse())}}function U(V){let Y=10000000000000001e-36,Q=V[0];for(let j=1;j<=V.length;j++){let Se=j%V.length,ge=V[Se],Be=ge.x-Q.x,ze=ge.y-Q.y,Oe=Be*Be+ze*ze,G=Math.max(Math.abs(ge.x),Math.abs(ge.y),Math.abs(Q.x),Math.abs(Q.y)),Ge=Y*G*G;if(Oe<=Ge){V.splice(Se,1),j--;continue}Q=ge}}U(T),D.forEach(U);let L=D.length,b=T;for(let V=0;V<L;V++){let ee=D[V];T=T.concat(ee)}function I(V,ee,Y){return ee||tt("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(ee,Y)}let E=T.length;function B(V,ee,Y){let Q,j,Se,ge=V.x-ee.x,Be=V.y-ee.y,ze=Y.x-V.x,Oe=Y.y-V.y,G=ge*ge+Be*Be,Ge=ge*Oe-Be*ze;if(Math.abs(Ge)>Number.EPSILON){let xe=Math.sqrt(G),Ce=Math.sqrt(ze*ze+Oe*Oe),fe=ee.x-Be/xe,Ke=ee.y+ge/xe,Ee=Y.x-Oe/Ce,ye=Y.y+ze/Ce,R=((Ee-fe)*Oe-(ye-Ke)*ze)/(ge*Oe-Be*ze);Q=fe+ge*R-V.x,j=Ke+Be*R-V.y;let M=Q*Q+j*j;if(M<=2)return new ve(Q,j);Se=Math.sqrt(M/2)}else{let xe=!1;ge>Number.EPSILON?ze>Number.EPSILON&&(xe=!0):ge<-Number.EPSILON?ze<-Number.EPSILON&&(xe=!0):Math.sign(Be)===Math.sign(Oe)&&(xe=!0),xe?(Q=-Be,j=ge,Se=Math.sqrt(G)):(Q=ge,j=Be,Se=Math.sqrt(G/2))}return new ve(Q/Se,j/Se)}let F=[];for(let V=0,ee=b.length,Y=ee-1,Q=V+1;V<ee;V++,Y++,Q++)Y===ee&&(Y=0),Q===ee&&(Q=0),F[V]=B(b[V],b[Y],b[Q]);let k=[],q,re=F.concat();for(let V=0,ee=L;V<ee;V++){let Y=D[V];q=[];for(let Q=0,j=Y.length,Se=j-1,ge=Q+1;Q<j;Q++,Se++,ge++)Se===j&&(Se=0),ge===j&&(ge=0),q[Q]=B(Y[Q],Y[Se],Y[ge]);k.push(q),re=re.concat(q)}let ue;if(m===0)ue=ci.triangulateShape(b,D);else{let V=[],ee=[];for(let Y=0;Y<m;Y++){let Q=Y/m,j=h*Math.cos(Q*Math.PI/2),Se=g*Math.sin(Q*Math.PI/2)+x;for(let ge=0,Be=b.length;ge<Be;ge++){let ze=I(b[ge],F[ge],Se);Ve(ze.x,ze.y,-j),Q===0&&V.push(ze)}for(let ge=0,Be=L;ge<Be;ge++){let ze=D[ge];q=k[ge];let Oe=[];for(let G=0,Ge=ze.length;G<Ge;G++){let xe=I(ze[G],q[G],Se);Ve(xe.x,xe.y,-j),Q===0&&Oe.push(xe)}Q===0&&ee.push(Oe)}}ue=ci.triangulateShape(V,ee)}let Z=ue.length,he=g+x;for(let V=0;V<E;V++){let ee=d?I(T[V],re[V],he):T[V];y?(v.copy(P.normals[0]).multiplyScalar(ee.x),C.copy(P.binormals[0]).multiplyScalar(ee.y),S.copy(w[0]).add(v).add(C),Ve(S.x,S.y,S.z)):Ve(ee.x,ee.y,0)}for(let V=1;V<=c;V++)for(let ee=0;ee<E;ee++){let Y=d?I(T[ee],re[ee],he):T[ee];y?(v.copy(P.normals[V]).multiplyScalar(Y.x),C.copy(P.binormals[V]).multiplyScalar(Y.y),S.copy(w[V]).add(v).add(C),Ve(S.x,S.y,S.z)):Ve(Y.x,Y.y,u/c*V)}for(let V=m-1;V>=0;V--){let ee=V/m,Y=h*Math.cos(ee*Math.PI/2),Q=g*Math.sin(ee*Math.PI/2)+x;for(let j=0,Se=b.length;j<Se;j++){let ge=I(b[j],F[j],Q);Ve(ge.x,ge.y,u+Y)}for(let j=0,Se=D.length;j<Se;j++){let ge=D[j];q=k[j];for(let Be=0,ze=ge.length;Be<ze;Be++){let Oe=I(ge[Be],q[Be],Q);y?Ve(Oe.x,Oe.y+w[c-1].y,w[c-1].x+Y):Ve(Oe.x,Oe.y,u+Y)}}}Le(),Ue();function Le(){let V=r.length/3;if(d){let ee=0,Y=E*ee;for(let Q=0;Q<Z;Q++){let j=ue[Q];_e(j[2]+Y,j[1]+Y,j[0]+Y)}ee=c+m*2,Y=E*ee;for(let Q=0;Q<Z;Q++){let j=ue[Q];_e(j[0]+Y,j[1]+Y,j[2]+Y)}}else{for(let ee=0;ee<Z;ee++){let Y=ue[ee];_e(Y[2],Y[1],Y[0])}for(let ee=0;ee<Z;ee++){let Y=ue[ee];_e(Y[0]+E*c,Y[1]+E*c,Y[2]+E*c)}}n.addGroup(V,r.length/3-V,0)}function Ue(){let V=r.length/3,ee=0;Te(b,ee),ee+=b.length;for(let Y=0,Q=D.length;Y<Q;Y++){let j=D[Y];Te(j,ee),ee+=j.length}n.addGroup(V,r.length/3-V,1)}function Te(V,ee){let Y=V.length;for(;--Y>=0;){let Q=Y,j=Y-1;j<0&&(j=V.length-1);for(let Se=0,ge=c+m*2;Se<ge;Se++){let Be=E*Se,ze=E*(Se+1),Oe=ee+Q+Be,G=ee+j+Be,Ge=ee+j+ze,xe=ee+Q+ze;me(Oe,G,Ge,xe)}}}function Ve(V,ee,Y){l.push(V),l.push(ee),l.push(Y)}function _e(V,ee,Y){He(V),He(ee),He(Y);let Q=r.length/3,j=_.generateTopUV(n,r,Q-3,Q-2,Q-1);oe(j[0]),oe(j[1]),oe(j[2])}function me(V,ee,Y,Q){He(V),He(ee),He(Q),He(ee),He(Y),He(Q);let j=r.length/3,Se=_.generateSideWallUV(n,r,j-6,j-3,j-2,j-1);oe(Se[0]),oe(Se[1]),oe(Se[3]),oe(Se[1]),oe(Se[2]),oe(Se[3])}function He(V){r.push(l[V*3+0]),r.push(l[V*3+1]),r.push(l[V*3+2])}function oe(V){a.push(V.x),a.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return m2(t,n,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new vf[r.type]().fromJSON(r)),new i(n,e.options)}},p2={generateTopUV:function(i,e,t,n,r){let a=e[t*3],s=e[t*3+1],o=e[n*3],l=e[n*3+1],f=e[r*3],c=e[r*3+1];return[new ve(a,s),new ve(o,l),new ve(f,c)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[t*3],o=e[t*3+1],l=e[t*3+2],f=e[n*3],c=e[n*3+1],u=e[n*3+2],d=e[r*3],h=e[r*3+1],g=e[r*3+2],x=e[a*3],m=e[a*3+1],p=e[a*3+2];return Math.abs(o-c)<Math.abs(s-f)?[new ve(s,1-l),new ve(f,1-u),new ve(d,1-g),new ve(x,1-p)]:[new ve(o,1-l),new ve(c,1-u),new ve(h,1-g),new ve(m,1-p)]}};function m2(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wt=class i extends ft{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),l=Math.floor(r),f=o+1,c=l+1,u=e/o,d=t/l,h=[],g=[],x=[],m=[];for(let p=0;p<c;p++){let _=p*d-s;for(let w=0;w<f;w++){let y=w*u-a;g.push(y,-_,0),x.push(0,0,1),m.push(w/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let w=_+f*p,y=_+f*(p+1),P=_+1+f*(p+1),C=_+1+f*p;h.push(w,y,C),h.push(y,P,C)}this.setIndex(h),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Es=class i extends ft{constructor(e=.5,t=1,n=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n),r=Math.max(1,r);let o=[],l=[],f=[],c=[],u=e,d=(t-e)/r,h=new H,g=new ve;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let p=a+m/n*s;h.x=u*Math.cos(p),h.y=u*Math.sin(p),l.push(h.x,h.y,h.z),f.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,c.push(g.x,g.y)}u+=d}for(let x=0;x<r;x++){let m=x*(n+1);for(let p=0;p<n;p++){let _=p+m,w=_,y=_+n+1,P=_+n+2,C=_+1;o.push(w,y,C),o.push(y,P,C)}}this.setIndex(o),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(f,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Rs=class i extends ft{constructor(e=new Qi([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)f(e);else for(let c=0;c<e.length;c++)f(e[c]),this.addGroup(o,l,c),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(s,2));function f(c){let u=r.length/3,d=c.extractPoints(t),h=d.shape,g=d.holes;ci.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];ci.isClockWise(_)===!0&&(g[m]=_.reverse())}let x=ci.triangulateShape(h,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];h=h.concat(_)}for(let m=0,p=h.length;m<p;m++){let _=h[m];r.push(_.x,_.y,0),a.push(0,0,1),s.push(_.x,_.y)}for(let m=0,p=x.length;m<p;m++){let _=x[m],w=_[0]+u,y=_[1]+u,P=_[2]+u;n.push(w,y,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return g2(t,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function g2(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var It=class i extends ft{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),f=0,c=[],u=new H,d=new H,h=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],w=p/n,y=s+w*o,P=e*Math.cos(y),C=Math.sqrt(e*e-P*P),v=0;p===0&&s===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let z=S/t,T=r+z*a;u.x=-C*Math.cos(T),u.y=P,u.z=C*Math.sin(T),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(z+v,1-w),_.push(f++)}c.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let w=c[p][_+1],y=c[p][_],P=c[p+1][_],C=c[p+1][_+1];(p!==0||s>0)&&h.push(w,y,C),(p!==n-1||l<Math.PI)&&h.push(y,P,C)}this.setIndex(h),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Li=class i extends ft{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let l=[],f=[],c=[],u=[],d=new H,h=new H,g=new H;for(let x=0;x<=n;x++){let m=s+x/n*o;for(let p=0;p<=r;p++){let _=p/r*a;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),f.push(h.x,h.y,h.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),g.subVectors(h,d).normalize(),c.push(g.x,g.y,g.z),u.push(p/r),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=r;m++){let p=(r+1)*x+m-1,_=(r+1)*(x-1)+m-1,w=(r+1)*(x-1)+m,y=(r+1)*x+m;l.push(p,_,y),l.push(_,w,y)}this.setIndex(l),this.setAttribute("position",new Qe(f,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Bu(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Bu(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=Er(i[t]);for(let r in n)e[r]=n[r]}return e}function Bu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function x2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $f(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var U0={clone:Er,merge:vn},v2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v2,this.fragmentShader=y2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=x2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(r.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(r.value);break;case"v3":this.uniforms[n].value=new H().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Rt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new it().fromArray(r.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hl=class extends pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},En=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var xa=class extends Nn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $e(16777215),this.specular=new $e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Fs,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ps=class extends Nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Fs,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pl=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ml=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ea(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var er=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gl=class extends er{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pf,endingEnd:pf}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case mf:a=e,o=2*t-n;break;case gf:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mf:s=e,l=2*n-t;break;case gf:s=1,l=n+r[1]-r[0];break;default:s=e-1,l=t}let f=(n-t)*.5,c=this.valueSize;this._weightPrev=f/(t-o),this._weightNext=f/(l-n),this._offsetPrev=a*c,this._offsetNext=s*c}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-h)*m+(1.5+h)*x+.5*g,y=h*m-h*x;for(let P=0;P!==o;++P)a[P]=p*s[c+P]+_*s[f+P]+w*s[l+P]+y*s[u+P];return a}},xl=class extends er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,c=(n-t)/(r-t),u=1-c;for(let d=0;d!==o;++d)a[d]=s[f+d]*u+s[l+d]*c;return a}},vl=class extends er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yl=class extends er{interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,f=l-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let g=(n-t)/(r-t),x=1-g;for(let m=0;m!==o;++m)a[m]=s[f+m]*x+s[l+m]*g;return a}let d=o*2,h=e-1;for(let g=0;g!==o;++g){let x=s[f+g],m=s[l+g],p=h*d+g*2,_=u[p],w=u[p+1],y=e*d+g*2,P=c[y],C=c[y+1],v=S2(n,t,_,P,r);a[g]=B0(v,x,w,C,m)}return a}};function B0(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function _2(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function S2(i,e,t,n,r){let a=(i-e)/(r-e);for(let s=0;s<8;s++){let o=B0(a,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let l=_2(a,e,t,n,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ea(t,this.TimeBufferType),this.values=ea(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ea(e.times,Array),values:ea(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),ko(e.settings)&&(n.settings={inTangents:ea(e.settings.inTangents,Array),outTangents:ea(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case es:t=this.InterpolantFactoryMethodDiscrete;break;case el:t=this.InterpolantFactoryMethodLinear;break;case Ho:t=this.InterpolantFactoryMethodSmooth;break;case hf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return es;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return hf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ko(this.settings)&&(Ou(this.settings.inTangents,e),Ou(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ko(this.settings)&&(ku(this.settings.inTangents,e),ku(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){tt("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&bh(r))for(let o=0,l=r.length;o!==l;++o){let f=r[o];if(isNaN(f)){tt("KeyframeTrack: Value is not a valid number.",this,o,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ho,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,f=e[o],c=e[o+1];if(f!==c&&(o!==1||f!==e[0]))if(r)l=!0;else{let u=o*n,d=u-n,h=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[h+g]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let u=o*n,d=s*n;for(let h=0;h!==n;++h)t[d+h]=t[u+h]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,l=s*n,f=0;f!==n;++f)t[l+f]=t[o+f];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,ko(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ou(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ku(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=el;var tr=class extends Bn{constructor(e,t,n){super(e,t,n)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=es;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};_l.prototype.ValueTypeName="color";var Sl=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};Sl.prototype.ValueTypeName="number";var Ml=class extends er{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),f=e*o;for(let c=f+o;f!==c;f+=4)Cn.slerpFlat(a,0,s,f-o,s,f,l);return a}},Is=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends Bn{constructor(e,t,n){super(e,t,n)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=es;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};bl.prototype.ValueTypeName="vector";var qo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var wl=class{constructor(e,t,n){let r=this,a=!1,s=0,o=0,l,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,a===!1&&r.onStart!==void 0&&r.onStart(c,s,o),a=!0},this.itemEnd=function(c){s++,r.onProgress!==void 0&&r.onProgress(c,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return f.push(c,u),this},this.removeHandler=function(c){let u=f.indexOf(c);return u!==-1&&f.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=f.length;u<d;u+=2){let h=f[u],g=f[u+1];if(h.global&&(h.lastIndex=0),h.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},O0=new wl,va=class{constructor(e){this.manager=e!==void 0?e:O0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};va.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=new WeakMap,Tl=class extends va{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=qo.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let u=ta.get(s);u===void 0&&(u=[],ta.set(s,u)),u.push({onLoad:t,onError:r})}return s}let o=oa("img");function l(){c(),t&&t(this);let u=ta.get(this)||[];for(let d=0;d<u.length;d++){let h=u[d];h.onLoad&&h.onLoad(this)}ta.delete(this),a.manager.itemEnd(e)}function f(u){c(),r&&r(u),qo.remove(`image:${e}`);let d=ta.get(this)||[];for(let h=0;h<d.length;h++){let g=d[h];g.onError&&g.onError(u)}ta.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",f,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qo.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Mr=class extends va{constructor(e){super(e)}load(e,t,n,r){let a=new on,s=new Tl(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},ya=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},On=class extends ya{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},df=new vt,Gu=new H,Hu=new H,Ls=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){df.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(df,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,l=r?r.x/a.x:0,f=r?r.y/a.y:0;e.coordinateSystem===sa||e.reversedDepth?t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+f,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+l,0,.5*o,0,.5*o+f,0,0,.5,.5,0,0,0,1),t.multiply(df)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zo=new H,Go=new Cn,oi=new H,wn=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zo,Go,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Go,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(zo,Go,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Go,oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new H,Vu=new ve,Wu=new ve,Bt=class extends wn{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Vu,Wu),t.subVectors(Wu,Vu)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,f=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*n/f,r*=s.width/l,n*=s.height/f}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Mf=class extends Ls{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0}},Ds=class extends ya{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Mf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},br=class extends wn{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,s=a+f*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bf=class extends Ls{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tn=class extends ya{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new bf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var na=-90,ia=1,_a=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bt(na,ia,e,t);r.layers=this.layers,this.add(r);let a=new Bt(na,ia,e,t);a.layers=this.layers,this.add(a);let s=new Bt(na,ia,e,t);s.layers=this.layers,this.add(s);let o=new Bt(na,ia,e,t);o.layers=this.layers,this.add(o);let l=new Bt(na,ia,e,t);l.layers=this.layers,this.add(l);let f=new Bt(na,ia,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,l]=t;for(let f of t)this.remove(f);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,f,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Al=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jf="\\[\\]\\.:\\/",M2=new RegExp("["+jf+"]","g"),Qf="[^"+jf+"]",b2="[^"+jf.replace("\\.","")+"]",w2=/((?:WC+[\/:])*)/.source.replace("WC",Qf),T2=/(WCOD+)?/.source.replace("WCOD",b2),A2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qf),C2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qf),E2=new RegExp("^"+w2+T2+A2+C2+"$"),R2=["material","materials","bones","map"],wf=class{constructor(e,t,n){let r=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M2,"")}static parseTrackName(e){let t=E2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);R2.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===f){f=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let s=e[r];if(s===void 0){let f=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=wf;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o5=new Float32Array(1);var Tf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};function ec(i,e,t,n){let r=P2(n);switch(t){case Vf:return i*e;case Dl:return i*e/r.components*r.byteLength;case Nl:return i*e/r.components*r.byteLength;case rr:return i*e*2/r.components*r.byteLength;case Fl:return i*e*2/r.components*r.byteLength;case Wf:return i*e*3/r.components*r.byteLength;case ni:return i*e*4/r.components*r.byteLength;case Ul:return i*e*4/r.components*r.byteLength;case Bs:case Os:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ks:case zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:case zl:return Math.max(i,16)*Math.max(e,8)/4;case Bl:case kl:return Math.max(i,8)*Math.max(e,8)/2;case Gl:case Hl:case Wl:case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vl:case Gs:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case e1:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case t1:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case n1:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case i1:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case r1:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case a1:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case s1:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case o1:case l1:case f1:return Math.ceil(i/4)*Math.ceil(e/4)*16;case c1:case u1:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hs:case d1:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P2(i){switch(i){case Rn:case kf:return{byteLength:1,components:1};case wa:case zf:case ti:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case ei:case Pl:case qn:return{byteLength:4,components:1};case Gf:case Hf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function sd(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function U2(i){let e=new WeakMap;function t(o,l){let f=o.array,c=o.usage,u=f.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,f,c),o.onUploadCallback();let h;if(f instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)h=i.HALF_FLOAT;else if(f instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)h=i.SHORT;else if(f instanceof Uint32Array)h=i.UNSIGNED_INT;else if(f instanceof Int32Array)h=i.INT;else if(f instanceof Int8Array)h=i.BYTE;else if(f instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:h,bytesPerElement:f.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,f){let c=l.array,u=l.updateRanges;if(i.bindBuffer(f,o),u.length===0)i.bufferSubData(f,0,c);else{u.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<u.length;h++){let g=u[d],x=u[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let h=0,g=u.length;h<g;h++){let x=u[h];i.bufferSubData(f,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let f=e.get(o);if(f===void 0)e.set(o,t(o,l));else if(f.version<o.version){if(f.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,o,l),f.version=o.version}}return{get:r,remove:a,update:s}}var B2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O2=`#ifdef USE_ALPHAHASH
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
#endif`,k2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V2=`#ifdef USE_AOMAP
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
#endif`,W2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q2=`#ifdef USE_BATCHING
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
#endif`,X2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K2=`#ifdef USE_IRIDESCENCE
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
#endif`,$2=`#ifdef USE_BUMPMAP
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
#endif`,j2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sp=`#define PI 3.141592653589793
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
} // validated`,op=`vec3 transformedNormal = objectNormal;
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
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bp=`#ifdef USE_GRADIENTMAP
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
}`,wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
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
#endif`,Np=`uniform sampler2D dfgLUT;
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
}`,Fp=`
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Op=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xp=`#if defined( USE_POINTS_UV )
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
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS )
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
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a3=`#ifdef USE_NORMALMAP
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
#endif`,s3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S3=`float getShadowMask() {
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
}`,M3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b3=`#ifdef USE_SKINNING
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
#endif`,w3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T3=`#ifdef USE_SKINNING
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
#endif`,A3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P3=`#ifdef USE_TRANSMISSION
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
#endif`,I3=`#ifdef USE_TRANSMISSION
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
#endif`,L3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B3=`uniform sampler2D t2D;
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
}`,O3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k3=`uniform float backgroundBlurriness;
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
}`,z3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H3=`#include <common>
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
}`,V3=`#if DEPTH_PACKING == 3200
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
}`,W3=`#define DISTANCE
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
}`,q3=`#define DISTANCE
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
}`,X3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z3=`uniform float scale;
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
}`,J3=`uniform vec3 diffuse;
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
}`,K3=`#include <common>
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
}`,$3=`uniform vec3 diffuse;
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
}`,j3=`#define LAMBERT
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
}`,Q3=`#define LAMBERT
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
}`,em=`#define MATCAP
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
}`,tm=`#define MATCAP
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
}`,nm=`#define NORMAL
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
}`,im=`#define NORMAL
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
}`,rm=`#define PHONG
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
}`,am=`#define PHONG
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
}`,sm=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,lm=`#define TOON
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
}`,fm=`#define TOON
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
}`,cm=`uniform float size;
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
}`,um=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,hm=`uniform vec3 color;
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
}`,pm=`uniform float rotation;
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
}`,mm=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:B2,alphahash_pars_fragment:O2,alphamap_fragment:k2,alphamap_pars_fragment:z2,alphatest_fragment:G2,alphatest_pars_fragment:H2,aomap_fragment:V2,aomap_pars_fragment:W2,batching_pars_vertex:q2,batching_vertex:X2,begin_vertex:Y2,beginnormal_vertex:Z2,bsdfs:J2,iridescence_fragment:K2,bumpmap_pars_fragment:$2,clipping_planes_fragment:j2,clipping_planes_pars_fragment:Q2,clipping_planes_pars_vertex:ep,clipping_planes_vertex:tp,color_fragment:np,color_pars_fragment:ip,color_pars_vertex:rp,color_vertex:ap,common:sp,defaultnormal_vertex:op,displacementmap_pars_vertex:lp,displacementmap_vertex:fp,emissivemap_fragment:cp,emissivemap_pars_fragment:up,colorspace_fragment:dp,colorspace_pars_fragment:hp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:xp,envmap_physical_pars_fragment:Ep,envmap_vertex:vp,fog_vertex:yp,fog_pars_vertex:_p,fog_fragment:Sp,fog_pars_fragment:Mp,gradientmap_pars_fragment:bp,lightmap_pars_fragment:wp,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:Ap,lights_pars_begin:Cp,lights_toon_fragment:Rp,lights_toon_pars_fragment:Pp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Lp,lights_physical_fragment:Dp,lights_physical_pars_fragment:Np,lights_fragment_begin:Fp,lights_fragment_maps:Up,lights_fragment_end:Bp,lightprobes_pars_fragment:Op,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Hp,map_fragment:Vp,map_pars_fragment:Wp,map_particle_fragment:qp,map_particle_pars_fragment:Xp,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:Zp,morphinstance_vertex:Jp,morphcolor_vertex:Kp,morphnormal_vertex:$p,morphtarget_pars_vertex:jp,morphtarget_vertex:Qp,normal_fragment_begin:e3,normal_fragment_maps:t3,normal_pars_fragment:n3,normal_pars_vertex:i3,normal_vertex:r3,normalmap_pars_fragment:a3,clearcoat_normal_fragment_begin:s3,clearcoat_normal_fragment_maps:o3,clearcoat_pars_fragment:l3,iridescence_pars_fragment:f3,opaque_fragment:c3,packing:u3,premultiplied_alpha_fragment:d3,project_vertex:h3,dithering_fragment:p3,dithering_pars_fragment:m3,roughnessmap_fragment:g3,roughnessmap_pars_fragment:x3,shadowmap_pars_fragment:v3,shadowmap_pars_vertex:y3,shadowmap_vertex:_3,shadowmask_pars_fragment:S3,skinbase_vertex:M3,skinning_pars_vertex:b3,skinning_vertex:w3,skinnormal_vertex:T3,specularmap_fragment:A3,specularmap_pars_fragment:C3,tonemapping_fragment:E3,tonemapping_pars_fragment:R3,transmission_fragment:P3,transmission_pars_fragment:I3,uv_pars_fragment:L3,uv_pars_vertex:D3,uv_vertex:N3,worldpos_vertex:F3,background_vert:U3,background_frag:B3,backgroundCube_vert:O3,backgroundCube_frag:k3,cube_vert:z3,cube_frag:G3,depth_vert:H3,depth_frag:V3,distance_vert:W3,distance_frag:q3,equirect_vert:X3,equirect_frag:Y3,linedashed_vert:Z3,linedashed_frag:J3,meshbasic_vert:K3,meshbasic_frag:$3,meshlambert_vert:j3,meshlambert_frag:Q3,meshmatcap_vert:em,meshmatcap_frag:tm,meshnormal_vert:nm,meshnormal_frag:im,meshphong_vert:rm,meshphong_frag:am,meshphysical_vert:sm,meshphysical_frag:om,meshtoon_vert:lm,meshtoon_frag:fm,points_vert:cm,points_frag:um,shadow_vert:dm,shadow_frag:hm,sprite_vert:pm,sprite_frag:mm},Ne={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},xi={basic:{uniforms:vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:vn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:vn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new $e(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:vn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:vn([Ne.points,Ne.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:vn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:vn([Ne.common,Ne.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:vn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:vn([Ne.sprite,Ne.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:vn([Ne.common,Ne.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:vn([Ne.lights,Ne.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};xi.physical={uniforms:vn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var p1={r:0,b:0,g:0},gm=new vt,od=new it;od.set(-1,0,0,0,1,0,0,0,1);function xm(i,e,t,n,r,a){let s=new $e(0),o=r===!0?0:1,l,f,c=null,u=0,d=null;function h(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let y=_.backgroundBlurriness>0;w=e.get(w,y)}return w}function g(_){let w=!1,y=h(_);y===null?m(s,o):y&&y.isColor&&(m(y,1),w=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,w){let y=h(w);y&&y.isCubeTexture?(f===void 0&&(f=new nt(new Ht(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:Er(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=y,f.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(od),f.material.toneMapped=ht.getTransfer(y.colorSpace)!==_t,(c!==y||u!==y.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,c=y,u=y.version,d=i.toneMapping),f.layers.enableAll(),_.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new nt(new wt(2,2),new pt({name:"BackgroundMaterial",uniforms:Er(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ht.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,c=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,w){_.getRGB(p1,$f(i)),t.buffers.color.setClear(p1.r,p1.g,p1.b,w,a)}function p(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(_,w=1){s.set(_),o=w,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(s,o)},render:g,addToRenderList:x,dispose:p}}function vm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),a=r,s=!1;function o(D,N,U,L,b){let I=!1,E=u(D,L,U,N);a!==E&&(a=E,f(a.object)),I=h(D,L,U,b),I&&g(D,L,U,b),b!==null&&e.update(b,i.ELEMENT_ARRAY_BUFFER),(I||s)&&(s=!1,y(D,N,U,L),b!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))}function l(){return i.createVertexArray()}function f(D){return i.bindVertexArray(D)}function c(D){return i.deleteVertexArray(D)}function u(D,N,U,L){let b=L.wireframe===!0,I=n[N.id];I===void 0&&(I={},n[N.id]=I);let E=D.isInstancedMesh===!0?D.id:0,B=I[E];B===void 0&&(B={},I[E]=B);let F=B[U.id];F===void 0&&(F={},B[U.id]=F);let k=F[b];return k===void 0&&(k=d(l()),F[b]=k),k}function d(D){let N=[],U=[],L=[];for(let b=0;b<t;b++)N[b]=0,U[b]=0,L[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:L,object:D,attributes:{},index:null}}function h(D,N,U,L){let b=a.attributes,I=N.attributes,E=0,B=U.getAttributes();for(let F in B)if(B[F].location>=0){let q=b[F],re=I[F];if(re===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(re=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(re=D.instanceColor)),q===void 0||q.attribute!==re||re&&q.data!==re.data)return!0;E++}return a.attributesNum!==E||a.index!==L}function g(D,N,U,L){let b={},I=N.attributes,E=0,B=U.getAttributes();for(let F in B)if(B[F].location>=0){let q=I[F];q===void 0&&(F==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),F==="instanceColor"&&D.instanceColor&&(q=D.instanceColor));let re={};re.attribute=q,q&&q.data&&(re.data=q.data),b[F]=re,E++}a.attributes=b,a.attributesNum=E,a.index=L}function x(){let D=a.newAttributes;for(let N=0,U=D.length;N<U;N++)D[N]=0}function m(D){p(D,0)}function p(D,N){let U=a.newAttributes,L=a.enabledAttributes,b=a.attributeDivisors;U[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),b[D]!==N&&(i.vertexAttribDivisor(D,N),b[D]=N)}function _(){let D=a.newAttributes,N=a.enabledAttributes;for(let U=0,L=N.length;U<L;U++)N[U]!==D[U]&&(i.disableVertexAttribArray(U),N[U]=0)}function w(D,N,U,L,b,I,E){E===!0?i.vertexAttribIPointer(D,N,U,b,I):i.vertexAttribPointer(D,N,U,L,b,I)}function y(D,N,U,L){x();let b=L.attributes,I=U.getAttributes(),E=N.defaultAttributeValues;for(let B in I){let F=I[B];if(F.location>=0){let k=b[B];if(k===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(k=D.instanceColor)),k!==void 0){let q=k.normalized,re=k.itemSize,ue=e.get(k);if(ue===void 0)continue;let Z=ue.buffer,he=ue.type,Le=ue.bytesPerElement,Ue=he===i.INT||he===i.UNSIGNED_INT||k.gpuType===Pl;if(k.isInterleavedBufferAttribute){let Te=k.data,Ve=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,_e=k.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let me=0;me<F.locationSize;me++)p(F.location+me,Te.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let me=0;me<F.locationSize;me++)m(F.location+me);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let me=0;me<F.locationSize;me++)w(F.location+me,re/F.locationSize,he,q,Ve*Le,(_e+re/F.locationSize*me)*Le,Ue)}else{if(k.isInstancedBufferAttribute){for(let Te=0;Te<F.locationSize;Te++)p(F.location+Te,k.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Te=0;Te<F.locationSize;Te++)m(F.location+Te);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Te=0;Te<F.locationSize;Te++)w(F.location+Te,re/F.locationSize,he,q,re*Le,re/F.locationSize*Te*Le,Ue)}}else if(E!==void 0){let q=E[B];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(F.location,q);break;case 3:i.vertexAttrib3fv(F.location,q);break;case 4:i.vertexAttrib4fv(F.location,q);break;default:i.vertexAttrib1fv(F.location,q)}}}}_()}function P(){z();for(let D in n){let N=n[D];for(let U in N){let L=N[U];for(let b in L){let I=L[b];for(let E in I)c(I[E].object),delete I[E];delete L[b]}}delete n[D]}}function C(D){if(n[D.id]===void 0)return;let N=n[D.id];for(let U in N){let L=N[U];for(let b in L){let I=L[b];for(let E in I)c(I[E].object),delete I[E];delete L[b]}}delete n[D.id]}function v(D){for(let N in n){let U=n[N];for(let L in U){let b=U[L];if(b[D.id]===void 0)continue;let I=b[D.id];for(let E in I)c(I[E].object),delete I[E];delete b[D.id]}}}function S(D){for(let N in n){let U=n[N],L=D.isInstancedMesh===!0?D.id:0,b=U[L];if(b!==void 0){for(let I in b){let E=b[I];for(let B in E)c(E[B].object),delete E[B];delete b[I]}delete U[L],Object.keys(U).length===0&&delete n[N]}}}function z(){T(),s=!0,a!==r&&(a=r,f(a.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:z,resetDefaultState:T,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function ym(i,e,t){let n;function r(l){n=l}function a(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function s(l,f,c){c!==0&&(i.drawArraysInstanced(n,l,f,c),t.update(f,n,c))}function o(l,f,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,c);let d=0;for(let h=0;h<c;h++)d+=f[h];t.update(d,n,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function _m(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(v){return!(v!==ni&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Rn&&v!==qn&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",c=l(f);c!==f&&(je("WebGLRenderer:",f,"not supported, using",c,"instead."),f=c);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:f,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:y,maxSamples:P,samples:C}}function Sm(i){let e=this,t=null,n=0,r=!1,a=!1,s=new An,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||n!==0||r;return r=d,n=u.length,h},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,h){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||a&&!m)a?c(null):f();else{let _=a?0:n,w=_*4,y=p.clippingState||null;l.value=y,y=c(g,d,w,h);for(let P=0;P!==w;++P)y[P]=t[P];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function f(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,d,h,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=h+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,y=h;w!==x;++w,y+=4)s.copy(u[w]).applyMatrix4(_,o),s.normal.toArray(m,y),m[y+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var qs=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ps(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ht(5,5,5),a=new pt({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:wr});a.uniforms.tEquirect.value=t;let s=new nt(r,a),o=t.minFilter;return t.minFilter===Di&&(t.minFilter=cn),new _a(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}},k0=256,Mm=3,bm=20,ld=256,fd=16,wm=3,Tm=new H,Am=new $e,g1=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _a(1,10,null),this._boxMesh=new nt(new Ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:o=Tm}=a,l=this._renderer;this._setSize(s);let f=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Am));let m=new _a(n,r,c);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=g,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=H0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(k0,C0(e))}_fromTexture(e,t){e.mapping===Ar||e.mapping===ba?this._setSize(e.image.length===0?k0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=z0(e,!1,!1),n=Math.log2(e)-Mm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=z0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ar||e.mapping===ba?(this._cubemapMaterial===null&&(this._cubemapMaterial=H0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=G0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Cm(),this._integrationMaterial=Em());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/fd);for(let s=0;s<=n;s++){let o=i.lodToRoughness(s,n);if(s>n-wm)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ld*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Rm());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function z0(i,e,t){return new qs(i,{minFilter:Di,generateMipmaps:e,type:ti,colorSpace:ts,depthBuffer:t})}function Xs(i,e,t){return new pt({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Yt,blending:wr,depthTest:!1,depthWrite:!1})}function Cm(){return Xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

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
	`)}function Em(){return Xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fd}},`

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
	`)}function Rm(){return Xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bm}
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
	`)}function G0(){return Xs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function H0(){return Xs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Pm(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,h=!1){return d==null?null:h?s(d):a(d)}function a(d){if(d&&d.isTexture){let h=d.mapping;if(h===Cl||h===El)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new qs(g.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",f),o(x.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,g=h===Cl||h===El,x=h===Ar||h===ba;if(g||x){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new g1(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return g&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new g1(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function o(d,h){return h===Cl?d.mapping=Ar:h===El&&(d.mapping=ba),d}function l(d){let h=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&h++;return h===g}function f(d){let h=d.target;h.removeEventListener("dispose",f);let g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function c(d){let h=d.target;h.removeEventListener("dispose",c);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function Im(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&$a("WebGLRenderer: "+n+" extension not supported."),r}}}function Lm(i,e,t,n){let r={},a=new WeakMap,s=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete r[g.id],s.unregister(g);let x=a.get(g);x&&(e.remove(x),a.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function f(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),s.register(x,x.id,x),t.memory.geometries++),x}function c(g){let x=g.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,w=m.count>=65535?ls:os,y=new w(Math.ceil(_/3)*6,1),P=y.array;if(x!==null){let v=x.array;p=x.version;for(let S=0,z=0;S<_;S+=3){let T=v[S+0],D=v[S+1],N=v[S+2];P[z++]=T,P[z++]=D,P[z++]=D,P[z++]=N,P[z++]=N,P[z++]=T}}else{p=m.version;for(let v=0,S=0;v<_;v+=3){let z=v+0,T=v+1,D=v+2;P[S++]=z,P[S++]=T,P[S++]=T,P[S++]=D,P[S++]=D,P[S++]=z}}y.version=p;let C=a.get(g);C&&e.remove(C),a.set(g,y)}function d(g){let x=a.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&u(g)}else u(g);return a.get(g)}function h(){for(let g in r){let x=r[g].deref();x!==void 0&&l(x)}}return{get:f,update:c,getWireframeAttribute:d,dispose:h}}function Dm(i,e,t){let n;function r(u){n=u}let a,s;function o(u){a=u.type,s=u.bytesPerElement}function l(u,d){i.drawElements(n,d,a,u*s),t.update(d,n,1)}function f(u,d,h){h!==0&&(i.drawElementsInstanced(n,d,a,u*s,h),t.update(d,n,h))}function c(u,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,h);let x=0;for(let m=0;m<h;m++)x+=d[m];t.update(x,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=f,this.renderMultiDraw=c}function Nm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:tt("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Fm(i,e,t){let n=new WeakMap,r=new Rt;function a(s,o,l){let f=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==u){let z=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",z)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;h===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let y=o.attributes.position.count*w,P=1;y>e.maxTextureSize&&(P=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*P*4*u),v=new rs(C,y,P,u);v.type=qn,v.needsUpdate=!0;let S=w*4;for(let T=0;T<u;T++){let D=m[T],N=p[T],U=_[T],L=y*P*4*T;for(let b=0;b<D.count;b++){let I=b*S;h===!0&&(r.fromBufferAttribute(D,b),C[L+I+0]=r.x,C[L+I+1]=r.y,C[L+I+2]=r.z,C[L+I+3]=0),g===!0&&(r.fromBufferAttribute(N,b),C[L+I+4]=r.x,C[L+I+5]=r.y,C[L+I+6]=r.z,C[L+I+7]=0),x===!0&&(r.fromBufferAttribute(U,b),C[L+I+8]=r.x,C[L+I+9]=r.y,C[L+I+10]=r.z,C[L+I+11]=U.itemSize===4?r.w:1)}}d={count:u,texture:v,size:new ve(y,P)},n.set(o,d),o.addEventListener("dispose",z)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let h=0;for(let x=0;x<f.length;x++)h+=f[x];let g=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",f)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function Um(i,e,t,n,r){let a=new WeakMap;function s(f){let c=r.render.frame,u=f.geometry,d=e.get(f,u);if(a.get(d)!==c&&(e.update(d),a.set(d,c)),f.isInstancedMesh&&(f.hasEventListener("dispose",l)===!1&&f.addEventListener("dispose",l),a.get(f)!==c&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),a.set(f,c))),f.isSkinnedMesh){let h=f.skeleton;a.get(h)!==c&&(h.update(),a.set(h,c))}return d}function o(){a=new WeakMap}function l(f){let c=f.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Bm={[If]:"LINEAR_TONE_MAPPING",[Lf]:"REINHARD_TONE_MAPPING",[Df]:"CINEON_TONE_MAPPING",[Nf]:"ACES_FILMIC_TONE_MAPPING",[Uf]:"AGX_TONE_MAPPING",[Bf]:"NEUTRAL_TONE_MAPPING",[Ff]:"CUSTOM_TONE_MAPPING"};function Om(i,e,t,n,r,a){let s=new Gt(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,f=null,c=new ft;c.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let u=new hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new nt(c,u),h=new br(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,_=null,w=[],y=!1;this.setSize=function(P,C){s.setSize(P,C),o!==null&&o.setSize(P,C),l!==null&&l.setSize(P,C);for(let v=0;v<w.length;v++){let S=w[v];S.setSize&&S.setSize(P,C)}},this.setEffects=function(P){w=P,y=w.length>0&&w[0].isRenderPass===!0;let C=s.width,v=s.height;w.length>0&&o===null&&(o=new Gt(C,v,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Gt(C,v,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let S=r===!0&&w.some(z=>z.needsDepthTexture===!0);S!==(s.depthTexture!==null)&&(S===!0&&f===null&&(f=new Fn(C,v),a===!0&&(f.format=Ni,f.type=Cr)),s.dispose(),s.depthTexture=S?f:null,s.resolveDepthBuffer=S,s.storeMultisampledDepthBuffer=S);for(let z=0;z<w.length;z++){let T=w[z];T.setSize&&T.setSize(C,v),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(f)}},this.begin=function(P,C){if(m||P.toneMapping===mi&&w.length===0)return!1;if(_=C,C!==null){let v=C.width,S=C.height;(s.width!==v||s.height!==S)&&this.setSize(v,S)}return y===!1&&P.setRenderTarget(s),p=P.toneMapping,P.toneMapping=mi,!0},this.hasRenderPass=function(){return y},this.end=function(P,C){P.toneMapping=p,m=!0;let v=s,S=o;for(let z=0;z<w.length;z++){let T=w[z];T.enabled!==!1&&(T.render(P,S,v,C),T.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(g!==P.outputColorSpace||x!==P.toneMapping){g=P.outputColorSpace,x=P.toneMapping,u.defines={},ht.getTransfer(g)===_t&&(u.defines.SRGB_TRANSFER="");let z=Bm[x];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,P.setRenderTarget(_),P.render(d,h),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var cd=new on,ud=new Fn(1,1),dd=new ms(1),hd=new rs,pd=new rl,md=new ps,V0=[],W0=[],q0=new Float32Array(16),X0=new Float32Array(9),Y0=new Float32Array(4);function Ca(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=V0[r];if(a===void 0&&(a=new Float32Array(r),V0[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function x1(i,e){let t=W0[e];t===void 0&&(t=new Int32Array(e),W0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function km(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function Vm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Y0.set(n),i.uniformMatrix2fv(this.addr,!1,Y0),nn(t,n)}}function Wm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;X0.set(n),i.uniformMatrix3fv(this.addr,!1,X0),nn(t,n)}}function qm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;q0.set(n),i.uniformMatrix4fv(this.addr,!1,q0),nn(t,n)}}function Xm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function Km(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function v1(i){return i.version===0&&(i.compareFunction=Yf,i.needsUpdate=!0),i}function e6(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?a=v1(ud):a=cd,t.setTexture2D(e||a,r)}function t6(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||pd,r)}function n6(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=v1(dd):a=md,t.setTextureCube(e||a,r)}function i6(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||hd,r)}function r6(i){switch(i){case 5126:return km;case 35664:return zm;case 35665:return Gm;case 35666:return Hm;case 35674:return Vm;case 35675:return Wm;case 35676:return qm;case 5124:case 35670:return Xm;case 35667:case 35671:return Ym;case 35668:case 35672:return Zm;case 35669:case 35673:return Jm;case 5125:return Km;case 36294:return $m;case 36295:return jm;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return e6;case 35679:case 36299:case 36307:return t6;case 35680:case 36300:case 36308:case 36293:return n6;case 36289:case 36303:case 36311:case 36292:return i6}}function a6(i,e){i.uniform1fv(this.addr,e)}function s6(i,e){let t=Ca(e,this.size,2);i.uniform2fv(this.addr,t)}function o6(i,e){let t=Ca(e,this.size,3);i.uniform3fv(this.addr,t)}function l6(i,e){let t=Ca(e,this.size,4);i.uniform4fv(this.addr,t)}function f6(i,e){let t=Ca(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function c6(i,e){let t=Ca(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function u6(i,e){let t=Ca(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function d6(i,e){i.uniform1iv(this.addr,e)}function h6(i,e){i.uniform2iv(this.addr,e)}function p6(i,e){i.uniform3iv(this.addr,e)}function m6(i,e){i.uniform4iv(this.addr,e)}function g6(i,e){i.uniform1uiv(this.addr,e)}function x6(i,e){i.uniform2uiv(this.addr,e)}function v6(i,e){i.uniform3uiv(this.addr,e)}function y6(i,e){i.uniform4uiv(this.addr,e)}function _6(i,e,t){let n=this.cache,r=e.length,a=x1(t,r);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));let s;this.type===i.SAMPLER_2D_SHADOW?s=v1(ud):s=cd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function S6(i,e,t){let n=this.cache,r=e.length,a=x1(t,r);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||pd,a[s])}function M6(i,e,t){let n=this.cache,r=e.length,a=x1(t,r);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));let s;this.type===i.SAMPLER_CUBE_SHADOW?s=v1(dd):s=md;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function b6(i,e,t){let n=this.cache,r=e.length,a=x1(t,r);tn(n,a)||(i.uniform1iv(this.addr,a),nn(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||hd,a[s])}function w6(i){switch(i){case 5126:return a6;case 35664:return s6;case 35665:return o6;case 35666:return l6;case 35674:return f6;case 35675:return c6;case 35676:return u6;case 5124:case 35670:return d6;case 35667:case 35671:return h6;case 35668:case 35672:return p6;case 35669:case 35673:return m6;case 5125:return g6;case 36294:return x6;case 36295:return v6;case 36296:return y6;case 35678:case 36198:case 36298:case 36306:case 35682:return _6;case 35679:case 36299:case 36307:return S6;case 35680:case 36300:case 36308:case 36293:return M6;case 36289:case 36303:case 36311:case 36292:return b6}}var ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=r6(t.type)}},rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w6(t.type)}},ac=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},tc=/(\w+)(\])?(\[|\.)?/g;function Z0(i,e){i.seq.push(e),i.map[e.id]=e}function T6(i,e,t){let n=i.name,r=n.length;for(tc.lastIndex=0;;){let a=tc.exec(n),s=tc.lastIndex,o=a[1],l=a[2]==="]",f=a[3];if(l&&(o=o|0),f===void 0||f==="["&&s+2===r){Z0(t,f===void 0?new ic(o,i,e):new rc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new ac(o),Z0(t,u)),t=u}}}var Aa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);T6(o,l,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function J0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var A6=37297,C6=0;function E6(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var K0=new it;function R6(i){ht._getMatrix(K0,ht.workingColorSpace,i);let e=`mat3( ${K0.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case ns:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+E6(i.getShaderSource(e),o)}else return a}function P6(i,e){let t=R6(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var I6={[If]:"Linear",[Lf]:"Reinhard",[Df]:"Cineon",[Nf]:"ACESFilmic",[Uf]:"AgX",[Bf]:"Neutral",[Ff]:"Custom"};function L6(i,e){let t=I6[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var m1=new H;function D6(){ht.getLuminanceCoefficients(m1);let i=m1.x.toFixed(4),e=m1.y.toFixed(4),t=m1.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N6(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function F6(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function U6(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function Ws(i){return i!==""}function j0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Q0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var B6=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(i){return i.replace(B6,O6)}function O6(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return sc(t)}var k6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(i){return i.replace(k6,z6)}function z6(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function td(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var G6={[Ns]:"SHADOWMAP_TYPE_PCF",[Sa]:"SHADOWMAP_TYPE_VSM"};function H6(i){return G6[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V6={[ba]:"ENVMAP_MODE_REFRACTION"};function W6(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":V6[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var q6={[Fs]:"ENVMAP_BLENDING_MULTIPLY",[d0]:"ENVMAP_BLENDING_MIX",[h0]:"ENVMAP_BLENDING_ADD"};function X6(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":q6[i.combine]||"ENVMAP_BLENDING_NONE"}function Y6(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=H6(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=W6(t),u=X6(t),d=N6(t),h=F6(a),g=r.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ws).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(Ws).join(`
`),m.length>0&&(m+=`
`)):(x=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),m=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?lt.tonemapping_pars_fragment:"",t.toneMapping!==mi?L6("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,P6("linearToOutputTexel",t.outputColorSpace),D6(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ws).join(`
`)),s=sc(s),s=j0(s,t),s=Q0(s,t),o=sc(o),o=j0(o,t),o=Q0(o,t),s=ed(s),o=ed(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Jf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+x+s,w=p+m+o,y=J0(r,r.VERTEX_SHADER,_),P=J0(r,r.FRAGMENT_SHADER,w);r.attachShader(g,y),r.attachShader(g,P),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function C(T){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(g)||"",N=r.getShaderInfoLog(y)||"",U=r.getShaderInfoLog(P)||"",L=D.trim(),b=N.trim(),I=U.trim(),E=!0,B=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(E=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,y,P);else{let F=$0(r,y,"vertex"),k=$0(r,P,"fragment");tt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+F+`
`+k)}else L!==""?je("WebGLProgram: Program Info Log:",L):(b===""||I==="")&&(B=!1);B&&(T.diagnostics={runnable:E,programLog:L,vertexShader:{log:b,prefix:x},fragmentShader:{log:I,prefix:m}})}r.deleteShader(y),r.deleteShader(P),v=new Aa(r,g),S=U6(r,g)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(g,A6)),z},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C6++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=P,this}var Z6=0,oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lc(e),t.set(e,n)),n}},lc=class{constructor(e){this.id=Z6++,this.code=e,this.usedTimes=0}};function J6(i){return i===rr||i===Gs||i===Hs}function K6(i,e,t,n,r,a){let s=new as,o=new oc,l=new Set,f=[],c=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,S,z,T,D,N){let U=T.fog,L=D.geometry,b=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,E=e.get(v.envMap||b,I),B=d[v.type],F=n.precision;v.precision!==null&&(F=n.getMaxPrecision(v.precision),F!==v.precision&&je("WebGLProgram.getParameters:",v.precision,"not supported, using",F,"instead."));let k=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,q=k!==void 0?k.length:0,re=0;L.morphAttributes.position!==void 0&&(re=1),L.morphAttributes.normal!==void 0&&(re=2),L.morphAttributes.color!==void 0&&(re=3);let ue,Z,he,Le;if(B){let De=xi[B];ue=De.vertexShader,Z=De.fragmentShader}else{ue=v.vertexShader,Z=v.fragmentShader;let De=o.getVertexShaderStage(v),Mt=o.getFragmentShaderStage(v);o.update(v,De,Mt),he=De.id,Le=Mt.id}let Ue=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Ve=D.isInstancedMesh===!0,_e=D.isBatchedMesh===!0,me=!!v.map,He=!!v.matcap,oe=!!E,V=oe&&E.isPMREMTexture===!0,ee=!!v.aoMap,Y=!!v.lightMap,Q=!!v.bumpMap&&v.wireframe===!1,j=!!v.normalMap,Se=!!v.displacementMap,ge=!!v.emissiveMap,Be=!!v.metalnessMap,ze=!!v.roughnessMap,Oe=v.anisotropy>0,G=v.clearcoat>0,Ge=v.diffuseRoughness>0,xe=v.dispersion>0,Ce=v.retroreflectivity>0,fe=v.iridescence>0,Ke=v.sheen>0,Ee=v.transmission>0,ye=Oe&&!!v.anisotropyMap,R=G&&!!v.clearcoatMap,M=G&&!!v.clearcoatNormalMap,X=G&&!!v.clearcoatRoughnessMap,ae=Ge&&!!v.diffuseRoughnessMap,J=fe&&!!v.iridescenceMap,ce=fe&&!!v.iridescenceThicknessMap,pe=Ke&&!!v.sheenColorMap,te=Ke&&!!v.sheenRoughnessMap,ne=!!v.specularMap,de=!!v.specularColorMap,O=!!v.specularIntensityMap,le=Ee&&!!v.transmissionMap,se=Ee&&!!v.thicknessMap,be=!!v.gradientMap,Me=!!v.alphaMap,Ae=v.alphaTest>0,Ze=!!v.alphaHash,ot=!!v.extensions,we=mi;v.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(we=i.toneMapping);let Je=V?E.isCompressedCubeTexture?E.image[0].mipmaps:E.mipmaps:null,st={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:ue,fragmentShader:Z,defines:v.defines,customVertexShaderID:he,customFragmentShaderID:Le,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:F,batching:_e,batchingColor:_e&&D._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&D.instanceColor!==null,instancingMorph:Ve&&D.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:me,matcap:He,envMap:oe,envMapMode:oe&&E.mapping,envMapPMREM:V,envMapMaxLod:V?Je.length-1:null,envMapSize:V?Je[0].width:null,aoMap:ee,lightMap:Y,bumpMap:Q,normalMap:j,displacementMap:Se,emissiveMap:ge,normalMapObjectSpace:j&&v.normalMapType===g0,normalMapTangentSpace:j&&v.normalMapType===Ta,packedNormalMap:j&&v.normalMapType===Ta&&J6(v.normalMap.format),metalnessMap:Be,roughnessMap:ze,anisotropy:Oe,anisotropyMap:ye,clearcoat:G,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:X,diffuseRoughness:Ge,diffuseRoughnessMap:ae,dispersion:xe,retroreflection:Ce,iridescence:fe,iridescenceMap:J,iridescenceThicknessMap:ce,sheen:Ke,sheenColorMap:pe,sheenRoughnessMap:te,specularMap:ne,specularColorMap:de,specularIntensityMap:O,transmission:Ee,transmissionMap:le,thicknessMap:se,gradientMap:be,opaque:v.transparent===!1&&v.blending===Ma&&v.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ae,alphaHash:Ze,combine:v.combine,mapUv:me&&h(v.map.channel),aoMapUv:ee&&h(v.aoMap.channel),lightMapUv:Y&&h(v.lightMap.channel),bumpMapUv:Q&&h(v.bumpMap.channel),normalMapUv:j&&h(v.normalMap.channel),displacementMapUv:Se&&h(v.displacementMap.channel),emissiveMapUv:ge&&h(v.emissiveMap.channel),metalnessMapUv:Be&&h(v.metalnessMap.channel),roughnessMapUv:ze&&h(v.roughnessMap.channel),anisotropyMapUv:ye&&h(v.anisotropyMap.channel),clearcoatMapUv:R&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:te&&h(v.sheenRoughnessMap.channel),specularMapUv:ne&&h(v.specularMap.channel),specularColorMapUv:de&&h(v.specularColorMap.channel),specularIntensityMapUv:O&&h(v.specularIntensityMap.channel),transmissionMapUv:le&&h(v.transmissionMap.channel),thicknessMapUv:se&&h(v.thicknessMap.channel),alphaMapUv:Me&&h(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(j||Oe),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(me||Me),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&j===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:re,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(De=>De.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:me&&v.map.isVideoTexture===!0&&ht.getTransfer(v.map.colorSpace)===_t,decodeVideoTextureEmissive:ge&&v.emissiveMap.isVideoTexture===!0&&ht.getTransfer(v.emissiveMap.colorSpace)===_t,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ft,flipSided:v.side===Yt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ot&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&v.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let z in v.defines)S.push(z),S.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(m(S,v),p(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function p(v,S){s.disableAll(),S.instancing&&s.enable(0),S.instancingColor&&s.enable(1),S.instancingMorph&&s.enable(2),S.matcap&&s.enable(3),S.envMap&&s.enable(4),S.normalMapObjectSpace&&s.enable(5),S.normalMapTangentSpace&&s.enable(6),S.clearcoat&&s.enable(7),S.iridescence&&s.enable(8),S.alphaTest&&s.enable(9),S.vertexColors&&s.enable(10),S.vertexAlphas&&s.enable(11),S.vertexUv1s&&s.enable(12),S.vertexUv2s&&s.enable(13),S.vertexUv3s&&s.enable(14),S.vertexTangents&&s.enable(15),S.anisotropy&&s.enable(16),S.alphaHash&&s.enable(17),S.batching&&s.enable(18),S.dispersion&&s.enable(19),S.retroreflection&&s.enable(24),S.diffuseRoughness&&s.enable(25),S.batchingColor&&s.enable(20),S.gradientMap&&s.enable(21),S.packedNormalMap&&s.enable(22),S.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),S.numLightProbeGrids>0&&s.enable(22),S.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function _(v){let S=d[v.type],z;if(S){let T=xi[S];z=U0.clone(T.uniforms)}else z=v.uniforms;return z}function w(v,S){let z=c.get(S);return z!==void 0?++z.usedTimes:(z=new Y6(i,S,v,r),f.push(z),c.set(S,z)),z}function y(v){if(--v.usedTimes===0){let S=f.indexOf(v);f[S]=f[f.length-1],f.pop(),c.delete(v.cacheKey),v.destroy()}}function P(v){o.remove(v)}function C(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:w,releaseProgram:y,releaseShaderCache:P,programs:f,dispose:C}}function $6(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,l){i.get(s)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function j6(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function nd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function id(){let i=[],e=0,t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function s(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,g,x,m,p){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:h,material:g,materialVariant:s(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:p},i[e]=_):(_.id=d.id,_.object=d,_.geometry=h,_.material=g,_.materialVariant=s(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=p),e++,_}function l(d,h,g,x,m,p,_){_.reversedDepth===!0&&(m=-m);let w=o(d,h,g,x,m,p);g.transmission>0?n.push(w):g.transparent===!0?r.push(w):t.push(w)}function f(d,h,g,x,m,p){let _=o(d,h,g,x,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?r.unshift(_):t.unshift(_)}function c(d,h){t.length>1&&t.sort(d||j6),n.length>1&&n.sort(h||nd),r.length>1&&r.sort(h||nd)}function u(){for(let d=e,h=i.length;d<h;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:l,unshift:f,finish:u,sort:c}}function Q6(){let i=new WeakMap;function e(n,r){let a=i.get(n),s;return a===void 0?(s=new id,i.set(n,[s])):r>=a.length?(s=new id,a.push(s)):s=a[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function e4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new $e};break;case"SpotLight":t={position:new H,direction:new H,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function t4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var n4=0;function i4(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r4(i){let e=new e4,t=t4(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)n.probe.push(new H);let r=new H,a=new vt,s=new vt;function o(f){let c=0,u=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let h=0,g=0,x=0,m=0,p=0,_=0,w=0,y=0,P=0,C=0,v=0,S=0,z=0,T=0;f.sort(i4);for(let N=0,U=f.length;N<U;N++){let L=f[N],b=L.color,I=L.intensity,E=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===rr?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=b.r*I,u+=b.g*I,d+=b.b*I;else if(L.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(L.sh.coefficients[F],I);T++}else if(L.isSunLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,q=t.get(L);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[g]=q,n.sunShadowMap[g]=B;let re=k.getViewportCount();for(let ue=0;ue<re;ue++)n.sunShadowMatrix[x+ue]=k.getMatrix(ue),n.sunShadowCascade[x+ue]=k._cascadeData[ue];x+=re,g++}n.sun[h]=F,h++}else if(L.isDirectionalLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let k=L.shadow,q=t.get(L);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=L.shadow.matrix,P++}n.directional[m]=F,m++}else if(L.isSpotLight){let F=e.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(b).multiplyScalar(I),F.distance=E,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,n.spot[_]=F;let k=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,k.updateMatrices(L),L.castShadow&&z++),n.spotLightMatrix[_]=k.matrix,L.castShadow){let q=t.get(L);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=B,v++}_++}else if(L.isRectAreaLight){let F=e.get(L);F.color.copy(b).multiplyScalar(I),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=F,w++}else if(L.isPointLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let k=L.shadow,q=t.get(L);q.shadowIntensity=k.intensity,q.shadowBias=k.bias,q.shadowNormalBias=k.normalBias,q.shadowRadius=k.radius,q.shadowMapSize=k.mapSize,q.shadowCameraNear=k.camera.near,q.shadowCameraFar=k.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=L.shadow.matrix,C++}n.point[p]=F,p++}else if(L.isHemisphereLight){let F=e.get(L);F.skyColor.copy(L.color).multiplyScalar(I),F.groundColor.copy(L.groundColor).multiplyScalar(I),n.hemi[y]=F,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==h||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==_||D.rectAreaLength!==w||D.hemiLength!==y||D.numSunShadows!==g||D.numDirectionalShadows!==P||D.numPointShadows!==C||D.numSpotShadows!==v||D.numSpotMaps!==S||D.numLightProbes!==T)&&(n.sun.length=h,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-z,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=z,n.numLightProbes=T,D.sunLength=h,D.directionalLength=m,D.pointLength=p,D.spotLength=_,D.rectAreaLength=w,D.hemiLength=y,D.numSunShadows=g,D.numDirectionalShadows=P,D.numPointShadows=C,D.numSpotShadows=v,D.numSpotMaps=S,D.numLightProbes=T,n.version=n4++)}function l(f,c){let u=0,d=0,h=0,g=0,x=0,m=0,p=c.matrixWorldInverse;for(let _=0,w=f.length;_<w;_++){let y=f[_];if(y.isSunLight){let P=n.sun[u];P.direction.setFromMatrixPosition(y.matrixWorld),P.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let P=n.directional[d];P.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),d++}else if(y.isSpotLight){let P=n.spot[g];P.position.setFromMatrixPosition(y.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let P=n.rectArea[x];P.position.setFromMatrixPosition(y.matrixWorld),P.position.applyMatrix4(p),s.identity(),a.copy(y.matrixWorld),a.premultiply(p),s.extractRotation(a),P.halfWidth.set(y.width*.5,0,0),P.halfHeight.set(0,y.height*.5,0),P.halfWidth.applyMatrix4(s),P.halfHeight.applyMatrix4(s),x++}else if(y.isPointLight){let P=n.point[h];P.position.setFromMatrixPosition(y.matrixWorld),P.position.applyMatrix4(p),h++}else if(y.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(y.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function rd(i){let e=new r4(i),t=[],n=[],r=[];function a(u){c.camera=u,t.length=0,n.length=0,r.length=0}function s(u){u.isLightProbeGrid?r.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function f(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:l,setupLightsView:f,pushLight:s,pushShadow:o}}function a4(i){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new rd(i),e.set(r,[o])):a>=s.length?(o=new rd(i),s.push(o)):o=s[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var s4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o4=`uniform sampler2D shadow_pass;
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
}`,l4=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],f4=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],ad=new vt,Vs=new H,nc=new H;function c4(i,e,t){let n=new Ki,r=new ve,a=new ve,s=new Rt,o=new pl,l=new ml,f={},c=t.maxTextureSize,u={[ir]:Yt,[Yt]:ir,[Ft]:Ft},d=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:s4,fragmentShader:o4}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new ft;g.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let p=this.type;this.render=function(C,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===Yu&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let z=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(wr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=p!==this.type;U&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(b=>b.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,b=C.length;L<b;L++){let I=C[L],E=I.shadow;if(E===void 0){je("WebGLShadowMap:",I,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;r.copy(E.mapSize);let B=E.getFrameExtents();r.multiply(B),a.copy(E.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(a.x=Math.floor(c/B.x),r.x=a.x*B.x,E.mapSize.x=a.x),r.y>c&&(a.y=Math.floor(c/B.y),r.y=a.y*B.y,E.mapSize.y=a.y));let F=i.state.buffers.depth.getReversed();if(E.camera._reversedDepth=F,E.map===null||U===!0){if(E.map!==null&&(E.map.depthTexture!==null&&(E.map.depthTexture.dispose(),E.map.depthTexture=null),E.map.dispose()),this.type===Sa){if(I.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new Gt(r.x,r.y,{format:rr,type:ti,minFilter:cn,magFilter:cn,generateMipmaps:!1}),E.map.texture.name=I.name+".shadowMap",E.map.depthTexture=new Fn(r.x,r.y,qn),E.map.depthTexture.name=I.name+".shadowMapDepth",E.map.depthTexture.format=Ri,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=qt,E.map.depthTexture.magFilter=qt}else I.isPointLight?(E.map=new qs(r.x),E.map.depthTexture=new ms(r.x,ei)):(E.map=new Gt(r.x,r.y),E.map.depthTexture=new Fn(r.x,r.y,ei)),E.map.depthTexture.name=I.name+".shadowMap",E.map.depthTexture.format=Ri,this.type===Ns?(E.map.depthTexture.compareFunction=F?Xf:qf,E.map.depthTexture.minFilter=cn,E.map.depthTexture.magFilter=cn):(E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=qt,E.map.depthTexture.magFilter=qt);E.camera.updateProjectionMatrix()}E.map.isWebGLCubeRenderTarget!==!0&&(E.map.width!==r.x||E.map.height!==r.y)&&E.map.setSize(r.x,r.y);let k=E.map.isWebGLCubeRenderTarget?6:E.getViewportCount();I.isPointLight!==!0&&E.updateMatrices(I,S);let q=(E.camera.layers.mask&4294967294)!==0?E.camera.layers:S.layers;for(let re=0;re<k;re++){let ue=E.getCamera(re);if(I.isPointLight){let Z=E.camera,he=E.matrix,Le=I.distance||Z.far;Le!==Z.far&&(Z.far=Le,Z.updateProjectionMatrix()),Vs.setFromMatrixPosition(I.matrixWorld),Z.position.copy(Vs),nc.copy(Z.position),nc.add(l4[re]),Z.up.copy(f4[re]),Z.lookAt(nc),Z.updateMatrixWorld(),he.makeTranslation(-Vs.x,-Vs.y,-Vs.z),ad.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),E._frustum.setFromProjectionMatrix(ad,Z.coordinateSystem,Z.reversedDepth)}if(E.map.isWebGLCubeRenderTarget)i.setRenderTarget(E.map,re),i.clear();else{re===0&&(i.setRenderTarget(E.map),i.clear());let Z=E.getViewport(re);s.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),N.viewport(s)}n=E.getFrustum(re),y(v,S,ue,I,q,this.type)}E.isPointLightShadow!==!0&&this.type===Sa&&_(E,S),E.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(z,T,D)};function _(C,v){let S=e.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null?C.mapPass=new Gt(r.x,r.y,{format:rr,type:ti}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),d.uniforms.shadow_pass.value=C.map.depthTexture,d.uniforms.resolution.value.set(C.map.width,C.map.height),d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(v,null,S,d,x,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value.set(C.map.width,C.map.height),h.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(v,null,S,h,x,null)}function w(C,v,S,z){let T=null,D=S.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)T=D;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=T.uuid,U=v.uuid,L=f[N];L===void 0&&(L={},f[N]=L);let b=L[U];b===void 0&&(b=T.clone(),L[U]=b,v.addEventListener("dispose",P)),T=b}if(T.visible=v.visible,T.wireframe=v.wireframe,z===Sa?T.side=v.shadowSide!==null?v.shadowSide:v.side:T.side=v.shadowSide!==null?v.shadowSide:u[v.side],T.alphaMap=v.alphaMap,T.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,T.map=v.map,T.clipShadows=v.clipShadows,T.clippingPlanes=v.clippingPlanes,T.clipIntersection=v.clipIntersection,T.displacementMap=v.displacementMap,T.displacementScale=v.displacementScale,T.displacementBias=v.displacementBias,T.wireframeLinewidth=v.wireframeLinewidth,T.linewidth=v.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=i.properties.get(T);N.light=S}return T}function y(C,v,S,z,T,D){if(C.visible===!1)return;if(C.layers.test(T)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&D===Sa)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,C.matrixWorld);let L=e.update(C),b=C.material;if(Array.isArray(b)){let I=L.groups;for(let E=0,B=I.length;E<B;E++){let F=I[E],k=b[F.materialIndex];if(k&&k.visible){let q=w(C,k,z,D);C.onBeforeShadow(i,C,v,S,L,q,F),i.renderBufferDirect(S,null,L,q,C,F),C.onAfterShadow(i,C,v,S,L,q,F)}}}else if(b.visible){let I=w(C,b,z,D);C.onBeforeShadow(i,C,v,S,L,I,null),i.renderBufferDirect(S,null,L,I,C,null),C.onAfterShadow(i,C,v,S,L,I,null)}}let U=C.children;for(let L=0,b=U.length;L<b;L++)y(U[L],v,S,z,T,D)}function P(C){C.target.removeEventListener("dispose",P);for(let S in f){let z=f[S],T=C.target.uuid;T in z&&(z[T].dispose(),delete z[T])}}}function u4(i,e){function t(){let O=!1,le=new Rt,se=null,be=new Rt(0,0,0,0);return{setMask:function(Me){se!==Me&&!O&&(i.colorMask(Me,Me,Me,Me),se=Me)},setLocked:function(Me){O=Me},setClear:function(Me,Ae,Ze,ot,we){we===!0&&(Me*=ot,Ae*=ot,Ze*=ot),le.set(Me,Ae,Ze,ot),be.equals(le)===!1&&(i.clearColor(Me,Ae,Ze,ot),be.copy(le))},reset:function(){O=!1,se=null,be.set(-1,0,0,0)}}}function n(){let O=!1,le=!1,se=null,be=null,Me=null;return{setReversed:function(Ae){if(le!==Ae){let Ze=e.get("EXT_clip_control");Ae?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),le=Ae;let ot=Me;Me=null,this.setClear(ot)}},getReversed:function(){return le},setTest:function(Ae){Ae?Te(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(Ae){se!==Ae&&!O&&(i.depthMask(Ae),se=Ae)},setFunc:function(Ae){if(le&&(Ae=A0[Ae]),be!==Ae){switch(Ae){case Xo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case aa:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Ae}},setLocked:function(Ae){O=Ae},setClear:function(Ae){Me!==Ae&&(Me=Ae,le&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){O=!1,se=null,be=null,Me=null,le=!1}}}function r(){let O=!1,le=null,se=null,be=null,Me=null,Ae=null,Ze=null,ot=null,we=null;return{setTest:function(Je){O||(Je?Te(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(Je){le!==Je&&!O&&(i.stencilMask(Je),le=Je)},setFunc:function(Je,st,De){(se!==Je||be!==st||Me!==De)&&(i.stencilFunc(Je,st,De),se=Je,be=st,Me=De)},setOp:function(Je,st,De){(Ae!==Je||Ze!==st||ot!==De)&&(i.stencilOp(Je,st,De),Ae=Je,Ze=st,ot=De)},setLocked:function(Je){O=Je},setClear:function(Je){we!==Je&&(i.clearStencil(Je),we=Je)},reset:function(){O=!1,le=null,se=null,be=null,Me=null,Ae=null,Ze=null,ot=null,we=null}}}let a=new t,s=new n,o=new r,l={},f=new WeakMap,c={},u={},d={},h=new WeakMap,g=[],x=null,m=!1,p=null,_=null,w=null,y=null,P=null,C=null,v=null,S=new $e(0,0,0),z=0,T=!1,D=null,N=null,U=null,L=null,b=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,B=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(F)[1]),E=B>=1):F.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),E=B>=2);let k=null,q={},re=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),Z=new Rt().fromArray(re),he=new Rt().fromArray(ue);function Le(O,le,se,be){let Me=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(O,Ae),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<se;Ze++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(le+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Ae}let Ue={};Ue[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Te(i.DEPTH_TEST),s.setFunc(aa),Q(!1),j(Af),Te(i.CULL_FACE),ee(wr);function Te(O){c[O]!==!0&&(i.enable(O),c[O]=!0)}function Ve(O){c[O]!==!1&&(i.disable(O),c[O]=!1)}function _e(O,le){return d[O]!==le?(i.bindFramebuffer(O,le),d[O]=le,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=le),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=le),!0):!1}function me(O,le){let se=g,be=!1;if(O){se=h.get(le),se===void 0&&(se=[],h.set(le,se));let Me=O.textures;if(se.length!==Me.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Ze=Me.length;Ae<Ze;Ae++)se[Ae]=i.COLOR_ATTACHMENT0+Ae;se.length=Me.length,be=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,be=!0);be&&i.drawBuffers(se)}function He(O){return x!==O?(i.useProgram(O),x=O,!0):!1}let oe={[Tr]:i.FUNC_ADD,[Ju]:i.FUNC_SUBTRACT,[Ku]:i.FUNC_REVERSE_SUBTRACT};oe[$u]=i.MIN,oe[ju]=i.MAX;let V={[Qu]:i.ZERO,[e0]:i.ONE,[t0]:i.SRC_COLOR,[Rf]:i.SRC_ALPHA,[o0]:i.SRC_ALPHA_SATURATE,[a0]:i.DST_COLOR,[i0]:i.DST_ALPHA,[n0]:i.ONE_MINUS_SRC_COLOR,[Pf]:i.ONE_MINUS_SRC_ALPHA,[s0]:i.ONE_MINUS_DST_COLOR,[r0]:i.ONE_MINUS_DST_ALPHA,[l0]:i.CONSTANT_COLOR,[f0]:i.ONE_MINUS_CONSTANT_COLOR,[c0]:i.CONSTANT_ALPHA,[u0]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(O,le,se,be,Me,Ae,Ze,ot,we,Je){if(O===wr){m===!0&&(Ve(i.BLEND),m=!1);return}if(m===!1&&(Te(i.BLEND),m=!0),O!==Zu){if(O!==p||Je!==T){if((_!==Tr||P!==Tr)&&(i.blendEquation(i.FUNC_ADD),_=Tr,P=Tr),Je)switch(O){case Ma:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFunc(i.ONE,i.ONE);break;case Cf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ef:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",O);break}else switch(O){case Ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cf:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ef:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",O);break}w=null,y=null,C=null,v=null,S.set(0,0,0),z=0,p=O,T=Je}return}Me=Me||le,Ae=Ae||se,Ze=Ze||be,(le!==_||Me!==P)&&(i.blendEquationSeparate(oe[le],oe[Me]),_=le,P=Me),(se!==w||be!==y||Ae!==C||Ze!==v)&&(i.blendFuncSeparate(V[se],V[be],V[Ae],V[Ze]),w=se,y=be,C=Ae,v=Ze),(ot.equals(S)===!1||we!==z)&&(i.blendColor(ot.r,ot.g,ot.b,we),S.copy(ot),z=we),p=O,T=!1}function Y(O,le){O.side===Ft?Ve(i.CULL_FACE):Te(i.CULL_FACE);let se=O.side===Yt;le&&(se=!se),Q(se),O.blending===Ma&&O.transparent===!1?ee(wr):ee(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),s.setFunc(O.depthFunc),s.setTest(O.depthTest),s.setMask(O.depthWrite),a.setMask(O.colorWrite);let be=O.stencilWrite;o.setTest(be),be&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ge(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(O){D!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),D=O)}function j(O){O!==qu?(Te(i.CULL_FACE),O!==N&&(O===Af?i.cullFace(i.BACK):O===Xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),N=O}function Se(O){O!==U&&(E&&i.lineWidth(O),U=O)}function ge(O,le,se){O?(Te(i.POLYGON_OFFSET_FILL),(L!==le||b!==se)&&(L=le,b=se,s.getReversed()&&(le=-le,se=-se),i.polygonOffset(le,se))):Ve(i.POLYGON_OFFSET_FILL)}function Be(O){O?Te(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function ze(O){O===void 0&&(O=i.TEXTURE0+I-1),k!==O&&(i.activeTexture(O),k=O)}function Oe(O,le,se){se===void 0&&(k===null?se=i.TEXTURE0+I-1:se=k);let be=q[se];be===void 0&&(be={type:void 0,texture:void 0},q[se]=be),(be.type!==O||be.texture!==le)&&(k!==se&&(i.activeTexture(se),k=se),i.bindTexture(O,le||Ue[O]),be.type=O,be.texture=le)}function G(){let O=q[k];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Ge(){try{i.compressedTexImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function Ce(){try{i.texSubImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function fe(){try{i.texSubImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function ye(){try{i.texStorage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function R(){try{i.texStorage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function M(){try{i.texImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function X(){try{i.texImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function ae(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function J(O,le){u[O]!==le&&(i.pixelStorei(O,le),u[O]=le)}function ce(O){Z.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Z.copy(O))}function pe(O){he.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),he.copy(O))}function te(O,le){let se=f.get(le);se===void 0&&(se=new WeakMap,f.set(le,se));let be=se.get(O);be===void 0&&(be=i.getUniformBlockIndex(le,O.name),i.uniformBlockBinding(le,be,be),se.set(O,be))}function ne(O,le,se){let Me=f.get(le).get(O);l[Me]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,se),l[Me]=se)}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},k=null,q={},d={},l={},h=new WeakMap,g=[],x=null,m=!1,p=null,_=null,w=null,y=null,P=null,C=null,v=null,S=new $e(0,0,0),z=0,T=!1,D=null,N=null,U=null,L=null,b=null,Z.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:Te,disable:Ve,bindFramebuffer:_e,drawBuffers:me,useProgram:He,setBlending:ee,setMaterial:Y,setFlipSided:Q,setCullFace:j,setLineWidth:Se,setPolygonOffset:ge,setScissorTest:Be,activeTexture:ze,bindTexture:Oe,unbindTexture:G,compressedTexImage2D:Ge,compressedTexImage3D:xe,texImage2D:M,texImage3D:X,pixelStorei:J,getParameter:ae,updateUBOMapping:te,uniformBlockBinding:ne,texStorage2D:ye,texStorage3D:R,texSubImage2D:Ce,texSubImage3D:fe,compressedTexSubImage2D:Ke,compressedTexSubImage3D:Ee,scissor:ce,viewport:pe,reset:de}}function d4(i,e,t,n,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new ve,c=new WeakMap,u=new Set,d,h=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,M){return m?new OffscreenCanvas(R,M):oa("canvas")}function _(R,M,X){let ae=1,J=ye(R);if((J.width>X||J.height>X)&&(ae=X/Math.max(J.width,J.height)),ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ce=Math.floor(ae*J.width),pe=Math.floor(ae*J.height);d===void 0&&(d=p(ce,pe));let te=M?p(ce,pe):d;return te.width=ce,te.height=pe,te.getContext("2d").drawImage(R,0,0,ce,pe),je("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ce+"x"+pe+")."),te}else return"data"in R&&je("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function w(R){return R.generateMipmaps}function y(R){i.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(R,M,X,ae,J,ce=!1){if(R!==null){if(i[R]!==void 0)return i[R];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;ae&&(pe=e.get("EXT_texture_norm16"),pe||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=M;if(M===i.RED&&(X===i.FLOAT&&(te=i.R32F),X===i.HALF_FLOAT&&(te=i.R16F),X===i.UNSIGNED_BYTE&&(te=i.R8),X===i.UNSIGNED_SHORT&&pe&&(te=pe.R16_EXT),X===i.SHORT&&pe&&(te=pe.R16_SNORM_EXT)),M===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.R8UI),X===i.UNSIGNED_SHORT&&(te=i.R16UI),X===i.UNSIGNED_INT&&(te=i.R32UI),X===i.BYTE&&(te=i.R8I),X===i.SHORT&&(te=i.R16I),X===i.INT&&(te=i.R32I)),M===i.RG&&(X===i.FLOAT&&(te=i.RG32F),X===i.HALF_FLOAT&&(te=i.RG16F),X===i.UNSIGNED_BYTE&&(te=i.RG8),X===i.UNSIGNED_SHORT&&pe&&(te=pe.RG16_EXT),X===i.SHORT&&pe&&(te=pe.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.RG8UI),X===i.UNSIGNED_SHORT&&(te=i.RG16UI),X===i.UNSIGNED_INT&&(te=i.RG32UI),X===i.BYTE&&(te=i.RG8I),X===i.SHORT&&(te=i.RG16I),X===i.INT&&(te=i.RG32I)),M===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.RGB8UI),X===i.UNSIGNED_SHORT&&(te=i.RGB16UI),X===i.UNSIGNED_INT&&(te=i.RGB32UI),X===i.BYTE&&(te=i.RGB8I),X===i.SHORT&&(te=i.RGB16I),X===i.INT&&(te=i.RGB32I)),M===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),X===i.UNSIGNED_INT&&(te=i.RGBA32UI),X===i.BYTE&&(te=i.RGBA8I),X===i.SHORT&&(te=i.RGBA16I),X===i.INT&&(te=i.RGBA32I)),M===i.RGB&&(X===i.UNSIGNED_SHORT&&pe&&(te=pe.RGB16_EXT),X===i.SHORT&&pe&&(te=pe.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),M===i.RGBA){let ne=ce?ns:ht.getTransfer(J);X===i.FLOAT&&(te=i.RGBA32F),X===i.HALF_FLOAT&&(te=i.RGBA16F),X===i.UNSIGNED_BYTE&&(te=ne===_t?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&pe&&(te=pe.RGBA16_EXT),X===i.SHORT&&pe&&(te=pe.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(R,M){let X;return R?M===null||M===ei||M===Cr?X=i.DEPTH24_STENCIL8:M===qn?X=i.DEPTH32F_STENCIL8:M===wa&&(X=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ei||M===Cr?X=i.DEPTH_COMPONENT24:M===qn?X=i.DEPTH_COMPONENT32F:M===wa&&(X=i.DEPTH_COMPONENT16),X}function S(R,M){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==qt&&R.minFilter!==cn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function z(R){let M=new WeakRef(R);n.get(R).__ref=M,g.add(M),x.register(R,M,M)}function T(R){let M=n.get(R).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function D(R){U(R.target)}function N(R){L(R.target)}function U(R){R.removeEventListener("dispose",D),T(R),I(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&u.delete(R)}function L(R){R.removeEventListener("dispose",N),T(R),B(R)}function b(){for(let R of g){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):U(M))}g.clear(),u.clear()}function I(R){let M=n.get(R);if(M.__webglInit===void 0)return;let X=R.source,ae=h.get(X);if(ae){let J=ae[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&E(R),Object.keys(ae).length===0&&h.delete(X)}n.remove(R)}function E(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let X=R.source,ae=h.get(X);delete ae[M.__cacheKey],s.memory.textures--}function B(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&U(X),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let ce=0;ce<M.__webglFramebuffer[J].length;ce++)i.deleteFramebuffer(M.__webglFramebuffer[J][ce]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ae=R.textures;for(let J=0,ce=ae.length;J<ce;J++){let pe=n.get(ae[J]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),s.memory.textures--),n.remove(ae[J])}n.remove(R)}let F=0;function k(){F=0}function q(){return F}function re(R){F=R}function ue(){let R=F;return R>=r.maxTextures&&je("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),F+=1,R}function Z(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function he(R,M){let X=n.get(R);if(R.isVideoTexture&&Ke(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let ae=R.image;if(ae===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(X,R,M);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+M)}function Le(R,M){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){Y(X,R,M);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+M)}function Ue(R,M){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){Y(X,R,M);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+M)}function Te(R,M){let X=n.get(R);if(R.version>0&&X.__version!==R.version){Q(X,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+M)}let Ve={[Zi]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[Qo]:i.MIRRORED_REPEAT},_e={[qt]:i.NEAREST,[p0]:i.NEAREST_MIPMAP_NEAREST,[Us]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Rl]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},me={[v0]:i.NEVER,[Yf]:i.ALWAYS,[y0]:i.LESS,[qf]:i.LEQUAL,[_0]:i.EQUAL,[Xf]:i.GEQUAL,[S0]:i.GREATER,[M0]:i.NOTEQUAL};function He(R,M){if(M.type===qn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===cn||M.magFilter===Rl||M.magFilter===Us||M.magFilter===Di||M.minFilter===cn||M.minFilter===Rl||M.minFilter===Us||M.minFilter===Di)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Ve[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ve[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ve[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,_e[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,_e[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,me[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===qt||M.minFilter!==Us&&M.minFilter!==Di||M.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function oe(R,M){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",D),z(M));let ae=M.source,J=h.get(ae);J===void 0&&(J={},h.set(ae,J));let ce=Z(M);if(ce!==R.__cacheKey){J[ce]===void 0&&(J[ce]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,X=!0),J[ce].usedTimes++;let pe=J[R.__cacheKey];pe!==void 0&&(J[R.__cacheKey].usedTimes--,pe.usedTimes===0&&E(M)),R.__cacheKey=ce,R.__webglTexture=J[ce].texture}return X}function V(R,M,X){return Math.floor(Math.floor(R/X)/M)}function ee(R,M,X,ae){let ce=R.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,X,ae,M.data);else{ce.sort((O,le)=>O.start-le.start);let pe=0;for(let O=1;O<ce.length;O++){let le=ce[pe],se=ce[O],be=le.start+le.count,Me=V(se.start,M.width,4),Ae=V(le.start,M.width,4);se.start<=be+1&&Me===Ae&&V(se.start+se.count-1,M.width,4)===Me?le.count=Math.max(le.count,se.start+se.count-le.start):(++pe,ce[pe]=se)}ce.length=pe+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let O=0,le=ce.length;O<le;O++){let se=ce[O],be=Math.floor(se.start/4),Me=Math.ceil(se.count/4),Ae=be%M.width,Ze=Math.floor(be/M.width),ot=Me,we=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Ze,ot,we,X,ae,M.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function Y(R,M,X){let ae=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ae=i.TEXTURE_3D);let J=oe(R,M),ce=M.source;t.bindTexture(ae,R.__webglTexture,i.TEXTURE0+X);let pe=n.get(ce);if(ce.version!==pe.__version||J===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let we=ht.getPrimaries(ht.workingColorSpace),Je=M.colorSpace===Fi?null:ht.getPrimaries(M.colorSpace),st=M.colorSpace===Fi||we===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ne=_(M.image,!1,r.maxTextureSize);ne=Ee(M,ne);let de=a.convert(M.format,M.colorSpace),O=a.convert(M.type),le=C(M.internalFormat,de,O,M.normalized,M.colorSpace,M.isVideoTexture);He(ae,M);let se,be=M.mipmaps,Me=M.isVideoTexture!==!0,Ae=pe.__version===void 0||J===!0,Ze=ce.dataReady,ot=S(M,ne);if(M.isDepthTexture)le=v(M.format===Ni,M.type),Ae&&(Me?t.texStorage2D(i.TEXTURE_2D,1,le,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,le,ne.width,ne.height,0,de,O,null));else if(M.isDataTexture)if(be.length>0){Me&&Ae&&t.texStorage2D(i.TEXTURE_2D,ot,le,be[0].width,be[0].height);for(let we=0,Je=be.length;we<Je;we++)se=be[we],Me?Ze&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,se.width,se.height,de,O,se.data):t.texImage2D(i.TEXTURE_2D,we,le,se.width,se.height,0,de,O,se.data);M.generateMipmaps=!1}else Me?(Ae&&t.texStorage2D(i.TEXTURE_2D,ot,le,ne.width,ne.height),Ze&&ee(M,ne,de,O)):t.texImage2D(i.TEXTURE_2D,0,le,ne.width,ne.height,0,de,O,ne.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Me&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,le,be[0].width,be[0].height,ne.depth);for(let we=0,Je=be.length;we<Je;we++)if(se=be[we],M.format!==ni)if(de!==null)if(Me){if(Ze)if(M.layerUpdates.size>0){let st=ec(se.width,se.height,M.format,M.type);for(let De of M.layerUpdates){let Mt=se.data.subarray(De*st/se.data.BYTES_PER_ELEMENT,(De+1)*st/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,De,se.width,se.height,1,de,Mt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,se.width,se.height,ne.depth,de,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,le,se.width,se.height,ne.depth,0,se.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,se.width,se.height,ne.depth,de,O,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,le,se.width,se.height,ne.depth,0,de,O,se.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Me&&Ae&&t.texStorage2D(i.TEXTURE_2D,ot,le,be[0].width,be[0].height);for(let we=0,Je=be.length;we<Je;we++)se=be[we],M.format!==ni?de!==null?Me?Ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,se.width,se.height,de,se.data):t.compressedTexImage2D(i.TEXTURE_2D,we,le,se.width,se.height,0,se.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Ze&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,se.width,se.height,de,O,se.data):t.texImage2D(i.TEXTURE_2D,we,le,se.width,se.height,0,de,O,se.data)}else if(M.isDataArrayTexture)if(Me){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,le,ne.width,ne.height,ne.depth),Ze)if(M.layerUpdates.size>0){let we=ec(ne.width,ne.height,M.format,M.type);for(let Je of M.layerUpdates){let st=ne.data.subarray(Je*we/ne.data.BYTES_PER_ELEMENT,(Je+1)*we/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,ne.width,ne.height,1,de,O,st)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,de,O,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,ne.width,ne.height,ne.depth,0,de,O,ne.data);else if(M.isData3DTexture)Me?(Ae&&t.texStorage3D(i.TEXTURE_3D,ot,le,ne.width,ne.height,ne.depth),Ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,de,O,ne.data)):t.texImage3D(i.TEXTURE_3D,0,le,ne.width,ne.height,ne.depth,0,de,O,ne.data);else if(M.isFramebufferTexture){if(Ae)if(Me)t.texStorage2D(i.TEXTURE_2D,ot,le,ne.width,ne.height);else{let we=ne.width,Je=ne.height;for(let st=0;st<ot;st++)t.texImage2D(i.TEXTURE_2D,st,le,we,Je,0,de,O,null),we>>=1,Je>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let we=i.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),ne.parentNode!==we){we.appendChild(ne),u.add(M),we.onpaint=Je=>{let st=Je.changedElements;for(let De of u)st.includes(De.image)&&(De.needsUpdate=!0)},we.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ne);else{let st=i.RGBA,De=i.RGBA,Mt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,st,De,Mt,ne)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(Me&&Ae){let we=ye(be[0]);t.texStorage2D(i.TEXTURE_2D,ot,le,we.width,we.height)}for(let we=0,Je=be.length;we<Je;we++)se=be[we],Me?Ze&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,de,O,se):t.texImage2D(i.TEXTURE_2D,we,le,de,O,se);M.generateMipmaps=!1}else if(Me){if(Ae){let we=ye(ne);t.texStorage2D(i.TEXTURE_2D,ot,le,we.width,we.height)}Ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,O,ne)}else t.texImage2D(i.TEXTURE_2D,0,le,de,O,ne);w(M)&&M.mipmapsAutoUpdate===!0&&y(ae),pe.__version=ce.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Q(R,M,X){if(M.image.length!==6)return;let ae=oe(R,M),J=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);let ce=n.get(J);if(J.version!==ce.__version||ae===!0){t.activeTexture(i.TEXTURE0+X);let pe=ht.getPrimaries(ht.workingColorSpace),te=M.colorSpace===Fi?null:ht.getPrimaries(M.colorSpace),ne=M.colorSpace===Fi||pe===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let de=M.isCompressedTexture||M.image[0].isCompressedTexture,O=M.image[0]&&M.image[0].isDataTexture,le=[];for(let De=0;De<6;De++)!de&&!O?le[De]=_(M.image[De],!0,r.maxCubemapSize):le[De]=O?M.image[De].image:M.image[De],le[De]=Ee(M,le[De]);let se=le[0],be=a.convert(M.format,M.colorSpace),Me=a.convert(M.type),Ae=C(M.internalFormat,be,Me,M.normalized,M.colorSpace),Ze=M.isVideoTexture!==!0,ot=ce.__version===void 0||ae===!0,we=J.dataReady,Je=S(M,se);He(i.TEXTURE_CUBE_MAP,M);let st;if(M.isDepthTexture){if(Ae=v(M.format===Ni,M.type),ot)if(Ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,se.width,se.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,se.width,se.height,0,be,Me,null)}else if(de){Ze&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Ae,se.width,se.height);for(let De=0;De<6;De++){st=le[De].mipmaps;for(let Mt=0;Mt<st.length;Mt++){let rn=st[Mt];M.format!==ni?be!==null?Ze?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt,0,0,rn.width,rn.height,be,rn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt,Ae,rn.width,rn.height,0,rn.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt,0,0,rn.width,rn.height,be,Me,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt,Ae,rn.width,rn.height,0,be,Me,rn.data)}}}else{if(st=M.mipmaps,Ze&&ot){st.length>0&&Je++;let De=ye(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Ae,De.width,De.height)}for(let De=0;De<6;De++)if(O){Ze?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,le[De].width,le[De].height,be,Me,le[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,le[De].width,le[De].height,0,be,Me,le[De].data);for(let Mt=0;Mt<st.length;Mt++){let Gi=st[Mt].image[De].image;Ze?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt+1,0,0,Gi.width,Gi.height,be,Me,Gi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt+1,Ae,Gi.width,Gi.height,0,be,Me,Gi.data)}}else{Ze?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,be,Me,le[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ae,be,Me,le[De]);for(let Mt=0;Mt<st.length;Mt++){let rn=st[Mt];Ze?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt+1,0,0,be,Me,rn.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Mt+1,Ae,be,Me,rn.image[De])}}}w(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ce.__version=J.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function j(R,M,X,ae,J,ce){let pe=a.convert(X.format,X.colorSpace),te=a.convert(X.type),ne=C(X.internalFormat,pe,te,X.normalized,X.colorSpace),de=n.get(M),O=n.get(X);if(O.__renderTarget=M,!de.__hasExternalTextures){let le=Math.max(1,M.width>>ce),se=Math.max(1,M.height>>ce);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,ce,ne,le,se,M.depth,0,pe,te,null):t.texImage2D(J,ce,ne,le,se,0,pe,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),fe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,J,O.__webglTexture,0,Ce(M)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,J,O.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(R,M,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let ae=M.depthTexture,J=ae&&ae.isDepthTexture?ae.type:null,ce=v(M.stencilBuffer,J),pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(M),ce,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(M),ce,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ce,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,R)}else{let ae=M.textures;for(let J=0;J<ae.length;J++){let ce=ae[J],pe=a.convert(ce.format,ce.colorSpace),te=a.convert(ce.type),ne=C(ce.internalFormat,pe,te,ce.normalized,ce.colorSpace);fe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(M),ne,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(M),ne,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ne,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(R,M,X){let ae=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(M.depthTexture);J.__renderTarget=M;let ce=ae?M.depthTexture.image[0]:M.depthTexture.image;(!J.__webglTexture||ce.width!==M.width||ce.height!==M.height)&&(ce.width=M.width,ce.height=M.height,M.depthTexture.needsUpdate=!0),ae?Te(M.depthTexture,0):he(M.depthTexture,0);let pe=J.__webglTexture,te=Ce(M),ne=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,de=M.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ri)fe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ne,pe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,de,ne,pe,0);else if(M.depthTexture.format===Ni)fe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ne,pe,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,de,ne,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(R){let M=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ae=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ae){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ae.removeEventListener("dispose",J)};ae.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=ae}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(X)for(let ae=0;ae<6;ae++)ge(M.__webglFramebuffer[ae],R,ae);else R.texture.mipmaps.length>0?ge(M.__webglFramebuffer[0],R,0):ge(M.__webglFramebuffer,R,0);else if(X){M.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ae]),M.__webglDepthbuffer[ae]===void 0)M.__webglDepthbuffer[ae]=i.createRenderbuffer(),Se(M.__webglDepthbuffer[ae],R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ce)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Se(M.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(R,M,X){let ae=n.get(R);M!==void 0&&j(ae.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Be(R)}function Oe(R){let M=R.texture,X=n.get(R),ae=n.get(M);R.addEventListener("dispose",N),z(R);let J=R.textures,ce=R.isWebGLCubeRenderTarget===!0,pe=J.length>1;if(pe||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=M.version,s.memory.textures++),ce){X.__webglFramebuffer=[];for(let te=0;te<6;te++)if(M.mipmaps.length>0){X.__webglFramebuffer[te]=[];for(let ne=0;ne<M.mipmaps.length;ne++)X.__webglFramebuffer[te][ne]=i.createFramebuffer()}else X.__webglFramebuffer[te]=i.createFramebuffer()}else{if(M.mipmaps.length>0){X.__webglFramebuffer=[];for(let te=0;te<M.mipmaps.length;te++)X.__webglFramebuffer[te]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(pe)for(let te=0,ne=J.length;te<ne;te++){let de=n.get(J[te]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),s.memory.textures++)}if(R.samples>0&&fe(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let te=0;te<J.length;te++){let ne=J[te];X.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[te]);let de=a.convert(ne.format,ne.colorSpace),O=a.convert(ne.type),le=C(ne.internalFormat,de,O,ne.normalized,ne.colorSpace,R.isXRRenderTarget===!0),se=Ce(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,le,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,X.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),He(i.TEXTURE_CUBE_MAP,M);for(let te=0;te<6;te++)if(M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)j(X.__webglFramebuffer[te][ne],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else j(X.__webglFramebuffer[te],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);w(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let te=0,ne=J.length;te<ne;te++){let de=J[te],O=n.get(de),le=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,O.__webglTexture),He(le,de),j(X.__webglFramebuffer,R,de,i.COLOR_ATTACHMENT0+te,le,0),w(de)&&y(le)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ae.__webglTexture),He(te,M),M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)j(X.__webglFramebuffer[ne],R,M,i.COLOR_ATTACHMENT0,te,ne);else j(X.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,te,0);w(M)?y(te):M.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Be(R)}function G(R){let M=R.textures;for(let X=0,ae=M.length;X<ae;X++){let J=M[X];if(w(J)&&J.mipmapsAutoUpdate===!0){let ce=P(R),pe=n.get(J).__webglTexture;t.bindTexture(ce,pe),y(ce),t.unbindTexture()}}}let Ge=[];function xe(R){if(R.samples>0){if(fe(R)===!1){let M=R.textures,X=R.width,ae=R.height,J=i.COLOR_BUFFER_BIT,ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(R),te=M.length>1;if(te)for(let de=0;de<M.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let de=0;de<M.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let O=n.get(M[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,X,ae,0,0,X,ae,J,i.NEAREST),l===!0&&(Ge.length=0,Ge.push(i.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ge.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let de=0;de<M.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let O=n.get(M[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ce(R){return Math.min(r.maxSamples,R.samples)}function fe(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ke(R){let M=s.render.frame;c.get(R)!==M&&(c.set(R,M),R.update())}function Ee(R,M){let X=R.colorSpace,ae=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==ts&&X!==Fi&&(ht.getTransfer(X)===_t?(ae!==ni||J!==Rn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",X)),M}function ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(f.width=R.naturalWidth||R.width,f.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(f.width=R.displayWidth,f.height=R.displayHeight):(f.width=R.width,f.height=R.height),f}this.allocateTextureUnit=ue,this.resetTextureUnits=k,this.getTextureUnits=q,this.setTextureUnits=re,this.setTexture2D=he,this.setTexture2DArray=Le,this.setTexture3D=Ue,this.setTextureCube=Te,this.rebindTextures=ze,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=j,this.useMultisampledRTT=fe,this.dispose=b}function h4(i,e){function t(n,r=Fi){let a,s=ht.getTransfer(r);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kf)return i.BYTE;if(n===zf)return i.SHORT;if(n===wa)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===Vf)return i.ALPHA;if(n===Wf)return i.RGB;if(n===ni)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===Nl)return i.RED_INTEGER;if(n===rr)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===Bs||n===Os||n===ks||n===zs)if(s===_t)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Bs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Os)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ks)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Bs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Os)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ks)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bl||n===Ol||n===kl||n===zl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Bl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Gl||n===Hl||n===Vl||n===Wl||n===ql||n===Gs||n===Xl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Gl||n===Hl)return s===_t?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Vl)return s===_t?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wl)return a.COMPRESSED_R11_EAC;if(n===ql)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Gs)return a.COMPRESSED_RG11_EAC;if(n===Xl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yl||n===Zl||n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===e1||n===t1||n===n1||n===i1||n===r1||n===a1||n===s1)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Yl)return s===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return s===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return s===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return s===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return s===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return s===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return s===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===e1)return s===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===t1)return s===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===n1)return s===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===i1)return s===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===r1)return s===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===a1)return s===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===s1)return s===_t?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===o1||n===l1||n===f1)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===o1)return s===_t?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===l1)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===f1)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===c1||n===u1||n===Hs||n===d1)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===c1)return a.COMPRESSED_RED_RGTC1_EXT;if(n===u1)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hs)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===d1)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var p4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m4=`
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

}`,fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pt({vertexShader:p4,fragmentShader:m4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cc=class extends ui{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",l=1,f=null,c=null,u=null,d=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new fc,p={},_=t.getContextAttributes(),w=null,y=null,P=[],C=[],v=new ve,S=null,z=null,T=new Bt;T.viewport=new Rt;let D=new Bt;D.viewport=new Rt;let N=[T,D],U=new Al,L=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let he=P[Z];return he===void 0&&(he=new ca,P[Z]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Z){let he=P[Z];return he===void 0&&(he=new ca,P[Z]=he),he.getGripSpace()},this.getHand=function(Z){let he=P[Z];return he===void 0&&(he=new ca,P[Z]=he),he.getHandSpace()};function I(Z){let he=C.indexOf(Z.inputSource);if(he===-1)return;let Le=P[he];Le!==void 0&&(Le.update(Z.inputSource,Z.frame,f||s),Le.dispatchEvent({type:Z.type,data:Z.inputSource}))}function E(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",E),r.removeEventListener("inputsourceschange",B);for(let Z=0;Z<P.length;Z++){let he=C[Z];he!==null&&(C[Z]=null,P[Z].disconnect(he))}L=null,b=null,m.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(w),h=null,d=null,u=null,r=null,y=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),z!==null){let Z=z.camera;Z.fov=z.fov,Z.zoom=z.zoom,Z.updateProjectionMatrix(),z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||s},this.setReferenceSpace=function(Z){f=Z},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",E),r.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Ue=null,Te=null;_.depth&&(Te=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=_.stencil?Ni:Ri,Ue=_.stencil?Cr:ei);let Ve={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(Ve),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Gt(d.textureWidth,d.textureHeight,{format:ni,type:Rn,depthTexture:new Fn(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Le={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(r,t,Le),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Gt(h.framebufferWidth,h.framebufferHeight,{format:ni,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),f=null,s=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(Z){for(let he=0;he<Z.removed.length;he++){let Le=Z.removed[he],Ue=C.indexOf(Le);Ue>=0&&(C[Ue]=null,P[Ue].disconnect(Le))}for(let he=0;he<Z.added.length;he++){let Le=Z.added[he],Ue=C.indexOf(Le);if(Ue===-1){for(let Ve=0;Ve<P.length;Ve++)if(Ve>=C.length){C.push(Le),Ue=Ve;break}else if(C[Ve]===null){C[Ve]=Le,Ue=Ve;break}if(Ue===-1)break}let Te=P[Ue];Te&&Te.connect(Le)}}function F(Z,he){he===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(he.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let he=Z.near,Le=Z.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(Le=m.depthFar)),U.near=D.near=T.near=he,U.far=D.far=T.far=Le,(L!==U.near||b!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,b=U.far),U.layers.mask=Z.layers.mask|6,T.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let Ue=Z.parent,Te=U.cameras;F(U,Ue);for(let Ve=0;Ve<Te.length;Ve++)F(Te[Ve],Ue);U.projectionMatrix.copy(T.projectionMatrix),U.projectionMatrixInverse.copy(T.projectionMatrixInverse),z===null&&Z.isPerspectiveCamera&&(z={camera:Z,fov:Z.fov,zoom:Z.zoom}),k(Z,U,Ue)};function k(Z,he,Le){Le===null?Z.matrix.copy(he.matrixWorld):(Z.matrix.copy(Le.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(he.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=tl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return p[Z]};let q=null;function re(Z,he){if(c=he.getViewerPose(f||s),g=he,c!==null){let Le=c.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let Ue=!1;Le.length!==U.cameras.length&&(U.cameras.length=0,Ue=!0);for(let me=0;me<Le.length;me++){let He=Le[me],oe=null;if(h!==null)oe=h.getViewport(He);else{let ee=u.getViewSubImage(d,He);oe=ee.viewport,me===0&&(e.setRenderTargetTextures(y,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(y))}let V=N[me];V===void 0&&(V=new Bt,V.layers.enable(me),V.viewport=new Rt,N[me]=V),V.matrix.fromArray(He.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(He.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(oe.x,oe.y,oe.width,oe.height),me===0&&(U.matrix.copy(V.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ue===!0&&U.cameras.push(V)}let Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let me=u.getDepthInformation(Le[0]);me&&me.isValid&&me.texture&&m.init(me,r.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let me=0;me<Le.length;me++){let He=Le[me].camera;if(He){let oe=p[He];oe||(oe=new gs,p[He]=oe);let V=u.getCameraImage(He);oe.sourceTexture=V}}}}for(let Le=0;Le<P.length;Le++){let Ue=C[Le],Te=P[Le];Ue!==null&&Te!==void 0&&Te.update(Ue,he,f||s)}q&&q(Z,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),g=null}let ue=new sd;ue.setAnimationLoop(re),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}},g4=new vt,gd=new it;gd.set(-1,0,0,0,1,0,0,0,1);function x4(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,$f(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,w,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(m,p):p.isMeshLambertMaterial?(a(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(m,p),u(m,p)):p.isMeshPhongMaterial?(a(m,p),c(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,y)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),x(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,w):p.isSpriteMaterial?f(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),w=_.envMap,y=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(g4.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function v4(i,e,t,n){let r={},a={};function s(_,w){let y=w.program;n.uniformBlockBinding(_,y,r[_.id])}function o(_,w){let y=r[_.id];y===void 0&&(g(_),y=l(_),r[_.id]=y,_.addEventListener("dispose",m));let P=w.program;n.updateUBOMapping(_,P);let C=e.render.frame;a[_.id]!==C&&(f(_),a[_.id]=C)}function l(_){let w=i.createBuffer(),y=_.__size,P=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,P),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function f(_){let w=r[_.id],y=_.uniforms,P=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let C=0,v=y.length;C<v;C++){let S=y[C];if(Array.isArray(S))for(let z=0,T=S.length;z<T;z++)c(S[z],C,z,P);else c(S,C,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(_,w,y,P){if(d(_,w,y,P)===!0){let C=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let z=0;z<v.length;z++){let T=v[z],D=x(T,!0);u(T,_.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,_.__data)}}function u(_,w,y){typeof _=="number"||typeof _=="boolean"?w[y]=_:_.isMatrix3?(w[y]=_.elements[0],w[y+1]=_.elements[1],w[y+2]=_.elements[2],w[y+3]=0,w[y+4]=_.elements[3],w[y+5]=_.elements[4],w[y+6]=_.elements[5],w[y+7]=0,w[y+8]=_.elements[6],w[y+9]=_.elements[7],w[y+10]=_.elements[8],w[y+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-y),y):_.toArray(w,y)}function d(_,w,y,P){let C=_.value,v=w+"_"+y;if(Array.isArray(C)){P[v]===void 0&&(P[v]=[]);let S=P[v],z=!1;for(let T=0;T<C.length;T++)h(C[T],S,T)===!0&&(z=!0);return z}return h(C,P,v)}function h(_,w,y){if(w[y]===void 0)return typeof _=="number"||typeof _=="boolean"?w[y]=_:ArrayBuffer.isView(_)?w[y]=_.slice():w[y]=_.clone(),!0;{let P=w[y];if(typeof _=="number"||typeof _=="boolean"){if(P!==_)return w[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(P.equals(_)===!1)return P.copy(_),!0}}return!1}function g(_){let w=_.uniforms,y=0,P=16;for(let v=0,S=w.length;v<S;v++){let z=Array.isArray(w[v])?w[v]:[w[v]];for(let T=0,D=z.length;T<D;T++){let N=z[T],U=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(w[v])||Array.isArray(N.value),b=y;for(let E=0,B=U.length;E<B;E++){let F=U[E],k=x(F,L),q=y%P,re=q%k.boundary,ue=q+re;y+=re,ue!==0&&P-ue<k.storage&&(y+=P-ue),E===0&&(b=y),y+=k.storage}let I=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new I((y-b)/Float32Array.BYTES_PER_ELEMENT),N.__offset=b}}let C=y%P;return C>0&&(y+=P-C),_.__size=y,_.__cache={},this}function x(_,w){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):je("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let w=_.target;w.removeEventListener("dispose",m),i.deleteBuffer(r[w.id]),delete r[w.id],delete a[w.id]}function p(){for(let _ in r)i.deleteBuffer(r[_]);r={},a={}}return{bind:s,update:o,dispose:p}}var y4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function _4(){return gi===null&&(gi=new cs(y4,16,16,rr,ti),gi.name="DFG_LUT",gi.minFilter=cn,gi.magFilter=cn,gi.wrapS=fi,gi.wrapT=fi,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Xn=class{constructor(e={}){let{canvas:t=b0(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:f=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Rn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=s;let x=h,m=new Set([Ul,Fl,Nl]),p=new Set([Rn,ei,wa,Cr,Il,Ll]),_=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},P=null,C=null,v=[],S=[],z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,N=null,U=null,L=null,b=null;this._outputColorSpace=Wt;let I=0,E=0,B=null,F=-1,k=null,q=new Rt,re=new Rt,ue=null,Z=new $e(0),he=0,Le=t.width,Ue=t.height,Te=1,Ve=null,_e=null,me=new Rt(0,0,Le,Ue),He=new Rt(0,0,Le,Ue),oe=!1,V=new Ki,ee=new al,Y=!1,Q=!1,j=new vt,Se=new H,ge=new Rt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function Oe(){return B===null?Te:1}let G=n;function Ge(A,W){return t.getContext(A,W)}let xe,Ce,fe,Ke,Ee,ye,R,M,X,ae,J,ce,pe,te,ne,de,O,le,se,be,Me,Ae,Ze;try{let A={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:f,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",De,!1),G===null){let W="webgl2";if(G=Ge(W,A),G===null)throw Ge(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(A){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",De,!1),tt("WebGLRenderer: "+A.message),A}function ot(){xe=new Im(G),xe.init(),Me=new h4(G,xe),Ce=new _m(G,xe,e,Me),fe=new u4(G,xe),Ce.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),U=G.createFramebuffer(),L=G.createFramebuffer(),b=G.createFramebuffer(),Ke=new Nm(G),Ee=new $6,ye=new d4(G,xe,fe,Ee,Ce,Me,Ke),R=new Pm(T),M=new U2(G),Ae=new vm(G,M),X=new Lm(G,M,Ke,Ae),ae=new Um(G,X,M,Ae,Ke),le=new Fm(G,Ce,ye),ne=new Sm(Ee),J=new K6(T,R,xe,Ce,Ae,ne),ce=new x4(T,Ee),pe=new Q6,te=new a4(xe),O=new xm(T,R,fe,ae,g,l),de=new c4(T,ae,Ce),Ze=new v4(G,Ke,Ce,fe),se=new ym(G,xe,Ke),be=new Dm(G,xe,Ke),Ke.programs=J.programs,T.capabilities=Ce,T.extensions=xe,T.properties=Ee,T.renderLists=pe,T.shadowMap=de,T.state=fe,T.info=Ke}x!==Rn&&(z=new Om(x,t.width,t.height,o,r,a));let we=new cc(T,G);this.xr=we,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=xe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(A){A!==void 0&&(Te=A,this.setSize(Le,Ue,!1))},this.getSize=function(A){return A.set(Le,Ue)},this.setSize=function(A,W,ie=!0){if(we.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=A,Ue=W,t.width=Math.floor(A*Te),t.height=Math.floor(W*Te),ie===!0&&(t.style.width=A+"px",t.style.height=W+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(Le*Te,Ue*Te).floor()},this.setDrawingBufferSize=function(A,W,ie){Le=A,Ue=W,Te=ie,t.width=Math.floor(A*ie),t.height=Math.floor(W*ie),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(x===Rn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(me)},this.setViewport=function(A,W,ie,K){A.isVector4?me.set(A.x,A.y,A.z,A.w):me.set(A,W,ie,K),fe.viewport(q.copy(me).multiplyScalar(Oe()).round())},this.getScissor=function(A){return A.copy(He)},this.setScissor=function(A,W,ie,K){A.isVector4?He.set(A.x,A.y,A.z,A.w):He.set(A,W,ie,K),fe.scissor(re.copy(He).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(A){fe.setScissorTest(oe=A)},this.setOpaqueSort=function(A){Ve=A},this.setTransparentSort=function(A){_e=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,ie=!0){let K=0;if(A){let $=!1;if(B!==null){let Pe=B.texture.format;$=m.has(Pe)}if($){let Pe=B.texture.type,We=p.has(Pe),Re=O.getClearColor(),Fe=O.getClearAlpha(),Ye=Re.r,rt=Re.g,ut=Re.b;We?(_[0]=Ye,_[1]=rt,_[2]=ut,_[3]=Fe,G.clearBufferuiv(G.COLOR,0,_)):(w[0]=Ye,w[1]=rt,w[2]=ut,w[3]=Fe,G.clearBufferiv(G.COLOR,0,w))}else K|=G.COLOR_BUFFER_BIT}W&&(K|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(K|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&G.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",De,!1),O.dispose(),pe.dispose(),te.dispose(),ye.dispose(),Ee.dispose(),R.dispose(),ae.dispose(),X.dispose(),Ae.dispose(),Ze.dispose(),J.dispose(),we.dispose(),we.removeEventListener("sessionstart",Zc),we.removeEventListener("sessionend",Jc),hr.stop()};function Je(A){A.preventDefault(),is("WebGLRenderer: Context Lost."),D=!0}function st(){is("WebGLRenderer: Context Restored."),D=!1;let A=Ke.autoReset,W=de.enabled,ie=de.autoUpdate,K=de.needsUpdate,$=de.type;ot(),Ke.autoReset=A,de.enabled=W,de.autoUpdate=ie,de.needsUpdate=K,de.type=$}function De(A){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Mt(A){let W=A.target;W.removeEventListener("dispose",Mt),rn(W)}function rn(A){Gi(A),Ee.remove(A)}function Gi(A){let W=Ee.get(A).programs;W!==void 0&&(W.forEach(function(ie){J.releaseProgram(ie)}),A.isShaderMaterial&&J.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,ie,K,$,Pe){W===null&&(W=Be);let We=$.isMesh&&$.matrixWorld.determinantAffine()<0,Re=yh(A,W,ie,K,$);fe.setMaterial(K,We);let Fe=ie.index,Ye=1;if(K.wireframe===!0){if(Fe=X.getWireframeAttribute(ie),Fe===void 0)return;Ye=2}let rt=ie.drawRange,ut=ie.attributes.position,qe=rt.start*Ye,dt=(rt.start+rt.count)*Ye;Pe!==null&&(qe=Math.max(qe,Pe.start*Ye),dt=Math.min(dt,(Pe.start+Pe.count)*Ye)),Fe!==null?(qe=Math.max(qe,0),dt=Math.min(dt,Fe.count)):ut!=null&&(qe=Math.max(qe,0),dt=Math.min(dt,ut.count));let $t=dt-qe;if($t<0||$t===1/0)return;Ae.setup($,K,Re,ie,Fe);let Et,Ct=se;if(Fe!==null&&(Et=M.get(Fe),Ct=be,Ct.setIndex(Et)),$.isMesh)K.wireframe===!0?(fe.setLineWidth(K.wireframeLinewidth*Oe()),Ct.setMode(G.LINES)):Ct.setMode(G.TRIANGLES);else if($.isLine){let pn=K.linewidth;pn===void 0&&(pn=1),fe.setLineWidth(pn*Oe()),$.isLineSegments?Ct.setMode(G.LINES):$.isLineLoop?Ct.setMode(G.LINE_LOOP):Ct.setMode(G.LINE_STRIP)}else $.isPoints?Ct.setMode(G.POINTS):$.isSprite&&Ct.setMode(G.TRIANGLES);if($.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Ct.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let pn=$._multiDrawStarts,Xe=$._multiDrawCounts,Mn=$._multiDrawCount,xt=Fe?M.get(Fe).bytesPerElement:1,pr=Ee.get(K).currentProgram.getUniforms();for(let mn=0;mn<Mn;mn++)pr.setValue(G,"_gl_DrawID",mn),Ct.render(pn[mn]/xt,Xe[mn])}else if($.isInstancedMesh)Ct.renderInstances(qe,$t,$.count);else if(ie.isInstancedBufferGeometry){let pn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Xe=Math.min(ie.instanceCount,pn);Ct.renderInstances(qe,$t,Xe)}else Ct.render(qe,$t)};function Yc(A,W,ie,K){N!==null&&A.isNodeMaterial&&N.setObject(K,A),Y===!0&&ne.setState(A,ie,!1),A.transparent===!0&&A.side===Ft&&A.forceSinglePass===!1?(A.side=Yt,A.needsUpdate=!0,ka(A,W,K),A.side=ir,A.needsUpdate=!0,ka(A,W,K),A.side=Ft):ka(A,W,K)}this.compile=function(A,W,ie=null){ie===null&&(ie=A),N!==null&&N.renderStart(A,W,ie),C=te.get(ie),C.init(W),S.push(C),ie.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(C.pushLight($),$.castShadow&&C.pushShadow($))}),A!==ie&&A.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(C.pushLight($),$.castShadow&&C.pushShadow($))}),C.setupLights(),N!==null&&N.updateLights(C.state.lightsArray),Q=this.localClippingEnabled,Y=ne.init(this.clippingPlanes,Q),Y===!0&&ne.setGlobalState(this.clippingPlanes,W),N!==null&&de.render(C.state.shadowsArray,ie,W);let K=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Pe=$.material;if(Pe)if(Array.isArray(Pe))for(let We=0;We<Pe.length;We++){let Re=Pe[We];Yc(Re,ie,W,$),K.add(Re)}else Yc(Pe,ie,W,$),K.add(Pe)}),C=S.pop(),N!==null&&N.renderEnd(),K},this.compileAsync=function(A,W,ie=null){let K=this.compile(A,W,ie);return new Promise($=>{function Pe(){if(K.forEach(function(We){let Fe=Ee.get(We).currentProgram;(Fe===void 0||Fe.isReady())&&K.delete(We)}),K.size===0){$(A);return}setTimeout(Pe,10)}xe.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let B1=null;function xh(A){B1&&B1(A)}function Zc(){hr.stop()}function Jc(){hr.start()}let hr=new sd;hr.setAnimationLoop(xh),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(A){B1=A,we.setAnimationLoop(A),A===null?hr.stop():hr.start()},we.addEventListener("sessionstart",Zc),we.addEventListener("sessionend",Jc),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(A,W);let ie=we.enabled===!0&&we.isPresenting===!0,K=z!==null&&(B===null||ie)&&z.begin(T,B);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(W),W=we.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,W,B),C=te.get(A,S.length),C.init(W),C.state.textureUnits=ye.getTextureUnits(),S.push(C),j.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ee.setFromArrayCamera(W):V.setFromProjectionMatrix(j,Wn,W.reversedDepth),Q=this.localClippingEnabled,Y=ne.init(this.clippingPlanes,Q),P=pe.get(A,v.length),P.init(),v.push(P),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let We=T.xr.getDepthSensingMesh();We!==null&&O1(We,W,-1/0,T.sortObjects)}O1(A,W,0,T.sortObjects),P.finish(),N!==null&&N.updateLights(C.state.lightsArray),T.sortObjects===!0&&P.sort(Ve,_e),ze=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,ze&&O.addToRenderList(P,A),this.info.autoReset===!0&&this.info.reset(),Y===!0&&ne.beginShadows();let $=C.state.shadowsArray;if(de.render($,A,W),Y===!0&&ne.endShadows(),(K&&z.hasRenderPass())===!1){let We=P.opaque,Re=P.transmissive;if(C.setupLights(),W.isArrayCamera){let Fe=W.cameras;if(Re.length>0)for(let Ye=0,rt=Fe.length;Ye<rt;Ye++){let ut=Fe[Ye];$c(We,Re,A,ut)}ze&&O.render(A);for(let Ye=0,rt=Fe.length;Ye<rt;Ye++){let ut=Fe[Ye];Kc(P,A,ut,ut.viewport)}}else Re.length>0&&$c(We,Re,A,W),ze&&O.render(A),Kc(P,A,W)}B!==null&&E===0&&(ye.updateMultisampleRenderTarget(B),ye.updateRenderTargetMipmap(B)),K&&z.end(T),A.isScene===!0&&A.onAfterRender(T,A,W),Ae.resetDefaultState(),F=-1,k=null,S.pop(),S.length>0?(C=S[S.length-1],ye.setTextureUnits(C.state.textureUnits),Y===!0&&ne.setGlobalState(T.clippingPlanes,C.state.camera)):C=null,v.pop(),v.length>0?P=v[v.length-1]:P=null,N!==null&&N.renderEnd()};function O1(A,W,ie,K){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)C.pushLight(A),A.castShadow&&C.pushShadow(A);else if(A.isSprite){let We=W.isArrayCamera?ee:V;if(!A.frustumCulled||A.intersectsFrustum(We)){K&&ge.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);let Re=ae.update(A),Fe=A.material;Fe.visible&&P.push(A,Re,Fe,ie,ge.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let We=W.isArrayCamera?ee:V;if(!A.frustumCulled||A.intersectsFrustum(We)){let Re=ae.update(A),Fe=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ge.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ge.copy(Re.boundingSphere.center)),ge.applyMatrix4(A.matrixWorld).applyMatrix4(j)),Array.isArray(Fe)){let Ye=Re.groups;for(let rt=0,ut=Ye.length;rt<ut;rt++){let qe=Ye[rt],dt=Fe[qe.materialIndex];dt&&dt.visible&&P.push(A,Re,dt,ie,ge.z,qe,W)}}else Fe.visible&&P.push(A,Re,Fe,ie,ge.z,null,W)}}}let Pe=A.children;for(let We=0,Re=Pe.length;We<Re;We++)O1(Pe[We],W,ie,K)}function Kc(A,W,ie,K){let{opaque:$,transmissive:Pe,transparent:We}=A;C.setupLightsView(ie),Y===!0&&ne.setGlobalState(T.clippingPlanes,ie),K&&fe.viewport(q.copy(K)),$.length>0&&so($,W,ie),Pe.length>0&&so(Pe,W,ie),We.length>0&&so(We,W,ie),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function $c(A,W,ie,K){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[K.id]===void 0){let qe=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[K.id]=new Gt(1,1,{generateMipmaps:!0,type:qe?ti:Rn,minFilter:Di,samples:Math.max(4,Ce.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Pe=C.state.transmissionRenderTarget[K.id],We=K.viewport||q;Pe.setSize(We.z*T.transmissionResolutionScale,We.w*T.transmissionResolutionScale);let Re=T.getRenderTarget(),Fe=T.getActiveCubeFace(),Ye=T.getActiveMipmapLevel();T.setRenderTarget(Pe),T.getClearColor(Z),he=T.getClearAlpha(),he<1&&T.setClearColor(16777215,.5),T.clear(),ze&&O.render(ie);let rt=T.toneMapping;T.toneMapping=mi;let ut=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),C.setupLightsView(K),Y===!0&&ne.setGlobalState(T.clippingPlanes,K),so(A,ie,K),ye.updateMultisampleRenderTarget(Pe),ye.updateRenderTargetMipmap(Pe),xe.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let dt=0,$t=W.length;dt<$t;dt++){let Et=W[dt],{object:Ct,geometry:pn,material:Xe,group:Mn}=Et;if(Xe.side===Ft&&Ct.layers.test(K.layers)){let xt=Xe.side;Xe.side=Yt,Xe.needsUpdate=!0,jc(Ct,ie,K,pn,Xe,Mn),Xe.side=xt,Xe.needsUpdate=!0,qe=!0}}qe===!0&&(ye.updateMultisampleRenderTarget(Pe),ye.updateRenderTargetMipmap(Pe))}T.setRenderTarget(Re,Fe,Ye),T.setClearColor(Z,he),ut!==void 0&&(K.viewport=ut),T.toneMapping=rt}function so(A,W,ie){let K=W.isScene===!0?W.overrideMaterial:null;for(let $=0,Pe=A.length;$<Pe;$++){let We=A[$],{object:Re,geometry:Fe,group:Ye}=We,rt=We.material;rt.allowOverride===!0&&K!==null&&(rt=K),Re.layers.test(ie.layers)&&jc(Re,W,ie,Fe,rt,Ye)}}function jc(A,W,ie,K,$,Pe){N!==null&&$.isNodeMaterial&&N.setObject(A,$),A.onBeforeRender(T,W,ie,K,$,Pe),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(T,W,ie,K,A,Pe),$.transparent===!0&&$.side===Ft&&$.forceSinglePass===!1?($.side=Yt,$.needsUpdate=!0,T.renderBufferDirect(ie,W,K,$,A,Pe),$.side=ir,$.needsUpdate=!0,T.renderBufferDirect(ie,W,K,$,A,Pe),$.side=Ft):T.renderBufferDirect(ie,W,K,$,A,Pe),A.onAfterRender(T,W,ie,K,$,Pe)}function Qc(A){let W=0;for(let ie of A)ie.texture!==null&&W++;return W}function ka(A,W,ie){W.isScene!==!0&&(W=Be);let K=Ee.get(A),$=C.state.lights,Pe=C.state.shadowsArray,We=$.state.version,Re=J.getParameters(A,$.state,Pe,W,ie,C.state.lightProbeGridArray),Fe=J.getProgramCacheKey(Re),Ye=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,K.fog=W.fog;let rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=R.get(A.envMap||K.environment,rt),K.envMapRotation=K.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Ye===void 0&&(A.addEventListener("dispose",Mt),Ye=new Map,K.programs=Ye,K.programVariants=new Map);let ut=Ye.get(Fe);if(ut!==void 0){if(K.currentProgram===ut&&K.lightsStateVersion===We)return tu(A,Re),ut}else Re.uniforms=J.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,ie,Re),A.onBeforeCompile(Re,T),ut=J.acquireProgram(Re,Fe),Ye.set(Fe,ut),K.uniforms=Re.uniforms;let qe=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qe.clippingPlanes=ne.uniform),tu(A,Re),K.needsLights=Sh(A),K.lightsStateVersion=We,K.needsLights&&(qe.ambientLightColor.value=$.state.ambient,qe.lightProbe.value=$.state.probe,qe.sunLights.value=$.state.sun,qe.sunLightShadows.value=$.state.sunShadow,qe.directionalLights.value=$.state.directional,qe.directionalLightShadows.value=$.state.directionalShadow,qe.spotLights.value=$.state.spot,qe.spotLightShadows.value=$.state.spotShadow,qe.rectAreaLights.value=$.state.rectArea,qe.ltc_1.value=$.state.rectAreaLTC1,qe.ltc_2.value=$.state.rectAreaLTC2,qe.pointLights.value=$.state.point,qe.pointLightShadows.value=$.state.pointShadow,qe.hemisphereLights.value=$.state.hemi,qe.sunShadowMatrix.value=$.state.sunShadowMatrix,qe.sunShadowCascade.value=$.state.sunShadowCascade,qe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,qe.spotLightMatrix.value=$.state.spotLightMatrix,qe.spotLightMap.value=$.state.spotLightMap,qe.pointShadowMatrix.value=$.state.pointShadowMatrix),K.numLightProbeGrids=Qc(C.state.lightProbeGridArray),K.currentProgram=ut,K.uniformsList=null,ut}function vh(A,W,ie,K,$){let Pe=Ee.get(A),We=Pe.currentProgram.id+","+K+","+$,Re=Pe.programVariants.get(We);return Re===void 0?(Re=ka(A,W,ie),Pe.programVariants.set(We,Re)):(Pe.currentProgram=Re,Pe.uniformsList=null,Pe.outputColorSpace=K,Pe.toneMapping=$),Re}function eu(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=Aa.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function tu(A,W){let ie=Ee.get(A);ie.outputColorSpace=W.outputColorSpace,ie.batching=W.batching,ie.batchingColor=W.batchingColor,ie.instancing=W.instancing,ie.instancingColor=W.instancingColor,ie.instancingMorph=W.instancingMorph,ie.skinning=W.skinning,ie.morphTargets=W.morphTargets,ie.morphNormals=W.morphNormals,ie.morphColors=W.morphColors,ie.morphTargetsCount=W.morphTargetsCount,ie.numClippingPlanes=W.numClippingPlanes,ie.numIntersection=W.numClipIntersection,ie.vertexAlphas=W.vertexAlphas,ie.vertexTangents=W.vertexTangents,ie.toneMapping=W.toneMapping}function yh(A,W,ie,K,$){W.isScene!==!0&&(W=Be),ye.resetTextureUnits();let Pe=W.fog,We=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?W.environment:null,Re=B===null?T.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ht.workingColorSpace,Fe=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ye=R.get(K.envMap||We,Fe),rt=K.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,ut=!!ie.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),qe=!!ie.morphAttributes.position,dt=!!ie.morphAttributes.normal,$t=!!ie.morphAttributes.color,Et=mi;K.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Et=T.toneMapping);let Ct=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,pn=Ct!==void 0?Ct.length:0,Xe=Ee.get(K),Mn=C.state.lights;if(Y===!0&&(Q===!0||A!==k)){let Ot=A===k&&K.id===F;ne.setState(K,A,Ot)}let xt=!1,pr=!1;K.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Mn.state.version||$.isBatchedMesh&&Xe.batching===!1||!$.isBatchedMesh&&Xe.batching===!0||$.isBatchedMesh&&Xe.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Xe.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Xe.instancing===!1||!$.isInstancedMesh&&Xe.instancing===!0||$.isSkinnedMesh&&Xe.skinning===!1||!$.isSkinnedMesh&&Xe.skinning===!0||$.isInstancedMesh&&Xe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Xe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Xe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Xe.instancingMorph===!1&&$.morphTexture!==null||Xe.envMap!==Ye||K.fog===!0&&Xe.fog!==Pe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ne.numPlanes||Xe.numIntersection!==ne.numIntersection)||Xe.vertexAlphas!==rt||Xe.vertexTangents!==ut||Xe.morphTargets!==qe||Xe.morphNormals!==dt||Xe.morphColors!==$t||Xe.morphTargetsCount!==pn||Xe.numLightProbeGrids!==Qc(C.state.lightProbeGridArray)?xt=!0:(Xe.outputColorSpace!==Re||Xe.toneMapping!==Et)&&(pr=!0):(xt=!0,Xe.__version=K.version);let mn=Xe.currentProgram;(xt===!0||pr===!0)&&(mn=pr===!0?vh(K,W,$,Re,Et):ka(K,W,$),N&&K.isNodeMaterial&&N.onUpdateProgram(K,mn,Xe));let oo=!1,Hi=!1,mr=!1,gt=mn.getUniforms(),fn=Xe.uniforms;if(fe.useProgram(mn.program)&&(oo=!0,Hi=!0,mr=!0),K.id!==F&&(F=K.id,Hi=!0),oo||k!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),gt.setValue(G,"projectionMatrix",A.projectionMatrix),gt.setValue(G,"viewMatrix",A.matrixWorldInverse);let an=gt.map.cameraPosition;an!==void 0&&an.setValue(G,Se.setFromMatrixPosition(A.matrixWorld)),Ce.logarithmicDepthBuffer&&gt.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&gt.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,Hi=!0,mr=!0)}if(Xe.needsLights&&(Mn.state.sunShadowMap.length>0&&gt.setValue(G,"sunShadowMap",Mn.state.sunShadowMap,ye),Mn.state.directionalShadowMap.length>0&&gt.setValue(G,"directionalShadowMap",Mn.state.directionalShadowMap,ye),Mn.state.spotShadowMap.length>0&&gt.setValue(G,"spotShadowMap",Mn.state.spotShadowMap,ye),Mn.state.pointShadowMap.length>0&&gt.setValue(G,"pointShadowMap",Mn.state.pointShadowMap,ye)),$.isSkinnedMesh){gt.setOptional(G,$,"bindMatrix"),gt.setOptional(G,$,"bindMatrixInverse");let Ot=$.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),gt.setValue(G,"boneTexture",Ot.boneTexture,ye))}$.isBatchedMesh&&(gt.setOptional(G,$,"batchingTexture"),gt.setValue(G,"batchingTexture",$._matricesTexture,ye),gt.setOptional(G,$,"batchingIdTexture"),gt.setValue(G,"batchingIdTexture",$._indirectTexture,ye),gt.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&gt.setValue(G,"batchingColorTexture",$._colorsTexture,ye));let Jn=ie.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&le.update($,ie,mn),(Hi||Xe.receiveShadow!==$.receiveShadow)&&(Xe.receiveShadow=$.receiveShadow,gt.setValue(G,"receiveShadow",$.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&W.environment!==null&&(fn.envMapIntensity.value=W.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=_4()),Hi){if(gt.setValue(G,"toneMappingExposure",T.toneMappingExposure),Xe.needsLights&&_h(fn,mr),Pe&&K.fog===!0&&ce.refreshFogUniforms(fn,Pe),ce.refreshMaterialUniforms(fn,K,Te,Ue,C.state.transmissionRenderTarget[A.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let Ot=y,an=0;for(let Mi of C.state.lightProbeGridArray)Mi.texture!==null&&(Ot.textures[an]=Mi.texture,Ot.min[an]=Mi.boundingBox.min,Ot.max[an]=Mi.boundingBox.max,Ot.resolution[an]=Mi.resolution,an++);for(let Mi in Ot)Ot[Mi].length=an;fn.probesSH.value=Ot.textures,fn.probesMin.value=Ot.min,fn.probesMax.value=Ot.max,fn.probesResolution.value=Ot.resolution}Aa.upload(G,eu(Xe),fn,ye)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Aa.upload(G,eu(Xe),fn,ye),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&gt.setValue(G,"center",$.center),gt.setValue(G,"modelViewMatrix",$.modelViewMatrix),gt.setValue(G,"normalMatrix",$.normalMatrix),gt.setValue(G,"modelMatrix",$.matrixWorld),K.uniformsGroups!==void 0){let Ot=K.uniformsGroups;for(let an=0,Mi=Ot.length;an<Mi;an++){let iu=Ot[an];Ze.update(iu,mn),Ze.bind(iu,mn)}}return mn}function _h(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function Sh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(A,W,ie){let K=Ee.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ee.get(A.texture).__webglTexture=W,Ee.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ie,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let ie=Ee.get(A);ie.__webglFramebuffer=W,ie.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,ie=0){B=A,I=W,E=ie;let K=null,$=!1,Pe=!1;if(A){let Re=Ee.get(A);if(Re.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(G.FRAMEBUFFER,Re.__webglFramebuffer),q.copy(A.viewport),re.copy(A.scissor),ue=A.scissorTest,fe.viewport(q),fe.scissor(re),fe.setScissorTest(ue),F=-1;return}else if(Re.__webglFramebuffer===void 0)ye.setupRenderTarget(A);else if(Re.__hasExternalTextures)ye.rebindTextures(A,Ee.get(A.texture).__webglTexture,Ee.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let rt=A.depthTexture;if(Re.__boundDepthTexture!==rt){if(rt!==null&&Ee.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(A)}}let Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Pe=!0);let Ye=Ee.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[W])?K=Ye[W][ie]:K=Ye[W],$=!0):A.samples>0&&ye.useMultisampledRTT(A)===!1?K=Ee.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?K=Ye[ie]:K=Ye,q.copy(A.viewport),re.copy(A.scissor),ue=A.scissorTest}else q.copy(me).multiplyScalar(Te).floor(),re.copy(He).multiplyScalar(Te).floor(),ue=oe;if(ie!==0&&(K=U),fe.bindFramebuffer(G.FRAMEBUFFER,K)&&fe.drawBuffers(A,K),fe.viewport(q),fe.scissor(re),fe.setScissorTest(ue),$){let Re=Ee.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,Re.__webglTexture,ie)}else if(Pe){let Re=W;for(let Fe=0;Fe<A.textures.length;Fe++){let Ye=Ee.get(A.textures[Fe]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Fe,Ye.__webglTexture,ie,Re)}}else if(A!==null&&ie!==0){let Re=Ee.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Re.__webglTexture,ie)}F=-1};function nu(A){let W=Ee.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=Ce.textureFormatReadable(A.format),W.__typeReadable=Ce.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,ie,K,$,Pe,We,Re=0){if(!(A&&A.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(Fe=Fe[We],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){fe.bindFramebuffer(G.FRAMEBUFFER,Fe);try{let Ye=A.textures[Re],rt=Ye.format,ut=Ye.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Re);let qe=nu(Ye);if(qe.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-K&&ie>=0&&ie<=A.height-$&&G.readPixels(W,ie,K,$,Me.convert(rt),Me.convert(ut),Pe)}finally{let Ye=B!==null?Ee.get(B).__webglFramebuffer:null;fe.bindFramebuffer(G.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(A,W,ie,K,$,Pe,We,Re=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(Fe=Fe[We],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(W>=0&&W<=A.width-K&&ie>=0&&ie<=A.height-$){fe.bindFramebuffer(G.FRAMEBUFFER,Fe);let Ye=A.textures[Re],rt=Ye.format,ut=Ye.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Re);let qe=nu(Ye);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,dt),G.bufferData(G.PIXEL_PACK_BUFFER,Pe.byteLength,G.STREAM_READ),G.readPixels(W,ie,K,$,Me.convert(rt),Me.convert(ut),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let $t=B!==null?Ee.get(B).__webglFramebuffer:null;fe.bindFramebuffer(G.FRAMEBUFFER,$t);let Et=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await T0(G,Et,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,dt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Pe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(dt),G.deleteSync(Et),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,ie=0){let K=Math.pow(2,-ie),$=Math.floor(A.image.width*K),Pe=Math.floor(A.image.height*K),We=W!==null?W.x:0,Re=W!==null?W.y:0;ye.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,ie,0,0,We,Re,$,Pe),fe.unbindTexture()},this.copyTextureToTexture=function(A,W,ie=null,K=null,$=0,Pe=0){let We,Re,Fe,Ye,rt,ut,qe,dt,$t,Et=A.isCompressedTexture?A.mipmaps[Pe]:A.image;if(ie!==null)We=ie.max.x-ie.min.x,Re=ie.max.y-ie.min.y,Fe=ie.isBox3?ie.max.z-ie.min.z:1,Ye=ie.min.x,rt=ie.min.y,ut=ie.isBox3?ie.min.z:0;else{let gt=Math.pow(2,-$);We=Math.floor(Et.width*gt),Re=Math.floor(Et.height*gt),A.isDataArrayTexture?Fe=Et.depth:A.isData3DTexture?Fe=Math.floor(Et.depth*gt):Fe=1,Ye=0,rt=0,ut=0}K!==null?(qe=K.x,dt=K.y,$t=K.z):(qe=0,dt=0,$t=0);let Ct=Me.convert(W.format),pn=Me.convert(W.type),Xe;W.isData3DTexture?(ye.setTexture3D(W,0),Xe=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ye.setTexture2DArray(W,0),Xe=G.TEXTURE_2D_ARRAY):(ye.setTexture2D(W,0),Xe=G.TEXTURE_2D),fe.activeTexture(G.TEXTURE0),fe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),fe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),fe.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);let Mn=fe.getParameter(G.UNPACK_ROW_LENGTH),xt=fe.getParameter(G.UNPACK_IMAGE_HEIGHT),pr=fe.getParameter(G.UNPACK_SKIP_PIXELS),mn=fe.getParameter(G.UNPACK_SKIP_ROWS),oo=fe.getParameter(G.UNPACK_SKIP_IMAGES);fe.pixelStorei(G.UNPACK_ROW_LENGTH,Et.width),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Et.height),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,Ye),fe.pixelStorei(G.UNPACK_SKIP_ROWS,rt),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,ut);let Hi=A.isDataArrayTexture||A.isData3DTexture,mr=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let gt=Ee.get(A),fn=Ee.get(W),Jn=Ee.get(gt.__renderTarget),Ot=Ee.get(fn.__renderTarget);fe.bindFramebuffer(G.READ_FRAMEBUFFER,Jn.__webglFramebuffer),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let an=0;an<Fe;an++)Hi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ee.get(A).__webglTexture,$,ut+an),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ee.get(W).__webglTexture,Pe,$t+an)),G.blitFramebuffer(Ye,rt,Ye+We,rt+Re,qe,dt,qe+We,dt+Re,G.DEPTH_BUFFER_BIT,G.NEAREST);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||Ee.has(A)){let gt=Ee.get(A),fn=Ee.get(W);fe.bindFramebuffer(G.READ_FRAMEBUFFER,L),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,b);for(let Jn=0;Jn<Fe;Jn++)Hi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,gt.__webglTexture,$,ut+Jn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,gt.__webglTexture,$),mr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,fn.__webglTexture,Pe,$t+Jn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,fn.__webglTexture,Pe),$!==0?G.blitFramebuffer(Ye,rt,Ye+We,rt+Re,qe,dt,qe+We,dt+Re,G.COLOR_BUFFER_BIT,G.NEAREST):mr?G.copyTexSubImage3D(Xe,Pe,qe,dt,$t+Jn,Ye,rt,We,Re):G.copyTexSubImage2D(Xe,Pe,qe,dt,Ye,rt,We,Re);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else mr?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Xe,Pe,qe,dt,$t,We,Re,Fe,Ct,pn,Et.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(Xe,Pe,qe,dt,$t,We,Re,Fe,Ct,Et.data):G.texSubImage3D(Xe,Pe,qe,dt,$t,We,Re,Fe,Ct,pn,Et):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Pe,qe,dt,We,Re,Ct,pn,Et.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Pe,qe,dt,Et.width,Et.height,Ct,Et.data):G.texSubImage2D(G.TEXTURE_2D,Pe,qe,dt,We,Re,Ct,pn,Et);fe.pixelStorei(G.UNPACK_ROW_LENGTH,Mn),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,xt),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,pr),fe.pixelStorei(G.UNPACK_SKIP_ROWS,mn),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,oo),Pe===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&G.generateMipmap(Xe),fe.unbindTexture()},this.initRenderTarget=function(A){Ee.get(A).__webglFramebuffer===void 0&&ye.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ye.setTextureCube(A,0):A.isData3DTexture?ye.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ye.setTexture2DArray(A,0):ye.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){I=0,E=0,B=null,fe.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function xd(i){let e=new Pt,t=(T,D=.15,N=.46)=>new En({color:T,metalness:D,roughness:N});function n(T,D,N,U,L){let b=new nt(T,D);return b.position.set(N,U,L),e.add(b),b}let r=(T,D,N,U,L,b,I)=>n(new Ht(L,b,I),T,D,N,U),a=(T,D,N,U,L,b,I)=>{let E=n(new It(1,24,16),T,D,N,U);return E.scale.set(L,b,I),E},s=t(1385270,.68),o=t(527898),l=t(792358),f=t(12683598,.52);e.add(new On(13032703,7364686,1.15));for(let[T,D,N,U,L]of[[-3,3,-4,8765183,4],[3,2,1,16757371,.85],[-2,1,2,9747199,.56]]){let b=new Tn(U,L);b.position.set(T,D,N),e.add(b)}let c=(T,D=!1)=>new pt({uniforms:{t:i},transparent:D,depthWrite:!D,vertexShader:"varying vec2 u;varying vec3 p;void main(){u=uv;p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 u;varying vec3 p;uniform float t;
 float hash(vec2 p){return fract(sin(dot(p,vec2(41.7,263.1)))*17458.51);}
 float n(vec2 p){vec2 i=floor(p);vec2 f=smoothstep(0.,1.,fract(p));return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){`+T+"}"}),u=c(`float s=p.x+.14*n(p.xz*vec2(5.,90.));float a=.07+.15*n(p.xz*6.)+.23*n(p.xz*vec2(2.,60.));
 vec3 b=vec3(.016,.034,.071)+(vec3(.15,.34,.62)*(.65+exp(-abs(s+.7)*3.)+n(vec2(s*3.,.1)))+vec3(.86,.31,.09)*exp(-abs(s+2.33)*5.))*a*exp(-.51*(p.z+4.7));
 vec2 seam=abs(fract(p.xz*vec2(.64,1.4))-.5);gl_FragColor=vec4(b*(.72+.28*smoothstep(.001,.006,min(seam.x,seam.y))),1.);`);n(new wt(20,7),u,0,0,-1.2).rotation.x=-Math.PI/2,r(s,0,.042,-4.7,20,.084,.09);for(let T of[-2.87,2.87])r(s,T,2.55,-4.7,.022,5,.034),r(o,T,2.55,-4.678,.016,5,.006);let d=e.children.length;for(let T of[-3.18,-2.41]){for(let D of[-1,1])for(let N of[-1,1])r(s,T+.31*D,.11,-3.6+.29*N,.03,.22,.03);r(l,T,.27,-3.6,.75,.19,.7),r(l,T,.5,-3.29,.75,.53,.15).rotation.x=.18}a(o,-2.38,.705,-3.64,.207,.36,.145).rotation.x=-.21,a(o,-2.38,1.076,-3.695,.098,.13,.107),a(o,-2.38,1.132,-3.69,.111,.091,.112);for(let T of[-2.5,-2.26])a(l,T,.62,-3.77,.081,.24,.084).rotation.x=.67,a(o,T,.446,-3.91,.091,.09,.295),a(o,T,.246,-4.19,.068,.245,.071).rotation.x=.23,a(o,T,.062,-4.306,.079,.06,.144);let h=new zt;e.children.slice(d).forEach(T=>h.add(T)),e.add(h),h.scale.set(.64,.65,.69),h.position.set(-1.31,.012,-1.78),l.roughness=.99,l.color.setHex(462360),l.metalness=0;let g=c(`vec2 a=p.xz*vec2(5.,52.);a.y+=sin(a.x*1.6)+2.*n(p.xz*5.);float g=.25*n(a)+.35*n(a*4.)+.14*n(a*13.)+.25*n(a*.24);
 vec3 b=vec3(.041,.026,.028)+vec3(.17,.098,.06)*g+vec3(.045,.112,.214)*exp(-abs(p.x-.17)*5.)+vec3(.026,.063,.132)*exp(-abs(p.x-.7)*10.);
 b*=1.-.74*exp(-length((p.xz-vec2(.65,-1.134))*vec2(7.,14.)));gl_FragColor=vec4(b,1.);`);n(new Nt(.98,.98,.064,160),[o,g,o],.81,.718,-.554),n(new Nt(.981,.981,.004,160,1,!0),f,.81,.749,-.554);let x=e.children.length,m=t(1188150,.28),p=t(1055017,.4),_=(T,D,N,U,L)=>n(new Nt(N,U,D,96),L,.65,.752+T,-1.13);_(.109,.218,.083,.063,m);for(let T of[.025,.038])_(T,.004,.064+T*.092,.064+T*.092,f);_(.213,.012,.09,.09,p),_(.228,.021,.078,.085,p),_(.241,.007,.08,.08,p);let w=[[-.027,.005],[.028,.018],[-.002,-.02],[-.009,-.005],[-.027,.005],[-.009,-.005],[.028,.018],[-.008,-.016],[-.009,-.005]].map(([T,D])=>new H(.65+T*.866-.5*(.075+D*.09),.867+D,-1.13+T*.5+.866*(.075+D*.09)));e.add(new $i(new ft().setFromPoints(w),new Ii({color:14593646})));let y=c("float y=u.y;float x=u.x-.5;float o=0.;for(int i=0;i<4;i++){float k=float(i);float w=x+.09*sin(y*9.-t*1.4+k*.83)+.08*sin(y*14.-t*.84+k*.45)+.035*(k-1.5);o+=exp(-w*w*145.)*.164*(.6+.4*sin(11.*y-1.61*t+k));}gl_FragColor=vec4(.65,.8,1.,o*(1.-y)*smoothstep(0.,.13,y));",!0);n(new wt(.196,.238),y,.65,1.112,-1.13).rotation.y=-.51;let P=new zt;e.children.slice(x).forEach(T=>P.add(T)),e.add(P),P.scale.setScalar(.87),P.position.set(.193,.098,-.349);let C=document.createElement("canvas");C.width=1024,C.height=386;let v=C.getContext("2d");v.fillStyle="#c4bcb1",v.fillRect(0,0,1024,386),v.fillStyle="#1d3450",v.fillRect(0,0,1024,67),v.fillStyle="#eeeeee",v.font="30px sans-serif",v.fillText("\u2708    BOARDING PASS                          18 : 30",34,45),v.fillStyle="#1b2531",v.font="bold 106px sans-serif",v.fillText("SHE  \u2192  PVG",32,209),v.font="30px sans-serif",v.fillText("SHENYANG                    SHANGHAI",42,271),v.fillText("GATE  08                           SEAT  12A",42,339);for(let T=0;T<52;T++)v.fillRect(783+T*4,97,1+T*T%5*.6,233);let S=new en(C);S.colorSpace=Wt,S.anisotropy=8;let z=n(new wt(.304,.114),new un({map:S,color:9542830}),.441,.755,-1.267);return z.rotation.x=-Math.PI/2,z.rotateZ(.27),e}var vd=`uniform sampler2D nightTex,cloudTex,heightTex,atlas;
uniform float east,daylight,warmth,aspect,time,angle,tilt,alt,spin,journey,lines,settle;
uniform vec3 eye,forwardDir,rightDir,skyUp;
varying vec2 uv0;
float hash(vec2 x){vec3 q=fract(x.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float star(vec2 p,float prob,float size){
 vec2 k=floor(p);float b=hash(k);
 vec2 m=fract(p)-.5-(vec2(hash(k+21.),hash(k-32.))-.5)*.62;
 return smoothstep(1.-prob,1.,b)*exp(-dot(m,m)*size)*(.8+.18*sin(4.2*b+time*.8+21.*k.y));
}
float meteor(vec2 p,float t,float pos){
 float f=clamp(t/2.7,0.,1.);vec2 dir=normalize(vec2(1.,.21));
 vec2 d=p-vec2(pos,.421)+dir*.42*f;
 float x=dot(d,dir),y=abs(dot(d,vec2(dir.y,-dir.x)));
 float tail=exp(-y*1730.)*exp(-max(0.,x)*15.)*smoothstep(-.005,.007,x)*(1.-smoothstep(.15,.27,x));
 return (tail*.88+.43*exp(-length(d)*180.)+1.5*exp(-length(d)*790.))*smoothstep(0.,.15,f)*(1.-smoothstep(.63,1.,f));
}
void main(){
 vec2 q=(uv0-.5)*vec2(aspect,1.);
 vec2 chartUV=q/vec2(aspect,1.)+.5;
 vec3 col=vec3(.008,.019,.042);
 vec3 ray=normalize(forwardDir+2.*angle*(rightDir*q.x+skyUp*q.y));
 float b=-dot(eye,ray),det=b*b-dot(eye,eye)+1.;
 float hd=asin(1./length(eye))-acos(clamp(b/length(eye),-1.,1.));
 float sunset=exp(-pow(abs(q.x+.855)*2.95,2.))*max(0.,1.-journey*1.6);
 vec3 rim=mix(vec3(.042,.45,1.14),vec3(1.95,.485,.096),smoothstep(.03,.68,sunset));
 if(det<=0.||b<=0.){
  vec2 sky=q+vec2(0.,-.48*journey);
  col+=vec3(.01,.02,.036)*n(sky*6.);
  col+=vec3(.67,.82,1.)*(star(sky*46.,.084,184.)*.79+star(sky*93.,.09,390.)*.57+star(sky*23.,.034,130.)*.32);
  float t=mod(time+1.17,32.);
  col+=vec3(.48,.77,1.)*(meteor(sky,t,.39)+.56*meteor(sky,t-19.,-.04));
  col+=rim*(.62*exp(hd*195.)+.18*exp(hd*50.))+vec3(1.,.24,.043)*sunset*exp(hd*16.)*.38;
 }else{
  vec3 hit=normalize(eye+ray*(b-sqrt(max(det,0.))));
  float lat=asin(hit.y),lon=atan(hit.x,hit.z);
  vec2 deg=degrees(vec2(lon,lat));
  vec2 st=vec2(deg.x/180.,deg.y/90.);
  vec2 merc=(vec2((lon/6.2831853+.5)*64.,32.*(1.-asinh(tan(lat))/3.14159265))-vec2(48.,18.))/11.;
  vec3 geo=texture2D(heightTex,vec2(merc.x,1.-merc.y)).rgb;
  float coverage=smoothstep(.0,.042,min(min(merc.x,1.-merc.x),min(merc.y,1.-merc.y)));
  vec3 nt=texture2D(nightTex,st).rgb;
  float land=mix(smoothstep(.02,.065,nt.r),smoothstep(.35,.65,geo.b),coverage);
  float shade=(geo.g-.5)*coverage;
  float sun=clamp((116.-deg.x+.24*(deg.y-39.))*.055,0.,1.)*(1.-.72*journey);
  float relief=geo.r*coverage;
  float gleam=.05+.1*n(deg*.86)+.083*n(deg*6.4);
  vec3 rock=vec3(.048,.106,.178)+vec3(.064,.087,.11)*relief+vec3(.18,.24,.31)*shade;
  rock+=sun*vec3(.41,.215,.144)*(.52+shade*1.86+.4*relief);
  vec3 sea=vec3(.005,.043,.103)+vec3(.032,.18,.26)*gleam+sun*vec3(.11,.089,.057);
  col=mix(sea,rock,land);
  float edgeLight=exp(-pow((q.x*east+.88-warmth*.72)*2.4,2.));
  float localDay=clamp(daylight+daylight*(1.-daylight)*q.x*east*1.55,0.,1.);
  col+=localDay*mix(vec3(.016,.13,.22),vec3(.138,.236,.225)*(.81+shade+relief*.32),land);
  col+=warmth*vec3(.34,.134,.052)*(.18+.92*edgeLight)*(.7+shade);
  vec2 fine=deg*vec2(67.,85.);
  float lamps=clamp((nt.r-.024)*1.45,0.,1.);
  float grain=hash(floor(fine));float pixels=(1.-smoothstep(.9,3.2,length(fwidth(fine))));
  float bulbs=pow(lamps,1.38)*(.22+2.86*pow(grain,4.));
  bulbs=mix(lamps*.8,bulbs,pixels);
  float glow=texture2D(nightTex,st,2.6).r;
  col+=vec3(1.,.563,.235)*(bulbs*1.29+.45*max(0.,glow-.03))*(1.-sun*.86)*(1.-localDay*.91);
  col+=vec3(.3,.38,.45)*(1.-localDay)*max(0.,bulbs-.58);
  vec2 wind=vec2(.000079,.000019)*time;
  vec2 cp=st+wind+vec2(.004,.008);
  float cloud=texture2D(cloudTex,cp).r;
  float shadows=texture2D(cloudTex,cp+vec2(-.0015,.0002)).r;
  float cover=cloud*(.33+.68*smoothstep(6.,15.,length(deg-vec2(122.,39.))))*(1.-smoothstep(.35,.9,journey));
  vec3 mist=mix(vec3(.27,.39,.58)+daylight*.34,vec3(1.02,.59,.39),sun);
  col=mix(col*(1.-.27*shadows),mist*(.68+.36*cloud+.5*(cloud-shadows)),clamp(cover,0.,.94));
  col+=warmth*edgeLight*cloud*vec3(.26,.125,.036);
  col+=rim*(.64*exp(-hd*150.)+.23*exp(-hd*46.));
  col+=vec3(.78,.22,.043)*sunset*exp(-hd*8.)*.45;
  col+=vec3(.055,.11,.21)*exp(-hd*15.);
  if(lines>0.){
   vec2 projection=((deg-vec2(123.,42.))*vec2(8400.,11100.)+vec2(3600.,12000.))/52000.;
   vec2 puv=mix(projection,q,settle)/vec2(aspect,1.)+.5;
   vec3 mapColor=texture2D(atlas,clamp(puv,.0001,.9999)).rgb;
   float edge=smoothstep(0.,.08,min(min(puv.x,1.-puv.x),min(puv.y,1.-puv.y)));
   col=mix(col,mapColor,lines*mix(edge,1.,settle));
  }
 }
 col*=1.-.28*smoothstep(.37,1.08,length(q))*(1.-lines);
 col+=(1.-lines)*.004*(hash(gl_FragCoord.xy)-.5);
 gl_FragColor=vec4(col,1.);
}
`;function Ys(i,e=!1){return i=(Math.floor(i)+86400)%86400,[Math.floor(i/3600),Math.floor(i/60)%60,i%60].slice(0,e?3:2).map(t=>String(t).padStart(2,"0")).join(":")}var y1=()=>66600;function Ea(){return{day:.075,gold:.47,phase:3}}var M4={nightTex:"night.webp?v=12",cloudTex:"cloud.webp?v=12",heightTex:"relief.webp?v=12"};function yd(i,e,t){let n=document.documentElement,r=document.createElement("div"),a=_e=>r.querySelector(_e);r.id="lounge10",r.innerHTML='<canvas></canvas><div class="depart"><button id="hush" aria-label="\u73AF\u5883\u58F0" aria-pressed="false">\u25CC</button><button id="hGo" disabled>\xB7\xB7\xB7</button></div><div id="hTime"><span>18:30</span><small>'+(i?"BEIJING TIME":"\u5317\u4EAC\u65F6\u95F4")+'</small></div><button id="jump" hidden>'+(i?"Skip":"\u8DF3\u8FC7")+" \u2197</button>";let s=[...document.body.children].filter(_e=>!_e.inert);for(let _e of s)_e.inert=!0;document.body.append(r);let o=a("canvas"),l=a("#hGo"),f=a("#jump"),c=a("#hTime span"),u=document.querySelector("#atlas canvas"),d=new Xn({canvas:o,antialias:!0,powerPreference:"high-performance"}),h,g,x=!0,m=!1,p=0,_=0,w=a("#hush");w.title=i?"Hall ambience":"\u5927\u5385\u73AF\u5883\u58F0";function y(){if(!h){h=new AudioContext;let _e=h.createBuffer(2,h.sampleRate*7,h.sampleRate);for(let oe=0;oe<2;oe++){let V=_e.getChannelData(oe),ee=0;for(let Y=0;Y<V.length;Y++)ee=.97*ee+.03*(2*Math.random()-1),V[Y]=ee*Math.min(1,Y/1500,(V.length-Y)/1500)}let me=h.createBufferSource(),He=h.createBiquadFilter();He.frequency.value=480,me.buffer=_e,me.loop=!0,g=h.createGain(),g.gain.value=0,me.connect(He).connect(g).connect(h.destination),me.start()}h.resume(),x=!x,g.gain.setTargetAtTime(x?0:.115,h.currentTime,.22),w.setAttribute("aria-pressed",String(!x)),w.textContent=x?"\u25CC":"\u224B"}w.onclick=y,d.autoClear=!1;let P={},C=(_e,me)=>P[_e]?P[_e].value=me:P[_e]={value:me};for(let _e of["time","angle","journey","lines","settle","aspect","eye","forwardDir","rightDir","skyUp"])C(_e,0);let v=xd(P.time),S=new Bt(48,1,.01,30),z=new wn,T=new Pt;T.add(new nt(new wt(2,2),new pt({uniforms:P,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:vd})));let D,N,U=null,L,b=-1;function I(){let _e=o.clientWidth,me=o.clientHeight,He=Math.min(2,devicePixelRatio,2560/_e,1600/me);D=Math.round(_e*He),N=Math.round(me*He),d.setSize(D,N,!1),S.aspect=D/N,S.updateProjectionMatrix(),C("aspect",D/N),P.atlas&&(e(),P.atlas.value.needsUpdate=!0),b=-1}let E=Math.PI/180,B=(_e,me)=>new H(Math.cos(me)*Math.sin(_e),Math.sin(me),Math.cos(me)*Math.cos(_e)),F=_e=>Math.min(1,Math.max(0,_e)),k=(_e,me,He)=>{let oe=F((_e-me)/(He-me));return oe*oe*(3-2*oe)},q=new en(u);q.generateMipmaps=!1,q.minFilter=cn,C("atlas",q);function re(_e,me){let He=y1(),oe=k(me,.15,7.5),V=me>=7.5?He:66600+p*oe,ee=Ys(V);c.textContent!==ee&&(c.textContent=ee);let{day:Y,gold:Q}=Ea(V%86400),j=k(me,.05,1.6);C("east",V%86400<43200?1:-1),C("daylight",Y*j),C("warmth",Q*j),me>0&&(a("#hTime").style.opacity=1-k(me,6.85,7.65),me>6.8&&(n.classList.contains("landing")||n.classList.add("landing"),r.style.opacity=1-k(me,7.18,8)))}function ue(_e,me){re(_e,me);let He=Math.max(0,me-.14*(1-Math.exp(-me/.14))),oe=1-(1-F(He/7.86))**2.22,V=1-(1-F(He/3.7))**2.45,ee=(120+2.57142857*oe)*E,Y=(38.6+2.3189189*oe)*E,Q=1+1580*(584/1580)**oe/6371,j=36.65*E*(1-oe),Se=Y-Math.asin(Q*Math.sin(j))+j,ge=B(ee,Se).multiplyScalar(Q),Be=B(ee,Y).sub(ge).normalize(),ze=new H(Math.cos(ee),0,-Math.sin(ee)).applyAxisAngle(Be,-.046*(1-oe));C("eye",ge),C("forwardDir",Be),C("skyUp",ze.clone().cross(Be)),C("rightDir",ze),C("angle",Math.tan(24*E)),C("journey",oe),C("time",_e),C("lines",k(me,4.55,7.45)),C("settle",k(me,4.85,7.45)),(me<8||b<8||location.hash==="#render")&&(d.clear(),d.render(T,z),V<.84&&(S.position.set(0,1.26+.29*V,-5.8*V),d.clearDepth(),d.render(v,S))),b=me}function Z(){if(!m){m=!0,n.classList.remove("landing"),window.removeEventListener("resize",I),document.removeEventListener("visibilitychange",Ue),window.removeEventListener("keydown",Le,!0),r.remove();for(let _e of s)_e.inert=!1;h?.close(),t();for(let _e of[T,v])_e.traverse(me=>{if(me.geometry?.dispose(),me.material)for(let He of[me.material].flat())He.map?.dispose(),He.dispose()});Object.values(P).forEach(({value:_e})=>{_e?.isTexture&&_e.dispose()}),d.dispose(),d.forceContextLoss()}}function he(){if(!(l.disabled||U!==null)){if(matchMedia("(prefers-reduced-motion: reduce)").matches){Z();return}U=performance.now(),p=0,l.disabled=!0,w.disabled=!0,a(".depart").style.opacity=0,f.hidden=!1,g?.gain.setTargetAtTime(0,h.currentTime,.45)}}function Le(_e){_e.key==="Escape"?(_e.stopPropagation(),Z()):!_e.repeat&&["Enter"," "].includes(_e.key)&&_e.target!==w&&_e.target!==f&&(_e.preventDefault(),_e.stopPropagation(),he())}function Ue(){if(document.hidden)_=performance.now(),h?.suspend();else if(_){let _e=performance.now()-_;L+=_e,U!==null&&(U+=_e),_=0,h?.resume()}}function Te(_e){if(m)return;let me=U===null?0:Math.max(0,(_e-U)*.001);if(me>=8){Z();return}ue((_e-L)*.001,me),requestAnimationFrame(Te)}async function Ve(){await Promise.all(Object.entries(M4).map(async([me,He])=>{let oe=await new Mr().loadAsync(He);C(me,oe),d.initTexture(oe)}));let _e=performance.now();for(;!e()&&performance.now()-_e<4e3;)await new Promise(requestAnimationFrame);I(),q.needsUpdate=!0,ue(0,0),L=performance.now(),window.addEventListener("resize",I),document.addEventListener("visibilitychange",Ue),window.addEventListener("keydown",Le,!0),l.textContent=i?"Depart \u2197":"\u51FA \u53D1 \u2197",l.disabled=!1,l.onclick=he,f.onclick=Z,r.classList.add("loaded"),requestAnimationFrame(Te)}Ve().catch(_e=>{console.error(_e),Z()})}var _d=[[{code:"G8069",stops:[["\u5927\u8FDE\u5317","Dalian North",1179,1179,0],["\u8425\u53E3\u4E1C","Yingkou East",1228,1230,537],["\u978D\u5C71\u897F","Anshan West",1250,1252,671],["\u8FBD\u9633","Liaoyang",1263,1265,743],["\u6C88\u9633\u5317","Shenyang North",1291,1291,980]],path:[[-11740,33125],[-11722,33113],[-11719,33112],[-11715,33110],[-11711,33108],[-11707,33106],[-11703,33105],[-11699,33104],[-11694,33102],[-11686,33100],[-11680,33098],[-11678,33098],[-11675,33097],[-11673,33096],[-11670,33095],[-11667,33094],[-11665,33093],[-11663,33092],[-11660,33091],[-11657,33090],[-11649,33086],[-11646,33084],[-11635,33078],[-11632,33077],[-11613,33068],[-11606,33064],[-11600,33061],[-11594,33058],[-11588,33055],[-11582,33050],[-11577,33046],[-11571,33040],[-11565,33035],[-11544,33012],[-11534,33001],[-11528,32994],[-11523,32987],[-11520,32980],[-11517,32974],[-11514,32969],[-11512,32964],[-11508,32950],[-11489,32885],[-11486,32871],[-11485,32864],[-11484,32857],[-11484,32848],[-11484,32832],[-11484,32805],[-11484,32746],[-11485,32717],[-11485,32673],[-11484,32664],[-11484,32656],[-11483,32645],[-11481,32638],[-11479,32631],[-11477,32624],[-11473,32615],[-11468,32608],[-11464,32602],[-11458,32595],[-11452,32588],[-11441,32580],[-11391,32545],[-11378,32535],[-11363,32524],[-11354,32516],[-11344,32507],[-11337,32500],[-11328,32491],[-11321,32482],[-11312,32470],[-11293,32445],[-11277,32425],[-11262,32406],[-11252,32395],[-11243,32385],[-11234,32376],[-11225,32368],[-11215,32360],[-11194,32342],[-11173,32325],[-11141,32298],[-11124,32283],[-11116,32276],[-11101,32261],[-11094,32254],[-11086,32245],[-11078,32235],[-11071,32226],[-11065,32218],[-11059,32209],[-11053,32199],[-11041,32178],[-11034,32163],[-11029,32152],[-11025,32141],[-11021,32129],[-11015,32112],[-11011,32095],[-11007,32078],[-11005,32062],[-11003,32043],[-11001,32022],[-11e3,32003],[-10997,31971],[-10995,31948],[-10992,31927],[-10989,31908],[-10985,31885],[-10980,31869],[-10975,31853],[-10969,31835],[-10964,31823],[-10959,31812],[-10953,31798],[-10947,31787],[-10941,31777],[-10935,31766],[-10931,31759],[-10915,31732],[-10885,31680],[-10863,31640],[-10846,31607],[-10825,31562],[-10812,31533],[-10799,31504],[-10784,31472],[-10769,31442],[-10752,31410],[-10738,31382],[-10723,31356],[-10703,31325],[-10686,31300],[-10669,31278],[-10657,31263],[-10650,31255],[-10642,31247],[-10631,31235],[-10618,31223],[-10601,31207],[-10580,31188],[-10564,31175],[-10550,31163],[-10537,31153],[-10520,31139],[-10507,31129],[-10493,31118],[-10462,31093],[-10447,31081],[-10432,31069],[-10401,31043],[-10391,31035],[-10365,31013],[-10354,31002],[-10343,30991],[-10331,30978],[-10318,30966],[-10307,30954],[-10296,30940],[-10290,30932],[-10273,30911],[-10263,30898],[-10253,30884],[-10246,30874],[-10240,30865],[-10232,30852],[-10214,30822],[-10198,30794],[-10187,30776],[-10163,30734],[-10156,30723],[-10143,30702],[-10127,30674],[-10115,30652],[-10102,30626],[-10091,30603],[-10082,30581],[-10073,30559],[-10069,30545],[-10066,30537],[-10061,30524],[-10047,30474],[-10040,30447],[-10035,30423],[-10031,30397],[-10029,30379],[-10026,30355],[-10024,30341],[-10023,30330],[-10022,30318],[-10022,30312],[-10021,30286],[-10021,30276],[-10021,30265],[-10022,30239],[-10022,30225],[-10023,30210],[-10024,30199],[-10025,30184],[-10026,30177],[-10028,30155],[-10037,30064],[-10042,30017],[-10046,29974],[-10048,29945],[-10048,29923],[-10048,29911],[-10048,29899],[-10046,29859],[-10042,29823],[-10042,29818],[-10040,29805],[-10038,29793],[-10035,29773],[-10029,29744],[-10021,29702],[-10020,29698],[-10018,29689],[-10006,29626],[-10002,29610],[-1e4,29597],[-9997,29585],[-9995,29576],[-9989,29547],[-9987,29533],[-9981,29504],[-9978,29489],[-9976,29475],[-9974,29463],[-9972,29450],[-9970,29437],[-9968,29421],[-9967,29404],[-9965,29387],[-9964,29371],[-9964,29351],[-9963,29328],[-9963,29310],[-9964,29293],[-9964,29276],[-9965,29260],[-9966,29246],[-9967,29227],[-9971,29196],[-9978,29134],[-9995,28988],[-9999,28955],[-10003,28924],[-10005,28906],[-10009,28873],[-10015,28823],[-10024,28746],[-10027,28722],[-10029,28694],[-10031,28657],[-10031,28633],[-10030,28617],[-10026,28535],[-10025,28487],[-10025,28460],[-10025,28431],[-10026,28404],[-10029,28367],[-10029,28363],[-10031,28347],[-10033,28328],[-10036,28306],[-10038,28292],[-10041,28276],[-10045,28256],[-10049,28240],[-10054,28215],[-10059,28195],[-10065,28165],[-10074,28122],[-10081,28092],[-10099,28007],[-10121,27907],[-10127,27871],[-10131,27848],[-10135,27821],[-10137,27802],[-10139,27783],[-10141,27743],[-10141,27725],[-10141,27712],[-10141,27687],[-10139,27656],[-10137,27625],[-10131,27583],[-10129,27569],[-10128,27564],[-10121,27521],[-10116,27486],[-10113,27464],[-10108,27432],[-10100,27384],[-10094,27344],[-10089,27311],[-10087,27298],[-10080,27257],[-10075,27224],[-10068,27184],[-10052,27089],[-10033,26973],[-10019,26909],[-10013,26886],[-10007,26864],[-9994,26822],[-9985,26792],[-9977,26765],[-9964,26722],[-9955,26693],[-9938,26635],[-9931,26614],[-9922,26583],[-9916,26564],[-9906,26531],[-9883,26457],[-9874,26428],[-9851,26352],[-9842,26320],[-9839,26309],[-9833,26283],[-9826,26250],[-9819,26203],[-9810,26119],[-9807,26098],[-9807,26095],[-9805,26072],[-9804,26063],[-9802,26042],[-9799,26018],[-9797,25998],[-9795,25977],[-9793,25955],[-9789,25920],[-9784,25874],[-9782,25838],[-9780,25806],[-9781,25764],[-9796,25511],[-9798,25355],[-9799,25238],[-9798,25129],[-9791,25053],[-9769,24952],[-9745,24867],[-9596,24369],[-9566,24273],[-9536,24201],[-9458,24024],[-9204,23453],[-9194,23427],[-9096,23209],[-9064,23136],[-9055,23117],[-9044,23092],[-8964,22909],[-8950,22869],[-8909,22751],[-8881,22672],[-8774,22366],[-8757,22315],[-8730,22244],[-8718,22215],[-8703,22179],[-8681,22127],[-8667,22093],[-8614,21964],[-8585,21892],[-8546,21794],[-8505,21703],[-8498,21688],[-8435,21581],[-8404,21525],[-8375,21466],[-8295,21271],[-8268,21221],[-8258,21203],[-8213,21135],[-8205,21123],[-8112,20986],[-8083,20944],[-8082,20943],[-8075,20932],[-7947,20746],[-7917,20699],[-7904,20676],[-7885,20639],[-7869,20607],[-7853,20574],[-7820,20504],[-7724,20300],[-7681,20210],[-7668,20183],[-7664,20174],[-7657,20160],[-7655,20156],[-7628,20098],[-7624,20089],[-7610,20060],[-7609,20059],[-7599,20039],[-7576,19988],[-7562,19960],[-7551,19939],[-7541,19922],[-7524,19895],[-7510,19874],[-7497,19856],[-7484,19840],[-7473,19827],[-7468,19821],[-7458,19810],[-7440,19791],[-7417,19768],[-7404,19756],[-7391,19745],[-7379,19735],[-7366,19725],[-7349,19712],[-7301,19676],[-7256,19642],[-7235,19626],[-7206,19600],[-7186,19579],[-7170,19562],[-7157,19548],[-7135,19521],[-7115,19494],[-7093,19462],[-7074,19432],[-7052,19397],[-7032,19365],[-7027,19357],[-7017,19343],[-7007,19329],[-6996,19315],[-6985,19302],[-6963,19276],[-6931,19241],[-6888,19194],[-6850,19149],[-6834,19127],[-6811,19096],[-6786,19060],[-6767,19033],[-6746,19003],[-6727,18976],[-6694,18928],[-6676,18901],[-6658,18869],[-6641,18837],[-6629,18812],[-6622,18797],[-6615,18782],[-6593,18733],[-6569,18681],[-6552,18645],[-6544,18628],[-6525,18583],[-6512,18551],[-6508,18540],[-6505,18527],[-6495,18498],[-6478,18450],[-6462,18404],[-6448,18367],[-6431,18328],[-6416,18296],[-6405,18275],[-6395,18254],[-6379,18222],[-6350,18163],[-6341,18146],[-6316,18095],[-6311,18084],[-6296,18053],[-6280,18020],[-6273,18006],[-6251,17961],[-6221,17900],[-6206,17870],[-6192,17839],[-6172,17800],[-6161,17776],[-6155,17765],[-6127,17707],[-6122,17698],[-6120,17694],[-6118,17691],[-6109,17673],[-6103,17661],[-6086,17624],[-6054,17558],[-6021,17493],[-5987,17433],[-5937,17352],[-5899,17287],[-5861,17222],[-5824,17163],[-5786,17113],[-5746,17065],[-5670,16974],[-5631,16927],[-5622,16917],[-5552,16838],[-5467,16736],[-5427,16687],[-5397,16646],[-5369,16603],[-5342,16555],[-5313,16502],[-5283,16448],[-5226,16344],[-5196,16287],[-5175,16246],[-5151,16194],[-5130,16140],[-5073,15984],[-5025,15852],[-5007,15806],[-4993,15772],[-4976,15734],[-4921,15613],[-4908,15581],[-4897,15550],[-4890,15526],[-4884,15503],[-4875,15469],[-4871,15449],[-4854,15358],[-4850,15335],[-4847,15320],[-4844,15278],[-4831,15237],[-4826,15210],[-4826,15206],[-4825,15199],[-4822,15185],[-4814,15144],[-4809,15117],[-4804,15093],[-4798,15068],[-4789,15039],[-4785,15026],[-4776,15e3],[-4773,14993],[-4760,14962],[-4745,14930],[-4733,14907],[-4717,14881],[-4708,14866],[-4522,14587],[-4503,14558],[-4490,14537],[-4477,14516],[-4461,14485],[-4450,14464],[-4438,14438],[-4423,14404],[-4215,13896],[-4081,13569],[-4059,13516],[-4045,13486],[-4036,13468],[-4025,13446],[-4017,13432],[-4012,13423],[-3998,13400],[-3984,13379],[-3959,13341],[-3595,12809],[-3586,12796],[-3561,12759],[-3505,12678],[-3490,12656],[-3475,12637],[-3460,12618],[-3446,12602],[-3430,12583],[-3412,12563],[-3395,12546],[-3378,12529],[-3363,12515],[-3346,12500],[-3329,12486],[-3309,12470],[-3178,12369],[-3155,12351],[-3132,12332],[-3112,12315],[-3091,12296],[-3073,12278],[-3054,12258],[-3037,12239],[-3016,12215],[-2999,12193],[-2981,12170],[-2960,12140],[-2938,12111],[-2936,12109],[-2882,12033],[-2866,12011],[-2862,12006],[-2613,11663],[-2500,11506],[-2459,11449],[-2423,11399],[-2379,11339],[-2342,11288],[-2294,11222],[-2225,11128],[-2208,11104],[-2181,11070],[-2166,11051],[-2141,11024],[-2116,10998],[-2095,10978],[-2064,10952],[-2025,10922],[-1978,10891],[-1920,10858],[-1859,10825],[-1811,10798],[-1776,10779],[-1734,10755],[-1703,10738],[-1677,10723],[-1660,10714],[-1631,10698],[-1586,10673],[-1556,10656],[-1495,10622],[-1419,10580],[-1407,10574],[-1378,10557],[-1367,10551],[-1344,10538],[-1317,10522],[-1300,10510],[-1283,10499],[-1265,10485],[-1246,10470],[-1228,10454],[-1218,10445],[-1196,10423],[-1164,10390],[-1155,10382],[-1105,10331],[-1080,10305],[-1034,10258],[-986,10208],[-963,10182],[-957,10175],[-948,10164],[-936,10149],[-928,10138],[-908,10110],[-895,10090],[-880,10067],[-849,10008],[-805,9905],[-801,9895],[-791,9872],[-786,9858],[-777,9836],[-774,9829],[-765,9808],[-756,9787],[-743,9756],[-740,9749],[-739,9746],[-726,9716],[-722,9706],[-714,9686],[-707,9668],[-699,9649],[-693,9634],[-688,9618],[-685,9610],[-682,9598],[-678,9586],[-676,9576],[-673,9565],[-670,9554],[-668,9544],[-661,9512],[-651,9461],[-646,9438],[-640,9410],[-633,9384],[-619,9336],[-602,9291],[-580,9245],[-553,9196],[-531,9162],[-509,9133],[-493,9113],[-477,9095],[-460,9076],[-436,9053],[-415,9034],[-386,9011],[-220,8878],[-180,8847],[-146,8823],[-102,8796],[-54,8771],[-15,8754],[27,8738],[85,8720],[113,8713],[287,8681],[320,8674],[347,8667],[401,8649],[437,8634],[519,8596],[626,8544],[641,8537],[645,8535],[708,8505],[743,8486],[769,8471],[781,8463],[795,8454],[809,8444],[825,8432],[969,8313],[1036,8258],[1101,8205],[1222,8106],[1268,8067],[1283,8054],[1292,8046],[1303,8038],[1320,8024],[1327,8018],[1344,8004],[1370,7997],[1378,7976],[1394,7962],[1400,7957],[1408,7951],[1446,7920],[1471,7899],[1509,7868],[1544,7839],[1552,7832],[1593,7799],[1640,7764],[1651,7756],[1675,7741],[1692,7731],[1715,7717],[1740,7703],[1804,7670],[1905,7618],[2066,7535],[2144,7495],[2200,7466],[2305,7411],[2342,7391],[2369,7376],[2391,7363],[2408,7352],[2463,7312],[2478,7300],[2501,7280],[2511,7271],[2536,7247],[2554,7228],[2576,7203],[2592,7183],[2608,7163],[2623,7142],[2635,7124],[2649,7103],[2663,7078],[2681,7047],[2701,7008],[2851,6727],[2858,6712],[2872,6681],[2886,6649],[2929,6537],[2947,6483],[2961,6427],[2972,6371],[2979,6317],[2983,6270],[3004,6072],[3016,5943],[3024,5889],[3026,5876],[3029,5863],[3034,5837],[3057,5730],[3087,5591],[3117,5451],[3155,5269],[3165,5222],[3177,5168],[3194,5088],[3213,4999],[3226,4939],[3244,4855],[3276,4707],[3284,4667],[3300,4592],[3310,4543],[3320,4498],[3324,4473],[3327,4452],[3329,4435],[3332,4401],[3333,4393],[3335,4358],[3337,4315],[3339,4255],[3342,4173],[3345,4108],[3348,4050],[3350,3989],[3351,3958],[3352,3937],[3354,3908],[3356,3869],[3357,3839],[3357,3832],[3358,3813],[3358,3802],[3359,3787],[3359,3778],[3365,3645],[3366,3625],[3367,3609],[3368,3595],[3368,3591],[3369,3550],[3371,3507],[3371,3481],[3371,3456],[3371,3442],[3367,3418],[3364,3399],[3358,3379],[3352,3361],[3346,3347],[3338,3330],[3328,3311],[3314,3291],[3308,3282],[3297,3266],[3231,3175],[3210,3146],[3198,3128],[3189,3111],[3184,3100],[3179,3089],[3175,3076],[3170,3061],[3166,3045],[3163,3028],[3108,2766],[3106,2754],[3105,2749],[3104,2745],[3103,2738],[3102,2734],[3102,2729],[3102,2725],[3101,2719],[3101,2712],[3101,2707],[3101,2703],[3102,2699],[3102,2695],[3103,2690],[3104,2685],[3104,2682],[3105,2678],[3106,2675],[3107,2672],[3108,2668],[3109,2664],[3110,2659],[3120,2631],[3122,2625],[3124,2620],[3170,2479],[3172,2471],[3174,2467],[3175,2465],[3177,2459],[3180,2455],[3181,2452],[3183,2448],[3192,2432],[3196,2426],[3200,2418],[3202,2415],[3211,2400],[3213,2395],[3214,2393],[3215,2391],[3216,2389],[3217,2387],[3218,2385],[3219,2382],[3220,2379],[3224,2370],[3234,2345],[3235,2341],[3237,2336],[3238,2334],[3239,2331],[3240,2329],[3256,2303],[3256,2302],[3265,2286],[3267,2284],[3268,2281],[3270,2279],[3271,2277],[3280,2266],[3288,2255],[3291,2251],[3292,2249],[3294,2246],[3296,2242],[3321,2198],[3336,2173],[3337,2171],[3338,2169],[3340,2166],[3341,2165],[3345,2160],[3348,2156],[3350,2153],[3353,2151],[3356,2148],[3360,2145],[3362,2143],[3374,2134],[3389,2123],[3393,2120],[3396,2117],[3400,2114],[3404,2112],[3407,2109],[3411,2107],[3413,2106],[3415,2105],[3418,2103],[3421,2102],[3426,2099],[3435,2094],[3439,2093],[3444,2091],[3448,2089],[3452,2087],[3456,2086],[3460,2084],[3462,2084],[3487,2076],[3492,2075],[3495,2074],[3503,2071],[3542,2059],[3546,2057],[3550,2055],[3551,2055],[3555,2053],[3563,2049],[3607,2029],[3607,2028]],src:["anshan-shenyang","dalian-anshan","dalian-liaoyang","dalian-yingkou","liaoyang-shenyang","yingkou-shenyang"]},{code:"G8102",stops:[["\u6C88\u9633","Shenyang",410,410,0],["\u8425\u53E3\u4E1C","Yingkou East",452,454,376],["\u5927\u8FDE\u5317","Dalian North",502,502,911]],path:[[3259,2304],[3261,2305],[3247,2330],[3245,2334],[3239,2347],[3237,2351],[3231,2363],[3231,2365],[3230,2367],[3220,2386],[3211,2400],[3202,2415],[3200,2418],[3196,2426],[3192,2432],[3183,2448],[3181,2452],[3180,2455],[3177,2459],[3175,2465],[3174,2467],[3172,2471],[3170,2479],[3124,2620],[3122,2625],[3120,2631],[3110,2659],[3109,2664],[3108,2668],[3107,2672],[3106,2675],[3105,2678],[3104,2682],[3104,2685],[3103,2690],[3102,2695],[3102,2699],[3101,2703],[3101,2707],[3101,2712],[3101,2719],[3102,2725],[3102,2729],[3102,2734],[3103,2738],[3104,2745],[3105,2749],[3106,2754],[3108,2766],[3163,3028],[3166,3045],[3170,3061],[3175,3076],[3179,3089],[3184,3100],[3189,3111],[3198,3128],[3210,3146],[3231,3175],[3297,3266],[3308,3282],[3314,3291],[3328,3311],[3338,3330],[3346,3347],[3352,3361],[3358,3379],[3364,3399],[3367,3418],[3371,3442],[3371,3456],[3371,3481],[3371,3507],[3369,3550],[3368,3591],[3368,3595],[3367,3609],[3366,3625],[3365,3645],[3359,3778],[3359,3787],[3358,3802],[3358,3813],[3357,3832],[3357,3839],[3356,3869],[3354,3908],[3352,3937],[3351,3958],[3350,3989],[3348,4050],[3345,4108],[3342,4173],[3339,4255],[3337,4315],[3335,4358],[3333,4393],[3332,4401],[3329,4435],[3327,4452],[3324,4473],[3320,4498],[3310,4543],[3300,4592],[3284,4667],[3276,4707],[3244,4855],[3226,4939],[3213,4999],[3194,5088],[3177,5168],[3165,5222],[3155,5269],[3117,5451],[3087,5591],[3057,5730],[3034,5837],[3029,5863],[3026,5876],[3024,5889],[3016,5943],[3004,6072],[2983,6270],[2979,6317],[2972,6371],[2961,6427],[2947,6483],[2929,6537],[2886,6649],[2872,6681],[2858,6712],[2851,6727],[2701,7008],[2681,7047],[2663,7078],[2649,7103],[2635,7124],[2623,7142],[2608,7163],[2592,7183],[2576,7203],[2554,7228],[2536,7247],[2511,7271],[2501,7280],[2478,7300],[2463,7312],[2408,7352],[2391,7363],[2369,7376],[2342,7391],[2305,7411],[2200,7466],[2144,7495],[2066,7535],[1905,7618],[1804,7670],[1740,7703],[1715,7717],[1692,7731],[1675,7741],[1651,7756],[1640,7764],[1593,7799],[1552,7832],[1544,7839],[1509,7868],[1471,7899],[1446,7920],[1436,7929],[1414,7946],[1397,7960],[1339,8008],[1325,8020],[1313,8030],[1302,8039],[1292,8047],[1283,8055],[1268,8067],[1222,8106],[1101,8205],[1036,8258],[969,8313],[825,8432],[809,8444],[795,8454],[781,8463],[769,8471],[743,8486],[708,8505],[645,8535],[641,8537],[626,8544],[519,8596],[437,8634],[401,8649],[347,8667],[320,8674],[287,8681],[113,8713],[85,8720],[27,8738],[-15,8754],[-54,8771],[-102,8796],[-146,8823],[-180,8847],[-220,8878],[-386,9011],[-415,9034],[-436,9053],[-460,9076],[-477,9095],[-493,9113],[-509,9133],[-531,9162],[-553,9196],[-580,9245],[-602,9291],[-619,9336],[-633,9384],[-640,9410],[-646,9438],[-651,9461],[-661,9512],[-668,9544],[-670,9554],[-673,9565],[-676,9576],[-678,9586],[-682,9598],[-685,9610],[-688,9618],[-693,9634],[-699,9649],[-707,9668],[-714,9686],[-722,9706],[-726,9716],[-739,9746],[-740,9749],[-743,9756],[-756,9787],[-774,9829],[-777,9836],[-786,9858],[-791,9872],[-801,9895],[-805,9905],[-849,10008],[-880,10067],[-895,10090],[-908,10110],[-928,10138],[-936,10149],[-948,10164],[-957,10175],[-963,10182],[-986,10208],[-1034,10258],[-1080,10305],[-1105,10331],[-1155,10382],[-1164,10390],[-1196,10423],[-1218,10445],[-1228,10454],[-1246,10470],[-1265,10485],[-1283,10499],[-1300,10510],[-1317,10522],[-1344,10538],[-1367,10551],[-1378,10557],[-1407,10574],[-1419,10580],[-1495,10622],[-1556,10656],[-1586,10673],[-1631,10698],[-1660,10714],[-1677,10723],[-1703,10738],[-1734,10755],[-1776,10779],[-1811,10798],[-1859,10825],[-1920,10858],[-1978,10891],[-2025,10922],[-2064,10952],[-2095,10978],[-2116,10998],[-2141,11024],[-2166,11051],[-2181,11070],[-2208,11104],[-2225,11128],[-2294,11222],[-2342,11288],[-2379,11339],[-2423,11399],[-2459,11449],[-2500,11506],[-2613,11663],[-2862,12006],[-2866,12011],[-2882,12033],[-2936,12109],[-2938,12111],[-2960,12140],[-2981,12170],[-2999,12193],[-3016,12215],[-3037,12239],[-3054,12258],[-3073,12278],[-3091,12296],[-3112,12315],[-3132,12332],[-3155,12351],[-3178,12369],[-3309,12470],[-3329,12486],[-3346,12500],[-3363,12515],[-3378,12529],[-3395,12546],[-3412,12563],[-3430,12583],[-3446,12602],[-3460,12618],[-3475,12637],[-3490,12656],[-3505,12678],[-3561,12759],[-3586,12796],[-3595,12809],[-3959,13341],[-3984,13379],[-3998,13400],[-4012,13423],[-4017,13432],[-4025,13446],[-4036,13468],[-4045,13486],[-4059,13516],[-4081,13569],[-4215,13896],[-4423,14404],[-4438,14438],[-4450,14464],[-4461,14485],[-4477,14516],[-4490,14537],[-4503,14558],[-4522,14587],[-4708,14866],[-4717,14881],[-4733,14907],[-4745,14930],[-4760,14962],[-4773,14993],[-4776,15e3],[-4785,15026],[-4789,15039],[-4798,15068],[-4804,15093],[-4809,15117],[-4814,15144],[-4822,15185],[-4825,15199],[-4826,15206],[-4826,15210],[-4831,15237],[-4844,15278],[-4847,15320],[-4850,15335],[-4854,15358],[-4871,15449],[-4875,15469],[-4884,15503],[-4890,15526],[-4897,15550],[-4908,15581],[-4921,15613],[-4976,15734],[-4993,15772],[-5007,15806],[-5025,15852],[-5073,15984],[-5130,16140],[-5151,16194],[-5175,16246],[-5196,16287],[-5226,16344],[-5283,16448],[-5313,16502],[-5342,16555],[-5369,16603],[-5397,16646],[-5427,16687],[-5467,16736],[-5552,16838],[-5622,16917],[-5631,16927],[-5670,16974],[-5746,17065],[-5786,17113],[-5824,17163],[-5861,17222],[-5899,17287],[-5937,17352],[-5987,17433],[-6021,17493],[-6054,17558],[-6086,17624],[-6103,17661],[-6109,17673],[-6118,17691],[-6120,17694],[-6122,17698],[-6127,17707],[-6155,17765],[-6161,17776],[-6172,17800],[-6192,17839],[-6206,17870],[-6221,17900],[-6251,17961],[-6273,18006],[-6280,18020],[-6296,18053],[-6311,18084],[-6316,18095],[-6341,18146],[-6350,18163],[-6379,18222],[-6395,18254],[-6405,18275],[-6416,18296],[-6431,18328],[-6448,18367],[-6462,18404],[-6478,18450],[-6495,18498],[-6505,18527],[-6508,18540],[-6512,18551],[-6525,18583],[-6544,18628],[-6552,18645],[-6569,18681],[-6593,18733],[-6615,18782],[-6622,18797],[-6629,18812],[-6641,18837],[-6658,18869],[-6676,18901],[-6694,18928],[-6727,18976],[-6746,19003],[-6767,19033],[-6786,19060],[-6811,19096],[-6834,19127],[-6850,19149],[-6888,19194],[-6931,19241],[-6963,19276],[-6985,19302],[-6996,19315],[-7007,19329],[-7017,19343],[-7027,19357],[-7032,19365],[-7052,19397],[-7074,19432],[-7093,19462],[-7115,19494],[-7135,19521],[-7157,19548],[-7170,19562],[-7186,19579],[-7206,19600],[-7235,19626],[-7256,19642],[-7301,19676],[-7349,19712],[-7366,19725],[-7379,19735],[-7391,19745],[-7404,19756],[-7417,19768],[-7440,19791],[-7458,19810],[-7468,19821],[-7473,19827],[-7484,19840],[-7497,19856],[-7510,19874],[-7524,19895],[-7541,19922],[-7551,19939],[-7562,19960],[-7576,19988],[-7599,20039],[-7609,20059],[-7610,20060],[-7624,20089],[-7628,20098],[-7655,20156],[-7657,20160],[-7664,20174],[-7668,20183],[-7681,20210],[-7724,20300],[-7820,20504],[-7853,20574],[-7869,20607],[-7885,20639],[-7904,20676],[-7917,20699],[-7947,20746],[-8075,20932],[-8082,20943],[-8083,20944],[-8112,20986],[-8205,21123],[-8213,21135],[-8258,21203],[-8268,21221],[-8295,21271],[-8375,21466],[-8404,21525],[-8435,21581],[-8498,21688],[-8505,21703],[-8546,21794],[-8585,21892],[-8614,21964],[-8667,22093],[-8681,22127],[-8703,22179],[-8718,22215],[-8730,22244],[-8757,22315],[-8774,22366],[-8881,22672],[-8909,22751],[-8950,22869],[-8964,22909],[-9044,23092],[-9055,23117],[-9064,23136],[-9096,23209],[-9194,23427],[-9204,23453],[-9458,24024],[-9536,24201],[-9566,24273],[-9596,24369],[-9745,24867],[-9769,24952],[-9791,25053],[-9798,25129],[-9799,25238],[-9798,25355],[-9796,25511],[-9781,25764],[-9780,25806],[-9782,25838],[-9784,25874],[-9789,25920],[-9793,25955],[-9795,25977],[-9797,25998],[-9799,26018],[-9802,26042],[-9804,26063],[-9805,26072],[-9807,26095],[-9807,26098],[-9810,26119],[-9819,26203],[-9826,26250],[-9833,26283],[-9839,26309],[-9842,26320],[-9851,26352],[-9874,26428],[-9883,26457],[-9906,26531],[-9916,26564],[-9922,26583],[-9931,26614],[-9938,26635],[-9955,26693],[-9964,26722],[-9977,26765],[-9985,26792],[-9994,26822],[-10007,26864],[-10013,26886],[-10019,26909],[-10033,26973],[-10052,27089],[-10068,27184],[-10075,27224],[-10080,27257],[-10087,27298],[-10089,27311],[-10094,27344],[-10100,27384],[-10108,27432],[-10113,27464],[-10116,27486],[-10121,27521],[-10128,27564],[-10129,27569],[-10131,27583],[-10137,27625],[-10139,27656],[-10141,27687],[-10141,27712],[-10141,27725],[-10141,27743],[-10139,27783],[-10137,27802],[-10135,27821],[-10131,27848],[-10127,27871],[-10121,27907],[-10099,28007],[-10081,28092],[-10074,28122],[-10065,28165],[-10059,28195],[-10054,28215],[-10049,28240],[-10045,28256],[-10041,28276],[-10038,28292],[-10036,28306],[-10033,28328],[-10031,28347],[-10029,28363],[-10029,28367],[-10026,28404],[-10025,28431],[-10025,28460],[-10025,28487],[-10026,28535],[-10030,28617],[-10031,28633],[-10031,28657],[-10029,28694],[-10027,28722],[-10024,28746],[-10015,28823],[-10009,28873],[-10005,28906],[-10003,28924],[-9999,28955],[-9995,28988],[-9978,29134],[-9971,29196],[-9967,29227],[-9966,29246],[-9965,29260],[-9964,29276],[-9964,29293],[-9963,29310],[-9963,29328],[-9964,29351],[-9964,29371],[-9965,29387],[-9967,29404],[-9968,29421],[-9970,29437],[-9972,29450],[-9974,29463],[-9976,29475],[-9978,29489],[-9981,29504],[-9987,29533],[-9989,29547],[-9995,29576],[-9997,29585],[-1e4,29597],[-10002,29610],[-10006,29626],[-10018,29689],[-10020,29698],[-10021,29702],[-10029,29744],[-10035,29773],[-10038,29793],[-10040,29805],[-10042,29818],[-10042,29823],[-10046,29859],[-10048,29899],[-10048,29923],[-10048,29945],[-10046,29974],[-10042,30017],[-10037,30064],[-10028,30155],[-10026,30177],[-10025,30184],[-10024,30199],[-10023,30210],[-10022,30225],[-10022,30239],[-10021,30265],[-10021,30286],[-10022,30312],[-10022,30318],[-10023,30330],[-10024,30341],[-10026,30355],[-10029,30379],[-10031,30397],[-10035,30423],[-10040,30447],[-10047,30474],[-10061,30524],[-10066,30537],[-10069,30545],[-10073,30559],[-10082,30581],[-10091,30603],[-10102,30626],[-10115,30652],[-10127,30674],[-10143,30702],[-10156,30723],[-10163,30734],[-10187,30776],[-10198,30794],[-10214,30822],[-10232,30852],[-10240,30865],[-10246,30874],[-10253,30884],[-10263,30898],[-10273,30911],[-10290,30932],[-10296,30940],[-10307,30954],[-10318,30966],[-10331,30978],[-10343,30991],[-10354,31002],[-10365,31013],[-10391,31035],[-10401,31043],[-10432,31069],[-10447,31081],[-10462,31093],[-10493,31118],[-10507,31129],[-10520,31139],[-10537,31153],[-10550,31163],[-10564,31175],[-10580,31188],[-10601,31207],[-10618,31223],[-10631,31235],[-10642,31247],[-10650,31255],[-10657,31263],[-10669,31278],[-10686,31300],[-10703,31325],[-10723,31356],[-10738,31382],[-10752,31410],[-10769,31442],[-10784,31472],[-10799,31504],[-10812,31533],[-10825,31562],[-10846,31607],[-10863,31640],[-10885,31680],[-10915,31732],[-10931,31759],[-10935,31766],[-10941,31777],[-10947,31787],[-10953,31798],[-10959,31812],[-10964,31823],[-10969,31835],[-10975,31853],[-10980,31869],[-10985,31885],[-10989,31908],[-10992,31927],[-10995,31948],[-10997,31971],[-11e3,32003],[-11001,32022],[-11003,32043],[-11005,32062],[-11007,32078],[-11011,32095],[-11015,32112],[-11021,32129],[-11025,32141],[-11029,32152],[-11034,32163],[-11041,32178],[-11053,32199],[-11059,32209],[-11065,32218],[-11071,32226],[-11078,32235],[-11086,32245],[-11094,32254],[-11101,32261],[-11116,32276],[-11124,32283],[-11141,32298],[-11173,32325],[-11194,32342],[-11215,32360],[-11225,32368],[-11234,32376],[-11243,32385],[-11252,32395],[-11262,32406],[-11277,32425],[-11293,32445],[-11312,32470],[-11321,32482],[-11328,32491],[-11337,32500],[-11344,32507],[-11354,32516],[-11363,32524],[-11378,32535],[-11391,32545],[-11441,32580],[-11452,32588],[-11458,32595],[-11464,32602],[-11468,32608],[-11473,32615],[-11477,32624],[-11479,32631],[-11481,32638],[-11483,32645],[-11484,32656],[-11484,32664],[-11485,32673],[-11485,32717],[-11484,32746],[-11484,32805],[-11484,32832],[-11484,32848],[-11484,32857],[-11485,32864],[-11486,32871],[-11489,32885],[-11508,32950],[-11512,32964],[-11514,32969],[-11517,32974],[-11520,32980],[-11523,32987],[-11528,32994],[-11534,33001],[-11544,33012],[-11565,33035],[-11571,33040],[-11577,33046],[-11582,33050],[-11588,33055],[-11594,33058],[-11600,33061],[-11606,33064],[-11613,33068],[-11632,33077],[-11635,33078],[-11646,33084],[-11649,33086],[-11657,33090],[-11660,33091],[-11663,33092],[-11665,33093],[-11667,33094],[-11670,33095],[-11673,33096],[-11675,33097],[-11678,33098],[-11680,33098],[-11686,33100],[-11694,33102],[-11699,33104],[-11703,33105],[-11707,33106],[-11711,33108],[-11715,33110],[-11719,33112],[-11722,33113],[-11740,33125]],src:["shenyang-dalian","shenyang-yingkou","yingkou-dalian"]},{code:"G8064",stops:[["\u6C88\u9633","Shenyang",927,927,0],["\u8FBD\u9633","Liaoyang",949,951,173],["\u74E6\u623F\u5E97\u897F","Wafangdian West",1002,1004,581],["\u5927\u8FDE\u5317","Dalian North",1028,1028,914]],path:[[3259,2304],[3261,2305],[3247,2330],[3245,2334],[3239,2347],[3237,2351],[3231,2363],[3231,2365],[3230,2367],[3220,2386],[3211,2400],[3202,2415],[3200,2418],[3196,2426],[3192,2432],[3183,2448],[3181,2452],[3180,2455],[3177,2459],[3175,2465],[3174,2467],[3172,2471],[3170,2479],[3124,2620],[3122,2625],[3120,2631],[3110,2659],[3109,2664],[3108,2668],[3107,2672],[3106,2675],[3105,2678],[3104,2682],[3104,2685],[3103,2690],[3102,2695],[3102,2699],[3101,2703],[3101,2707],[3101,2712],[3101,2719],[3102,2725],[3102,2729],[3102,2734],[3103,2738],[3104,2745],[3105,2749],[3106,2754],[3108,2766],[3163,3028],[3166,3045],[3170,3061],[3175,3076],[3179,3089],[3184,3100],[3189,3111],[3198,3128],[3210,3146],[3231,3175],[3297,3266],[3308,3282],[3314,3291],[3328,3311],[3338,3330],[3346,3347],[3352,3361],[3358,3379],[3364,3399],[3367,3418],[3371,3442],[3371,3456],[3371,3481],[3371,3507],[3369,3550],[3368,3591],[3368,3595],[3367,3609],[3366,3625],[3365,3645],[3359,3778],[3359,3787],[3358,3802],[3358,3813],[3357,3832],[3357,3839],[3356,3869],[3354,3908],[3352,3937],[3351,3958],[3350,3989],[3348,4050],[3345,4108],[3342,4173],[3339,4255],[3337,4315],[3335,4358],[3333,4393],[3332,4401],[3329,4435],[3327,4452],[3324,4473],[3320,4498],[3310,4543],[3300,4592],[3284,4667],[3276,4707],[3244,4855],[3226,4939],[3213,4999],[3194,5088],[3177,5168],[3165,5222],[3155,5269],[3117,5451],[3087,5591],[3057,5730],[3034,5837],[3029,5863],[3026,5876],[3024,5889],[3016,5943],[3004,6072],[2983,6270],[2979,6317],[2972,6371],[2961,6427],[2947,6483],[2929,6537],[2886,6649],[2872,6681],[2858,6712],[2851,6727],[2701,7008],[2681,7047],[2663,7078],[2649,7103],[2635,7124],[2623,7142],[2608,7163],[2592,7183],[2576,7203],[2554,7228],[2536,7247],[2511,7271],[2501,7280],[2478,7300],[2463,7312],[2408,7352],[2391,7363],[2369,7376],[2342,7391],[2305,7411],[2200,7466],[2144,7495],[2066,7535],[1905,7618],[1804,7670],[1740,7703],[1715,7717],[1692,7731],[1675,7741],[1651,7756],[1640,7764],[1593,7799],[1552,7832],[1544,7839],[1509,7868],[1471,7899],[1446,7920],[1408,7951],[1400,7957],[1394,7962],[1378,7976],[1370,7997],[1344,8004],[1327,8018],[1320,8024],[1303,8038],[1292,8046],[1283,8054],[1268,8067],[1222,8106],[1101,8205],[1036,8258],[969,8313],[825,8432],[809,8444],[795,8454],[781,8463],[769,8471],[743,8486],[708,8505],[645,8535],[641,8537],[626,8544],[519,8596],[437,8634],[401,8649],[347,8667],[320,8674],[287,8681],[113,8713],[85,8720],[27,8738],[-15,8754],[-54,8771],[-102,8796],[-146,8823],[-180,8847],[-220,8878],[-386,9011],[-415,9034],[-436,9053],[-460,9076],[-477,9095],[-493,9113],[-509,9133],[-531,9162],[-553,9196],[-580,9245],[-602,9291],[-619,9336],[-633,9384],[-640,9410],[-646,9438],[-651,9461],[-661,9512],[-668,9544],[-670,9554],[-673,9565],[-676,9576],[-678,9586],[-682,9598],[-685,9610],[-688,9618],[-693,9634],[-699,9649],[-707,9668],[-714,9686],[-722,9706],[-726,9716],[-739,9746],[-740,9749],[-743,9756],[-756,9787],[-774,9829],[-777,9836],[-786,9858],[-791,9872],[-801,9895],[-805,9905],[-849,10008],[-880,10067],[-895,10090],[-908,10110],[-928,10138],[-936,10149],[-948,10164],[-957,10175],[-963,10182],[-986,10208],[-1034,10258],[-1080,10305],[-1105,10331],[-1155,10382],[-1164,10390],[-1196,10423],[-1218,10445],[-1228,10454],[-1246,10470],[-1265,10485],[-1283,10499],[-1300,10510],[-1317,10522],[-1344,10538],[-1367,10551],[-1378,10557],[-1407,10574],[-1419,10580],[-1495,10622],[-1556,10656],[-1586,10673],[-1631,10698],[-1660,10714],[-1677,10723],[-1703,10738],[-1734,10755],[-1776,10779],[-1811,10798],[-1859,10825],[-1920,10858],[-1978,10891],[-2025,10922],[-2064,10952],[-2095,10978],[-2116,10998],[-2141,11024],[-2166,11051],[-2181,11070],[-2208,11104],[-2225,11128],[-2294,11222],[-2342,11288],[-2379,11339],[-2423,11399],[-2459,11449],[-2500,11506],[-2613,11663],[-2862,12006],[-2866,12011],[-2882,12033],[-2936,12109],[-2938,12111],[-2960,12140],[-2981,12170],[-2999,12193],[-3016,12215],[-3037,12239],[-3054,12258],[-3073,12278],[-3091,12296],[-3112,12315],[-3132,12332],[-3155,12351],[-3178,12369],[-3309,12470],[-3329,12486],[-3346,12500],[-3363,12515],[-3378,12529],[-3395,12546],[-3412,12563],[-3430,12583],[-3446,12602],[-3460,12618],[-3475,12637],[-3490,12656],[-3505,12678],[-3561,12759],[-3586,12796],[-3595,12809],[-3959,13341],[-3984,13379],[-3998,13400],[-4012,13423],[-4017,13432],[-4025,13446],[-4036,13468],[-4045,13486],[-4059,13516],[-4081,13569],[-4215,13896],[-4423,14404],[-4438,14438],[-4450,14464],[-4461,14485],[-4477,14516],[-4490,14537],[-4503,14558],[-4522,14587],[-4708,14866],[-4717,14881],[-4733,14907],[-4745,14930],[-4760,14962],[-4773,14993],[-4776,15e3],[-4785,15026],[-4789,15039],[-4798,15068],[-4804,15093],[-4809,15117],[-4814,15144],[-4822,15185],[-4825,15199],[-4826,15206],[-4829,15224],[-4830,15228],[-4847,15320],[-4850,15335],[-4854,15358],[-4871,15449],[-4875,15469],[-4884,15503],[-4890,15526],[-4897,15550],[-4908,15581],[-4921,15613],[-4976,15734],[-4993,15772],[-5007,15806],[-5025,15852],[-5073,15984],[-5130,16140],[-5151,16194],[-5175,16246],[-5196,16287],[-5226,16344],[-5283,16448],[-5313,16502],[-5342,16555],[-5369,16603],[-5397,16646],[-5427,16687],[-5467,16736],[-5552,16838],[-5622,16917],[-5631,16927],[-5670,16974],[-5746,17065],[-5786,17113],[-5824,17163],[-5861,17222],[-5899,17287],[-5937,17352],[-5987,17433],[-6021,17493],[-6054,17558],[-6086,17624],[-6103,17661],[-6109,17673],[-6118,17691],[-6120,17694],[-6122,17698],[-6127,17707],[-6155,17765],[-6161,17776],[-6172,17800],[-6192,17839],[-6206,17870],[-6221,17900],[-6251,17961],[-6273,18006],[-6280,18020],[-6296,18053],[-6311,18084],[-6316,18095],[-6341,18146],[-6350,18163],[-6379,18222],[-6395,18254],[-6405,18275],[-6416,18296],[-6431,18328],[-6448,18367],[-6462,18404],[-6478,18450],[-6495,18498],[-6505,18527],[-6508,18540],[-6512,18551],[-6525,18583],[-6544,18628],[-6552,18645],[-6569,18681],[-6593,18733],[-6615,18782],[-6622,18797],[-6629,18812],[-6641,18837],[-6658,18869],[-6676,18901],[-6694,18928],[-6727,18976],[-6746,19003],[-6767,19033],[-6786,19060],[-6811,19096],[-6834,19127],[-6850,19149],[-6888,19194],[-6931,19241],[-6963,19276],[-6985,19302],[-6996,19315],[-7007,19329],[-7017,19343],[-7027,19357],[-7032,19365],[-7052,19397],[-7074,19432],[-7093,19462],[-7115,19494],[-7135,19521],[-7157,19548],[-7170,19562],[-7186,19579],[-7206,19600],[-7235,19626],[-7256,19642],[-7301,19676],[-7349,19712],[-7366,19725],[-7379,19735],[-7391,19745],[-7404,19756],[-7417,19768],[-7440,19791],[-7458,19810],[-7468,19821],[-7473,19827],[-7484,19840],[-7497,19856],[-7510,19874],[-7524,19895],[-7541,19922],[-7551,19939],[-7562,19960],[-7576,19988],[-7599,20039],[-7609,20059],[-7610,20060],[-7624,20089],[-7628,20098],[-7655,20156],[-7657,20160],[-7664,20174],[-7668,20183],[-7681,20210],[-7724,20300],[-7820,20504],[-7853,20574],[-7869,20607],[-7885,20639],[-7904,20676],[-7917,20699],[-7947,20746],[-8075,20932],[-8082,20943],[-8083,20944],[-8112,20986],[-8205,21123],[-8213,21135],[-8258,21203],[-8268,21221],[-8295,21271],[-8375,21466],[-8404,21525],[-8435,21581],[-8498,21688],[-8505,21703],[-8546,21794],[-8585,21892],[-8614,21964],[-8667,22093],[-8681,22127],[-8703,22179],[-8718,22215],[-8730,22244],[-8757,22315],[-8774,22366],[-8881,22672],[-8909,22751],[-8950,22869],[-8964,22909],[-9044,23092],[-9055,23117],[-9064,23136],[-9096,23209],[-9194,23427],[-9204,23453],[-9458,24024],[-9536,24201],[-9566,24273],[-9596,24369],[-9745,24867],[-9769,24952],[-9791,25053],[-9798,25129],[-9799,25238],[-9798,25355],[-9796,25511],[-9781,25764],[-9780,25806],[-9782,25838],[-9784,25874],[-9789,25920],[-9793,25955],[-9795,25977],[-9797,25998],[-9799,26018],[-9803,26021],[-9799,26018],[-9802,26042],[-9804,26063],[-9805,26072],[-9807,26095],[-9807,26098],[-9810,26119],[-9819,26203],[-9826,26250],[-9833,26283],[-9839,26309],[-9842,26320],[-9851,26352],[-9874,26428],[-9883,26457],[-9906,26531],[-9916,26564],[-9922,26583],[-9931,26614],[-9938,26635],[-9955,26693],[-9964,26722],[-9977,26765],[-9985,26792],[-9994,26822],[-10007,26864],[-10013,26886],[-10019,26909],[-10033,26973],[-10052,27089],[-10068,27184],[-10075,27224],[-10080,27257],[-10087,27298],[-10089,27311],[-10094,27344],[-10100,27384],[-10108,27432],[-10113,27464],[-10116,27486],[-10121,27521],[-10128,27564],[-10129,27569],[-10131,27583],[-10137,27625],[-10139,27656],[-10141,27687],[-10141,27712],[-10141,27725],[-10141,27743],[-10139,27783],[-10137,27802],[-10135,27821],[-10131,27848],[-10127,27871],[-10121,27907],[-10099,28007],[-10081,28092],[-10074,28122],[-10065,28165],[-10059,28195],[-10054,28215],[-10049,28240],[-10045,28256],[-10041,28276],[-10038,28292],[-10036,28306],[-10033,28328],[-10031,28347],[-10029,28363],[-10029,28367],[-10026,28404],[-10025,28431],[-10025,28460],[-10025,28487],[-10026,28535],[-10030,28617],[-10031,28633],[-10031,28657],[-10029,28694],[-10027,28722],[-10024,28746],[-10015,28823],[-10009,28873],[-10005,28906],[-10003,28924],[-9999,28955],[-9995,28988],[-9978,29134],[-9971,29196],[-9967,29227],[-9966,29246],[-9965,29260],[-9964,29276],[-9964,29293],[-9963,29310],[-9963,29328],[-9964,29351],[-9964,29371],[-9965,29387],[-9967,29404],[-9968,29421],[-9970,29437],[-9972,29450],[-9974,29463],[-9976,29475],[-9978,29489],[-9981,29504],[-9987,29533],[-9989,29547],[-9995,29576],[-9997,29585],[-1e4,29597],[-10002,29610],[-10006,29626],[-10018,29689],[-10020,29698],[-10021,29702],[-10029,29744],[-10035,29773],[-10038,29793],[-10040,29805],[-10042,29818],[-10042,29823],[-10046,29859],[-10048,29899],[-10048,29923],[-10048,29945],[-10046,29974],[-10042,30017],[-10037,30064],[-10028,30155],[-10026,30177],[-10025,30184],[-10024,30199],[-10023,30210],[-10022,30225],[-10022,30239],[-10021,30265],[-10021,30286],[-10022,30312],[-10022,30318],[-10023,30330],[-10024,30341],[-10026,30355],[-10029,30379],[-10031,30397],[-10035,30423],[-10040,30447],[-10047,30474],[-10061,30524],[-10066,30537],[-10069,30545],[-10073,30559],[-10082,30581],[-10091,30603],[-10102,30626],[-10115,30652],[-10127,30674],[-10143,30702],[-10156,30723],[-10163,30734],[-10187,30776],[-10198,30794],[-10214,30822],[-10232,30852],[-10240,30865],[-10246,30874],[-10253,30884],[-10263,30898],[-10273,30911],[-10290,30932],[-10296,30940],[-10307,30954],[-10318,30966],[-10331,30978],[-10343,30991],[-10354,31002],[-10365,31013],[-10391,31035],[-10401,31043],[-10432,31069],[-10447,31081],[-10462,31093],[-10493,31118],[-10507,31129],[-10520,31139],[-10537,31153],[-10550,31163],[-10564,31175],[-10580,31188],[-10601,31207],[-10618,31223],[-10631,31235],[-10642,31247],[-10650,31255],[-10657,31263],[-10669,31278],[-10686,31300],[-10703,31325],[-10723,31356],[-10738,31382],[-10752,31410],[-10769,31442],[-10784,31472],[-10799,31504],[-10812,31533],[-10825,31562],[-10846,31607],[-10863,31640],[-10885,31680],[-10915,31732],[-10931,31759],[-10935,31766],[-10941,31777],[-10947,31787],[-10953,31798],[-10959,31812],[-10964,31823],[-10969,31835],[-10975,31853],[-10980,31869],[-10985,31885],[-10989,31908],[-10992,31927],[-10995,31948],[-10997,31971],[-11e3,32003],[-11001,32022],[-11003,32043],[-11005,32062],[-11007,32078],[-11011,32095],[-11015,32112],[-11021,32129],[-11025,32141],[-11029,32152],[-11034,32163],[-11041,32178],[-11053,32199],[-11059,32209],[-11065,32218],[-11071,32226],[-11078,32235],[-11086,32245],[-11094,32254],[-11101,32261],[-11116,32276],[-11124,32283],[-11141,32298],[-11173,32325],[-11194,32342],[-11215,32360],[-11225,32368],[-11234,32376],[-11243,32385],[-11252,32395],[-11262,32406],[-11277,32425],[-11293,32445],[-11312,32470],[-11321,32482],[-11328,32491],[-11337,32500],[-11344,32507],[-11354,32516],[-11363,32524],[-11378,32535],[-11391,32545],[-11441,32580],[-11452,32588],[-11458,32595],[-11464,32602],[-11468,32608],[-11473,32615],[-11477,32624],[-11479,32631],[-11481,32638],[-11483,32645],[-11484,32656],[-11484,32664],[-11485,32673],[-11485,32717],[-11484,32746],[-11484,32805],[-11484,32832],[-11484,32848],[-11484,32857],[-11485,32864],[-11486,32871],[-11489,32885],[-11508,32950],[-11512,32964],[-11514,32969],[-11517,32974],[-11520,32980],[-11523,32987],[-11528,32994],[-11534,33001],[-11544,33012],[-11565,33035],[-11571,33040],[-11577,33046],[-11582,33050],[-11588,33055],[-11594,33058],[-11600,33061],[-11606,33064],[-11613,33068],[-11632,33077],[-11635,33078],[-11646,33084],[-11649,33086],[-11657,33090],[-11660,33091],[-11663,33092],[-11665,33093],[-11667,33094],[-11670,33095],[-11673,33096],[-11675,33097],[-11678,33098],[-11680,33098],[-11686,33100],[-11694,33102],[-11699,33104],[-11703,33105],[-11707,33106],[-11711,33108],[-11715,33110],[-11719,33112],[-11722,33113],[-11740,33125]],src:["liaoyang-dalian","shenyang-dalian","shenyang-liaoyang","shenyang-wafangdian","wafangdian-dalian"]},{code:"G8063",stops:[["\u5927\u8FDE\u5317","Dalian North",735,735,0],["\u9C85\u9C7C\u5708","Bayuquan",772,774,401],["\u76D6\u5DDE\u897F","Gaizhou West",785,787,491],["\u6D77\u57CE\u897F","Haicheng West",806,808,606],["\u6C88\u9633","Shenyang",844,844,915]],path:[[-11740,33125],[-11722,33113],[-11719,33112],[-11715,33110],[-11711,33108],[-11707,33106],[-11703,33105],[-11699,33104],[-11694,33102],[-11686,33100],[-11680,33098],[-11678,33098],[-11675,33097],[-11673,33096],[-11670,33095],[-11667,33094],[-11665,33093],[-11663,33092],[-11660,33091],[-11657,33090],[-11649,33086],[-11646,33084],[-11635,33078],[-11632,33077],[-11613,33068],[-11606,33064],[-11600,33061],[-11594,33058],[-11588,33055],[-11582,33050],[-11577,33046],[-11571,33040],[-11565,33035],[-11544,33012],[-11534,33001],[-11528,32994],[-11523,32987],[-11520,32980],[-11517,32974],[-11514,32969],[-11512,32964],[-11508,32950],[-11489,32885],[-11486,32871],[-11485,32864],[-11484,32857],[-11484,32848],[-11484,32832],[-11484,32805],[-11484,32746],[-11485,32717],[-11485,32673],[-11484,32664],[-11484,32656],[-11483,32645],[-11481,32638],[-11479,32631],[-11477,32624],[-11473,32615],[-11468,32608],[-11464,32602],[-11458,32595],[-11452,32588],[-11441,32580],[-11391,32545],[-11378,32535],[-11363,32524],[-11354,32516],[-11344,32507],[-11337,32500],[-11328,32491],[-11321,32482],[-11312,32470],[-11293,32445],[-11277,32425],[-11262,32406],[-11252,32395],[-11243,32385],[-11234,32376],[-11225,32368],[-11215,32360],[-11194,32342],[-11173,32325],[-11141,32298],[-11124,32283],[-11116,32276],[-11101,32261],[-11094,32254],[-11086,32245],[-11078,32235],[-11071,32226],[-11065,32218],[-11059,32209],[-11053,32199],[-11041,32178],[-11034,32163],[-11029,32152],[-11025,32141],[-11021,32129],[-11015,32112],[-11011,32095],[-11007,32078],[-11005,32062],[-11003,32043],[-11001,32022],[-11e3,32003],[-10997,31971],[-10995,31948],[-10992,31927],[-10989,31908],[-10985,31885],[-10980,31869],[-10975,31853],[-10969,31835],[-10964,31823],[-10959,31812],[-10953,31798],[-10947,31787],[-10941,31777],[-10935,31766],[-10931,31759],[-10915,31732],[-10885,31680],[-10863,31640],[-10846,31607],[-10825,31562],[-10812,31533],[-10799,31504],[-10784,31472],[-10769,31442],[-10752,31410],[-10738,31382],[-10723,31356],[-10703,31325],[-10686,31300],[-10669,31278],[-10657,31263],[-10650,31255],[-10642,31247],[-10631,31235],[-10618,31223],[-10601,31207],[-10580,31188],[-10564,31175],[-10550,31163],[-10537,31153],[-10520,31139],[-10507,31129],[-10493,31118],[-10462,31093],[-10447,31081],[-10432,31069],[-10401,31043],[-10391,31035],[-10365,31013],[-10354,31002],[-10343,30991],[-10331,30978],[-10318,30966],[-10307,30954],[-10296,30940],[-10290,30932],[-10273,30911],[-10263,30898],[-10253,30884],[-10246,30874],[-10240,30865],[-10232,30852],[-10214,30822],[-10198,30794],[-10187,30776],[-10163,30734],[-10156,30723],[-10143,30702],[-10127,30674],[-10115,30652],[-10102,30626],[-10091,30603],[-10082,30581],[-10073,30559],[-10069,30545],[-10066,30537],[-10061,30524],[-10047,30474],[-10040,30447],[-10035,30423],[-10031,30397],[-10029,30379],[-10026,30355],[-10024,30341],[-10023,30330],[-10022,30318],[-10022,30312],[-10021,30286],[-10021,30276],[-10021,30265],[-10022,30239],[-10022,30225],[-10023,30210],[-10024,30199],[-10025,30184],[-10026,30177],[-10028,30155],[-10037,30064],[-10042,30017],[-10046,29974],[-10048,29945],[-10048,29923],[-10048,29911],[-10048,29899],[-10046,29859],[-10042,29823],[-10042,29818],[-10040,29805],[-10038,29793],[-10035,29773],[-10029,29744],[-10021,29702],[-10020,29698],[-10018,29689],[-10006,29626],[-10002,29610],[-1e4,29597],[-9997,29585],[-9995,29576],[-9989,29547],[-9987,29533],[-9981,29504],[-9978,29489],[-9976,29475],[-9974,29463],[-9972,29450],[-9970,29437],[-9968,29421],[-9967,29404],[-9965,29387],[-9964,29371],[-9964,29351],[-9963,29328],[-9963,29310],[-9964,29293],[-9964,29276],[-9965,29260],[-9966,29246],[-9967,29227],[-9971,29196],[-9978,29134],[-9995,28988],[-9999,28955],[-10003,28924],[-10005,28906],[-10009,28873],[-10015,28823],[-10024,28746],[-10027,28722],[-10029,28694],[-10031,28657],[-10031,28633],[-10030,28617],[-10026,28535],[-10025,28487],[-10025,28460],[-10025,28431],[-10026,28404],[-10029,28367],[-10029,28363],[-10031,28347],[-10033,28328],[-10036,28306],[-10038,28292],[-10041,28276],[-10045,28256],[-10049,28240],[-10054,28215],[-10059,28195],[-10065,28165],[-10074,28122],[-10081,28092],[-10099,28007],[-10121,27907],[-10127,27871],[-10131,27848],[-10135,27821],[-10137,27802],[-10139,27783],[-10141,27743],[-10141,27725],[-10141,27712],[-10141,27687],[-10139,27656],[-10137,27625],[-10131,27583],[-10129,27569],[-10128,27564],[-10121,27521],[-10116,27486],[-10113,27464],[-10108,27432],[-10100,27384],[-10094,27344],[-10089,27311],[-10087,27298],[-10080,27257],[-10075,27224],[-10068,27184],[-10052,27089],[-10033,26973],[-10019,26909],[-10013,26886],[-10007,26864],[-9994,26822],[-9985,26792],[-9977,26765],[-9964,26722],[-9955,26693],[-9938,26635],[-9931,26614],[-9922,26583],[-9916,26564],[-9906,26531],[-9883,26457],[-9874,26428],[-9851,26352],[-9842,26320],[-9839,26309],[-9833,26283],[-9826,26250],[-9819,26203],[-9810,26119],[-9807,26098],[-9807,26095],[-9805,26072],[-9804,26063],[-9802,26042],[-9799,26018],[-9797,25998],[-9795,25977],[-9793,25955],[-9789,25920],[-9784,25874],[-9782,25838],[-9780,25806],[-9781,25764],[-9796,25511],[-9798,25355],[-9799,25238],[-9798,25129],[-9791,25053],[-9769,24952],[-9745,24867],[-9596,24369],[-9566,24273],[-9536,24201],[-9458,24024],[-9204,23453],[-9194,23427],[-9096,23209],[-9064,23136],[-9055,23117],[-9044,23092],[-8964,22909],[-8950,22869],[-8909,22751],[-8881,22672],[-8774,22366],[-8757,22315],[-8730,22244],[-8718,22215],[-8703,22179],[-8681,22127],[-8667,22093],[-8614,21964],[-8585,21892],[-8546,21794],[-8505,21703],[-8498,21688],[-8435,21581],[-8404,21525],[-8375,21466],[-8295,21271],[-8268,21221],[-8258,21203],[-8213,21135],[-8205,21123],[-8112,20986],[-8083,20944],[-8082,20943],[-8075,20932],[-7947,20746],[-7917,20699],[-7904,20676],[-7885,20639],[-7869,20607],[-7853,20574],[-7820,20504],[-7724,20300],[-7681,20210],[-7668,20183],[-7664,20174],[-7657,20160],[-7655,20156],[-7645,20129],[-7628,20098],[-7624,20089],[-7610,20060],[-7609,20059],[-7599,20039],[-7576,19988],[-7562,19960],[-7551,19939],[-7541,19922],[-7524,19895],[-7510,19874],[-7497,19856],[-7484,19840],[-7473,19827],[-7468,19821],[-7458,19810],[-7440,19791],[-7417,19768],[-7404,19756],[-7391,19745],[-7379,19735],[-7366,19725],[-7349,19712],[-7301,19676],[-7256,19642],[-7235,19626],[-7206,19600],[-7186,19579],[-7170,19562],[-7157,19548],[-7135,19521],[-7115,19494],[-7093,19462],[-7074,19432],[-7052,19397],[-7032,19365],[-7027,19357],[-7017,19343],[-7007,19329],[-6996,19315],[-6985,19302],[-6963,19276],[-6931,19241],[-6888,19194],[-6850,19149],[-6834,19127],[-6811,19096],[-6786,19060],[-6767,19033],[-6746,19003],[-6727,18976],[-6694,18928],[-6676,18901],[-6658,18869],[-6641,18837],[-6629,18812],[-6622,18797],[-6615,18782],[-6593,18733],[-6569,18681],[-6552,18645],[-6544,18628],[-6525,18583],[-6512,18551],[-6508,18540],[-6505,18527],[-6495,18498],[-6478,18450],[-6462,18404],[-6448,18367],[-6431,18328],[-6416,18296],[-6405,18275],[-6395,18254],[-6379,18222],[-6350,18163],[-6341,18146],[-6316,18095],[-6311,18084],[-6296,18053],[-6280,18020],[-6273,18006],[-6251,17961],[-6221,17900],[-6206,17870],[-6191,17839],[-6172,17801],[-6165,17786],[-6154,17765],[-6140,17728],[-6126,17708],[-6121,17698],[-6120,17694],[-6118,17691],[-6109,17673],[-6103,17661],[-6086,17624],[-6054,17558],[-6021,17493],[-5987,17433],[-5937,17352],[-5899,17287],[-5861,17222],[-5824,17163],[-5786,17113],[-5746,17065],[-5670,16974],[-5631,16927],[-5622,16917],[-5552,16838],[-5467,16736],[-5427,16687],[-5397,16646],[-5369,16603],[-5342,16555],[-5313,16502],[-5283,16448],[-5226,16344],[-5196,16287],[-5175,16246],[-5151,16194],[-5130,16140],[-5073,15984],[-5025,15852],[-5007,15806],[-4993,15772],[-4976,15734],[-4921,15613],[-4908,15581],[-4897,15550],[-4890,15526],[-4884,15503],[-4875,15469],[-4871,15449],[-4854,15358],[-4850,15335],[-4847,15320],[-4830,15228],[-4829,15224],[-4826,15206],[-4825,15199],[-4822,15185],[-4814,15144],[-4809,15117],[-4804,15093],[-4798,15068],[-4789,15039],[-4785,15026],[-4776,15e3],[-4773,14993],[-4760,14962],[-4745,14930],[-4733,14907],[-4717,14881],[-4708,14866],[-4522,14587],[-4503,14558],[-4490,14537],[-4477,14516],[-4461,14485],[-4450,14464],[-4438,14438],[-4423,14404],[-4215,13896],[-4081,13569],[-4059,13516],[-4045,13486],[-4036,13468],[-4025,13446],[-4017,13432],[-4012,13423],[-3998,13400],[-3984,13379],[-3959,13341],[-3595,12809],[-3586,12796],[-3561,12759],[-3505,12678],[-3490,12656],[-3475,12637],[-3460,12618],[-3446,12602],[-3430,12583],[-3412,12563],[-3395,12546],[-3378,12529],[-3363,12515],[-3346,12500],[-3329,12486],[-3309,12470],[-3178,12369],[-3155,12351],[-3132,12332],[-3112,12315],[-3091,12296],[-3073,12278],[-3054,12258],[-3037,12239],[-3016,12215],[-2999,12193],[-2981,12170],[-2960,12140],[-2938,12111],[-2936,12109],[-2902,12074],[-2882,12033],[-2866,12011],[-2862,12006],[-2613,11663],[-2500,11506],[-2459,11449],[-2423,11399],[-2379,11339],[-2342,11288],[-2294,11222],[-2225,11128],[-2208,11104],[-2181,11070],[-2166,11051],[-2141,11024],[-2116,10998],[-2095,10978],[-2064,10952],[-2025,10922],[-1978,10891],[-1920,10858],[-1859,10825],[-1811,10798],[-1776,10779],[-1734,10755],[-1703,10738],[-1677,10723],[-1660,10714],[-1631,10698],[-1586,10673],[-1556,10656],[-1495,10622],[-1419,10580],[-1407,10574],[-1378,10557],[-1367,10551],[-1344,10538],[-1317,10522],[-1300,10510],[-1283,10499],[-1265,10485],[-1246,10470],[-1228,10454],[-1218,10445],[-1196,10423],[-1164,10390],[-1155,10382],[-1105,10331],[-1080,10305],[-1034,10258],[-986,10208],[-963,10182],[-957,10175],[-948,10164],[-936,10149],[-928,10138],[-908,10110],[-895,10090],[-880,10067],[-849,10008],[-805,9905],[-801,9895],[-791,9872],[-786,9858],[-777,9836],[-774,9829],[-756,9787],[-743,9756],[-740,9749],[-739,9746],[-726,9716],[-722,9706],[-714,9686],[-707,9668],[-699,9649],[-693,9634],[-688,9618],[-685,9610],[-682,9598],[-678,9586],[-676,9576],[-673,9565],[-670,9554],[-668,9544],[-661,9512],[-651,9461],[-646,9438],[-640,9410],[-633,9384],[-619,9336],[-602,9291],[-580,9245],[-553,9196],[-531,9162],[-509,9133],[-493,9113],[-477,9095],[-460,9076],[-436,9053],[-415,9034],[-386,9011],[-220,8878],[-180,8847],[-146,8823],[-102,8796],[-54,8771],[-15,8754],[27,8738],[85,8720],[113,8713],[287,8681],[320,8674],[347,8667],[401,8649],[437,8634],[519,8596],[626,8544],[641,8537],[645,8535],[708,8505],[743,8486],[769,8471],[781,8463],[795,8454],[809,8444],[825,8432],[969,8313],[1036,8258],[1101,8205],[1222,8106],[1268,8067],[1283,8055],[1292,8047],[1302,8039],[1313,8030],[1325,8020],[1339,8008],[1397,7960],[1414,7946],[1436,7929],[1446,7920],[1471,7899],[1509,7868],[1544,7839],[1552,7832],[1593,7799],[1640,7764],[1651,7756],[1675,7741],[1692,7731],[1715,7717],[1740,7703],[1804,7670],[1905,7618],[2066,7535],[2144,7495],[2200,7466],[2305,7411],[2342,7391],[2369,7376],[2391,7363],[2408,7352],[2463,7312],[2478,7300],[2501,7280],[2511,7271],[2536,7247],[2554,7228],[2576,7203],[2592,7183],[2608,7163],[2623,7142],[2635,7124],[2649,7103],[2663,7078],[2681,7047],[2701,7008],[2851,6727],[2858,6712],[2872,6681],[2886,6649],[2929,6537],[2947,6483],[2961,6427],[2972,6371],[2979,6317],[2983,6270],[3004,6072],[3016,5943],[3024,5889],[3026,5876],[3029,5863],[3034,5837],[3057,5730],[3087,5591],[3117,5451],[3155,5269],[3165,5222],[3177,5168],[3194,5088],[3213,4999],[3226,4939],[3244,4855],[3276,4707],[3284,4667],[3300,4592],[3310,4543],[3320,4498],[3324,4473],[3327,4452],[3329,4435],[3332,4401],[3333,4393],[3335,4358],[3337,4315],[3339,4255],[3342,4173],[3345,4108],[3348,4050],[3350,3989],[3351,3958],[3352,3937],[3354,3908],[3356,3869],[3357,3839],[3357,3832],[3358,3813],[3358,3802],[3359,3787],[3359,3778],[3365,3645],[3366,3625],[3367,3609],[3368,3595],[3368,3591],[3369,3550],[3371,3507],[3371,3481],[3371,3456],[3371,3442],[3367,3418],[3364,3399],[3358,3379],[3352,3361],[3346,3347],[3338,3330],[3328,3311],[3314,3291],[3308,3282],[3297,3266],[3231,3175],[3210,3146],[3198,3128],[3189,3111],[3184,3100],[3179,3089],[3175,3076],[3170,3061],[3166,3045],[3163,3028],[3108,2766],[3106,2754],[3105,2749],[3104,2745],[3103,2738],[3102,2734],[3102,2729],[3102,2725],[3101,2719],[3101,2712],[3101,2707],[3101,2703],[3102,2699],[3102,2695],[3103,2690],[3104,2685],[3104,2682],[3105,2678],[3106,2675],[3107,2672],[3108,2668],[3109,2664],[3110,2659],[3120,2631],[3122,2625],[3124,2620],[3170,2479],[3172,2471],[3174,2467],[3175,2465],[3177,2459],[3180,2455],[3181,2452],[3183,2448],[3192,2432],[3196,2426],[3200,2418],[3202,2415],[3211,2400],[3220,2386],[3230,2367],[3231,2365],[3231,2363],[3237,2351],[3239,2347],[3245,2334],[3247,2330],[3261,2305],[3259,2304]],src:["bayuquan-shenyang","dalian-bayuquan","dalian-gaizhou","dalian-haicheng","gaizhou-shenyang","haicheng-shenyang"]},{code:"D7613",stops:[["\u6C88\u9633\u5317","Shenyang North",514,514,0],["\u672C\u6EAA","Benxi",549,551,368],["\u5357\u82AC\u5317","Nanfen North",561,563,403],["\u4E39\u4E1C","Dandong",606,606,743]],path:[[3607,2028],[3607,2029],[3563,2049],[3555,2053],[3551,2055],[3550,2055],[3546,2057],[3542,2059],[3503,2071],[3495,2074],[3492,2075],[3487,2076],[3462,2084],[3460,2084],[3456,2086],[3452,2087],[3448,2089],[3444,2091],[3439,2093],[3435,2094],[3426,2099],[3421,2102],[3418,2103],[3415,2105],[3413,2106],[3411,2107],[3407,2109],[3404,2112],[3400,2114],[3396,2117],[3393,2120],[3389,2123],[3374,2134],[3362,2143],[3360,2145],[3356,2148],[3353,2151],[3350,2153],[3348,2156],[3345,2160],[3341,2165],[3340,2166],[3338,2169],[3337,2171],[3336,2173],[3321,2198],[3296,2242],[3294,2246],[3292,2249],[3291,2251],[3288,2255],[3280,2266],[3271,2277],[3270,2279],[3268,2281],[3267,2284],[3265,2286],[3256,2302],[3256,2303],[3240,2329],[3239,2331],[3238,2334],[3237,2336],[3235,2341],[3234,2345],[3224,2370],[3220,2379],[3219,2382],[3218,2385],[3217,2387],[3216,2389],[3215,2391],[3214,2393],[3213,2395],[3211,2400],[3202,2415],[3200,2418],[3196,2426],[3192,2432],[3183,2448],[3181,2452],[3180,2455],[3177,2459],[3175,2465],[3174,2467],[3172,2471],[3170,2479],[3124,2620],[3122,2625],[3120,2631],[3110,2659],[3109,2664],[3108,2668],[3107,2672],[3106,2675],[3105,2678],[3104,2682],[3104,2685],[3103,2690],[3102,2695],[3102,2699],[3101,2703],[3101,2707],[3101,2712],[3101,2719],[3102,2725],[3102,2729],[3102,2734],[3103,2738],[3104,2745],[3105,2749],[3106,2754],[3108,2766],[3163,3028],[3166,3045],[3170,3061],[3175,3076],[3179,3089],[3184,3100],[3189,3111],[3198,3128],[3210,3146],[3231,3175],[3297,3266],[3308,3282],[3314,3291],[3328,3311],[3338,3330],[3346,3347],[3352,3361],[3358,3379],[3364,3399],[3367,3418],[3371,3442],[3371,3456],[3371,3481],[3371,3507],[3369,3550],[3368,3591],[3368,3595],[3367,3609],[3366,3625],[3366,3635],[3367,3645],[3367,3657],[3367,3661],[3368,3669],[3368,3676],[3368,3683],[3366,3731],[3365,3749],[3363,3763],[3362,3774],[3361,3782],[3361,3790],[3360,3795],[3359,3821],[3359,3827],[3358,3839],[3358,3842],[3356,3906],[3356,3914],[3354,3959],[3353,3992],[3352,4009],[3351,4041],[3349,4072],[3347,4110],[3346,4153],[3344,4201],[3341,4267],[3340,4306],[3340,4313],[3340,4320],[3341,4334],[3344,4346],[3346,4358],[3350,4371],[3355,4383],[3360,4394],[3367,4408],[3375,4421],[3384,4431],[3390,4439],[3397,4447],[3410,4458],[3425,4471],[3430,4475],[3441,4483],[3466,4503],[3489,4520],[3510,4536],[3528,4548],[3543,4557],[3558,4566],[3575,4575],[3616,4595],[3642,4608],[3686,4630],[3738,4656],[3792,4684],[3869,4726],[3964,4778],[3996,4796],[4048,4825],[4096,4851],[4130,4867],[4159,4879],[4199,4894],[4265,4917],[4325,4938],[4387,4960],[4410,4969],[4430,4978],[4451,4987],[4509,5018],[4536,5034],[4585,5065],[4680,5125],[4790,5193],[4845,5229],[4882,5249],[4905,5260],[4925,5269],[4931,5272],[4956,5283],[4967,5287],[4974,5289],[4998,5297],[5018,5303],[5035,5308],[5064,5316],[5105,5326],[5131,5333],[5138,5335],[5165,5344],[5183,5351],[5230,5371],[5255,5383],[5274,5393],[5299,5407],[5317,5418],[5330,5426],[5342,5435],[5386,5466],[5425,5495],[5440,5506],[5462,5523],[5474,5534],[5489,5548],[5499,5557],[5508,5567],[5527,5586],[5556,5626],[5579,5662],[5603,5705],[5607,5712],[5619,5733],[5650,5790],[5658,5804],[5670,5827],[5672,5830],[5680,5844],[5682,5848],[5685,5853],[5686,5855],[5696,5874],[5766,6002],[5776,6021],[5788,6042],[5801,6066],[5808,6079],[5817,6096],[5827,6113],[5838,6133],[5840,6137],[5854,6163],[5892,6232],[5904,6250],[5913,6262],[5929,6285],[5941,6301],[5965,6330],[6035,6406],[6052,6424],[6081,6455],[6105,6481],[6119,6496],[6194,6577],[6237,6623],[6341,6735],[6362,6758],[6430,6831],[6451,6853],[6489,6894],[6506,6913],[6522,6932],[6556,6968],[6565,6977],[6575,6988],[6578,6992],[6586,7002],[6603,7022],[6635,7065],[6658,7104],[6682,7154],[6720,7242],[6726,7256],[6747,7301],[6754,7316],[6757,7326],[6760,7335],[6762,7345],[6763,7361],[6762,7380],[6761,7401],[6759,7412],[6757,7425],[6754,7439],[6752,7448],[6745,7466],[6739,7480],[6732,7494],[6723,7509],[6718,7515],[6701,7536],[6692,7544],[6678,7556],[6671,7562],[6666,7566],[6659,7571],[6649,7577],[6645,7579],[6639,7582],[6629,7586],[6614,7592],[6601,7596],[6567,7605],[6486,7626],[6449,7636],[6429,7641],[6423,7643],[6414,7646],[6407,7649],[6401,7652],[6393,7656],[6390,7659],[6384,7663],[6377,7669],[6369,7677],[6363,7684],[6359,7689],[6357,7692],[6355,7694],[6354,7697],[6350,7703],[6345,7715],[6342,7722],[6340,7729],[6339,7734],[6338,7742],[6332,7772],[6332,7773],[6331,7778],[6329,7790],[6328,7796],[6326,7810],[6321,7839],[6327,7846],[6319,7846],[6313,7877],[6307,7912],[6305,7922],[6302,7940],[6301,7946],[6296,7968],[6295,7973],[6293,7979],[6285,7999],[6274,8019],[6270,8026],[6268,8028],[6254,8054],[6228,8103],[6218,8123],[6203,8164],[6190,8213],[6179,8269],[6174,8329],[6172,8388],[6170,8580],[6170,8665],[6173,8710],[6174,8727],[6177,8752],[6188,8825],[6200,8896],[6204,8927],[6212,9003],[6209,9552],[6209,9559],[6209,9572],[6209,9592],[6207,9616],[6208,9659],[6208,9670],[6208,9690],[6208,9729],[6207,9770],[6207,9787],[6206,9813],[6202,9838],[6195,9876],[6181,9936],[6171,9971],[6166,9989],[6163,1e4],[6162,10003],[6122,10151],[6071,10327],[6062,10359],[6052,10404],[6045,10444],[6042,10483],[6043,10528],[6047,10567],[6057,10613],[6068,10653],[6093,10720],[6103,10748],[6116,10778],[6130,10810],[6135,10820],[6174,10894],[6176,10897],[6197,10936],[6226,10990],[6240,11016],[6256,11047],[6262,11057],[6267,11066],[6270,11071],[6273,11076],[6280,11087],[6287,11098],[6294,11108],[6310,11129],[6338,11169],[6349,11184],[6441,11310],[6448,11319],[6553,11463],[6555,11465],[6567,11481],[6757,11750],[6761,11758],[6765,11765],[6775,11784],[6793,11817],[6809,11848],[6878,11979],[6882,11987],[7100,12399],[7121,12437],[7210,12607],[7222,12628],[7231,12642],[7250,12674],[7270,12703],[7290,12730],[7305,12752],[7315,12765],[7340,12799],[7454,12966],[7456,12969],[7564,13149],[7568,13156],[7579,13174],[7591,13193],[7604,13218],[7618,13249],[7628,13281],[7633,13302],[7639,13333],[7643,13355],[7645,13374],[7647,13384],[7648,13391],[7649,13400],[7649,13406],[7650,13481],[7651,13511],[7651,13515],[7651,13519],[7651,13523],[7651,13593],[7652,13617],[7652,13624],[7652,13635],[7652,13690],[7652,13695],[7652,13700],[7652,13706],[7654,13733],[7656,13756],[7659,13782],[7662,13804],[7669,13836],[7670,13841],[7678,13867],[7679,13872],[7680,13875],[7681,13879],[7745,14050],[7754,14072],[7757,14080],[7819,14244],[7822,14251],[7823,14254],[7827,14263],[7865,14362],[7878,14397],[7887,14420],[7945,14574],[7946,14577],[7957,14604],[7979,14658],[8009,14716],[8017,14730],[8162,14932],[8174,14947],[8190,14967],[8199,14979],[8235,15024],[8252,15046],[8319,15130],[8321,15133],[8436,15278],[8443,15288],[8479,15333],[8489,15345],[8523,15388],[8527,15392],[8532,15397],[8535,15401],[8567,15442],[8620,15510],[8623,15514],[8651,15549],[8664,15566],[8682,15589],[8697,15608],[8701,15612],[8831,15776],[8835,15782],[8843,15793],[8851,15803],[8859,15814],[8863,15819],[8866,15824],[8871,15832],[8882,15848],[8886,15854],[8890,15860],[8905,15885],[8915,15901],[8917,15904],[8923,15915],[8929,15927],[9043,16198],[9050,16215],[9055,16228],[9083,16300],[9085,16307],[9096,16334],[9097,16338],[9126,16413],[9131,16426],[9178,16548],[9181,16555],[9199,16599],[9206,16619],[9207,16620],[9241,16708],[9249,16727],[9260,16754],[9271,16778],[9285,16805],[9302,16835],[9319,16863],[9340,16894],[9361,16922],[9371,16934],[9385,16950],[9400,16967],[9417,16986],[9428,16998],[9432,17002],[9436,17006],[9458,17030],[9462,17035],[9471,17044],[9515,17092],[9538,17117],[9546,17126],[9560,17141],[9561,17142],[9573,17154],[9637,17224],[9717,17311],[9785,17387],[9802,17406],[9830,17442],[9847,17465],[9913,17555],[9921,17566],[9947,17602],[9950,17606],[9977,17643],[10002,17676],[10007,17684],[10016,17696],[10018,17698],[10046,17740],[10050,17746],[10058,17759],[10066,17773],[10076,17790],[10080,17799],[10099,17840],[10102,17848],[10108,17863],[10112,17875],[10120,17897],[10122,17906],[10124,17912],[10126,17920],[10126,17921],[10133,17951],[10139,17978],[10161,18121],[10162,18129],[10167,18164],[10169,18183],[10172,18205],[10174,18220],[10175,18227],[10190,18334],[10191,18343],[10197,18378],[10204,18412],[10210,18437],[10216,18459],[10223,18481],[10226,18488],[10241,18528],[10243,18534],[10265,18581],[10281,18610],[10294,18633],[10317,18667],[10378,18752],[10396,18777],[10485,18901],[10494,18912],[10531,18963],[10549,18990],[10555,18999],[10578,19031],[10583,19038],[10593,19051],[10602,19063],[10621,19089],[10625,19095],[10644,19122],[10663,19148],[10670,19157],[10677,19166],[10678,19168],[10684,19175],[10686,19178],[10711,19209],[10714,19212],[10735,19238],[10738,19242],[10763,19273],[10788,19303],[10794,19311],[10806,19325],[10852,19381],[10855,19385],[10864,19396],[10876,19412],[10882,19419],[10892,19433],[10918,19473],[10927,19489],[10937,19507],[10944,19523],[10955,19547],[10961,19562],[10969,19586],[10973,19602],[10979,19626],[10985,19650],[10987,19659],[11007,19763],[11022,19847],[11029,19878],[11036,19906],[11037,19912],[11045,19937],[11048,19947],[11049,19951],[11061,19983],[11064,19991],[11072,20011],[11080,20030],[11086,20043],[11113,20099],[11160,20183],[11164,20190],[11259,20366],[11274,20394],[11302,20445],[11350,20521],[11513,20747],[11538,20778],[11540,20781],[11543,20784],[11551,20793],[11555,20796],[11560,20801],[11564,20805],[11568,20809],[11572,20813],[11577,20817],[11579,20819],[11580,20820],[11585,20823],[11591,20827],[11593,20828],[11604,20839],[11607,20836]],src:["benxi-dandong","nanfen-dandong","shenyang-benxi","shenyang-nanfen"]},{code:"D7631",stops:[["\u6C88\u9633","Shenyang",420,420,0],["\u672C\u6EAA","Benxi",451,453,304],["\u4E39\u4E1C","Dandong",508,508,678]],path:[[3259,2304],[3261,2305],[3247,2330],[3245,2334],[3239,2347],[3237,2351],[3231,2363],[3231,2365],[3230,2367],[3220,2386],[3211,2400],[3202,2415],[3200,2418],[3196,2426],[3192,2432],[3183,2448],[3181,2452],[3180,2455],[3177,2459],[3175,2465],[3174,2467],[3172,2471],[3170,2479],[3124,2620],[3122,2625],[3120,2631],[3110,2659],[3109,2664],[3108,2668],[3107,2672],[3106,2675],[3105,2678],[3104,2682],[3104,2685],[3103,2690],[3102,2695],[3102,2699],[3101,2703],[3101,2707],[3101,2712],[3101,2719],[3102,2725],[3102,2729],[3102,2734],[3103,2738],[3104,2745],[3105,2749],[3106,2754],[3108,2766],[3163,3028],[3166,3045],[3170,3061],[3175,3076],[3179,3089],[3184,3100],[3189,3111],[3198,3128],[3210,3146],[3231,3175],[3297,3266],[3308,3282],[3314,3291],[3328,3311],[3338,3330],[3346,3347],[3352,3361],[3358,3379],[3364,3399],[3367,3418],[3371,3442],[3371,3456],[3371,3481],[3371,3507],[3369,3550],[3368,3591],[3368,3595],[3367,3609],[3366,3625],[3366,3635],[3367,3645],[3367,3657],[3367,3661],[3368,3669],[3368,3676],[3368,3683],[3366,3731],[3365,3749],[3363,3763],[3362,3774],[3361,3782],[3361,3790],[3360,3795],[3359,3821],[3359,3827],[3358,3839],[3358,3842],[3356,3906],[3356,3914],[3354,3959],[3353,3992],[3352,4009],[3351,4041],[3349,4072],[3347,4110],[3346,4153],[3344,4201],[3341,4267],[3340,4306],[3340,4313],[3340,4320],[3341,4334],[3344,4346],[3346,4358],[3350,4371],[3355,4383],[3360,4394],[3367,4408],[3375,4421],[3384,4431],[3390,4439],[3397,4447],[3410,4458],[3425,4471],[3430,4475],[3441,4483],[3466,4503],[3489,4520],[3510,4536],[3528,4548],[3543,4557],[3558,4566],[3575,4575],[3616,4595],[3642,4608],[3686,4630],[3738,4656],[3792,4684],[3869,4726],[3964,4778],[3996,4796],[4048,4825],[4096,4851],[4130,4867],[4159,4879],[4199,4894],[4265,4917],[4325,4938],[4387,4960],[4410,4969],[4430,4978],[4451,4987],[4509,5018],[4536,5034],[4585,5065],[4680,5125],[4790,5193],[4845,5229],[4882,5249],[4905,5260],[4925,5269],[4931,5272],[4956,5283],[4967,5287],[4974,5289],[4998,5297],[5018,5303],[5035,5308],[5064,5316],[5105,5326],[5131,5333],[5138,5335],[5165,5344],[5183,5351],[5230,5371],[5255,5383],[5274,5393],[5299,5407],[5317,5418],[5330,5426],[5342,5435],[5386,5466],[5425,5495],[5440,5506],[5462,5523],[5474,5534],[5489,5548],[5499,5557],[5508,5567],[5527,5586],[5556,5626],[5579,5662],[5603,5705],[5607,5712],[5619,5733],[5650,5790],[5658,5804],[5670,5827],[5672,5830],[5680,5844],[5682,5848],[5685,5853],[5686,5855],[5696,5874],[5766,6002],[5776,6021],[5788,6042],[5801,6066],[5808,6079],[5817,6096],[5827,6113],[5838,6133],[5840,6137],[5854,6163],[5892,6232],[5904,6250],[5913,6262],[5929,6285],[5941,6301],[5965,6330],[6035,6406],[6052,6424],[6081,6455],[6105,6481],[6119,6496],[6194,6577],[6237,6623],[6341,6735],[6362,6758],[6430,6831],[6451,6853],[6489,6894],[6506,6913],[6522,6932],[6556,6968],[6565,6977],[6575,6988],[6578,6992],[6586,7002],[6603,7022],[6635,7065],[6658,7104],[6682,7154],[6720,7242],[6726,7256],[6747,7301],[6754,7316],[6757,7326],[6760,7335],[6762,7345],[6763,7361],[6762,7380],[6761,7401],[6759,7412],[6757,7425],[6754,7439],[6752,7448],[6745,7466],[6739,7480],[6732,7494],[6723,7509],[6718,7515],[6701,7536],[6692,7544],[6678,7556],[6671,7562],[6666,7566],[6659,7571],[6649,7577],[6645,7579],[6639,7582],[6629,7586],[6614,7592],[6601,7596],[6567,7605],[6486,7626],[6449,7636],[6429,7641],[6423,7643],[6414,7646],[6407,7649],[6401,7652],[6393,7656],[6390,7659],[6384,7663],[6377,7669],[6369,7677],[6363,7684],[6359,7689],[6357,7692],[6355,7694],[6354,7697],[6350,7703],[6345,7715],[6342,7722],[6340,7729],[6339,7734],[6338,7742],[6332,7772],[6332,7773],[6331,7778],[6329,7790],[6328,7796],[6326,7810],[6321,7839],[6327,7846],[6319,7846],[6313,7877],[6307,7912],[6305,7922],[6302,7940],[6301,7946],[6296,7968],[6295,7973],[6293,7979],[6285,7999],[6274,8019],[6270,8026],[6268,8028],[6254,8054],[6228,8103],[6218,8123],[6203,8164],[6190,8213],[6179,8269],[6174,8329],[6172,8388],[6170,8580],[6170,8665],[6173,8710],[6174,8727],[6177,8752],[6188,8825],[6200,8896],[6204,8927],[6212,9003],[6209,9552],[6209,9559],[6209,9572],[6209,9592],[6208,9659],[6208,9670],[6208,9690],[6208,9729],[6207,9770],[6207,9787],[6206,9813],[6202,9838],[6195,9876],[6181,9936],[6171,9971],[6166,9989],[6163,1e4],[6162,10003],[6122,10151],[6071,10327],[6062,10359],[6052,10404],[6045,10444],[6042,10483],[6043,10528],[6047,10567],[6057,10613],[6068,10653],[6093,10720],[6103,10748],[6116,10778],[6130,10810],[6135,10820],[6174,10894],[6176,10897],[6197,10936],[6226,10990],[6240,11016],[6256,11047],[6262,11057],[6267,11066],[6270,11071],[6273,11076],[6280,11087],[6287,11098],[6294,11108],[6310,11129],[6338,11169],[6349,11184],[6441,11310],[6448,11319],[6553,11463],[6555,11465],[6567,11481],[6757,11750],[6761,11758],[6765,11765],[6775,11784],[6793,11817],[6809,11848],[6878,11979],[6882,11987],[7100,12399],[7121,12437],[7210,12607],[7222,12628],[7231,12642],[7250,12674],[7270,12703],[7290,12730],[7305,12752],[7315,12765],[7340,12799],[7454,12966],[7456,12969],[7564,13149],[7568,13156],[7579,13174],[7591,13193],[7604,13218],[7618,13249],[7628,13281],[7633,13302],[7639,13333],[7643,13355],[7645,13374],[7647,13384],[7648,13391],[7649,13400],[7649,13406],[7650,13481],[7651,13511],[7651,13515],[7651,13519],[7651,13523],[7651,13593],[7652,13617],[7652,13624],[7652,13635],[7652,13690],[7652,13695],[7652,13700],[7652,13706],[7654,13733],[7656,13756],[7659,13782],[7662,13804],[7669,13836],[7670,13841],[7678,13867],[7679,13872],[7680,13875],[7681,13879],[7745,14050],[7754,14072],[7757,14080],[7819,14244],[7822,14251],[7823,14254],[7827,14263],[7865,14362],[7878,14397],[7887,14420],[7945,14574],[7946,14577],[7957,14604],[7979,14658],[8009,14716],[8017,14730],[8162,14932],[8174,14947],[8190,14967],[8199,14979],[8235,15024],[8252,15046],[8319,15130],[8321,15133],[8436,15278],[8443,15288],[8479,15333],[8489,15345],[8523,15388],[8527,15392],[8532,15397],[8535,15401],[8567,15442],[8620,15510],[8623,15514],[8651,15549],[8664,15566],[8682,15589],[8697,15608],[8701,15612],[8831,15776],[8835,15782],[8843,15793],[8851,15803],[8859,15814],[8863,15819],[8866,15824],[8871,15832],[8882,15848],[8886,15854],[8890,15860],[8905,15885],[8915,15901],[8917,15904],[8923,15915],[8929,15927],[9043,16198],[9050,16215],[9055,16228],[9083,16300],[9085,16307],[9096,16334],[9097,16338],[9126,16413],[9131,16426],[9178,16548],[9181,16555],[9199,16599],[9206,16619],[9207,16620],[9241,16708],[9249,16727],[9260,16754],[9271,16778],[9285,16805],[9302,16835],[9319,16863],[9340,16894],[9361,16922],[9371,16934],[9385,16950],[9400,16967],[9417,16986],[9428,16998],[9432,17002],[9436,17006],[9458,17030],[9462,17035],[9471,17044],[9515,17092],[9538,17117],[9546,17126],[9560,17141],[9561,17142],[9573,17154],[9637,17224],[9717,17311],[9785,17387],[9802,17406],[9830,17442],[9847,17465],[9913,17555],[9921,17566],[9947,17602],[9950,17606],[9977,17643],[10002,17676],[10007,17684],[10016,17696],[10018,17698],[10046,17740],[10050,17746],[10058,17759],[10066,17773],[10076,17790],[10080,17799],[10099,17840],[10102,17848],[10108,17863],[10112,17875],[10120,17897],[10122,17906],[10124,17912],[10126,17920],[10126,17921],[10133,17951],[10139,17978],[10161,18121],[10162,18129],[10167,18164],[10169,18183],[10172,18205],[10174,18220],[10175,18227],[10190,18334],[10191,18343],[10197,18378],[10204,18412],[10210,18437],[10216,18459],[10223,18481],[10226,18488],[10241,18528],[10243,18534],[10265,18581],[10281,18610],[10294,18633],[10317,18667],[10378,18752],[10396,18777],[10485,18901],[10494,18912],[10531,18963],[10549,18990],[10555,18999],[10578,19031],[10583,19038],[10593,19051],[10602,19063],[10621,19089],[10625,19095],[10644,19122],[10663,19148],[10670,19157],[10677,19166],[10678,19168],[10684,19175],[10686,19178],[10711,19209],[10714,19212],[10735,19238],[10738,19242],[10763,19273],[10788,19303],[10794,19311],[10806,19325],[10852,19381],[10855,19385],[10864,19396],[10876,19412],[10882,19419],[10892,19433],[10918,19473],[10927,19489],[10937,19507],[10944,19523],[10955,19547],[10961,19562],[10969,19586],[10973,19602],[10979,19626],[10985,19650],[10987,19659],[11007,19763],[11022,19847],[11029,19878],[11036,19906],[11037,19912],[11045,19937],[11048,19947],[11049,19951],[11061,19983],[11064,19991],[11072,20011],[11080,20030],[11086,20043],[11113,20099],[11160,20183],[11164,20190],[11259,20366],[11274,20394],[11302,20445],[11350,20521],[11513,20747],[11538,20778],[11540,20781],[11543,20784],[11551,20793],[11555,20796],[11560,20801],[11564,20805],[11568,20809],[11572,20813],[11577,20817],[11579,20819],[11580,20820],[11585,20823],[11591,20827],[11593,20828],[11604,20839],[11607,20836]],src:["benxi-dandong","shenyang-benxi"]},{code:"D7620",stops:[["\u4E39\u4E1C","Dandong",816,816,0],["\u672C\u6EAA","Benxi",859,861,374],["\u6C88\u9633","Shenyang",893,893,678]],path:[[11607,20836],[11604,20839],[11593,20828],[11591,20827],[11585,20823],[11580,20820],[11579,20819],[11577,20817],[11572,20813],[11568,20809],[11564,20805],[11560,20801],[11555,20796],[11551,20793],[11543,20784],[11540,20781],[11538,20778],[11513,20747],[11350,20521],[11302,20445],[11274,20394],[11259,20366],[11164,20190],[11160,20183],[11113,20099],[11086,20043],[11080,20030],[11072,20011],[11064,19991],[11061,19983],[11049,19951],[11048,19947],[11045,19937],[11037,19912],[11036,19906],[11029,19878],[11022,19847],[11007,19763],[10987,19659],[10985,19650],[10979,19626],[10973,19602],[10969,19586],[10961,19562],[10955,19547],[10944,19523],[10937,19507],[10927,19489],[10918,19473],[10892,19433],[10882,19419],[10876,19412],[10864,19396],[10855,19385],[10852,19381],[10806,19325],[10794,19311],[10788,19303],[10763,19273],[10738,19242],[10735,19238],[10714,19212],[10711,19209],[10686,19178],[10684,19175],[10678,19168],[10677,19166],[10670,19157],[10663,19148],[10644,19122],[10625,19095],[10621,19089],[10602,19063],[10593,19051],[10583,19038],[10578,19031],[10555,18999],[10549,18990],[10531,18963],[10494,18912],[10485,18901],[10396,18777],[10378,18752],[10317,18667],[10294,18633],[10281,18610],[10265,18581],[10243,18534],[10241,18528],[10226,18488],[10223,18481],[10216,18459],[10210,18437],[10204,18412],[10197,18378],[10191,18343],[10190,18334],[10175,18227],[10174,18220],[10172,18205],[10169,18183],[10167,18164],[10162,18129],[10161,18121],[10139,17978],[10133,17951],[10126,17921],[10126,17920],[10124,17912],[10122,17906],[10120,17897],[10112,17875],[10108,17863],[10102,17848],[10099,17840],[10080,17799],[10076,17790],[10066,17773],[10058,17759],[10050,17746],[10046,17740],[10018,17698],[10016,17696],[10007,17684],[10002,17676],[9977,17643],[9950,17606],[9947,17602],[9921,17566],[9913,17555],[9847,17465],[9830,17442],[9802,17406],[9785,17387],[9717,17311],[9637,17224],[9573,17154],[9561,17142],[9560,17141],[9546,17126],[9538,17117],[9515,17092],[9471,17044],[9462,17035],[9458,17030],[9436,17006],[9432,17002],[9428,16998],[9417,16986],[9400,16967],[9385,16950],[9371,16934],[9361,16922],[9340,16894],[9319,16863],[9302,16835],[9285,16805],[9271,16778],[9260,16754],[9249,16727],[9241,16708],[9207,16620],[9206,16619],[9199,16599],[9181,16555],[9178,16548],[9131,16426],[9126,16413],[9097,16338],[9096,16334],[9085,16307],[9083,16300],[9055,16228],[9050,16215],[9043,16198],[8929,15927],[8923,15915],[8917,15904],[8915,15901],[8905,15885],[8890,15860],[8886,15854],[8882,15848],[8871,15832],[8866,15824],[8863,15819],[8859,15814],[8851,15803],[8843,15793],[8835,15782],[8831,15776],[8701,15612],[8697,15608],[8682,15589],[8664,15566],[8651,15549],[8623,15514],[8620,15510],[8567,15442],[8535,15401],[8532,15397],[8527,15392],[8523,15388],[8489,15345],[8479,15333],[8443,15288],[8436,15278],[8321,15133],[8319,15130],[8252,15046],[8235,15024],[8199,14979],[8190,14967],[8174,14947],[8162,14932],[8017,14730],[8009,14716],[7979,14658],[7957,14604],[7946,14577],[7945,14574],[7887,14420],[7878,14397],[7865,14362],[7827,14263],[7823,14254],[7822,14251],[7819,14244],[7757,14080],[7754,14072],[7745,14050],[7681,13879],[7680,13875],[7679,13872],[7678,13867],[7670,13841],[7669,13836],[7662,13804],[7659,13782],[7656,13756],[7654,13733],[7652,13706],[7652,13700],[7652,13695],[7652,13690],[7652,13635],[7652,13624],[7652,13617],[7651,13593],[7651,13523],[7651,13519],[7651,13515],[7651,13511],[7650,13481],[7649,13406],[7649,13400],[7648,13391],[7647,13384],[7645,13374],[7643,13355],[7639,13333],[7633,13302],[7628,13281],[7618,13249],[7604,13218],[7591,13193],[7579,13174],[7568,13156],[7564,13149],[7456,12969],[7454,12966],[7340,12799],[7315,12765],[7305,12752],[7290,12730],[7270,12703],[7250,12674],[7231,12642],[7222,12628],[7210,12607],[7121,12437],[7100,12399],[6882,11987],[6878,11979],[6809,11848],[6793,11817],[6775,11784],[6765,11765],[6761,11758],[6757,11750],[6567,11481],[6555,11465],[6553,11463],[6448,11319],[6441,11310],[6349,11184],[6338,11169],[6310,11129],[6294,11108],[6287,11098],[6280,11087],[6273,11076],[6270,11071],[6267,11066],[6262,11057],[6256,11047],[6240,11016],[6226,10990],[6197,10936],[6176,10897],[6174,10894],[6135,10820],[6130,10810],[6116,10778],[6103,10748],[6093,10720],[6068,10653],[6057,10613],[6047,10567],[6043,10528],[6042,10483],[6045,10444],[6052,10404],[6062,10359],[6071,10327],[6122,10151],[6162,10003],[6163,1e4],[6166,9989],[6171,9971],[6181,9936],[6195,9876],[6202,9838],[6206,9813],[6207,9787],[6207,9770],[6208,9729],[6208,9690],[6208,9670],[6208,9659],[6209,9592],[6209,9572],[6209,9559],[6209,9552],[6212,9003],[6204,8927],[6200,8896],[6188,8825],[6177,8752],[6174,8727],[6173,8710],[6170,8665],[6170,8580],[6172,8388],[6174,8329],[6179,8269],[6190,8213],[6203,8164],[6218,8123],[6228,8103],[6254,8054],[6268,8028],[6270,8026],[6274,8019],[6285,7999],[6293,7979],[6295,7973],[6296,7968],[6301,7946],[6302,7940],[6305,7922],[6307,7912],[6313,7877],[6319,7846],[6327,7846],[6321,7839],[6326,7810],[6328,7796],[6329,7790],[6331,7778],[6332,7773],[6332,7772],[6338,7742],[6339,7734],[6340,7729],[6342,7722],[6345,7715],[6350,7703],[6354,7697],[6355,7694],[6357,7692],[6359,7689],[6363,7684],[6369,7677],[6377,7669],[6384,7663],[6390,7659],[6393,7656],[6401,7652],[6407,7649],[6414,7646],[6423,7643],[6429,7641],[6449,7636],[6486,7626],[6567,7605],[6601,7596],[6614,7592],[6629,7586],[6639,7582],[6645,7579],[6649,7577],[6659,7571],[6666,7566],[6671,7562],[6678,7556],[6692,7544],[6701,7536],[6718,7515],[6723,7509],[6732,7494],[6739,7480],[6745,7466],[6752,7448],[6754,7439],[6757,7425],[6759,7412],[6761,7401],[6762,7380],[6763,7361],[6762,7345],[6760,7335],[6757,7326],[6754,7316],[6747,7301],[6726,7256],[6720,7242],[6682,7154],[6658,7104],[6635,7065],[6603,7022],[6586,7002],[6578,6992],[6575,6988],[6565,6977],[6556,6968],[6522,6932],[6506,6913],[6489,6894],[6451,6853],[6430,6831],[6362,6758],[6341,6735],[6237,6623],[6194,6577],[6119,6496],[6105,6481],[6081,6455],[6052,6424],[6035,6406],[5965,6330],[5941,6301],[5929,6285],[5913,6262],[5904,6250],[5892,6232],[5854,6163],[5840,6137],[5838,6133],[5827,6113],[5817,6096],[5808,6079],[5801,6066],[5788,6042],[5776,6021],[5766,6002],[5696,5874],[5686,5855],[5685,5853],[5682,5848],[5680,5844],[5672,5830],[5670,5827],[5658,5804],[5650,5790],[5619,5733],[5607,5712],[5603,5705],[5579,5662],[5556,5626],[5527,5586],[5508,5567],[5499,5557],[5489,5548],[5474,5534],[5462,5523],[5440,5506],[5425,5495],[5386,5466],[5342,5435],[5330,5426],[5317,5418],[5299,5407],[5274,5393],[5255,5383],[5230,5371],[5183,5351],[5165,5344],[5138,5335],[5131,5333],[5105,5326],[5064,5316],[5035,5308],[5018,5303],[4998,5297],[4974,5289],[4967,5287],[4956,5283],[4931,5272],[4925,5269],[4905,5260],[4882,5249],[4845,5229],[4790,5193],[4680,5125],[4585,5065],[4536,5034],[4509,5018],[4451,4987],[4430,4978],[4410,4969],[4387,4960],[4325,4938],[4265,4917],[4199,4894],[4159,4879],[4130,4867],[4096,4851],[4048,4825],[3996,4796],[3964,4778],[3869,4726],[3792,4684],[3738,4656],[3686,4630],[3642,4608],[3616,4595],[3575,4575],[3558,4566],[3543,4557],[3528,4548],[3510,4536],[3489,4520],[3466,4503],[3441,4483],[3430,4475],[3425,4471],[3410,4458],[3397,4447],[3390,4439],[3384,4431],[3375,4421],[3367,4408],[3360,4394],[3355,4383],[3350,4371],[3346,4358],[3344,4346],[3341,4334],[3340,4320],[3340,4313],[3340,4306],[3341,4267],[3344,4201],[3346,4153],[3347,4110],[3349,4072],[3351,4041],[3352,4009],[3353,3992],[3354,3959],[3356,3914],[3356,3906],[3358,3842],[3358,3839],[3359,3827],[3359,3821],[3360,3795],[3361,3790],[3361,3782],[3362,3774],[3363,3763],[3365,3749],[3366,3731],[3368,3683],[3368,3676],[3368,3669],[3367,3661],[3367,3657],[3367,3645],[3366,3635],[3366,3625],[3367,3609],[3368,3595],[3368,3591],[3369,3550],[3371,3507],[3371,3481],[3371,3456],[3371,3442],[3367,3418],[3364,3399],[3358,3379],[3352,3361],[3346,3347],[3338,3330],[3328,3311],[3314,3291],[3308,3282],[3297,3266],[3231,3175],[3210,3146],[3198,3128],[3189,3111],[3184,3100],[3179,3089],[3175,3076],[3170,3061],[3166,3045],[3163,3028],[3108,2766],[3106,2754],[3105,2749],[3104,2745],[3103,2738],[3102,2734],[3102,2729],[3102,2725],[3101,2719],[3101,2712],[3101,2707],[3101,2703],[3102,2699],[3102,2695],[3103,2690],[3104,2685],[3104,2682],[3105,2678],[3106,2675],[3107,2672],[3108,2668],[3109,2664],[3110,2659],[3120,2631],[3122,2625],[3124,2620],[3170,2479],[3172,2471],[3174,2467],[3175,2465],[3177,2459],[3180,2455],[3181,2452],[3183,2448],[3192,2432],[3196,2426],[3200,2418],[3202,2415],[3211,2400],[3220,2386],[3230,2367],[3231,2365],[3231,2363],[3237,2351],[3239,2347],[3245,2334],[3247,2330],[3261,2305],[3259,2304]],src:["benxi-shenyang","dandong-benxi"]},{code:"D7638",stops:[["\u4E39\u4E1C","Dandong",1214,1214,0],["\u672C\u6EAA","Benxi",1257,1260,374],["\u6C88\u9633\u5317","Shenyang North",1296,1296,742]],path:[[11607,20836],[11604,20839],[11593,20828],[11591,20827],[11585,20823],[11580,20820],[11579,20819],[11577,20817],[11572,20813],[11568,20809],[11564,20805],[11560,20801],[11555,20796],[11551,20793],[11543,20784],[11540,20781],[11538,20778],[11513,20747],[11350,20521],[11302,20445],[11274,20394],[11259,20366],[11164,20190],[11160,20183],[11113,20099],[11086,20043],[11080,20030],[11072,20011],[11064,19991],[11061,19983],[11049,19951],[11048,19947],[11045,19937],[11037,19912],[11036,19906],[11029,19878],[11022,19847],[11007,19763],[10987,19659],[10985,19650],[10979,19626],[10973,19602],[10969,19586],[10961,19562],[10955,19547],[10944,19523],[10937,19507],[10927,19489],[10918,19473],[10892,19433],[10882,19419],[10876,19412],[10864,19396],[10855,19385],[10852,19381],[10806,19325],[10794,19311],[10788,19303],[10763,19273],[10738,19242],[10735,19238],[10714,19212],[10711,19209],[10686,19178],[10684,19175],[10678,19168],[10677,19166],[10670,19157],[10663,19148],[10644,19122],[10625,19095],[10621,19089],[10602,19063],[10593,19051],[10583,19038],[10578,19031],[10555,18999],[10549,18990],[10531,18963],[10494,18912],[10485,18901],[10396,18777],[10378,18752],[10317,18667],[10294,18633],[10281,18610],[10265,18581],[10243,18534],[10241,18528],[10226,18488],[10223,18481],[10216,18459],[10210,18437],[10204,18412],[10197,18378],[10191,18343],[10190,18334],[10175,18227],[10174,18220],[10172,18205],[10169,18183],[10167,18164],[10162,18129],[10161,18121],[10139,17978],[10133,17951],[10126,17921],[10126,17920],[10124,17912],[10122,17906],[10120,17897],[10112,17875],[10108,17863],[10102,17848],[10099,17840],[10080,17799],[10076,17790],[10066,17773],[10058,17759],[10050,17746],[10046,17740],[10018,17698],[10016,17696],[10007,17684],[10002,17676],[9977,17643],[9950,17606],[9947,17602],[9921,17566],[9913,17555],[9847,17465],[9830,17442],[9802,17406],[9785,17387],[9717,17311],[9637,17224],[9573,17154],[9561,17142],[9560,17141],[9546,17126],[9538,17117],[9515,17092],[9471,17044],[9462,17035],[9458,17030],[9436,17006],[9432,17002],[9428,16998],[9417,16986],[9400,16967],[9385,16950],[9371,16934],[9361,16922],[9340,16894],[9319,16863],[9302,16835],[9285,16805],[9271,16778],[9260,16754],[9249,16727],[9241,16708],[9207,16620],[9206,16619],[9199,16599],[9181,16555],[9178,16548],[9131,16426],[9126,16413],[9097,16338],[9096,16334],[9085,16307],[9083,16300],[9055,16228],[9050,16215],[9043,16198],[8929,15927],[8923,15915],[8917,15904],[8915,15901],[8905,15885],[8890,15860],[8886,15854],[8882,15848],[8871,15832],[8866,15824],[8863,15819],[8859,15814],[8851,15803],[8843,15793],[8835,15782],[8831,15776],[8701,15612],[8697,15608],[8682,15589],[8664,15566],[8651,15549],[8623,15514],[8620,15510],[8567,15442],[8535,15401],[8532,15397],[8527,15392],[8523,15388],[8489,15345],[8479,15333],[8443,15288],[8436,15278],[8321,15133],[8319,15130],[8252,15046],[8235,15024],[8199,14979],[8190,14967],[8174,14947],[8162,14932],[8017,14730],[8009,14716],[7979,14658],[7957,14604],[7946,14577],[7945,14574],[7887,14420],[7878,14397],[7865,14362],[7827,14263],[7823,14254],[7822,14251],[7819,14244],[7757,14080],[7754,14072],[7745,14050],[7681,13879],[7680,13875],[7679,13872],[7678,13867],[7670,13841],[7669,13836],[7662,13804],[7659,13782],[7656,13756],[7654,13733],[7652,13706],[7652,13700],[7652,13695],[7652,13690],[7652,13635],[7652,13624],[7652,13617],[7651,13593],[7651,13523],[7651,13519],[7651,13515],[7651,13511],[7650,13481],[7649,13406],[7649,13400],[7648,13391],[7647,13384],[7645,13374],[7643,13355],[7639,13333],[7633,13302],[7628,13281],[7618,13249],[7604,13218],[7591,13193],[7579,13174],[7568,13156],[7564,13149],[7456,12969],[7454,12966],[7340,12799],[7315,12765],[7305,12752],[7290,12730],[7270,12703],[7250,12674],[7231,12642],[7222,12628],[7210,12607],[7121,12437],[7100,12399],[6882,11987],[6878,11979],[6809,11848],[6793,11817],[6775,11784],[6765,11765],[6761,11758],[6757,11750],[6567,11481],[6555,11465],[6553,11463],[6448,11319],[6441,11310],[6349,11184],[6338,11169],[6310,11129],[6294,11108],[6287,11098],[6280,11087],[6273,11076],[6270,11071],[6267,11066],[6262,11057],[6256,11047],[6240,11016],[6226,10990],[6197,10936],[6176,10897],[6174,10894],[6135,10820],[6130,10810],[6116,10778],[6103,10748],[6093,10720],[6068,10653],[6057,10613],[6047,10567],[6043,10528],[6042,10483],[6045,10444],[6052,10404],[6062,10359],[6071,10327],[6122,10151],[6162,10003],[6163,1e4],[6166,9989],[6171,9971],[6181,9936],[6195,9876],[6202,9838],[6206,9813],[6207,9787],[6207,9770],[6208,9729],[6208,9690],[6208,9670],[6208,9659],[6209,9592],[6209,9572],[6209,9559],[6209,9552],[6212,9003],[6204,8927],[6200,8896],[6188,8825],[6177,8752],[6174,8727],[6173,8710],[6170,8665],[6170,8580],[6172,8388],[6174,8329],[6179,8269],[6190,8213],[6203,8164],[6218,8123],[6228,8103],[6254,8054],[6268,8028],[6270,8026],[6274,8019],[6285,7999],[6293,7979],[6295,7973],[6296,7968],[6301,7946],[6302,7940],[6305,7922],[6307,7912],[6313,7877],[6319,7846],[6327,7846],[6321,7839],[6326,7810],[6328,7796],[6329,7790],[6331,7778],[6332,7773],[6332,7772],[6338,7742],[6339,7734],[6340,7729],[6342,7722],[6345,7715],[6350,7703],[6354,7697],[6355,7694],[6357,7692],[6359,7689],[6363,7684],[6369,7677],[6377,7669],[6384,7663],[6390,7659],[6393,7656],[6401,7652],[6407,7649],[6414,7646],[6423,7643],[6429,7641],[6449,7636],[6486,7626],[6567,7605],[6601,7596],[6614,7592],[6629,7586],[6639,7582],[6645,7579],[6649,7577],[6659,7571],[6666,7566],[6671,7562],[6678,7556],[6692,7544],[6701,7536],[6718,7515],[6723,7509],[6732,7494],[6739,7480],[6745,7466],[6752,7448],[6754,7439],[6757,7425],[6759,7412],[6761,7401],[6762,7380],[6763,7361],[6762,7345],[6760,7335],[6757,7326],[6754,7316],[6747,7301],[6726,7256],[6720,7242],[6682,7154],[6658,7104],[6635,7065],[6603,7022],[6586,7002],[6578,6992],[6575,6988],[6565,6977],[6556,6968],[6522,6932],[6506,6913],[6489,6894],[6451,6853],[6430,6831],[6362,6758],[6341,6735],[6237,6623],[6194,6577],[6119,6496],[6105,6481],[6081,6455],[6052,6424],[6035,6406],[5965,6330],[5941,6301],[5929,6285],[5913,6262],[5904,6250],[5892,6232],[5854,6163],[5840,6137],[5838,6133],[5827,6113],[5817,6096],[5808,6079],[5801,6066],[5788,6042],[5776,6021],[5766,6002],[5696,5874],[5686,5855],[5685,5853],[5682,5848],[5680,5844],[5672,5830],[5670,5827],[5658,5804],[5650,5790],[5619,5733],[5607,5712],[5603,5705],[5579,5662],[5556,5626],[5527,5586],[5508,5567],[5499,5557],[5489,5548],[5474,5534],[5462,5523],[5440,5506],[5425,5495],[5386,5466],[5342,5435],[5330,5426],[5317,5418],[5299,5407],[5274,5393],[5255,5383],[5230,5371],[5183,5351],[5165,5344],[5138,5335],[5131,5333],[5105,5326],[5064,5316],[5035,5308],[5018,5303],[4998,5297],[4974,5289],[4967,5287],[4956,5283],[4931,5272],[4925,5269],[4905,5260],[4882,5249],[4845,5229],[4790,5193],[4680,5125],[4585,5065],[4536,5034],[4509,5018],[4451,4987],[4430,4978],[4410,4969],[4387,4960],[4325,4938],[4265,4917],[4199,4894],[4159,4879],[4130,4867],[4096,4851],[4048,4825],[3996,4796],[3964,4778],[3869,4726],[3792,4684],[3738,4656],[3686,4630],[3642,4608],[3616,4595],[3575,4575],[3558,4566],[3543,4557],[3528,4548],[3510,4536],[3489,4520],[3466,4503],[3441,4483],[3430,4475],[3425,4471],[3410,4458],[3397,4447],[3390,4439],[3384,4431],[3375,4421],[3367,4408],[3360,4394],[3355,4383],[3350,4371],[3346,4358],[3344,4346],[3341,4334],[3340,4320],[3340,4313],[3340,4306],[3341,4267],[3344,4201],[3346,4153],[3347,4110],[3349,4072],[3351,4041],[3352,4009],[3353,3992],[3354,3959],[3356,3914],[3356,3906],[3358,3842],[3358,3839],[3359,3827],[3359,3821],[3360,3795],[3361,3790],[3361,3782],[3362,3774],[3363,3763],[3365,3749],[3366,3731],[3368,3683],[3368,3676],[3368,3669],[3367,3661],[3367,3657],[3367,3645],[3366,3635],[3366,3625],[3367,3609],[3368,3595],[3368,3591],[3369,3550],[3371,3507],[3371,3481],[3371,3456],[3371,3442],[3367,3418],[3364,3399],[3358,3379],[3352,3361],[3346,3347],[3338,3330],[3328,3311],[3314,3291],[3308,3282],[3297,3266],[3231,3175],[3210,3146],[3198,3128],[3189,3111],[3184,3100],[3179,3089],[3175,3076],[3170,3061],[3166,3045],[3163,3028],[3108,2766],[3106,2754],[3105,2749],[3104,2745],[3103,2738],[3102,2734],[3102,2729],[3102,2725],[3101,2719],[3101,2712],[3101,2707],[3101,2703],[3102,2699],[3102,2695],[3103,2690],[3104,2685],[3104,2682],[3105,2678],[3106,2675],[3107,2672],[3108,2668],[3109,2664],[3110,2659],[3120,2631],[3122,2625],[3124,2620],[3170,2479],[3172,2471],[3174,2467],[3175,2465],[3177,2459],[3180,2455],[3181,2452],[3183,2448],[3192,2432],[3196,2426],[3200,2418],[3202,2415],[3211,2400],[3213,2395],[3214,2393],[3215,2391],[3216,2389],[3217,2387],[3218,2385],[3219,2382],[3220,2379],[3224,2370],[3234,2345],[3235,2341],[3237,2336],[3238,2334],[3239,2331],[3240,2329],[3256,2303],[3256,2302],[3265,2286],[3267,2284],[3268,2281],[3270,2279],[3271,2277],[3280,2266],[3288,2255],[3291,2251],[3292,2249],[3294,2246],[3296,2242],[3321,2198],[3336,2173],[3337,2171],[3338,2169],[3340,2166],[3341,2165],[3345,2160],[3348,2156],[3350,2153],[3353,2151],[3356,2148],[3360,2145],[3362,2143],[3374,2134],[3389,2123],[3393,2120],[3396,2117],[3400,2114],[3404,2112],[3407,2109],[3411,2107],[3413,2106],[3415,2105],[3418,2103],[3421,2102],[3426,2099],[3435,2094],[3439,2093],[3444,2091],[3448,2089],[3452,2087],[3456,2086],[3460,2084],[3462,2084],[3487,2076],[3492,2075],[3495,2074],[3503,2071],[3542,2059],[3546,2057],[3550,2055],[3551,2055],[3555,2053],[3563,2049],[3607,2029],[3607,2028]],src:["benxi-shenyang","dandong-benxi"]},{code:"D8074",stops:[["\u6C88\u9633","Shenyang",995,995,0],["\u8FBD\u4E2D","Liaozhong",1027,1029,222],["\u9526\u5DDE\u5317","Jinzhou North",1087,1087,555]],path:[[3259,2304],[3261,2305],[3283,2267],[3285,2264],[3295,2247],[3300,2237],[3302,2233],[3306,2226],[3317,2208],[3323,2197],[3325,2194],[3326,2192],[3328,2189],[3330,2187],[3332,2185],[3335,2182],[3337,2180],[3347,2171],[3350,2169],[3351,2168],[3353,2165],[3355,2163],[3356,2161],[3357,2159],[3358,2156],[3359,2154],[3360,2152],[3360,2149],[3360,2147],[3360,2144],[3362,2143],[3374,2134],[3389,2123],[3393,2120],[3396,2117],[3400,2114],[3404,2112],[3407,2109],[3411,2107],[3413,2105],[3411,2106],[3405,2109],[3402,2111],[3399,2112],[3396,2113],[3393,2114],[3390,2115],[3388,2116],[3385,2116],[3382,2117],[3379,2117],[3376,2117],[3373,2117],[3369,2117],[3354,2115],[3350,2114],[3346,2114],[3342,2113],[3335,2111],[3328,2109],[3168,2056],[3034,2012],[2988,1997],[2981,1994],[2974,1991],[2967,1988],[2960,1984],[2953,1980],[2946,1977],[2940,1972],[2932,1967],[2925,1961],[2829,1882],[2791,1851],[2784,1845],[2759,1823],[2740,1805],[2728,1793],[2704,1767],[2698,1760],[2685,1746],[2678,1740],[2674,1735],[2667,1727],[2661,1721],[2655,1714],[2635,1690],[2630,1684],[2626,1679],[2622,1674],[2617,1669],[2614,1666],[2610,1662],[2607,1659],[2604,1656],[2600,1653],[2596,1650],[2592,1647],[2587,1644],[2583,1641],[2579,1639],[2573,1636],[2568,1633],[2563,1631],[2558,1629],[2553,1627],[2547,1626],[2541,1624],[2535,1622],[2530,1621],[2525,1621],[2518,1620],[2512,1620],[2504,1619],[2497,1620],[2492,1620],[2486,1620],[2481,1621],[2476,1622],[2468,1623],[2442,1629],[2430,1632],[2422,1634],[2408,1637],[2400,1639],[2381,1644],[2374,1646],[2354,1652],[2341,1657],[2328,1662],[2311,1670],[2304,1673],[2300,1675],[2298,1676],[2293,1678],[2287,1681],[2283,1684],[2259,1698],[2242,1711],[2216,1732],[2201,1747],[2166,1783],[2097,1855],[2060,1886],[2026,1912],[2008,1925],[2002,1929],[1978,1943],[1967,1950],[1961,1953],[1948,1960],[1732,2075],[1727,2078],[1703,2090],[1702,2091],[1662,2113],[1612,2139],[1572,2160],[1548,2175],[1525,2190],[1500,2207],[1478,2223],[1455,2241],[1437,2256],[1416,2276],[1337,2349],[1328,2357],[1274,2407],[1247,2432],[1206,2465],[1186,2481],[1017,2602],[835,2732],[816,2746],[812,2750],[784,2772],[750,2803],[621,2932],[538,3013],[521,3029],[497,3050],[495,3051],[350,3165],[304,3201],[-159,3616],[-415,3846],[-452,3878],[-471,3894],[-781,4130],[-873,4202],[-879,4206],[-883,4209],[-935,4249],[-1043,4331],[-1074,4352],[-1096,4366],[-1125,4381],[-1149,4392],[-1175,4403],[-1219,4419],[-1248,4430],[-1288,4445],[-1316,4458],[-1343,4472],[-1360,4483],[-1381,4496],[-1400,4509],[-1425,4528],[-1443,4544],[-1474,4571],[-1497,4591],[-1544,4633],[-1592,4675],[-1599,4681],[-1614,4693],[-1648,4720],[-1696,4752],[-1726,4770],[-1770,4796],[-1814,4821],[-1834,4833],[-1948,4898],[-1969,4912],[-1948,4898],[-2085,4975],[-2136,5005],[-2167,5022],[-2271,5080],[-2379,5139],[-2395,5147],[-2397,5148],[-2430,5164],[-2534,5212],[-2582,5235],[-2589,5239],[-2623,5257],[-2658,5280],[-2712,5321],[-2742,5344],[-2747,5348],[-2754,5352],[-2766,5360],[-2793,5379],[-2795,5380],[-2796,5381],[-2818,5393],[-2834,5401],[-2835,5402],[-2848,5408],[-2876,5421],[-2892,5427],[-2922,5437],[-2960,5447],[-3e3,5455],[-3034,5459],[-3039,5460],[-3087,5462],[-3159,5459],[-3251,5453],[-3291,5452],[-3336,5454],[-3370,5457],[-3409,5464],[-3458,5476],[-3499,5490],[-3548,5511],[-3593,5535],[-3619,5551],[-3759,5648],[-3761,5649],[-3788,5668],[-3821,5689],[-3830,5694],[-3831,5695],[-3843,5702],[-3880,5720],[-4387,5960],[-4487,6008],[-4493,6011],[-4702,6111],[-4708,6114],[-4750,6134],[-4829,6171],[-4904,6207],[-4966,6236],[-4972,6239],[-4980,6243],[-5359,6398],[-5444,6433],[-5471,6446],[-5480,6450],[-5527,6472],[-5551,6485],[-5558,6489],[-5605,6515],[-5720,6577],[-5764,6596],[-5776,6601],[-5896,6648],[-6010,6700],[-6023,6706],[-6118,6747],[-6148,6758],[-6244,6793],[-6251,6796],[-6418,6859],[-6423,6861],[-6560,6912],[-6567,6915],[-6653,6947],[-6660,6950],[-6679,6957],[-6684,6959],[-6743,6981],[-6748,6983],[-6774,6993],[-6779,6995],[-6852,7022],[-6855,7023],[-6859,7024],[-6873,7030],[-6885,7035],[-6892,7037],[-6925,7047],[-6954,7054],[-6963,7056],[-6967,7057],[-6972,7058],[-7017,7068],[-7108,7087],[-7114,7089],[-7131,7092],[-7139,7094],[-7174,7100],[-7183,7101],[-7220,7104],[-7463,7120],[-7593,7130],[-7598,7130],[-7718,7138],[-7725,7139],[-7774,7141],[-7823,7144],[-7863,7147],[-7991,7155],[-8195,7168],[-8239,7172],[-8243,7172],[-8316,7177],[-8451,7186],[-8458,7186],[-8679,7201],[-8783,7208],[-8799,7209],[-8989,7222],[-8998,7223],[-9039,7225],[-9083,7226],[-9116,7224],[-9123,7224],[-9160,7221],[-9202,7216],[-9224,7214],[-9247,7211],[-9297,7206],[-9436,7191],[-9443,7190],[-9472,7188],[-9499,7186],[-9515,7186],[-9536,7186],[-9568,7188],[-9583,7190],[-9601,7193],[-9620,7196],[-9646,7202],[-9665,7207],[-9692,7216],[-9708,7221],[-9722,7227],[-9739,7234],[-9755,7242],[-9776,7253],[-9868,7301],[-9943,7340],[-9992,7366],[-10011,7376],[-10019,7380],[-10059,7401],[-10101,7423],[-10120,7433],[-10191,7471],[-10267,7512],[-10286,7521],[-10319,7538],[-10363,7561],[-10388,7573],[-10426,7589],[-10458,7602],[-10701,7706],[-10766,7734],[-10817,7757],[-10860,7782],[-10900,7806],[-10997,7865],[-11077,7913],[-11096,7924],[-11133,7947],[-11183,7977],[-11291,8043],[-11309,8054],[-11325,8064],[-11351,8079],[-11358,8083],[-11462,8146],[-11493,8162],[-11521,8174],[-11522,8175],[-11529,8178],[-11540,8182],[-11566,8192],[-11581,8197],[-11617,8211],[-11641,8220],[-11669,8233],[-11700,8249],[-11740,8275],[-11803,8319],[-11865,8362],[-11936,8412],[-12003,8459],[-12079,8513],[-12160,8569],[-12207,8602],[-12285,8655],[-12324,8678],[-12362,8696],[-12368,8699],[-12380,8703],[-12389,8706],[-12404,8712],[-12416,8716],[-12454,8727],[-12489,8737],[-12499,8740],[-12511,8743],[-12520,8746],[-12528,8749],[-12536,8752],[-12556,8760],[-12572,8768],[-12586,8775],[-12600,8782],[-12611,8789],[-12621,8795],[-12663,8822],[-12680,8832],[-12693,8839],[-12710,8848],[-12727,8856],[-12744,8862],[-12772,8871],[-12799,8877],[-12842,8884],[-12880,8890],[-12900,8894],[-12919,8899],[-12942,8906],[-12962,8914],[-12979,8922],[-12997,8932],[-13012,8941],[-13027,8950],[-13058,8972],[-13109,9008],[-13120,9015],[-13132,9022],[-13136,9025],[-13195,9060],[-13307,9123],[-13373,9161],[-13478,9221],[-13512,9242],[-13543,9263],[-13569,9286],[-13595,9314],[-13607,9329],[-13626,9352],[-13636,9364],[-13649,9378],[-13657,9388],[-13671,9404],[-13732,9480],[-13753,9506],[-13764,9519],[-13793,9553],[-13825,9584],[-13863,9620],[-13892,9646],[-13916,9664],[-13928,9671],[-13944,9679],[-13970,9690],[-13986,9696],[-14012,9704],[-14026,9707],[-14041,9710],[-14055,9711],[-14070,9712],[-14089,9712],[-14117,9710],[-14223,9702],[-14266,9699],[-14294,9696],[-14323,9691],[-14352,9684],[-14384,9676],[-14408,9668],[-14442,9655],[-14455,9650],[-14491,9635],[-14509,9627],[-14521,9622],[-14795,9497],[-14852,9467],[-14887,9449],[-14924,9433],[-14948,9423],[-14976,9414],[-15009,9403],[-15041,9394],[-15078,9386],[-15111,9380],[-15164,9371],[-15194,9365],[-15223,9359],[-15250,9353],[-15278,9345],[-15303,9337],[-15329,9327],[-15354,9316],[-15382,9304],[-15411,9288],[-15452,9264],[-15497,9237],[-15532,9217],[-15566,9199],[-15597,9186],[-15628,9173],[-15652,9163],[-15664,9158],[-15684,9150],[-15707,9140],[-15714,9138],[-15735,9129],[-15780,9110]],src:["liaozhong-jinzhou","shenyang-jinzhou","shenyang-liaozhong"]},{code:"D8073",stops:[["\u9526\u5DDE\u5317","Jinzhou North",479,479,0],["\u76D8\u9526\u5317","Panjin North",507,509,168],["\u53F0\u5B89","Taian",531,533,276],["\u8FBD\u4E2D","Liaozhong",549,552,337],["\u6C88\u9633","Shenyang",588,588,559]],path:[[-15780,9110],[-15735,9129],[-15714,9138],[-15707,9140],[-15684,9150],[-15664,9158],[-15652,9163],[-15628,9173],[-15597,9186],[-15566,9199],[-15532,9217],[-15497,9237],[-15452,9264],[-15411,9288],[-15382,9304],[-15354,9316],[-15329,9327],[-15303,9337],[-15278,9345],[-15250,9353],[-15223,9359],[-15194,9365],[-15164,9371],[-15111,9380],[-15078,9386],[-15041,9394],[-15009,9403],[-14976,9414],[-14948,9423],[-14924,9433],[-14887,9449],[-14852,9467],[-14795,9497],[-14521,9622],[-14509,9627],[-14491,9635],[-14455,9650],[-14442,9655],[-14408,9668],[-14384,9676],[-14352,9684],[-14323,9691],[-14294,9696],[-14266,9699],[-14223,9702],[-14117,9710],[-14089,9712],[-14070,9712],[-14055,9711],[-14041,9710],[-14026,9707],[-14012,9704],[-13986,9696],[-13970,9690],[-13944,9679],[-13928,9671],[-13916,9664],[-13892,9646],[-13863,9620],[-13825,9584],[-13793,9553],[-13764,9519],[-13753,9506],[-13732,9480],[-13671,9404],[-13657,9388],[-13649,9378],[-13636,9364],[-13626,9352],[-13607,9329],[-13595,9314],[-13569,9286],[-13543,9263],[-13512,9242],[-13478,9221],[-13373,9161],[-13307,9123],[-13195,9060],[-13136,9025],[-13132,9022],[-13120,9015],[-13109,9008],[-13058,8972],[-13027,8950],[-13012,8941],[-12997,8932],[-12979,8922],[-12962,8914],[-12942,8906],[-12919,8899],[-12900,8894],[-12880,8890],[-12842,8884],[-12799,8877],[-12772,8871],[-12744,8862],[-12727,8856],[-12710,8848],[-12693,8839],[-12680,8832],[-12663,8822],[-12621,8795],[-12611,8789],[-12600,8782],[-12586,8775],[-12572,8768],[-12556,8760],[-12536,8752],[-12528,8749],[-12520,8746],[-12511,8743],[-12499,8740],[-12489,8737],[-12454,8727],[-12416,8716],[-12404,8712],[-12389,8706],[-12380,8703],[-12368,8699],[-12362,8696],[-12324,8678],[-12285,8655],[-12207,8602],[-12160,8569],[-12079,8513],[-12003,8459],[-11936,8412],[-11865,8362],[-11803,8319],[-11740,8275],[-11700,8249],[-11669,8233],[-11641,8220],[-11617,8211],[-11581,8197],[-11566,8192],[-11540,8182],[-11529,8178],[-11522,8175],[-11521,8174],[-11493,8162],[-11462,8146],[-11358,8083],[-11351,8079],[-11325,8064],[-11309,8054],[-11291,8043],[-11183,7977],[-11133,7947],[-11096,7924],[-11077,7913],[-10997,7865],[-10900,7806],[-10860,7782],[-10817,7757],[-10766,7734],[-10701,7706],[-10458,7602],[-10426,7589],[-10388,7573],[-10363,7561],[-10319,7538],[-10286,7521],[-10267,7512],[-10191,7471],[-10120,7433],[-10101,7423],[-10059,7401],[-10058,7401],[-10059,7401],[-10019,7380],[-10011,7376],[-9992,7366],[-9943,7340],[-9868,7301],[-9776,7253],[-9755,7242],[-9739,7234],[-9722,7227],[-9708,7221],[-9692,7216],[-9665,7207],[-9646,7202],[-9620,7196],[-9601,7193],[-9583,7190],[-9568,7188],[-9536,7186],[-9515,7186],[-9499,7186],[-9472,7188],[-9443,7190],[-9436,7191],[-9297,7206],[-9247,7211],[-9224,7214],[-9202,7216],[-9160,7221],[-9123,7224],[-9116,7224],[-9083,7226],[-9039,7225],[-8998,7223],[-8989,7222],[-8799,7209],[-8783,7208],[-8679,7201],[-8458,7186],[-8451,7186],[-8316,7177],[-8243,7172],[-8239,7172],[-8195,7168],[-7991,7155],[-7863,7147],[-7823,7144],[-7774,7141],[-7725,7139],[-7718,7138],[-7598,7130],[-7593,7130],[-7463,7120],[-7220,7104],[-7183,7101],[-7174,7100],[-7139,7094],[-7131,7092],[-7114,7089],[-7108,7087],[-7017,7068],[-6972,7058],[-6967,7057],[-6963,7056],[-6954,7054],[-6925,7047],[-6892,7037],[-6885,7035],[-6873,7030],[-6859,7024],[-6855,7023],[-6852,7022],[-6779,6995],[-6774,6993],[-6748,6983],[-6743,6981],[-6684,6959],[-6679,6957],[-6660,6950],[-6653,6947],[-6567,6915],[-6560,6912],[-6423,6861],[-6418,6859],[-6251,6796],[-6244,6793],[-6148,6758],[-6118,6747],[-6023,6706],[-6010,6700],[-5896,6648],[-5776,6601],[-5764,6596],[-5720,6577],[-5605,6515],[-5558,6489],[-5551,6485],[-5527,6472],[-5480,6450],[-5471,6446],[-5444,6433],[-5359,6398],[-4980,6243],[-4972,6239],[-4965,6236],[-4903,6207],[-4829,6172],[-4829,6172],[-4829,6172],[-4750,6134],[-4708,6114],[-4702,6111],[-4493,6011],[-4487,6008],[-4387,5960],[-3880,5720],[-3843,5702],[-3831,5695],[-3830,5694],[-3821,5689],[-3788,5668],[-3761,5649],[-3759,5648],[-3619,5551],[-3593,5535],[-3548,5511],[-3499,5490],[-3458,5476],[-3409,5464],[-3370,5457],[-3336,5454],[-3291,5452],[-3251,5453],[-3159,5459],[-3087,5462],[-3039,5460],[-3034,5459],[-3e3,5455],[-2960,5447],[-2922,5437],[-2892,5427],[-2876,5421],[-2848,5408],[-2835,5402],[-2834,5401],[-2818,5393],[-2796,5381],[-2795,5380],[-2793,5379],[-2766,5360],[-2754,5352],[-2747,5348],[-2742,5344],[-2712,5321],[-2658,5280],[-2623,5257],[-2589,5239],[-2582,5235],[-2534,5212],[-2430,5164],[-2397,5148],[-2395,5147],[-2379,5139],[-2271,5080],[-2167,5022],[-2136,5005],[-2085,4975],[-1948,4898],[-1969,4912],[-1948,4898],[-1834,4833],[-1814,4821],[-1770,4796],[-1726,4770],[-1696,4752],[-1648,4720],[-1614,4693],[-1599,4681],[-1592,4675],[-1544,4633],[-1497,4591],[-1474,4571],[-1443,4544],[-1425,4528],[-1400,4509],[-1381,4496],[-1360,4483],[-1343,4472],[-1316,4458],[-1288,4445],[-1248,4430],[-1219,4419],[-1175,4403],[-1149,4392],[-1125,4381],[-1096,4366],[-1074,4352],[-1043,4331],[-935,4249],[-883,4209],[-879,4206],[-873,4202],[-781,4130],[-471,3894],[-452,3878],[-415,3846],[-159,3616],[304,3201],[350,3165],[495,3051],[497,3050],[521,3029],[538,3013],[621,2932],[750,2803],[784,2772],[812,2750],[816,2746],[835,2732],[1017,2602],[1186,2481],[1206,2465],[1247,2432],[1274,2407],[1328,2357],[1337,2349],[1416,2276],[1437,2256],[1455,2241],[1478,2223],[1500,2207],[1525,2190],[1548,2175],[1572,2160],[1612,2139],[1662,2113],[1702,2091],[1703,2090],[1727,2078],[1732,2075],[1948,1960],[1961,1953],[1967,1950],[1978,1943],[2002,1929],[2008,1925],[2026,1912],[2060,1886],[2097,1855],[2166,1783],[2201,1747],[2216,1732],[2242,1711],[2259,1698],[2283,1684],[2287,1681],[2293,1678],[2298,1676],[2300,1675],[2304,1673],[2311,1670],[2328,1662],[2341,1657],[2354,1652],[2374,1646],[2381,1644],[2400,1639],[2408,1637],[2422,1634],[2430,1632],[2442,1629],[2468,1623],[2476,1622],[2481,1621],[2486,1620],[2492,1620],[2497,1620],[2504,1619],[2512,1620],[2518,1620],[2525,1621],[2530,1621],[2535,1622],[2541,1624],[2547,1626],[2553,1627],[2558,1629],[2563,1631],[2568,1633],[2573,1636],[2579,1639],[2583,1641],[2587,1644],[2592,1647],[2596,1650],[2600,1653],[2604,1656],[2607,1659],[2610,1662],[2614,1666],[2617,1669],[2622,1674],[2626,1679],[2630,1684],[2635,1690],[2655,1714],[2661,1721],[2667,1727],[2674,1735],[2678,1740],[2685,1746],[2698,1760],[2704,1767],[2728,1793],[2740,1805],[2759,1823],[2784,1845],[2791,1851],[2829,1882],[2925,1961],[2932,1967],[2940,1972],[2946,1977],[2953,1980],[2960,1984],[2967,1988],[2974,1991],[2981,1994],[2988,1997],[3034,2012],[3168,2056],[3328,2109],[3335,2111],[3342,2113],[3346,2114],[3350,2114],[3354,2115],[3369,2117],[3373,2117],[3376,2117],[3379,2117],[3382,2117],[3385,2116],[3388,2116],[3390,2115],[3393,2114],[3396,2113],[3399,2112],[3402,2111],[3405,2109],[3411,2106],[3413,2105],[3411,2107],[3407,2109],[3404,2112],[3400,2114],[3396,2117],[3393,2120],[3389,2123],[3374,2134],[3362,2143],[3360,2144],[3360,2147],[3360,2149],[3360,2152],[3359,2154],[3358,2156],[3357,2159],[3356,2161],[3355,2163],[3353,2165],[3351,2168],[3350,2169],[3347,2171],[3337,2180],[3335,2182],[3332,2185],[3330,2187],[3328,2189],[3326,2192],[3325,2194],[3323,2197],[3317,2208],[3306,2226],[3302,2233],[3300,2237],[3295,2247],[3285,2264],[3283,2267],[3261,2305],[3259,2304]],src:["jinzhou-liaozhong","jinzhou-panjin","jinzhou-shenyang","jinzhou-taian","liaozhong-shenyang","panjin-shenyang","taian-shenyang"]},{code:"Z102",stops:[["\u94C1\u5CAD","Tieling",1068,1068,0],["\u6C88\u9633\u5317","Shenyang North",1111,1125,241],["\u9526\u5DDE\u5357","Jinzhou South",1223,1223,1158]],path:[[6980,-3232],[6975,-3233],[6959,-3177],[6958,-3172],[6956,-3167],[6953,-3159],[6947,-3144],[6947,-3143],[6941,-3126],[6939,-3121],[6937,-3117],[6934,-3112],[6932,-3108],[6929,-3104],[6927,-3100],[6923,-3095],[6920,-3091],[6916,-3088],[6912,-3084],[6909,-3081],[6904,-3077],[6859,-3045],[6804,-3006],[6749,-2968],[6695,-2930],[6567,-2840],[6441,-2749],[6423,-2737],[6406,-2723],[6390,-2706],[6357,-2665],[6281,-2567],[6108,-2345],[6100,-2336],[6049,-2270],[6033,-2249],[6031,-2246],[6012,-2221],[6007,-2216],[6003,-2210],[5987,-2190],[5982,-2183],[5971,-2170],[5940,-2130],[5932,-2120],[5924,-2111],[5905,-2093],[5896,-2084],[5877,-2068],[5759,-1968],[5734,-1947],[5635,-1863],[5603,-1836],[5601,-1834],[5485,-1736],[5269,-1551],[5254,-1539],[5155,-1466],[5015,-1362],[5005,-1355],[4819,-1219],[4802,-1205],[4510,-965],[4500,-955],[4486,-939],[4480,-931],[4440,-884],[4423,-865],[4410,-851],[4400,-842],[4390,-834],[4379,-826],[4363,-816],[4348,-807],[4339,-800],[4320,-785],[4302,-766],[4295,-756],[4288,-744],[4281,-730],[4277,-721],[4273,-707],[4270,-689],[4268,-676],[4265,-648],[4265,-645],[4265,-640],[4246,-437],[4245,-431],[4241,-388],[4240,-370],[4239,-357],[4239,-345],[4240,-330],[4242,-308],[4247,-264],[4256,-174],[4256,-170],[4259,-142],[4269,-44],[4272,-14],[4277,36],[4279,55],[4278,70],[4277,85],[4268,151],[4268,153],[4262,190],[4261,198],[4259,214],[4254,246],[4252,265],[4250,283],[4250,286],[4240,419],[4240,423],[4233,521],[4232,529],[4232,531],[4229,559],[4229,563],[4228,567],[4228,569],[4227,573],[4227,575],[4227,578],[4226,582],[4226,584],[4225,587],[4224,591],[4223,594],[4216,623],[4207,658],[4206,661],[4201,683],[4199,690],[4196,704],[4196,707],[4195,709],[4195,710],[4193,716],[4192,719],[4187,732],[4184,737],[4172,767],[4170,772],[4162,792],[4138,850],[4125,880],[4105,928],[4104,931],[4058,1040],[4008,1160],[4004,1170],[3995,1188],[3987,1204],[3983,1212],[3979,1220],[3976,1228],[3972,1244],[3966,1269],[3964,1281],[3960,1303],[3952,1394],[3951,1404],[3950,1418],[3947,1458],[3947,1461],[3942,1513],[3939,1544],[3937,1562],[3936,1571],[3932,1587],[3926,1616],[3925,1620],[3913,1674],[3911,1679],[3910,1682],[3910,1685],[3887,1783],[3887,1785],[3883,1800],[3882,1805],[3880,1811],[3878,1817],[3876,1824],[3874,1829],[3872,1834],[3870,1838],[3868,1842],[3866,1846],[3844,1882],[3836,1896],[3830,1906],[3829,1908],[3827,1911],[3825,1913],[3819,1920],[3814,1926],[3809,1931],[3801,1938],[3797,1941],[3793,1943],[3789,1945],[3765,1960],[3762,1962],[3759,1963],[3757,1964],[3755,1965],[3753,1966],[3751,1967],[3750,1967],[3748,1968],[3745,1968],[3729,1972],[3727,1973],[3725,1973],[3723,1974],[3721,1974],[3719,1975],[3716,1977],[3714,1978],[3712,1979],[3706,1983],[3701,1986],[3697,1988],[3695,1989],[3690,1992],[3686,1994],[3681,1996],[3677,1998],[3675,1999],[3669,2001],[3663,2003],[3658,2005],[3646,2010],[3639,2012],[3632,2015],[3626,2018],[3624,2019],[3607,2027],[3607,2028],[3607,2027],[3606,2027],[3582,2038],[3579,2040],[3566,2046],[3559,2050],[3553,2053],[3551,2054],[3548,2055],[3544,2057],[3540,2058],[3534,2060],[3530,2061],[3525,2063],[3492,2073],[3487,2075],[3471,2080],[3460,2083],[3455,2085],[3451,2086],[3447,2087],[3443,2089],[3439,2091],[3434,2093],[3421,2099],[3417,2101],[3415,2102],[3411,2105],[3406,2107],[3402,2110],[3399,2111],[3394,2113],[3389,2114],[3385,2115],[3382,2116],[3379,2116],[3376,2116],[3373,2116],[3364,2115],[3354,2114],[3350,2113],[3346,2112],[3342,2111],[3336,2110],[3328,2108],[2970,1990],[2966,1988],[2958,1986],[2954,1984],[2950,1983],[2947,1982],[2945,1981],[2943,1980],[2941,1979],[2939,1978],[2938,1977],[2936,1976],[2935,1975],[2933,1974],[2925,1967],[2916,1959],[2913,1957],[2860,1913],[2851,1906],[2845,1901],[2842,1898],[2840,1897],[2829,1888],[2824,1885],[2822,1883],[2821,1882],[2819,1880],[2817,1878],[2807,1870],[2799,1863],[2784,1851],[2780,1848],[2776,1845],[2752,1825],[2750,1823],[2748,1821],[2745,1819],[2743,1817],[2741,1815],[2736,1811],[2711,1784],[2704,1777],[2702,1774],[2700,1772],[2697,1769],[2695,1766],[2693,1763],[2687,1756],[2681,1747],[2679,1745],[2677,1743],[2675,1741],[2673,1738],[2671,1736],[2669,1734],[2667,1732],[2666,1730],[2648,1711],[2645,1707],[2643,1705],[2632,1693],[2629,1689],[2627,1688],[2614,1672],[2611,1669],[2608,1665],[2604,1661],[2603,1659],[2601,1657],[2599,1655],[2597,1653],[2594,1652],[2593,1650],[2591,1649],[2588,1647],[2586,1645],[2583,1644],[2580,1642],[2577,1641],[2574,1639],[2571,1638],[2567,1637],[2564,1635],[2560,1634],[2557,1634],[2553,1633],[2539,1630],[2536,1630],[2534,1629],[2531,1629],[2529,1628],[2526,1627],[2524,1626],[2521,1625],[2519,1625],[2517,1624],[2514,1622],[2512,1620],[2510,1619],[2508,1618],[2505,1616],[2501,1614],[2499,1613],[2497,1611],[2491,1606],[2344,1488],[2343,1486],[2341,1485],[2336,1481],[2335,1481],[2334,1480],[2327,1475],[2317,1467],[2311,1462],[2308,1459],[2303,1455],[2224,1391],[2143,1326],[2109,1298],[2103,1294],[2098,1290],[2093,1286],[2089,1282],[2073,1267],[2068,1263],[2067,1262],[2064,1259],[2057,1253],[2051,1248],[2047,1245],[2042,1241],[2038,1237],[2034,1233],[2020,1221],[1985,1190],[1981,1186],[1974,1179],[1941,1148],[1898,1110],[1884,1097],[1880,1093],[1876,1090],[1874,1088],[1862,1078],[1852,1068],[1850,1066],[1847,1064],[1843,1060],[1769,993],[1723,952],[1718,947],[1657,891],[1650,884],[1633,868],[1630,865],[1625,861],[1621,858],[1618,854],[1614,851],[1585,827],[1580,822],[1557,803],[1553,800],[1549,796],[1543,791],[1434,692],[1427,686],[1402,664],[1397,660],[1376,640],[1373,638],[1370,635],[1367,632],[1365,630],[1342,609],[1340,607],[1316,585],[1294,566],[1247,523],[1243,520],[1238,515],[1236,514],[1228,508],[1084,378],[1078,372],[1073,368],[1068,364],[1062,360],[1057,356],[1051,353],[1045,350],[1040,347],[1034,345],[1029,343],[1023,341],[1017,339],[1011,337],[1005,336],[1e3,335],[993,334],[736,293],[491,252],[490,252],[358,232],[353,231],[348,230],[133,197],[34,181],[25,179],[17,177],[7,174],[-1,171],[-9,168],[-20,164],[-28,160],[-36,155],[-44,150],[-52,145],[-57,141],[-62,137],[-162,52],[-167,47],[-287,-56],[-293,-61],[-300,-66],[-308,-72],[-327,-85],[-335,-91],[-353,-105],[-371,-119],[-445,-177],[-452,-183],[-460,-189],[-467,-196],[-482,-211],[-488,-217],[-494,-222],[-499,-226],[-509,-234],[-536,-255],[-545,-262],[-600,-305],[-628,-327],[-632,-330],[-652,-345],[-657,-349],[-663,-352],[-668,-356],[-673,-358],[-679,-361],[-684,-363],[-690,-365],[-696,-367],[-702,-368],[-707,-369],[-713,-370],[-719,-372],[-724,-372],[-730,-373],[-734,-373],[-740,-374],[-745,-374],[-749,-374],[-754,-373],[-761,-373],[-767,-372],[-774,-371],[-780,-370],[-787,-369],[-794,-366],[-802,-364],[-916,-326],[-921,-324],[-983,-303],[-994,-300],[-997,-299],[-1e3,-298],[-1006,-296],[-1031,-289],[-1036,-287],[-1100,-265],[-1103,-264],[-1120,-258],[-1127,-255],[-1139,-251],[-1141,-250],[-1151,-247],[-1152,-247],[-1279,-204],[-1317,-191],[-1342,-182],[-1345,-181],[-1357,-177],[-1381,-169],[-1384,-168],[-1427,-153],[-1432,-152],[-1436,-150],[-1442,-148],[-1446,-146],[-1452,-143],[-1456,-140],[-1462,-136],[-1467,-132],[-1472,-127],[-1475,-124],[-1510,-83],[-1515,-77],[-1535,-55],[-1537,-53],[-1549,-38],[-1553,-34],[-1563,-22],[-1581,-1],[-1601,23],[-1609,32],[-1619,43],[-1622,46],[-1626,52],[-1650,80],[-1654,84],[-1684,119],[-1707,145],[-1748,194],[-1749,195],[-1788,241],[-1800,255],[-1844,306],[-1885,355],[-1896,368],[-1910,382],[-1968,437],[-1995,463],[-2009,477],[-2025,491],[-2051,512],[-2095,547],[-2116,563],[-2134,578],[-2174,609],[-2190,621],[-2198,627],[-2206,633],[-2220,643],[-2230,651],[-2234,653],[-2238,656],[-2246,663],[-2252,668],[-2261,676],[-2269,682],[-2276,689],[-2284,695],[-2290,700],[-2306,712],[-2327,728],[-2347,743],[-2368,760],[-2385,773],[-2411,793],[-2430,808],[-2458,829],[-2463,832],[-2464,833],[-2476,842],[-2477,842],[-2500,858],[-2532,881],[-2576,913],[-2579,914],[-2580,915],[-2657,970],[-2660,972],[-2667,977],[-2682,989],[-2701,1003],[-2715,1014],[-2727,1023],[-2742,1035],[-2752,1042],[-2753,1043],[-2766,1052],[-2808,1085],[-2819,1094],[-2820,1095],[-2829,1102],[-2942,1188],[-2997,1231],[-3007,1238],[-3017,1245],[-3040,1259],[-3135,1318],[-3137,1319],[-3183,1348],[-3191,1353],[-3199,1359],[-3212,1368],[-3216,1371],[-3222,1376],[-3224,1377],[-3267,1408],[-3288,1423],[-3302,1432],[-3319,1443],[-3325,1448],[-3330,1451],[-3377,1483],[-3407,1504],[-3410,1506],[-3420,1512],[-3432,1521],[-3454,1536],[-3468,1546],[-3482,1556],[-3521,1583],[-3530,1589],[-3583,1626],[-3695,1706],[-3843,1810],[-3857,1820],[-3902,1852],[-3904,1853],[-3959,1892],[-3962,1894],[-3997,1918],[-4019,1933],[-4051,1953],[-4219,2071],[-4276,2111],[-4348,2162],[-4349,2162],[-4448,2231],[-4474,2249],[-4489,2259],[-4496,2264],[-4508,2273],[-4511,2275],[-4515,2277],[-4529,2288],[-4563,2311],[-4616,2348],[-4618,2349],[-4679,2392],[-4712,2415],[-4713,2416],[-4814,2488],[-4934,2572],[-4948,2581],[-4949,2582],[-5009,2624],[-5042,2647],[-5093,2683],[-5183,2746],[-5203,2760],[-5205,2762],[-5330,2849],[-5376,2882],[-5403,2901],[-5408,2904],[-5429,2920],[-5430,2921],[-5447,2933],[-5480,2956],[-5549,3003],[-5550,3004],[-5623,3055],[-5670,3089],[-5693,3104],[-5695,3106],[-5726,3127],[-5786,3167],[-5807,3181],[-5944,3274],[-6003,3316],[-6013,3323],[-6015,3325],[-6100,3386],[-6101,3387],[-6165,3433],[-6169,3436],[-6173,3439],[-6180,3445],[-6181,3446],[-6194,3458],[-6210,3473],[-6241,3503],[-6251,3512],[-6254,3515],[-6262,3523],[-6268,3529],[-6272,3533],[-6280,3540],[-6300,3559],[-6321,3579],[-6345,3602],[-6352,3609],[-6354,3611],[-6355,3612],[-6356,3613],[-6391,3646],[-6405,3659],[-6460,3706],[-6561,3793],[-6566,3798],[-6567,3799],[-6601,3828],[-6617,3842],[-6618,3843],[-6623,3847],[-6656,3875],[-6694,3908],[-6704,3917],[-6715,3927],[-6749,3956],[-6794,3997],[-6814,4014],[-6859,4048],[-6891,4073],[-6901,4081],[-6967,4137],[-6968,4138],[-7026,4186],[-7028,4188],[-7033,4192],[-7039,4197],[-7046,4204],[-7054,4213],[-7059,4218],[-7064,4222],[-7070,4227],[-7102,4251],[-7108,4255],[-7123,4268],[-7124,4269],[-7141,4282],[-7142,4283],[-7154,4293],[-7175,4311],[-7190,4322],[-7214,4342],[-7219,4346],[-7247,4366],[-7253,4371],[-7259,4375],[-7277,4389],[-7280,4392],[-7280,4393],[-7283,4394],[-7318,4423],[-7341,4442],[-7373,4469],[-7421,4506],[-7425,4510],[-7501,4573],[-7585,4640],[-7604,4656],[-7627,4675],[-7651,4694],[-7668,4708],[-7684,4721],[-7702,4735],[-7725,4754],[-7742,4768],[-7758,4781],[-7774,4794],[-7778,4797],[-7797,4813],[-7814,4827],[-7823,4834],[-7828,4839],[-7835,4845],[-7844,4853],[-7874,4882],[-7915,4920],[-8052,5051],[-8309,5297],[-8338,5325],[-8344,5331],[-8456,5438],[-8473,5455],[-8477,5459],[-8517,5496],[-8560,5536],[-8576,5551],[-8623,5595],[-8643,5614],[-8648,5619],[-8702,5669],[-8761,5725],[-8790,5754],[-8803,5768],[-8817,5784],[-8839,5805],[-9002,5969],[-9023,5990],[-9032,5999],[-9086,6053],[-9088,6055],[-9123,6091],[-9155,6122],[-9160,6127],[-9170,6137],[-9172,6139],[-9203,6169],[-9228,6195],[-9263,6228],[-9339,6302],[-9452,6412],[-9474,6434],[-9503,6462],[-9505,6464],[-9592,6545],[-9616,6570],[-9650,6599],[-9668,6613],[-9683,6624],[-9710,6645],[-10104,6939],[-10109,6943],[-10113,6947],[-10119,6952],[-10123,6956],[-10126,6959],[-10130,6963],[-10132,6967],[-10134,6970],[-10135,6974],[-10136,6978],[-10137,6982],[-10138,6987],[-10138,6990],[-10140,7010],[-10142,7026],[-10142,7030],[-10141,7033],[-10140,7040],[-10139,7043],[-10138,7047],[-10135,7051],[-10132,7056],[-10126,7063],[-10121,7067],[-10115,7071],[-10108,7077],[-10106,7078],[-10098,7083],[-10078,7096],[-10071,7099],[-10058,7104],[-9999,7121],[-9932,7142],[-9889,7155],[-9822,7175],[-9786,7186],[-9772,7191],[-9755,7198],[-9733,7210],[-9667,7256],[-9627,7284],[-9631,7282],[-9655,7265],[-9662,7261],[-9669,7256],[-9678,7251],[-9685,7249],[-9698,7245],[-9714,7243],[-9725,7243],[-9737,7244],[-9750,7247],[-9765,7253],[-9786,7261],[-9805,7269],[-9868,7302],[-9934,7336],[-9942,7341],[-9960,7349],[-9997,7369],[-10019,7380],[-10059,7401],[-10101,7423],[-10120,7433],[-10191,7471],[-10267,7512],[-10286,7521],[-10319,7538],[-10363,7561],[-10388,7573],[-10426,7589],[-10458,7602],[-10701,7706],[-10766,7734],[-10817,7757],[-10860,7782],[-10900,7806],[-10997,7865],[-11077,7913],[-11096,7924],[-11133,7947],[-11183,7977],[-11291,8043],[-11309,8054],[-11325,8064],[-11351,8079],[-11358,8083],[-11462,8146],[-11493,8162],[-11521,8174],[-11522,8175],[-11529,8178],[-11540,8182],[-11566,8192],[-11581,8197],[-11617,8211],[-11641,8220],[-11669,8233],[-11700,8249],[-11740,8275],[-11803,8319],[-11865,8362],[-11936,8412],[-12003,8459],[-12079,8513],[-12160,8569],[-12207,8602],[-12285,8655],[-12324,8678],[-12362,8696],[-12368,8699],[-12380,8703],[-12389,8706],[-12404,8712],[-12416,8716],[-12454,8727],[-12489,8737],[-12499,8740],[-12511,8743],[-12520,8746],[-12528,8749],[-12536,8752],[-12556,8760],[-12572,8768],[-12586,8775],[-12600,8782],[-12611,8789],[-12621,8795],[-12663,8822],[-12680,8832],[-12693,8839],[-12710,8848],[-12727,8856],[-12744,8862],[-12772,8871],[-12799,8877],[-12842,8884],[-12880,8890],[-12900,8894],[-12919,8899],[-12942,8906],[-12962,8914],[-12979,8922],[-12997,8932],[-13012,8941],[-13027,8950],[-13058,8972],[-13109,9008],[-13120,9015],[-13132,9022],[-13136,9025],[-13195,9060],[-13307,9123],[-13373,9161],[-13478,9221],[-13512,9242],[-13543,9263],[-13569,9286],[-13595,9314],[-13607,9329],[-13626,9352],[-13636,9364],[-13643,9373],[-13654,9387],[-13722,9472],[-13731,9483],[-13758,9517],[-13792,9556],[-13829,9593],[-13915,9677],[-13938,9699],[-13967,9723],[-13983,9734],[-13998,9745],[-14013,9755],[-14061,9783],[-14216,9876],[-14294,9923],[-14430,10005],[-14481,10029],[-14504,10037],[-14509,10039],[-14530,10045],[-14599,10060],[-14624,10065],[-14660,10075],[-14681,10083],[-14688,10086],[-14716,10099],[-14758,10124],[-14811,10154],[-14832,10168],[-14843,10175],[-14857,10185],[-14866,10192],[-14877,10201],[-14891,10214],[-14908,10232],[-14925,10253],[-14936,10269],[-14954,10297],[-14974,10327],[-15022,10402],[-15038,10426],[-15071,10477],[-15081,10491],[-15091,10505],[-15109,10527],[-15126,10545],[-15141,10561],[-15174,10596],[-15186,10607],[-15201,10621],[-15213,10631],[-15226,10640],[-15243,10651],[-15259,10660],[-15274,10668],[-15291,10676],[-15306,10681],[-15335,10690],[-15354,10694],[-15374,10698],[-15396,10701],[-15461,10705],[-15509,10713],[-15557,10729],[-15598,10748],[-15637,10774],[-15660,10793],[-15674,10805],[-15686,10817],[-15724,10866],[-15731,10873],[-15734,10876],[-15736,10878],[-15739,10883],[-15741,10885],[-15744,10889],[-15746,10891],[-15748,10893],[-15749,10895],[-15751,10897],[-15752,10899],[-15754,10902],[-15757,10904],[-15762,10912],[-15764,10914],[-15764,10915],[-15765,10915],[-15770,10922],[-15771,10923],[-15784,10939],[-15782,10939]],src:["shenyang-jinzhou","tieling-shenyang"]},{code:"Z518",stops:[["\u94C1\u5CAD","Tieling",1079,1079,0],["\u6C88\u9633\u5317","Shenyang North",1123,1133,241],["\u9526\u5DDE\u5357","Jinzhou South",1235,1235,1158]],path:[[6980,-3232],[6975,-3233],[6959,-3177],[6958,-3172],[6956,-3167],[6953,-3159],[6947,-3144],[6947,-3143],[6941,-3126],[6939,-3121],[6937,-3117],[6934,-3112],[6932,-3108],[6929,-3104],[6927,-3100],[6923,-3095],[6920,-3091],[6916,-3088],[6912,-3084],[6909,-3081],[6904,-3077],[6859,-3045],[6804,-3006],[6749,-2968],[6695,-2930],[6567,-2840],[6441,-2749],[6423,-2737],[6406,-2723],[6390,-2706],[6357,-2665],[6281,-2567],[6108,-2345],[6100,-2336],[6049,-2270],[6033,-2249],[6031,-2246],[6012,-2221],[6007,-2216],[6003,-2210],[5987,-2190],[5982,-2183],[5971,-2170],[5940,-2130],[5932,-2120],[5924,-2111],[5905,-2093],[5896,-2084],[5877,-2068],[5759,-1968],[5734,-1947],[5635,-1863],[5603,-1836],[5601,-1834],[5485,-1736],[5269,-1551],[5254,-1539],[5155,-1466],[5015,-1362],[5005,-1355],[4819,-1219],[4802,-1205],[4510,-965],[4500,-955],[4486,-939],[4480,-931],[4440,-884],[4423,-865],[4410,-851],[4400,-842],[4390,-834],[4379,-826],[4363,-816],[4348,-807],[4339,-800],[4320,-785],[4302,-766],[4295,-756],[4288,-744],[4281,-730],[4277,-721],[4273,-707],[4270,-689],[4268,-676],[4265,-648],[4265,-645],[4265,-640],[4246,-437],[4245,-431],[4241,-388],[4240,-370],[4239,-357],[4239,-345],[4240,-330],[4242,-308],[4247,-264],[4256,-174],[4256,-170],[4259,-142],[4269,-44],[4272,-14],[4277,36],[4279,55],[4278,70],[4277,85],[4268,151],[4268,153],[4262,190],[4261,198],[4259,214],[4254,246],[4252,265],[4250,283],[4250,286],[4240,419],[4240,423],[4233,521],[4232,529],[4232,531],[4229,559],[4229,563],[4228,567],[4228,569],[4227,573],[4227,575],[4227,578],[4226,582],[4226,584],[4225,587],[4224,591],[4223,594],[4216,623],[4207,658],[4206,661],[4201,683],[4199,690],[4196,704],[4196,707],[4195,709],[4195,710],[4193,716],[4192,719],[4187,732],[4184,737],[4172,767],[4170,772],[4162,792],[4138,850],[4125,880],[4105,928],[4104,931],[4058,1040],[4008,1160],[4004,1170],[3995,1188],[3987,1204],[3983,1212],[3979,1220],[3976,1228],[3972,1244],[3966,1269],[3964,1281],[3960,1303],[3952,1394],[3951,1404],[3950,1418],[3947,1458],[3947,1461],[3942,1513],[3939,1544],[3937,1562],[3936,1571],[3932,1587],[3926,1616],[3925,1620],[3913,1674],[3911,1679],[3910,1682],[3910,1685],[3887,1783],[3887,1785],[3883,1800],[3882,1805],[3880,1811],[3878,1817],[3876,1824],[3874,1829],[3872,1834],[3870,1838],[3868,1842],[3866,1846],[3844,1882],[3836,1896],[3830,1906],[3829,1908],[3827,1911],[3825,1913],[3819,1920],[3814,1926],[3809,1931],[3801,1938],[3797,1941],[3793,1943],[3789,1945],[3765,1960],[3762,1962],[3759,1963],[3757,1964],[3755,1965],[3753,1966],[3751,1967],[3750,1967],[3748,1968],[3745,1968],[3729,1972],[3727,1973],[3725,1973],[3723,1974],[3721,1974],[3719,1975],[3716,1977],[3714,1978],[3712,1979],[3706,1983],[3701,1986],[3697,1988],[3695,1989],[3690,1992],[3686,1994],[3681,1996],[3677,1998],[3675,1999],[3669,2001],[3663,2003],[3658,2005],[3646,2010],[3639,2012],[3632,2015],[3626,2018],[3624,2019],[3607,2027],[3607,2028],[3607,2027],[3606,2027],[3582,2038],[3579,2040],[3566,2046],[3559,2050],[3553,2053],[3551,2054],[3548,2055],[3544,2057],[3540,2058],[3534,2060],[3530,2061],[3525,2063],[3492,2073],[3487,2075],[3471,2080],[3460,2083],[3455,2085],[3451,2086],[3447,2087],[3443,2089],[3439,2091],[3434,2093],[3421,2099],[3417,2101],[3415,2102],[3411,2105],[3406,2107],[3402,2110],[3399,2111],[3394,2113],[3389,2114],[3385,2115],[3382,2116],[3379,2116],[3376,2116],[3373,2116],[3364,2115],[3354,2114],[3350,2113],[3346,2112],[3342,2111],[3336,2110],[3328,2108],[2970,1990],[2966,1988],[2958,1986],[2954,1984],[2950,1983],[2947,1982],[2945,1981],[2943,1980],[2941,1979],[2939,1978],[2938,1977],[2936,1976],[2935,1975],[2933,1974],[2925,1967],[2916,1959],[2913,1957],[2860,1913],[2851,1906],[2845,1901],[2842,1898],[2840,1897],[2829,1888],[2824,1885],[2822,1883],[2821,1882],[2819,1880],[2817,1878],[2807,1870],[2799,1863],[2784,1851],[2780,1848],[2776,1845],[2752,1825],[2750,1823],[2748,1821],[2745,1819],[2743,1817],[2741,1815],[2736,1811],[2711,1784],[2704,1777],[2702,1774],[2700,1772],[2697,1769],[2695,1766],[2693,1763],[2687,1756],[2681,1747],[2679,1745],[2677,1743],[2675,1741],[2673,1738],[2671,1736],[2669,1734],[2667,1732],[2666,1730],[2648,1711],[2645,1707],[2643,1705],[2632,1693],[2629,1689],[2627,1688],[2614,1672],[2611,1669],[2608,1665],[2604,1661],[2603,1659],[2601,1657],[2599,1655],[2597,1653],[2594,1652],[2593,1650],[2591,1649],[2588,1647],[2586,1645],[2583,1644],[2580,1642],[2577,1641],[2574,1639],[2571,1638],[2567,1637],[2564,1635],[2560,1634],[2557,1634],[2553,1633],[2539,1630],[2536,1630],[2534,1629],[2531,1629],[2529,1628],[2526,1627],[2524,1626],[2521,1625],[2519,1625],[2517,1624],[2514,1622],[2512,1620],[2510,1619],[2508,1618],[2505,1616],[2501,1614],[2499,1613],[2497,1611],[2491,1606],[2344,1488],[2343,1486],[2341,1485],[2336,1481],[2335,1481],[2334,1480],[2327,1475],[2317,1467],[2311,1462],[2308,1459],[2303,1455],[2224,1391],[2143,1326],[2109,1298],[2103,1294],[2098,1290],[2093,1286],[2089,1282],[2073,1267],[2068,1263],[2067,1262],[2064,1259],[2057,1253],[2051,1248],[2047,1245],[2042,1241],[2038,1237],[2034,1233],[2020,1221],[1985,1190],[1981,1186],[1974,1179],[1941,1148],[1898,1110],[1884,1097],[1880,1093],[1876,1090],[1874,1088],[1862,1078],[1852,1068],[1850,1066],[1847,1064],[1843,1060],[1769,993],[1723,952],[1718,947],[1657,891],[1650,884],[1633,868],[1630,865],[1625,861],[1621,858],[1618,854],[1614,851],[1585,827],[1580,822],[1557,803],[1553,800],[1549,796],[1543,791],[1434,692],[1427,686],[1402,664],[1397,660],[1376,640],[1373,638],[1370,635],[1367,632],[1365,630],[1342,609],[1340,607],[1316,585],[1294,566],[1247,523],[1243,520],[1238,515],[1236,514],[1228,508],[1084,378],[1078,372],[1073,368],[1068,364],[1062,360],[1057,356],[1051,353],[1045,350],[1040,347],[1034,345],[1029,343],[1023,341],[1017,339],[1011,337],[1005,336],[1e3,335],[993,334],[736,293],[491,252],[490,252],[358,232],[353,231],[348,230],[133,197],[34,181],[25,179],[17,177],[7,174],[-1,171],[-9,168],[-20,164],[-28,160],[-36,155],[-44,150],[-52,145],[-57,141],[-62,137],[-162,52],[-167,47],[-287,-56],[-293,-61],[-300,-66],[-308,-72],[-327,-85],[-335,-91],[-353,-105],[-371,-119],[-445,-177],[-452,-183],[-460,-189],[-467,-196],[-482,-211],[-488,-217],[-494,-222],[-499,-226],[-509,-234],[-536,-255],[-545,-262],[-600,-305],[-628,-327],[-632,-330],[-652,-345],[-657,-349],[-663,-352],[-668,-356],[-673,-358],[-679,-361],[-684,-363],[-690,-365],[-696,-367],[-702,-368],[-707,-369],[-713,-370],[-719,-372],[-724,-372],[-730,-373],[-734,-373],[-740,-374],[-745,-374],[-749,-374],[-754,-373],[-761,-373],[-767,-372],[-774,-371],[-780,-370],[-787,-369],[-794,-366],[-802,-364],[-916,-326],[-921,-324],[-983,-303],[-994,-300],[-997,-299],[-1e3,-298],[-1006,-296],[-1031,-289],[-1036,-287],[-1100,-265],[-1103,-264],[-1120,-258],[-1127,-255],[-1139,-251],[-1141,-250],[-1151,-247],[-1152,-247],[-1279,-204],[-1317,-191],[-1342,-182],[-1345,-181],[-1357,-177],[-1381,-169],[-1384,-168],[-1427,-153],[-1432,-152],[-1436,-150],[-1442,-148],[-1446,-146],[-1452,-143],[-1456,-140],[-1462,-136],[-1467,-132],[-1472,-127],[-1475,-124],[-1510,-83],[-1515,-77],[-1535,-55],[-1537,-53],[-1549,-38],[-1553,-34],[-1563,-22],[-1581,-1],[-1601,23],[-1609,32],[-1619,43],[-1622,46],[-1626,52],[-1650,80],[-1654,84],[-1684,119],[-1707,145],[-1748,194],[-1749,195],[-1788,241],[-1800,255],[-1844,306],[-1885,355],[-1896,368],[-1910,382],[-1968,437],[-1995,463],[-2009,477],[-2025,491],[-2051,512],[-2095,547],[-2116,563],[-2134,578],[-2174,609],[-2190,621],[-2198,627],[-2206,633],[-2220,643],[-2230,651],[-2234,653],[-2238,656],[-2246,663],[-2252,668],[-2261,676],[-2269,682],[-2276,689],[-2284,695],[-2290,700],[-2306,712],[-2327,728],[-2347,743],[-2368,760],[-2385,773],[-2411,793],[-2430,808],[-2458,829],[-2463,832],[-2464,833],[-2476,842],[-2477,842],[-2500,858],[-2532,881],[-2576,913],[-2579,914],[-2580,915],[-2657,970],[-2660,972],[-2667,977],[-2682,989],[-2701,1003],[-2715,1014],[-2727,1023],[-2742,1035],[-2752,1042],[-2753,1043],[-2766,1052],[-2808,1085],[-2819,1094],[-2820,1095],[-2829,1102],[-2942,1188],[-2997,1231],[-3007,1238],[-3017,1245],[-3040,1259],[-3135,1318],[-3137,1319],[-3183,1348],[-3191,1353],[-3199,1359],[-3212,1368],[-3216,1371],[-3222,1376],[-3224,1377],[-3267,1408],[-3288,1423],[-3302,1432],[-3319,1443],[-3325,1448],[-3330,1451],[-3377,1483],[-3407,1504],[-3410,1506],[-3420,1512],[-3432,1521],[-3454,1536],[-3468,1546],[-3482,1556],[-3521,1583],[-3530,1589],[-3583,1626],[-3695,1706],[-3843,1810],[-3857,1820],[-3902,1852],[-3904,1853],[-3959,1892],[-3962,1894],[-3997,1918],[-4019,1933],[-4051,1953],[-4219,2071],[-4276,2111],[-4348,2162],[-4349,2162],[-4448,2231],[-4474,2249],[-4489,2259],[-4496,2264],[-4508,2273],[-4511,2275],[-4515,2277],[-4529,2288],[-4563,2311],[-4616,2348],[-4618,2349],[-4679,2392],[-4712,2415],[-4713,2416],[-4814,2488],[-4934,2572],[-4948,2581],[-4949,2582],[-5009,2624],[-5042,2647],[-5093,2683],[-5183,2746],[-5203,2760],[-5205,2762],[-5330,2849],[-5376,2882],[-5403,2901],[-5408,2904],[-5429,2920],[-5430,2921],[-5447,2933],[-5480,2956],[-5549,3003],[-5550,3004],[-5623,3055],[-5670,3089],[-5693,3104],[-5695,3106],[-5726,3127],[-5786,3167],[-5807,3181],[-5944,3274],[-6003,3316],[-6013,3323],[-6015,3325],[-6100,3386],[-6101,3387],[-6165,3433],[-6169,3436],[-6173,3439],[-6180,3445],[-6181,3446],[-6194,3458],[-6210,3473],[-6241,3503],[-6251,3512],[-6254,3515],[-6262,3523],[-6268,3529],[-6272,3533],[-6280,3540],[-6300,3559],[-6321,3579],[-6345,3602],[-6352,3609],[-6354,3611],[-6355,3612],[-6356,3613],[-6391,3646],[-6405,3659],[-6460,3706],[-6561,3793],[-6566,3798],[-6567,3799],[-6601,3828],[-6617,3842],[-6618,3843],[-6623,3847],[-6656,3875],[-6694,3908],[-6704,3917],[-6715,3927],[-6749,3956],[-6794,3997],[-6814,4014],[-6859,4048],[-6891,4073],[-6901,4081],[-6967,4137],[-6968,4138],[-7026,4186],[-7028,4188],[-7033,4192],[-7039,4197],[-7046,4204],[-7054,4213],[-7059,4218],[-7064,4222],[-7070,4227],[-7102,4251],[-7108,4255],[-7123,4268],[-7124,4269],[-7141,4282],[-7142,4283],[-7154,4293],[-7175,4311],[-7190,4322],[-7214,4342],[-7219,4346],[-7247,4366],[-7253,4371],[-7259,4375],[-7277,4389],[-7280,4392],[-7280,4393],[-7283,4394],[-7318,4423],[-7341,4442],[-7373,4469],[-7421,4506],[-7425,4510],[-7501,4573],[-7585,4640],[-7604,4656],[-7627,4675],[-7651,4694],[-7668,4708],[-7684,4721],[-7702,4735],[-7725,4754],[-7742,4768],[-7758,4781],[-7774,4794],[-7778,4797],[-7797,4813],[-7814,4827],[-7823,4834],[-7828,4839],[-7835,4845],[-7844,4853],[-7874,4882],[-7915,4920],[-8052,5051],[-8309,5297],[-8338,5325],[-8344,5331],[-8456,5438],[-8473,5455],[-8477,5459],[-8517,5496],[-8560,5536],[-8576,5551],[-8623,5595],[-8643,5614],[-8648,5619],[-8702,5669],[-8761,5725],[-8790,5754],[-8803,5768],[-8817,5784],[-8839,5805],[-9002,5969],[-9023,5990],[-9032,5999],[-9086,6053],[-9088,6055],[-9123,6091],[-9155,6122],[-9160,6127],[-9170,6137],[-9172,6139],[-9203,6169],[-9228,6195],[-9263,6228],[-9339,6302],[-9452,6412],[-9474,6434],[-9503,6462],[-9505,6464],[-9592,6545],[-9616,6570],[-9650,6599],[-9668,6613],[-9683,6624],[-9710,6645],[-10104,6939],[-10109,6943],[-10113,6947],[-10119,6952],[-10123,6956],[-10126,6959],[-10130,6963],[-10132,6967],[-10134,6970],[-10135,6974],[-10136,6978],[-10137,6982],[-10138,6987],[-10138,6990],[-10140,7010],[-10142,7026],[-10142,7030],[-10141,7033],[-10140,7040],[-10139,7043],[-10138,7047],[-10135,7051],[-10132,7056],[-10126,7063],[-10121,7067],[-10115,7071],[-10108,7077],[-10106,7078],[-10098,7083],[-10078,7096],[-10071,7099],[-10058,7104],[-9999,7121],[-9932,7142],[-9889,7155],[-9822,7175],[-9786,7186],[-9772,7191],[-9755,7198],[-9733,7210],[-9667,7256],[-9627,7284],[-9631,7282],[-9655,7265],[-9662,7261],[-9669,7256],[-9678,7251],[-9685,7249],[-9698,7245],[-9714,7243],[-9725,7243],[-9737,7244],[-9750,7247],[-9765,7253],[-9786,7261],[-9805,7269],[-9868,7302],[-9934,7336],[-9942,7341],[-9960,7349],[-9997,7369],[-10019,7380],[-10059,7401],[-10101,7423],[-10120,7433],[-10191,7471],[-10267,7512],[-10286,7521],[-10319,7538],[-10363,7561],[-10388,7573],[-10426,7589],[-10458,7602],[-10701,7706],[-10766,7734],[-10817,7757],[-10860,7782],[-10900,7806],[-10997,7865],[-11077,7913],[-11096,7924],[-11133,7947],[-11183,7977],[-11291,8043],[-11309,8054],[-11325,8064],[-11351,8079],[-11358,8083],[-11462,8146],[-11493,8162],[-11521,8174],[-11522,8175],[-11529,8178],[-11540,8182],[-11566,8192],[-11581,8197],[-11617,8211],[-11641,8220],[-11669,8233],[-11700,8249],[-11740,8275],[-11803,8319],[-11865,8362],[-11936,8412],[-12003,8459],[-12079,8513],[-12160,8569],[-12207,8602],[-12285,8655],[-12324,8678],[-12362,8696],[-12368,8699],[-12380,8703],[-12389,8706],[-12404,8712],[-12416,8716],[-12454,8727],[-12489,8737],[-12499,8740],[-12511,8743],[-12520,8746],[-12528,8749],[-12536,8752],[-12556,8760],[-12572,8768],[-12586,8775],[-12600,8782],[-12611,8789],[-12621,8795],[-12663,8822],[-12680,8832],[-12693,8839],[-12710,8848],[-12727,8856],[-12744,8862],[-12772,8871],[-12799,8877],[-12842,8884],[-12880,8890],[-12900,8894],[-12919,8899],[-12942,8906],[-12962,8914],[-12979,8922],[-12997,8932],[-13012,8941],[-13027,8950],[-13058,8972],[-13109,9008],[-13120,9015],[-13132,9022],[-13136,9025],[-13195,9060],[-13307,9123],[-13373,9161],[-13478,9221],[-13512,9242],[-13543,9263],[-13569,9286],[-13595,9314],[-13607,9329],[-13626,9352],[-13636,9364],[-13643,9373],[-13654,9387],[-13722,9472],[-13731,9483],[-13758,9517],[-13792,9556],[-13829,9593],[-13915,9677],[-13938,9699],[-13967,9723],[-13983,9734],[-13998,9745],[-14013,9755],[-14061,9783],[-14216,9876],[-14294,9923],[-14430,10005],[-14481,10029],[-14504,10037],[-14509,10039],[-14530,10045],[-14599,10060],[-14624,10065],[-14660,10075],[-14681,10083],[-14688,10086],[-14716,10099],[-14758,10124],[-14811,10154],[-14832,10168],[-14843,10175],[-14857,10185],[-14866,10192],[-14877,10201],[-14891,10214],[-14908,10232],[-14925,10253],[-14936,10269],[-14954,10297],[-14974,10327],[-15022,10402],[-15038,10426],[-15071,10477],[-15081,10491],[-15091,10505],[-15109,10527],[-15126,10545],[-15141,10561],[-15174,10596],[-15186,10607],[-15201,10621],[-15213,10631],[-15226,10640],[-15243,10651],[-15259,10660],[-15274,10668],[-15291,10676],[-15306,10681],[-15335,10690],[-15354,10694],[-15374,10698],[-15396,10701],[-15461,10705],[-15509,10713],[-15557,10729],[-15598,10748],[-15637,10774],[-15660,10793],[-15674,10805],[-15686,10817],[-15724,10866],[-15731,10873],[-15734,10876],[-15736,10878],[-15739,10883],[-15741,10885],[-15744,10889],[-15746,10891],[-15748,10893],[-15749,10895],[-15751,10897],[-15752,10899],[-15754,10902],[-15757,10904],[-15762,10912],[-15764,10914],[-15764,10915],[-15765,10915],[-15770,10922],[-15771,10923],[-15784,10939],[-15782,10939]],src:["shenyang-jinzhou","tieling-shenyang"]},{code:"Z517",stops:[["\u9526\u5DDE\u5357","Jinzhou South",512,512,0],["\u6C88\u9633\u5317","Shenyang North",626,635,917],["\u94C1\u5CAD","Tieling",673,673,1158]],path:[[-15782,10939],[-15784,10939],[-15771,10923],[-15770,10922],[-15765,10915],[-15764,10915],[-15764,10914],[-15762,10912],[-15757,10904],[-15754,10902],[-15752,10899],[-15751,10897],[-15749,10895],[-15748,10893],[-15746,10891],[-15744,10889],[-15741,10885],[-15739,10883],[-15736,10878],[-15734,10876],[-15731,10873],[-15724,10866],[-15686,10817],[-15674,10805],[-15660,10793],[-15637,10774],[-15598,10748],[-15557,10729],[-15509,10713],[-15461,10705],[-15396,10701],[-15374,10698],[-15354,10694],[-15335,10690],[-15306,10681],[-15291,10676],[-15274,10668],[-15259,10660],[-15243,10651],[-15226,10640],[-15213,10631],[-15201,10621],[-15186,10607],[-15174,10596],[-15141,10561],[-15126,10545],[-15109,10527],[-15091,10505],[-15081,10491],[-15071,10477],[-15038,10426],[-15022,10402],[-14974,10327],[-14954,10297],[-14936,10269],[-14925,10253],[-14908,10232],[-14891,10214],[-14877,10201],[-14866,10192],[-14857,10185],[-14843,10175],[-14832,10168],[-14811,10154],[-14758,10124],[-14716,10099],[-14688,10086],[-14681,10083],[-14660,10075],[-14624,10065],[-14599,10060],[-14530,10045],[-14509,10039],[-14504,10037],[-14481,10029],[-14430,10005],[-14294,9923],[-14216,9876],[-14061,9783],[-14013,9755],[-13998,9745],[-13983,9734],[-13967,9723],[-13938,9699],[-13915,9677],[-13829,9593],[-13792,9556],[-13758,9517],[-13731,9483],[-13722,9472],[-13654,9387],[-13643,9373],[-13636,9364],[-13626,9352],[-13607,9329],[-13595,9314],[-13569,9286],[-13543,9263],[-13512,9242],[-13478,9221],[-13373,9161],[-13307,9123],[-13195,9060],[-13136,9025],[-13132,9022],[-13120,9015],[-13109,9008],[-13058,8972],[-13027,8950],[-13012,8941],[-12997,8932],[-12979,8922],[-12962,8914],[-12942,8906],[-12919,8899],[-12900,8894],[-12880,8890],[-12842,8884],[-12799,8877],[-12772,8871],[-12744,8862],[-12727,8856],[-12710,8848],[-12693,8839],[-12680,8832],[-12663,8822],[-12621,8795],[-12611,8789],[-12600,8782],[-12586,8775],[-12572,8768],[-12556,8760],[-12536,8752],[-12528,8749],[-12520,8746],[-12511,8743],[-12499,8740],[-12489,8737],[-12454,8727],[-12416,8716],[-12404,8712],[-12389,8706],[-12380,8703],[-12368,8699],[-12362,8696],[-12324,8678],[-12285,8655],[-12207,8602],[-12160,8569],[-12079,8513],[-12003,8459],[-11936,8412],[-11865,8362],[-11803,8319],[-11740,8275],[-11700,8249],[-11669,8233],[-11641,8220],[-11617,8211],[-11581,8197],[-11566,8192],[-11540,8182],[-11529,8178],[-11522,8175],[-11521,8174],[-11493,8162],[-11462,8146],[-11358,8083],[-11351,8079],[-11325,8064],[-11309,8054],[-11291,8043],[-11183,7977],[-11133,7947],[-11096,7924],[-11077,7913],[-10997,7865],[-10900,7806],[-10860,7782],[-10817,7757],[-10766,7734],[-10701,7706],[-10458,7602],[-10426,7589],[-10388,7573],[-10363,7561],[-10319,7538],[-10286,7521],[-10267,7512],[-10191,7471],[-10120,7433],[-10101,7423],[-10059,7401],[-10019,7380],[-9997,7369],[-9960,7349],[-9942,7341],[-9934,7336],[-9868,7302],[-9805,7269],[-9786,7261],[-9765,7253],[-9750,7247],[-9737,7244],[-9725,7243],[-9714,7243],[-9698,7245],[-9685,7249],[-9678,7251],[-9669,7256],[-9662,7261],[-9655,7265],[-9631,7282],[-9627,7284],[-9667,7256],[-9733,7210],[-9755,7198],[-9772,7191],[-9786,7186],[-9822,7175],[-9889,7155],[-9932,7142],[-9999,7121],[-10058,7104],[-10071,7099],[-10078,7096],[-10098,7083],[-10106,7078],[-10108,7077],[-10115,7071],[-10121,7067],[-10126,7063],[-10132,7056],[-10135,7051],[-10138,7047],[-10139,7043],[-10140,7040],[-10141,7033],[-10142,7030],[-10142,7026],[-10140,7010],[-10138,6990],[-10138,6987],[-10137,6982],[-10136,6978],[-10135,6974],[-10134,6970],[-10132,6967],[-10130,6963],[-10126,6959],[-10123,6956],[-10119,6952],[-10113,6947],[-10109,6943],[-10104,6939],[-9710,6645],[-9683,6624],[-9668,6613],[-9650,6599],[-9616,6570],[-9592,6545],[-9505,6464],[-9503,6462],[-9474,6434],[-9452,6412],[-9339,6302],[-9263,6228],[-9228,6195],[-9203,6169],[-9172,6139],[-9170,6137],[-9160,6127],[-9155,6122],[-9123,6091],[-9088,6055],[-9086,6053],[-9032,5999],[-9023,5990],[-9002,5969],[-8839,5805],[-8817,5784],[-8803,5768],[-8790,5754],[-8761,5725],[-8702,5669],[-8648,5619],[-8643,5614],[-8623,5595],[-8576,5551],[-8560,5536],[-8517,5496],[-8477,5459],[-8473,5455],[-8456,5438],[-8344,5331],[-8338,5325],[-8309,5297],[-8052,5051],[-7915,4920],[-7874,4882],[-7844,4853],[-7835,4845],[-7828,4839],[-7823,4834],[-7814,4827],[-7797,4813],[-7778,4797],[-7774,4794],[-7758,4781],[-7742,4768],[-7725,4754],[-7702,4735],[-7684,4721],[-7668,4708],[-7651,4694],[-7627,4675],[-7604,4656],[-7585,4640],[-7501,4573],[-7425,4510],[-7421,4506],[-7373,4469],[-7341,4442],[-7318,4423],[-7283,4394],[-7280,4393],[-7280,4392],[-7277,4389],[-7259,4375],[-7253,4371],[-7247,4366],[-7219,4346],[-7214,4342],[-7190,4322],[-7175,4311],[-7154,4293],[-7142,4283],[-7141,4282],[-7124,4269],[-7123,4268],[-7108,4255],[-7102,4251],[-7070,4227],[-7064,4222],[-7059,4218],[-7054,4213],[-7046,4204],[-7039,4197],[-7033,4192],[-7028,4188],[-7026,4186],[-6968,4138],[-6967,4137],[-6901,4081],[-6891,4073],[-6859,4048],[-6814,4014],[-6794,3997],[-6749,3956],[-6715,3927],[-6704,3917],[-6694,3908],[-6656,3875],[-6623,3847],[-6618,3843],[-6617,3842],[-6601,3828],[-6567,3799],[-6566,3798],[-6561,3793],[-6460,3706],[-6405,3659],[-6391,3646],[-6356,3613],[-6355,3612],[-6354,3611],[-6352,3609],[-6345,3602],[-6321,3579],[-6300,3559],[-6280,3540],[-6272,3533],[-6268,3529],[-6262,3523],[-6254,3515],[-6251,3512],[-6241,3503],[-6210,3473],[-6194,3458],[-6181,3446],[-6180,3445],[-6173,3439],[-6169,3436],[-6165,3433],[-6101,3387],[-6100,3386],[-6015,3325],[-6013,3323],[-6003,3316],[-5944,3274],[-5807,3181],[-5786,3167],[-5726,3127],[-5695,3106],[-5693,3104],[-5670,3089],[-5623,3055],[-5550,3004],[-5549,3003],[-5480,2956],[-5447,2933],[-5430,2921],[-5429,2920],[-5408,2904],[-5403,2901],[-5376,2882],[-5330,2849],[-5205,2762],[-5203,2760],[-5183,2746],[-5093,2683],[-5042,2647],[-5009,2624],[-4949,2582],[-4948,2581],[-4934,2572],[-4814,2488],[-4713,2416],[-4712,2415],[-4679,2392],[-4618,2349],[-4616,2348],[-4563,2311],[-4529,2288],[-4515,2277],[-4511,2275],[-4508,2273],[-4496,2264],[-4489,2259],[-4474,2249],[-4448,2231],[-4349,2162],[-4348,2162],[-4276,2111],[-4219,2071],[-4051,1953],[-4019,1933],[-3997,1918],[-3962,1894],[-3959,1892],[-3904,1853],[-3902,1852],[-3857,1820],[-3843,1810],[-3695,1706],[-3583,1626],[-3530,1589],[-3521,1583],[-3482,1556],[-3468,1546],[-3454,1536],[-3432,1521],[-3420,1512],[-3410,1506],[-3407,1504],[-3377,1483],[-3330,1451],[-3325,1448],[-3319,1443],[-3302,1432],[-3288,1423],[-3267,1408],[-3224,1377],[-3222,1376],[-3216,1371],[-3212,1368],[-3199,1359],[-3191,1353],[-3183,1348],[-3137,1319],[-3135,1318],[-3040,1259],[-3017,1245],[-3007,1238],[-2997,1231],[-2942,1188],[-2829,1102],[-2820,1095],[-2819,1094],[-2808,1085],[-2766,1052],[-2753,1043],[-2752,1042],[-2742,1035],[-2727,1023],[-2715,1014],[-2701,1003],[-2682,989],[-2667,977],[-2660,972],[-2657,970],[-2580,915],[-2579,914],[-2576,913],[-2532,881],[-2500,858],[-2477,842],[-2476,842],[-2464,833],[-2463,832],[-2458,829],[-2430,808],[-2411,793],[-2385,773],[-2368,760],[-2347,743],[-2327,728],[-2306,712],[-2290,700],[-2284,695],[-2276,689],[-2269,682],[-2261,676],[-2252,668],[-2246,663],[-2238,656],[-2234,653],[-2230,651],[-2220,643],[-2206,633],[-2198,627],[-2190,621],[-2174,609],[-2134,578],[-2116,563],[-2095,547],[-2051,512],[-2025,491],[-2009,477],[-1995,463],[-1968,437],[-1910,382],[-1896,368],[-1885,355],[-1844,306],[-1800,255],[-1788,241],[-1749,195],[-1748,194],[-1707,145],[-1684,119],[-1654,84],[-1650,80],[-1626,52],[-1622,46],[-1619,43],[-1609,32],[-1601,23],[-1581,-1],[-1563,-22],[-1553,-34],[-1549,-38],[-1537,-53],[-1535,-55],[-1515,-77],[-1510,-83],[-1475,-124],[-1472,-127],[-1467,-132],[-1462,-136],[-1456,-140],[-1452,-143],[-1446,-146],[-1442,-148],[-1436,-150],[-1432,-152],[-1427,-153],[-1384,-168],[-1381,-169],[-1357,-177],[-1345,-181],[-1342,-182],[-1317,-191],[-1279,-204],[-1152,-247],[-1151,-247],[-1141,-250],[-1139,-251],[-1127,-255],[-1120,-258],[-1103,-264],[-1100,-265],[-1036,-287],[-1031,-289],[-1006,-296],[-1e3,-298],[-997,-299],[-994,-300],[-983,-303],[-921,-324],[-916,-326],[-802,-364],[-794,-366],[-787,-369],[-780,-370],[-774,-371],[-767,-372],[-761,-373],[-754,-373],[-749,-374],[-745,-374],[-740,-374],[-734,-373],[-730,-373],[-724,-372],[-719,-372],[-713,-370],[-707,-369],[-702,-368],[-696,-367],[-690,-365],[-684,-363],[-679,-361],[-673,-358],[-668,-356],[-663,-352],[-657,-349],[-652,-345],[-632,-330],[-628,-327],[-600,-305],[-545,-262],[-536,-255],[-509,-234],[-499,-226],[-494,-222],[-488,-217],[-482,-211],[-467,-196],[-460,-189],[-452,-183],[-445,-177],[-371,-119],[-353,-105],[-335,-91],[-327,-85],[-308,-72],[-300,-66],[-293,-61],[-287,-56],[-167,47],[-162,52],[-62,137],[-57,141],[-52,145],[-44,150],[-36,155],[-28,160],[-20,164],[-9,168],[-1,171],[7,174],[17,177],[25,179],[34,181],[133,197],[348,230],[353,231],[358,232],[490,252],[491,252],[736,293],[993,334],[1e3,335],[1005,336],[1011,337],[1017,339],[1023,341],[1029,343],[1034,345],[1040,347],[1045,350],[1051,353],[1057,356],[1062,360],[1068,364],[1073,368],[1078,372],[1084,378],[1228,508],[1236,514],[1238,515],[1243,520],[1247,523],[1294,566],[1316,585],[1340,607],[1342,609],[1365,630],[1367,632],[1370,635],[1373,638],[1376,640],[1397,660],[1402,664],[1427,686],[1434,692],[1543,791],[1549,796],[1553,800],[1557,803],[1580,822],[1585,827],[1614,851],[1618,854],[1621,858],[1625,861],[1630,865],[1633,868],[1650,884],[1657,891],[1718,947],[1723,952],[1769,993],[1843,1060],[1847,1064],[1850,1066],[1852,1068],[1862,1078],[1874,1088],[1876,1090],[1880,1093],[1884,1097],[1898,1110],[1941,1148],[1974,1179],[1981,1186],[1985,1190],[2020,1221],[2034,1233],[2038,1237],[2042,1241],[2047,1245],[2051,1248],[2057,1253],[2064,1259],[2067,1262],[2068,1263],[2073,1267],[2089,1282],[2093,1286],[2098,1290],[2103,1294],[2109,1298],[2143,1326],[2224,1391],[2303,1455],[2308,1459],[2311,1462],[2317,1467],[2327,1475],[2334,1480],[2335,1481],[2336,1481],[2341,1485],[2343,1486],[2344,1488],[2491,1606],[2497,1611],[2499,1613],[2501,1614],[2505,1616],[2508,1618],[2510,1619],[2512,1620],[2514,1622],[2517,1624],[2519,1625],[2521,1625],[2524,1626],[2526,1627],[2529,1628],[2531,1629],[2534,1629],[2536,1630],[2539,1630],[2553,1633],[2557,1634],[2560,1634],[2564,1635],[2567,1637],[2571,1638],[2574,1639],[2577,1641],[2580,1642],[2583,1644],[2586,1645],[2588,1647],[2591,1649],[2593,1650],[2594,1652],[2597,1653],[2599,1655],[2601,1657],[2603,1659],[2604,1661],[2608,1665],[2611,1669],[2614,1672],[2627,1688],[2629,1689],[2632,1693],[2643,1705],[2645,1707],[2648,1711],[2666,1730],[2667,1732],[2669,1734],[2671,1736],[2673,1738],[2675,1741],[2677,1743],[2679,1745],[2681,1747],[2687,1756],[2693,1763],[2695,1766],[2697,1769],[2700,1772],[2702,1774],[2704,1777],[2711,1784],[2736,1811],[2741,1815],[2743,1817],[2745,1819],[2748,1821],[2750,1823],[2752,1825],[2776,1845],[2780,1848],[2784,1851],[2799,1863],[2807,1870],[2817,1878],[2819,1880],[2821,1882],[2822,1883],[2824,1885],[2829,1888],[2840,1897],[2842,1898],[2845,1901],[2851,1906],[2860,1913],[2913,1957],[2916,1959],[2925,1967],[2933,1974],[2935,1975],[2936,1976],[2938,1977],[2939,1978],[2941,1979],[2943,1980],[2945,1981],[2947,1982],[2950,1983],[2954,1984],[2958,1986],[2966,1988],[2970,1990],[3328,2108],[3336,2110],[3342,2111],[3346,2112],[3350,2113],[3354,2114],[3364,2115],[3373,2116],[3376,2116],[3379,2116],[3382,2116],[3385,2115],[3389,2114],[3394,2113],[3399,2111],[3402,2110],[3406,2107],[3411,2105],[3415,2102],[3417,2101],[3421,2099],[3434,2093],[3439,2091],[3443,2089],[3447,2087],[3451,2086],[3455,2085],[3460,2083],[3471,2080],[3487,2075],[3492,2073],[3525,2063],[3530,2061],[3534,2060],[3540,2058],[3544,2057],[3548,2055],[3551,2054],[3553,2053],[3559,2050],[3566,2046],[3579,2040],[3582,2038],[3606,2027],[3607,2027],[3607,2028],[3607,2027],[3624,2019],[3626,2018],[3632,2015],[3639,2012],[3646,2010],[3658,2005],[3663,2003],[3669,2001],[3675,1999],[3677,1998],[3681,1996],[3686,1994],[3690,1992],[3695,1989],[3697,1988],[3701,1986],[3706,1983],[3712,1979],[3714,1978],[3716,1977],[3719,1975],[3721,1974],[3723,1974],[3725,1973],[3727,1973],[3729,1972],[3745,1968],[3748,1968],[3750,1967],[3751,1967],[3753,1966],[3755,1965],[3757,1964],[3759,1963],[3762,1962],[3765,1960],[3789,1945],[3793,1943],[3797,1941],[3801,1938],[3809,1931],[3814,1926],[3819,1920],[3825,1913],[3827,1911],[3829,1908],[3830,1906],[3836,1896],[3844,1882],[3866,1846],[3868,1842],[3870,1838],[3872,1834],[3874,1829],[3876,1824],[3878,1817],[3880,1811],[3882,1805],[3883,1800],[3887,1785],[3887,1783],[3910,1685],[3910,1682],[3911,1679],[3913,1674],[3925,1620],[3926,1616],[3932,1587],[3936,1571],[3937,1562],[3939,1544],[3942,1513],[3947,1461],[3947,1458],[3950,1418],[3951,1404],[3952,1394],[3960,1303],[3964,1281],[3966,1269],[3972,1244],[3976,1228],[3979,1220],[3983,1212],[3987,1204],[3995,1188],[4004,1170],[4008,1160],[4058,1040],[4104,931],[4105,928],[4125,880],[4138,850],[4162,792],[4170,772],[4172,767],[4184,737],[4187,732],[4192,719],[4193,716],[4195,710],[4195,709],[4196,707],[4196,704],[4199,690],[4201,683],[4206,661],[4207,658],[4216,623],[4223,594],[4224,591],[4225,587],[4226,584],[4226,582],[4227,578],[4227,575],[4227,573],[4228,569],[4228,567],[4229,563],[4229,559],[4232,531],[4232,529],[4233,521],[4240,423],[4240,419],[4250,286],[4250,283],[4252,265],[4254,246],[4259,214],[4261,198],[4262,190],[4268,153],[4268,151],[4277,85],[4278,70],[4279,55],[4277,36],[4272,-14],[4269,-44],[4259,-142],[4256,-170],[4256,-174],[4247,-264],[4242,-308],[4240,-330],[4239,-345],[4239,-357],[4240,-370],[4241,-388],[4245,-431],[4246,-437],[4265,-640],[4265,-645],[4265,-648],[4268,-676],[4270,-689],[4273,-707],[4277,-721],[4281,-730],[4288,-744],[4295,-756],[4302,-766],[4320,-785],[4339,-800],[4348,-807],[4363,-816],[4379,-826],[4390,-834],[4400,-842],[4410,-851],[4423,-865],[4440,-884],[4480,-931],[4486,-939],[4500,-955],[4510,-965],[4802,-1205],[4819,-1219],[5005,-1355],[5015,-1362],[5155,-1466],[5254,-1539],[5269,-1551],[5485,-1736],[5601,-1834],[5603,-1836],[5635,-1863],[5734,-1947],[5759,-1968],[5877,-2068],[5896,-2084],[5905,-2093],[5924,-2111],[5932,-2120],[5940,-2130],[5971,-2170],[5982,-2183],[5987,-2190],[6003,-2210],[6007,-2216],[6012,-2221],[6031,-2246],[6033,-2249],[6049,-2270],[6100,-2336],[6108,-2345],[6281,-2567],[6357,-2665],[6390,-2706],[6406,-2723],[6423,-2737],[6441,-2749],[6567,-2840],[6695,-2930],[6749,-2968],[6804,-3006],[6859,-3045],[6904,-3077],[6909,-3081],[6912,-3084],[6916,-3088],[6920,-3091],[6923,-3095],[6927,-3100],[6929,-3104],[6932,-3108],[6934,-3112],[6937,-3117],[6939,-3121],[6941,-3126],[6947,-3143],[6947,-3144],[6953,-3159],[6956,-3167],[6958,-3172],[6959,-3177],[6975,-3233],[6980,-3232]],src:["jinzhou-shenyang","shenyang-tieling"]},{code:"Z174",stops:[["\u6C88\u9633\u5317","Shenyang North",1116,1116,0],["\u9526\u5DDE\u5357","Jinzhou South",1213,1213,917]],path:[[3607,2028],[3607,2027],[3606,2027],[3582,2038],[3579,2040],[3566,2046],[3559,2050],[3553,2053],[3551,2054],[3548,2055],[3544,2057],[3540,2058],[3534,2060],[3530,2061],[3525,2063],[3492,2073],[3487,2075],[3471,2080],[3460,2083],[3455,2085],[3451,2086],[3447,2087],[3443,2089],[3439,2091],[3434,2093],[3421,2099],[3417,2101],[3415,2102],[3411,2105],[3406,2107],[3402,2110],[3399,2111],[3394,2113],[3389,2114],[3385,2115],[3382,2116],[3379,2116],[3376,2116],[3373,2116],[3364,2115],[3354,2114],[3350,2113],[3346,2112],[3342,2111],[3336,2110],[3328,2108],[2970,1990],[2966,1988],[2958,1986],[2954,1984],[2950,1983],[2947,1982],[2945,1981],[2943,1980],[2941,1979],[2939,1978],[2938,1977],[2936,1976],[2935,1975],[2933,1974],[2925,1967],[2916,1959],[2913,1957],[2860,1913],[2851,1906],[2845,1901],[2842,1898],[2840,1897],[2829,1888],[2824,1885],[2822,1883],[2821,1882],[2819,1880],[2817,1878],[2807,1870],[2799,1863],[2784,1851],[2780,1848],[2776,1845],[2752,1825],[2750,1823],[2748,1821],[2745,1819],[2743,1817],[2741,1815],[2736,1811],[2711,1784],[2704,1777],[2702,1774],[2700,1772],[2697,1769],[2695,1766],[2693,1763],[2687,1756],[2681,1747],[2679,1745],[2677,1743],[2675,1741],[2673,1738],[2671,1736],[2669,1734],[2667,1732],[2666,1730],[2648,1711],[2645,1707],[2643,1705],[2632,1693],[2629,1689],[2627,1688],[2614,1672],[2611,1669],[2608,1665],[2604,1661],[2603,1659],[2601,1657],[2599,1655],[2597,1653],[2594,1652],[2593,1650],[2591,1649],[2588,1647],[2586,1645],[2583,1644],[2580,1642],[2577,1641],[2574,1639],[2571,1638],[2567,1637],[2564,1635],[2560,1634],[2557,1634],[2553,1633],[2539,1630],[2536,1630],[2534,1629],[2531,1629],[2529,1628],[2526,1627],[2524,1626],[2521,1625],[2519,1625],[2517,1624],[2514,1622],[2512,1620],[2510,1619],[2508,1618],[2505,1616],[2501,1614],[2499,1613],[2497,1611],[2491,1606],[2344,1488],[2343,1486],[2341,1485],[2336,1481],[2335,1481],[2334,1480],[2327,1475],[2317,1467],[2311,1462],[2308,1459],[2303,1455],[2224,1391],[2143,1326],[2109,1298],[2103,1294],[2098,1290],[2093,1286],[2089,1282],[2073,1267],[2068,1263],[2067,1262],[2064,1259],[2057,1253],[2051,1248],[2047,1245],[2042,1241],[2038,1237],[2034,1233],[2020,1221],[1985,1190],[1981,1186],[1974,1179],[1941,1148],[1898,1110],[1884,1097],[1880,1093],[1876,1090],[1874,1088],[1862,1078],[1852,1068],[1850,1066],[1847,1064],[1843,1060],[1769,993],[1723,952],[1718,947],[1657,891],[1650,884],[1633,868],[1630,865],[1625,861],[1621,858],[1618,854],[1614,851],[1585,827],[1580,822],[1557,803],[1553,800],[1549,796],[1543,791],[1434,692],[1427,686],[1402,664],[1397,660],[1376,640],[1373,638],[1370,635],[1367,632],[1365,630],[1342,609],[1340,607],[1316,585],[1294,566],[1247,523],[1243,520],[1238,515],[1236,514],[1228,508],[1084,378],[1078,372],[1073,368],[1068,364],[1062,360],[1057,356],[1051,353],[1045,350],[1040,347],[1034,345],[1029,343],[1023,341],[1017,339],[1011,337],[1005,336],[1e3,335],[993,334],[736,293],[491,252],[490,252],[358,232],[353,231],[348,230],[133,197],[34,181],[25,179],[17,177],[7,174],[-1,171],[-9,168],[-20,164],[-28,160],[-36,155],[-44,150],[-52,145],[-57,141],[-62,137],[-162,52],[-167,47],[-287,-56],[-293,-61],[-300,-66],[-308,-72],[-327,-85],[-335,-91],[-353,-105],[-371,-119],[-445,-177],[-452,-183],[-460,-189],[-467,-196],[-482,-211],[-488,-217],[-494,-222],[-499,-226],[-509,-234],[-536,-255],[-545,-262],[-600,-305],[-628,-327],[-632,-330],[-652,-345],[-657,-349],[-663,-352],[-668,-356],[-673,-358],[-679,-361],[-684,-363],[-690,-365],[-696,-367],[-702,-368],[-707,-369],[-713,-370],[-719,-372],[-724,-372],[-730,-373],[-734,-373],[-740,-374],[-745,-374],[-749,-374],[-754,-373],[-761,-373],[-767,-372],[-774,-371],[-780,-370],[-787,-369],[-794,-366],[-802,-364],[-916,-326],[-921,-324],[-983,-303],[-994,-300],[-997,-299],[-1e3,-298],[-1006,-296],[-1031,-289],[-1036,-287],[-1100,-265],[-1103,-264],[-1120,-258],[-1127,-255],[-1139,-251],[-1141,-250],[-1151,-247],[-1152,-247],[-1279,-204],[-1317,-191],[-1342,-182],[-1345,-181],[-1357,-177],[-1381,-169],[-1384,-168],[-1427,-153],[-1432,-152],[-1436,-150],[-1442,-148],[-1446,-146],[-1452,-143],[-1456,-140],[-1462,-136],[-1467,-132],[-1472,-127],[-1475,-124],[-1510,-83],[-1515,-77],[-1535,-55],[-1537,-53],[-1549,-38],[-1553,-34],[-1563,-22],[-1581,-1],[-1601,23],[-1609,32],[-1619,43],[-1622,46],[-1626,52],[-1650,80],[-1654,84],[-1684,119],[-1707,145],[-1748,194],[-1749,195],[-1788,241],[-1800,255],[-1844,306],[-1885,355],[-1896,368],[-1910,382],[-1968,437],[-1995,463],[-2009,477],[-2025,491],[-2051,512],[-2095,547],[-2116,563],[-2134,578],[-2174,609],[-2190,621],[-2198,627],[-2206,633],[-2220,643],[-2230,651],[-2234,653],[-2238,656],[-2246,663],[-2252,668],[-2261,676],[-2269,682],[-2276,689],[-2284,695],[-2290,700],[-2306,712],[-2327,728],[-2347,743],[-2368,760],[-2385,773],[-2411,793],[-2430,808],[-2458,829],[-2463,832],[-2464,833],[-2476,842],[-2477,842],[-2500,858],[-2532,881],[-2576,913],[-2579,914],[-2580,915],[-2657,970],[-2660,972],[-2667,977],[-2682,989],[-2701,1003],[-2715,1014],[-2727,1023],[-2742,1035],[-2752,1042],[-2753,1043],[-2766,1052],[-2808,1085],[-2819,1094],[-2820,1095],[-2829,1102],[-2942,1188],[-2997,1231],[-3007,1238],[-3017,1245],[-3040,1259],[-3135,1318],[-3137,1319],[-3183,1348],[-3191,1353],[-3199,1359],[-3212,1368],[-3216,1371],[-3222,1376],[-3224,1377],[-3267,1408],[-3288,1423],[-3302,1432],[-3319,1443],[-3325,1448],[-3330,1451],[-3377,1483],[-3407,1504],[-3410,1506],[-3420,1512],[-3432,1521],[-3454,1536],[-3468,1546],[-3482,1556],[-3521,1583],[-3530,1589],[-3583,1626],[-3695,1706],[-3843,1810],[-3857,1820],[-3902,1852],[-3904,1853],[-3959,1892],[-3962,1894],[-3997,1918],[-4019,1933],[-4051,1953],[-4219,2071],[-4276,2111],[-4348,2162],[-4349,2162],[-4448,2231],[-4474,2249],[-4489,2259],[-4496,2264],[-4508,2273],[-4511,2275],[-4515,2277],[-4529,2288],[-4563,2311],[-4616,2348],[-4618,2349],[-4679,2392],[-4712,2415],[-4713,2416],[-4814,2488],[-4934,2572],[-4948,2581],[-4949,2582],[-5009,2624],[-5042,2647],[-5093,2683],[-5183,2746],[-5203,2760],[-5205,2762],[-5330,2849],[-5376,2882],[-5403,2901],[-5408,2904],[-5429,2920],[-5430,2921],[-5447,2933],[-5480,2956],[-5549,3003],[-5550,3004],[-5623,3055],[-5670,3089],[-5693,3104],[-5695,3106],[-5726,3127],[-5786,3167],[-5807,3181],[-5944,3274],[-6003,3316],[-6013,3323],[-6015,3325],[-6100,3386],[-6101,3387],[-6165,3433],[-6169,3436],[-6173,3439],[-6180,3445],[-6181,3446],[-6194,3458],[-6210,3473],[-6241,3503],[-6251,3512],[-6254,3515],[-6262,3523],[-6268,3529],[-6272,3533],[-6280,3540],[-6300,3559],[-6321,3579],[-6345,3602],[-6352,3609],[-6354,3611],[-6355,3612],[-6356,3613],[-6391,3646],[-6405,3659],[-6460,3706],[-6561,3793],[-6566,3798],[-6567,3799],[-6601,3828],[-6617,3842],[-6618,3843],[-6623,3847],[-6656,3875],[-6694,3908],[-6704,3917],[-6715,3927],[-6749,3956],[-6794,3997],[-6814,4014],[-6859,4048],[-6891,4073],[-6901,4081],[-6967,4137],[-6968,4138],[-7026,4186],[-7028,4188],[-7033,4192],[-7039,4197],[-7046,4204],[-7054,4213],[-7059,4218],[-7064,4222],[-7070,4227],[-7102,4251],[-7108,4255],[-7123,4268],[-7124,4269],[-7141,4282],[-7142,4283],[-7154,4293],[-7175,4311],[-7190,4322],[-7214,4342],[-7219,4346],[-7247,4366],[-7253,4371],[-7259,4375],[-7277,4389],[-7280,4392],[-7280,4393],[-7283,4394],[-7318,4423],[-7341,4442],[-7373,4469],[-7421,4506],[-7425,4510],[-7501,4573],[-7585,4640],[-7604,4656],[-7627,4675],[-7651,4694],[-7668,4708],[-7684,4721],[-7702,4735],[-7725,4754],[-7742,4768],[-7758,4781],[-7774,4794],[-7778,4797],[-7797,4813],[-7814,4827],[-7823,4834],[-7828,4839],[-7835,4845],[-7844,4853],[-7874,4882],[-7915,4920],[-8052,5051],[-8309,5297],[-8338,5325],[-8344,5331],[-8456,5438],[-8473,5455],[-8477,5459],[-8517,5496],[-8560,5536],[-8576,5551],[-8623,5595],[-8643,5614],[-8648,5619],[-8702,5669],[-8761,5725],[-8790,5754],[-8803,5768],[-8817,5784],[-8839,5805],[-9002,5969],[-9023,5990],[-9032,5999],[-9086,6053],[-9088,6055],[-9123,6091],[-9155,6122],[-9160,6127],[-9170,6137],[-9172,6139],[-9203,6169],[-9228,6195],[-9263,6228],[-9339,6302],[-9452,6412],[-9474,6434],[-9503,6462],[-9505,6464],[-9592,6545],[-9616,6570],[-9650,6599],[-9668,6613],[-9683,6624],[-9710,6645],[-10104,6939],[-10109,6943],[-10113,6947],[-10119,6952],[-10123,6956],[-10126,6959],[-10130,6963],[-10132,6967],[-10134,6970],[-10135,6974],[-10136,6978],[-10137,6982],[-10138,6987],[-10138,6990],[-10140,7010],[-10142,7026],[-10142,7030],[-10141,7033],[-10140,7040],[-10139,7043],[-10138,7047],[-10135,7051],[-10132,7056],[-10126,7063],[-10121,7067],[-10115,7071],[-10108,7077],[-10106,7078],[-10098,7083],[-10078,7096],[-10071,7099],[-10058,7104],[-9999,7121],[-9932,7142],[-9889,7155],[-9822,7175],[-9786,7186],[-9772,7191],[-9755,7198],[-9733,7210],[-9667,7256],[-9627,7284],[-9631,7282],[-9655,7265],[-9662,7261],[-9669,7256],[-9678,7251],[-9685,7249],[-9698,7245],[-9714,7243],[-9725,7243],[-9737,7244],[-9750,7247],[-9765,7253],[-9786,7261],[-9805,7269],[-9868,7302],[-9934,7336],[-9942,7341],[-9960,7349],[-9997,7369],[-10019,7380],[-10059,7401],[-10101,7423],[-10120,7433],[-10191,7471],[-10267,7512],[-10286,7521],[-10319,7538],[-10363,7561],[-10388,7573],[-10426,7589],[-10458,7602],[-10701,7706],[-10766,7734],[-10817,7757],[-10860,7782],[-10900,7806],[-10997,7865],[-11077,7913],[-11096,7924],[-11133,7947],[-11183,7977],[-11291,8043],[-11309,8054],[-11325,8064],[-11351,8079],[-11358,8083],[-11462,8146],[-11493,8162],[-11521,8174],[-11522,8175],[-11529,8178],[-11540,8182],[-11566,8192],[-11581,8197],[-11617,8211],[-11641,8220],[-11669,8233],[-11700,8249],[-11740,8275],[-11803,8319],[-11865,8362],[-11936,8412],[-12003,8459],[-12079,8513],[-12160,8569],[-12207,8602],[-12285,8655],[-12324,8678],[-12362,8696],[-12368,8699],[-12380,8703],[-12389,8706],[-12404,8712],[-12416,8716],[-12454,8727],[-12489,8737],[-12499,8740],[-12511,8743],[-12520,8746],[-12528,8749],[-12536,8752],[-12556,8760],[-12572,8768],[-12586,8775],[-12600,8782],[-12611,8789],[-12621,8795],[-12663,8822],[-12680,8832],[-12693,8839],[-12710,8848],[-12727,8856],[-12744,8862],[-12772,8871],[-12799,8877],[-12842,8884],[-12880,8890],[-12900,8894],[-12919,8899],[-12942,8906],[-12962,8914],[-12979,8922],[-12997,8932],[-13012,8941],[-13027,8950],[-13058,8972],[-13109,9008],[-13120,9015],[-13132,9022],[-13136,9025],[-13195,9060],[-13307,9123],[-13373,9161],[-13478,9221],[-13512,9242],[-13543,9263],[-13569,9286],[-13595,9314],[-13607,9329],[-13626,9352],[-13636,9364],[-13643,9373],[-13654,9387],[-13722,9472],[-13731,9483],[-13758,9517],[-13792,9556],[-13829,9593],[-13915,9677],[-13938,9699],[-13967,9723],[-13983,9734],[-13998,9745],[-14013,9755],[-14061,9783],[-14216,9876],[-14294,9923],[-14430,10005],[-14481,10029],[-14504,10037],[-14509,10039],[-14530,10045],[-14599,10060],[-14624,10065],[-14660,10075],[-14681,10083],[-14688,10086],[-14716,10099],[-14758,10124],[-14811,10154],[-14832,10168],[-14843,10175],[-14857,10185],[-14866,10192],[-14877,10201],[-14891,10214],[-14908,10232],[-14925,10253],[-14936,10269],[-14954,10297],[-14974,10327],[-15022,10402],[-15038,10426],[-15071,10477],[-15081,10491],[-15091,10505],[-15109,10527],[-15126,10545],[-15141,10561],[-15174,10596],[-15186,10607],[-15201,10621],[-15213,10631],[-15226,10640],[-15243,10651],[-15259,10660],[-15274,10668],[-15291,10676],[-15306,10681],[-15335,10690],[-15354,10694],[-15374,10698],[-15396,10701],[-15461,10705],[-15509,10713],[-15557,10729],[-15598,10748],[-15637,10774],[-15660,10793],[-15674,10805],[-15686,10817],[-15724,10866],[-15731,10873],[-15734,10876],[-15736,10878],[-15739,10883],[-15741,10885],[-15744,10889],[-15746,10891],[-15748,10893],[-15749,10895],[-15751,10897],[-15752,10899],[-15754,10902],[-15757,10904],[-15762,10912],[-15764,10914],[-15764,10915],[-15765,10915],[-15770,10922],[-15771,10923],[-15784,10939],[-15782,10939]],src:["shenyang-jinzhou"]},{code:"Z383",stops:[["\u9526\u5DDE\u5357","Jinzhou South",429,429,0],["\u6C88\u9633\u5317","Shenyang North",545,545,917]],path:[[-15782,10939],[-15784,10939],[-15771,10923],[-15770,10922],[-15765,10915],[-15764,10915],[-15764,10914],[-15762,10912],[-15757,10904],[-15754,10902],[-15752,10899],[-15751,10897],[-15749,10895],[-15748,10893],[-15746,10891],[-15744,10889],[-15741,10885],[-15739,10883],[-15736,10878],[-15734,10876],[-15731,10873],[-15724,10866],[-15686,10817],[-15674,10805],[-15660,10793],[-15637,10774],[-15598,10748],[-15557,10729],[-15509,10713],[-15461,10705],[-15396,10701],[-15374,10698],[-15354,10694],[-15335,10690],[-15306,10681],[-15291,10676],[-15274,10668],[-15259,10660],[-15243,10651],[-15226,10640],[-15213,10631],[-15201,10621],[-15186,10607],[-15174,10596],[-15141,10561],[-15126,10545],[-15109,10527],[-15091,10505],[-15081,10491],[-15071,10477],[-15038,10426],[-15022,10402],[-14974,10327],[-14954,10297],[-14936,10269],[-14925,10253],[-14908,10232],[-14891,10214],[-14877,10201],[-14866,10192],[-14857,10185],[-14843,10175],[-14832,10168],[-14811,10154],[-14758,10124],[-14716,10099],[-14688,10086],[-14681,10083],[-14660,10075],[-14624,10065],[-14599,10060],[-14530,10045],[-14509,10039],[-14504,10037],[-14481,10029],[-14430,10005],[-14294,9923],[-14216,9876],[-14061,9783],[-14013,9755],[-13998,9745],[-13983,9734],[-13967,9723],[-13938,9699],[-13915,9677],[-13829,9593],[-13792,9556],[-13758,9517],[-13731,9483],[-13722,9472],[-13654,9387],[-13643,9373],[-13636,9364],[-13626,9352],[-13607,9329],[-13595,9314],[-13569,9286],[-13543,9263],[-13512,9242],[-13478,9221],[-13373,9161],[-13307,9123],[-13195,9060],[-13136,9025],[-13132,9022],[-13120,9015],[-13109,9008],[-13058,8972],[-13027,8950],[-13012,8941],[-12997,8932],[-12979,8922],[-12962,8914],[-12942,8906],[-12919,8899],[-12900,8894],[-12880,8890],[-12842,8884],[-12799,8877],[-12772,8871],[-12744,8862],[-12727,8856],[-12710,8848],[-12693,8839],[-12680,8832],[-12663,8822],[-12621,8795],[-12611,8789],[-12600,8782],[-12586,8775],[-12572,8768],[-12556,8760],[-12536,8752],[-12528,8749],[-12520,8746],[-12511,8743],[-12499,8740],[-12489,8737],[-12454,8727],[-12416,8716],[-12404,8712],[-12389,8706],[-12380,8703],[-12368,8699],[-12362,8696],[-12324,8678],[-12285,8655],[-12207,8602],[-12160,8569],[-12079,8513],[-12003,8459],[-11936,8412],[-11865,8362],[-11803,8319],[-11740,8275],[-11700,8249],[-11669,8233],[-11641,8220],[-11617,8211],[-11581,8197],[-11566,8192],[-11540,8182],[-11529,8178],[-11522,8175],[-11521,8174],[-11493,8162],[-11462,8146],[-11358,8083],[-11351,8079],[-11325,8064],[-11309,8054],[-11291,8043],[-11183,7977],[-11133,7947],[-11096,7924],[-11077,7913],[-10997,7865],[-10900,7806],[-10860,7782],[-10817,7757],[-10766,7734],[-10701,7706],[-10458,7602],[-10426,7589],[-10388,7573],[-10363,7561],[-10319,7538],[-10286,7521],[-10267,7512],[-10191,7471],[-10120,7433],[-10101,7423],[-10059,7401],[-10019,7380],[-9997,7369],[-9960,7349],[-9942,7341],[-9934,7336],[-9868,7302],[-9805,7269],[-9786,7261],[-9765,7253],[-9750,7247],[-9737,7244],[-9725,7243],[-9714,7243],[-9698,7245],[-9685,7249],[-9678,7251],[-9669,7256],[-9662,7261],[-9655,7265],[-9631,7282],[-9627,7284],[-9667,7256],[-9733,7210],[-9755,7198],[-9772,7191],[-9786,7186],[-9822,7175],[-9889,7155],[-9932,7142],[-9999,7121],[-10058,7104],[-10071,7099],[-10078,7096],[-10098,7083],[-10106,7078],[-10108,7077],[-10115,7071],[-10121,7067],[-10126,7063],[-10132,7056],[-10135,7051],[-10138,7047],[-10139,7043],[-10140,7040],[-10141,7033],[-10142,7030],[-10142,7026],[-10140,7010],[-10138,6990],[-10138,6987],[-10137,6982],[-10136,6978],[-10135,6974],[-10134,6970],[-10132,6967],[-10130,6963],[-10126,6959],[-10123,6956],[-10119,6952],[-10113,6947],[-10109,6943],[-10104,6939],[-9710,6645],[-9683,6624],[-9668,6613],[-9650,6599],[-9616,6570],[-9592,6545],[-9505,6464],[-9503,6462],[-9474,6434],[-9452,6412],[-9339,6302],[-9263,6228],[-9228,6195],[-9203,6169],[-9172,6139],[-9170,6137],[-9160,6127],[-9155,6122],[-9123,6091],[-9088,6055],[-9086,6053],[-9032,5999],[-9023,5990],[-9002,5969],[-8839,5805],[-8817,5784],[-8803,5768],[-8790,5754],[-8761,5725],[-8702,5669],[-8648,5619],[-8643,5614],[-8623,5595],[-8576,5551],[-8560,5536],[-8517,5496],[-8477,5459],[-8473,5455],[-8456,5438],[-8344,5331],[-8338,5325],[-8309,5297],[-8052,5051],[-7915,4920],[-7874,4882],[-7844,4853],[-7835,4845],[-7828,4839],[-7823,4834],[-7814,4827],[-7797,4813],[-7778,4797],[-7774,4794],[-7758,4781],[-7742,4768],[-7725,4754],[-7702,4735],[-7684,4721],[-7668,4708],[-7651,4694],[-7627,4675],[-7604,4656],[-7585,4640],[-7501,4573],[-7425,4510],[-7421,4506],[-7373,4469],[-7341,4442],[-7318,4423],[-7283,4394],[-7280,4393],[-7280,4392],[-7277,4389],[-7259,4375],[-7253,4371],[-7247,4366],[-7219,4346],[-7214,4342],[-7190,4322],[-7175,4311],[-7154,4293],[-7142,4283],[-7141,4282],[-7124,4269],[-7123,4268],[-7108,4255],[-7102,4251],[-7070,4227],[-7064,4222],[-7059,4218],[-7054,4213],[-7046,4204],[-7039,4197],[-7033,4192],[-7028,4188],[-7026,4186],[-6968,4138],[-6967,4137],[-6901,4081],[-6891,4073],[-6859,4048],[-6814,4014],[-6794,3997],[-6749,3956],[-6715,3927],[-6704,3917],[-6694,3908],[-6656,3875],[-6623,3847],[-6618,3843],[-6617,3842],[-6601,3828],[-6567,3799],[-6566,3798],[-6561,3793],[-6460,3706],[-6405,3659],[-6391,3646],[-6356,3613],[-6355,3612],[-6354,3611],[-6352,3609],[-6345,3602],[-6321,3579],[-6300,3559],[-6280,3540],[-6272,3533],[-6268,3529],[-6262,3523],[-6254,3515],[-6251,3512],[-6241,3503],[-6210,3473],[-6194,3458],[-6181,3446],[-6180,3445],[-6173,3439],[-6169,3436],[-6165,3433],[-6101,3387],[-6100,3386],[-6015,3325],[-6013,3323],[-6003,3316],[-5944,3274],[-5807,3181],[-5786,3167],[-5726,3127],[-5695,3106],[-5693,3104],[-5670,3089],[-5623,3055],[-5550,3004],[-5549,3003],[-5480,2956],[-5447,2933],[-5430,2921],[-5429,2920],[-5408,2904],[-5403,2901],[-5376,2882],[-5330,2849],[-5205,2762],[-5203,2760],[-5183,2746],[-5093,2683],[-5042,2647],[-5009,2624],[-4949,2582],[-4948,2581],[-4934,2572],[-4814,2488],[-4713,2416],[-4712,2415],[-4679,2392],[-4618,2349],[-4616,2348],[-4563,2311],[-4529,2288],[-4515,2277],[-4511,2275],[-4508,2273],[-4496,2264],[-4489,2259],[-4474,2249],[-4448,2231],[-4349,2162],[-4348,2162],[-4276,2111],[-4219,2071],[-4051,1953],[-4019,1933],[-3997,1918],[-3962,1894],[-3959,1892],[-3904,1853],[-3902,1852],[-3857,1820],[-3843,1810],[-3695,1706],[-3583,1626],[-3530,1589],[-3521,1583],[-3482,1556],[-3468,1546],[-3454,1536],[-3432,1521],[-3420,1512],[-3410,1506],[-3407,1504],[-3377,1483],[-3330,1451],[-3325,1448],[-3319,1443],[-3302,1432],[-3288,1423],[-3267,1408],[-3224,1377],[-3222,1376],[-3216,1371],[-3212,1368],[-3199,1359],[-3191,1353],[-3183,1348],[-3137,1319],[-3135,1318],[-3040,1259],[-3017,1245],[-3007,1238],[-2997,1231],[-2942,1188],[-2829,1102],[-2820,1095],[-2819,1094],[-2808,1085],[-2766,1052],[-2753,1043],[-2752,1042],[-2742,1035],[-2727,1023],[-2715,1014],[-2701,1003],[-2682,989],[-2667,977],[-2660,972],[-2657,970],[-2580,915],[-2579,914],[-2576,913],[-2532,881],[-2500,858],[-2477,842],[-2476,842],[-2464,833],[-2463,832],[-2458,829],[-2430,808],[-2411,793],[-2385,773],[-2368,760],[-2347,743],[-2327,728],[-2306,712],[-2290,700],[-2284,695],[-2276,689],[-2269,682],[-2261,676],[-2252,668],[-2246,663],[-2238,656],[-2234,653],[-2230,651],[-2220,643],[-2206,633],[-2198,627],[-2190,621],[-2174,609],[-2134,578],[-2116,563],[-2095,547],[-2051,512],[-2025,491],[-2009,477],[-1995,463],[-1968,437],[-1910,382],[-1896,368],[-1885,355],[-1844,306],[-1800,255],[-1788,241],[-1749,195],[-1748,194],[-1707,145],[-1684,119],[-1654,84],[-1650,80],[-1626,52],[-1622,46],[-1619,43],[-1609,32],[-1601,23],[-1581,-1],[-1563,-22],[-1553,-34],[-1549,-38],[-1537,-53],[-1535,-55],[-1515,-77],[-1510,-83],[-1475,-124],[-1472,-127],[-1467,-132],[-1462,-136],[-1456,-140],[-1452,-143],[-1446,-146],[-1442,-148],[-1436,-150],[-1432,-152],[-1427,-153],[-1384,-168],[-1381,-169],[-1357,-177],[-1345,-181],[-1342,-182],[-1317,-191],[-1279,-204],[-1152,-247],[-1151,-247],[-1141,-250],[-1139,-251],[-1127,-255],[-1120,-258],[-1103,-264],[-1100,-265],[-1036,-287],[-1031,-289],[-1006,-296],[-1e3,-298],[-997,-299],[-994,-300],[-983,-303],[-921,-324],[-916,-326],[-802,-364],[-794,-366],[-787,-369],[-780,-370],[-774,-371],[-767,-372],[-761,-373],[-754,-373],[-749,-374],[-745,-374],[-740,-374],[-734,-373],[-730,-373],[-724,-372],[-719,-372],[-713,-370],[-707,-369],[-702,-368],[-696,-367],[-690,-365],[-684,-363],[-679,-361],[-673,-358],[-668,-356],[-663,-352],[-657,-349],[-652,-345],[-632,-330],[-628,-327],[-600,-305],[-545,-262],[-536,-255],[-509,-234],[-499,-226],[-494,-222],[-488,-217],[-482,-211],[-467,-196],[-460,-189],[-452,-183],[-445,-177],[-371,-119],[-353,-105],[-335,-91],[-327,-85],[-308,-72],[-300,-66],[-293,-61],[-287,-56],[-167,47],[-162,52],[-62,137],[-57,141],[-52,145],[-44,150],[-36,155],[-28,160],[-20,164],[-9,168],[-1,171],[7,174],[17,177],[25,179],[34,181],[133,197],[348,230],[353,231],[358,232],[490,252],[491,252],[736,293],[993,334],[1e3,335],[1005,336],[1011,337],[1017,339],[1023,341],[1029,343],[1034,345],[1040,347],[1045,350],[1051,353],[1057,356],[1062,360],[1068,364],[1073,368],[1078,372],[1084,378],[1228,508],[1236,514],[1238,515],[1243,520],[1247,523],[1294,566],[1316,585],[1340,607],[1342,609],[1365,630],[1367,632],[1370,635],[1373,638],[1376,640],[1397,660],[1402,664],[1427,686],[1434,692],[1543,791],[1549,796],[1553,800],[1557,803],[1580,822],[1585,827],[1614,851],[1618,854],[1621,858],[1625,861],[1630,865],[1633,868],[1650,884],[1657,891],[1718,947],[1723,952],[1769,993],[1843,1060],[1847,1064],[1850,1066],[1852,1068],[1862,1078],[1874,1088],[1876,1090],[1880,1093],[1884,1097],[1898,1110],[1941,1148],[1974,1179],[1981,1186],[1985,1190],[2020,1221],[2034,1233],[2038,1237],[2042,1241],[2047,1245],[2051,1248],[2057,1253],[2064,1259],[2067,1262],[2068,1263],[2073,1267],[2089,1282],[2093,1286],[2098,1290],[2103,1294],[2109,1298],[2143,1326],[2224,1391],[2303,1455],[2308,1459],[2311,1462],[2317,1467],[2327,1475],[2334,1480],[2335,1481],[2336,1481],[2341,1485],[2343,1486],[2344,1488],[2491,1606],[2497,1611],[2499,1613],[2501,1614],[2505,1616],[2508,1618],[2510,1619],[2512,1620],[2514,1622],[2517,1624],[2519,1625],[2521,1625],[2524,1626],[2526,1627],[2529,1628],[2531,1629],[2534,1629],[2536,1630],[2539,1630],[2553,1633],[2557,1634],[2560,1634],[2564,1635],[2567,1637],[2571,1638],[2574,1639],[2577,1641],[2580,1642],[2583,1644],[2586,1645],[2588,1647],[2591,1649],[2593,1650],[2594,1652],[2597,1653],[2599,1655],[2601,1657],[2603,1659],[2604,1661],[2608,1665],[2611,1669],[2614,1672],[2627,1688],[2629,1689],[2632,1693],[2643,1705],[2645,1707],[2648,1711],[2666,1730],[2667,1732],[2669,1734],[2671,1736],[2673,1738],[2675,1741],[2677,1743],[2679,1745],[2681,1747],[2687,1756],[2693,1763],[2695,1766],[2697,1769],[2700,1772],[2702,1774],[2704,1777],[2711,1784],[2736,1811],[2741,1815],[2743,1817],[2745,1819],[2748,1821],[2750,1823],[2752,1825],[2776,1845],[2780,1848],[2784,1851],[2799,1863],[2807,1870],[2817,1878],[2819,1880],[2821,1882],[2822,1883],[2824,1885],[2829,1888],[2840,1897],[2842,1898],[2845,1901],[2851,1906],[2860,1913],[2913,1957],[2916,1959],[2925,1967],[2933,1974],[2935,1975],[2936,1976],[2938,1977],[2939,1978],[2941,1979],[2943,1980],[2945,1981],[2947,1982],[2950,1983],[2954,1984],[2958,1986],[2966,1988],[2970,1990],[3328,2108],[3336,2110],[3342,2111],[3346,2112],[3350,2113],[3354,2114],[3364,2115],[3373,2116],[3376,2116],[3379,2116],[3382,2116],[3385,2115],[3389,2114],[3394,2113],[3399,2111],[3402,2110],[3406,2107],[3411,2105],[3415,2102],[3417,2101],[3421,2099],[3434,2093],[3439,2091],[3443,2089],[3447,2087],[3451,2086],[3455,2085],[3460,2083],[3471,2080],[3487,2075],[3492,2073],[3525,2063],[3530,2061],[3534,2060],[3540,2058],[3544,2057],[3548,2055],[3551,2054],[3553,2053],[3559,2050],[3566,2046],[3579,2040],[3582,2038],[3606,2027],[3607,2027],[3607,2028]],src:["jinzhou-shenyang"]},{code:"Z368",stops:[["\u94C1\u5CAD","Tieling",1039,1039,0],["\u6C88\u9633\u5317","Shenyang North",1081,1081,241]],path:[[6980,-3232],[6975,-3233],[6959,-3177],[6958,-3172],[6956,-3167],[6953,-3159],[6947,-3144],[6947,-3143],[6941,-3126],[6939,-3121],[6937,-3117],[6934,-3112],[6932,-3108],[6929,-3104],[6927,-3100],[6923,-3095],[6920,-3091],[6916,-3088],[6912,-3084],[6909,-3081],[6904,-3077],[6859,-3045],[6804,-3006],[6749,-2968],[6695,-2930],[6567,-2840],[6441,-2749],[6423,-2737],[6406,-2723],[6390,-2706],[6357,-2665],[6281,-2567],[6108,-2345],[6100,-2336],[6049,-2270],[6033,-2249],[6031,-2246],[6012,-2221],[6007,-2216],[6003,-2210],[5987,-2190],[5982,-2183],[5971,-2170],[5940,-2130],[5932,-2120],[5924,-2111],[5905,-2093],[5896,-2084],[5877,-2068],[5759,-1968],[5734,-1947],[5635,-1863],[5603,-1836],[5601,-1834],[5485,-1736],[5269,-1551],[5254,-1539],[5155,-1466],[5015,-1362],[5005,-1355],[4819,-1219],[4802,-1205],[4510,-965],[4500,-955],[4486,-939],[4480,-931],[4440,-884],[4423,-865],[4410,-851],[4400,-842],[4390,-834],[4379,-826],[4363,-816],[4348,-807],[4339,-800],[4320,-785],[4302,-766],[4295,-756],[4288,-744],[4281,-730],[4277,-721],[4273,-707],[4270,-689],[4268,-676],[4265,-648],[4265,-645],[4265,-640],[4246,-437],[4245,-431],[4241,-388],[4240,-370],[4239,-357],[4239,-345],[4240,-330],[4242,-308],[4247,-264],[4256,-174],[4256,-170],[4259,-142],[4269,-44],[4272,-14],[4277,36],[4279,55],[4278,70],[4277,85],[4268,151],[4268,153],[4262,190],[4261,198],[4259,214],[4254,246],[4252,265],[4250,283],[4250,286],[4240,419],[4240,423],[4233,521],[4232,529],[4232,531],[4229,559],[4229,563],[4228,567],[4228,569],[4227,573],[4227,575],[4227,578],[4226,582],[4226,584],[4225,587],[4224,591],[4223,594],[4216,623],[4207,658],[4206,661],[4201,683],[4199,690],[4196,704],[4196,707],[4195,709],[4195,710],[4193,716],[4192,719],[4187,732],[4184,737],[4172,767],[4170,772],[4162,792],[4138,850],[4125,880],[4105,928],[4104,931],[4058,1040],[4008,1160],[4004,1170],[3995,1188],[3987,1204],[3983,1212],[3979,1220],[3976,1228],[3972,1244],[3966,1269],[3964,1281],[3960,1303],[3952,1394],[3951,1404],[3950,1418],[3947,1458],[3947,1461],[3942,1513],[3939,1544],[3937,1562],[3936,1571],[3932,1587],[3926,1616],[3925,1620],[3913,1674],[3911,1679],[3910,1682],[3910,1685],[3887,1783],[3887,1785],[3883,1800],[3882,1805],[3880,1811],[3878,1817],[3876,1824],[3874,1829],[3872,1834],[3870,1838],[3868,1842],[3866,1846],[3844,1882],[3836,1896],[3830,1906],[3829,1908],[3827,1911],[3825,1913],[3819,1920],[3814,1926],[3809,1931],[3801,1938],[3797,1941],[3793,1943],[3789,1945],[3765,1960],[3762,1962],[3759,1963],[3757,1964],[3755,1965],[3753,1966],[3751,1967],[3750,1967],[3748,1968],[3745,1968],[3729,1972],[3727,1973],[3725,1973],[3723,1974],[3721,1974],[3719,1975],[3716,1977],[3714,1978],[3712,1979],[3706,1983],[3701,1986],[3697,1988],[3695,1989],[3690,1992],[3686,1994],[3681,1996],[3677,1998],[3675,1999],[3669,2001],[3663,2003],[3658,2005],[3646,2010],[3639,2012],[3632,2015],[3626,2018],[3624,2019],[3607,2027],[3607,2028]],src:["tieling-shenyang"]}],{"dalian-gaizhou":"2026-12-17","shenyang-liaoyang":"2026-12-17","nanfen-dandong":"2026-12-17","shenyang-wafangdian":"2026-12-17","taian-shenyang":"2026-12-17","jinzhou-panjin":"2026-12-17","tieling-shenyang":"2026-12-17","yingkou-shenyang":"2026-12-17","panjin-shenyang":"2026-12-17","dalian-liaoyang":"2026-12-17","wafangdian-dalian":"2026-12-17","shenyang-tieling":"2026-12-17","jinzhou-liaozhong":"2026-12-17","anshan-shenyang":"2026-12-17","jinzhou-shenyang":"2026-12-17","dalian-bayuquan":"2026-12-17","dandong-benxi":"2026-12-17","liaozhong-jinzhou":"2026-12-17","shenyang-yingkou":"2026-12-17","shenyang-jinzhou":"2026-12-17","liaoyang-shenyang":"2026-12-17","shenyang-benxi":"2026-12-17","shenyang-nanfen":"2026-12-17","dalian-yingkou":"2026-12-17","benxi-dandong":"2026-12-17","shenyang-dalian":"2026-12-17","yingkou-dalian":"2026-12-17","benxi-shenyang":"2026-12-17","dalian-anshan":"2026-12-17","bayuquan-shenyang":"2026-12-17","dalian-haicheng":"2026-12-17","liaozhong-shenyang":"2026-12-17","haicheng-shenyang":"2026-12-17","liaoyang-dalian":"2026-12-17","shenyang-liaozhong":"2026-12-17","gaizhou-shenyang":"2026-12-17","jinzhou-taian":"2026-12-17"}];var w4={SHE:["\u6C88\u9633\u6843\u4ED9","Shenyang Taoxian",123.483,41.64],DLC:["\u5927\u8FDE\u5468\u6C34\u5B50","Dalian Zhoushuizi",121.539,38.966],PVG:["\u4E0A\u6D77\u6D66\u4E1C","Shanghai Pudong",121.805,31.145],PEK:["\u5317\u4EAC\u9996\u90FD","Beijing Capital",116.59,40.08],CAN:["\u5E7F\u5DDE\u767D\u4E91","Guangzhou Baiyun",113.3,23.39],TFU:["\u6210\u90FD\u5929\u5E9C","Chengdu Tianfu",104.44,30.31],AS:["\u978D\u5C71","Anshan",122.99,41.1],YK:["\u8425\u53E3","Yingkou",122.24,40.65],DL:["\u5927\u8FDE","Dalian",121.62,38.92],YT:["\u70DF\u53F0","Yantai",121.39,37.5],QD:["\u9752\u5C9B","Qingdao",120.39,36.06],YC:["\u76D0\u57CE","Yancheng",120.16,33.35],JZ:["\u9526\u5DDE","Jinzhou",121.13,41.1],QH:["\u79E6\u7687\u5C9B","Qinhuangdao",119.6,39.93],TS:["\u5510\u5C71","Tangshan",118.18,39.63],TJ:["\u5929\u6D25","Tianjin",117.21,39.12],JN:["\u6D4E\u5357","Jinan",117,36.66],ZZ:["\u90D1\u5DDE","Zhengzhou",113.62,34.75],XA:["\u897F\u5B89","Xi\u2019an",108.95,34.26],WH:["\u6B66\u6C49","Wuhan",114.3,30.59],CS:["\u957F\u6C99","Changsha",112.95,28.23],XZ:["\u5F90\u5DDE","Xuzhou",117.2,34.2],PJ:["\u76D8\u9526","Panjin",122.07,41.12],BH:["\u6E24\u6D77","Bohai Sea",120.33,39.2]},Zt=_d[0];for(let[i,e,t,n,r]of[["CZ6503","A320neo",480,635,"SHE AS YK DL YT QD YC PVG"],["CZ6301","A321neo",480,750,"SHE YK BH JN XZ WH CS CAN"],["CA1602","737-800",540,645,"SHE PJ JZ QH TS PEK"],["CZ6401","A321neo",495,750,"SHE PJ JZ QH TJ ZZ XA TFU"],["CA8953","737-800",470,595,"DLC YT QD YC PVG"],["CZ6321","A321neo",450,685,"DLC YT XZ WH CS CAN"],["CA8991","737-800",450,545,"DLC BH TS PEK"],["CA8925","737-800",445,655,"DLC BH JN ZZ XA TFU"]]){let a=r.split(" "),s=a.map(o=>w4[o]);Zt.push({code:i,type:e,air:!0,from:a[0],to:a.at(-1),path:s.map(([,,o,l])=>[(o-123)*8400,(42-l)*11100]),stops:s.map(([o,l],f)=>[o,l,f?n:t,f?n:t,f])})}function Ui(i){return(i>=86400?"+1 ":"")+[Math.floor(i/3600)%24,Math.floor(i/60)%60].map(e=>String(e).padStart(2,"0")).join(":")}var uc=i=>{try{return JSON.parse(localStorage.getItem("dep12."+i))||[]}catch{return[]}},Bi=new Set(uc("saves")),Zs=uc("recent"),dc=uc("queries");function hc(i,e){try{localStorage.setItem("dep12."+i,JSON.stringify(e))}catch{}}function pc(i,e,t){if(!e)return;let n=i.indexOf(e);n>=0&&i.splice(n,1),i.unshift(e),i.length=Math.min(8,i.length),hc(t,i)}var sr=[["\u8FBD\u5357\u6D77\u5CB8","Liaoning coast"],["\u8FBD\u4E1C\u5C71\u8C37","Eastern valley"],["\u8FBD\u897F\u5E73\u539F","Western plain"],["\u57CE\u5E02\u8FD1\u90CA","City outskirts"],["\u4E91\u7AEF\u84DD\u8C03","Blue hour"]];for(let[i,e]of Zt.entries()){e.i=i,e.slow=e.code.startsWith("Z"),e.type??=e.slow?"25T":e.code.startsWith("G")?"CR400BF":"CRH5A",e.zone=e.air?4:i<4?0:i<8?1:i<10?2:3,e.org=e.air?e.code.startsWith("CZ")?["\u4E2D\u56FD\u5357\u65B9\u822A\u7A7A","China Southern"]:["\u4E2D\u56FD\u56FD\u9645\u822A\u7A7A","Air China"]:["\u56FD\u94C1\u6C88\u9633\u5C40\u8F96\u533A","Shenyang railway region"];let t=0,n=e.path.map(([r,a],s)=>{if(s){let[o,l]=e.path[s-1];t+=Math.hypot(r-o,a-l)}return t});if(e.km=t/100,e.air){let r=Math.PI/180;e.km=e.path.reduce((a,[s,o],l)=>{if(!l)return a;let[f,c]=e.path[l-1];return a+12742*Math.asin(Math.sqrt(Math.sin((c-o)/22200*r)**2+Math.cos((42-o/11100)*r)*Math.cos((42-c/11100)*r)*Math.sin((s-f)/16800*r)**2))},0),e.ramp=Math.min(.31,Math.max(.1,1-e.km/((e.stops.at(-1)[2]-e.stops[0][2])/60)/810))}e.stops.forEach((r,a)=>{if(r[5]=n[r[4]]/t,e.air&&a&&a<e.stops.length-1){let s=e.ramp,o=r[5],l=f=>f<s/(2*(1-s))?Math.sqrt(2*s*(1-s)*f):f*(1-s)+s/2;r[2]=r[3]=Math.round(e.stops[0][2]/60+(e.stops.at(-1)[2]-e.stops[0][2]/60)*(o<=.5?l(o):1-l(1-o)))}r[2]*=60,r[3]*=60}),e.start=e.stops[0][2],e.duration=e.stops.at(-1)[2]-e.start,e.line=r=>e.stops[0][+r]+" \u2192 "+e.stops.at(-1)[+r],e.highlight=e.air?[.115,.066,.24,.107,.056,.039,.17,.06][i-16]:[.53,.29,.2,.42,.36,.6,.2,.72,.51,.36,.43,.13,.25,.73,.57,.56][i],e.air&&(e.highlight=e.highlight<e.ramp/(2*(1-e.ramp))?Math.sqrt(2*e.ramp*(1-e.ramp)*e.highlight):e.highlight*(1-e.ramp)+e.ramp/2),e.elapsed=e.highlight*e.duration}var Ie=Zt[location.hash==="#air"?16:0];function _1(i){Ie=Zt[i],pc(Zs,Ie.code,"recent"),yn.paused=!1,yn.rate=1,Ie.elapsed>=Ie.duration&&(Ie.elapsed=Ie.duration*Ie.highlight)}var yn={paused:!1,rate:1};function Sd(i,e,t){for(let n of Zt)e&&n===Ie?!t&&!yn.paused&&(n.elapsed=Math.min(n.duration,n.elapsed+i*yn.rate)):n.elapsed=(n.elapsed+i)%n.duration}function hn(i=Ie){let e=i.start+i.elapsed,t=i.stops,n=0;for(;n<t.length-1&&e>=t[n+1][2];)n++;let r=t[n],a=t[n+1]||r,s=Math.max(0,(e-r[3])/Math.max(1,a[2]-r[3])),o=i.slow?.018:i.type==="CRH5A"?.035:.08,l=Math.min(1,s/o,(1-s)/o)/(1-o),f=s<o?s*s/(2*o*(1-o)):s>1-o?1-(1-s)**2/(2*o*(1-o)):(s-o/2)/(1-o),c=r[5]+(a[5]-r[5])*f,u=l*i.km*3600*(a[5]-r[5])/Math.max(1,a[2]-r[3]);if(i.air){let d=i.elapsed/i.duration;o=i.ramp,c=d<o?d*d/(2*o*(1-o)):d>1-o?1-(1-d)**2/(2*o*(1-o)):(d-o/2)/(1-o),u=i.km*3600/i.duration*Math.min(1,d/o,(1-d)/o)/(1-o)}return{t:e,j:n,a:r,b:a,f:c,speed:Math.round(u),height:Math.round(1010*Math.min(1,c*6,(1-c)*6))*10,done:e>=t.at(-1)[2]}}var et={active:!1,wet:!1,elapsed:0,blend:0},Md=`
uniform sampler2D soft;
uniform float wet,late;
uniform vec2 resolution;
uniform float aboard;
vec3 dropsAt(vec2 uv,float cells,float speed){
 vec2 p=uv*cells;float lane=floor(p.x);p.y+=hash(vec2(lane,19.))*4.+t*speed*(.46+hash(vec2(lane,5.)));
 vec2 id=floor(p),q=fract(p)-.5;
 float k=hash(id+31.);float wobble=.13*sin(6.28*(q.y+.18)+k*43.);
 q.x+=.64*(hash(id)-.5)+wobble*.42;
 q.y+=.18*sin(t*.83+k*6.28);
 vec2 e=q*vec2(1.03+.55*max(q.y,0.),.79);
 float radius=mix(.022,.107,k*k);
 float body=1.-smoothstep(radius*.84,radius,length(e));
 float wake=(1.-smoothstep(.001,.014,abs(q.x)))*smoothstep(0.,.055,q.y)*(1.-smoothstep(.1,.48,q.y))*step(.64,k);
 return vec3(e/radius*body,body+wake*.32);
}
vec3 wetLens(vec2 uv,vec3 L,float dist){
 vec2 q=uv*vec2(resolution.x/resolution.y,1.);
 vec3 d=dropsAt(q,10.,.136)+dropsAt(q+vec2(14.31,3.),19.,.048)+dropsAt(q+4.7,43.,.013);
 vec2 delta=d.xy;
 vec2 bend=uv+delta*vec2(.012,.022);
 vec3 blurred=vec3(0.);float weight=0.;
 for(int j=0;j<9;j++){
 float a=float(j)*2.39996;
 vec2 off=vec2(cos(a),sin(a))*sqrt(float(j)+.5)*2.26/resolution;
 vec3 pixel=texture2D(soft,uv+off).rgb;
 float w=1.+6.*pow(max(pixel.r,pixel.b),3.);
 blurred+=pixel*w;weight+=w;
 }
 vec3 bokeh=blurred/weight;
 vec3 refractC=texture2D(src,bend).rgb;
 float border=length(delta);
 float spark=pow(max(0.,dot(delta,vec2(-.48,.87))),4.);
 vec3 air=mix(L,bokeh,.23-.16*(1.-smoothstep(0.,.9,dist*.012)))+vec3(.001,.003,.005);
 vec3 bead=mix(air,refractC,min(d.z,1.))*(1.-border*.20)+vec3(.8,.92,1.)*(spark*.84+.25*pow(max(0.,delta.y*-.95),6.));
 return bead;
}
`;function bd(i,e,t,n){let r=(f,c)=>e?c:f,a=document.createElement("button");a.className="shutter glass",a.title=r("\u7A97\u8FB9\u7559\u5F71 \xB7 P","Window postcard \xB7 P"),a.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 6h4l2-3h4l2 3h4q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2Z"/><circle cx="12" cy="13" r="4"/></svg>'+r("\u7A97\u8FB9\u7559\u5F71","Postcard"),i.append(a);let s;function o(){if(s||!i.classList.contains("aboard"))return;let f=hn(),c="T "+[Math.floor(f.t/3600),Math.floor(f.t/60)%60,Math.floor(f.t%60)].map(U=>String(U).padStart(2,"0")).join(":")+" \xB7 "+r("\u56DE\u653E","Replay"),u=Ie.code,d=Ie.line(e),h=!n&&et.active&&et.wet,g=f.a[+e]+" \xB7 "+sr[Ie.zone][+e]+" \xB7 "+r("\u6A21\u62DF","Sim."),x=n?r("\u5929\u8FB9\u8FD8\u7559\u7740\u4E00\u7EBF\u6A58\u8272\u3002","A ribbon of amber at the edge of night."):h?r("\u96E8\u843D\u5728\u7A97\u4E0A\uFF0C\u706F\u706B\u843D\u8FDB\u6CB3\u91CC\u3002","Rain on the glass, lights on the river."):r("\u5C71\u4E00\u7A0B\uFF0C\u6C34\u4E00\u7A0B\uFF0C\u4ECA\u591C\u5411\u6D77\u800C\u884C\u3002","Past the hills and rivers, on to the sea."),m=i.querySelectorAll("canvas")[1],p=document.createElement("canvas");t.invalidate(),t.draw(0);let _=p.width=m.width,w=p.height=m.height;p.getContext("2d").drawImage(m,0,0);let y=s=document.createElement("dialog");y.className="print9",y.innerHTML='<div class="printHead"><b>'+r("\u7A97\u8FB9\u7559\u5F71","Window postcard")+"</b><small>"+_+" \xD7 "+w+' \xB7 PNG</small><button class="dismiss" aria-label="'+r("\u5173\u95ED","Close")+'">\xD7</button></div><canvas></canvas><div class="printTools"><input maxlength="42" aria-label="'+r("\u4FEE\u6539\u5BC4\u8BED","Edit message")+'"><button class="original">'+r("\u4FDD\u5B58\u539F\u56FE","Save original")+'</button><button class="save">'+r("\u4FDD\u5B58\u660E\u4FE1\u7247","Save postcard")+'</button></div><small role="status"></small>',document.body.append(y);let P=U=>y.querySelector(U),C=P("input"),v=P("canvas"),S=v.getContext("2d");C.value=x;let z=Math.min(_/1300,w/720),T=48*z;v.width=_,v.height=w;function D(){S.drawImage(p,0,0);let U=S.createLinearGradient(0,w-245*z,0,w);U.addColorStop(0,"#02091300"),U.addColorStop(.65,"#020913bb"),U.addColorStop(1,"#020913f5"),S.fillStyle=U,S.fillRect(0,0,_,w),S.save(),S.translate(T,w-T),S.scale(z,z);let L=(_-2*T)/z;S.fillStyle="#ffd79b",S.font="500 17px Helvetica Neue, sans-serif",S.fillText((n?"\u2708   ":"\u25C6   ")+u+"    /    "+d,0,-61,L*.64),S.font="30px Songti SC,STSong,Georgia,serif",S.fillStyle="#fffaf2",S.fillText(C.value.trim()||d,0,-11,L*.67),S.textAlign="right",S.font="17px Helvetica Neue, sans-serif",S.fillStyle="#e0ebfe",S.fillText(g,L,-37,L*.3),S.font="15px Menlo,monospace",S.fillStyle="#adbed5",S.fillText(c+"  UTC+8",L,-9,L*.3),S.restore()}function N(U){(U?p:v).toBlob(b=>{if(!b){P("[role=status]").textContent=r("\u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5","Export failed. Try again.");return}let I=document.createElement("a"),E=URL.createObjectURL(b);I.href=E,I.download=u+"-"+c.replace(/[^0-9]/g,"")+(U?"-view":"-postcard")+".png",I.click(),setTimeout(()=>URL.revokeObjectURL(E),6e4),P("[role=status]").textContent=r("\u5DF2\u751F\u6210 ","Created ")+I.download},"image/png")}C.oninput=D,P(".save").onclick=()=>N(!1),P(".original").onclick=()=>N(!0),P(".dismiss").onclick=()=>y.close(),y.onclick=U=>{U.target===y&&y.close()},y.onclose=()=>{y.remove(),s=null,p.width=v.width=0},D(),y.showModal(),P(".save").focus()}let l=f=>{if(s){f.stopImmediatePropagation(),f.key==="Escape"&&!f.isComposing&&(f.preventDefault(),s.close());return}f.code==="KeyP"&&!f.repeat&&!f.metaKey&&!f.ctrlKey&&!f.altKey&&i.classList.contains("aboard")&&(f.preventDefault(),o())};return a.onclick=o,window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("keydown",l,!0),s?.close()}}var wd=`\u5373\u5C06\u51FA\u53D1 \xB7 DEPARTURES\u3000/\u3000V12\u30002026-12-16
\u94C1\u8DEF\u6309\u643A\u7A0B 2026-12-17 \u8F66\u6B21\u533A\u95F4\u516C\u5F00\u65F6\u523B\u4EA4\u53C9\u6574\u7406\uFF0C\u4EC5\u5C55\u793A\u5DF2\u9009\u7AD9\u70B9\u3002\u666E\u901F\u5C55\u793A\u8FBD\u5B81\u9009\u6BB5\u3002\u822A\u7A7A\u91C7\u7528 FlightConnections \u540C\u822A\u7EBF\u975E\u6307\u5B9A\u65E5\u671F\u7684\u73ED\u8868\u6837\u672C\uFF0C\u673A\u578B\u4E3A\u53C2\u8003\uFF0C\u9014\u7ECF\u57CE\u5E02\u4E3A\u827A\u672F\u5316\u822A\u8FF9\u3002\u65F6\u523B\u8868\u53EF\u53D8\uFF0C\u4E0D\u7528\u4E8E\u51FA\u884C\u3002
\u5730\u56FE\u7EBF\u8DEF\u662F\u57FA\u4E8E OSM \u94C1\u8DEF\u7F51\u7684\u8DEF\u5F84\u63A8\u7B97\uFF0C\u91CC\u7A0B\u4E3A\u6295\u5F71\u8DEF\u5F84\u4F30\u7B97\uFF0C\u4E0D\u662F\u94C1\u8DEF\u8425\u4E1A\u91CC\u7A0B\u3002\u90E8\u5206\u56FE\u9274\u53C2\u6570\u968F\u5177\u4F53\u914D\u7F6E\u800C\u53D8\u5316\u3002

G8069 \xB7 \u5927\u8FDE\u531719:39 \u2192 \u8425\u53E3\u4E1C20:28/20:30 \u2192 \u978D\u5C71\u897F20:50/20:52 \u2192 \u8FBD\u963321:03/21:05 \u2192 \u6C88\u9633\u531721:31
https://trains.ctrip.com/trainbooking/anshan-shenyang/
https://trains.ctrip.com/trainbooking/dalian-anshan/
https://trains.ctrip.com/trainbooking/dalian-liaoyang/
https://trains.ctrip.com/trainbooking/dalian-yingkou/
https://trains.ctrip.com/trainbooking/liaoyang-shenyang/
https://trains.ctrip.com/trainbooking/yingkou-shenyang/

G8102 \xB7 \u6C88\u963306:50 \u2192 \u8425\u53E3\u4E1C07:32/07:34 \u2192 \u5927\u8FDE\u531708:22
https://trains.ctrip.com/trainbooking/shenyang-dalian/
https://trains.ctrip.com/trainbooking/shenyang-yingkou/
https://trains.ctrip.com/trainbooking/yingkou-dalian/

G8064 \xB7 \u6C88\u963315:27 \u2192 \u8FBD\u963315:49/15:51 \u2192 \u74E6\u623F\u5E97\u897F16:42/16:44 \u2192 \u5927\u8FDE\u531717:08
https://trains.ctrip.com/trainbooking/liaoyang-dalian/
https://trains.ctrip.com/trainbooking/shenyang-dalian/
https://trains.ctrip.com/trainbooking/shenyang-liaoyang/
https://trains.ctrip.com/trainbooking/shenyang-wafangdian/
https://trains.ctrip.com/trainbooking/wafangdian-dalian/

G8063 \xB7 \u5927\u8FDE\u531712:15 \u2192 \u9C85\u9C7C\u570812:52/12:54 \u2192 \u76D6\u5DDE\u897F13:05/13:07 \u2192 \u6D77\u57CE\u897F13:26/13:28 \u2192 \u6C88\u963314:04
https://trains.ctrip.com/trainbooking/bayuquan-shenyang/
https://trains.ctrip.com/trainbooking/dalian-bayuquan/
https://trains.ctrip.com/trainbooking/dalian-gaizhou/
https://trains.ctrip.com/trainbooking/dalian-haicheng/
https://trains.ctrip.com/trainbooking/gaizhou-shenyang/
https://trains.ctrip.com/trainbooking/haicheng-shenyang/

D7613 \xB7 \u6C88\u9633\u531708:34 \u2192 \u672C\u6EAA09:09/09:11 \u2192 \u5357\u82AC\u531709:21/09:23 \u2192 \u4E39\u4E1C10:06
https://trains.ctrip.com/trainbooking/benxi-dandong/
https://trains.ctrip.com/trainbooking/nanfen-dandong/
https://trains.ctrip.com/trainbooking/shenyang-benxi/
https://trains.ctrip.com/trainbooking/shenyang-nanfen/

D7631 \xB7 \u6C88\u963307:00 \u2192 \u672C\u6EAA07:31/07:33 \u2192 \u4E39\u4E1C08:28
https://trains.ctrip.com/trainbooking/benxi-dandong/
https://trains.ctrip.com/trainbooking/shenyang-benxi/

D7620 \xB7 \u4E39\u4E1C13:36 \u2192 \u672C\u6EAA14:19/14:21 \u2192 \u6C88\u963314:53
https://trains.ctrip.com/trainbooking/benxi-shenyang/
https://trains.ctrip.com/trainbooking/dandong-benxi/

D7638 \xB7 \u4E39\u4E1C20:14 \u2192 \u672C\u6EAA20:57/21:00 \u2192 \u6C88\u9633\u531721:36
https://trains.ctrip.com/trainbooking/benxi-shenyang/
https://trains.ctrip.com/trainbooking/dandong-benxi/

D8074 \xB7 \u6C88\u963316:35 \u2192 \u8FBD\u4E2D17:07/17:09 \u2192 \u9526\u5DDE\u531718:07
https://trains.ctrip.com/trainbooking/liaozhong-jinzhou/
https://trains.ctrip.com/trainbooking/shenyang-jinzhou/
https://trains.ctrip.com/trainbooking/shenyang-liaozhong/

D8073 \xB7 \u9526\u5DDE\u531707:59 \u2192 \u76D8\u9526\u531708:27/08:29 \u2192 \u53F0\u5B8908:51/08:53 \u2192 \u8FBD\u4E2D09:09/09:12 \u2192 \u6C88\u963309:48
https://trains.ctrip.com/trainbooking/jinzhou-liaozhong/
https://trains.ctrip.com/trainbooking/jinzhou-panjin/
https://trains.ctrip.com/trainbooking/jinzhou-shenyang/
https://trains.ctrip.com/trainbooking/jinzhou-taian/
https://trains.ctrip.com/trainbooking/liaozhong-shenyang/
https://trains.ctrip.com/trainbooking/panjin-shenyang/
https://trains.ctrip.com/trainbooking/taian-shenyang/

Z102 \xB7 \u94C1\u5CAD17:48 \u2192 \u6C88\u9633\u531718:31/18:45 \u2192 \u9526\u5DDE\u535720:23
https://trains.ctrip.com/trainbooking/shenyang-jinzhou/
https://trains.ctrip.com/trainbooking/tieling-shenyang/

Z518 \xB7 \u94C1\u5CAD17:59 \u2192 \u6C88\u9633\u531718:43/18:53 \u2192 \u9526\u5DDE\u535720:35
https://trains.ctrip.com/trainbooking/shenyang-jinzhou/
https://trains.ctrip.com/trainbooking/tieling-shenyang/

Z517 \xB7 \u9526\u5DDE\u535708:32 \u2192 \u6C88\u9633\u531710:26/10:35 \u2192 \u94C1\u5CAD11:13
https://trains.ctrip.com/trainbooking/jinzhou-shenyang/
https://trains.ctrip.com/trainbooking/shenyang-tieling/

Z174 \xB7 \u6C88\u9633\u531718:36 \u2192 \u9526\u5DDE\u535720:13
https://trains.ctrip.com/trainbooking/shenyang-jinzhou/

Z383 \xB7 \u9526\u5DDE\u535707:09 \u2192 \u6C88\u9633\u531709:05
https://trains.ctrip.com/trainbooking/jinzhou-shenyang/

Z368 \xB7 \u94C1\u5CAD17:19 \u2192 \u6C88\u9633\u531718:01
https://trains.ctrip.com/trainbooking/tieling-shenyang/

CZ6503 \xB7 \u6C88\u9633\u6843\u4ED908:00 \u2192 \u978D\u5C71(\u6A21\u62DF)08:24 \u2192 \u8425\u53E3(\u6A21\u62DF)08:35 \u2192 \u5927\u8FDE(\u6A21\u62DF)08:54 \u2192 \u70DF\u53F0(\u6A21\u62DF)09:07 \u2192 \u9752\u5C9B(\u6A21\u62DF)09:22 \u2192 \u76D0\u57CE(\u6A21\u62DF)09:47 \u2192 \u4E0A\u6D77\u6D66\u4E1C10:35
https://www.flightconnections.com/flights-from-she-to-pvg

CZ6301 \xB7 \u6C88\u9633\u6843\u4ED908:00 \u2192 \u8425\u53E3(\u6A21\u62DF)08:45 \u2192 \u6E24\u6D77(\u6A21\u62DF)09:11 \u2192 \u6D4E\u5357(\u6A21\u62DF)09:44 \u2192 \u5F90\u5DDE(\u6A21\u62DF)10:05 \u2192 \u6B66\u6C49(\u6A21\u62DF)10:43 \u2192 \u957F\u6C99(\u6A21\u62DF)11:05 \u2192 \u5E7F\u5DDE\u767D\u4E9112:30
https://www.flightconnections.com/flights-from-she-to-can

CA1602 \xB7 \u6C88\u9633\u6843\u4ED909:00 \u2192 \u76D8\u9526(\u6A21\u62DF)09:31 \u2192 \u9526\u5DDE(\u6A21\u62DF)09:39 \u2192 \u79E6\u7687\u5C9B(\u6A21\u62DF)09:59 \u2192 \u5510\u5C71(\u6A21\u62DF)10:13 \u2192 \u5317\u4EAC\u9996\u90FD10:45
https://www.flightconnections.com/flights-from-she-to-pek

CZ6401 \xB7 \u6C88\u9633\u6843\u4ED908:15 \u2192 \u76D8\u9526(\u6A21\u62DF)08:56 \u2192 \u9526\u5DDE(\u6A21\u62DF)09:07 \u2192 \u79E6\u7687\u5C9B(\u6A21\u62DF)09:26 \u2192 \u5929\u6D25(\u6A21\u62DF)09:45 \u2192 \u90D1\u5DDE(\u6A21\u62DF)10:31 \u2192 \u897F\u5B89(\u6A21\u62DF)11:03 \u2192 \u6210\u90FD\u5929\u5E9C12:30
https://www.flightconnections.com/flights-from-she-to-tfu

CA8953 \xB7 \u5927\u8FDE\u5468\u6C34\u5B5007:50 \u2192 \u70DF\u53F0(\u6A21\u62DF)08:24 \u2192 \u9752\u5C9B(\u6A21\u62DF)08:41 \u2192 \u76D0\u57CE(\u6A21\u62DF)09:09 \u2192 \u4E0A\u6D77\u6D66\u4E1C09:55
https://www.flightconnections.com/flights-from-dlc-to-pvg

CZ6321 \xB7 \u5927\u8FDE\u5468\u6C34\u5B5007:30 \u2192 \u70DF\u53F0(\u6A21\u62DF)08:14 \u2192 \u5F90\u5DDE(\u6A21\u62DF)09:02 \u2192 \u6B66\u6C49(\u6A21\u62DF)09:41 \u2192 \u957F\u6C99(\u6A21\u62DF)10:04 \u2192 \u5E7F\u5DDE\u767D\u4E9111:25
https://www.flightconnections.com/flights-from-dlc-to-can

CA8991 \xB7 \u5927\u8FDE\u5468\u6C34\u5B5007:30 \u2192 \u6E24\u6D77(\u6A21\u62DF)08:01 \u2192 \u5510\u5C71(\u6A21\u62DF)08:29 \u2192 \u5317\u4EAC\u9996\u90FD09:05
https://www.flightconnections.com/flights-from-dlc-to-pek

CA8925 \xB7 \u5927\u8FDE\u5468\u6C34\u5B5007:25 \u2192 \u6E24\u6D77(\u6A21\u62DF)07:58 \u2192 \u6D4E\u5357(\u6A21\u62DF)08:37 \u2192 \u90D1\u5DDE(\u6A21\u62DF)09:05 \u2192 \u897F\u5B89(\u6A21\u62DF)09:37 \u2192 \u6210\u90FD\u5929\u5E9C10:55
https://www.flightconnections.com/flights-from-dlc-to-tfu

\u8F7D\u5177\u53C2\u8003\u8D44\u6599
https://www.aircraft.airbus.com/en/aircraft/a320-family/a321neo
https://www.aircraft.airbus.com/en/aircraft/a320-family/a320neo
https://www.boeing.com/commercial/737ng
https://www.crrcgc.cc/cccl/2017-11/08/article_A8461F9984FC41E2A8B0081F35192574.html
https://www.crrcgc.cc/crrcgc/2026-05/09/article_2026050913223522162.html
https://www.crrcgc.cc/crrcgc/2026-05/09/article_2026050916470529267.html

Earth Night Map and Earth Clouds \xB7 Solar System Scope \xB7 CC BY 4.0
https://www.solarsystemscope.com/textures/
https://creativecommons.org/licenses/by/4.0/
Eastern hemisphere excerpts compressed, color-graded, reprojected and animated with procedural lighting.
Terrain from Mapzen Terrain Tiles \xB7 AWS Open Data, Terrarium z6. Elevation processed into a relief texture.
\xA9 OpenStreetMap contributors \xB7 ODbL 1.0
https://www.openstreetmap.org/copyright
https://opendatacommons.org/licenses/odbl/1-0/
\u8FBD\u5B81\u63D0\u53D6\u81EA https://download.geofabrik.de/asia/china/liaoning.html
\u9646\u5730\u8F6E\u5ED3\u6765\u81EA Natural Earth\uFF0C\u516C\u5171\u9886\u57DF\u3002https://www.naturalearthdata.com/
\u9AD8\u7A0B\u6765\u6E90\u4E3A Mapzen Terrain Tiles\uFF08Terrarium\uFF0Cz8\uFF09\uFF0C\u901A\u8FC7 AWS Open Data \u53D6\u5F97\u3002\u6570\u636E\u5305\u542B SRTM\u3001GMTED\u3001ETOPO1 \u7B49\u6765\u6E90\uFF0C\u5DF2\u91CD\u6295\u5F71\u53CA\u5904\u7406\u5761\u9762\u660E\u6697\u3002
https://registry.opendata.aws/terrain-tiles/
https://github.com/tilezen/joerd/blob/master/docs/attribution.md

V11 \u65B0\u589E\u5730\u5F62\u6570\u636E\u6765\u81EA\u540C\u4E00 Mapzen Terrain Tiles / AWS Terrarium \u6570\u636E\u96C6\u3002
z10 \u5171 396 \u5757\uFF0Cx 850\u2013871\u3001y 376\u2013393\u3002z12 \u5171 256 \u5757\uFF0Cx 3446\u20133461\u3001y 1522\u20131537\u3002
\u9AD8\u7A0B\u7ECF\u91CF\u5316\u3001\u5761\u5411\u9634\u5F71\u8BA1\u7B97\u3001\u5C40\u90E8\u8D77\u4F0F\u5408\u6210\u548C WebP \u538B\u7F29\u3002\u6309\u89C6\u53E3\u6DF7\u5408\u5206\u8FA8\u7387\uFF0C\u5C40\u90E8\u7EB9\u7406\u4E3A\u7A0B\u5E8F\u5316\u89C6\u89C9\u589E\u5F3A\u3002

\u5B9E\u5F55\u53D6\u81EA\u5176\u4ED6\u884C\u7A0B\uFF0C\u975E\u6F14\u793A\u73ED\u6B21\u7684\u5B98\u65B9\u64AD\u62A5\u3002\u7F51\u9875\u4F7F\u7528 Freesound \u7684 MP3 \u9884\u89C8\u5E76\u5728\u64AD\u653E\u65F6\u6EE4\u6CE2\u548C\u8C03\u8282\u97F3\u91CF\u3002
Air China recordings by fkunze, CC BY 4.0 https://creativecommons.org/licenses/by/4.0/
ChinaAirBejingChinese.mp3 https://freesound.org/people/fkunze/sounds/203166/
ChinaAirBejingEng.mp3 https://freesound.org/people/fkunze/sounds/203165/
High Speed Train Cabin, China by mycompasstv https://freesound.org/people/mycompasstv/sounds/474615/
Fast Train - Nanjing to Shanghai Intercity by timsc https://freesound.org/people/timsc/sounds/187247/
Both train recordings CC0 1.0 https://creativecommons.org/publicdomain/zero/1.0/
`;var mc={airzh:"203166_3793224-lq.mp3",airen:"203165.mp3",railzh:"474615.mp3",railen:"187247.mp3"},La=[1,1,1],Tt,Ra,or,lr,S1,yc,Oi,Lr=!1,Da=!1,M1=!1,gc=!1,cr=!1,xc=.34,Ir=!1,vc,Js,fr=(i,e)=>{let t=Tt.createGain();return t.gain.value=i,t.connect(e),t};function Rr(i,e,t){let n=Tt.createOscillator();return n.frequency.value=i,n.connect(fr(e,t)),n.start(),n}function A4(){Tt=new AudioContext;let i=Tt.createDynamicsCompressor();i.threshold.value=-14,i.connect(Tt.destination),Ra=fr(0,i),or=fr(0,Ra),lr=fr(0,Ra),S1=fr(0,Ra),yc=fr(1,Ra);let e=Tt.createBuffer(2,Tt.sampleRate*9,Tt.sampleRate);for(let s=0;s<2;s++){let o=e.getChannelData(s);for(let l=0;l<o.length;l++)o[l]=2*Math.random()-1}function t(s,o,l,f){let c=Tt.createBufferSource(),u=Tt.createBiquadFilter();c.buffer=e,c.loop=!0,u.type="bandpass",u.frequency.value=s,u.Q.value=o,c.connect(u);let d=fr(l,f);return u.connect(d),c.start(0,Math.random()*8),d}t(78,.91,2,or),t(360,.85,.34,or),t(1400,.63,.063,or),Rr(56,.044,or),Rr(110,.009,or);let n=t(125,.66,1.9,lr);Rr(.106,.23,n.gain),t(575,.62,.34,lr),t(2400,.68,.033,lr),Rr(89,.027,lr),Rr(90.2,.014,lr),Rr(183,.006,lr);let r=t(2260,.68,.18,S1);Rr(.14,.029,r.gain),t(720,.75,.35,S1);let a=Tt.createBuffer(2,Math.ceil(Tt.sampleRate*4.84),Tt.sampleRate);for(let s=0;s<2;s++){let o=a.getChannelData(s);for(let l=0;l<8;l++)for(let f of[0,.127]){let c=Math.floor((l*.605+f+.004*s)*Tt.sampleRate);for(let u=0;u<Tt.sampleRate*.22;u++){let d=u/Tt.sampleRate;o[c+u]+=(.7+.15*Math.cos(l*5))*(1-Math.exp(-d*1100))*Math.exp(-d*27)*(.19*Math.sin(477*d)+.075*Math.sin(1111*d)+.057*(Math.random()-.5))}}}Js=Tt.createBufferSource(),Js.buffer=a,Js.loop=!0,Js.connect(or),Js.start()}function Ks(i,e,t=.25){i.gain.setTargetAtTime(e,Tt.currentTime,t)}function Pr(){Tt&&(Ks(Ra,Lr&&!cr?xc:0,.075),Ks(or,Da?0:La[0]),Ks(lr,Da?La[0]:0),Ks(S1,gc?La[1]:0),Ks(yc,La[2]))}function b1(){window.syncRecording8?.()}function Pa(){if(Oi){try{Oi.stop()}catch{}Oi=null,b1()}}async function Td(i=!1){if(!Lr||cr||!Tt||!i&&!Ir)return;let e=(Da?"air":"rail")+(M1?"en":"zh"),t=Tt.createBufferSource();Pa(),Oi=t,b1();try{let a=mc[e].endsWith(".mp3")?await(await fetch(mc[e])).arrayBuffer():Uint8Array.from(atob(mc[e]),s=>s.charCodeAt(0)).buffer;t.buffer=await Tt.decodeAudioData(a)}catch{Oi=null,b1();return}if(Oi!==t||!Lr||cr||!i&&!Ir)return;let n=Tt.createBiquadFilter();n.type="lowpass",n.frequency.value=3800,t.connect(n),n.connect(fr(.55,yc));let r=Tt.currentTime;t.start(r),t.onended=()=>{Oi===t&&(Oi=null,b1())}}function Ia(i){clearTimeout(vc),Lr&&Ir&&!cr&&(vc=setTimeout(()=>{Td(),Ia(6e5)},i))}var St={mix:La,setMix(i,e){La[i]=e,Pr()},start(i,e,t,n){Tt||A4(),Tt.resume(),Da=i,M1=e,gc=t,Lr=!0,cr=n,Pr(),Ia(35e3)},stop(){Lr=!1,clearTimeout(vc),Pa(),Pr(),setTimeout(()=>{Lr||Tt?.suspend()},500)},change(i,e){(Da!==i||M1!==e)&&(Pa(),Da=i,M1=e,Pr(),Ia(35e3))},rain(i){gc=i,Pr()},volume(i){xc=i,Pr()},get level(){return xc},pause(i){cr!==i&&(cr=i,i&&Pa(),Pr(),Ia(35e3))},get playing(){return!!Oi},cancel:Pa,get enabled(){return Ir},toggle(){Ir=!Ir,Ir||Pa(),Ia(35e3)},preview(){cr||(Td(!0),Ia(6e5))},get status(){return Tt?.state}};function _c(){et.active=!1,et.elapsed=et.blend=0,St.stop()}function Ad(i,e,t,n){let r=(m,p)=>e?p:m,a=document.createElement("button");a.className="nightEntry glass",i.append(a);let s=document.createElement("div");s.className="nightPanel pill",s.innerHTML='<button class="clearSky">\u2600 '+r("\u6674\u5929\u65E5\u843D","Clear sunset")+'</button><button class="wetSky">\u2602 '+r("\u96E8\u591C\u65E5\u843D","Rainy sunset")+'</button><i></i><button class="sound" aria-label="'+r("\u9759\u97F3","Mute")+'"></button><input aria-label="'+r("\u97F3\u91CF","Volume")+'" type="range" min="0" max="65" value="'+Math.round(St.level*100)+'"><i></i><button class="ann"></button><button class="listen">'+r("\u8BD5\u542C","Preview")+"</button>",i.append(s),n&&(s.querySelector(".wetSky").hidden=!0,s.querySelector(".clearSky").textContent=r("\u2727 \u84DD\u8C03\u65F6\u523B","\u2727 Blue hour"),s.querySelector(".clearSky").hidden=!1);let o=m=>s.querySelector(m),l=o("input"),f=.34,c=document.createElement("button"),u=document.createElement("div");c.textContent="\u224B",c.title=r("\u5206\u8F68\u97F3\u91CF","Mixer"),u.hidden=!0,u.className="mix12",s.append(c,u),c.onclick=()=>u.hidden=!u.hidden;let d=n&&Ie.code.startsWith("CZ");d&&(o(".listen").hidden=o(".ann").hidden=!0,St.enabled&&St.toggle(),St.cancel()),[r("\u73AF\u5883","Cabin"),r("\u96E8\u58F0","Rain"),r("\u5B9E\u5F55","Recording")].forEach((m,p)=>{if(p===1&&n||p===2&&d)return;let _=document.createElement("label");_.textContent=m;let w=document.createElement("input");w.type="range",w.value=St.mix[p]*100,w.oninput=()=>St.setMix(p,+w.value/100),_.append(w),u.append(_)});function h(){a.textContent=et.active?r("\u263E  \u7ED3\u675F\u966A\u4F34","\u263E  End night"):r("\u263E  \u661F\u591C\u540C\u884C","\u263E  Night Journey"),a.setAttribute("aria-pressed",et.active),i.classList.toggle("night",et.active),o(".clearSky").classList.toggle("sel",n||!et.wet),o(".wetSky").classList.toggle("sel",et.wet),o(".clearSky").setAttribute("aria-pressed",n||!et.wet),o(".wetSky").setAttribute("aria-pressed",et.wet),o(".ann").textContent=r("\u81EA\u52A8","Auto")+" "+(St.enabled?r("\u5F00","On"):r("\u5173","Off")),o(".ann").setAttribute("aria-pressed",St.enabled),o(".sound").textContent=St.level?r("\u97F3\u91CF","Vol"):r("\u9759\u97F3","Muted"),o(".listen").disabled=t.paused(),o(".listen").textContent=St.playing?r("\u505C\u6B62","Stop"):n?r("\u56FD\u822A\u5B9E\u5F55","Air China"):r("\u5217\u8F66\u5B9E\u5F55","Rail audio"),o(".listen").title=r("\u5176\u4ED6\u884C\u7A0B\u7684\u73B0\u573A\u5F55\u97F3\uFF0C\u975E\u5F53\u524D\u73ED\u6B21\u3002\u70B9\u51FB\u64AD\u653E\u6216\u505C\u6B62\u3002","Field recording from another trip. Click to play or stop.")}function g(m){n||(et.wet=m),St.rain(!n&&m),t.aboard(),t.invalidate(),h()}o(".clearSky").onclick=()=>g(!1),o(".wetSky").onclick=()=>g(!0),o(".ann").onclick=()=>{St.toggle(),h()},window.syncRecording8=h,o(".listen").onclick=()=>{if(St.playing){St.cancel(),h();return}St.level||(St.volume(f),l.value=f*100),St.preview(),h()},l.oninput=()=>{St.volume(+l.value/100),h()},o(".sound").onclick=()=>{St.level?(f=St.level,St.volume(0)):St.volume(f),l.value=St.level*100,h()};let x=i.querySelector(".picker button:last-child");x.addEventListener("click",()=>{et.active&&St.pause(t.paused()),h()}),a.onclick=()=>{et.active?(_c(),t.invalidate()):(et.active=!0,et.elapsed=0,t.paused()&&x.click(),St.start(n,e,!n&&et.wet,!1),t.aboard(),t.invalidate()),h()},et.active&&(t.aboard(),St.change(n,e),St.rain(!n&&et.wet),St.pause(t.paused())),h()}function Cd(i){let e=new pt({side:Yt,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
 varying vec3 ray;uniform float t;
 float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec3 v=normalize(ray);float h=v.y+.042+.008*sin(v.z*3.+.1*sin(t*.03));
 float s=.5+.5*v.z;
 vec3 c=mix(vec3(.99,.24,.038),vec3(1.,.59,.12),smoothstep(-.008,.024,h));
 c=mix(c,vec3(.82,.73,.72),smoothstep(.012,.059,h));
 c=mix(c,vec3(.008,.49,.79),smoothstep(.035,.112,h));
 c=mix(c,vec3(.004,.272,.617),smoothstep(.085,.215,h));
 c=mix(c,vec3(.002,.058,.225),smoothstep(.15,.445,h));
 c=mix(c,vec3(.006,.021,.096),smoothstep(.39,.75,h));
 c+=vec3(.24,.05,.009)*exp(-abs(h-.017)*32.)*(.5+s);
 float w=atan(v.x,v.z);
 float high=.57*n(vec2(w*16.,h*223.)+t*.003)+.29*n(vec2(w*44.,h*340.))+.14*n(vec2(w*131.,h*584.));
 c=mix(c,vec3(.18,.105,.17),smoothstep(.53,.76,high)*exp(-abs(h-.013)*78.)*.83);
 c+=vec3(.125,.033,.014)*exp(-abs(h-.012)*114.)*(.3+.7*high);
 c+=vec3(.75,.82,1.)*smoothstep(.99985,1.,hash(floor(vec2(w,h)*730.)))*smoothstep(.16,.38,h);
 if(h<.005){
 float line=.0008*n(vec2(w*67.+t*.04,1.))+.0005*n(vec2(w*250.,1.));
 float d=max(.001,-h+.004);
 vec2 p=v.xz/(d+.015)*1.6+vec2(0.,t*.043);
 float cities=smoothstep(.49,.8,.72*n(p*.8)+.28*n(p*3.));
 float roads=abs(sin(p.x*11.+2.*sin(p.y*3.))+sin(p.y*8.));
 float lights=pow(hash(floor(p*87.)),15.)*cities+.33*(1.-smoothstep(.0,.055,roads))*cities;
 vec3 ground=vec3(.013,.023,.069)+vec3(.13,.064,.083)*exp(-d*26.)+.036*n(p*.28);
 ground+=vec3(1.,.69,.35)*lights*smoothstep(.018,.135,d)*.89;
 ground+=vec3(.96,.55,.26)*cities*.047;
 float vapor=.5*n(p*.94)+.29*n(p*2.3)+.15*n(p*5.1)+.06*n(p*13.);
 float deck=smoothstep(.46,.76,vapor)*smoothstep(.004,.044,d);
 ground=mix(ground,vec3(.038,.065,.132)+vec3(.21,.092,.063)*exp(-d*13.)+smoothstep(.61,.86,vapor)*vec3(.068,.068,.105),deck*.85);
 c=mix(ground,c,smoothstep(-.012,.004,h-line));
 }
 c+=.005*(hash(gl_FragCoord.xy)-.5);
 gl_FragColor=vec4(c,1.);}`}),t=new nt(new It(3500,64,36),e);return t.renderOrder=101,t.visible=!1,i.add(t),(n,r,a)=>{t.visible=n,t.position.copy(a.position),e.uniforms.t.value=r}}var $s=new H;function Yn(i,e,t,n,r,a){let s=2*Math.PI*r/4,o=Math.max(a-2*r,0),l=Math.PI/4;$s.copy(e),$s[n]=0,$s.normalize();let f=.5*s/(s+o),c=1-$s.angleTo(i)/l;return Math.sign($s[t])===1?c*f:o/(s+o)+f+f*(1-c)}var _n=class i extends Ht{constructor(e=1,t=1,n=1,r=2,a=.1){let s=r*2+1;if(a=Math.min(e/2,t/2,n/2,a),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:a},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new H,f=new H,c=new H(e,t,n).divideScalar(2).subScalar(a),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=u.length/6,x=new H,m=.5/s;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(l.fromArray(u,p),f.copy(l),f.x-=Math.sign(f.x)*m,f.y-=Math.sign(f.y)*m,f.z-=Math.sign(f.z)*m,f.normalize(),u[p+0]=c.x*Math.sign(l.x)+f.x*a,u[p+1]=c.y*Math.sign(l.y)+f.y*a,u[p+2]=c.z*Math.sign(l.z)+f.z*a,d[p+0]=f.x,d[p+1]=f.y,d[p+2]=f.z,Math.floor(p/g)){case 0:x.set(1,0,0),h[_+0]=Yn(x,f,"z","y",a,n),h[_+1]=1-Yn(x,f,"y","z",a,t);break;case 1:x.set(-1,0,0),h[_+0]=1-Yn(x,f,"z","y",a,n),h[_+1]=1-Yn(x,f,"y","z",a,t);break;case 2:x.set(0,1,0),h[_+0]=1-Yn(x,f,"x","z",a,e),h[_+1]=Yn(x,f,"z","x",a,n);break;case 3:x.set(0,-1,0),h[_+0]=1-Yn(x,f,"x","z",a,e),h[_+1]=1-Yn(x,f,"z","x",a,n);break;case 4:x.set(0,0,1),h[_+0]=1-Yn(x,f,"x","y",a,e),h[_+1]=1-Yn(x,f,"y","x",a,t);break;case 5:x.set(0,0,-1),h[_+0]=Yn(x,f,"x","y",a,e),h[_+1]=1-Yn(x,f,"y","x",a,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function js(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),a={},s={},o=i[0].morphTargetsRelative,l=new ft;l.morphTargetsRelative=o;let f=0;for(let c=0;c<i.length;++c){let u=i[c],d=0,h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(u.morphAttributes[g]),h++}if(h!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(f,g,c),f+=g}}if(t){let c=0,u=[];for(let d=0;d<i.length;++d){let h=i[d].index;for(let g=0;g<h.count;++g)u.push(h.getX(g)+c);c+=i[d].attributes.position.count}l.setIndex(u)}for(let c in a){let u=Ed(a[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in s){let u=s[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let h=[];for(let x=0;x<s[c].length;++x)h.push(s[c][x][d]);let g=Ed(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}}return l}function Ed(i){let e,t,n,r=-1,a=0;for(let f=0;f<i.length;++f){let c=i[f];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=c.count*t}let s=new e(a),o=new Qt(s,t,n),l=0;for(let f=0;f<i.length;++f){let c=i[f];if(c.isInterleavedBufferAttribute){let u=l/t;for(let d=0,h=c.count;d<h;d++)for(let g=0;g<t;g++){let x=c.getComponent(d,g);o.setComponent(d+u,g,x)}}else s.set(c.array,l);l+=c.count*t}return r!==void 0&&(o.gpuType=r),o}function Na(i,e,t){return i.customProgramCacheKey=()=>e,i.onBeforeCompile=n=>{n.uniforms.rideTime=t,n.vertexShader=`varying vec3 ridePos;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 ridePos=(modelMatrix*vec4(position,1.)).xyz;`),n.fragmentShader=`varying vec3 ridePos;uniform float rideTime;
`+n.fragmentShader.replace("#include <colorspace_fragment>",`
 vec3 wN=inverseTransformDirection(normal,viewMatrix);
 vec3 V=normalize(ridePos-cameraPosition);
 vec3 D=reflect(V,wN);
 float glancing=pow(1.-clamp(abs(dot(V,wN)),0.,1.),3.);
 float d=ridePos.z+D.z*12.+.32*sin(rideTime*.4);
 float y=D.y+.07*sin(D.x*8.+d*.013)+.019*sin(32.*D.z+.085*d);
 float hill=.023*sin(d*.22)+.049*sin(d*.060)+.047;
 float sunset=exp(-abs(y-.163)*8.)*(.8+.2*cos(D.x*5.));
 vec3 sky=mix(vec3(.08,.185,.29),vec3(.38,.53,.75),smoothstep(.0,.58,y))+sunset*vec3(.72,.25,.087);
 vec3 land=mix(vec3(.014,.061,.087),vec3(.072,.124,.206),smoothstep(-.57,.15,y));
 vec3 reflected=mix(land,sky,smoothstep(hill-.047,hill+.047,y));
 float street=pow(abs(sin(d*.383+sin(d*.055))),22.)*exp(-abs(y+.14)*8.);
 float pole=exp(-7.*abs(mod(ridePos.z+D.z*4.+12.5,25.)-12.5));
 reflected+=vec3(1.,.53,.19)*(.58*street+pole*.25);
 float track=exp(-abs(y+.48)*17.);
 reflected+=vec3(.017,.25,.53)*track;
 vec3 pigment=sRGBTransferOETF(gl_FragColor).rgb;
 ${e==="enamel"?`
 float metallic=smoothstep(.085,.65,max(max(pigment.r,pigment.g),pigment.b));
 vec3 finish=mix(pigment*(.95+.12*smoothstep(.2,3.9,ridePos.y)),reflected*(.42+.76*pigment),.12+.28*metallic+.22*glancing);
 finish+=vec3(.026,.058,.095)*exp(-abs(ridePos.y-.83)*3.);
 finish+=vec3(.17,.21,.25)*exp(-abs(y-.38)*21.)*metallic;
 gl_FragColor=vec4(finish,1.);`:e==="pane"?`
 gl_FragColor=vec4(reflected*.94+vec3(.022,.048,.071),.14+.26*glancing+.105*street);
 `:`
 gl_FragColor=vec4(reflected*.315+vec3(.006,.018,.054)+vec3(.029,.036,.045)*smoothstep(.25,.74,y),1.);`}`)},i}function Rd(){let i=document.createElement("canvas");i.width=1024,i.height=512;let e=i.getContext("2d"),t=854,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(l,f,c,u,d,h){e.lineWidth=d,e.strokeStyle=h,e.beginPath(),e.moveTo(l,f),e.lineTo(c,u),e.stroke()}for(let l=0;l<4;l++){if(e.save(),e.translate(l*256,0),r(128,510,128,49,8,"#263d44"),l<2)for(let f=0;f<123;f++){let c=34+f*3.4,u=(15+.24*c)*(.5+.44*n()),d=f%2?-1:1,h=u*(.16+n()*.48);r(128,c,128+d*u,c+h,3,"#193e43");for(let g=0;g<43;g++){let x=n(),m=128+d*u*x,p=c+x*h,_=["#143539","#325c55","#2e5660","#143d42","#466d68"][Math.floor(n()*5)];r(m,p,m+d*(5+n()*14),p-18+n()*36,1.5+n()*2.5,_)}}else for(let f=0;f<105;f++){let c=n()*Math.PI*2,u=Math.sqrt(n()),d=128+Math.sin(c)*u*100,h=211+Math.cos(c)*u*148;r(128,365-n()*158,d,h,2,"#1d383f");for(let g=0;g<64;g++){let x=d+n()*38-19,m=h+n()*56-28;e.fillStyle=["#1a3534","#33565b","#3c6460","#46685c","#2c5755","#5e705a"][Math.floor(n()*6)],e.beginPath(),e.ellipse(x,m,1+n()*5,1+n()*4,c,0,7),e.fill()}}e.restore()}let a=new en(i);a.colorSpace=Wt;let s=new un({map:a,side:Ft,alphaTest:.34,fog:!0});s.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv.x=(vMapUv.x+mod(floor(float(gl_InstanceID)/3.),4.))*.25;`),l.fragmentShader=l.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);gl_FragColor.rgb*=vec3(.72,.84,.97)*(.6+.45*vMapUv.y);")};let o=new wt(.65,1).translate(0,.5,0);return{geometry:o,mat:s,dispose(){a.dispose(),s.dispose(),o.dispose()}}}function Sc(i){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);")},i}function Pd(){let i=new zt,e=new Map,t=[],n=[],r=Na(new En({color:16054527,roughness:.32,metalness:.25,side:2}),"enamel",{value:0}),a=(v,S=.23)=>Sc(new En({color:v,metalness:S,roughness:.35,side:2})),s=v=>Sc(new un({color:v,side:2})),o=a(14214640),l=a(1393786),f=a(2464704),c=a(728368),u=a(10399171,.43),d=a(528671),h=[16768914,16772021,15574356,3228769].map(s);function g(v,S,z=0,T=0,D=0){e.has(S)||e.set(S,[]),v.translate(z,T,D),v.index&&(v=v.toNonIndexed()),v.deleteAttribute("uv"),e.get(S).push(v)}function x(v,S,z,T){let D=[],N=[];for(let L=0;L<=S;L++)for(let b=0;b<=z;b++){D.push(...T(L/S,b/z));let I=L*(z+1)+b;L*b&&N.push(I-z-2,I-1,I,I-z-2,I,I-z-1)}let U=new ft;U.setAttribute("position",new Qe(D,3)),U.setIndex(N),U.computeVertexNormals(),g(U,v)}function m(v,S){x(v,1,1,(z,T)=>S[z*2+T])}let p=new ji([[-18.8,.002,-.45],[-18.56,.78,-.4],[-17.8,1.23,-.32],[-16.55,1.62,-.17],[-15,1.91,-.04],[-13,1.98,0],[0,1.98,0],[9,1.98,0],[12,1.84,.13],[14,1.51,.39],[16.7,.92,.79],[18.8,.25,1.14]].map(v=>new H(...v)));function _(v,S,z=0){let T=p.getPoint(v);return[(T.y+z)*Math.cos(S),T.z+(T.y+z)*Math.sin(S),T.x]}x(r,132,64,(v,S)=>_(v,2*Math.PI*S));for(let v of[-1,1]){let L=function(E,B,F,k,q){g(new Nt(E,B,F,48,1,!0).rotateX(-Math.PI/2),q,D,N,U+k)},S=E=>v>0?E:Math.PI-E;x(l,96,6,(E,B)=>_(E,S(-.64+.19*B+.44*E**5),.009)),x(f,96,2,(E,B)=>_(E,S(-.42+.04*B+.44*E**5),.012));for(let E=0;E<3;E++){let B=[.125,.188,.244][E],F=[.06,.053,.039][E];x(c,9,6,(k,q)=>_(B+k*F+q*.018,S(.335-.24*E*.42+.36*q),.035))}for(let E=0;E<36;E++){let B=-12.36+E*.663;Math.abs(B-.8)<.72||Math.abs(B+1.25)<.45||(g(new _n(.086,.49,.35,2,.042),l,1.931*v,.418,B),g(new _n(.075,.39,.264,2,.036),h[E*13%11%4],1.953*v,.414,B))}for(let E of[-13.35,-1.1,.84,11.74])x(u,10,2,(B,F)=>[v*1.998*Math.cos(B*1.12-.495),1.998*Math.sin(B*1.12-.495),E+F*.92-.46]),x(o,10,2,(B,F)=>[v*2.004*Math.cos(B*1.094-.482),2.004*Math.sin(B*1.094-.482),E+F*.845-.423]),g(new It(.132,12,8).scale(.42,1.36,1),c,v*1.96,.48,E);let z=(E,B,F=1)=>[v*(1.23+16*E),-.85+E*1.89+.15*Math.sin(B*Math.PI)+(1-E)*F*.32*Math.sin(B*Math.PI)**.55,-4.52+E*8.44+B*(7.77-6.57*E)];for(let E of[-1,1])x(o,8,24,(B,F)=>z(B,F,E));for(let E of[.08,.62,.81])x(u,8,1,(B,F)=>{let k=z(B,E+.012*F);return k[1]+=.015,k});for(let E of[.22,.48,.68,.9]){x(u,1,8,(F,k)=>{let q=z(E+F*.003,.61+k*.39);return q[1]+=.013,q});let B=z(E,.86);g(new It(1,12,8).scale(.112,.164,1.18),u,B[0],B[1]-.31,B[2])}let T=(E,B)=>[v*(17.21+2.12*Math.sqrt(E)),1+E*2.28,3.91+E*.67+B*(1.27-.91*E)];x(l,14,2,T),x(f,4,1,(E,B)=>{let F=T(E*.15+.61,B);return F[0]+=v*.013,F}),m(o,[[1*v,1.12,12.78],[1*v,1.12,16.87],[6.3*v,1.87,16.26],[6.3*v,1.87,17.45]]);let D=5.77*v,N=-1.95,U=-3.54;m(u,[[D-.18,-.86,U-1.45],[D-.18,-.21,U+.81],[D-.18,-1.28,U+.55],[D-.18,-1.2,U+2.3]]),g(new _n(.39,.73,2.9,3,.17),u,D,-.77,U+.98),L(1.22,1.27,1.8,-.6,l),L(1.27,.98,1.56,1.08,l),L(.96,.68,.76,2.16,u),L(.68,.34,.43,2.66,c),L(1.16,1.21,.51,-1.34,c),g(new Li(1.166,.089,10,52),u,D,N,U-1.52),g(new _r(1.17,40),d,D,N,U-1.14);let b=[];for(let E=0;E<24;E++){let B=E*Math.PI/12;b.push(new Ht(.092,.97,.041).rotateY(.52).translate(.068,.64,0).rotateZ(B))}let I=new nt(js(b),u);I.position.set(D,N,U-1.25),i.add(I),t.push(I),g(new It(.237,20,10),c,D,N,U-1.33),g(new It(.064),s(v>0?5701567:16719928),v*17.26,1.03,3.91)}m(l,[[0,1.37,9.75],[0,1.12,17.7],[0,8.33,15.86],[0,8.33,17.97]]);for(let v of[-1,1])m(f,[[.02*v,2,11],[.02*v,2,13.75],[.02*v,7.89,16.08],[.02*v,7.89,16.65]]),m(o,[[.04*v,4.6,14.44],[.04*v,4.31,15.39],[.04*v,6.42,16.27],[.04*v,6.42,16.27]]);let w=document.createElement("canvas");w.width=512,w.height=80;let y=w.getContext("2d");y.fillStyle="#17395d",y.font="600 51px Arial",y.letterSpacing="9px",y.textAlign="center",y.fillText("DEPARTURES",256,60);let P=new en(w);P.colorSpace=Wt;for(let v of[-1,1])g(new wt(6.2,.87).rotateY(v*Math.PI/2),Sc(new un({map:P,transparent:!0,depthWrite:!1,alphaTest:.08})),v*1.9,1.087,-8.4);for(let[v,S]of e)i.add(new nt(js(S),v));function C(v,S,z,T){let D=new nt(new It(.116,12,8),s(T));D.position.set(v,S,z),i.add(D),n.push(D)}C(0,2.02,1,16730949);for(let v of[-1,1])C(17.25*v,1.04,4.97,16777197);return{root:i,update(v){for(let S of t)S.rotation.z=v*18;n.forEach((S,z)=>S.visible=(v+.42*(z>0))%1.45<.128)},dispose(){P.dispose()}}}function Fa(i){let e=i.map(([t,n,r=0,a=0,s=0])=>{let o=t.index?t.toNonIndexed():t;o.deleteAttribute("uv"),o.translate(r,a,s);let l=new Float32Array(o.attributes.position.count*3),f=new $e(n);for(let c=0;c<l.length;c+=3)f.toArray(l,c);return o.setAttribute("color",new Qt(l,3)),o});return js(e)}function ur(i,e){e.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()}),i.dispose(),i.forceContextLoss()}function Id(i,e=!1){let t={value:0},n=new nt(new It(3800,48,36),new pt({side:Yt,depthWrite:!1,uniforms:{nightfall:{value:0},overcast:{value:0},clock:t,cruise:{value:e?1:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`
varying vec3 p;uniform float clock;uniform float cruise,nightfall,overcast;
float hash(vec2 n){vec3 q=fract(n.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fb(vec2 p){float v=0.;float a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=mat2(1.7,1.13,-1.13,1.7)*p+13.;a*=.51;}return v;}
void main(){vec3 v=normalize(p);float y=max(0.,v.y+.022*cruise);
vec3 dusk=mix(vec3(1.,.57,.33),vec3(.82,.365,.376),smoothstep(.025,.105,y));dusk=mix(dusk,vec3(.23,.295,.506),smoothstep(.08,.235,y));dusk=mix(dusk,vec3(.015,.075,.19),smoothstep(.18,.52,y));
vec2 q=v.xz/(.09+y)*vec2(1.,1.6);
float f=fb(q+clock*vec2(.011,.003));float hi=fb(q*2.7+clock*vec2(.016,0.));
float cloud=smoothstep(.345,.72,f*.78+hi*.22+overcast*.145)*smoothstep(.018,.11,y);
dusk=mix(dusk,mix(vec3(.99,.567,.49),vec3(.11,.153,.32),smoothstep(.05,.21,y)) + .09*(hi-.5),cloud*.94);
float sun=length(vec2(v.x+.5,v.y-.116+.19*nightfall));
vec3 midnight=mix(vec3(.23,.265,.41),vec3(.013,.038,.115),smoothstep(0.,.32,y));
dusk=mix(dusk,midnight*(1.-.41*cloud)+vec3(.03,.034,.058)*hi,smoothstep(.04,1.,nightfall));
dusk+=(1.-smoothstep(.02,.75,nightfall))*(1.-.76*overcast)*vec3(1.,.48,.18)*(.51*exp(-sun*7.)+.91*(1.-smoothstep(.013,.014,sun)))*(1.-cloud*.52);
float stars=step(.9987,hash(floor(1000.*v.xy)))*smoothstep(.21,.55,y);dusk+=stars*(.4+.55*nightfall)*(1.-cloud*.91);
if(v.y<.18-cruise*.105)for(int i=0;i<5;i++){
 float k=float(i);float alt=.046+.087*(1.-k*.15)*fb(v.xz*(4.+k*1.6)+k*11.)+.006*noise(v.xz*167.+k)-.014*k;
 alt+=.023*sin(v.x*10.+k*2.4)+.018*cos(v.x*16.+k*.77);
 vec3 range=mix(vec3(.525,.408,.517),vec3(.073,.16,.279),k*.24)+vec3(.092,.078,.092)*smoothstep(.0,.063,.117-.015*k-v.y);
 range*=mix(vec3(1.),vec3(.28,.45,.66),nightfall);alt-=cruise*.105;dusk=mix(dusk,range,1.-smoothstep(alt-.001,alt+.001,v.y));}
dusk=mix(dusk,vec3(.21,.265,.40),cruise*(1.-smoothstep(-.063,.035,v.y)));gl_FragColor=vec4(dusk,1.);}`}));return n.renderOrder=100,i.add(n),(r,a,s=!1)=>{n.visible=!s,n.position.copy(r.position),t.value=a,n.material.uniforms.nightfall.value=!e&&et.active?et.blend:0,n.material.uniforms.overcast.value=!e&&et.active&&et.wet?1:0}}function Ld(i,e,t,n=!1){let r=new Gt(1,1,{depthTexture:new Fn(1,1),samples:2}),a=new Gt(1,1,{depthBuffer:!1}),s=new Pt,o=new pt({uniforms:{source:{value:r.texture},px:{value:new ve}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D source;uniform vec2 px;
 void main(){vec2 p=vec2(px.x,-px.y);
 vec3 a=texture2D(source,v+px).rgb,b=texture2D(source,v-px).rgb,c=texture2D(source,v+p).rgb,d=texture2D(source,v-p).rgb;
 gl_FragColor=vec4(mix((a+b+c+d)*.25,max(max(a,b),max(c,d)),.24),1.);}`}),l=new Pt,f=new wn,c={soft:{value:a.texture},aboard:{value:0},wet:{value:0},late:{value:0},resolution:{value:new ve},src:{value:r.texture},depth:{value:r.depthTexture},pv:{value:t.projectionMatrixInverse},world:{value:t.matrixWorld},eye:{value:t.position},t:{value:0}},u=new nt(new wt(2,2),new pt({uniforms:c,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
uniform sampler2D src,depth;uniform mat4 pv,world;uniform vec3 eye;uniform float t;varying vec2 v;
float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
${Md}
void main(){
vec3 col=texture2D(src,v).rgb;float d=texture2D(depth,v).r;
 ${n?"if(aboard>.5){gl_FragColor=vec4(col,1.);return;}":""}
vec4 view=pv*vec4(v*2.-1.,d*2.-1.,1.);
vec3 ray=(world*vec4(view.xyz/view.w,1.)).xyz-eye;float len=length(ray);ray=normalize(ray);
float fog=0.;float farD=min(810.,len);
float jitter=.35+.34*hash(gl_FragCoord.xy);
for(int i=0;i<6;i++){vec3 p=eye+ray*farD*(float(i)+jitter)/6.;float h=p.y-2.5-4.*sin(p.z*.017+t*.13);float n=noise(p.xz*.012+vec2(t*.021,0.));fog+=exp(-h*h*.0025)*smoothstep(.31,.82,n);}
fog=1.-exp(-fog*farD*.000795);
col=mix(col,vec3(.42,.52,.67),fog*.49);
 float sunGlow=max(0.,dot(ray,normalize(vec3(-.5,.11-.17*late,.86))));
 float mist=pow(sunGlow,14.)*(1.-late)*(1.-.76*wet);
 col+=vec3(.24,.107,.047)*mist*(.22+fog*1.28)*smoothstep(8.,115.,len);
 if(d<.99996){
 vec2 dx=vec2(2.,0.)/resolution,dy=vec2(0.,2.)/resolution;
 vec4 zd=vec4(texture2D(depth,v+dx).r,texture2D(depth,v-dx).r,texture2D(depth,v+dy).r,texture2D(depth,v-dy).r);
 vec4 occ=smoothstep(vec4(.02),vec4(.24),(d-zd)/max(.00003,1.-d));
 col*=1.-.062*dot(occ,vec4(1.));
 }
 
if(wet>.5&&aboard>.5)col=wetLens(v,col,len);
 float light=smoothstep(.33,.87,max(col.r,col.b));
 float twilight=clamp(late+wet*.42,0.,1.);
 col*=mix(vec3(1.),vec3(.38,.51,.72),twilight*(1.-.55*light));
 col+=vec3(0.,.009,.032)*twilight;
 if(wet>.5)col=mix(col,col.bgr*.6+vec3(.045,.058,.114),.18*(1.-light));
 float vig=smoothstep(.35,.72,length(v-.5));col*=1.-vig*.18;col+=.009*(jitter-.5);gl_FragColor=vec4(col,1.);
}`}));return l.add(u),s.add(new nt(u.geometry,o)),{draw(d,h){let g=i.domElement.width,x=i.domElement.height;c.resolution.value.set(g,x),c.wet.value=!n&&et.active&&et.wet?1:0,c.late.value=!n&&et.active?.14+et.blend*.78:0,c.aboard.value=h?1:0,r.setSize(g,x),c.t.value=d,i.setRenderTarget(r),i.render(e,t),h&&c.wet.value&&(a.setSize(Math.max(1,g>>2),Math.max(1,x>>2)),o.uniforms.px.value.set(1/g,1/x),i.setRenderTarget(a),i.render(s,f)),i.setRenderTarget(null),h&&(i.setScissor(0,innerHeight*.07,innerWidth,innerHeight*.86),i.setScissorTest(!0)),i.render(l,f),h&&i.setScissorTest(!1)},dispose(){o.dispose(),a.dispose(),r.dispose(),u.material.dispose(),u.geometry.dispose()}}}function w1(i,e=!1){let t=new Pt,n=new Bt(40,1,.01,22);n.position.set(0,.13,3.25),n.lookAt(0,0,0);let r=new zt;t.add(r);let a=new On(12965879,6313035,1);t.add(a);let s=new Ds(16759175,4.3,7);s.position.set(1.24,1.26,1.65),t.add(s);let o=new Tn(8961279,1.6);o.position.set(-2,2,-.6),t.add(o);let l=(B,F=.1,k=.6)=>new En({color:B,metalness:F,roughness:k}),f=(B,F,k,q,re,ue=r)=>{let Z=new nt(B,F);return Z.position.set(k,q,re),ue.add(Z),Z},c=(B,F,k)=>{let q=new Qi,re=-B/2,ue=-F/2;return q.moveTo(re+k,ue),q.lineTo(-re-k,ue),q.quadraticCurveTo(-re,ue,-re,ue+k),q.lineTo(-re,-ue-k),q.quadraticCurveTo(-re,-ue,-re-k,-ue),q.lineTo(re+k,-ue),q.quadraticCurveTo(re,-ue,re,-ue-k),q.lineTo(re,ue+k),q.quadraticCurveTo(re,ue,re+k,ue),q};function u(B,F,k,q,re,ue){let Z=c(8,5,.45);Z.holes.push(c(B,F,k)),f(new Cs(Z,{depth:.025,bevelSize:ue,bevelThickness:ue,bevelSegments:6,curveSegments:14}),l(re,.25,.44),0,.04,q)}e?(u(2.94,1.82,.77,0,660517,.015),u(3.02,1.89,.81,.048,3360869,.022),u(3.16,2.01,.85,.116,10398648,.045),u(3.48,2.26,.94,.24,4608618,.095),u(3.84,2.55,1.03,.4,2569292,.077)):(u(3.54,1.79,.28,0,528152,.012),u(3.59,1.84,.29,.04,3426136,.018),u(3.69,1.94,.33,.085,6517634,.034),u(3.89,2.13,.4,.19,2437957,.087),u(4.1,2.31,.48,.31,1516341,.054));let d=new pt({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},flight:{value:+e},late:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float t,flight,late;
void main(){
 vec2 p=u-.5;vec3 P=vec3(p.x*3.55,p.y*1.8+.04,.012);
 vec3 I=normalize(P-vec3(0.,.13,3.25));
 vec3 N=normalize(vec3(p.x*.03,p.y*.038,1.));
 vec3 R=reflect(I,N);
 float F=.038+.962*pow(1.-abs(dot(I,N)),5.);
 vec2 L=(P+R*1.85).xy;
 float f=L.y-.97-.083*L.x+.037*L.x*L.x;
 float bar=(1.-smoothstep(.76,.83,abs(L.x+.35)));
 float strip=bar*(.81*exp(-abs(f)*168.)+.22*exp(-abs(f-.046)*140.)+.3*exp(-abs(f)*18.));
 float slit=exp(-abs(L.x+1.56)*40.)*.45;
 float dist=1.-max(abs(p.x)*2.,abs(p.y)*2.);
 float border=exp(-dist*12.);
 vec3 c=mix(vec3(.95,.68,.42),vec3(.54,.73,1.),flight);
 float alpha=F*(strip*2.65+slit+border*.94)+.002;
 if(flight<.5){
  vec2 oc=P.xz-vec2(1.03,.49);float A=dot(R.xz,R.xz),B=dot(oc,R.xz),C=dot(oc,oc)-.127*.127;
  float D=B*B-A*C;float k=(-B-sqrt(max(0.,D)))/A;
  float h=P.y+R.y*k+.8;
  float cupHit=smoothstep(-.002,.003,D)*smoothstep(0.,.013,h)*(1.-smoothstep(.421,.439,h))*step(0.,k);
  vec3 cupCol=mix(vec3(.06,.1,.17),vec3(.88,.74,.56),smoothstep(.26,.29,h)*(1.-smoothstep(.36,.38,h)));
  float contribution=cupHit*.119*(1.-late*.62);
  c=mix(c,cupCol,contribution/(alpha+contribution));alpha+=contribution;
 }
 float halo=exp(-length((p-vec2(-.29,.16))*vec2(5.,9.)))*(1.-late);
 gl_FragColor=vec4(mix(c,vec3(1.,.49,.18),halo),alpha+halo*.043);
}`}),h=f(new wt(3.55,1.8),d,0,.04,.012),g=r.children.length,x=f(new _n(4.8,.083,.9,4,.035),l(6702638,.1,.55),0,-.852,.49);f(new _n(4.62,.02,.06,3,.008),l(10858173,.72,.21),0,-.811,.122);let m=new zt;r.add(m),m.position.set(1.03,-.8,.49);let p=l(15196105,.03,.68),_=l(1514531,.12,.29),w=l(2310244,.03,.44);f(new Nt(.137,.101,.35,64),p,0,.175,0,m),f(new Nt(.131,.111,.18,64),w,0,.179,0,m);for(let[B,F,k]of[[.144,.026,.354],[.135,.032,.376],[.116,.012,.397]])f(new Nt(B,B+.003,F,64),_,0,k,0,m);for(let B of[.105,.242])f(new Nt(.105+B*.11,.105+B*.11,.004,64),l(14070119),0,B,0,m);let y=new Qi;y.moveTo(-.055,-.008),y.lineTo(.044,.043),y.lineTo(.001,-.039),y.lineTo(-.01,-.008),y.lineTo(.02,.017),y.lineTo(-.023,-.004);let P=f(new Rs(y),l(16242585),-.041,.173,.119,m);P.rotation.y=-.32,m.rotation.y=-.025,m.scale.y=1.09;let C=document.createElement("canvas");C.width=1024,C.height=256;let v=C.getContext("2d");v.fillStyle="#122943",v.fillRect(0,0,1024,256);for(let B=0;B<1024;B+=4)v.fillStyle="#8ea6ba18",v.fillRect(B,0,2,256);v.fillStyle="#f9d89a",v.textAlign="center",v.font="bold 21px Georgia",v.fillText("D E P A R T U R E S",454,204);for(let B=0;B<9;B++){v.strokeStyle="#dbb37477",v.beginPath();for(let F=0;F<=1024;F+=3)v.lineTo(F,58+Math.sin(F*.022+B*.12)*13+B*3);v.stroke()}let S=new en(C);S.colorSpace=Wt,S.wrapS=Zi,S.offset.x=.5,S.anisotropy=8,w.color.set(16777215),w.map=S;for(let[B,F]of[[.143,.347],[.138,.369],[.132,.388],[.111,.396],[.104,.01]])f(new Li(B,.0026,10,112).rotateX(Math.PI/2),l(10464961,.62,.24),0,F,0,m);f(new _n(.063,.009,.021,3,.004),l(527895),-.031,.404,.085,m);let z=new un({transparent:!0,opacity:.16,color:658451});f(new _r(.156,48).rotateX(-Math.PI/2),z,0,-.009,0,m);let T=l(1913159,.02,.9);f(new _n(.65,1.74,.46,6,.155),T,-1.674,-.42,.97),f(new _n(.62,.43,.45,6,.113),l(12173252),-1.677,.25,.99);let D=f(new wt(.33,.44),new pt({transparent:!0,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float t;void main(){float a=0.;for(int i=0;i<3;i++){float f=float(i);float x=p.x-.5+(.04+p.y*.13)*sin(p.y*8.-t*1.7+f*1.5)+p.y*.15*cos(p.y*4.+f+t*.6);float w=.034+p.y*.087;a+=exp(-x*x/(w*w))*(.32+.24*sin(p.y*8.+f-t*1.6));}gl_FragColor=vec4(.96,.94,.87,a*.135*(1.-p.y)*smoothstep(.0,.08,p.y));}"}),.025,.611,0,m);e&&r.children.slice(g).forEach(B=>B.visible=!1),h.layers.set(0),D.layers.set(1);let N=new Gt(1,1,{samples:4,minFilter:qt,magFilter:qt}),U=new Set;t.traverse(B=>{B.material?.isMeshStandardMaterial&&U.add(B.material)});for(let B of U)B.onBeforeCompile=F=>{F.vertexShader=`varying vec3 pos11;
`+F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pos11=position;`),F.fragmentShader=`varying vec3 pos11;
`+F.fragmentShader.replace("#include <colorspace_fragment>",`
 vec3 V11=normalize(vViewPosition);
 float Fr11=pow(1.-abs(dot(normal,V11)),3.);
 gl_FragColor.rgb+=vec3(.038,.092,.19)*Fr11;
 ${B===x.material?`
 vec2 q=pos11.xz;vec2 v=q-vec2(1.03,0.);
 float oc=exp(-max(length(v)-.103,0.)*19.);
 float shadow11=exp(-pow(abs(v.x-v.y*.62)/(.105+.21*max(0.,v.y)),2.))*smoothstep(-.025,.1,v.y);
 float wood=sin(q.y*520.+4.*sin(q.x*5.+q.y*16.)+sin(q.y*83.))+sin(q.y*156.+4.*sin(q.x*3.));
 gl_FragColor.rgb*=1.+wood*.061;
 gl_FragColor.rgb+=vec3(.034,.055,.095)*exp(-abs(q.y+.35)*4.2)+vec3(.13,.052,.015)*exp(-abs(q.x+.61+q.y*.72)*2.3);
 gl_FragColor.rgb*=1.-.74*oc;gl_FragColor.rgb*=1.-.42*shadow11;
 `:"gl_FragColor.rgb+=vec3(.021,.039,.074)*pow(max(0.,dot(normal,normalize(vec3(-1.,.5,.35)))),4.);"}
 gl_FragColor=sRGBTransferOETF(gl_FragColor);`)};x.material.customProgramCacheKey=()=>"wood11";let L=new Pt,b=new wn,I=new nt(new wt(2,2),new pt({uniforms:{image:{value:N.texture}},transparent:!0,premultipliedAlpha:!0,depthWrite:!1,depthTest:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D image;void main(){gl_FragColor=texelFetch(image,ivec2(gl_FragCoord.xy),0);}"}));I.frustumCulled=!1,L.add(I);let E=-1;return{draw(B){let F=i.domElement.width,k=i.domElement.height,q=e?0:Math.round((et.active?et.blend:0)*96);if(N.width!==F||N.height!==k||E!==q){N.setSize(F,k),E=q,n.aspect=F/k,n.updateProjectionMatrix(),r.scale.x=n.aspect/1.68*(e?1.15:1),r.scale.y=e?1.11:1,m.scale.x=1/r.scale.x,s.intensity=e?.62:5.3*(1-.66*q/96),d.uniforms.late.value=q/96,n.layers.set(0),i.setRenderTarget(N);let re=i.getClearAlpha();i.setClearAlpha(0),i.render(t,n),i.setClearAlpha(re),i.setRenderTarget(null)}d.uniforms.late.value=q/96,d.uniforms.t.value=B,D.material.uniforms.t.value=B,n.layers.set(1),i.autoClear=!1,i.clearDepth(),i.render(t,n),i.render(L,b),i.autoClear=!0},dispose(){I.geometry.dispose(),I.material.dispose(),N.dispose(),S.dispose(),t.traverse(B=>{B.geometry?.dispose(),B.material?.dispose()})}}}function T1(i,e){let t=0,n=0,r=!1,a=1,s=0,o=0,l=0;return{resize(f,c,u=!1){let d=u!==r||innerWidth!==t||innerHeight!==n;if(r=u,!u&&!c&&f>0&&!d&&(s+=Math.min(.05,f),++o>=36)){let h=s/o;l=h<.019?l+1:0,h>.024&&a>.68?(a=Math.max(.68,a-.12),d=!0):l>=5&&a<1&&(a=Math.min(1,a+.08),d=!0,l=0),o=s=0}return d&&(t=innerWidth,n=innerHeight,i.setPixelRatio(u?Math.min(2,Math.max(1.35,devicePixelRatio),3840/t,2400/n):Math.min(devicePixelRatio,1.4,1800/t)*a),i.setSize(t,n),e.aspect=t/n,e.updateProjectionMatrix()),d}}}function Dd(i,e,t){let n=document.createElement("button");i.append(n),n.className="quiet glass",n.textContent=e?"\u26F6  Hide UI":"\u26F6  \u9759\u770B";let r=!1,a=()=>{r=!1,document.body.classList.remove("quietMode")},s=()=>{r=!0,n.blur(),document.body.classList.add("quietMode")};n.onclick=s;let o=f=>{r&&f.isTrusted&&a()},l=f=>{f.altKey||f.ctrlKey||f.metaKey||(f.key==="Escape"&&r&&(f.stopImmediatePropagation(),a()),f.code==="KeyH"&&(f.preventDefault(),r?a():s()),f.target.tagName!=="INPUT"&&(f.code==="Space"&&!f.repeat&&(f.preventDefault(),i.querySelector(".picker button:last-child").click()),f.key==="Tab"&&a()))};return window.addEventListener("keydown",l,!0),window.addEventListener("pointermove",o),window.addEventListener("pointerdown",o),()=>{window.removeEventListener("keydown",l,!0),window.removeEventListener("pointermove",o),window.removeEventListener("pointerdown",o)}}function C4(){let i=document.createElement("canvas");i.width=i.height=1536;let e=i.getContext("2d"),t=35,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;e.fillStyle="#0a192b",e.fillRect(0,0,1536,1536);for(let o=0;o<96;o++){let l=n()*1536,f=n()*1536,c=30+n()**3*202,u=e.createRadialGradient(l,f,0,l,f,c);u.addColorStop(0,"#c16c343d"),u.addColorStop(1,"#90522500"),e.fillStyle=u,e.fillRect(l-c,f-c,c*2,c*2),e.save(),e.translate(l,f),e.rotate(n()*1.4);for(let d=0;d<700;d++){let h=(n()-.5)*c*1.76,g=(n()-.5)*c*1.7;n()>Math.hypot(h,g)/c&&(e.fillStyle=["#ffd692","#eeb887","#ffca76","#af8357","#8497ad"][d%5],e.fillRect(Math.floor(h/5)*5,g,.66+n()*.86,n()*2.4))}e.restore()}function r(o,l,f){e.beginPath();for(let c=0;c<=1536;c+=3)e.lineTo(c,l+99*Math.sin(c*Math.PI/384)+28*Math.cos(c*Math.PI/96)+26*Math.sin(c*Math.PI/256));e.strokeStyle=f,e.lineWidth=o,e.stroke()}for(let o of[413,1160])r(74,o,"#836846"),r(71,o,"#07162b"),r(59,o,"#0b2038");for(let o=0;o<18;o++){e.beginPath();let l=n()*1536,f=n()*1536;e.moveTo(l,f),e.bezierCurveTo(l+270,f-272,l-90,f-249,l+369,f-478),e.lineWidth=.95,e.strokeStyle="#d09b61",e.stroke()}let a=new en(i);a.wrapS=a.wrapT=Zi,a.anisotropy=4;let s=new nt(new wt(6800,6800).rotateX(-Math.PI/2),new pt({uniforms:{city:{value:a},flow:{value:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`
 varying vec3 p;uniform sampler2D city;uniform float flow;void main(){
 vec2 q=vec2(p.x,p.z-flow);q+=vec2(25.*sin(q.y*.007),12.*cos(q.x*.012));
 vec3 col=texture2D(city,q/1140.).rgb;
 float haze=smoothstep(270.,2130.,length(p.xz));
 gl_FragColor=vec4(mix(col*vec3(1.94,1.58,1.31)+vec3(.006,.024,.049),vec3(.21,.265,.40),haze),1.);}`}));return s.position.y=-325,{g:s,move(o){s.material.uniforms.flow.value=o*24},dispose(){a.dispose()}}}function E4(){let i=document.createElement("canvas");i.width=512,i.height=160;let e=i.getContext("2d"),t=75,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;e.scale(1,.52);for(let o=0;o<185;o++){let l=68+n()*373,f=175-56*Math.sin(l*.006)+n()*61,c=12+n()*54,u=e.createRadialGradient(l,f,1,l,f,c);u.addColorStop(0,"#7797cc70"),u.addColorStop(.65,"#6681b136"),u.addColorStop(1,"#40598800"),e.fillStyle=u,e.fillRect(l-c,f-c,c*2,c*2)}let r=new en(i),a=new zt,s=new Pi({map:r,transparent:!0,depthWrite:!1,opacity:.52});for(let o=0;o<148;o++){let l=new Ji(s);l.position.set((n()-.5)*2400,-80-n()*140,n()*2200-1100),l.userData.start=l.position.z,l.scale.set(165+n()*430,55+n()*90,1),a.add(l)}return{root:a,move(o){for(let l of a.children)l.position.z=(l.userData.start+1100+o*19)%2200-1100},dispose(){r.dispose()}}}var Jt=3,Nd=0,vi=!1,Dr=!1;function Fd(i,e){vi=!1,Jt=3;let t=new Xn({powerPreference:"high-performance",antialias:!0}),n=new Pt,r=new Bt(43,1,.07,4400);i.append(t.domElement),i.classList.add("flight8");let a=Cd(n),s=Id(n,!0),o=Ld(t,n,r,!0),l=w1(t,!0),f=Pd(),c=C4(),u=E4(),d=T1(t,r);n.add(c.g,u.root,f.root,new On(13427711,6323108,1.57));let h=n.children.find(b=>b.isHemisphereLight),g=new Tn(16763545,2.35);g.position.set(-100,65,160),n.add(g);let x=new Tn(9420799,1.55);x.position.set(120,12,-55),n.add(x);let m=document.createElement("canvas");m.width=m.height=96;let p=m.getContext("2d"),_=p.createRadialGradient(48,48,0,48,48,48);for(let[b,I]of[[0,"#fffde3"],[.12,"#fff1abed"],[.26,"#ffb25768"],[1,"#ff973000"]])_.addColorStop(b,I);p.fillStyle=_,p.fillRect(0,0,96,96);let w=new en(m),y=new Ji(new Pi({map:w,blending:pi,depthWrite:!1,transparent:!0}));f.root.scale.z=Ie.type==="A321neo"?1.18:Ie.type==="737-800"?1.05:1,y.position.set(-17.4,1.13,3.88),y.scale.set(1.24,1.24,1),f.root.add(y);let P=new H,C=!0,v=!0,S=document.createElement("div");S.className="views pill",i.append(S);let z=()=>{i.classList.toggle("trackside",Jt===1),i.classList.toggle("aboard",Jt===3),[...S.children].forEach((b,I)=>b.className=I===Jt?"sel":"")};(e?["Chase","Air to air","Forward","Window seat"]:["\u4E91\u4E0A\u8FFD\u5149","\u51CC\u7A7A\u4F34\u98DE","\u524D\u65B9\u4E4B\u5883","\u8237\u7A97\u5EA7"]).forEach((b,I)=>{let E=document.createElement("button");E.textContent=b,E.onclick=()=>{C=vi||Jt===3||I===3||Jt===2||I===2,Jt=I,v=!0,z()},S.append(E)}),z();let T=document.createElement("button");T.className="closer glass",i.append(T);let D=()=>T.textContent=Dr?e?"Pull back":"\u62C9\u8FDC":e?"Closer":"\u8FD1\u770B";T.onclick=()=>{Dr=!Dr,v=!0,D()},D();let N=document.createElement("div");N.className="picker pill airControls",i.append(N);let U=document.createElement("button");N.append(U);let L=()=>U.textContent=vi?e?"\u25B6 Play":"\u25B6 \u7EE7\u7EED":e?"\u2161 Pause":"\u2161 \u6682\u505C";return U.onclick=()=>{vi=!vi,L()},L(),{aboard(){Jt!==3&&S.children[3].click()},invalidate(){v=!0},paused:()=>vi,draw(b){if(d.resize(b,vi,Jt===3)&&(v=!0),vi&&!v)return;vi||(Nd+=b);let I=Nd,E=f.root;E.rotation.z=Jt===3?0:.094*Math.sin(I*.203)-.045,E.rotation.x=Jt===3?.015:.015+.017*Math.sin(I*.23),E.position.y=.52*Math.sin(I*.59),E.updateMatrixWorld(),Jt!==3&&(c.move(I),u.move(I)),f.update(I);let B=new H,F=new H;Jt===1&&(B.set(Dr?11:33+2*Math.sin(I*.13),Dr?3.3:8.1+1.4*Math.sin(I*.22),Dr?-24:-36),F.set(0,.84,Dr?-9:0)),Jt===0&&(B.set(-12+8*Math.sin(I*.11),13,49),F.set(0,0,-4)),Jt===2&&(B.set(0,2.6,-17),F.set(0,-6,-72)),Jt===3&&(B.set(-2.08,.89,-10.14),F.set(-14.5,1.88,1.45)),Jt>=2&&(B.applyMatrix4(E.matrixWorld),F.applyMatrix4(E.matrixWorld));let k=C||vi||Jt>=2?1:1-Math.exp(-b*3.4);r.position.lerp(B,k),P.lerp(F,k),r.lookAt(P),Jt>=2&&r.rotateZ(-E.rotation.z*.6),Jt===3&&(r.rotateY(-.115),r.rotateZ(.049));let q=Jt===3;c.g.visible=u.root.visible=!q,h.intensity=q?.075:1.57,g.intensity=q?.005:2.35,x.intensity=q?.035:1.55,a(q,I,r),r.updateMatrixWorld(),s(r,I,q),q?(t.setScissor(innerWidth*.045,innerHeight*.041,innerWidth*.91,innerHeight*.918),t.setScissorTest(!0),t.render(n,r),t.setScissorTest(!1),l.draw(I)):o.draw(I,!1),C=v=!1},dispose(){w.dispose(),c.dispose(),u.dispose(),f.dispose(),o.dispose(),l.dispose(),ur(t,n)}}}var R4=new Mr;function Mc(i){let e=new on,t=0;function n(){R4.load(i,r=>{e.image=r.image,e.needsUpdate=!0},void 0,()=>{++t<3?setTimeout(n,t*1200):failure()})}return n(),e}var A1=Mc("terrain.webp?v=12"),C1=Mc("fine11.webp?v=12"),E1=Mc("close11.webp?v=12");A1.flipY=C1.flipY=E1.flipY=!1;function Ud(i){let e=new Pt,t=new wn,n={dem:{value:A1},detail:{value:C1},peak:{value:E1},rect:{value:new Rt},zoom:{value:1}},r=new nt(new wt(2,2,210,142),new pt({uniforms:n,side:Ft,vertexShader:`uniform sampler2D dem,detail,peak;uniform vec4 rect;uniform float zoom;varying vec2 loc,uv1a,wp;
 void main(){
 vec2 p=position.xy*vec2(1.,1.09);wp=rect.xy+vec2(.5+.5*p.x,.5-.5*p.y)*rect.zw;
 loc=(wp+vec2(84500.,32000.))/vec2(153500.,83000.);
 float lat=radians(42.-wp.y/11100.);
 uv1a=(vec2((wp.x/8400.+303.)/360.*1024.,512.*(1.-asinh(tan(lat))/3.14159265))-vec2(850.,376.))/vec2(22.,18.);
 float h=textureLod(dem,loc,0.).r;
 gl_Position=vec4(p.x,p.y+h*.016/(1.+zoom*.38),-h*.07,1.);}`,fragmentShader:`uniform sampler2D dem,detail,peak;uniform float zoom;varying vec2 loc,uv1a,wp;
 float field(vec2 p){
 vec2 f=fract(p); f=f*f*(3.-2.*f);
 vec2 i=floor(p);
 vec4 z=fract(vec4(dot(i,vec2(.1237,.3583)))+vec4(0.,.1237,.3583,.482));
 z=fract(z*(z+19.19)*103.31);
 return mix(mix(z.x,z.y,f.x),mix(z.z,z.w,f.x),f.y);
}
float edge(vec2 a){return min(min(a.x,1.-a.x),min(a.y,1.-a.y));}
 void main(){
 vec3 base=vec3(.036,.103,.172),v=texture2D(dem,loc).rgb;
 vec3 hi=vec3(0.);
 if(zoom>1.15)hi=texture2D(detail,uv1a).rgb;
 float w=smoothstep(0.,.034,edge(uv1a))*smoothstep(1.15,5.,zoom);
 vec2 uv12=(uv1a*vec2(88.,72.)-vec2(46.,18.))/16.;
 float dw12=smoothstep(0.,.055,edge(uv12))*smoothstep(6.,19.,zoom);
 if(zoom>6.)hi=mix(hi,texture2D(peak,uv12).rgb,dw12);
 float h=mix(v.r*1785.,hi.r*1530.,w);
 float shade=mix(v.g-.445,(hi.g-.494)*1.18+(hi.b-.49)*.29,w);
 vec3 rock=base+min(h/1300.,1.)*vec3(.092,.181,.209)+vec3(.152,.311,.396)*shade;
 rock*=.94+.14*smoothstep(12.,400.,h);
 if(zoom>6.&&h>38.){
 if(zoom>12.){
 float textureScale=smoothstep(12.,64.,zoom)*smoothstep(36.,215.,h);
 vec2 ground=wp*vec2(.18,.24);
 float grain=field(ground)*.55+field(ground*2.31)*.3+field(ground*5.12)*.15;
 rock*=1.+textureScale*(grain-.5)*.45;}
 float interval=100.;float f=h/interval;
 float dw=max(fwidth(f),.001);
 float isoline=1.-smoothstep(dw*.35,dw*1.24,abs(fract(f+.5)-.5));
 rock+=vec3(.053,.092,.111)*isoline*smoothstep(6.,21.,zoom)*(1.-smoothstep(.18,.46,dw));
 }
 gl_FragColor=vec4(mix(base,rock,smoothstep(0.,.045,edge(loc))),1.);
 }`}));return r.frustumCulled=!1,e.add(r),{ready:()=>!!A1.image&&!!C1.image&&!!E1.image,paint(a,s,o,l,f,c,u,d){n.rect.value.set(s,o,l-s,f-o),n.zoom.value=d,i.render(e,t),a.save(),a.drawImage(i.domElement,0,0,c,u),a.restore()},dispose(){A1.dispose(),C1.dispose(),E1.dispose(),r.geometry.dispose(),r.material.dispose()}}}var Bd=-1,R1=Zt.map((i,e)=>[String(e),i.code,i.line(!1),i.line(!0),[i.type,i.from,i.to,...i.org,...sr[i.zone],i.air?"\u822A\u73ED \u98DE\u673A flight "+(i.code.startsWith("CZ")?"\u5357\u822A Airbus":"\u56FD\u822A Boeing"):i.slow?"\u666E\u901F \u7EFF\u76AE\u8F66 \u6C88\u9633\u5C40":"\u9AD8\u94C1 \u52A8\u8F66 \u6C88\u9633\u5C40 "+(i.type==="CRH5A"?"\u548C\u8C10\u53F7":"\u590D\u5174\u53F7"),...i.stops.flatMap(t=>t.slice(0,2))].join(" "),i.line(!1).replace(/桃仙|周水子|浦东|首都|白云|天府|(?<=沈阳|大连|锦州)[北南]/g,"")]),Ua=i=>i.toLowerCase().replace(/机场|车站|高铁站|火车站|[市站]|从|到|至|→|[\s—–>·-]/g,""),Od=i=>'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+i+"</svg>",P4=Od('<circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/>'),I4=Od('<path d="M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3"/>');function kd(i,e,t,n,r,a){let s=document.createElement("div"),o=document.createElement("div"),l=document.createElement("div");s.className="discover",o.className="beacon",l.className="destiny",s.innerHTML='<div class="findbar"><label>'+P4+'<input autocomplete="off" spellcheck="false" maxlength="64"><kbd>/</kbd></label><button class="lucky"></button></div><div class="hits" hidden></div>',i.append(s,o,l);let f=s.querySelector("input"),c=s.querySelector(".lucky"),u=s.querySelector(".hits"),d=(T,D)=>t?D:T,h=0,g=[],x,m,p=e.filter(T=>T[5]<5).map(T=>[T,Ua(T[2]),Ua(T[3]||"")]);p.unshift([[4104,4091,"\u6C88\u9633\u6843\u4ED9\u56FD\u9645\u673A\u573A","Shenyang Taoxian \xB7 SHE","airport",1],"\u6C88\u9633\u6843\u4ED9\u56FD\u9645\u6843\u4ED9","shenyangtaoxianshe"],[[-12308,33735,"\u5927\u8FDE\u5468\u6C34\u5B50\u56FD\u9645\u673A\u573A","Dalian Zhoushuizi \xB7 DLC","airport",1],"\u5927\u8FDE\u5468\u6C34\u5B50\u56FD\u9645\u5468\u6C34\u5B50","dalianzhoushuizidlc"]);function _(){u.hidden=!0,f.blur(),s.classList.remove("expanded")}function w(){x=null,f.value="",o.hidden=!0,l.hidden=!0,clearTimeout(m),_()}function y(T,D){t=T,n=D,w(),f.placeholder=d("\u641C\u8F66\u6B21\u3001\u822A\u73ED\u3001\u5730\u70B9","Search routes & places"),f.setAttribute("aria-label",f.placeholder),c.innerHTML=I4+d("\u968F\u9047\u800C\u5B89","Surprise me")}y(t,n);function P(T){let D=g[T];if(D){if(D.query){f.value=D.query,v();return}if(pc(dc,f.value.trim(),"queries"),w(),D.id){a(D.id);return}n&&document.querySelector("[data-a=home]").click(),x=D.p,o.textContent=D.name+(x[4]==="airport"?d(" \xB7 \u793A\u610F"," \xB7 Illustration"):""),o.hidden=!1,r(x[0],x[1],x[4]==="airport"?66:x[4]==="station"?54:x[4]==="city"?9:24)}}function C(){[...u.querySelectorAll("button")].forEach((T,D)=>T.classList.toggle("hot",D===h))}function v(){u.hidden=!1,s.classList.add("expanded"),h=0;let T=f.value.trim(),D=Ua(T).replace(/shenyangbei/g,"shenyangnorth").replace(/dalianbei/g,"daliannorth");g=R1.filter(b=>!T||D&&Ua(b.join(" ")).includes(D)||b.join(" ").toLowerCase().includes(T.toLowerCase())||D&&Ua(b[5])===D||Ua(b[3]).replace(/north|south|taoxian|zhoushuizi|pudong|capital|baiyun|tianfu/g,"")===D).map(b=>({id:b[0],name:b[1],sub:b[t?3:2]})),T||(g=dc.map(b=>({query:b,name:b,sub:d("\u6700\u8FD1\u641C\u7D22","Recent")})).concat(g));let N=["she","dlc","pvg","pek","can","tfu"].includes(D);N&&(g=g.filter(b=>[Zt[+b.id].from,Zt[+b.id].to].includes(D.toUpperCase())));let U=[];for(let[b,I,E]of p){if(N&&b[4]!=="airport"||!T&&!(b[2]==="\u6C88\u9633\u5317"||b[2]==="\u5927\u8FDE\u5317"||b[2]==="\u672C\u6EAA\u5E02")||T&&!(D&&(I.includes(D)||E.includes(D))||b[2].includes(T)))continue;let B=b[4]==="airport"&&(["she","dlc"].includes(D)||I.startsWith(D)&&T.includes("\u673A\u573A"))?-1:I===D||E===D||b[2]===T?0:I.startsWith(D)||E.startsWith(D)?1:2;U.push({p:b,name:t&&b[3]?b[3]:b[2],score:B*10+b[5],sub:b[4]==="airport"?d("\u673A\u573A","Airport"):b[4]==="station"?d("\u8F66\u7AD9","Station"):b[4]==="city"?d("\u57CE\u5E02","City"):d("\u5730\u70B9","Place")})}U.sort((b,I)=>b.score-I.score),T&&U[0]?.score<10&&g.unshift(U.shift()),g=g.concat(U).slice(0,32),u.replaceChildren();let L=document.createElement("small");L.textContent=g.length?T?d("\u641C\u7D22\u7ED3\u679C","RESULTS"):d("\u63A2\u7D22\u8FBD\u5B81","EXPLORE LIAONING"):d("\u6CA1\u6709\u5339\u914D\uFF0C\u8BD5\u8BD5 G8069 \u6216 \u5927\u8FDE\u5317","No matches \xB7 Try G8069"),u.append(L),g.forEach((b,I)=>{let E=document.createElement("button"),B=document.createElement("strong"),F=document.createElement("span");B.textContent=b.name,F.textContent=b.sub,E.append(B,F),E.onclick=()=>P(I),u.append(E)}),C()}f.oninput=f.onfocus=v,f.onkeydown=T=>{if(!T.isComposing){if(T.key==="Escape")_();else if(T.key==="Enter")P(h);else if(g.length&&["ArrowUp","ArrowDown"].includes(T.key))h=(h+g.length+(T.key==="ArrowUp"?-1:1))%g.length,C(),u.querySelector(".hot")?.scrollIntoView({block:"nearest"});else return;T.preventDefault(),T.stopPropagation()}};function S(T){(T.key==="/"||T.key.toLowerCase()==="k"&&(T.metaKey||T.ctrlKey))&&!i.inert&&T.target!==f&&(T.preventDefault(),f.focus(),f.select())}function z(T){s.contains(T.target)||_()}return document.addEventListener("pointerdown",z),document.addEventListener("keydown",S),c.onclick=()=>{w();let T=R1.findIndex(L=>L[1]===document.querySelector("#head b")?.textContent),D=R1.map((L,b)=>b).filter(L=>L!==Bd&&(!n||L!==T)),N=D[Math.floor(Math.random()*D.length)];Bd=N;let U=R1[N];a(U[0]),l.hidden=!1,l.innerHTML="<small>"+d("\u968F\u9047\u800C\u5B89","SURPRISE")+"\u3000 /\u3000 "+sr[Zt[N].zone][+t]+"</small><b>"+U[1]+"</b><span>"+U[t?3:2]+"</span>",m=setTimeout(()=>l.hidden=!0,3900)},{language:y,clear:w,covers(T,D,N){return x&&Math.abs(x[0]-T)*N<46&&Math.abs(x[1]-D)*N<45},place(T,D){if(!x)return;let[N,U]=T(...x);o.style.transform="translate("+N+"px,"+U+"px) translate(-50%, -100%) translateY(-33px)"},dispose(){w(),document.removeEventListener("pointerdown",z),document.removeEventListener("keydown",S)}}}var yi=(...i)=>new H(...i);function zd(i,e){return L4(i?0:2,e,!0).skin}function L4(i,e,t=!1){let n=i===1,r=i===2,a=!!e&&!r,s=[],o=[],l=[],f=1187115,c=6583691,u=n?14755380:r?16104024:1472196,d=r?1397067:n?12503771:14938106,h=r&&e?1728086:d,g=(N,U,L=0,b=0,I=0,E=s)=>E.push([N,U,L,b,I]),x=(N,U,L,b,I,E,B,F=0,k=s)=>g(!t&&F?new _n(N,U,L,2,F):new Ht(N,U,L),b,I,E,B,k),m=(N,U,L,b,I=s)=>{let E=U.clone().sub(N),B=new Nt(L,L,E.length(),t?4:8);B.applyQuaternion(new Cn().setFromUnitVectors(yi(0,1,0),E.normalize())),g(B,b,...N.clone().lerp(U,.5).toArray(),I)};function p(N,U,L,b,I=s){let E=[],B=[];for(let k=0;k<=U;k++)for(let q=0;q<=L;q++){E.push(...N(k/U,q/L));let re=k*(L+1)+q;k&&q&&B.push(re-L-2,re-1,re,re-L-2,re,re-L-1)}let F=new ft;F.setAttribute("position",new Qe(E,3)),F.setIndex(B),F.computeVertexNormals(),g(F,b,0,0,0,I)}let _=a?n?-4.8:-2.2:-11.78,w=a?n?[[-12,0,0,1.34],[-11.84,.65,.42,1.36],[-11.3,1.13,.7,1.44],[-10,1.43,.97,1.62],[-8.8,1.52,1.23,1.88],[-7,1.59,1.53,2.13],[-5.1,1.62,1.64,2.23]]:[[-12,0,0,1.21],[-11.76,.59,.34,1.24],[-11.1,.95,.49,1.32],[-9.1,1.29,.74,1.52],[-7.8,1.43,1.04,1.79],[-5.7,1.55,1.44,2.09],[-3.45,1.61,1.63,2.22],[-2.2,1.62,1.64,2.23]]:[[-11.82,1.62,1.64,2.23]],y=[];for(let N=0;N<w.length-1;N++)for(let U=0;U<8;U++){let L=U/8;y.push(w[N].map((b,I)=>{let E=w[N+1][I],B=(E-(w[N-1]||w[N])[I])*.5,F=((w[N+2]||w[N+1])[I]-b)*.5;return b+(E-b)*L*L*(3-2*L)+L*(L-1)*((L-1)*B+L*F)}))}y.push(w.at(-1),[11.82,1.62,1.64,2.23]);function P(N){let U=1;for(;U<y.length-1&&y[U][0]<N;)U++;let L=y[U-1],b=y[U],I=(N-L[0])/(b[0]-L[0]);return L.map((E,B)=>E*(1-I)+b[B]*I)}let C=r?.48:n?.57:.64,v=N=>Math.sign(N)*Math.abs(N)**C;function S(N,U,L=0){let[,b,I,E]=P(N);return[(b+L)*v(Math.cos(U)),E+(I+L)*v(Math.sin(U)),N]}if(p((N,U)=>S(y[Math.round(N*(y.length-1))][0],U*Math.PI*2),y.length-1,t?24:64,h),a){let N=n?-10.7:-8.95,U=n?-6.03:-4.34,L=(b,I,E=.026)=>{let B=I*2-1,F=N+(U-N)*b+B*B*(1-b)*.98;return S(F,Math.PI*.5+B*(.57+.26*b),E)};if(p(L,28,36,1387848,o),!t){for(let b of[0,.994])p((I,E)=>L(b+.006*I,E,.044),1,40,5136761);for(let b=0;b<5;b++)p((I,E)=>L(.1+b*.008+.004*I,E,.041),1,30,3556954)}if(!t)for(let b of[0,.48,.52,1])p((I,E)=>L(I,b+.006*E,.042),16,1,c);for(let b of[-1,1]){p((E,B)=>S(-11.32+E*(_+11.32),b>0?.06+.13*B+.13*Math.sin(E*3):Math.PI-.06-.13*B-.13*Math.sin(E*3),.022),32,3,u);let I=(E,B)=>S((n?-11.68:-11.35)+E*(n?.96:1.45),b>0?.37+B*.34+E*.2:Math.PI-(.37+B*.34+E*.2),.036);if(p(I,10,5,595232),p((E,B)=>{let F=I(.06+E*.86,.22+B*.31);return F[0]*=1.025,F[1]+=.012,F},10,3,e===2?16726345:16186623,l),!t){let E=(F,k)=>yi(...L(F,k,.084)),B=b>0?.26:.74;m(E(.14,B),E(.41,B+.07*b),.018,1185825),m(E(.41,B+.07*b),E(.69,B+.095*b),.022,f),p((F,k)=>S(-11.85+F*.029,.18+k*2.8,.022),1,50,4937582),p((F,k)=>S(-11.23+F*1.63,b===1?-.32+k*.033:Math.PI+.32-k*.033,.022),12,1,f);for(let F=0;F<4;F++)p((k,q)=>S(-9.27+F*.128+k*.066,b===1?-.49+q*.2:Math.PI+.49-q*.2,.02),1,5,f);p((F,k)=>S(-10.9+F*(_+10.9),b===1?-.29+k*.029:Math.PI+.29-k*.029,.02),28,1,u)}}}else if(x(2.98,2.86,.11,h,0,2.13,-11.81,.05),e){x(3.08,1.2,.14,f,0,2.83,-11.92,.07);for(let N of[-1,1])x(1.27,.84,.08,2703706,N*.72,2.86,-12,.035,o),x(.46,.29,.1,16766095,N*.96,1.49,-11.93,.05,l);x(3.1,.21,.15,u,0,1.98,-11.93),x(2.84,.6,.38,1584954,0,.59,-11.9,.09)}x(3.04,2.94,.15,f,0,2.13,11.78,.07),x(2.76,2.58,.44,2634561,0,2.08,11.96,.1);let z=11.74-_,T=_+z/2;for(let N of[-1,1]){let U=N*1.626;x(.06,1.13,z,r?1127726:f,U,2.54,T),x(.061,.16,z,u,U,1.77,T),x(.053,.09,z,r?u:c,U,1.03,T);let L=Math.floor((z-2.9)/1.6);for(let b=0;b<L;b++){let I=_+2.2+(z-3.6)/L*(b+.5);if(e&&r){if(!t)for(let B=-3;B<=3;B++)x(.096,.068,1.25,c,U,2.47+B*.13,I);continue}x(.083,.95,1.34,1188147,U,2.55,I,.04);let E=[16767891,16772526,15244373,16761191,9730393][(b*7+i)%5];x(.112,.73,1.13,E,U,2.54,I,.05,l),t||(x(.035,.69,.035,f,N*1.692,2.54,I+.22),x(.028,.061,1.12,16773075,N*1.689,2.834,I,0,l),b%3!==0&&(x(.053,.215,.29,6833201,N*1.69,2.26,I-.23,.025),g(new It(.098,10,6).scale(.52,1.12,.86),3681582,N*1.697,2.405+Math.sin(b)*.042,I-.24)))}if(!t){for(let b of[_+2.9,6.15]){x(.13,.14,1.06,f,U,1.31,b);for(let I=0;I<5;I++)x(.148,.062,.068,11326174,U,1.31,b-.32+I*.14)}for(let b of[_+1,10.98]){x(.082,2.18,1.03,f,U,2.11,b,.03),x(.092,2.12,.95,h,U,2.11,b,.03),x(.112,.8,.58,2177360,U,2.54,b,.05,o),x(.145,.06,.2,u,U,1.81,b);for(let I=0;I<4;I++)x(.112,.028,.64,c,U,1.24+I*.061,b);x(.112,.115,.23,16299334,U,3.04,b,0,l),x(.19,.08,.94,c,U,.99,b)}for(let b of[_+2,9.35])x(.105,1.28,.05,c,U,2.09,b),x(.098,.21,.48,465187,U,3.1,b+.4)}}if(r&&e&&!t){for(let N of[-1,1]){m(yi(N*.24,2.48,-12.06),yi(N*1.02,2.83,-12.06),.028,f),m(yi(N*1.29,1.11,-12.03),yi(N*1.29,2.15,-12.03),.034,c);for(let U=0;U<6;U++)x(1.17,.052,.08,c,0,.88+U*.12,-11.98)}x(1.98,.14,.18,c,0,3.51,-11.88),x(.55,.43,.52,f,0,.58,-12.27)}x(2.7,.56,z-.3,2504260,0,.65,T,.16);for(let N of[a?-2.6:-7.8,8.16])if(x(2.64,.51,3.5,f,0,.49,N,.14),!t)for(let U of[-1,1])for(let L of[-1,1]){let b=(I,E,B,F)=>g(new Nt(I,I,E,20).rotateZ(Math.PI/2),B,U*F,.45,N+L*1.19);b(.435,.24,1319987,1.03),b(.32,.14,c,1.17),b(.185,.28,f,1.28),x(.18,.14,3.14,c,U*1.31,.57,N,.05)}for(let N of[1.2,8.1])if(x(1.75,.17,2.8,9018285,0,3.88,N,.08),!t)for(let U=-7;U<=7;U++)x(1.47,.03,.067,4740969,0,3.976,N+U*.15);if(!t&&(r&&e||!e)){for(let N of[-1,1])m(yi(N*.47,3.9,-6),yi(N*.36,4.68,-3.7),.045,f),m(yi(N*.36,4.68,-3.7),yi(N*.39,5.43,-5.66),.038,c);x(1.95,.08,.13,f,0,5.46,-5.66)}let D=t?{skin:Fa([...s,...l,...o])}:Object.fromEntries(Object.entries({skin:s,lights:l,glass:o}).filter(([,N])=>N.length).map(([N,U])=>[N,Fa(U)]));for(let N of Object.values(D))e===2&&N.rotateY(Math.PI);return D}var kn=Uint8Array,Ba=Uint16Array,D4=Int32Array,Gd=new kn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Hd=new kn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),N4=new kn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Vd=function(i,e){for(var t=new Ba(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new D4(t[30]),n=1;n<30;++n)for(var a=t[n];a<t[n+1];++a)r[a]=a-t[n]<<5|n;return{b:t,r}},Wd=Vd(Gd,2),qd=Wd.b,F4=Wd.r;qd[28]=258,F4[258]=28;var Xd=Vd(Hd,0),U4=Xd.b,cg=Xd.r,Tc=new Ba(32768);for(yt=0;yt<32768;++yt)ki=(yt&43690)>>1|(yt&21845)<<1,ki=(ki&52428)>>2|(ki&13107)<<2,ki=(ki&61680)>>4|(ki&3855)<<4,Tc[yt]=((ki&65280)>>8|(ki&255)<<8)>>1;var ki,yt,Qs=(function(i,e,t){for(var n=i.length,r=0,a=new Ba(e);r<n;++r)i[r]&&++a[i[r]-1];var s=new Ba(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new Ba(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var f=r<<4|i[r],c=e-i[r],u=s[i[r]-1]++<<c,d=u|(1<<c)-1;u<=d;++u)o[Tc[u]>>l]=f}else for(o=new Ba(n),r=0;r<n;++r)i[r]&&(o[r]=Tc[s[i[r]-1]++]>>15-i[r]);return o}),eo=new kn(288);for(yt=0;yt<144;++yt)eo[yt]=8;var yt;for(yt=144;yt<256;++yt)eo[yt]=9;var yt;for(yt=256;yt<280;++yt)eo[yt]=7;var yt;for(yt=280;yt<288;++yt)eo[yt]=8;var yt,Yd=new kn(32);for(yt=0;yt<32;++yt)Yd[yt]=5;var yt;var B4=Qs(eo,9,1);var O4=Qs(Yd,5,1),bc=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},ii=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},wc=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},k4=function(i){return(i+7)/8|0},z4=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new kn(i.subarray(e,t))};var G4=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ri=function(i,e,t){var n=new Error(e||G4[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ri),!t)throw n;return n},H4=function(i,e,t,n){var r=i.length,a=n?n.length:0,s=r*8,o=!t,l=e.i,f=o||l!=2,c=e.f||0,u=e.p||0,d=e.b||0,h=e.l,g=e.d,x=e.m,m=e.n;if(!r||c&&!h)return o?new kn(0):t.subarray(0,e.b||0);o&&(t=new kn(r*3));var p=function(me){var He=t.length;if(me>He){var oe=new kn(Math.max(He*2,me));oe.set(t),t=oe}};do{if(!h){c=ii(i,u,1);var _=ii(i,u+1,3);if(u+=3,_)if(_==1)h=B4,g=O4,x=9,m=5;else if(_==2){var C=ii(i,u,31)+257,v=ii(i,u+10,15)+4,S=C+ii(i,u+5,31)+1;u+=14;for(var z=new kn(S),T=new kn(19),D=0;D<v;++D)T[N4[D]]=ii(i,u+D*3,7);u+=v*3;for(var N=bc(T),U=(1<<N)-1,L=Qs(T,N,1),D=0;D<S;){var b=L[ii(i,u,U)];u+=b&15;var w=b>>4;if(w<16)z[D++]=w;else{var I=0,E=0;for(w==16?(E=3+ii(i,u,3),u+=2,I=z[D-1]):w==17?(E=3+ii(i,u,7),u+=3):w==18&&(E=11+ii(i,u,127),u+=7);E--;)z[D++]=I}}var B=z.subarray(0,C),F=z.subarray(C);x=bc(B),m=bc(F),h=Qs(B,x,1),g=Qs(F,m,1)}else ri(1);else{var w=k4(u)+4,y=i[w-4]|i[w-3]<<8,P=w+y;if(P>r){l&&ri(0);break}f&&p(d+y),t.set(i.subarray(w,Math.min(P,w+t.length-d)),d),e.b=d+=y,e.p=u=P*8,e.f=c;continue}if(u>s){l&&ri(0);break}}f&&p(d+131072);for(var k=(1<<x)-1,q=(1<<m)-1,re=u;;re=u){var I=h[wc(i,u)&k],ue=I>>4;if(u+=I&15,u>s){l&&ri(0);break}if(I||ri(2),ue<256)t[d++]=ue;else if(ue==256){re=u,h=null;break}else{var Z=ue-254;if(ue>264){var D=ue-257,he=Gd[D];Z=ii(i,u,(1<<he)-1)+qd[D],u+=he}var Le=g[wc(i,u)&q],Ue=Le>>4;Le||ri(3),u+=Le&15;var F=U4[Ue];if(Ue>3){var he=Hd[Ue];F+=wc(i,u)&(1<<he)-1,u+=he}if(u>s){l&&ri(0);break}f&&p(d+131072);var Te=d+Z;if(d<F){var Ve=a-F,_e=Math.min(F,Te);for(Ve+d<0&&ri(3);d<_e;++d)t[d]=n[Ve+d]}for(;d<Te;++d)t[d]=t[d-F]}}e.l=h,e.p=re,e.b=d,e.f=c,h&&(c=1,e.m=x,e.d=g,e.n=m)}while(!c&&(f||d<t.length));return d!=t.length&&o?z4(t,0,d):t.subarray(0,d)};var V4=new kn(0);var W4=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ri(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},q4=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Zd(i,e){var t=W4(i),n=i.length-t-8,r=q4(i);return(n<0||r>n*1032)&&ri(6,"invalid gzip data"),H4(i.subarray(t,-8),{i:2},e&&e.out||new kn(r),e&&e.dictionary)}var X4=typeof TextDecoder<"u"&&new TextDecoder,Y4=0;try{X4.decode(V4,{stream:!0}),Y4=1}catch{}var to,Nr,no,Jd=[],P1;function Z4(){if(P1)return;[to,Nr,no]=JSON.parse(new TextDecoder().decode(Zd((()=>{let e=window.bytes12,t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t})())));for(let e in to)to[e]=to[e].map(t=>{let n=1e8,r=n,a=-n,s=a;for(let o=0;o<t.length;o+=2)n=Math.min(n,t[o]),s=Math.max(s,t[o]),r=Math.min(r,t[o+1]),a=Math.max(a,t[o+1]);return{a:t,l:n,r:s,t:r,b:a}});let i="\u6C88\u9633 \u5927\u8FDE \u978D\u5C71 \u629A\u987A \u672C\u6EAA \u4E39\u4E1C \u9526\u5DDE \u76D8\u9526 \u961C\u65B0 \u671D\u9633 \u8425\u53E3 \u846B\u82A6\u5C9B \u8FBD\u9633 \u94C1\u5CAD".split(" ");Nr.forEach(e=>{e[5]=e[4]==="city"&&i.includes(e[2].replace(/市$/,""))?0:e[4]==="station"?1:e[4]==="city"?2:e[4]==="town"?3:e[4]==="road"?5:4}),Nr.sort((e,t)=>e[5]-t[5]),no=Zt.map(e=>e.path),P1=no.map(e=>{let t=0,n=e.map(([r,a],s)=>(s&&(t+=Math.hypot(r-e[s-1][0],a-e[s-1][1])),t));return Jd.push(t),r=>{let a=Math.max(0,Math.min(t,r*t)),s=1,o=e.length-1;for(;s<o;){let f=s+o>>1;n[f]<a?s=f+1:o=f}let l=(a-n[s-1])/(n[s]-n[s-1]||1);return e[s].map((f,c)=>e[s-1][c]*(1-l)+f*l)}})}var io;function J4(){if(!io){io={};for(let[i,e]of Object.entries(to)){let t=new Map,n=i==="street"?520:2400;for(let r of e){let a=Math.floor((r.l+r.r)/2/n)*2e3+Math.floor((r.t+r.b)/2/n),s=t.get(a);s||(s={path:new Path2D,l:1/0,t:1/0,r:-1/0,b:-1/0},t.set(a,s)),s.l=Math.min(s.l,r.l),s.r=Math.max(s.r,r.r),s.t=Math.min(s.t,r.t),s.b=Math.max(s.b,r.b);let o=r.a;s.path.moveTo(o[0],o[1]);for(let l=2;l<o.length;l+=2)s.path.lineTo(o[l],o[l+1])}io[i]=Array.from(t.values())}}}var Pn=-3600,In=12e3,at=1,Ac=!1;function Kd(i,e,t,n,r,a,s){Z4(),J4();let o=i.querySelector("canvas"),l=o.getContext("2d"),f=new Xn({alpha:!0,antialias:!0}),c=new Pt,u=new br(-1,1,1,-1,.1,3e3),d=Ud(f),h=!1;i.append(f.domElement),u.position.set(0,1900,800),u.lookAt(0,0,0),c.add(new On(16777215,10269132,2.3));let g=new Tn(16777215,2.1);g.position.set(-1,2,1),c.add(g);let x=[!1,!0].map(oe=>[0,1,2].map(V=>zd(oe,V))),m=new En({vertexColors:!0,side:Ft}),p=[],_,w,y,P,C,v=!0,S=null,z=0;P1.forEach((oe,V)=>{let ee=V>=16,Y=V<10;for(let Q=0;Q<1;Q++){let j=[];if(!ee)for(let ge=0;ge<4;ge++){let Be=new nt(x[+Y][ge===0?1:ge===3&&Y?2:0],m);j.push(Be),c.add(Be)}let Se=document.createElement("button");Se.className="vehicle "+(ee?"jet":""),i.append(Se),Se.innerHTML=ee?"\u2708":"",Se.title=Zt[V].code+" \xB7 "+Zt[V].line(e),Se.setAttribute("aria-label",Se.title),Se.onclick=()=>{Ac||a(V)},p.push({fn:oe,i:V,j:Q,cars:j,tag:Se,air:ee,fast:Y})}});function T(oe,V){return[P+(oe-Pn)*y,C+(V-In)*y]}let D=new Map;for(let oe of Nr){let V=Math.floor(oe[0]/1600)*2e3+Math.floor(oe[1]/1600);D.has(V)||D.set(V,[]),D.get(V).push(oe)}let N=Nr.filter(oe=>oe[5]<=2),U=new Map,L=no.map(oe=>{let V=new Path2D;return oe.forEach(([ee,Y],Q)=>Q?V.lineTo(ee,Y):V.moveTo(ee,Y)),V}),b=new Path2D;for(let oe of io.land)b.addPath(oe.path);let I=(oe,V)=>Math.min(1,Math.max(0,(at-oe)/(V-oe))),E=i.querySelector("output"),B=Array.from({length:6},()=>[]),F=Array.from({length:150},(oe,V)=>[Math.cos(V*55)*(V%43)**1.5*.14,Math.sin(V*55)*(V%43)**1.5*.14*.7]),k=0;function q(){k=Math.floor(Date.now()/6e4);let{day:oe,gold:V}=Ea();_=innerWidth,w=innerHeight;let ee=Math.min(devicePixelRatio,2);y=w/52e3*at,P=(_-(t?document.querySelector("#panel").clientWidth:0))/2,C=w*.5,(o.width!==Math.round(_*ee)||o.height!==Math.round(w*ee))&&(o.width=Math.round(_*ee),o.height=Math.round(w*ee),f.setPixelRatio(ee),f.setSize(_,w),Object.assign(u,{left:-_/2,right:_/2,top:w/2,bottom:-w/2}),u.updateProjectionMatrix()),l.setTransform(ee,0,0,ee,0,0),l.fillStyle="#03152c",l.fillRect(0,0,_,w);let Y=Pn-P/y,Q=In-C/y,j=Y+_/y,Se=Q+w/y;function ge(xe,Ce,fe=0,Ke=0,Ee=1){if(!(Ee<=0)){l.save(),l.globalAlpha=Ee,l.translate(P-Pn*y,C-In*y),l.scale(y,y),l.strokeStyle=Ce,l.fillStyle=Ce,l.lineWidth=fe/y;for(let ye of io[xe])ye.r<Y||ye.l>j||ye.b<Q||ye.t>Se||(fe?l.stroke(ye.path):l.fill(ye.path));l.restore()}}if(l.save(),l.translate(P-Pn*y,C-In*y),l.scale(y,y),l.clip(b),l.setTransform(ee,0,0,ee,0,0),d.ready()&&(d.paint(l,Y,Q,j,Se,_,w,at),h=!0),l.restore(),oe||V){if(l.save(),l.globalCompositeOperation="screen",oe&&(l.fillStyle="rgba(52,105,145,"+oe*.23+")",l.fillRect(0,0,_,w)),V){let xe=!1,Ce=l.createLinearGradient(xe?_:0,0,xe?0:_,w);Ce.addColorStop(0,"rgba(255,137,65,"+V*.22+")"),Ce.addColorStop(1,"rgba(95,109,209,"+V*.03+")"),l.fillStyle=Ce,l.fillRect(0,0,_,w)}l.restore()}if(ge("land","#356889",1.1),at<3){l.font="italic 15px Georgia,serif",l.fillStyle="#79a9c9";for(let[xe,Ce,fe]of[[-15800,22400,e?"Bo Hai":"\u6E24\u3000\u6D77"],[3950,30700,e?"Yellow Sea":"\u9EC4\u3000\u6D77"]])l.fillText(fe,...T(xe,Ce))}if(ge("lake","#075080",0,2),ge("water","#246698",Math.min(5,.82+at*.048),5),at>7&&ge("street","#344d66",Math.min(3,.61+at*.016),0,I(7,15)*.83),at>2&&ge("road","#46607a",Math.min(4,.5+at*.024),.6,I(2,5)),ge("major",at>4?"#a18266":"#726352aa",Math.min(5,.55+at*.03)),ge("rail","#78a0c185",1+I(3,18)*1.25),at<7)for(let[xe,Ce,,,fe,Ke]of N){if(Ke>0&&!(Ke===2&&at>1.7))continue;let Ee=P+(xe-Pn)*y,ye=C+(Ce-In)*y,R=Ke===0?53:21;if(Ee<-60||Ee>_+60||ye<-60||ye>w+60)continue;l.save(),l.globalAlpha=(1-.85*oe)*(1-I(4,7));let M=l.createRadialGradient(Ee,ye,0,Ee,ye,R);if(M.addColorStop(0,"#ffa44866"),M.addColorStop(1,"#ff963000"),l.fillStyle=M,l.fillRect(Ee-R,ye-R,R*2,R*2),at<4){l.fillStyle="#ffd899ab";for(let X of F)l.fillRect(Ee+X[0],ye+X[1],1,1)}l.restore()}no.forEach((xe,Ce)=>{let fe=Ce>=16,Ke=t&&Ce===Ie.i;r&&!t&&r!==(fe?3:Ce<10?1:2)||(l.save(),l.translate(P-Pn*y,C-In*y),l.scale(y,y),l.strokeStyle=fe?"#addcff":Ce<10?"#61caff":"#ffad49",l.globalAlpha=Ke?1:t?.12:fe?.34:.39,l.lineWidth=(Ke?3:fe?1:1.8+I(2,14)*.7)/y,l.shadowColor=l.strokeStyle,l.shadowBlur=ue||at>7?0:Ke?8:3,l.stroke(L[Ce]),l.restore())});let Be=[];l.textAlign="center";let ze=N;if(at>4){for(let xe of B)xe.length=0;ze=[];for(let xe=Math.floor(Y/1600);xe<=Math.floor(j/1600);xe++)for(let Ce=Math.floor(Q/1600);Ce<=Math.floor(Se/1600);Ce++){let fe=D.get(xe*2e3+Ce);if(fe)for(let Ke of fe)Ke[0]>=Y&&Ke[0]<=j&&Ke[1]>=Q&&Ke[1]<=Se&&B[Ke[5]].push(Ke)}for(let xe of B)ze.push(...xe)}for(let[xe,Ce,fe,Ke,Ee,ye]of ze){if(at<[0,2.4,1.65,5,15,26][ye])continue;let R=P+(xe-Pn)*y,M=C+(Ce-In)*y;if(_e.covers(xe,Ce,y)||R<18||R>_-18||M<94||M>w-56)continue;let X=e?Ke:fe;if(!X)continue;!e&&ye===0&&(X=X.replace(/市$/,""));let ae=[17,14,14,13,12,11][ye];l.font="500 "+ae+"px Arial, sans-serif";let J=ae+X,ce=U.get(J);ce||(ce=l.measureText(X).width/2+8,U.set(J,ce));let pe=Math.floor(M/32),te=!1;for(let ne=pe-1;ne<=pe+1&&!te;ne++){let de=Be[ne];if(de){for(let O=0;O<de.length;O+=3)if(Math.abs(R-de[O])<ce+de[O+2]&&Math.abs(M-de[O+1])<ae+10){te=!0;break}}}te||((Be[pe]??=[]).push(R,M,ce),l.fillStyle=ye===1?"#97efff":ye===0?"#fff":ye===5?"#89a4bb":"#bfd8ee",l.strokeStyle="#091d35",l.lineWidth=3,l.strokeText(X,R,M-9),l.fillText(X,R,M-9),ye<3&&(l.beginPath(),l.arc(R,M,ye===0?3:2,0,7),l.fill()))}if(at>14){l.save(),l.globalAlpha=.86*I(14,34);for(let[xe,Ce,fe,Ke]of[[4104,4091,"SHE",-.51],[-12308,33735,"DLC",1.37]]){let[Ee,ye]=T(xe,Ce);if(Ee<-300||Ee>_+300||ye<-300||ye>w+300)continue;l.save(),l.translate(Ee,ye),l.rotate(Ke);let R=Math.max(.32,y),M=302*R;l.fillStyle="#132434",l.strokeStyle="#88b9d3",l.lineWidth=1,l.beginPath(),l.roundRect(11*R,-M/2,12*R,M,1.8),l.fill(),l.stroke(),l.fillStyle="#bde9ff";for(let X=-.46;X<.5;X+=.055)l.fillRect(16*R,X*M,1.5*R,5*R);for(let X of[-1,1])for(let ae=0;ae<4;ae++)l.fillRect((12+ae*2.7)*R,X*M*.47,1.1*R,6*R);l.strokeStyle="#f5bd7c",l.beginPath(),l.moveTo(6*R,-M*.39),l.lineTo(6*R,M*.39),l.stroke(),l.fillStyle="#87bdd4",l.fillRect(-28*R,-40*R,17*R,80*R);for(let X=-3;X<=3;X++)l.fillRect(-11*R,X*11*R,8*R,3*R);l.restore()}l.restore()}if(at>18){l.save(),l.globalAlpha=I(18,42);for(let[xe,Ce,fe,,Ke]of ze){if(Ke!=="station")continue;let[Ee,ye]=T(xe,Ce);if(!(Ee<0||ye<0||Ee>_||ye>w)&&!(fe==="\u6843\u4ED9\u673A\u573A"||fe==="\u673A\u573A")){l.save(),l.translate(Ee,ye+6),l.scale(.65+I(22,90),.65+I(22,90)),l.fillStyle="#091e31",l.strokeStyle="#7cdefa",l.lineWidth=.8,l.beginPath(),l.roundRect(-10,-4,20,10,2),l.fill(),l.stroke();for(let R=-6;R<=6;R+=3)l.fillStyle="#e6bb80",l.fillRect(R,-1,1.45,4);l.fillStyle="#91d4f4",l.fillRect(-12,-5,24,2),l.restore()}}l.restore()}let Oe=[.2,.5,1,2,5,10,20,50,100].filter(xe=>xe*100*y<115).pop()||.2,G=E,Ge=Oe+":"+e;G.dataset.id!==Ge&&(G.dataset.id=Ge,G.innerHTML='<span style="width:'+Oe*100*y+'px">'+Oe+" km</span>\u3000"+(e?"Demo":"\u6F14\u793A")+' \xB7 <a href="https://www.openstreetmap.org/copyright" target="_blank">\xA9 OpenStreetMap</a> \xB7 Natural Earth \xB7 Mapzen'),G.firstChild.style.width=Oe*100*y+"px",v=!1}let re=null,ue=!1,Z=new Map,he=0,Le=matchMedia("(prefers-reduced-motion: reduce)");function Ue(oe,V,ee,Y,Q){let j=Math.hypot(oe-Pn,V-In),Se=Math.min(at,ee,j>1?35e3/j:1e6);re={arc:Se<Math.min(at,ee)*.72?Math.max(1,Se):0,ax:Pn,ay:In,az:at,x:oe,y:V,z:ee,duration:Le.matches?0:Y,when:performance.now(),done:Q}}function Te(oe){if(he=oe,!re)return;let V=re,ee=V.duration?Math.min(1,Math.max(0,(performance.now()-V.when)/V.duration)):1,Y=V.wheel?1-(1-ee)**3:ee*ee*(3-2*ee);at=V.az*(V.z/V.az)**Y;let Q=Math.abs(V.z-V.az)<1e-5?Y:(1/V.az-1/at)/(1/V.az-1/V.z);if(V.arc&&!V.wheel){let j=Math.min(V.arc,V.az,V.z),Se=(1-Y)*2*Y;at=Math.max(1,Math.exp((1-Y)*(1-Y)*Math.log(V.az)+Y*Y*Math.log(V.z)+Se*Math.log(j*j/Math.sqrt(V.az*V.z)))),Q=Y*Y*(3-2*Y)}Pn=V.ax+(V.x-V.ax)*Q,In=V.ay+(V.y-V.ay)*Q,ue=ee<1,v=!0,ue||(re=null,V.done?.())}function Ve(oe,V=P,ee=C){let Y=Math.min(160,Math.max(1,(re?.wheel?re.z:at)*oe));Ue(Pn+(V-P)/y*(1-at/Y),In+(ee-C)/y*(1-at/Y),Y,265),re.wheel=!0}i.onwheel=oe=>{oe.target.closest(".discover")||(oe.preventDefault(),Ve(Math.exp(-Math.max(-1,Math.min(1,oe.deltaY*(oe.ctrlKey?.012:oe.deltaMode?.049:.0028)))),oe.clientX,oe.clientY))},i.onpointerdown=oe=>{Ac=!1,!oe.target.closest("button,a,.discover,input")&&(re=null,ue=!1,S=[oe.clientX,oe.clientY],Z.set(oe.pointerId,S),i.setPointerCapture(oe.pointerId))},i.onpointermove=oe=>{if(!Z.has(oe.pointerId))return;let V=Z.get(oe.pointerId),ee=[oe.clientX,oe.clientY];if(Z.set(oe.pointerId,ee),Z.size===2){let Y=[...Z.values()].find(j=>j!==ee),Q=at;at=Math.min(160,Math.max(1,at*Math.hypot(ee[0]-Y[0],ee[1]-Y[1])/Math.max(1,Math.hypot(V[0]-Y[0],V[1]-Y[1])))),Pn+=((V[0]+Y[0])/2-P-((ee[0]+Y[0])/2-P)*Q/at)/y,In+=((V[1]+Y[1])/2-C-((ee[1]+Y[1])/2-C)*Q/at)/y,y*=at/Q}else Pn-=(ee[0]-V[0])/y,In-=(ee[1]-V[1])/y;v=Ac=!0},i.onpointerup=i.onpointercancel=oe=>{Z.delete(oe.pointerId),Z.size||(S=null)},i.querySelectorAll("[data-zoom]").forEach(oe=>oe.onclick=()=>{let V=+oe.dataset.zoom;V?Ve(V):(_e.clear(),Ue(-3600,12e3,1,700))});let _e=kd(i,Nr,e,t,(oe,V,ee)=>Ue(oe,V,ee,1150),oe=>a(+oe));function me(oe=3.45){let[V,ee]=P1[Ie.i](hn().f);Ie.air&&(ee>37500||V<-33e3)&&([V,ee]=Ie.path.findLast(Q=>Q[1]<35e3&&Q[0]>-32e3),oe=1.25),Ue(V,ee,oe,900)}let He=-1;return{locate:me,ready:()=>h,reset(){re=null,ue=!1,_e.clear(),Pn=-3600,In=12e3,at=1,v=!0},updateMap(oe,V,ee,Y,Q){V&&(!t||He!==Ie.i)&&(He=Ie.i,v=!0,me()),(s!==Q||oe!==e||t!==V||n!==ee||r!==Y)&&(v=!0),s=Q,_e.language(oe,V);for(let{tag:j,i:Se}of p)j.title=Zt[Se].code+" \xB7 "+Zt[Se].line(oe);e=oe,t=V,n=ee,r=Y},draw(oe){Te(oe),(_!==innerWidth||w!==innerHeight||v||k!==Math.floor(Date.now()/6e4)||!h&&d.ready())&&q(),_e.place(T,at);let V=[];for(let{i:ee,j:Y,fn:Q,tag:j,cars:Se,air:ge,fast:Be}of p){let ze=hn(Zt[ee]).f,[Oe,G]=T(...Q(ze)),[Ge,xe]=T(...Q(ze+.001)),Ce=Math.atan2(xe-G,Ge-Oe),fe=t&&ee===Ie.i&&Y===0;j.classList.toggle("tracked",fe),j.style.zIndex!==(fe?"5":"2")&&(j.style.zIndex=fe?5:2);let Ke=t&&!fe&&(ge||n)||!t&&r!==0&&r!==(ge?3:Be?1:2)||Oe<-220||G<-220||Oe>_+220||G>w+220||!fe&&!ge&&(V.some(([ye,R])=>Math.hypot(ye-Oe,R-G)<(at<2?45:72))||at<2&&ee>0&&Nr.slice(0,14).some(ye=>{let[R,M]=T(ye[0],ye[1]);return Math.abs(R-Oe)<31&&Math.abs(M-16-G)<16}));if(j.hidden!==Ke&&(j.hidden=Ke,j.style.display=Ke?"none":""),Ke){Se.forEach(ye=>ye.visible=!1);continue}ge||V.push([Oe,G]),j.style.transform="translate("+(Oe-21)+"px,"+(G-21)+"px) rotate("+Ce+"rad)";let Ee=Math.min(3.1,1.04+Math.log2(at)*.29)+(fe?.22:0);Se.forEach((ye,R)=>{if(ye.visible=Oe>-200&&G>-200&&Oe<_+200&&G<w+200&&(R===0||at>1.4&&R<2||at>5),!ye.visible)return;let M=24.4*R*Ee,X=Oe-M*Math.cos(Ce),ae=G-M*Math.sin(Ce),J=Ce;if(at>1.4){let ce=Jd[ee]*y,pe=ze-M/Math.max(20,ce);if(pe<0){ye.visible=!1;return}[X,ae]=T(...Q(pe));let[te,ne]=T(...Q(pe+2e-4));J=Math.atan2(ne-ae,te-X)}ye.position.set(X-_/2,0,(ae-w/2)*1.085),ye.rotation.y=-Math.PI/2-J,ye.scale.set(Ee*2.9,Ee*2.5,Ee)})}f.render(c,u)},dispose(){_e.dispose(),d.dispose(),ur(f,c)}}}var K4=new Ht,$4=new xs(4.6,1.75,4).rotateY(.785);function Cc(){let i=[],e=0,t=0;function n(r,a,s,o,l,f,c,u=0,d=0,h=K4){i.push([r,a,s,o,l,f,c,u,d,h]),e+=h.attributes.position.count,t+=h.index.count}return{add:n,roof:(r,a,s,o)=>n(1,1,1,r,a,s,o,0,0,$4),finish(){let r=new Float32Array(e*3),a=new Float32Array(e*3),s=new Float32Array(e*3),o=new(e>65535?Uint32Array:Uint16Array)(t),l=new $e,f=0,c=0;for(let[d,h,g,x,m,p,_,w,y,P]of i){let C=P.attributes.position.array,v=P.attributes.normal.array,S=Math.cos(w),z=Math.sin(w),T=Math.cos(y),D=Math.sin(y);l.setHex(x);for(let N of P.index.array)o[c++]=f/3+N;for(let N=0;N<C.length;N+=3){let U=C[N]*d,L=C[N+1]*h,b=C[N+2]*g;r[f]=m+S*U+z*b+(T-1)*U-D*L,r[f+1]=p+D*U+T*L,r[f+2]=_+S*b-z*U,U=v[N],L=v[N+1],b=v[N+2],a[f]=S*U+z*b+(T-1)*U-D*L,a[f+1]=D*U+T*L,a[f+2]=S*b-z*U,l.toArray(s,f),f+=3}}let u=new ft;for(let[d,h]of Object.entries({position:r,normal:a,color:s}))u.setAttribute(d,new Qt(h,3));return u.setIndex(new Qt(o,1)),u.computeBoundingSphere(),u}}}var zn=(...i)=>new H(...i);function $d(i,e,t=!1){let n=i===1,r=i===2,a=!!e&&!r,s=[],o=[],l=[],f=[],c=[],u=1187115,d=6583691,h=n?14755380:r?16104024:1472196,g=r?1397067:n?12503771:14938106,x=r&&e?1728086:g,m=(b,I,E=0,B=0,F=0,k=s)=>k.push([b,I,E,B,F]),p=(b,I,E,B,F,k,q,re=0,ue=s)=>m(!t&&re&&ue!==c&&ue!==f?new _n(b,I,E,1,re):new Ht(b,I,E),B,F,k,q,ue),_=(b,I,E,B,F=s)=>{let k=I.clone().sub(b),q=new Nt(E,E,k.length(),t?4:8);q.applyQuaternion(new Cn().setFromUnitVectors(zn(0,1,0),k.normalize())),m(q,B,...b.clone().lerp(I,.5).toArray(),F)};function w(b,I,E,B,F=s){let k=[],q=[];for(let ue=0;ue<=I;ue++)for(let Z=0;Z<=E;Z++){k.push(...b(ue/I,Z/E));let he=ue*(E+1)+Z;ue&&Z&&q.push(he-E-2,he-1,he,he-E-2,he,he-E-1)}let re=new ft;re.setAttribute("position",new Qe(k,3)),re.setIndex(q),re.computeVertexNormals(),m(re,B,0,0,0,F)}let y=a?n?-4.8:-2.2:-11.78,P=a?n?[[-12,0,0,1.34],[-11.84,.65,.42,1.36],[-11.3,1.13,.7,1.44],[-10,1.43,.97,1.62],[-8.8,1.52,1.23,1.88],[-7,1.59,1.53,2.13],[-5.1,1.62,1.64,2.23]]:[[-12,0,0,1.21],[-11.76,.59,.34,1.24],[-11.1,.95,.49,1.32],[-9.1,1.29,.74,1.52],[-7.8,1.43,1.04,1.79],[-5.7,1.55,1.44,2.09],[-3.45,1.61,1.63,2.22],[-2.2,1.62,1.64,2.23]]:[[-11.82,1.62,1.64,2.23]],C=[];for(let b=0;b<P.length-1;b++)for(let I=0;I<8;I++){let E=I/8;C.push(P[b].map((B,F)=>{let k=P[b+1][F],q=(k-(P[b-1]||P[b])[F])*.5,re=((P[b+2]||P[b+1])[F]-B)*.5;return B+(k-B)*E*E*(3-2*E)+E*(E-1)*((E-1)*q+E*re)}))}C.push(P.at(-1),[11.82,1.62,1.64,2.23]);function v(b){let I=1;for(;I<C.length-1&&C[I][0]<b;)I++;let E=C[I-1],B=C[I],F=(b-E[0])/(B[0]-E[0]);return E.map((k,q)=>k*(1-F)+B[q]*F)}let S=r?.48:n?.57:.64,z=b=>Math.sign(b)*Math.abs(b)**S;function T(b,I,E=0){let[,B,F,k]=v(b);return[(B+E)*z(Math.cos(I)),k+(F+E)*z(Math.sin(I)),b]}let D=!t&&!(r&&e);if(!D)w((b,I)=>T(C[Math.round(b*(C.length-1))][0],I*Math.PI*2),C.length-1,t?24:64,x);else{a&&w((B,F)=>T(C[Math.round(B*(C.length-2))][0],F*Math.PI*2),C.length-2,72,x);let b=C.at(-2)[0],I=-Math.asin(Math.pow(.29/1.64,1/S)),E=Math.asin(Math.pow(.87/1.64,1/S));for(let[B,F]of[[E,Math.PI-E],[Math.PI-I,2*Math.PI+I]])w((k,q)=>T(b+(11.82-b)*k,B+q*(F-B)),2,42,x);p(2.91,.08,11.82-b,16369283,0,3.11,(11.82+b)/2,0,l),p(2.91,.08,11.82-b,2370104,0,1.86,(11.82+b)/2)}if(a){let b=n?-10.7:-8.95,I=n?-6.03:-4.34,E=(B,F,k=.026)=>{let q=F*2-1,re=b+(I-b)*B+q*q*(1-B)*.98;return T(re,Math.PI*.5+q*(.57+.26*B),k)};if(w(E,28,36,1387848,o),!t){for(let B of[0,.994])w((F,k)=>E(B+.006*F,k,.044),1,40,5136761);for(let B=0;B<5;B++)w((F,k)=>E(.1+B*.008+.004*F,k,.041),1,30,3556954)}if(!t)for(let B of[0,.48,.52,1])w((F,k)=>E(F,B+.006*k,.042),16,1,d);for(let B of[-1,1]){w((k,q)=>T(-11.32+k*(y+11.32),B>0?.06+.13*q+.13*Math.sin(k*3):Math.PI-.06-.13*q-.13*Math.sin(k*3),.022),32,3,h);let F=(k,q)=>T((n?-11.68:-11.35)+k*(n?.96:1.45),B>0?.37+q*.34+k*.2:Math.PI-(.37+q*.34+k*.2),.036);if(w(F,10,5,595232),w((k,q)=>{let re=F(.06+k*.86,.22+q*.31);return re[0]*=1.025,re[1]+=.012,re},10,3,e===2?16726345:16186623,l),!t){let k=(re,ue)=>zn(...E(re,ue,.084)),q=B>0?.26:.74;_(k(.14,q),k(.41,q+.07*B),.018,1185825),_(k(.41,q+.07*B),k(.69,q+.095*B),.022,u),w((re,ue)=>T(-11.85+re*.029,.18+ue*2.8,.022),1,50,4937582),w((re,ue)=>T(-11.23+re*1.63,B===1?-.32+ue*.033:Math.PI+.32-ue*.033,.022),12,1,u);for(let re=0;re<4;re++)w((ue,Z)=>T(-9.27+re*.128+ue*.066,B===1?-.49+Z*.2:Math.PI+.49-Z*.2,.02),1,5,u);w((re,ue)=>T(-10.9+re*(y+10.9),B===1?-.29+ue*.029:Math.PI+.29-ue*.029,.02),28,1,h)}}}else if(p(2.98,2.86,.11,x,0,2.13,-11.81,.05),e){p(3.08,1.2,.14,u,0,2.83,-11.92,.07);for(let b of[-1,1])p(1.27,.84,.08,2703706,b*.72,2.86,-12,.035,o),p(.46,.29,.1,16766095,b*.96,1.49,-11.93,.05,l);p(3.1,.21,.15,h,0,1.98,-11.93),p(2.84,.6,.38,1584954,0,.59,-11.9,.09)}p(3.04,2.94,.15,u,0,2.13,11.78,.07),p(2.76,2.58,.44,2634561,0,2.08,11.96,.1);let N=11.74-y,U=y+N/2;for(let b of[-1,1]){let I=b*1.626,E=r?1062958:858406;if(D){for(let[F,k]of[[2.06,.3],[3.01,.24]])p(.085,k,N,E,I,F,U,.018);for(let[F,k]of[[y+1.1,2.24],[11.06,1.43]])p(.074,1.14,k,E,I,2.54,F);p(.04,1.13,N,16301949,b*.32,2.54,U,0,l),p(.13,.116,N,16770744,b*1.465,2.91,U,.028,l),p(.14,.14,N,10049848,b*.88,2.78,U,.02,l),p(.042,.028,N,9613508,b*1.64,1.62,U)}else p(.06,1.13,N,E,I,2.54,U);p(.061,.16,N,h,I,1.77,U),p(.053,.09,N,r?h:d,I,1.03,U);let B=Math.floor((N-2.9)/1.6);for(let F=0;F<B;F++){let k=y+2.2+(N-3.6)/B*(F+.5);if(e&&r){if(!t)for(let Z=-3;Z<=3;Z++)p(.096,.068,1.25,d,I,2.47+Z*.13,k);continue}if(!D){p(.11,.75,1.13,16765836,I,2.54,k,.04,l);continue}let q=(N-3.6)/B,re=q-1.18;for(let Z of[-1,1])p(.088,.91,re/2+.025,E,I,2.53,k+Z*(.59+re/4)),p(.11,.761,.043,5333102,I,2.546,k+Z*.582);p(.019,.713,1.135,2111572,b*1.677,2.552,k,.008,f),p(.015,.035,1.146,9149100,b*1.678,2.2,k),p(.012,.035,1.13,16767890,b*1.65,2.865,k,0,l);let ue=[16765849,15971189,16565632,13736032,16766368][(F*3+i)%5];p(.056,.98,q+.015,ue,b*1.085,2.48,k,0,l),p(.03,.167,q,11367749,b*1.125,2.23,k,0,l),p(.04,.038,q,16773053,b*1.131,2.713,k,0,l),p(.058,.037,q,8083785,b*1.135,2.75,k,0,l),p(.056,.48,.037,14529669,b*1.137,2.521,k+.045,0,l);for(let Z of[-1,1]){let he=k+Z*.376;p(.415,.42,.123,3816268,b*1.36,2.21,he,.052,c),p(.36,.134,.127,14069374,b*1.36,2.394,he,.03,c)}if((F+i)%4!==1){let Z=k-.2+.06*Math.sin(F*4),he=2.477+.039*Math.cos(F*7),Le=[5258816,2701385,4402218,6640451][F%4];if(m(new It(.173,8,6).scale(1.09,1.36,.63),Le,b*1.37,he-.261,Z,c),p(.105,.14,.104,6766386,b*1.378,he-.085,Z,.035,c),m(new It(.109,8,6).scale(.94,1.06,.94),3745320,b*1.38,he+.012,Z+.018,c),m(new It(.08,8,6).scale(.95,1,.75),9458485,b*1.382,he-.008,Z+.094,c),F%3===0){let Ue=zn(b*1.49,he-.265,Z+.136),Te=zn(b*1.46,he-.143,Z+.257);_(zn(b*1.51,he-.154,Z),Ue,.049,Le,c),_(Ue,Te,.039,Le,c),m(new It(.043,8,6),9331524,...Te.toArray(),c),m(new Ht(.073,.12,.022).rotateX(-.19),1976631,b*1.46,he-.102,Z+.272,c)}else F%3===2&&m(new It(.073,8,6).scale(.99,1.19,.81),3745320,b*1.373,he+.048,Z-.066,c)}F%5===3&&p(.03,.23,1.13,9989194,b*1.602,2.78,k,0,l)}if(!t){for(let F of[y+2.9,6.15]){p(.13,.14,1.06,u,I,1.31,F);for(let k=0;k<5;k++)p(.148,.062,.068,11326174,I,1.31,F-.32+k*.14)}for(let F of[y+1,10.98]){p(.082,2.18,1.03,u,I,2.11,F,.03),p(.092,2.12,.95,x,I,2.11,F,.03),p(.112,.8,.58,2177360,I,2.54,F,.05,o),p(.145,.06,.2,h,I,1.81,F);for(let k=0;k<4;k++)p(.112,.028,.64,d,I,1.24+k*.061,F);p(.112,.115,.23,16299334,I,3.04,F,0,l),p(.19,.08,.94,d,I,.99,F)}for(let F of[y+2,9.35])p(.105,1.28,.05,d,I,2.09,F),p(.098,.21,.48,465187,I,3.1,F+.4)}}if(r&&e&&!t){for(let b of[-1,1]){_(zn(b*.24,2.48,-12.06),zn(b*1.02,2.83,-12.06),.028,u),_(zn(b*1.29,1.11,-12.03),zn(b*1.29,2.15,-12.03),.034,d);for(let I=0;I<6;I++)p(1.17,.052,.08,d,0,.88+I*.12,-11.98)}p(1.98,.14,.18,d,0,3.51,-11.88),p(.55,.43,.52,u,0,.58,-12.27)}p(2.7,.56,N-.3,2504260,0,.65,U,.16);for(let b of[a?-2.6:-7.8,8.16])if(p(2.64,.51,3.5,u,0,.49,b,.14),!t)for(let I of[-1,1])for(let E of[-1,1]){let B=(F,k,q,re)=>m(new Nt(F,F,k,20).rotateZ(Math.PI/2),q,I*re,.45,b+E*1.19);B(.435,.24,1319987,1.03),B(.32,.14,d,1.17),B(.185,.28,u,1.28),p(.18,.14,3.14,d,I*1.31,.57,b,.05)}for(let b of[1.2,8.1])if(p(1.75,.17,2.8,9018285,0,3.88,b,.08),!t)for(let I=-7;I<=7;I++)p(1.47,.03,.067,4740969,0,3.976,b+I*.15);if(!t&&(r&&e||!e)){for(let b of[-1,1])_(zn(b*.47,3.9,-6),zn(b*.36,4.68,-3.7),.045,u),_(zn(b*.36,4.68,-3.7),zn(b*.39,5.43,-5.66),.038,d);p(1.95,.08,.13,u,0,5.46,-5.66)}let L=t?{skin:Fa([...s,...l,...o])}:Object.fromEntries(Object.entries({skin:s,lights:l,glass:o,panes:f,inside:c}).filter(([,b])=>b.length).map(([b,I])=>[b,Fa(I)]));for(let b of Object.values(L))e===2&&b.rotateY(Math.PI);return L}var jd=`
uniform sampler2D soft;
uniform float wet,late;
uniform vec2 resolution;
uniform float aboard;
vec3 dropsAt(vec2 uv,float cells,float speed){
 vec2 p=uv*cells;float lane=floor(p.x);p.y+=hash(vec2(lane,19.))*4.+t*speed*(.46+hash(vec2(lane,5.)));
 vec2 id=floor(p),q=fract(p)-.5;
 float k=hash(id+31.);float wobble=.13*sin(6.28*(q.y+.18)+k*43.);
 q.x+=.64*(hash(id)-.5)+wobble*.42;
 q.y+=.18*sin(t*.83+k*6.28);
 if(abs(q.x)>.108||abs(q.y)>.49)return vec3(0.);
 vec2 e=q*vec2(1.03+.55*max(q.y,0.),.79);
 float radius=mix(.022,.107,k*k);
 float body=1.-smoothstep(radius*.84,radius,length(e));
 float wake=(1.-smoothstep(.001,.014,abs(q.x)))*smoothstep(0.,.055,q.y)*(1.-smoothstep(.1,.48,q.y))*step(.64,k);
 return vec3(e/radius*body,body+wake*.32);
}
vec3 wetLens(vec2 uv,vec3 L,float dist){
 vec2 q=uv*vec2(resolution.x/resolution.y,1.);
 vec3 d=dropsAt(q,10.,.136)+dropsAt(q+vec2(14.31,3.),19.,.048)+dropsAt(q+4.7,43.,.013);
 vec2 delta=d.xy;
 vec2 bend=uv+delta*vec2(.012,.022);
 vec3 blurred=vec3(0.);float weight=0.;
 for(int j=0;j<9;j++){
 float a=float(j)*2.39996;
 vec2 off=vec2(cos(a),sin(a))*sqrt(float(j)+.5)*2.26/resolution;
 vec3 pixel=texture2D(soft,uv+off).rgb;
 float lum=max(pixel.r,pixel.b);float w=1.+6.*lum*lum*lum;
 blurred+=pixel*w;weight+=w;
 }
 vec3 bokeh=blurred/weight;
 vec3 refractC=d.z>0.?texture2D(src,bend).rgb:vec3(0.);
 float border=length(delta);
 float spark=pow(max(0.,dot(delta,vec2(-.48,.87))),4.);
 vec3 air=mix(L,bokeh,.23-.16*(1.-smoothstep(0.,.9,dist*.012)))+vec3(.001,.003,.005);
 vec3 bead=mix(air,refractC,min(d.z,1.))*(1.-border*.20)+vec3(.8,.92,1.)*(spark*.84+.25*pow(max(0.,delta.y*-.95),6.));
 return bead;
}
`;function Qd(i,e=!1){let t={value:0},n=new nt(new It(3800,48,36),new pt({side:Yt,depthWrite:!1,uniforms:{nightfall:{value:0},overcast:{value:0},clock:t,cruise:{value:e?1:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`
varying vec3 p;uniform float clock;uniform float cruise,nightfall,overcast;
float hash(vec2 n){vec3 q=fract(n.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fb(vec2 p){float v=0.;float a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=mat2(1.7,1.13,-1.13,1.7)*p+13.;a*=.51;}return v;}
void main(){vec3 v=normalize(p);float y=max(0.,v.y+.022*cruise);
vec3 dusk=mix(vec3(1.,.57,.33),vec3(.82,.365,.376),smoothstep(.025,.105,y));dusk=mix(dusk,vec3(.23,.295,.506),smoothstep(.08,.235,y));dusk=mix(dusk,vec3(.015,.075,.19),smoothstep(.18,.52,y));
vec2 q=v.xz/(.09+y)*vec2(1.,1.6);
float f=fb(q+clock*vec2(.011,.003));float hi=fb(q*2.7+clock*vec2(.016,0.));
float cloud=smoothstep(.345,.72,f*.78+hi*.22+overcast*.145)*smoothstep(.018,.11,y);
dusk=mix(dusk,mix(vec3(.99,.567,.49),vec3(.11,.153,.32),smoothstep(.05,.21,y)) + .09*(hi-.5),cloud*.94);
float sun=length(vec2(v.x+.5,v.y-.116+.19*nightfall));
vec3 midnight=mix(vec3(.23,.265,.41),vec3(.013,.038,.115),smoothstep(0.,.32,y));
dusk=mix(dusk,midnight*(1.-.41*cloud)+vec3(.03,.034,.058)*hi,smoothstep(.04,1.,nightfall));
dusk+=(1.-smoothstep(.02,.75,nightfall))*(1.-.76*overcast)*vec3(1.,.48,.18)*(.51*exp(-sun*7.)+.91*(1.-smoothstep(.013,.014,sun)))*(1.-cloud*.52);
float stars=step(.9987,hash(floor(1000.*v.xy)))*smoothstep(.21,.55,y);dusk+=stars*(.4+.55*nightfall)*(1.-cloud*.91);
if(v.y<.18-cruise*.105)for(int i=0;i<5;i++){
 float k=float(i);float alt=.046+.087*(1.-k*.15)*fb(v.xz*(4.+k*1.6)+k*11.)+.006*noise(v.xz*167.+k)-.014*k;
 alt+=.023*sin(v.x*10.+k*2.4)+.018*cos(v.x*16.+k*.77);
 vec3 range=mix(vec3(.525,.408,.517),vec3(.073,.16,.279),k*.24)+vec3(.092,.078,.092)*smoothstep(.0,.063,.117-.015*k-v.y);
 range*=mix(vec3(1.),vec3(.28,.45,.66),nightfall);alt-=cruise*.105;dusk=mix(dusk,range,1.-smoothstep(alt-.001,alt+.001,v.y));}
dusk=mix(dusk,vec3(.21,.265,.40),cruise*(1.-smoothstep(-.063,.035,v.y)));gl_FragColor=vec4(dusk,1.);}`}));return n.renderOrder=100,i.add(n),(r,a,s=!1)=>{n.visible=!s,n.position.copy(r.position),t.value=a,n.material.uniforms.nightfall.value=!e&&et.active?et.blend:0,n.material.uniforms.overcast.value=!e&&et.active&&et.wet?1:0}}function eh(i,e,t,n){let r=new Gt(1024,576),a=t.clone(),s={value:0},o=new nt(new wt(5200,5700).rotateX(-Math.PI/2),new pt({uniforms:{lake:{value:r.texture},clock:s},side:Ft,vertexShader:"varying vec4 proj;varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;proj=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position=proj;}",fragmentShader:`uniform sampler2D lake;uniform float clock;varying vec4 proj;varying vec3 wp;
void main(){vec2 uv=.5+.5*proj.xy/proj.w;uv.y=1.-uv.y;
float z=wp.z*2.+clock*1.05;float ripple=sin(z*1.4+sin(wp.x*1.5+clock))*sin(z*.62+wp.x*.24)+.4*sin(wp.x*5.+z*4.);
uv.y+=.016*ripple;uv.x+=.002*sin(z*3.);
vec3 col=texture2D(lake,uv).rgb*.42;
for(int i=1;i<5;i++){float off=float(i)*.006;col+=.0725*(texture2D(lake,uv+vec2(0.,off)).rgb+texture2D(lake,uv-vec2(0.,off)).rgb);}
float edge=pow(1.-clamp(normalize(cameraPosition-wp).y,0.,1.),4.);
col*=.72+.44*edge;col+=vec3(.025,.055,.083)*(1.-edge);
float wave=.6+.4*sin(wp.z*2.+sin(6.*wp.x+clock*.41)+clock*.39);
float light=pow(max(0.,sin(wp.x*.64+sin(wp.z*.23)+ripple*.75)),16.)*pow(wave,4.);
col=pow(col,vec3(.81))*vec3(.78,.87,1.)+vec3(.024,.08,.15)+.024*ripple+vec3(.57,.26,.105)*light;
gl_FragColor=vec4(mix(col,vec3(.12,.205,.31),smoothstep(230.,1400.,proj.w)),1.);}`}));o.renderOrder=90,e.add(o),o.position.y=-14.4;let l=0,f=[new An(new H(0,1,0),14.36)];return{draw(c,u,d){s.value=c,o.position.z=t.position.z,!(!d&&l++%2)&&(a.copy(t),a.position.y=-28.8-t.position.y,a.lookAt(u.x,-28.8-u.y,u.z),o.visible=!1,n(a,c),i.clippingPlanes=f,i.setRenderTarget(r),i.render(e,a),i.clippingPlanes=[],i.setRenderTarget(null),o.visible=!0)},dispose(){r.dispose()}}}function th(i,e,t,n=!1){let r=new Gt(1,1,{depthTexture:new Fn(1,1),samples:2}),a=new Gt(1,1,{depthBuffer:!1}),s=new Pt,o=new pt({uniforms:{source:{value:r.texture},px:{value:new ve}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D source;uniform vec2 px;
 void main(){vec2 p=vec2(px.x,-px.y);
 vec3 a=texture2D(source,v+px).rgb,b=texture2D(source,v-px).rgb,c=texture2D(source,v+p).rgb,d=texture2D(source,v-p).rgb;
 gl_FragColor=vec4(mix((a+b+c+d)*.25,max(max(a,b),max(c,d)),.24),1.);}`}),l=new Pt,f=new wn,c={soft:{value:a.texture},aboard:{value:0},wet:{value:0},late:{value:0},resolution:{value:new ve},src:{value:r.texture},depth:{value:r.depthTexture},pv:{value:t.projectionMatrixInverse},world:{value:t.matrixWorld},eye:{value:t.position},t:{value:0}},u=new nt(new wt(2,2),new pt({uniforms:c,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
uniform sampler2D src,depth;uniform mat4 pv,world;uniform vec3 eye;uniform float t;varying vec2 v;
float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
${jd}
void main(){
vec3 col=texture2D(src,v).rgb;float d=texture2D(depth,v).r;
 ${n?"if(aboard>.5){gl_FragColor=vec4(col,1.);return;}":""}
vec4 view=pv*vec4(v*2.-1.,d*2.-1.,1.);
vec3 ray=(world*vec4(view.xyz/view.w,1.)).xyz-eye;float len=length(ray);ray=normalize(ray);
float fog=0.;float farD=min(810.,len);
float jitter=.35+.34*hash(gl_FragCoord.xy);
for(int i=0;i<6;i++){vec3 p=eye+ray*farD*(float(i)+jitter)/6.;float h=p.y-2.5-4.*sin(p.z*.017+t*.13);if(abs(h)<215.){float n=noise(p.xz*.012+vec2(t*.021,0.));fog+=exp(-h*h*.0025)*smoothstep(.31,.82,n);}}
fog=1.-exp(-fog*farD*.000795);
col=mix(col,vec3(.42,.52,.67),fog*.49);
 float sunGlow=max(0.,dot(ray,normalize(vec3(-.5,.11-.17*late,.86))));
 float mist=pow(sunGlow,14.)*(1.-late)*(1.-.76*wet);
 col+=vec3(.24,.107,.047)*mist*(.22+fog*1.28)*smoothstep(8.,115.,len);
 if(d<.99996){
 vec2 dx=vec2(2.,0.)/resolution,dy=vec2(0.,2.)/resolution;
 vec4 zd=vec4(texture2D(depth,v+dx).r,texture2D(depth,v-dx).r,texture2D(depth,v+dy).r,texture2D(depth,v-dy).r);
 vec4 occ=smoothstep(vec4(.02),vec4(.24),(d-zd)/max(.00003,1.-d));
 col*=1.-.062*dot(occ,vec4(1.));
 }
 
if(wet>.5&&aboard>.5)col=wetLens(v,col,len);
 float light=smoothstep(.33,.87,max(col.r,col.b));
 float twilight=clamp(late+wet*.42,0.,1.);
 col*=mix(vec3(1.),vec3(.38,.51,.72),twilight*(1.-.55*light));
 col+=vec3(0.,.009,.032)*twilight;
 if(wet>.5)col=mix(col,col.bgr*.6+vec3(.045,.058,.114),.18*(1.-light));
 float vig=smoothstep(.35,.72,length(v-.5));col*=1.-vig*.18;col+=.009*(jitter-.5);gl_FragColor=vec4(col,1.);
}`}));return l.add(u),s.add(new nt(u.geometry,o)),{draw(d,h){let g=i.domElement.width,x=i.domElement.height;c.resolution.value.set(g,x),c.wet.value=!n&&et.active&&et.wet?1:0,c.late.value=!n&&et.active?.14+et.blend*.78:0,c.aboard.value=h?1:0,r.setSize(g,x),c.t.value=d,r.scissorTest=h,h&&r.scissor.set(Math.floor(g*.026),Math.floor(x*.055),Math.ceil(g*.948),Math.ceil(x*.89)),i.setRenderTarget(r),i.render(e,t),h&&c.wet.value&&(a.setSize(Math.max(1,g>>2),Math.max(1,x>>2)),o.uniforms.px.value.set(1/g,1/x),a.scissorTest=!0,a.scissor.set(Math.floor(a.width*.035),Math.floor(a.height*.07),Math.ceil(a.width*.93),Math.ceil(a.height*.86)),i.setRenderTarget(a),i.render(s,f)),i.setRenderTarget(null),h&&(i.setScissor(innerWidth*.046,innerHeight*.084,innerWidth*.908,innerHeight*.832),i.setScissorTest(!0)),i.render(l,f),h&&i.setScissorTest(!1)},dispose(){o.dispose(),a.dispose(),r.dispose(),u.material.dispose(),u.geometry.dispose()}}}var zi=!1,Vt=1,nh=172,Zn=0,Sn=0,Ec=!1,_i=!1;function ih(i,e,t,n){Sn=t?2:Ie.type==="CRH5A"?1:0,Ec=t,_i=!1,Vt=1,zi=!1;let r=Ie.zone,a=new Xn({powerPreference:"high-performance",antialias:!0}),s=new Pt,o=new Bt(46,1,.35,5e3);i.append(a.domElement),a.setPixelRatio(Math.min(devicePixelRatio,1.5,1920/innerWidth)),s.fog=new ss(3428730,.00175),s.add(new On(12638975,5464964,1.27));let l=new Tn(16762009,2.25);l.position.set(-100,65,160),s.add(l);let f=new Tn(9420799,1.42);f.position.set(120,12,-55),s.add(f);let c=Y=>65*Math.sin(Y/298)+29*Math.sin(Y/164),u=(Y,Q=0,j=0)=>new H(c(Y)+j,Q,-Y),d=Qd(s),h=eh(a,s,o,d),g=th(a,s,o);function x(Y){return Y.onBeforeCompile=Q=>{Q.fragmentShader=Q.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor = sRGBTransferOETF(gl_FragColor);")},Y}let m=x(new Ps({vertexColors:!0,side:Ft})),p=x(new un({vertexColors:!0,side:Ft})),_=x(new En({vertexColors:!0,metalness:.26,roughness:.32,side:Ft})),w=x(new xa({vertexColors:!0,shininess:60,specular:10207487,side:Ft})),y={value:Zn},P=w1(a),C=Rd();Na(_,"enamel",y),Na(w,"glass",y);let v=Na(new xa({transparent:!0,depthWrite:!1,side:Ft,vertexColors:!0}),"pane",y),S=document.createElement("canvas");S.width=S.height=96;let z=S.getContext("2d"),T=z.createRadialGradient(48,48,0,48,48,48);for(let[Y,Q]of[[0,1],[.09,.96],[.22,.53],[.44,.18],[.7,.053],[1,0]])T.addColorStop(Y,"rgba(255,255,255,"+Q+")");z.fillStyle=T,z.fillRect(0,0,96,96);let D=new en(S),N=(Y,Q,j)=>new pa({size:Q,color:Y,opacity:j,map:D,transparent:!0,depthWrite:!1,blending:pi}),U=N(16756826,7.2,.93),L=N(2727935,1.58,.6),b=N(16764561,3.8,.91);function I(Y,Q,j){let Se=new ft;Se.setAttribute("position",new Qe(Q,3)),Y.add(new hs(Se,j))}let E=[],B=new Map,F=!0;function k(){for(let Q of E)s.remove(Q);if(!B.has(Sn)){let Q=[0,1,2].map(j=>{let Se=$d(Sn,j),ge=new zt;for(let[Ge,xe]of Object.entries(Se))ge.add(Object.assign(new nt(xe,Ge==="glass"?w:Ge==="skin"?_:Ge==="inside"?m:Ge==="panes"?v:p),{name:Ge}));let Be=Sn===2?[.99,1.49,-12.04]:Sn===1?[.91,1.84,-11.39]:[.82,1.73,-10.78];if(j)for(let Ge of[-1,1]){let xe=new Ji(new Pi({map:D,color:j===1?11463423:16720944,blending:pi,transparent:!0,depthWrite:!1}));xe.position.set(Be[0]*Ge,Be[1],Be[2]*(j===1?1:-1)),xe.scale.set(2.7,1.65,1),ge.add(xe)}let ze=[],Oe=j&&Sn!==2?Sn===0?-2.2:-4.8:-11.78,G=11.74-Oe;if(!j||Sn!==2)for(let Ge=0;Ge<Math.floor((G-2.9)/1.6);Ge++)for(let xe of[-1,1])ze.push(1.76*xe,2.58,(Oe+2.2+(G-3.6)/Math.floor((G-2.9)/1.6)*(Ge+.5))*(j===2?-1:1));return ze.length&&I(ge,ze,N(16755536,3.1,.415)),ge});B.set(Sn,Array.from({length:6},(j,Se)=>Q[Se?Se===5&&Sn!==2?2:0:1].clone()))}E=B.get(Sn),s.add(...E),F=!0;let Y=document.querySelector("#rideData")}function q(Y){let Q=(Y+1243+r*327)*63,j=()=>(Q=Math.imul(1664525,Q)+1013904223>>>0)/4294967296,Se=new zt,ge=[],Be=Cc(),ze=Cc(),Oe=[],G=[],Ge=[],xe=[],Ce=[],fe=(ae,J,ce,pe,te,ne,de,O=!1)=>(O?ze:Be).add(ae,J,ce,pe,te,ne,de),Ke=ae=>-36+Math.sin(ae*.009)*9;function Ee(ae,J){let ce=Math.max(0,Math.abs(ae)-133),pe=-10+ce*(.132+.035*Math.sin(J/89+ae/115)+.065*Math.sin(J/152)+.033*Math.cos(ae/75+J/42))+Math.min(1,ce/78)*8*Math.sin(ae/15+J/42)+Math.sin(ae*.052+J*.02)+Math.sin(J/24);return(Math.abs(ae-Ke(J))<23+Math.sin(J*.014)*6||Math.abs(ae-82-15*Math.sin(J*.009))<24)&&(pe=-20),r===0&&ae<-72?-23:pe*(pe>0?[.71,1.52,.27,.52][r]:1)}let ye=[...Array.from({length:41},(ae,J)=>-950+J*20),...Array.from({length:76},(ae,J)=>-146+J*4),...Array.from({length:40},(ae,J)=>170+J*20)];for(let ae=0;ae<=40;ae++){let J=Y+ae*5,ce=c(J);for(let[de,O]of ye.entries()){let le=Ee(O,J);Ge.push(ce+O,le,-J);let se=new $e(Math.abs(O)>152?1324114:1258297).multiplyScalar(.45+.165*Math.sin(O*.18+J/24)+j()*.35);xe.push(...se.toArray());let be=ae*ye.length+de,Me=ye.length;ae&&de&&Ce.push(be-Me-1,be-1,be,be-Me-1,be,be-Me)}if(ae===40)break;for(let de=0;de<12;de++)for(let O of[-2.31,2.31])ge.push(c(J+de*5/12)+O,.19,-J-de*5/12);let pe=c(J+5),te=-Math.atan2(pe-ce,5);for(let[de,O,le,se,be]of[[0,-.75,5,1.19,4544876],[0,-1.46,3.7,.36,2374995],[-.79,0,.13,.16,11195882],[.79,0,.13,.16,11195882],[-2.32,.12,.095,.08,8511743],[2.32,.12,.095,.08,8511743],[0,5.55,.037,.04,5464695],[0,6.18,.034,.036,7505052]])(se===.08?ze:Be).add(le,se,Math.hypot(5,pe-ce)+.13,be,(ce+pe)/2+de,O,-J-2.5,te);for(let de=0;de<6;de++){let O=J+de*.833;Be.add(2.36,.14,.19,5465205,c(O),-.09,-O,te)}ae%5===0&&(fe(1.75,16,2.45,3032407,ce,-9,-J),fe(3.45,.74,2.9,4413549,ce,-1.95,-J),fe(.155,7.66,.16,8425901,ce-2.88,2.7,-J),fe(3.54,.069,.1,9545138,ce-1.24,5.63,-J),Be.add(2.95,.066,.084,8689579,ce-1.54,6.04,-J,0,-.32),fe(.19,.23,.13,16768930,ce-2.74,5.93,-J,!0),G.push(ce-2.63,5.9,-J)),ae%2===0&&(Oe.push(ce+116,-8,-J),Oe.push(ce-69,-8,-J));let ne=Ke(J)-25-Math.sin(J*.014)*6;fe(1,.82,5.73,3360086,ce+ne,-10.52,-J),ae%3===0&&(fe(.092,3.9,.092,5861505,ce+ne,-8.4,-J),fe(.37,.21,.37,16766602,ce+ne,-6.4,-J,!0),Oe.push(ce+ne,-6.3,-J));for(let de=0;de<9;de++){let O=J+j()*5,le=j()<.67?-64-j()*110:116+j()*95;G.push(c(O)+le,Ee(le,O)+1+j()*6,-O)}}let R=new ft;R.setAttribute("position",new Qe(Ge,3)),R.setAttribute("color",new Qe(xe,3)),R.setIndex(Ce),R.computeVertexNormals(),Se.add(new nt(R,m));let M=new us(re,C.mat,1080),X=new Xt;for(let ae=0;ae<360;ae++){let J=Y+j()*200,ce=ae<110?6+j()*38:(j()<.6?-1:1)*(8+j()**1.5*298),pe=Ee(ce,J),te=ae<110?2.5+j()*5.8:3.5+j()*7.4;(pe<-14||Math.abs(ce-Ke(J))<20)&&(te=0);let ne=j()*6,de=new $e().setScalar(.1+.2*j());X.position.set(c(J)+ce,pe-.31,-J),X.scale.set(te*1.05,te*1.23,te*1.05);for(let O=0;O<3;O++)X.rotation.y=ne+O*1.047,X.updateMatrix(),M.setMatrixAt(ae*3+O,X.matrix),M.setColorAt(ae*3+O,de)}Se.add(M);for(let ae=0;ae<[46,29,37,91][r];ae++){let J=Y+j()*200,ce=j()<.62?-71-j()*116:118+j()*100,pe=c(J)+ce,te=3+j()**4*[13,9,7,35][r],ne=Ee(ce,J);if(!(ne<-15)){fe(5.7,te+2,6.2,2373451,pe,ne+te/2-1,-J),Be.roof(2503234,pe,ne+te+.7,-J);for(let de=0;de<te/3;de++)for(let O=-1;O<=1;O++)if(j()>.33){let le=ne+.98+de*2.55,se=-J-3.14;fe(.82,.82,.06,j()>.3?16758383:16772040,pe+O*1.53,le,se,!0),Oe.push(pe+O*1.53,le,se-.15),G.push(pe+2.94,le,-J+O*1.6),Oe.push(pe+1.53*O,le,-J+3.18)}Oe.push(pe-3,ne+2,-J+3)}}return Se.add(new nt(Be.finish(),m),new nt(ze.finish(),p)),I(Se,Oe,U),I(Se,G,b),I(Se,ge,L),s.add(Se),Se}let re=C.geometry,ue=new Map,Z=new H,he=!0,Le=0,Ue=0;function Te(Y,Q,j,Se){let ge=document.createElement("div");return ge.className=Y+" pill",i.append(ge),Q.forEach((Be,ze)=>{let Oe=document.createElement("button");Oe.innerHTML=Be,Oe.className=j===ze?"sel":"",Oe.onclick=()=>{Se(ze),[...ge.children].forEach((G,Ge)=>G.className=ze===Ge?"sel":"")},ge.append(Oe)}),ge}Te("views",e?["Chase","Trackside","Forward","Window seat"]:["\u66AE\u8272\u8FFD\u5149","\u6CBF\u7A97\u63A0\u5F71","\u524D\u65B9\u4E4B\u5883","\u9760\u7A97\u5EA7"],Vt,Y=>{he=_i||Vt===3||Y===3,Vt=Y,F=!0,i.classList.toggle("aboard",Vt===3),i.classList.toggle("trackside",Vt===1)}),i.classList.toggle("aboard",Vt===3),i.classList.toggle("trackside",Vt===1);let Ve=Te("picker",(e?["Pearl","Crimson","Jade"]:["\u971C\u767D\u6D41\u7EBF","\u8D64\u971E\u94F6\u7FFC","\u677E\u7EFF\u591C\u884C"]).map((Y,Q)=>'<i class="color" style="--dot:'+["#b4eaff","#ff625d","#5cedb4"][Q]+'"></i>'+Y),Sn,Y=>{Sn=Y,Ec=Y===2,n(Ec),k()});for(let Y=0;Y<3;Y++)Ve.children[Y].hidden=!0;let _e=document.createElement("button");_e.className="closer glass";function me(){_e.textContent=zi?e?"Pull back":"\u62C9\u8FDC":e?"Closer":"\u8FD1\u770B",_e.setAttribute("aria-pressed",zi)}_e.onclick=()=>{zi=!zi,F=!0,me()},me(),i.append(_e);let He=document.createElement("button");function oe(){He.textContent=_i?e?"\u25B6 Play":"\u25B6 \u7EE7\u7EED":e?"\u2161 Pause":"\u2161 \u6682\u505C"}oe(),He.onclick=()=>{_i=!_i,oe()},Ve.append(He);let V=new H,ee=T1(a,o);return k(),{aboard(){Vt!==3&&i.querySelector(".views").children[3].click()},invalidate(){F=!0},paused:()=>_i,draw(Y){if(ee.resize(Y,_i,Vt===3)&&(F=!0),_i&&!F)return;_i||(nh+=Y*Math.min(Sn===2?34:58,hn().speed/3.6),Zn+=Y),y.value=Zn;let Q=nh,j=Math.floor(Q/200)*200,Se=Vt===0||Vt===2;for(let Ge=j-(Se?400:1e3);Ge<=j+(Se?1e3:400);Ge+=200)ue.has(Ge)||ue.set(Ge,q(Ge));for(let[Ge,xe]of ue)Ge<j-1e3&&(s.remove(xe),xe.traverse(Ce=>{Ce.geometry&&Ce.geometry!==re&&Ce.geometry.dispose(),Ce.isInstancedMesh&&Ce.dispose()}),ue.delete(Ge));let ge=Q;E.forEach((Ge,xe)=>{if(xe){let Ce=ge-24;for(let fe=0;fe<3;fe++)Ce=ge-Math.sqrt(24.06**2-(c(ge)-c(Ce))**2);ge=Ce}Ge.position.copy(u(ge)),Ge.rotation.y=-Math.atan2(c(ge+12)-c(ge-12),24)});let Be=(c(Q+12)-c(Q-12))/24,ze=Vt===0?u(ge-75,22,19):Vt===1?u(Q+22,5.05+Math.sin(Zn*.29)*1.05,13.2+2*Math.sin(Zn*.22)):u(Q+26,4.5),Oe=Vt===0?u(ge+52,-1):Vt===1?u(Q-6,2.2,2.75):u(Q+117,1.3);if(Vt===1){let Ge=1/Math.hypot(1,Be),xe=zi?8.85:14+1.25*Math.sin(Zn*.28),Ce=zi?-12.8:23.4;ze.set(c(Q)+(Be*Ce+xe)*Ge,zi?3.39+Math.sin(Zn*.3)*.24:7.15+Math.sin(Zn*.31)*1.3,-Q+(-Ce+Be*xe)*Ge);let fe=zi?18:5;Oe.set(c(Q)+(-fe*Be+1.1)*Ge,2.36,-Q+(fe+Be*1.1)*Ge)}if(Vt===3){let Ge=Q-24.06/Math.hypot(1,Be),xe=(c(Ge+12)-c(Ge-12))/24,Ce=1/Math.hypot(1,xe);ze.set(c(Ge)-2.15*Ce,2.58,-Ge-2.15*xe*Ce),Oe.set(ze.x+(-.83-1.06*xe)*Ce,ze.y-.1,ze.z+(1.06-.83*xe)*Ce)}let G=he?1:1-Math.exp(-Y*6.7);he||F&&_i||Vt===3?(o.position.copy(ze),Z.copy(Oe)):(o.position.add(u(Q).sub(u(Q-Y*(Sn===2?28:43)))),Z.add(u(Q).sub(u(Q-Y*(Sn===2?28:43)))),o.position.lerp(ze,G),Z.lerp(Oe,G)),he=!1,o.lookAt(Z),o.updateMatrixWorld();for(let[Ge,xe]of ue)xe.visible=Se?Ge>=j-400:Ge<=j+400;for(let[Ge,xe]of E.entries()){xe.visible=!0;let Ce=o.position.distanceToSquared(xe.position)<4624;for(let fe of xe.children)(fe.name==="inside"||fe.name==="panes")&&(fe.visible=Ce)}h.draw(Zn,Vt===3?o.getWorldDirection(V).add(o.position):Z,F),d(o,Zn),g.draw(Zn,Vt===3),Vt===3&&P.draw(Zn),F=!1},dispose(){C.dispose(),P.dispose(),h.dispose(),g.dispose(),D.dispose();for(let Y of B.values())for(let Q of Y)s.add(Q);for(let Y of ue.values())Y.traverse(Q=>Q.isInstancedMesh&&Q.dispose());ur(a,s)}}}var I1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var rh=([i,e,t])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(r=>{n.setAttribute(r,String(e[r]))}),t?.length&&t.forEach(r=>{let a=rh(r);n.appendChild(a)}),n},ah=(i,e={})=>{let n={...I1,...e};return rh(["svg",n,i])};var sh=(...i)=>{let e=new Set;for(let t of i)if(typeof t=="string")for(let n of t.split(/\s+/))n&&e.add(n);return[...e].join(" ")};var oh=i=>{if(i==null||typeof i!="object")return!1;for(let e in i)if(Object.prototype.hasOwnProperty.call(i,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&i[e]!=null)return!0;return!1};var lh=i=>{let e="",t=!1;for(let n of i){if(n==="-"||n==="_"||n<=" "){t=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=t?n.toUpperCase():n,t=!1}return e};var fh=i=>{let e=lh(i);return e.charAt(0).toUpperCase()+e.slice(1)};var j4=i=>Array.from(i.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),ch=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],Rc=(i,{nameAttr:e,icons:t,attrs:n})=>{let r=i.getAttribute(e);if(r==null)return;let a=fh(r),s=t[a];if(!s)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);let o=j4(i),l=oh(o)?{}:{"aria-hidden":"true"},f={...I1,"data-lucide":r,...l,...n,...o},c=ch(o),u=ch(n),d=sh("lucide",`lucide-${r}`,...c,...u);d&&Object.assign(f,{class:d});let h=ah(s,f);return i.parentNode?.replaceChild(h,i)};var Pc=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var Ic=[["path",{d:"m6 9 6 6 6-6"}]];var Lc=[["path",{d:"m18 15-6-6-6 6"}]];var Dc=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];var Nc=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];var L1=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var Fc=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];var Uc=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var Bc=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];var Oc=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];var D1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];var kc=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var zc=[["path",{d:"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"}],["circle",{cx:"18",cy:"19",r:"3"}],["circle",{cx:"6",cy:"5",r:"3"}]];var Gc=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1"}],["path",{d:"m9 15-1-1"}],["path",{d:"m15 15 1-1"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"}],["path",{d:"m8 19-2 3"}],["path",{d:"m16 19 2 3"}]];var Hc=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Vc=({icons:i={},nameAttr:e="data-lucide",attrs:t={},root:n=document,inTemplates:r}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${e}]`)).forEach(s=>Rc(s,{nameAttr:e,icons:i,attrs:t})),r&&Array.from(n.querySelectorAll("template")).forEach(o=>Vc({icons:i,nameAttr:e,attrs:t,root:o.content,inTemplates:r})),e==="data-lucide"){let s=n.querySelectorAll("[icon-name]");s.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(s).forEach(o=>Rc(o,{nameAttr:"icon-name",icons:i,attrs:t})))}};function uh(i,e){let t=new Pt,n=new zt,r=new Bt(31,1,.1,100),a=new Xn({antialias:!0,alpha:!0});i.append(a.domElement),t.add(n),a.setPixelRatio(2);let s=0,o=null;i.onpointerdown=x=>{o=x.clientX,i.setPointerCapture(x.pointerId)},i.onpointermove=x=>{o!=null&&(s+=(x.clientX-o)*.012,o=x.clientX)},i.onpointercancel=i.onpointerup=()=>o=null;let l=new pt({transparent:!0,depthWrite:!1,blending:pi,vertexShader:"varying vec3 n,v;void main(){n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.);gl_FragColor=vec4(.03+.42*f,.35+.65*f,1.,.35+.65*f);}"});function f(x,m=0,p=0,_=0,w=0){let y=new nt(x,w?new un({color:w,transparent:!0,opacity:.85}):l);return y.position.set(m,p,_),n.add(y),w||y.add(new ds(new vs(x,14),new Ii({color:7334655,transparent:!0,opacity:.65}))),y}let c=(x,m,p,..._)=>f(new Ht(x,m,p),..._);function u(x,m=8973823,p=.67){n.add(new $i(new ft().setFromPoints(x.map(_=>new H(..._))),new Ii({color:m,transparent:!0,opacity:p})))}function d(x){let m=[],p=[],_=[],w=new ji(x.map(([P,C,v])=>new H(P,C,v)));for(let P=0;P<=72;P++){let{x:C,y:v,z:S}=w.getPoint(P/72),z=[];for(let T=0;T<=48;T++){let D=T*Math.PI/24,N=e?1:.68,U=I=>Math.sign(I)*Math.pow(Math.abs(I),N),L=[C,S+v*U(Math.sin(D)),v*U(Math.cos(D))*(e?1:.96)];p.push(...L),z.push(L);let b=P*49+T;P&&T&&_.push(b-50,b-1,b,b-50,b,b-49)}m.push(z),P%3===0&&u(z,4639487,.32)}for(let P=0;P<48;P+=3)u(m.map(C=>C[P]),7134463,.36);let y=new ft;y.setAttribute("position",new Qe(p,3)),y.setIndex(_),y.computeVertexNormals(),f(y)}function h(x){let m=new ft;m.setAttribute("position",new Qe(x.flat(),3)),m.setIndex([0,1,2,0,2,3,2,1,0,3,2,0]),m.computeVertexNormals(),f(m),u([...x,x[0]])}if(e){d([[-4.6,.015,-.11],[-4.39,.28,-.07],[-3.75,.48,0],[-3,.5,0],[2.5,.5,0],[3.5,.34,.12],[4.65,.04,.29]]),h([[2.85,.4,0],[3.96,1.93,0],[4.38,1.93,0],[4.5,.31,0]]);for(let x of[-1,1]){h([[-1.06,0,0],[1.14,.23,4.14*x],[1.62,.23,4.14*x],[1.28,-.13,0]]),h([[1.14,.23,4.14*x],[1.48,.68,4.23*x],[1.65,.68,4.23*x],[1.62,.23,4.14*x]]),h([[3.04,.21,0],[4.04,.31,1.56*x],[4.47,.31,1.56*x],[4.24,.21,0]]);let m=1.6*x;f(new Nt(.29,.38,1.05,32,1,!0),-.55,-.34,m).rotation.z=-Math.PI/2;for(let p=0;p<6;p++)f(new Li(.37-p*.014,.013,6,36),-1.08+p*.19,-.34,m,8907519).rotation.y=Math.PI/2;for(let p=0;p<18;p++){let _=p*.349;u([[-1.06,-.34,m],[-1.07,-.34+.34*Math.sin(_),m+.34*Math.cos(_)]])}for(let p=0;p<32;p++)c(.075,.097,.025,-3.2+p*.18,.09,.49*x,10943231);h([[-4.31,.08,.2*x],[-4,.29,.19*x],[-3.72,.22,.42*x],[-3.83,.09,.46*x]])}n.scale.x=Ie.type==="A321neo"?1.16:Ie.type==="737-800"?1.06:1}else if(Ie.slow){c(7.4,1.48,1.56,0,0,0),c(7.44,.13,1.6,0,-.63,0,3178159);for(let x of[-1,1]){for(let m=-4;m<=4;m++)c(.47,.49,.027,m*.695,.14,.79*x,3247043),c(.41,.022,.03,m*.695,.28,.81*x,14023423);for(let m of[-2.9,-2.2,2.2,2.9])f(new Nt(.22,.22,.14,24),m,-.83,.59*x).rotation.x=Math.PI/2;for(let m of[-3.4,3.4])c(.38,1.2,.03,m,-.02,.79*x,3498375);c(7.45,.045,.025,0,-.26,.81*x,10158079),c(1.4,.19,1.1,x*2.28,.8,0)}}else{Ie.type==="CRH5A"&&(n.scale.x=.87),d([[-3.9,.04,-.37],[-3.75,.35,-.31],[-3.24,.51,-.21],[-2.2,.71,-.04],[-1.3,.8,.01],[1,.8,.01],[3.85,.8,.01]]);for(let x of[-1,1]){h([[-3.25,.2,0],[-2.04,.7,0],[-1.92,.56,.57*x],[-3.03,.09,.48*x]]),u([[-3.83,-.24,.32*x],[-3.35,-.26,.53*x],[-2.3,-.21,.71*x],[-1.3,-.14,.79*x],[3.8,-.14,.79*x]],11337727,1);for(let m=0;m<8;m++)c(.4,.29,.025,-.76+m*.57,.23,.77*x,1473477),c(.24,.36,.22,-.76+m*.57,-.16,.39*x);for(let m of[-1.25,-.75,2.5,3])f(new Nt(.18,.18,.1,18),m,-.76,.54*x).rotation.x=Math.PI/2;c(.32,.06,.07,-3.48,-.15,.45*x,15400959).rotation.y=-x*.35}c(6.6,.12,1.18,.46,-.72,0)}let g=e?1.15:1.35;for(let x=0;x<3;x++){let m=f(new Es(3.54+x*.15,3.566+x*.15,120),0,-g,0,4898815);m.rotation.x=-Math.PI/2,m.material.opacity=.32}return{draw(x){let m=i.clientWidth,p=i.clientHeight;!m||!p||((a.domElement.width!==m*2||a.domElement.height!==p*2)&&a.setSize(m,p,!1),r.aspect=m/p,r.position.set(0,0,Math.max(e?9.8:7.5,(e?18.6:15.8)/r.aspect)),r.updateProjectionMatrix(),n.rotation.order="YXZ",n.rotation.y=s+(e?.57:.5)+.29*Math.sin(x*.62),n.rotation.x=.32,n.rotation.z=e?.08:0,n.position.y=.065*Math.sin(x*1.6),a.render(t,r))},dispose(){t.traverse(x=>{x.geometry?.dispose(),x.material?.dispose()}),a.dispose(),a.forceContextLoss()}}}var Oa=!1,Wc,Lt,si=!1,Q4={Navigation:Bc,TrainFront:Gc,Plane:Oc,MapPin:Uc,Route:zc,History:D1,Heart:Nc,X:Hc,RotateCcw:kc,LocateFixed:Fc,ArrowUpRight:Pc,Globe:Dc,ChevronUp:Lc,ChevronDown:Ic,Layers:L1},mt=i=>document.querySelector(i),Gn=i=>'<i data-lucide="'+i+'"></i>',ln=(i,e,t="",n="")=>'<button data-a="'+i+'" class="'+t+'" title="'+n+'" aria-label="'+(n||i)+'">'+e+"</button>",At=!1,Kt=!1,bt=["#air","#rail"].includes(location.hash),Ut=location.hash==="#air",ai=0,Or=0;var Si=0,Hn=2,ph=performance.now(),dr=!0,N1,Ur=0,e5=!1,ke=(i,e)=>At?e:i;function t5(){return'<div id="atlas"><canvas></canvas><div class="zoom glass"><button data-zoom="1.75">\uFF0B</button><button data-zoom=".57">\u2212</button><button data-zoom="0">\u25CE</button></div><output></output></div>'}function n5(){let i=Zt.filter(n=>!!n.air==!!Ie.air&&n.slow===Ie.slow&&n!==Ie).sort((n,r)=>+(r.type===Ie.type)-+(n.type===Ie.type)||n.start-r.start).slice(0,3),e=Ut?Ie.type.startsWith("A")?"Airbus":"Boeing":si?ke("\u56FD\u5185\u591A\u5BB6\u8F66\u8F86\u5382","Multiple builders"):ke("\u4E2D\u8F66\u957F\u5BA2 \xB7 \u53C2\u8003","CRRC Changchun \xB7 Ref."),t=Ut?ke("\u6CBF\u9014\u7684\u57CE\u5E02\u6309\u6A21\u62DF\u822A\u7EBF\u6392\u5217\uFF0C\u98DE\u8D8A\u70B9\u4E0D\u4EE3\u8868\u5B9E\u9645\u822A\u8DEF\u3002","Cities follow an illustrative route, not a filed flight plan."):si?ke("\u76F4\u8FBE\u7279\u5FEB\u5728\u8FBD\u5B81\u7684\u65C5\u7A0B\u3002\u8F66\u53A2\u7531\u673A\u8F66\u7275\u5F15\uFF0C\u7F16\u7EC4\u968F\u62C5\u5F53\u4EFB\u52A1\u53D8\u5316\u3002","A regional section of a locomotive-hauled express. Formations vary."):Ie.type==="CRH5A"?ke("\u548C\u8C10\u53F7\u4EE5\u4E94\u52A8\u4E09\u62D6\u7684\u7F16\u7EC4\u7A7F\u884C\u5728\u4E1C\u5317\u7684\u57CE\u9645\u94C1\u8DEF\u4E0A\u3002","A Harmony EMU with five motor cars and three trailers."):ke("\u590D\u5174\u53F7\u91C7\u7528\u5206\u5E03\u5F0F\u52A8\u529B\uFF0C\u516B\u8282\u8F66\u53A2\u4E2D\u6709\u56DB\u8282\u63D0\u4F9B\u7275\u5F15\u3002","Four of the eight cars of this Fuxing EMU provide traction.");return'<section class="record"><h2>'+Ie.org[+At]+"</h2><p>"+Ie.type+" \xB7 "+e+" \xB7 "+sr[Ie.zone][+At]+"</p><p>"+t+"</p><p>"+ke("\u76F8\u5173\u65C5\u7A0B \xB7 \u975E\u4E2A\u4F53\u8FD0\u884C\u8BB0\u5F55","Related itineraries \xB7 not unit history")+'</p><div class="stubs">'+i.map((n,r)=>'<section class="stub" style="--i:'+r+'"><div class="etch"></div><div class="pass"><small>'+n.code+"\u3000/\u3000"+Ui(n.start)+"</small><strong>"+n.line(At)+"</strong><sub>"+Math.round(n.duration/60)+' min</sub></div><div class="strip"><i></i>0'+(r+1)+"</div></section>").join("")+"</div><p>"+ke("\u672A\u6838\u5B9E\u5177\u4F53\u8F66\u8F86\u7F16\u53F7\u3001\u68C0\u4FEE\u8BB0\u5F55\u548C\u670D\u5F79\u65E5\u671F\u3002","Unit, maintenance and service dates unavailable.")+"</p>"+ln("about",ke("\u67E5\u770B\u8D44\u6599\u6765\u6E90","View sources"),"glass")+"</section>"}function dh(){return'<div class="deck"><div><small>'+ke(Ut?"\u6A21\u62DF\u822A\u8FF9":si?"\u8FBD\u5B81\u9009\u6BB5 \xB7 \u63A8\u7B97":"\u7CBE\u9009\u7AD9 \xB7 \u63A8\u7B97\u56DE\u653E",Ut?"SIMULATED PATH":"SELECTED STOPS")+'</small><b id="journeyTime"></b></div><div>'+ln("play","\u2161")+'<input id="seek" aria-label="Timeline" type="range" min="0" max="'+Ie.duration+'" value="'+Ie.elapsed+'">'+ln("rate",yn.rate+"\xD7")+ln("highlight","\u2727","",ke("\u7CBE\u5F69\u7247\u6BB5","Highlight"))+'</div></div><div id="bar">'+ln("replay",Gn("rotate-ccw"),"",ke("\u91CD\u64AD","Replay"))+ln("back",Gn("locate-fixed")+ke("\u5B9A\u4F4D","Locate"))+ln("ride",ke("\u4E0E\u5B83\u540C\u884C","Ride Along")+Gn("arrow-up-right"),"cta")+"</div>"}function i5(){let i=Ie;return Ut?'<div class="airTrip"><div class="flightBoard"><b>'+i.from+'</b><div class="arc"><i>\u2708</i></div><b>'+i.to+'</b></div><div class="airStats" id="stats"></div><div class="airStops">'+i.stops.map((e,t)=>'<div role="button" tabindex="0" data-stop="'+t+'" style="--n:'+t+'"><time>'+Ui(e[2])+"</time><i></i><strong>"+e[+At]+"</strong><small>"+(t?t===i.stops.length-1?ke("\u62B5\u8FBE","Arrival"):ke("\u6A21\u62DF\u98DE\u8D8A","Flyover"):ke("\u8D77\u98DE","Takeoff"))+"</small></div>").join("")+"</div></div>"+dh():'<div id="scroll" tabindex="0"><div id="rail"></div>'+i.stops.map((e,t)=>'<div class="stop" data-a="s'+t+'"><div class="house" style="background-position:'+t%2*100+"% "+Math.floor(t/2)%3*50+'%"></div><div class="info"><strong>'+e[+At]+"</strong><em>"+Ui(e[2])+"</em><small></small></div></div>").join("")+'<div id="light"></div></div>'+dh()}function r5(){let i=Ie.type,e=Ut?ke("\u673A\u578B \u5236\u9020\u5546 \u7CFB\u5217 \u52A8\u529B \u53D1\u52A8\u673A\u6570 \u5E03\u5C40 \u673A\u957F \u7FFC\u5C55 \u822A\u7A0B \u5BA2\u8231 \u5DE1\u822A\u9A6C\u8D6B\u6570 \u8D77\u843D\u67B6","Model Maker Family Power Engines Layout Length Span Range Cabin Cruise Gear"):ke("\u8F66\u578B \u7C7B\u522B \u901F\u5EA6\u7B49\u7EA7 \u53C2\u8003\u7F16\u7EC4 \u6280\u672F\u5E73\u53F0 \u52A8\u529B \u4F9B\u7535 \u8F68\u8DDD \u8F66\u4F53 \u7528\u9014 \u5BA2\u8231\u914D\u7F6E \u8FD0\u884C\u65B9\u5F0F","Series Class Speed Formation Platform Power Supply Gauge Body Use Interior Operation"),t=i==="737-800",n=i==="A321neo",r=i==="CRH5A",a=Ut?[i,t?"Boeing":"Airbus",t?"737 NG":"A320neo",ke("\u6DA1\u6247","Turbofan"),2,ke("\u4E0B\u5355\u7FFC","Low wing"),t?"39.47 m":n?"44.51 m":"37.57 m","35.8 m",t?"5,765 km":n?"7,400 km":"6,300 km",ke("\u5355\u901A\u9053","Single aisle"),"M 0.78",ke("\u524D\u4E09\u70B9\u5F0F","Tricycle")]:si?["25T",ke("\u5BA2\u8F66","Coach"),"160 km/h",ke("\u53EF\u53D8","Variable"),"25T",ke("\u673A\u8F66\u7275\u5F15","Loco hauled"),"DC 600 V","1435 mm",ke("\u94A2\u5236","Steel"),ke("\u957F\u9014","Intercity"),ke("\u5EA7\u8F66 / \u5367\u8F66","Seat / berth"),ke("\u666E\u901F","Conventional")]:[i,ke("\u52A8\u8F66\u7EC4","EMU"),r?"200 km/h":"350 km/h","8",r?"CRH5":"CR400",r?"5M3T":"4M4T","AC 25 kV","1435 mm",r?ke("\u4E0D\u9508\u94A2","Steel"):ke("\u94DD\u5408\u91D1","Aluminium"),ke("\u57CE\u9645 / \u957F\u9014","Intercity"),ke("\u4E00\u7B49 / \u4E8C\u7B49","First / second"),ke("\u52A8\u529B\u5206\u6563","Distributed")];return"<h2>"+i+"</h2><small>"+ke(Ut?"\u53C2\u8003\u673A\u578B \xB7 \u62D6\u52A8\u65CB\u8F6C":"\u53C2\u8003\u8F66\u578B \xB7 \u62D6\u52A8\u65CB\u8F6C","Reference \xB7 Drag to rotate")+'</small><div id="holo"></div><div class="spec">'+e.split(" ").map((s,o)=>'<div style="animation-delay:'+o*.032+'s"><small>'+s+"</small>"+a[o]+"</div>").join("")+"</div>"}var ao=!0;function Xc(i){_1(i),Ut=!!Ie.air,si=Ie.slow,Kt=!0,bt=!1,ai=Or=0,ao=!0,mh(),ro(),Lt.locate()}function Br(i){Ie.elapsed=Math.max(0,Math.min(Ie.duration,i)),ao=!0,dr=!1,Hn=hn().j,Lt.locate?.(),U1()}function U1(){let{t:i,a:e,b:t,j:n,speed:r,f:a,height:s,done:o}=hn(),l=Ie;function f(c,u){let d=mt(c);d&&d.textContent!==u&&(d.textContent=u)}if(f("#speed",r+" km/h \xB7 "+ke("\u63A8\u7B97","Est.")),bt){let c="<b>"+l.code+"</b><span>"+l.line(At)+"</span><span>"+r+" km/h</span><span>"+Ui(i)+" \xB7 "+ke("\u56DE\u653E","Replay")+"</span>";mt("#rideData").innerHTML!==c&&(mt("#rideData").innerHTML=c);return}if(mt("#seek"))if(f("#journeyTime",Ui(i)+"  \xB7  "+(o?ke("\u5DF2\u62B5\u8FBE","Arrived"):Math.round(a*100)+"%")),mt("#seek").value=l.elapsed,f("[data-a=play]",yn.paused||o?"\u25B6":"\u2161"),Ut){mt(".arc i").style.left=a*100+"%";let c=mt("#beyond");if(c){let u=l.stops[n],d=l.stops[n+1]||u,h=l.path[u[4]],g=l.path[d[4]],x=(a-u[5])/(d[5]-u[5]||1);c.hidden=!(h[1]+(g[1]-h[1])*x>37500||h[0]+(g[0]-h[0])*x<-33e3),c.textContent=ke("\u5DF2\u98DE\u51FA\u8FBD\u5B81\u89C6\u91CE\u3000\xB7\u3000","Beyond Liaoning\u3000\xB7\u3000")+e[+At]+" \u2192 "+t[+At]}f("#stats",s.toLocaleString()+" m\u3000 /\u3000 "+Math.ceil((l.duration-l.elapsed)/60)+" min"),mt(".airStops").querySelectorAll("[data-stop]").forEach((u,d)=>{let h=d===n?"here":d<n?"passed":"";u.className!==h&&(u.className=h,u.querySelector("i").textContent=d===n?"\u2708":"")})}else dr||(ao&&(Hn=n),mt("#scroll").dataset.painted="")}function a5(i=!1){let e=document.createElement("dialog");e.className="library";let t="all",n=()=>{let r=Zt.filter(a=>t==="all"||t==="saved"&&Bi.has(a.code)||t==="recent"&&Zs.includes(a.code)||t===String(a.zone));t==="recent"&&r.sort((a,s)=>Zs.indexOf(a.code)-Zs.indexOf(s.code)),e.innerHTML='<button class="dismiss">\xD7</button><small>DEPARTURES\u3000 /\u3000 LIAONING</small><h2>'+ke(i?"\u5173\u4E8E\u65C5\u7A0B":"\u65C5\u7A0B\u624B\u518C",i?"About":"Journey book")+"</h2>"+(i?'<div class="source">'+ke("\u9EC4\u660F\u5F00\u573A\u56FA\u5B9A\u4E3A\u5317\u4EAC\u65F6\u95F4 18:30\u3002\u5404\u8D9F\u65C5\u7A0B\u72EC\u7ACB\u56DE\u653E\u3002\u94C1\u8DEF\u5C55\u793A 2026-12-17 \u90E8\u5206\u7AD9\u70B9\uFF0CZ \u5B57\u5934\u4E3A\u8FBD\u5B81\u9009\u6BB5\u3002\u822A\u73ED\u4E3A\u516C\u5F00\u73ED\u8868\u6837\u672C\uFF0C\u57CE\u5E02\u3001\u4F4D\u7F6E\u3001\u901F\u5EA6\u3001\u9AD8\u5EA6\u548C\u6CBF\u9014\u753B\u9762\u5747\u4E3A\u6A21\u62DF\u3002\u8F66\u578B\u4E3A\u53C2\u8003\uFF0C\u4E0D\u7528\u4E8E\u51FA\u884C\u3002","The lobby opens at 18:30 Beijing time. Independent replays use selected rail stops for 17 Dec 2026 and sample flight schedules. Z trains show regional sections. Paths, speeds, scenery and aircraft assignments are illustrative.")+"<p>\xA9 OpenStreetMap contributors \xB7 ODbL\u3000/\u3000Mapzen Terrain Tiles\u3000/\u3000Solar System Scope \xB7 CC BY 4.0</p><p>Freesound \xB7 fkunze (CC BY 4.0), mycompasstv & timsc (CC0)</p><details><summary>"+ke("\u5168\u90E8\u6765\u6E90\u4E0E\u7F72\u540D","Sources and credits")+'</summary><pre id="credits"></pre></details></div>':'<div class="tabs">'+[ke("\u5168\u90E8","All"),ke("\u6536\u85CF","Saved"),ke("\u6700\u8FD1","Recent"),...sr.map(a=>a[+At])].map((a,s)=>'<button data-view="'+(["all","saved","recent"][s]??s-3)+'">'+a+"</button>").join("")+'</div><div class="listing">'+(r.map(a=>'<button data-trip="'+a.i+'"><b>'+a.code+"</b><span>"+a.line(At)+"</span><small>"+Ui(a.start)+" \u2013 "+Ui(a.start+a.duration)+"\u3000"+(Bi.has(a.code)?"\u2665":"")+"</small></button>").join("")||"<p>"+ke("\u8FD9\u91CC\u8FD8\u6CA1\u6709\u65C5\u7A0B\u3002","No journeys yet.")+"</p>")+"</div>"),i?e.querySelector("pre").textContent=wd:e.querySelector('[data-view="'+t+'"]').className="sel"};e.onclick=r=>{let a=r.target.closest("button");a&&(a.dataset.view?(t=a.dataset.view,n()):(e.close(),a.dataset.trip&&Xc(+a.dataset.trip)))},e.onclose=()=>e.remove(),document.body.append(e),n(),e.showModal()}var Fr;function ro(){bt&&Lt?.updateMap&&(Fr={world:Lt,el:mt("#atlas")},Fr.el.inert=!0,Lt=null);let i=!bt&&!!Fr;i&&(Lt?.dispose(),Lt=Fr.world,Fr.el.inert=!1);let e=!bt&&Lt?.updateMap?Fr?.el||mt("#atlas"):null;i&&(Fr=null),N1?.dispose(),N1=null,document.documentElement.lang=At?"en":"zh-CN",document.body.className=Kt?"open":bt?"ride":"";let t=[ke("\u5168\u90E8","All"),ke("\u9AD8\u94C1","High-speed"),ke("\u666E\u901F","Rail"),ke("\u98DE\u673A","Flights")],n=Ie.code,r=Ie.line(At);if(document.body.innerHTML=t5()+"<header>"+ln("home",Gn("navigation")+"<div>"+ke("\u5373\u5C06\u51FA\u53D1","Departures")+"<small>"+ke("DEPARTURES","LIAONING")+"</small></div>","logo","Home")+'<div class="filters pill">'+t.map((s,o)=>ln("f"+o,Gn(["layers","train-front","train-front","plane"][o])+s,Or===o?"sel":"",s)).join("")+'</div><div class="tools">'+(bt?ln("switch",Gn(Ut?"train-front":"plane")+(Ut?ke("\u5217\u8F66","Train"):ke("\u98DE\u673A","Flight")),"glass shellSwitch"):"<button data-a=lobby class=toHall>"+ke("\u51FA\u53D1\u5927\u5385","Lobby")+"</button><span id=localtime></span>")+"<small>"+ke("\u56DE\u653E","REPLAY")+"</small>"+ln("lang",Gn("globe")+(At?"\u4E2D\u6587":"EN"),"glass",ke("\u5207\u6362\u81F3\u82F1\u6587","Switch to Chinese"))+'</div></header><footer><div class="pill">'+(bt?ln("exit",Gn("x")+ke("\u9000\u51FA\u540C\u884C","Exit Ride Along"))+"<div id=rideData>"+r+"</div>":ln("book",Gn("layers")+ke("\u65C5\u7A0B\u624B\u518C","Journeys"))+[0,10,16].map(s=>ln("pick"+s,Gn(s===16?"plane":"train-front")+Zt[s].code,Kt&&Ie.i===s?"sel":"")).join("")+ln("about","\u24D8","",ke("\u5173\u4E8E","About")))+"</div><small>"+(bt?"":"<span id=phase></span>")+'</small></footer><section id="panel"><canvas id="sky"></canvas><div id="head"><div><b>'+n+'</b>\u3000<small id="speed"></small><span>'+r+"</span></div>"+ln("fav",Gn("heart"),Bi.has(Ie.code)?"sel":"",ke("\u6536\u85CF","Save"))+ln("home",Gn("x"),"",ke("\u5173\u95ED","Close"))+"</div><main><nav>"+[ke("\u6CBF\u9014","Route"),ke("\u56FE\u9274","Model"),ke("\u5C65\u5386","History")].map((s,o)=>ln("t"+o,Gn(["route",Ut?"plane":"train-front","history"][o])+s,o===ai?"sel":"",s)).join("")+"</nav><article>"+(ai===1?r5():ai===2?n5():i5())+"</article></main></section>",Kt&&Ut&&!ai){let s=document.createElement("div");s.id="beyond",s.className="glass",s.hidden=!0,document.body.append(s)}if(window.syncRecording8=null,Wc?.(),e?(mt("#atlas").replaceWith(e),Lt.updateMap(At,Kt,Ut,Or,si)):(Lt?.dispose(),Lt=bt?Ut?Fd(mt("#atlas"),At):ih(mt("#atlas"),At,si,s=>{si=s}):Kd(mt("#atlas"),At,Kt,Ut,Or,Xc,si)),Kt&&(!e||i)&&Lt.locate(),bt&&Ut&&Lt.aboard(),bt?Ad(mt("#atlas"),At,Lt,Ut):et.active&&_c(),bt){let s=bd(mt("#atlas"),At,Lt,Ut),o=Dd(mt("#atlas"),At,Lt);Wc=()=>{s(),o()}}else Wc=null;if(Vc({icons:Q4,attrs:{width:17,height:17,"stroke-width":1.65}}),mt("#panel").inert=!Kt,Kt&&ai===1&&(N1=uh(mt("#holo"),Ut)),(Kt||bt)&&U1(),Kt&&!ai){mt("#seek").oninput=s=>Br(+s.target.value);for(let s of document.querySelectorAll("[data-stop]"))s.onclick=()=>Br(Ie.stops[+s.dataset.stop][2]-Ie.start),s.onkeydown=o=>{o.key==="Enter"&&s.click()}}let a=mt("#scroll");if(a){let s=null,o,l=f=>{ao=!1,a.dataset.painted="",dr=!1,Hn=Math.min(Ie.stops.length-1,Math.max(0,Hn+f)),clearTimeout(o),o=setTimeout(()=>Hn=Math.round(Hn),145)};a.onwheel=f=>{f.preventDefault(),l(Math.sign(f.deltaY)*Math.min(1,Math.abs(f.deltaY)*(f.deltaMode?.22:.009)))},a.onpointerdown=f=>{s=f.clientY,a.setPointerCapture(f.pointerId)},a.onpointermove=f=>{s!==null&&(l((s-f.clientY)*4.5/a.clientHeight),s=f.clientY)},a.onpointerup=f=>{s=null;let c=document.elementFromPoint(f.clientX,f.clientY)?.closest(".stop");c&&Math.abs(Si-Hn)<.08&&Br(Ie.stops[+c.dataset.a.slice(1)][2]-Ie.start)},a.onpointercancel=()=>s=null}document.querySelectorAll(".mover").forEach(s=>{let o=mt("#p"+s.dataset.p);s.path=o,s.len=o.getTotalLength()})}function mh(){ph=performance.now(),dr=!0,Si=0,Hn=hn().j}document.onclick=i=>{let e=i.target.closest("button")?.dataset.a;if(e){if(e==="lobby"){gh();return}if(e==="lang")At=!At;else if(e==="switch")_1(Ut?0:16),Ut=!!Ie.air,si=!1,ai=0,Kt=!1,bt=!0;else if(e==="book"||e==="about"){a5(e==="about");return}else if(e.startsWith("pick")){Xc(+e.slice(4));return}else if(e==="fav"){let t=Ie.code;Bi.has(t)?Bi.delete(t):Bi.add(t),hc("saves",[...Bi]),i.target.closest("button").classList.toggle("sel",Bi.has(t));return}else if(e==="play"){hn().done?(yn.paused=!1,Br(0)):yn.paused=!yn.paused,U1();return}else if(e==="rate"){yn.rate=yn.rate===1?5:yn.rate===5?20:1,i.target.textContent=yn.rate+"\xD7";return}else if(e==="highlight"){Br(Ie.duration*Ie.highlight);return}else if(e==="home")Kt=bt=!1,Or=0;else if(e==="ride")yn.paused=!1,hn().done&&(Ie.elapsed=Ie.duration*Ie.highlight),Kt=!1,bt=!0;else if(e==="exit")Kt=!0,bt=!1;else if(e==="replay"){yn.paused=!1,Br(0);return}else if(e==="back"){Br(Ie.elapsed);return}else if(e.startsWith("f"))Or=+e[1],Kt=bt=!1;else if(/^t[0-2]$/.test(e))ai=+e[1],ai||mh();else return;ro()}};document.onkeydown=i=>{document.querySelector("dialog[open]")||Oa||i.defaultPrevented||i.target.tagName==="INPUT"||(i.key==="Escape"&&(bt?document.querySelector("[data-a=exit]"):mt(".logo")).click(),Kt&&!ai&&!Ut&&["ArrowUp","ArrowDown"].includes(i.key)&&(ao=!1,dr=!1,Hn=Math.max(0,Math.min(Ie.stops.length-1,Math.round(Hn)+(i.key==="ArrowUp"?-1:1)))))};function s5(i){let e=mt("#sky"),t=e.clientWidth,n=e.clientHeight;(e.width!==t*2||e.height!==n*2)&&(e.width=t*2,e.height=n*2);let r=e.getContext("2d");r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,t,n);for(let a=0;a<170;a++)r.fillStyle="rgba(193,229,255,"+(.23+.18*Math.sin(a*67+i))+")",r.beginPath(),r.arc(a*167.81%t,a*227.19%n,a%9?.56:1.1,0,7),r.fill();for(let a=0;a<3;a++){let s=(i+a*.27)%5.7/1.65;if(s>1)continue;r.save(),r.translate(t*(1.13-s*1.45)+a*45,n*(.05+a*.19)+s*t*.72),r.rotate(-.48),r.globalAlpha=Math.sin(Math.PI*s)*(a===1?.42:.94);let o=r.createLinearGradient(0,0,170,0);o.addColorStop(0,"white"),o.addColorStop(.24,"#8ad5ffbd"),o.addColorStop(1,"#559aff00"),r.shadowColor="#69caff",r.shadowBlur=10,r.fillStyle=o,r.beginPath(),r.moveTo(0,-1.3),r.lineTo(170,0),r.lineTo(0,1.3),r.fill(),r.fillStyle="white",r.beginPath(),r.arc(0,0,1.9,0,7),r.fill(),r.restore()}}window.addEventListener("resize",()=>{let i=mt("#scroll");i&&(i.dataset.painted="")});var F1=0,hh=0;function qc(i){if(document.hidden||i-F1<1e3/66){requestAnimationFrame(qc);return}let e=(i-F1)*.001,t=Math.min(.083,e);if(F1=i,bt&&et.active&&!Lt.paused()&&(et.elapsed+=t,et.blend=Math.min(1,et.elapsed/300)),Oa||Sd(Math.min(.5,e),Kt||bt,bt&&Lt.paused()),(Kt||bt)&&i-hh>140&&(hh=i,U1(),hn().done&&bt&&!Lt.paused()&&mt(".picker button:last-child")?.click()),e5||(Ur=i/1e3),!bt&&mt("#localtime")){let n=y1(),r=Ys(n);if(mt("#localtime").textContent!==r){mt("#localtime").textContent=r;let a=Ea(n).phase;mt("#phase").textContent=(At?"LIAONING\u3000 /\u3000 ":"\u8FBD\u5B81\u3000 /\u3000 ")+(At?["NIGHT","BLUE HOUR","SUNRISE","SUNSET","DAYLIGHT"]:["\u591C\u8272","\u84DD\u8C03\u65F6\u523B","\u6668\u5149","\u66AE\u8272","\u65E5\u5149"])[a]}}if((!Oa||!Lt.ready()||document.documentElement.classList.contains("landing"))&&Lt.draw(bt?t:Ur),Kt){s5(Ur+.34*Math.sin(Ur*.41)),N1?.draw(Ur);let n=mt("#scroll");if(n&&(dr||Math.abs(Si-Hn)>1e-4||n.dataset.painted!=="yes")){n.dataset.painted="yes";let r=hn(),a=(i-ph)/1e3,s=r.j+Math.min(1,Math.max(0,(r.f-r.a[5])/(r.b[5]-r.a[5]||1)));dr?(s=Math.min(Ie.stops.length-1,Math.max(0,(a-.32)*1.68)),Si=Math.max(0,Math.min(Ie.stops.length-1,s-.2*Math.sin(s*Math.PI*2))),a>.6+(Ie.stops.length-1)/1.68&&(dr=!1,Hn=hn().j)):Si+=(Hn-Si)*(1-Math.exp(-t*10));let o=n.clientHeight/4.42,l=n.clientHeight*.5;mt("#rail").style.cssText="top:"+(l-Si*o)+"px;height:"+o*(Ie.stops.length-1)+"px",mt("#light").style.top=l+(s-Si)*o+"px",n.querySelectorAll(".stop").forEach((f,c)=>{let u=Math.abs(c-Si),d=Math.max(0,1-u),h=f.firstChild,g=f.lastChild;f.style.top=l+(c-Si)*o+"px",h.style.transform="translate(-50%,-79%) scale("+Math.max(.38,1-u*.29)+")",h.style.opacity=Math.max(.16,1-.36*u),h.style.filter="drop-shadow(0 0 "+(4+d*10)+"px #269eff66) brightness("+(1+d*.25)+")",g.style.opacity=Math.max(.35,1-.25*u),g.firstChild.style.fontSize=(At?14:15)+d*(At?2:5)+"px";let x=Ie.stops[c],m=u<.52?(c===Ie.stops.length-1?ke("\u62B5\u8FBE","Arrival"):ke("\u53D1 ","Dep ")+Ui(x[3])+(c?" \xB7 "+(x[3]-x[2])/60+" min":""))+"<br>"+Math.round(x[5]*Ie.km)+" km":"";g.lastChild.innerHTML!==m&&(g.lastChild.innerHTML=m)})}}requestAnimationFrame(qc)}document.addEventListener("webglcontextlost",i=>{i.target.isConnected&&!i.target.closest("#holo")&&i.target.closest("#atlas")&&(i.preventDefault(),sessionStorage.rescue12?failure():(sessionStorage.rescue12="1",location.reload()))},!0);window.inspect12=()=>({code:Ie.code,elapsed:Ie.elapsed,...hn()});ro();requestAnimationFrame(qc);function gh(){Oa||(Oa=!0,Kt=bt=Ut=si=!1,_1(0),Or=0,Lt?.reset||ro(),Lt.reset(),ro(),Lt.draw(Ur),yd(At,()=>(Lt.draw(Ur),Lt.ready()),()=>{Oa=!1,F1=performance.now()}))}!bt&&location.hash!=="#map"&&gh();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

lucide/dist/esm/defaultAttributes.mjs:
lucide/dist/esm/createElement.mjs:
lucide/dist/esm/shared/src/utils/mergeClasses.mjs:
lucide/dist/esm/shared/src/utils/hasA11yProp.mjs:
lucide/dist/esm/shared/src/utils/toCamelCase.mjs:
lucide/dist/esm/shared/src/utils/toPascalCase.mjs:
lucide/dist/esm/replaceElement.mjs:
lucide/dist/esm/icons/arrow-up-right.mjs:
lucide/dist/esm/icons/chevron-down.mjs:
lucide/dist/esm/icons/chevron-up.mjs:
lucide/dist/esm/icons/globe.mjs:
lucide/dist/esm/icons/heart.mjs:
lucide/dist/esm/icons/layers.mjs:
lucide/dist/esm/icons/locate-fixed.mjs:
lucide/dist/esm/icons/map-pin.mjs:
lucide/dist/esm/icons/navigation.mjs:
lucide/dist/esm/icons/plane.mjs:
lucide/dist/esm/icons/rotate-ccw-clock.mjs:
lucide/dist/esm/icons/rotate-ccw.mjs:
lucide/dist/esm/icons/route.mjs:
lucide/dist/esm/icons/train-front.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.91.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
