(()=>{var Ju=0,Cf=1,Ku=2;var Fs=1,$u=2,wa=3,rr=0,Zt=1,Ft=2,Cr=0,Ta=1,pi=2,Ef=3,Rf=4,ju=5;var Er=100,Qu=101,e0=102,t0=103,n0=104,i0=200,r0=201,a0=202,s0=203,Pf=204,If=205,o0=206,l0=207,f0=208,c0=209,u0=210,d0=211,h0=212,p0=213,m0=214,Yo=0,Zo=1,Jo=2,la=3,Ko=4,$o=5,jo=6,Qo=7,Us=0,g0=1,x0=2,mi=0,Lf=1,Df=2,Nf=3,Ff=4,Uf=5,Bf=6,Of=7;var kf=300,Rr=301,Aa=302,El=303,Rl=304,Ji=1e3,fi=1001,el=1002,Xt=1003,v0=1004;var Bs=1005;var ln=1006,Pl=1007;var Di=1008;var Rn=1009,zf=1010,Gf=1011,Ca=1012,Il=1013,ei=1014,qn=1015,ti=1016,Ll=1017,Dl=1018,Pr=1020,Hf=35902,Vf=35899,Wf=1021,qf=1022,ni=1023,Ri=1026,Ni=1027,Nl=1028,Fl=1029,ar=1030,Ul=1031;var Bl=1033,Os=33776,ks=33777,zs=33778,Gs=33779,Ol=35840,kl=35841,zl=35842,Gl=35843,Hl=36196,Vl=37492,Wl=37496,ql=37488,Xl=37489,Hs=37490,Yl=37491,Zl=37808,Jl=37809,Kl=37810,$l=37811,jl=37812,Ql=37813,e1=37814,t1=37815,n1=37816,i1=37817,r1=37818,a1=37819,s1=37820,o1=37821,l1=36492,f1=36494,c1=36495,u1=36283,d1=36284,Vs=36285,h1=36286;var ns=2300,tl=2301,Vo=2302,pf=2303,mf=2400,gf=2401,xf=2402;var y0=3200;var Ea=0,_0=1,Fi="",qt="srgb",is="srgb-linear",rs="linear",St="srgb";var Wo=7680;var S0=519,M0=512,b0=513,w0=514,Xf=515,T0=516,A0=517,Yf=518,Zf=519,Jf=35044;var Kf="300 es",Wn=2e3,fa=2001;function Ch(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Eh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function C0(){let i=ca("canvas");return i.style.display="block",i}var lu={},ua=null;function as(...i){let e="THREE."+i.shift();ua?ua("log",e,...i):console.log(e,...i)}function E0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=E0(i);let e="THREE."+i.shift();if(ua)ua("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=E0(i);let e="THREE."+i.shift();if(ua)ua("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qa(...i){let e=i.join(" ");e in lu||(lu[e]=!0,Ke(...i))}function R0(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var P0={[Yo]:Yo,[Jo]:jo,[Ko]:Ko,[la]:$o,[Zo]:Zo,[jo]:Jo,[Qo]:Qo,[$o]:la},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qo=Math.PI/180,nl=180/Math.PI;function sr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Rh(i,e){return(i%e+e)%e}function z1(i,e,t){return(1-t)*i+t*e}function I0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function p1(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function L0(i,e){if(e.constructor===Float32Array)return i;let t=p1(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function D0(i,e){if(e.constructor===Float32Array)return i;let t=p1(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let f=n[r+0],l=n[r+1],c=n[r+2],u=n[r+3],d=a[s+0],h=a[s+1],g=a[s+2],x=a[s+3];if(u!==x||f!==d||l!==h||c!==g){let m=f*d+l*h+c*g+u*x;m<0&&(d=-d,h=-h,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let S=Math.acos(m),w=Math.sin(S);p=Math.sin(p*S)/w,o=Math.sin(o*S)/w,f=f*p+d*o,l=l*p+h*o,c=c*p+g*o,u=u*p+x*o}else{f=f*p+d*o,l=l*p+h*o,c=c*p+g*o,u=u*p+x*o;let S=1/Math.sqrt(f*f+l*l+c*c+u*u);f*=S,l*=S,c*=S,u*=S}}e[t]=f,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,a,s){let o=n[r],f=n[r+1],l=n[r+2],c=n[r+3],u=a[s],d=a[s+1],h=a[s+2],g=a[s+3];return e[t]=o*g+c*u+f*h-l*d,e[t+1]=f*g+c*d+l*u-o*h,e[t+2]=l*g+c*h+o*d-f*u,e[t+3]=c*g-o*u-f*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,f=Math.sin,l=o(n/2),c=o(r/2),u=o(a/2),d=f(n/2),h=f(r/2),g=f(a/2);switch(s){case"XYZ":this._x=d*c*u+l*h*g,this._y=l*h*u-d*c*g,this._z=l*c*g+d*h*u,this._w=l*c*u-d*h*g;break;case"YXZ":this._x=d*c*u+l*h*g,this._y=l*h*u-d*c*g,this._z=l*c*g-d*h*u,this._w=l*c*u+d*h*g;break;case"ZXY":this._x=d*c*u-l*h*g,this._y=l*h*u+d*c*g,this._z=l*c*g+d*h*u,this._w=l*c*u-d*h*g;break;case"ZYX":this._x=d*c*u-l*h*g,this._y=l*h*u+d*c*g,this._z=l*c*g-d*h*u,this._w=l*c*u+d*h*g;break;case"YZX":this._x=d*c*u+l*h*g,this._y=l*h*u+d*c*g,this._z=l*c*g-d*h*u,this._w=l*c*u-d*h*g;break;case"XZY":this._x=d*c*u-l*h*g,this._y=l*h*u-d*c*g,this._z=l*c*g+d*h*u,this._w=l*c*u+d*h*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],f=t[9],l=t[2],c=t[6],u=t[10],d=n+o+u;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(c-f)*h,this._y=(a-l)*h,this._z=(s-r)*h}else if(n>o&&n>u){let h=2*Math.sqrt(1+n-o-u);this._w=(c-f)/h,this._x=.25*h,this._y=(r+s)/h,this._z=(a+l)/h}else if(o>u){let h=2*Math.sqrt(1+o-n-u);this._w=(a-l)/h,this._x=(r+s)/h,this._y=.25*h,this._z=(f+c)/h}else{let h=2*Math.sqrt(1+u-n-o);this._w=(s-r)/h,this._x=(a+l)/h,this._y=(f+c)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,f=t._y,l=t._z,c=t._w;return this._x=n*c+s*o+r*l-a*f,this._y=r*c+s*f+a*o-n*l,this._z=a*c+s*l+n*f-r*o,this._w=s*c-n*o-r*f-a*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let f=1-t;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);f=Math.sin(f*l)/c,t=Math.sin(t*l)/c,this._x=this._x*f+n*t,this._y=this._y*f+r*t,this._z=this._z*f+a*t,this._w=this._w*f+s*t,this._onChangeCallback()}else this._x=this._x*f+n*t,this._y=this._y*f+r*t,this._z=this._z*f+a*t,this._w=this._w*f+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,f=e.w,l=2*(s*r-o*n),c=2*(o*t-a*r),u=2*(a*n-s*t);return this.x=t+f*l+s*u-o*c,this.y=n+f*c+o*l-a*u,this.z=r+f*u+a*c-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,f=t.z;return this.x=r*f-a*o,this.y=a*s-n*f,this.z=n*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return G1.copy(this).projectOnVector(e),this.sub(G1)}reflect(e){return this.sub(G1.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},G1=new V,fu=new Cn,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,a,s,o,f,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,f,l)}set(e,t,n,r,a,s,o,f,l){let c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=t,c[4]=a,c[5]=f,c[6]=n,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],f=n[6],l=n[1],c=n[4],u=n[7],d=n[2],h=n[5],g=n[8],x=r[0],m=r[3],p=r[6],S=r[1],w=r[4],y=r[7],T=r[2],E=r[5],v=r[8];return a[0]=s*x+o*S+f*T,a[3]=s*m+o*w+f*E,a[6]=s*p+o*y+f*v,a[1]=l*x+c*S+u*T,a[4]=l*m+c*w+u*E,a[7]=l*p+c*y+u*v,a[2]=d*x+h*S+g*T,a[5]=d*m+h*w+g*E,a[8]=d*p+h*y+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],f=e[6],l=e[7],c=e[8];return t*s*c-t*o*l-n*a*c+n*o*f+r*a*l-r*s*f}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],f=e[6],l=e[7],c=e[8],u=c*s-o*l,d=o*f-c*a,h=l*a-s*f,g=t*u+n*d+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*l-c*n)*x,e[2]=(o*n-r*s)*x,e[3]=d*x,e[4]=(c*t-r*f)*x,e[5]=(r*a-o*t)*x,e[6]=h*x,e[7]=(n*f-l*t)*x,e[8]=(s*t-n*a)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){let f=Math.cos(a),l=Math.sin(a);return this.set(n*f,n*l,-n*(f*s+l*o)+s+e,-r*l,r*f,-r*(-l*s+f*o)+o+t,0,0,1),this}scale(e,t){return Qa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(H1.makeScale(e,t)),this}rotate(e){return Qa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(H1.makeRotation(-e)),this}translate(e,t){return Qa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(H1.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},H1=new nt,cu=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ph(){let i={enabled:!0,workingColorSpace:is,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===St&&(r.r=Ei(r.r),r.g=Ei(r.g),r.b=Ei(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===St&&(r.r=oa(r.r),r.g=oa(r.g),r.b=oa(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Fi?rs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[is]:{primaries:e,whitePoint:n,transfer:rs,toXYZ:cu,fromXYZ:uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:cu,fromXYZ:uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}var ht=Ph();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function oa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hr,il=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hr===void 0&&(Hr=ca("canvas")),Hr.width=e.width,Hr.height=e.height;let r=Hr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ca("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Ei(a[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ih=0,da=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(V1(r[s].image)):a.push(V1(r[s]))}else a=V1(r);n.url=a}return t||(e.images[this.uuid]=n),n}};function V1(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?il.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Lh=0,W1=new V,Gt=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,r=fi,a=ln,s=Di,o=ni,f=Rn,l=i.DEFAULT_ANISOTROPY,c=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=sr(),this.name="",this.source=new da(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=f,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(W1).x}get height(){return this.source.getSize(W1).y}get depth(){return this.source.getSize(W1).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case el:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case el:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=kf;Gt.DEFAULT_ANISOTROPY=1;var Pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a,f=e.elements,l=f[0],c=f[4],u=f[8],d=f[1],h=f[5],g=f[9],x=f[2],m=f[6],p=f[10];if(Math.abs(c-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,y=(h+1)/2,T=(p+1)/2,E=(c+d)/4,v=(u+x)/4,M=(g+m)/4;return w>y&&w>T?w<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(w),r=E/n,a=v/n):y>T?y<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),n=E/r,a=M/r):T<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(T),n=v/a,r=M/a),this.set(n,r,a,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-c)*(d-c));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(d-c)/S,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Gt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new da(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ss=class extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends Gt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,a,s,o,f,l,c,u,d,h,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,f,l,c,u,d,h,g,x,m)}set(e,t,n,r,a,s,o,f,l,c,u,d,h,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=a,p[5]=s,p[9]=o,p[13]=f,p[2]=l,p[6]=c,p[10]=u,p[14]=d,p[3]=h,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Vr.setFromMatrixColumn(e,0).length(),a=1/Vr.setFromMatrixColumn(e,1).length(),s=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),f=Math.cos(r),l=Math.sin(r),c=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let d=s*c,h=s*u,g=o*c,x=o*u;t[0]=f*c,t[4]=-f*u,t[8]=l,t[1]=h+g*l,t[5]=d-x*l,t[9]=-o*f,t[2]=x-d*l,t[6]=g+h*l,t[10]=s*f}else if(e.order==="YXZ"){let d=f*c,h=f*u,g=l*c,x=l*u;t[0]=d+x*o,t[4]=g*o-h,t[8]=s*l,t[1]=s*u,t[5]=s*c,t[9]=-o,t[2]=h*o-g,t[6]=x+d*o,t[10]=s*f}else if(e.order==="ZXY"){let d=f*c,h=f*u,g=l*c,x=l*u;t[0]=d-x*o,t[4]=-s*u,t[8]=g+h*o,t[1]=h+g*o,t[5]=s*c,t[9]=x-d*o,t[2]=-s*l,t[6]=o,t[10]=s*f}else if(e.order==="ZYX"){let d=s*c,h=s*u,g=o*c,x=o*u;t[0]=f*c,t[4]=g*l-h,t[8]=d*l+x,t[1]=f*u,t[5]=x*l+d,t[9]=h*l-g,t[2]=-l,t[6]=o*f,t[10]=s*f}else if(e.order==="YZX"){let d=s*f,h=s*l,g=o*f,x=o*l;t[0]=f*c,t[4]=x-d*u,t[8]=g*u+h,t[1]=u,t[5]=s*c,t[9]=-o*c,t[2]=-l*c,t[6]=h*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=s*f,h=s*l,g=o*f,x=o*l;t[0]=f*c,t[4]=-u,t[8]=l*c,t[1]=d*u+x,t[5]=s*c,t[9]=h*u-g,t[2]=g*u-h,t[6]=o*c,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dh,e,Nh)}lookAt(e,t,n){let r=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Wi.crossVectors(n,Ln),Wi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Wi.crossVectors(n,Ln)),Wi.normalize(),fo.crossVectors(Ln,Wi),r[0]=Wi.x,r[4]=fo.x,r[8]=Ln.x,r[1]=Wi.y,r[5]=fo.y,r[9]=Ln.y,r[2]=Wi.z,r[6]=fo.z,r[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],f=n[8],l=n[12],c=n[1],u=n[5],d=n[9],h=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],w=n[7],y=n[11],T=n[15],E=r[0],v=r[4],M=r[8],O=r[12],I=r[1],F=r[5],N=r[9],B=r[13],A=r[2],b=r[6],L=r[10],R=r[14],U=r[3],P=r[7],z=r[11],X=r[15];return a[0]=s*E+o*I+f*A+l*U,a[4]=s*v+o*F+f*b+l*P,a[8]=s*M+o*N+f*L+l*z,a[12]=s*O+o*B+f*R+l*X,a[1]=c*E+u*I+d*A+h*U,a[5]=c*v+u*F+d*b+h*P,a[9]=c*M+u*N+d*L+h*z,a[13]=c*O+u*B+d*R+h*X,a[2]=g*E+x*I+m*A+p*U,a[6]=g*v+x*F+m*b+p*P,a[10]=g*M+x*N+m*L+p*z,a[14]=g*O+x*B+m*R+p*X,a[3]=S*E+w*I+y*A+T*U,a[7]=S*v+w*F+y*b+T*P,a[11]=S*M+w*N+y*L+T*z,a[15]=S*O+w*B+y*R+T*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],f=e[9],l=e[13],c=e[2],u=e[6],d=e[10],h=e[14],g=e[3],x=e[7],m=e[11],p=e[15],S=f*h-l*d,w=o*h-l*u,y=o*d-f*u,T=s*h-l*c,E=s*d-f*c,v=s*u-o*c;return t*(x*S-m*w+p*y)-n*(g*S-m*T+p*E)+r*(g*w-x*T+p*v)-a*(g*y-x*E+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],f=e[2],l=e[6],c=e[10];return t*(s*c-o*l)-n*(a*c-o*f)+r*(a*l-s*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],f=e[6],l=e[7],c=e[8],u=e[9],d=e[10],h=e[11],g=e[12],x=e[13],m=e[14],p=e[15],S=t*o-n*s,w=t*f-r*s,y=t*l-a*s,T=n*f-r*o,E=n*l-a*o,v=r*l-a*f,M=c*x-u*g,O=c*m-d*g,I=c*p-h*g,F=u*m-d*x,N=u*p-h*x,B=d*p-h*m,A=S*B-w*N+y*F+T*I-E*O+v*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/A;return e[0]=(o*B-f*N+l*F)*b,e[1]=(r*N-n*B-a*F)*b,e[2]=(x*v-m*E+p*T)*b,e[3]=(d*E-u*v-h*T)*b,e[4]=(f*I-s*B-l*O)*b,e[5]=(t*B-r*I+a*O)*b,e[6]=(m*y-g*v-p*w)*b,e[7]=(c*v-d*y+h*w)*b,e[8]=(s*N-o*I+l*M)*b,e[9]=(n*I-t*N-a*M)*b,e[10]=(g*E-x*y+p*S)*b,e[11]=(u*y-c*E-h*S)*b,e[12]=(o*O-s*F-f*M)*b,e[13]=(t*F-n*O+r*M)*b,e[14]=(x*w-g*T-m*S)*b,e[15]=(c*T-u*w+d*S)*b,this}scale(e){let t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,f=e.z,l=a*s,c=a*o;return this.set(l*s+n,l*o-r*f,l*f+r*o,0,l*o+r*f,c*o+n,c*f-r*s,0,l*f-r*o,c*f+r*s,a*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,a=t._x,s=t._y,o=t._z,f=t._w,l=a+a,c=s+s,u=o+o,d=a*l,h=a*c,g=a*u,x=s*c,m=s*u,p=o*u,S=f*l,w=f*c,y=f*u,T=n.x,E=n.y,v=n.z;return r[0]=(1-(x+p))*T,r[1]=(h+y)*T,r[2]=(g-w)*T,r[3]=0,r[4]=(h-y)*E,r[5]=(1-(d+p))*E,r[6]=(m+S)*E,r[7]=0,r[8]=(g+w)*v,r[9]=(m-S)*v,r[10]=(1-(d+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=Vr.set(r[0],r[1],r[2]).length(),o=Vr.set(r[4],r[5],r[6]).length(),f=Vr.set(r[8],r[9],r[10]).length();a<0&&(s=-s),Kn.copy(this);let l=1/s,c=1/o,u=1/f;return Kn.elements[0]*=l,Kn.elements[1]*=l,Kn.elements[2]*=l,Kn.elements[4]*=c,Kn.elements[5]*=c,Kn.elements[6]*=c,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=s,n.y=o,n.z=f,this}makePerspective(e,t,n,r,a,s,o=Wn,f=!1){let l=this.elements,c=2*a/(t-e),u=2*a/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r),g,x;if(f)g=a/(s-a),x=s*a/(s-a);else if(o===Wn)g=-(s+a)/(s-a),x=-2*s*a/(s-a);else if(o===fa)g=-s/(s-a),x=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=Wn,f=!1){let l=this.elements,c=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),h=-(n+r)/(n-r),g,x;if(f)g=1/(s-a),x=s/(s-a);else if(o===Wn)g=-2/(s-a),x=-(s+a)/(s-a);else if(o===fa)g=-1/(s-a),x=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vr=new V,Kn=new yt,Dh=new V(0,0,0),Nh=new V(1,1,1),Wi=new V,fo=new V,Ln=new V,du=new yt,hu=new Cn,Qn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],f=r[1],l=r[5],c=r[9],u=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(f,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(f,a));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(f,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,h),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hu.setFromEuler(this),this.setFromQuaternion(hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Fh=0,pu=new V,Wr=new Cn,bi=new yt,co=new V,Ha=new V,Uh=new V,Bh=new Cn,mu=new V(1,0,0),gu=new V(0,1,0),xu=new V(0,0,1),vu={type:"added"},Oh={type:"removed"},qr={type:"childadded",child:null},q1={type:"childremoved",child:null},Yt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new Qn,n=new Cn,r=new V(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new yt},normalMatrix:{value:new nt}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(mu,e)}rotateY(e){return this.rotateOnAxis(gu,e)}rotateZ(e){return this.rotateOnAxis(xu,e)}translateOnAxis(e,t){return pu.copy(e).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mu,e)}translateY(e){return this.translateOnAxis(gu,e)}translateZ(e){return this.translateOnAxis(xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?co.copy(e):co.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Ha,co,this.up):bi.lookAt(co,Ha,this.up),this.quaternion.setFromRotationMatrix(bi),r&&(bi.extractRotation(r.matrixWorld),Wr.setFromRotationMatrix(bi),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vu),qr.child=e,this.dispatchEvent(qr),qr.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Oh),q1.child=e,this.dispatchEvent(q1),q1.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vu),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,e,Uh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,Bh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let f=o.shapes;if(Array.isArray(f))for(let l=0,c=f.length;l<c;l++){let u=f[l];a(e.shapes,u)}else a(e.shapes,f)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let f=0,l=this.material.length;f<l;f++)o.push(a(e.materials,this.material[f]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let f=this.animations[o];r.animations.push(a(e.animations,f))}}if(t){let o=s(e.geometries),f=s(e.materials),l=s(e.textures),c=s(e.images),u=s(e.shapes),d=s(e.skeletons),h=s(e.animations),g=s(e.nodes);o.length>0&&(n.geometries=o),f.length>0&&(n.materials=f),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=r,n;function s(o){let f=[];for(let l in o){let c=o[l];delete c.metadata,f.push(c)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Yt.DEFAULT_UP=new V(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},kh={type:"move"},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null,o=this._targetRay,f=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(f.matrix.fromArray(a.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,a.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(a.linearVelocity)):f.hasLinearVelocity=!1,a.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(a.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kh)))}return o!==null&&(o.visible=r!==null),f!==null&&(f.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},N0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qi={h:0,s:0,l:0},uo={h:0,s:0,l:0};function X1(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=Rh(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=X1(s,a,e+1/3),this.g=X1(s,a,e),this.b=X1(s,a,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=qt){function n(a){a!==void 0&&parseFloat(a)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=N0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return ht.workingToColorSpace(xn.copy(this),e),Math.round(ct(xn.r*255,0,255))*65536+Math.round(ct(xn.g*255,0,255))*256+Math.round(ct(xn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(xn.copy(this),t);let n=xn.r,r=xn.g,a=xn.b,s=Math.max(n,r,a),o=Math.min(n,r,a),f,l,c=(o+s)/2;if(o===s)f=0,l=0;else{let u=s-o;switch(l=c<=.5?u/(s+o):u/(2-s-o),s){case n:f=(r-a)/u+(r<a?6:0);break;case r:f=(a-n)/u+2;break;case a:f=(n-r)/u+4;break}f/=6}return e.h=f,e.s=l,e.l=c,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=qt){ht.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,r=xn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(qi),this.setHSL(qi.h+e,qi.s+t,qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qi),e.getHSL(uo);let n=z1(qi.h,uo.h,t),r=z1(qi.s,uo.s,t),a=z1(qi.l,uo.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Je;Je.NAMES=N0;var ls=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var It=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new V,wi=new V,Y1=new V,Ti=new V,Xr=new V,Yr=new V,yu=new V,Z1=new V,J1=new V,K1=new V,$1=new Pt,j1=new Pt,Q1=new Pt,li=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),$n.subVectors(e,t),r.cross($n);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){$n.subVectors(r,t),wi.subVectors(n,t),Y1.subVectors(e,t);let s=$n.dot($n),o=$n.dot(wi),f=$n.dot(Y1),l=wi.dot(wi),c=wi.dot(Y1),u=s*l-o*o;if(u===0)return a.set(0,0,0),null;let d=1/u,h=(l*f-o*c)*d,g=(s*c-o*f)*d;return a.set(1-h-g,g,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,r,a,s,o,f){return this.getBarycoord(e,t,n,r,Ti)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(a,Ti.x),f.addScaledVector(s,Ti.y),f.addScaledVector(o,Ti.z),f)}static getInterpolatedAttribute(e,t,n,r,a,s){return $1.setScalar(0),j1.setScalar(0),Q1.setScalar(0),$1.fromBufferAttribute(e,t),j1.fromBufferAttribute(e,n),Q1.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector($1,a.x),s.addScaledVector(j1,a.y),s.addScaledVector(Q1,a.z),s}static isFrontFacing(e,t,n,r){return $n.subVectors(n,t),wi.subVectors(e,t),$n.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),$n.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,a=this.c,s,o;Xr.subVectors(r,n),Yr.subVectors(a,n),Z1.subVectors(e,n);let f=Xr.dot(Z1),l=Yr.dot(Z1);if(f<=0&&l<=0)return t.copy(n);J1.subVectors(e,r);let c=Xr.dot(J1),u=Yr.dot(J1);if(c>=0&&u<=c)return t.copy(r);let d=f*u-c*l;if(d<=0&&f>=0&&c<=0&&f-c>0)return s=f/(f-c),t.copy(n).addScaledVector(Xr,s);K1.subVectors(e,a);let h=Xr.dot(K1),g=Yr.dot(K1);if(g>=0&&h<=g)return t.copy(a);let x=h*l-f*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Yr,o);let m=c*g-h*u;if(m<=0&&u-c>=0&&h-g>=0)return yu.subVectors(a,r),o=(u-c)/(u-c+(h-g)),t.copy(r).addScaledVector(yu,o);let p=1/(m+x+d);return s=x*p,o=d*p,t.copy(n).addScaledVector(Xr,s).addScaledVector(Yr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},di=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,jn):jn.fromBufferAttribute(a,s),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ho.copy(n.boundingBox)),ho.applyMatrix4(e.matrixWorld),this.union(ho)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Va),po.subVectors(this.max,Va),Zr.subVectors(e.a,Va),Jr.subVectors(e.b,Va),Kr.subVectors(e.c,Va),Xi.subVectors(Jr,Zr),Yi.subVectors(Kr,Jr),vr.subVectors(Zr,Kr);let t=[0,-Xi.z,Xi.y,0,-Yi.z,Yi.y,0,-vr.z,vr.y,Xi.z,0,-Xi.x,Yi.z,0,-Yi.x,vr.z,0,-vr.x,-Xi.y,Xi.x,0,-Yi.y,Yi.x,0,-vr.y,vr.x,0];return!ef(t,Zr,Jr,Kr,po)||(t=[1,0,0,0,1,0,0,0,1],!ef(t,Zr,Jr,Kr,po))?!1:(mo.crossVectors(Xi,Yi),t=[mo.x,mo.y,mo.z],ef(t,Zr,Jr,Kr,po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new V,new V,new V,new V,new V,new V,new V,new V],jn=new V,ho=new di,Zr=new V,Jr=new V,Kr=new V,Xi=new V,Yi=new V,vr=new V,Va=new V,po=new V,mo=new V,yr=new V;function ef(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){yr.fromArray(i,a);let o=r.x*Math.abs(yr.x)+r.y*Math.abs(yr.y)+r.z*Math.abs(yr.z),f=e.dot(yr),l=t.dot(yr),c=n.dot(yr);if(Math.max(-Math.max(f,l,c),Math.min(f,l,c))>o)return!1}return!0}var Qt=new V,go=new xe,zh=0,tn=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Jf,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?p1(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.applyMatrix3(e),this.setXY(t,go.x,go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):L0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):D0(e,this.array)}};var fs=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var cs=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gh=new di,Wa=new V,tf=new V,hi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gh.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wa.subVectors(e,this.center);let t=Wa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Wa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wa.copy(e.center).add(tf)),this.expandByPoint(Wa.copy(e.center).sub(tf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hh=0,Vn=new yt,nf=new Yt,$r=new V,Dn=new di,qa=new di,on=new V,ft=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ch(e)?cs:fs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new nt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return nf.lookAt(e),nf.updateMatrix(),this.applyMatrix4(nf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let a=t[n];Dn.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];qa.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(Dn.min,qa.min),Dn.expandByPoint(on),on.addVectors(Dn.max,qa.max),Dn.expandByPoint(on)):(Dn.expandByPoint(qa.min),Dn.expandByPoint(qa.max))}Dn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)on.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(on));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],f=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)on.fromBufferAttribute(o,l),f&&($r.fromBufferAttribute(e,l),on.add($r)),r=Math.max(r,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));let o=[],f=[],l=new Uint8Array(n.count);for(let O=0;O<n.count;O++)o[O]=new V,f[O]=new V;let c=new V,u=new V,d=new V,h=new xe,g=new xe,x=new xe,m=new V,p=new V;function S(O,I,F){l[O]=l[I]=l[F]=1,c.fromBufferAttribute(n,O),u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,F),h.fromBufferAttribute(a,O),g.fromBufferAttribute(a,I),x.fromBufferAttribute(a,F),u.sub(c),d.sub(c),g.sub(h),x.sub(h);let N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-g.y).multiplyScalar(N),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(N),o[O].add(m),o[I].add(m),o[F].add(m),f[O].add(p),f[I].add(p),f[F].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let O=0,I=w.length;O<I;++O){let F=w[O],N=F.start,B=F.count;for(let A=N,b=N+B;A<b;A+=3)S(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let y=new V,T=new V,E=new V,v=new V;function M(O){E.fromBufferAttribute(r,O),v.copy(E);let I=o[O];y.copy(I),y.sub(E.multiplyScalar(E.dot(I))).normalize(),T.crossVectors(v,I);let N=T.dot(f[O])<0?-1:1;s.setXYZW(O,y.x,y.y,y.z,N)}for(let O=0,I=n.count;O<I;++O)l[O]&&M(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let r=new V,a=new V,s=new V,o=new V,f=new V,l=new V,c=new V,u=new V;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),s.fromBufferAttribute(t,m),c.subVectors(s,a),u.subVectors(r,a),c.cross(u),o.fromBufferAttribute(n,g),f.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(c),f.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,f.x,f.y,f.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),a.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),c.subVectors(s,a),u.subVectors(r,a),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(o,f){let l=o.array,c=o.itemSize,u=o.normalized,d=new l.constructor(f.length*c),h=0,g=0;for(let x=0,m=f.length;x<m;x++){o.isInterleavedBufferAttribute?h=f[x]*o.data.stride+o.offset:h=f[x]*c;for(let p=0;p<c;p++)d[g++]=l[h++]}return new tn(d,c,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let f=r[o],l=e(f,n);t.setAttribute(o,l)}let a=this.morphAttributes;for(let o in a){let f=[],l=a[o];for(let c=0,u=l.length;c<u;c++){let d=l[c],h=e(d,n);f.push(h)}t.morphAttributes[o]=f}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,f=s.length;o<f;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let f=this.parameters;for(let l in f)f[l]!==void 0&&(e[l]=f[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let f in n){let l=n[f];e.data.attributes[f]=l.toJSON(e.data)}let r={},a=!1;for(let f in this.morphAttributes){let l=this.morphAttributes[f],c=[];for(let u=0,d=l.length;u<d;u++){let h=l[u];c.push(h.toJSON(e.data))}c.length>0&&(r[f]=c,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let c=r[l];this.setAttribute(l,c.clone(t))}let a=e.morphAttributes;for(let l in a){let c=[],u=a[l];for(let d=0,h=u.length;d<h;d++)c.push(u[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,c=s.length;l<c;l++){let u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},us=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jf,this.updateRanges=[],this.version=0,this.uuid=sr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_u(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_u(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _u(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=sr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bn=new V,pa=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e!==void 0?p1(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){as("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){as("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):L0(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):D0(e,this.data.array)}},rf=new V,Vh=new V,Wh=new nt,An=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rf.subVectors(n,t).cross(Vh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rf),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wh.getNormalMatrix(e),r=this.coplanarPoint(rf).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qh=0,Nn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=Ta,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pf,this.blendDst=If,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=S0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){let s=[];for(let o in a){let f=a[o];delete f.metadata,s.push(f)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new An().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pi=class extends Nn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jr,Xa=new V,Qr=new V,ea=new V,ta=new xe,Ya=new xe,F0=new yt,xo=new V,Za=new V,vo=new V,Su=new xe,af=new xe,Mu=new xe,Ki=class extends Yt{constructor(e=new Pi){if(super(),this.isSprite=!0,this.type="Sprite",jr===void 0){jr=new ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new us(t,5);jr.setIndex([0,1,2,0,2,3]),jr.setAttribute("position",new pa(n,3,0,!1)),jr.setAttribute("uv",new pa(n,2,3,!1))}this.geometry=jr,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qr.setFromMatrixScale(this.matrixWorld),F0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ea.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qr.multiplyScalar(-ea.z);let n=this.material.rotation,r,a;n!==0&&(a=Math.cos(n),r=Math.sin(n));let s=this.center;yo(xo.set(-.5,-.5,0),ea,s,Qr,r,a),yo(Za.set(.5,-.5,0),ea,s,Qr,r,a),yo(vo.set(.5,.5,0),ea,s,Qr,r,a),Su.set(0,0),af.set(1,0),Mu.set(1,1);let o=e.ray.intersectTriangle(xo,Za,vo,!1,Xa);if(o===null&&(yo(Za.set(-.5,.5,0),ea,s,Qr,r,a),af.set(0,1),o=e.ray.intersectTriangle(xo,vo,Za,!1,Xa),o===null))return;let f=e.ray.origin.distanceTo(Xa);f<e.near||f>e.far||t.push({distance:f,point:Xa.clone(),uv:li.getInterpolation(Xa,xo,Za,vo,Su,af,Mu,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function yo(i,e,t,n,r,a){ta.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ya.x=a*ta.x-r*ta.y,Ya.y=r*ta.x+a*ta.y):Ya.copy(ta),i.copy(e),i.x+=Ya.x,i.y+=Ya.y,i.applyMatrix4(F0)}var Ci=new V,sf=new V,_o=new V,So=new V,ma=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){sf.copy(e).add(t).multiplyScalar(.5),_o.copy(t).sub(e).normalize(),So.copy(this.origin).sub(sf);let a=e.distanceTo(t)*.5,s=-this.direction.dot(_o),o=So.dot(this.direction),f=-So.dot(_o),l=So.lengthSq(),c=Math.abs(1-s*s),u,d,h,g;if(c>0)if(u=s*f-o,d=s*o-f,g=a*c,u>=0)if(d>=-g)if(d<=g){let x=1/c;u*=x,d*=x,h=u*(u+s*d+2*o)+d*(s*u+d+2*f)+l}else d=a,u=Math.max(0,-(s*d+o)),h=-u*u+d*(d+2*f)+l;else d=-a,u=Math.max(0,-(s*d+o)),h=-u*u+d*(d+2*f)+l;else d<=-g?(u=Math.max(0,-(-s*a+o)),d=u>0?-a:Math.min(Math.max(-a,-f),a),h=-u*u+d*(d+2*f)+l):d<=g?(u=0,d=Math.min(Math.max(-a,-f),a),h=d*(d+2*f)+l):(u=Math.max(0,-(s*a+o)),d=u>0?a:Math.min(Math.max(-a,-f),a),h=-u*u+d*(d+2*f)+l);else d=s>0?-a:a,u=Math.max(0,-(s*d+o)),h=-u*u+d*(d+2*f)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(sf).addScaledVector(_o,d),h}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),r=Ci.dot(Ci)-n*n,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=n-s,f=n+s;return f<0?null:o<0?this.at(f,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,f,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),c>=0?(a=(e.min.y-d.y)*c,s=(e.max.y-d.y)*c):(a=(e.max.y-d.y)*c,s=(e.min.y-d.y)*c),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),u>=0?(o=(e.min.z-d.z)*u,f=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,f=(e.min.z-d.z)*u),n>f||o>r)||((o>n||n!==n)&&(n=o),(f<r||r!==r)&&(r=f),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,r,a){let s=this.origin,o=this.direction,f=o.x,l=o.y,c=o.z,u=e.x-s.x,d=e.y-s.y,h=e.z-s.z,g=t.x-s.x,x=t.y-s.y,m=t.z-s.z,p=n.x-s.x,S=n.y-s.y,w=n.z-s.z,y=Math.abs(f),T=Math.abs(l),E=Math.abs(c),v,M,O,I,F,N,B,A,b,L,R,U;if(y>=T&&y>=E?(O=f,N=u,b=g,U=p,f>=0?(v=l,M=c,I=d,F=h,B=x,A=m,L=S,R=w):(v=c,M=l,I=h,F=d,B=m,A=x,L=w,R=S)):T>=E?(O=l,N=d,b=x,U=S,l>=0?(v=c,M=f,I=h,F=u,B=m,A=g,L=w,R=p):(v=f,M=c,I=u,F=h,B=g,A=m,L=p,R=w)):(O=c,N=h,b=m,U=w,c>=0?(v=f,M=l,I=u,F=d,B=g,A=x,L=p,R=S):(v=l,M=f,I=d,F=u,B=x,A=g,L=S,R=p)),O===0)return null;let P=v/O,z=M/O,X=1/O,le=I-P*N,fe=F-z*N,K=B-P*b,ce=A-z*b,we=L-P*U,ke=R-z*U,ve=we*ce-ke*K,ze=le*ke-fe*we,lt=K*fe-ce*le;if(r){if(ve<0||ze<0||lt<0)return null}else if((ve<0||ze<0||lt<0)&&(ve>0||ze>0||lt>0))return null;let Ue=ve+ze+lt;if(Ue===0)return null;let $e=X*(ve*N+ze*b+lt*U);return(Ue>0?$e<0:$e>0)?null:this.at($e/Ue,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Us,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bu=new yt,_r=new ma,Mo=new hi,wu=new V,bo=new V,wo=new V,To=new V,of=new V,Ao=new V,Tu=new V,Co=new V,tt=class extends Yt{constructor(e=new ft,t=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Ao.set(0,0,0);for(let f=0,l=a.length;f<l;f++){let c=o[f],u=a[f];c!==0&&(of.fromBufferAttribute(u,e),s?Ao.addScaledVector(of,c):Ao.addScaledVector(of.sub(t),c))}t.add(Ao)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(a),_r.copy(e.ray).recast(e.near),!(Mo.containsPoint(_r.origin)===!1&&(_r.intersectSphere(Mo,wu)===null||_r.origin.distanceToSquared(wu)>(e.far-e.near)**2))&&(bu.copy(a).invert(),_r.copy(e.ray).applyMatrix4(bu),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_r)))}_computeIntersections(e,t,n){let r,a=this.geometry,s=this.material,o=a.index,f=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,u=a.attributes.normal,d=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=s[m.materialIndex],S=Math.max(m.start,h.start),w=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=S,T=w;y<T;y+=3){let E=o.getX(y),v=o.getX(y+1),M=o.getX(y+2);r=Eo(this,p,e,n,l,c,u,E,v,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let S=o.getX(m),w=o.getX(m+1),y=o.getX(m+2);r=Eo(this,s,e,n,l,c,u,S,w,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(f!==void 0)if(Array.isArray(s))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=s[m.materialIndex],S=Math.max(m.start,h.start),w=Math.min(f.count,Math.min(m.start+m.count,h.start+h.count));for(let y=S,T=w;y<T;y+=3){let E=y,v=y+1,M=y+2;r=Eo(this,p,e,n,l,c,u,E,v,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(f.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let S=m,w=m+1,y=m+2;r=Eo(this,s,e,n,l,c,u,S,w,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Xh(i,e,t,n,r,a,s,o){let f;if(e.side===Zt?f=n.intersectTriangle(s,a,r,!0,o):f=n.intersectTriangle(r,a,s,e.side===rr,o),f===null)return null;Co.copy(o),Co.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Co);return l<t.near||l>t.far?null:{distance:l,point:Co.clone(),object:i}}function Eo(i,e,t,n,r,a,s,o,f,l){i.getVertexPosition(o,bo),i.getVertexPosition(f,wo),i.getVertexPosition(l,To);let c=Xh(i,e,t,n,bo,wo,To,Tu);if(c){let u=new V;li.getBarycoord(Tu,bo,wo,To,u),r&&(c.uv=li.getInterpolatedAttribute(r,o,f,l,u,new xe)),a&&(c.uv1=li.getInterpolatedAttribute(a,o,f,l,u,new xe)),s&&(c.normal=li.getInterpolatedAttribute(s,o,f,l,u,new V),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:f,c:l,normal:new V,materialIndex:0};li.getNormal(bo,wo,To,d.normal),c.face=d,c.barycoord=u}return c}var ds=class extends Gt{constructor(e=null,t=1,n=1,r,a,s,o,f,l=Xt,c=Xt,u,d){super(null,s,o,f,l,c,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ga=class extends tn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},na=new yt,Au=new yt,Ro=[],Cu=new di,Yh=new yt,Ja=new tt,Ka=new hi,hs=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ga(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Yh)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,na),Cu.copy(e.boundingBox).applyMatrix4(na),this.boundingBox.union(Cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,na),Ka.copy(e.boundingSphere).applyMatrix4(na),this.boundingSphere.union(Ka)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=n.length+1,s=e*a+1;for(let o=0;o<n.length;o++)n[o]=r[s+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ja.geometry=this.geometry,Ja.material=this.material,Ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ka.copy(this.boundingSphere),Ka.applyMatrix4(n),e.ray.intersectsSphere(Ka)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,na),Au.multiplyMatrices(n,na),Ja.matrixWorld=Au,Ja.raycast(e,Ro);for(let s=0,o=Ro.length;s<o;s++){let f=Ro[s];f.instanceId=a,f.object=this,t.push(f)}Ro.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(r*this.count),r,this.count,Nl,qn));let a=this.morphTexture.source.data.data,s=0;for(let l=0;l<n.length;l++)s+=n[l];let o=this.geometry.morphTargetsRelative?1:1-s,f=r*e;return a[f]=o,a.set(n,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sr=new hi,Zh=new xe(.5,.5),Po=new V,$i=class{constructor(e=new An,t=new An,n=new An,r=new An,a=new An,s=new An){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],f=a[2],l=a[3],c=a[4],u=a[5],d=a[6],h=a[7],g=a[8],x=a[9],m=a[10],p=a[11],S=a[12],w=a[13],y=a[14],T=a[15];if(r[0].setComponents(l-s,h-c,p-g,T-S).normalize(),r[1].setComponents(l+s,h+c,p+g,T+S).normalize(),r[2].setComponents(l+o,h+u,p+x,T+w).normalize(),r[3].setComponents(l-o,h-u,p-x,T-w).normalize(),n)r[4].setComponents(f,d,m,y).normalize(),r[5].setComponents(l-f,h-d,p-m,T-y).normalize();else if(r[4].setComponents(l-f,h-d,p-m,T-y).normalize(),t===Wn)r[5].setComponents(l+f,h+d,p+m,T+y).normalize();else if(t===fa)r[5].setComponents(f,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(e){Sr.center.set(0,0,0);let t=Zh.distanceTo(e.center);return Sr.radius=.7071067811865476+t,Sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Po.x=r.normal.x>0?e.max.x:e.min.x,Po.y=r.normal.y>0?e.max.y:e.min.y,Po.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Po)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eu=new yt,sl=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];Eu.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new $i),n[r].setFromProjectionMatrix(Eu,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $i),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ii=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ol=new V,ll=new V,Ru=new yt,$a=new ma,Io=new hi,lf=new V,Pu=new V,ji=class extends Yt{constructor(e=new ft,t=new Ii){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)ol.fromBufferAttribute(t,r-1),ll.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ol.distanceTo(ll);e.setAttribute("lineDistance",new je(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),Io.radius+=a,e.ray.intersectsSphere(Io)===!1)return;Ru.copy(r).invert(),$a.copy(e.ray).applyMatrix4(Ru);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),f=o*o,l=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,s.start),g=Math.min(c.count,s.start+s.count);for(let x=h,m=g-1;x<m;x+=l){let p=c.getX(x),S=c.getX(x+1),w=Lo(this,e,$a,f,p,S,x);w&&t.push(w)}if(this.isLineLoop){let x=c.getX(g-1),m=c.getX(h),p=Lo(this,e,$a,f,x,m,g-1);p&&t.push(p)}}else{let h=Math.max(0,s.start),g=Math.min(d.count,s.start+s.count);for(let x=h,m=g-1;x<m;x+=l){let p=Lo(this,e,$a,f,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Lo(this,e,$a,f,g-1,h,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Lo(i,e,t,n,r,a,s){let o=i.geometry.attributes.position;if(ol.fromBufferAttribute(o,r),ll.fromBufferAttribute(o,a),t.distanceSqToSegment(ol,ll,lf,Pu)>n)return;lf.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(lf);if(!(l<e.near||l>e.far))return{distance:l,point:Pu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Iu=new V,Lu=new V,ps=class extends ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)Iu.fromBufferAttribute(t,r),Lu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Iu.distanceTo(Lu);e.setAttribute("lineDistance",new je(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xa=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Du=new yt,vf=new ma,Do=new hi,No=new V,ms=class extends Yt{constructor(e=new ft,t=new xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(r),Do.radius+=a,e.ray.intersectsSphere(Do)===!1)return;Du.copy(r).invert(),vf.copy(e.ray).applyMatrix4(Du);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),f=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,s.start),h=Math.min(l.count,s.start+s.count);for(let g=d,x=h;g<x;g++){let m=l.getX(g);No.fromBufferAttribute(u,m),Nu(No,m,f,r,e,t,this)}}else{let d=Math.max(0,s.start),h=Math.min(u.count,s.start+s.count);for(let g=d,x=h;g<x;g++)No.fromBufferAttribute(u,g),Nu(No,g,f,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Nu(i,e,t,n,r,a,s){let o=vf.distanceSqToPoint(i);if(o<t){let f=new V;vf.closestPointToPoint(i,f),f.applyMatrix4(n);let l=r.ray.origin.distanceTo(f);if(l<r.near||l>r.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var gs=class extends Gt{constructor(e=[],t=Rr,n,r,a,s,o,f,l,c){super(e,t,n,r,a,s,o,f,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},en=class extends Gt{constructor(e,t,n,r,a,s,o,f,l){super(e,t,n,r,a,s,o,f,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fn=class extends Gt{constructor(e,t,n=ei,r,a,s,o=Xt,f=Xt,l,c=Ri,u=1){if(c!==Ri&&c!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,a,s,o,f,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new da(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xs=class extends Fn{constructor(e,t=ei,n=Rr,r,a,s=Xt,o=Xt,f,l=Ri){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,n,r,a,s,o,f,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vs=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Vt=class i extends ft{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let f=[],l=[],c=[],u=[],d=0,h=0;g("z","y","x",-1,-1,n,t,e,s,a,0),g("z","y","x",1,-1,n,t,-e,s,a,1),g("x","z","y",1,1,e,n,t,r,s,2),g("x","z","y",1,-1,e,n,-t,r,s,3),g("x","y","z",1,-1,e,t,n,r,a,4),g("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(f),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(u,2));function g(x,m,p,S,w,y,T,E,v,M,O){let I=y/v,F=T/M,N=y/2,B=T/2,A=E/2,b=v+1,L=M+1,R=0,U=0,P=new V;for(let z=0;z<L;z++){let X=z*F-B;for(let le=0;le<b;le++){let fe=le*I-N;P[x]=fe*S,P[m]=X*w,P[p]=A,l.push(P.x,P.y,P.z),P[x]=0,P[m]=0,P[p]=E>0?1:-1,c.push(P.x,P.y,P.z),u.push(le/v),u.push(1-z/M),R+=1}}for(let z=0;z<M;z++)for(let X=0;X<v;X++){let le=d+X+b*z,fe=d+X+b*(z+1),K=d+(X+1)+b*(z+1),ce=d+(X+1)+b*z;f.push(le,fe,ce),f.push(fe,K,ce),U+=6}o.addGroup(h,U,O),h+=U,d+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mr=class i extends ft{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let a=[],s=[],o=[],f=[],l=new V,c=new xe;s.push(0,0,0),o.push(0,0,1),f.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let h=n+u/t*r;l.x=e*Math.cos(h),l.y=e*Math.sin(h),s.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(s[d]/e+1)/2,c.y=(s[d+1]/e+1)/2,f.push(c.x,c.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nt=class i extends ft{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:f};let l=this;r=Math.floor(r),a=Math.floor(a);let c=[],u=[],d=[],h=[],g=0,x=[],m=n/2,p=0;S(),s===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(h,2));function S(){let y=new V,T=new V,E=0,v=(t-e)/n;for(let M=0;M<=a;M++){let O=[],I=M/a,F=I*(t-e)+e;for(let N=0;N<=r;N++){let B=N/r,A=B*f+o,b=Math.sin(A),L=Math.cos(A);T.x=F*b,T.y=-I*n+m,T.z=F*L,u.push(T.x,T.y,T.z),y.set(b,v,L).normalize(),d.push(y.x,y.y,y.z),h.push(B,1-I),O.push(g++)}x.push(O)}for(let M=0;M<r;M++)for(let O=0;O<a;O++){let I=x[O][M],F=x[O+1][M],N=x[O+1][M+1],B=x[O][M+1];(e>0||O!==0)&&(c.push(I,F,B),E+=3),(t>0||O!==a-1)&&(c.push(F,N,B),E+=3)}l.addGroup(p,E,0),p+=E}function w(y){let T=g,E=new xe,v=new V,M=0,O=y===!0?e:t,I=y===!0?1:-1;for(let N=1;N<=r;N++)u.push(0,m*I,0),d.push(0,I,0),h.push(.5,.5),g++;let F=g;for(let N=0;N<=r;N++){let A=N/r*f+o,b=Math.cos(A),L=Math.sin(A);v.x=O*L,v.y=m*I,v.z=O*b,u.push(v.x,v.y,v.z),d.push(0,I,0),E.x=b*.5+.5,E.y=L*.5*I+.5,h.push(E.x,E.y),g++}for(let N=0;N<r;N++){let B=T+N,A=F+N;y===!0?c.push(A,A+1,B):c.push(A+1,A,B),M+=3}l.addGroup(p,M,y===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ys=class i extends Nt{constructor(e=1,t=1,n=32,r=1,a=!1,s=0,o=Math.PI*2){super(0,e,t,n,r,a,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:s,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fo=new V,Uo=new V,ff=new V,Bo=new li,_s=class extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),a=Math.cos(qo*t),s=e.getIndex(),o=e.getAttribute("position"),f=s?s.count:o.count,l=[0,0,0],c=["a","b","c"],u=new Array(3),d=new Map,h=[];for(let g=0;g<f;g+=3){s?(l[0]=s.getX(g),l[1]=s.getX(g+1),l[2]=s.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:m,c:p}=Bo;if(x.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),Bo.getNormal(ff),u[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){let w=(S+1)%3,y=u[S],T=u[w],E=Bo[c[S]],v=Bo[c[w]],M=`${y}_${T}`,O=`${T}_${y}`,I=d.get(O);I?(ff.dot(I.normal)<=a&&(h.push(E.x,E.y,E.z),h.push(v.x,v.y,v.z)),d.set(O,null)):d.has(M)||d.set(M,{index0:l[S],index1:l[w],normal:ff.clone()})}}for(let g of d.values())if(g){let{index0:x,index1:m}=g;Fo.fromBufferAttribute(o,x),Uo.fromBufferAttribute(o,m),h.push(Fo.x,Fo.y,Fo.z),h.push(Uo.x,Uo.y,Uo.z)}this.setAttribute("position",new je(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,a=n.length,s;t?s=t:s=e*n[a-1];let o=0,f=a-1,l;for(;o<=f;)if(r=Math.floor(o+(f-o)/2),l=n[r]-s,l<0)o=r+1;else if(l>0)f=r-1;else{f=r;break}if(r=f,n[r]===s)return r/(a-1);let c=n[r],d=n[r+1]-c,h=(s-c)/d;return(r+h)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);let s=this.getPoint(r),o=this.getPoint(a),f=t||(s.isVector2?new xe:new V);return f.copy(o).sub(s).normalize(),f}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],a=[],s=[],o=new V,f=new yt;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new V)}a[0]=new V,s[0]=new V;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=l&&(l=c,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let h=1;h<=e;h++){if(a[h]=a[h-1].clone(),s[h]=s[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ct(r[h-1].dot(r[h]),-1,1));a[h].applyMatrix4(f.makeRotationAxis(o,g))}s[h].crossVectors(r[h],a[h])}if(t===!0){let h=Math.acos(ct(a[0].dot(a[e]),-1,1));h/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(h=-h);for(let g=1;g<=e;g++)a[g].applyMatrix4(f.makeRotationAxis(r[g],h*g)),s[g].crossVectors(r[g],a[g])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},va=class extends Un{constructor(e=0,t=0,n=1,r=1,a=0,s=Math.PI*2,o=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=f}getPoint(e,t=new xe){let n=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);let o=this.aStartAngle+e*a,f=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=f-this.aX,h=l-this.aY;f=d*c-h*u+this.aX,l=d*u+h*c+this.aY}return n.set(f,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fl=class extends va{constructor(e,t,n,r,a,s){super(e,t,n,n,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function $f(){let i=0,e=0,t=0,n=0;function r(a,s,o,f){i=a,e=o,t=-3*a+3*s-2*o-f,n=2*a-2*s+o+f}return{initCatmullRom:function(a,s,o,f,l){r(s,o,l*(o-a),l*(f-s))},initNonuniformCatmullRom:function(a,s,o,f,l,c,u){let d=(s-a)/l-(o-a)/(l+c)+(o-s)/c,h=(o-s)/c-(f-s)/(c+u)+(f-o)/u;d*=c,h*=c,r(s,o,d,h)},calc:function(a){let s=a*a,o=s*a;return i+e*a+t*s+n*o}}}var Fu=new V,Uu=new V,cf=new $f,uf=new $f,df=new $f,Qi=class extends Un{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e,o=Math.floor(s),f=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:f===0&&o===a-1&&(o=a-2,f=1);let l,c;this.closed||o>0?l=r[(o-1)%a]:(Uu.subVectors(r[0],r[1]).add(r[0]),l=Uu);let u=r[o%a],d=r[(o+1)%a];if(this.closed||o+2<a?c=r[(o+2)%a]:(Fu.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=Fu),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),h),x=Math.pow(u.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(c),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),cf.initNonuniformCatmullRom(l.x,u.x,d.x,c.x,g,x,m),uf.initNonuniformCatmullRom(l.y,u.y,d.y,c.y,g,x,m),df.initNonuniformCatmullRom(l.z,u.z,d.z,c.z,g,x,m)}else this.curveType==="catmullrom"&&(cf.initCatmullRom(l.x,u.x,d.x,c.x,this.tension),uf.initCatmullRom(l.y,u.y,d.y,c.y,this.tension),df.initCatmullRom(l.z,u.z,d.z,c.z,this.tension));return n.set(cf.calc(f),uf.calc(f),df.calc(f)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bu(i,e,t,n,r){let a=(n-e)*.5,s=(r-t)*.5,o=i*i,f=i*o;return(2*t-2*n+a+s)*f+(-3*t+3*n-2*a-s)*o+a*i+t}function Jh(i,e){let t=1-i;return t*t*e}function Kh(i,e){return 2*(1-i)*i*e}function $h(i,e){return i*i*e}function es(i,e,t,n){return Jh(i,e)+Kh(i,t)+$h(i,n)}function jh(i,e){let t=1-i;return t*t*t*e}function Qh(i,e){let t=1-i;return 3*t*t*i*e}function e2(i,e){return 3*(1-i)*i*i*e}function t2(i,e){return i*i*i*e}function ts(i,e,t,n,r){return jh(i,e)+Qh(i,t)+e2(i,n)+t2(i,r)}var Ss=class extends Un{constructor(e=new xe,t=new xe,n=new xe,r=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new xe){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(ts(e,r.x,a.x,s.x,o.x),ts(e,r.y,a.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends Un{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(ts(e,r.x,a.x,s.x,o.x),ts(e,r.y,a.y,s.y,o.y),ts(e,r.z,a.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ms=class extends Un{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Un{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bs=class extends Un{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(es(e,r.x,a.x,s.x),es(e,r.y,a.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends Un{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,a=this.v1,s=this.v2;return n.set(es(e,r.x,a.x,s.x),es(e,r.y,a.y,s.y),es(e,r.z,a.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ws=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,f=r[s===0?s:s-1],l=r[s],c=r[s>r.length-2?r.length-1:s+1],u=r[s>r.length-3?r.length-1:s+2];return n.set(Bu(o,f.x,l.x,c.x,u.x),Bu(o,f.y,l.y,c.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new xe().fromArray(r))}return this}},yf=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:Qi,CubicBezierCurve:Ss,CubicBezierCurve3:cl,EllipseCurve:va,LineCurve:Ms,LineCurve3:ul,QuadraticBezierCurve:bs,QuadraticBezierCurve3:dl,SplineCurve:ws}),hl=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let s=r[a]-n,o=this.curves[a],f=o.getLength(),l=f===0?0:1-s/f;return o.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,a=this.curves;r<a.length;r++){let s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,f=s.getPoints(o);for(let l=0;l<f.length;l++){let c=f[l];n&&n.equals(c)||(t.push(c),n=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new yf[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ts=class extends hl{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ms(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let a=new bs(this.currentPoint.clone(),new xe(e,t),new xe(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,a,s){let o=new Ss(this.currentPoint.clone(),new xe(e,t),new xe(n,r),new xe(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ws(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,a,s){let o=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+o,t+f,n,r,a,s),this}absarc(e,t,n,r,a,s){return this.absellipse(e,t,n,n,r,a,s),this}ellipse(e,t,n,r,a,s,o,f){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,r,a,s,o,f),this}absellipse(e,t,n,r,a,s,o,f){let l=new va(e,t,n,r,a,s,o,f);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},er=class extends Ts{constructor(e){super(e),this.uuid=sr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ts().fromJSON(r))}return this}};function n2(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,a=U0(i,0,r,t,!0),s=[];if(!a||a.next===a.prev)return s;let o,f,l;if(n&&(a=o2(i,e,a,t)),i.length>80*t){o=i[0],f=i[1];let c=o,u=f;for(let d=t;d<r;d+=t){let h=i[d],g=i[d+1];h<o&&(o=h),g<f&&(f=g),h>c&&(c=h),g>u&&(u=g)}l=Math.max(c-o,u-f),l=l!==0?32767/l:0}return As(a,s,t,o,f,l,0),s}function U0(i,e,t,n,r){let a;if(r===v2(i,e,t,n)>0)for(let s=e;s<t;s+=n)a=Ou(s/n|0,i[s],i[s+1],a);else for(let s=t-n;s>=e;s-=n)a=Ou(s/n|0,i[s],i[s+1],a);return a&&ya(a,a.next)&&(Es(a),a=a.next),a}function br(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ya(t,t.next)||kt(t.prev,t,t.next)===0)){if(Es(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function As(i,e,t,n,r,a,s){if(!i)return;!s&&a&&d2(i,n,r,a);let o=i;for(;i.prev!==i.next;){let f=i.prev,l=i.next;if(a?r2(i,n,r,a):i2(i)){e.push(f.i,i.i,l.i),Es(i),i=l.next,o=l.next;continue}if(i=l,i===o){s?s===1?(i=a2(br(i),e),As(i,e,t,n,r,a,2)):s===2&&s2(i,e,t,n,r,a):As(br(i),e,t,n,r,a,1);break}}}function i2(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let r=e.x,a=t.x,s=n.x,o=e.y,f=t.y,l=n.y,c=Math.min(r,a,s),u=Math.min(o,f,l),d=Math.max(r,a,s),h=Math.max(o,f,l),g=n.next;for(;g!==e;){if(g.x>=c&&g.x<=d&&g.y>=u&&g.y<=h&&ja(r,o,a,f,s,l,g.x,g.y)&&kt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function r2(i,e,t,n){let r=i.prev,a=i,s=i.next;if(kt(r,a,s)>=0)return!1;let o=r.x,f=a.x,l=s.x,c=r.y,u=a.y,d=s.y,h=Math.min(o,f,l),g=Math.min(c,u,d),x=Math.max(o,f,l),m=Math.max(c,u,d),p=_f(h,g,e,t,n),S=_f(x,m,e,t,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=p&&y&&y.z<=S;){if(w.x>=h&&w.x<=x&&w.y>=g&&w.y<=m&&w!==r&&w!==s&&ja(o,c,f,u,l,d,w.x,w.y)&&kt(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==s&&ja(o,c,f,u,l,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=p;){if(w.x>=h&&w.x<=x&&w.y>=g&&w.y<=m&&w!==r&&w!==s&&ja(o,c,f,u,l,d,w.x,w.y)&&kt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=S;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==s&&ja(o,c,f,u,l,d,y.x,y.y)&&kt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function a2(i,e){let t=i;do{let n=t.prev,r=t.next.next;!ya(n,r)&&O0(n,t,t.next,r)&&Cs(n,r)&&Cs(r,n)&&(e.push(n.i,t.i,r.i),Es(t),Es(t.next),t=i=r),t=t.next}while(t!==i);return br(t)}function s2(i,e,t,n,r,a){let s=i;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&m2(s,o)){let f=k0(s,o);s=br(s,s.next),f=br(f,f.next),As(s,e,t,n,r,a,0),As(f,e,t,n,r,a,0);return}o=o.next}s=s.next}while(s!==i)}function o2(i,e,t,n){let r=[];for(let a=0,s=e.length;a<s;a++){let o=e[a]*n,f=a<s-1?e[a+1]*n:i.length,l=U0(i,o,f,n,!1);l===l.next&&(l.steiner=!0),r.push(p2(l))}r.sort(l2);for(let a=0;a<r.length;a++)t=f2(r[a],t);return t}function l2(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function f2(i,e){let t=c2(i,e);if(!t)return e;let n=k0(t,i);return br(n,n.next),br(t,t.next)}function c2(i,e){let t=e,n=i.x,r=i.y,a=-1/0,s;if(ya(i,t))return t;do{if(ya(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a&&(a=u,s=t.x<t.next.x?t:t.next,u===n))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,f=s.x,l=s.y,c=1/0;t=s;do{if(n>=t.x&&t.x>=f&&n!==t.x&&B0(r<l?n:a,r,f,l,r<l?a:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Cs(t,i)&&(u<c||u===c&&(t.x>s.x||t.x===s.x&&u2(s,t)))&&(s=t,c=u)}t=t.next}while(t!==o);return s}function u2(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function d2(i,e,t,n){let r=i;do r.z===0&&(r.z=_f(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,h2(r)}function h2(i){let e,t=1;do{let n=i,r;i=null;let a=null;for(e=0;n;){e++;let s=n,o=0;for(let l=0;l<t&&(o++,s=s.nextZ,!!s);l++);let f=t;for(;o>0||f>0&&s;)o!==0&&(f===0||!s||n.z<=s.z)?(r=n,n=n.nextZ,o--):(r=s,s=s.nextZ,f--),a?a.nextZ=r:i=r,r.prevZ=a,a=r;n=s}a.nextZ=null,t*=2}while(e>1);return i}function _f(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function p2(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function B0(i,e,t,n,r,a,s,o){return(r-s)*(e-o)>=(i-s)*(a-o)&&(i-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(n-o)}function ja(i,e,t,n,r,a,s,o){return!(i===s&&e===o)&&B0(i,e,t,n,r,a,s,o)}function m2(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!g2(i,e)&&(Cs(i,e)&&Cs(e,i)&&x2(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||ya(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ya(i,e){return i.x===e.x&&i.y===e.y}function O0(i,e,t,n){let r=ko(kt(i,e,t)),a=ko(kt(i,e,n)),s=ko(kt(t,n,i)),o=ko(kt(t,n,e));return!!(r!==a&&s!==o||r===0&&Oo(i,t,e)||a===0&&Oo(i,n,e)||s===0&&Oo(t,i,n)||o===0&&Oo(t,e,n))}function Oo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ko(i){return i>0?1:i<0?-1:0}function g2(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&O0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Cs(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function x2(i,e){let t=i,n=!1,r=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function k0(i,e){let t=Sf(i.i,i.x,i.y),n=Sf(e.i,e.x,e.y),r=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Ou(i,e,t,n){let r=Sf(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Es(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function v2(i,e,t,n){let r=0;for(let a=e,s=t-n;a<t;a+=n)r+=(i[s]-i[a])*(i[a+1]+i[s+1]),s=a;return r}var Mf=class{static triangulate(e,t,n=2){return n2(e,t,n)}},ci=class i{static area(e){let t=e.length,n=0;for(let r=t-1,a=0;a<t;r=a++)n+=e[r].x*e[a].y-e[a].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],a=[];ku(e),zu(n,e);let s=e.length;t.forEach(ku);for(let f=0;f<t.length;f++)r.push(s),s+=t[f].length,zu(n,t[f]);let o=Mf.triangulate(n,r);for(let f=0;f<o.length;f+=3)a.push(o.slice(f,f+3));return a}};function ku(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Rs=class i extends ft{constructor(e=new er([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],a=[];for(let o=0,f=e.length;o<f;o++){let l=e[o];s(l)}this.setAttribute("position",new je(r,3)),this.setAttribute("uv",new je(a,2)),this.computeVertexNormals();function s(o){let f=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:y2,w,y=!1,T,E,v,M;if(p){w=p.getSpacedPoints(c),y=!0,d=!1;let G=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(c,G),E=new V,v=new V,M=new V}d||(m=0,h=0,g=0,x=0);let O=o.extractPoints(l),I=O.shape,F=O.holes;if(!ci.isClockWise(I)){I=I.reverse();for(let G=0,Z=F.length;G<Z;G++){let W=F[G];ci.isClockWise(W)&&(F[G]=W.reverse())}}function B(G){let W=10000000000000001e-36,j=G[0];for(let $=1;$<=G.length;$++){let ge=$%G.length,pe=G[ge],Ie=pe.x-j.x,Oe=pe.y-j.y,Ge=Ie*Ie+Oe*Oe,H=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(j.x),Math.abs(j.y)),Te=W*H*H;if(Ge<=Te){G.splice(ge,1),$--;continue}j=pe}}B(I),F.forEach(B);let A=F.length,b=I;for(let G=0;G<A;G++){let Z=F[G];I=I.concat(Z)}function L(G,Z,W){return Z||et("ExtrudeGeometry: vec does not exist"),G.clone().addScaledVector(Z,W)}let R=I.length;function U(G,Z,W){let j,$,ge,pe=G.x-Z.x,Ie=G.y-Z.y,Oe=W.x-G.x,Ge=W.y-G.y,H=pe*pe+Ie*Ie,Te=pe*Ge-Ie*Oe;if(Math.abs(Te)>Number.EPSILON){let Le=Math.sqrt(H),Ae=Math.sqrt(Oe*Oe+Ge*Ge),ae=Z.x-Ie/Le,Xe=Z.y+pe/Le,Me=W.x-Ge/Ae,Pe=W.y+Oe/Ae,D=((Me-ae)*Ge-(Pe-Xe)*Oe)/(pe*Ge-Ie*Oe);j=ae+pe*D-G.x,$=Xe+Ie*D-G.y;let _=j*j+$*$;if(_<=2)return new xe(j,$);ge=Math.sqrt(_/2)}else{let Le=!1;pe>Number.EPSILON?Oe>Number.EPSILON&&(Le=!0):pe<-Number.EPSILON?Oe<-Number.EPSILON&&(Le=!0):Math.sign(Ie)===Math.sign(Ge)&&(Le=!0),Le?(j=-Ie,$=pe,ge=Math.sqrt(H)):(j=pe,$=Ie,ge=Math.sqrt(H/2))}return new xe(j/ge,$/ge)}let P=[];for(let G=0,Z=b.length,W=Z-1,j=G+1;G<Z;G++,W++,j++)W===Z&&(W=0),j===Z&&(j=0),P[G]=U(b[G],b[W],b[j]);let z=[],X,le=P.concat();for(let G=0,Z=A;G<Z;G++){let W=F[G];X=[];for(let j=0,$=W.length,ge=$-1,pe=j+1;j<$;j++,ge++,pe++)ge===$&&(ge=0),pe===$&&(pe=0),X[j]=U(W[j],W[ge],W[pe]);z.push(X),le=le.concat(X)}let fe;if(m===0)fe=ci.triangulateShape(b,F);else{let G=[],Z=[];for(let W=0;W<m;W++){let j=W/m,$=h*Math.cos(j*Math.PI/2),ge=g*Math.sin(j*Math.PI/2)+x;for(let pe=0,Ie=b.length;pe<Ie;pe++){let Oe=L(b[pe],P[pe],ge);ze(Oe.x,Oe.y,-$),j===0&&G.push(Oe)}for(let pe=0,Ie=A;pe<Ie;pe++){let Oe=F[pe];X=z[pe];let Ge=[];for(let H=0,Te=Oe.length;H<Te;H++){let Le=L(Oe[H],X[H],ge);ze(Le.x,Le.y,-$),j===0&&Ge.push(Le)}j===0&&Z.push(Ge)}}fe=ci.triangulateShape(G,Z)}let K=fe.length,ce=g+x;for(let G=0;G<R;G++){let Z=d?L(I[G],le[G],ce):I[G];y?(v.copy(T.normals[0]).multiplyScalar(Z.x),E.copy(T.binormals[0]).multiplyScalar(Z.y),M.copy(w[0]).add(v).add(E),ze(M.x,M.y,M.z)):ze(Z.x,Z.y,0)}for(let G=1;G<=c;G++)for(let Z=0;Z<R;Z++){let W=d?L(I[Z],le[Z],ce):I[Z];y?(v.copy(T.normals[G]).multiplyScalar(W.x),E.copy(T.binormals[G]).multiplyScalar(W.y),M.copy(w[G]).add(v).add(E),ze(M.x,M.y,M.z)):ze(W.x,W.y,u/c*G)}for(let G=m-1;G>=0;G--){let Z=G/m,W=h*Math.cos(Z*Math.PI/2),j=g*Math.sin(Z*Math.PI/2)+x;for(let $=0,ge=b.length;$<ge;$++){let pe=L(b[$],P[$],j);ze(pe.x,pe.y,u+W)}for(let $=0,ge=F.length;$<ge;$++){let pe=F[$];X=z[$];for(let Ie=0,Oe=pe.length;Ie<Oe;Ie++){let Ge=L(pe[Ie],X[Ie],j);y?ze(Ge.x,Ge.y+w[c-1].y,w[c-1].x+W):ze(Ge.x,Ge.y,u+W)}}}we(),ke();function we(){let G=r.length/3;if(d){let Z=0,W=R*Z;for(let j=0;j<K;j++){let $=fe[j];lt($[2]+W,$[1]+W,$[0]+W)}Z=c+m*2,W=R*Z;for(let j=0;j<K;j++){let $=fe[j];lt($[0]+W,$[1]+W,$[2]+W)}}else{for(let Z=0;Z<K;Z++){let W=fe[Z];lt(W[2],W[1],W[0])}for(let Z=0;Z<K;Z++){let W=fe[Z];lt(W[0]+R*c,W[1]+R*c,W[2]+R*c)}}n.addGroup(G,r.length/3-G,0)}function ke(){let G=r.length/3,Z=0;ve(b,Z),Z+=b.length;for(let W=0,j=F.length;W<j;W++){let $=F[W];ve($,Z),Z+=$.length}n.addGroup(G,r.length/3-G,1)}function ve(G,Z){let W=G.length;for(;--W>=0;){let j=W,$=W-1;$<0&&($=G.length-1);for(let ge=0,pe=c+m*2;ge<pe;ge++){let Ie=R*ge,Oe=R*(ge+1),Ge=Z+j+Ie,H=Z+$+Ie,Te=Z+$+Oe,Le=Z+j+Oe;Ue(Ge,H,Te,Le)}}}function ze(G,Z,W){f.push(G),f.push(Z),f.push(W)}function lt(G,Z,W){$e(G),$e(Z),$e(W);let j=r.length/3,$=S.generateTopUV(n,r,j-3,j-2,j-1);me($[0]),me($[1]),me($[2])}function Ue(G,Z,W,j){$e(G),$e(Z),$e(j),$e(Z),$e(W),$e(j);let $=r.length/3,ge=S.generateSideWallUV(n,r,$-6,$-3,$-2,$-1);me(ge[0]),me(ge[1]),me(ge[3]),me(ge[1]),me(ge[2]),me(ge[3])}function $e(G){r.push(f[G*3+0]),r.push(f[G*3+1]),r.push(f[G*3+2])}function me(G){a.push(G.x),a.push(G.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _2(t,n,e)}static fromJSON(e,t){let n=[];for(let a=0,s=e.shapes.length;a<s;a++){let o=t[e.shapes[a]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new yf[r.type]().fromJSON(r)),new i(n,e.options)}},y2={generateTopUV:function(i,e,t,n,r){let a=e[t*3],s=e[t*3+1],o=e[n*3],f=e[n*3+1],l=e[r*3],c=e[r*3+1];return[new xe(a,s),new xe(o,f),new xe(l,c)]},generateSideWallUV:function(i,e,t,n,r,a){let s=e[t*3],o=e[t*3+1],f=e[t*3+2],l=e[n*3],c=e[n*3+1],u=e[n*3+2],d=e[r*3],h=e[r*3+1],g=e[r*3+2],x=e[a*3],m=e[a*3+1],p=e[a*3+2];return Math.abs(o-c)<Math.abs(s-l)?[new xe(s,1-f),new xe(l,1-u),new xe(d,1-g),new xe(x,1-p)]:[new xe(o,1-f),new xe(c,1-u),new xe(h,1-g),new xe(m,1-p)]}};function _2(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let a=i[n];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var At=class i extends ft{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(n),f=Math.floor(r),l=o+1,c=f+1,u=e/o,d=t/f,h=[],g=[],x=[],m=[];for(let p=0;p<c;p++){let S=p*d-s;for(let w=0;w<l;w++){let y=w*u-a;g.push(y,-S,0),x.push(0,0,1),m.push(w/o),m.push(1-p/f)}}for(let p=0;p<f;p++)for(let S=0;S<o;S++){let w=S+l*p,y=S+l*(p+1),T=S+1+l*(p+1),E=S+1+l*p;h.push(w,y,E),h.push(y,T,E)}this.setIndex(h),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ps=class i extends ft{constructor(e=.5,t=1,n=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n),r=Math.max(1,r);let o=[],f=[],l=[],c=[],u=e,d=(t-e)/r,h=new V,g=new xe;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let p=a+m/n*s;h.x=u*Math.cos(p),h.y=u*Math.sin(p),f.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,c.push(g.x,g.y)}u+=d}for(let x=0;x<r;x++){let m=x*(n+1);for(let p=0;p<n;p++){let S=p+m,w=S,y=S+n+1,T=S+n+2,E=S+1;o.push(w,y,E),o.push(y,T,E)}}this.setIndex(o),this.setAttribute("position",new je(f,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Is=class i extends ft{constructor(e=new er([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],a=[],s=[],o=0,f=0;if(Array.isArray(e)===!1)l(e);else for(let c=0;c<e.length;c++)l(e[c]),this.addGroup(o,f,c),o+=f,f=0;this.setIndex(n),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(s,2));function l(c){let u=r.length/3,d=c.extractPoints(t),h=d.shape,g=d.holes;ci.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=g.length;m<p;m++){let S=g[m];ci.isClockWise(S)===!0&&(g[m]=S.reverse())}let x=ci.triangulateShape(h,g);for(let m=0,p=g.length;m<p;m++){let S=g[m];h=h.concat(S)}for(let m=0,p=h.length;m<p;m++){let S=h[m];r.push(S.x,S.y,0),a.push(0,0,1),s.push(S.x,S.y)}for(let m=0,p=x.length;m<p;m++){let S=x[m],w=S[0]+u,y=S[1]+u,T=S[2]+u;n.push(w,y,T),f+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return S2(t,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let s=t[e.shapes[r]];n.push(s)}return new i(n,e.curveSegments)}};function S2(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Lt=class i extends ft{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let f=Math.min(s+o,Math.PI),l=0,c=[],u=new V,d=new V,h=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let S=[],w=p/n,y=s+w*o,T=e*Math.cos(y),E=Math.sqrt(e*e-T*T),v=0;p===0&&s===0?v=.5/t:p===n&&f===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let O=M/t,I=r+O*a;u.x=-E*Math.cos(I),u.y=T,u.z=E*Math.sin(I),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(O+v,1-w),S.push(l++)}c.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let w=c[p][S+1],y=c[p][S],T=c[p+1][S],E=c[p+1][S+1];(p!==0||s>0)&&h.push(w,y,E),(p!==n-1||f<Math.PI)&&h.push(y,T,E)}this.setIndex(h),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Li=class i extends ft{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let f=[],l=[],c=[],u=[],d=new V,h=new V,g=new V;for(let x=0;x<=n;x++){let m=s+x/n*o;for(let p=0;p<=r;p++){let S=p/r*a;h.x=(e+t*Math.cos(m))*Math.cos(S),h.y=(e+t*Math.cos(m))*Math.sin(S),h.z=t*Math.sin(m),l.push(h.x,h.y,h.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),g.subVectors(h,d).normalize(),c.push(g.x,g.y,g.z),u.push(p/r),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=r;m++){let p=(r+1)*x+m-1,S=(r+1)*(x-1)+m-1,w=(r+1)*(x-1)+m,y=(r+1)*x+m;f.push(p,S,y),f.push(S,w,y)}this.setIndex(f),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Gu(r))r.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Gu(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=Ir(i[t]);for(let r in n)e[r]=n[r]}return e}function Gu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function M2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var z0={clone:Ir,merge:vn},b2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b2,this.fragmentShader=w2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=M2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(r.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new V().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pl=class extends pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},En=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _a=class extends Nn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Je(16777215),this.specular=new Je(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Us,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ls=class extends Nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Us,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ml=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gl=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ia(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var tr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],a=t[n-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<a)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=r,r=t[++n],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let f=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(r=a,a=t[--n-1],e>=a)break e}s=n,n=0;break t}break n}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(r=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=n[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends tr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mf,endingEnd:mf}}intervalChanged_(e,t,n){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],f=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case gf:a=e,o=2*t-n;break;case xf:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=n}if(f===void 0)switch(this.getSettings_().endingEnd){case gf:s=e,f=2*n-t;break;case xf:s=1,f=n+r[1]-r[0];break;default:s=e-1,f=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(f-n),this._offsetPrev=a*c,this._offsetNext=s*c}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,f=e*o,l=f-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,w=(-1-h)*m+(1.5+h)*x+.5*g,y=h*m-h*x;for(let T=0;T!==o;++T)a[T]=p*s[c+T]+S*s[l+T]+w*s[f+T]+y*s[u+T];return a}},vl=class extends tr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,f=e*o,l=f-o,c=(n-t)/(r-t),u=1-c;for(let d=0;d!==o;++d)a[d]=s[l+d]*u+s[f+d]*c;return a}},yl=class extends tr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_l=class extends tr{interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,f=e*o,l=f-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let g=(n-t)/(r-t),x=1-g;for(let m=0;m!==o;++m)a[m]=s[l+m]*x+s[f+m]*g;return a}let d=o*2,h=e-1;for(let g=0;g!==o;++g){let x=s[l+g],m=s[f+g],p=h*d+g*2,S=u[p],w=u[p+1],y=e*d+g*2,T=c[y],E=c[y+1],v=A2(n,t,S,T,r);a[g]=G0(v,x,w,E,m)}return a}};function G0(i,e,t,n,r){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*r}function T2(i,e,t,n,r){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(r-n)}function A2(i,e,t,n,r){let a=(i-e)/(r-e);for(let s=0;s<8;s++){let o=G0(a,e,t,n,r)-i;if(Math.abs(o)<1e-10)break;let f=T2(a,e,t,n,r);if(Math.abs(f)<1e-10)break;a=Math.max(0,Math.min(1,a-o/f))}return a}var Bn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ia(t,this.TimeBufferType),this.values=ia(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ia(e.times,Array),values:ia(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),zo(e.settings)&&(n.settings={inTangents:ia(e.settings.inTangents,Array),outTangents:ia(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ns:t=this.InterpolantFactoryMethodDiscrete;break;case tl:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth;break;case pf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ns;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return pf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;zo(this.settings)&&(Hu(this.settings.inTangents,e),Hu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;zo(this.settings)&&(Vu(this.settings.inTangents,e),Vu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,a=0,s=r-1;for(;a!==r&&n[a]<e;)++a;for(;s!==-1&&n[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=n.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,a=n.length;a===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let f=n[o];if(typeof f=="number"&&isNaN(f)){et("KeyframeTrack: Time is not a valid number.",this,o,f),e=!1;break}if(s!==null&&s>f){et("KeyframeTrack: Out of order keys.",this,o,f,s),e=!1;break}s=f}if(r!==void 0&&Eh(r))for(let o=0,f=r.length;o!==f;++o){let l=r[o];if(isNaN(l)){et("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Vo,a=e.length-1,s=1;for(let o=1;o<a;++o){let f=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(r)f=!0;else{let u=o*n,d=u-n,h=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[h+g]){f=!0;break}}}if(f){if(o!==s){e[s]=e[o];let u=o*n,d=s*n;for(let h=0;h!==n;++h)t[d+h]=t[u+h]}++s}}if(a>0){e[s]=e[a];for(let o=a*n,f=s*n,l=0;l!==n;++l)t[f+l]=t[o+l];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,zo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Hu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Vu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=tl;var nr=class extends Bn{constructor(e,t,n){super(e,t,n)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=ns;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};Sl.prototype.ValueTypeName="color";var Ml=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};Ml.prototype.ValueTypeName="number";var bl=class extends tr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,f=(n-t)/(r-t),l=e*o;for(let c=l+o;l!==c;l+=4)Cn.slerpFlat(a,0,s,l-o,s,l,f);return a}},Ds=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}};Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends Bn{constructor(e,t,n){super(e,t,n)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=ns;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Bn{constructor(e,t,n,r){super(e,t,n,r)}};wl.prototype.ValueTypeName="vector";var Xo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Wu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Wu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Wu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Tl=class{constructor(e,t,n){let r=this,a=!1,s=0,o=0,f,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,a===!1&&r.onStart!==void 0&&r.onStart(c,s,o),a=!0},this.itemEnd=function(c){s++,r.onProgress!==void 0&&r.onProgress(c,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),f?f(c):c},this.setURLModifier=function(c){return f=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let h=l[u],g=l[u+1];if(h.global&&(h.lastIndex=0),h.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},H0=new Tl,Sa=class{constructor(e){this.manager=e!==void 0?e:H0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,a){n.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ra=new WeakMap,Al=class extends Sa{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,s=Xo.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(s),a.manager.itemEnd(e)},0);else{let u=ra.get(s);u===void 0&&(u=[],ra.set(s,u)),u.push({onLoad:t,onError:r})}return s}let o=ca("img");function f(){c(),t&&t(this);let u=ra.get(this)||[];for(let d=0;d<u.length;d++){let h=u[d];h.onLoad&&h.onLoad(this)}ra.delete(this),a.manager.itemEnd(e)}function l(u){c(),r&&r(u),Xo.remove(`image:${e}`);let d=ra.get(this)||[];for(let h=0;h<d.length;h++){let g=d[h];g.onError&&g.onError(u)}ra.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function c(){o.removeEventListener("load",f,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",f,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xo.add(`image:${e}`,o),a.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var wr=class extends Sa{constructor(e){super(e)}load(e,t,n,r){let a=new Gt,s=new Al(this.manager);return s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){a.image=o,a.needsUpdate=!0,t!==void 0&&t(a)},n,r),a}},Ma=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},On=class extends Ma{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hf=new yt,qu=new V,Xu=new V,Ns=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qu.setFromMatrixPosition(e.matrixWorld),t.position.copy(qu),Xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){hf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hf,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,f=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===fa||e.reversedDepth?t.set(.5*s,0,0,.5*s+f,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+f,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(hf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Go=new V,Ho=new Cn,oi=new V,wn=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Go,Ho,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Ho,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Go,Ho,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Ho,oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zi=new V,Yu=new xe,Zu=new xe,Bt=class extends wn{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nl*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Yu,Zu),t.subVectors(Zu,Yu)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let f=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/f,t-=s.offsetY*n/l,r*=s.width/f,n*=s.height/l}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var bf=class extends Ns{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0}},Tr=class extends Ma{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new bf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ar=class extends wn{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-e,s=n+e,o=r+t,f=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=c*this.view.offsetY,f=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wf=class extends Ns{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tn=class extends Ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new wf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var aa=-90,sa=1,ba=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bt(aa,sa,e,t);r.layers=this.layers,this.add(r);let a=new Bt(aa,sa,e,t);a.layers=this.layers,this.add(a);let s=new Bt(aa,sa,e,t);s.layers=this.layers,this.add(s);let o=new Bt(aa,sa,e,t);o.layers=this.layers,this.add(o);let f=new Bt(aa,sa,e,t);f.layers=this.layers,this.add(f);let l=new Bt(aa,sa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,f]=t;for(let l of t)this.remove(l);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,f,l,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,d,h),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Cl=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Qf="\\[\\]\\.:\\/",C2=new RegExp("["+Qf+"]","g"),ec="[^"+Qf+"]",E2="[^"+Qf.replace("\\.","")+"]",R2=/((?:WC+[\/:])*)/.source.replace("WC",ec),P2=/(WCOD+)?/.source.replace("WCOD",E2),I2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ec),L2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ec),D2=new RegExp("^"+R2+P2+I2+L2+"$"),N2=["material","materials","bones","map"],Tf=class{constructor(e,t,n){let r=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(C2,"")}static parseTrackName(e){let t=D2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);N2.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let f=n(o.children);if(f)return f}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[r];if(s===void 0){let l=t.nodeName;et("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}f=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(f=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Tf;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x5=new Float32Array(1);var Af=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=r,this}};function tc(i,e,t,n){let r=F2(n);switch(t){case Wf:return i*e;case Nl:return i*e/r.components*r.byteLength;case Fl:return i*e/r.components*r.byteLength;case ar:return i*e*2/r.components*r.byteLength;case Ul:return i*e*2/r.components*r.byteLength;case qf:return i*e*3/r.components*r.byteLength;case ni:return i*e*4/r.components*r.byteLength;case Bl:return i*e*4/r.components*r.byteLength;case Os:case ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zs:case Gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:case Gl:return Math.max(i,16)*Math.max(e,8)/4;case Ol:case zl:return Math.max(i,8)*Math.max(e,8)/2;case Hl:case Vl:case ql:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wl:case Hs:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case e1:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case t1:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case n1:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case i1:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case r1:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case a1:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case s1:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case o1:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case l1:case f1:case c1:return Math.ceil(i/4)*Math.ceil(e/4)*16;case u1:case d1:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vs:case h1:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F2(i){switch(i){case Rn:case zf:return{byteLength:1,components:1};case Ca:case Gf:case ti:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case ei:case Il:case qn:return{byteLength:4,components:1};case Hf:case Vf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cd(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function G2(i){let e=new WeakMap;function t(o,f){let l=o.array,c=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(f,d),i.bufferData(f,l,c),o.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,f,l){let c=f.array,u=f.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,c);else{u.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<u.length;h++){let g=u[d],x=u[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let h=0,g=u.length;h<g;h++){let x=u[h];i.bufferSubData(l,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let f=e.get(o);f&&(i.deleteBuffer(f.buffer),e.delete(o))}function s(o,f){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=e.get(o);(!c||c.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,f));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,f),l.version=o.version}}return{get:r,remove:a,update:s}}var H2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V2=`#ifdef USE_ALPHAHASH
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
#endif`,W2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Y2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z2=`#ifdef USE_AOMAP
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
#endif`,J2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K2=`#ifdef USE_BATCHING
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
#endif`,$2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tp=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,dp=`vec3 transformedNormal = objectNormal;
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
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,Rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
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
#endif`,kp=`uniform sampler2D dfgLUT;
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
}`,zp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t3=`#if defined( USE_MORPHCOLORS )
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
#endif`,n3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i3=`#ifdef USE_MORPHTARGETS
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
#endif`,r3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c3=`#ifdef USE_NORMALMAP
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
#endif`,u3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A3=`float getShadowMask() {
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
}`,C3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E3=`#ifdef USE_SKINNING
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
#endif`,R3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P3=`#ifdef USE_SKINNING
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
#endif`,I3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F3=`#ifdef USE_TRANSMISSION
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
#endif`,U3=`#ifdef USE_TRANSMISSION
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
#endif`,B3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H3=`uniform sampler2D t2D;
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
}`,V3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W3=`uniform float backgroundBlurriness;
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
}`,q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y3=`#include <common>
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
}`,Z3=`#if DEPTH_PACKING == 3200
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
}`,J3=`#define DISTANCE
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
}`,K3=`#define DISTANCE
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
}`,$3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q3=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#define LAMBERT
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
}`,rm=`#define LAMBERT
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
}`,am=`#define MATCAP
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
}`,sm=`#define MATCAP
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
}`,om=`#define NORMAL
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
}`,lm=`#define NORMAL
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
}`,fm=`#define PHONG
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
}`,cm=`#define PHONG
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
}`,um=`#define STANDARD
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
}`,dm=`#define STANDARD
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
}`,hm=`#define TOON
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
}`,pm=`#define TOON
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
}`,mm=`uniform float size;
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
}`,gm=`uniform vec3 diffuse;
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
}`,xm=`#include <common>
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
}`,vm=`uniform vec3 color;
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
}`,ym=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:H2,alphahash_pars_fragment:V2,alphamap_fragment:W2,alphamap_pars_fragment:q2,alphatest_fragment:X2,alphatest_pars_fragment:Y2,aomap_fragment:Z2,aomap_pars_fragment:J2,batching_pars_vertex:K2,batching_vertex:$2,begin_vertex:j2,beginnormal_vertex:Q2,bsdfs:ep,iridescence_fragment:tp,bumpmap_pars_fragment:np,clipping_planes_fragment:ip,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:ap,clipping_planes_vertex:sp,color_fragment:op,color_pars_fragment:lp,color_pars_vertex:fp,color_vertex:cp,common:up,defaultnormal_vertex:dp,displacementmap_pars_vertex:hp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:xp,colorspace_pars_fragment:vp,envmap_fragment:yp,envmap_common_pars_fragment:_p,envmap_pars_fragment:Sp,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Dp,envmap_vertex:bp,fog_vertex:wp,fog_pars_vertex:Tp,fog_fragment:Ap,fog_pars_fragment:Cp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Rp,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Lp,lights_toon_fragment:Np,lights_toon_pars_fragment:Fp,lights_phong_fragment:Up,lights_phong_pars_fragment:Bp,lights_physical_fragment:Op,lights_physical_pars_fragment:kp,lights_fragment_begin:zp,lights_fragment_maps:Gp,lights_fragment_end:Hp,lightprobes_pars_fragment:Vp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:Yp,map_fragment:Zp,map_pars_fragment:Jp,map_particle_fragment:Kp,map_particle_pars_fragment:$p,metalnessmap_fragment:jp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:e3,morphcolor_vertex:t3,morphnormal_vertex:n3,morphtarget_pars_vertex:i3,morphtarget_vertex:r3,normal_fragment_begin:a3,normal_fragment_maps:s3,normal_pars_fragment:o3,normal_pars_vertex:l3,normal_vertex:f3,normalmap_pars_fragment:c3,clearcoat_normal_fragment_begin:u3,clearcoat_normal_fragment_maps:d3,clearcoat_pars_fragment:h3,iridescence_pars_fragment:p3,opaque_fragment:m3,packing:g3,premultiplied_alpha_fragment:x3,project_vertex:v3,dithering_fragment:y3,dithering_pars_fragment:_3,roughnessmap_fragment:S3,roughnessmap_pars_fragment:M3,shadowmap_pars_fragment:b3,shadowmap_pars_vertex:w3,shadowmap_vertex:T3,shadowmask_pars_fragment:A3,skinbase_vertex:C3,skinning_pars_vertex:E3,skinning_vertex:R3,skinnormal_vertex:P3,specularmap_fragment:I3,specularmap_pars_fragment:L3,tonemapping_fragment:D3,tonemapping_pars_fragment:N3,transmission_fragment:F3,transmission_pars_fragment:U3,uv_pars_fragment:B3,uv_pars_vertex:O3,uv_vertex:k3,worldpos_vertex:z3,background_vert:G3,background_frag:H3,backgroundCube_vert:V3,backgroundCube_frag:W3,cube_vert:q3,cube_frag:X3,depth_vert:Y3,depth_frag:Z3,distance_vert:J3,distance_frag:K3,equirect_vert:$3,equirect_frag:j3,linedashed_vert:Q3,linedashed_frag:em,meshbasic_vert:tm,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:rm,meshmatcap_vert:am,meshmatcap_frag:sm,meshnormal_vert:om,meshnormal_frag:lm,meshphong_vert:fm,meshphong_frag:cm,meshphysical_vert:um,meshphysical_frag:dm,meshtoon_vert:hm,meshtoon_frag:pm,points_vert:mm,points_frag:gm,shadow_vert:xm,shadow_frag:vm,sprite_vert:ym,sprite_frag:_m},Ne={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},xi={basic:{uniforms:vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:vn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:vn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Je(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:vn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:vn([Ne.points,Ne.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:vn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:vn([Ne.common,Ne.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:vn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:vn([Ne.sprite,Ne.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:vn([Ne.common,Ne.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:vn([Ne.lights,Ne.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};xi.physical={uniforms:vn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var m1={r:0,b:0,g:0},Sm=new yt,ud=new nt;ud.set(-1,0,0,0,1,0,0,0,1);function Mm(i,e,t,n,r,a){let s=new Je(0),o=r===!0?0:1,f,l,c=null,u=0,d=null;function h(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let y=S.backgroundBlurriness>0;w=e.get(w,y)}return w}function g(S){let w=!1,y=h(S);y===null?m(s,o):y&&y.isColor&&(m(y,1),w=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(S,w){let y=h(w);y&&y.isCubeTexture?(l===void 0&&(l=new tt(new Vt(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:Ir(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ud),l.material.toneMapped=ht.getTransfer(y.colorSpace)!==St,(c!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,c=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(f===void 0&&(f=new tt(new At(2,2),new pt({name:"BackgroundMaterial",uniforms:Ir(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(f)),f.material.uniforms.t2D.value=y,f.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,f.material.toneMapped=ht.getTransfer(y.colorSpace)!==St,y.matrixAutoUpdate===!0&&y.updateMatrix(),f.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||u!==y.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,c=y,u=y.version,d=i.toneMapping),f.layers.enableAll(),S.unshift(f,f.geometry,f.material,0,0,null))}function m(S,w){S.getRGB(m1,jf(i)),t.buffers.color.setClear(m1.r,m1.g,m1.b,w,a)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return s},setClearColor:function(S,w=1){s.set(S),o=w,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(s,o)},render:g,addToRenderList:x,dispose:p}}function bm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),a=r,s=!1;function o(F,N,B,A,b){let L=!1,R=u(F,A,B,N);a!==R&&(a=R,l(a.object)),L=h(F,A,B,b),L&&g(F,A,B,b),b!==null&&e.update(b,i.ELEMENT_ARRAY_BUFFER),(L||s)&&(s=!1,y(F,N,B,A),b!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(b).buffer))}function f(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function c(F){return i.deleteVertexArray(F)}function u(F,N,B,A){let b=A.wireframe===!0,L=n[N.id];L===void 0&&(L={},n[N.id]=L);let R=F.isInstancedMesh===!0?F.id:0,U=L[R];U===void 0&&(U={},L[R]=U);let P=U[B.id];P===void 0&&(P={},U[B.id]=P);let z=P[b];return z===void 0&&(z=d(f()),P[b]=z),z}function d(F){let N=[],B=[],A=[];for(let b=0;b<t;b++)N[b]=0,B[b]=0,A[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:B,attributeDivisors:A,object:F,attributes:{},index:null}}function h(F,N,B,A){let b=a.attributes,L=N.attributes,R=0,U=B.getAttributes();for(let P in U)if(U[P].location>=0){let X=b[P],le=L[P];if(le===void 0&&(P==="instanceMatrix"&&F.instanceMatrix&&(le=F.instanceMatrix),P==="instanceColor"&&F.instanceColor&&(le=F.instanceColor)),X===void 0||X.attribute!==le||le&&X.data!==le.data)return!0;R++}return a.attributesNum!==R||a.index!==A}function g(F,N,B,A){let b={},L=N.attributes,R=0,U=B.getAttributes();for(let P in U)if(U[P].location>=0){let X=L[P];X===void 0&&(P==="instanceMatrix"&&F.instanceMatrix&&(X=F.instanceMatrix),P==="instanceColor"&&F.instanceColor&&(X=F.instanceColor));let le={};le.attribute=X,X&&X.data&&(le.data=X.data),b[P]=le,R++}a.attributes=b,a.attributesNum=R,a.index=A}function x(){let F=a.newAttributes;for(let N=0,B=F.length;N<B;N++)F[N]=0}function m(F){p(F,0)}function p(F,N){let B=a.newAttributes,A=a.enabledAttributes,b=a.attributeDivisors;B[F]=1,A[F]===0&&(i.enableVertexAttribArray(F),A[F]=1),b[F]!==N&&(i.vertexAttribDivisor(F,N),b[F]=N)}function S(){let F=a.newAttributes,N=a.enabledAttributes;for(let B=0,A=N.length;B<A;B++)N[B]!==F[B]&&(i.disableVertexAttribArray(B),N[B]=0)}function w(F,N,B,A,b,L,R){R===!0?i.vertexAttribIPointer(F,N,B,b,L):i.vertexAttribPointer(F,N,B,A,b,L)}function y(F,N,B,A){x();let b=A.attributes,L=B.getAttributes(),R=N.defaultAttributeValues;for(let U in L){let P=L[U];if(P.location>=0){let z=b[U];if(z===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(z=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(z=F.instanceColor)),z!==void 0){let X=z.normalized,le=z.itemSize,fe=e.get(z);if(fe===void 0)continue;let K=fe.buffer,ce=fe.type,we=fe.bytesPerElement,ke=ce===i.INT||ce===i.UNSIGNED_INT||z.gpuType===Il;if(z.isInterleavedBufferAttribute){let ve=z.data,ze=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,lt=z.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ue=0;Ue<P.locationSize;Ue++)p(P.location+Ue,ve.meshPerAttribute);F.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ue=0;Ue<P.locationSize;Ue++)m(P.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ue=0;Ue<P.locationSize;Ue++)w(P.location+Ue,le/P.locationSize,ce,X,ze*we,(lt+le/P.locationSize*Ue)*we,ke)}else{if(z.isInstancedBufferAttribute){for(let ve=0;ve<P.locationSize;ve++)p(P.location+ve,z.meshPerAttribute);F.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ve=0;ve<P.locationSize;ve++)m(P.location+ve);i.bindBuffer(i.ARRAY_BUFFER,K);for(let ve=0;ve<P.locationSize;ve++)w(P.location+ve,le/P.locationSize,ce,X,le*we,le/P.locationSize*ve*we,ke)}}else if(R!==void 0){let X=R[U];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(P.location,X);break;case 3:i.vertexAttrib3fv(P.location,X);break;case 4:i.vertexAttrib4fv(P.location,X);break;default:i.vertexAttrib1fv(P.location,X)}}}}S()}function T(){O();for(let F in n){let N=n[F];for(let B in N){let A=N[B];for(let b in A){let L=A[b];for(let R in L)c(L[R].object),delete L[R];delete A[b]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let N=n[F.id];for(let B in N){let A=N[B];for(let b in A){let L=A[b];for(let R in L)c(L[R].object),delete L[R];delete A[b]}}delete n[F.id]}function v(F){for(let N in n){let B=n[N];for(let A in B){let b=B[A];if(b[F.id]===void 0)continue;let L=b[F.id];for(let R in L)c(L[R].object),delete L[R];delete b[F.id]}}}function M(F){for(let N in n){let B=n[N],A=F.isInstancedMesh===!0?F.id:0,b=B[A];if(b!==void 0){for(let L in b){let R=b[L];for(let U in R)c(R[U].object),delete R[U];delete b[L]}delete B[A],Object.keys(B).length===0&&delete n[N]}}}function O(){I(),s=!0,a!==r&&(a=r,l(a.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:O,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function wm(i,e,t){let n;function r(f){n=f}function a(f,l){i.drawArrays(n,f,l),t.update(l,n,1)}function s(f,l,c){c!==0&&(i.drawArraysInstanced(n,f,l,c),t.update(l,n,c))}function o(f,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,l,0,c);let d=0;for(let h=0;h<c;h++)d+=l[h];t.update(d,n,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function Tm(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(v){return!(v!==ni&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Rn&&v!==qn&&!M&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function f(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",c=f(l);c!==l&&(Ke("WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:f,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:y,maxSamples:T,samples:E}}function Am(i){let e=this,t=null,n=0,r=!1,a=!1,s=new An,o=new nt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||n!==0||r;return r=d,n=u.length,h},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){t=c(u,d,0)},this.setState=function(u,d,h){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||a&&!m)a?c(null):l();else{let S=a?0:n,w=S*4,y=p.clippingState||null;f.value=y,y=c(g,d,w,h);for(let T=0;T!==w;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(u,d,h,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=f.value,g!==!0||m===null){let p=h+x*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,y=h;w!==x;++w,y+=4)s.copy(u[w]).applyMatrix4(S,o),s.normal.toArray(m,y),m[y+3]=s.constant}f.value=m,f.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Xs=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Vt(5,5,5),a=new pt({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:Cr});a.uniforms.tEquirect.value=t;let s=new tt(r,a),o=t.minFilter;return t.minFilter===Di&&(t.minFilter=ln),new ba(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}},V0=256,Cm=3,Em=20,dd=256,hd=16,Rm=3,Pm=new V,Im=new Je,x1=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ba(1,10,null),this._boxMesh=new tt(new Vt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){let{size:s=256,position:o=Pm}=a,f=this._renderer;this._setSize(s);let l=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let u=f.autoClear,d=f.autoClearColor,h=f.autoClearDepth,g=f.autoClearStencil,x=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,x===null&&(e.background=f.getClearColor(Im));let m=new ba(n,r,c);return m.position.copy(o),m.update(f,e),f.autoClear=u,f.autoClearColor=d,f.autoClearDepth=h,f.autoClearStencil=g,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=X0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(V0,I0(e))}_fromTexture(e,t){e.mapping===Rr||e.mapping===Aa?this._setSize(e.image.length===0?V0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=W0(e,!1,!1),n=Math.log2(e)-Cm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=W0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Rr||e.mapping===Aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=X0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=q0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lm(),this._integrationMaterial=Dm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/hd);for(let s=0;s<=n;s++){let o=i.lodToRoughness(s,n);if(s>n-Rm)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let f=o>0?Math.log2(t)+.5*Math.log2(6/(dd*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=f,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Nm());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}};function W0(i,e,t){return new Xs(i,{minFilter:Di,generateMipmaps:e,type:ti,colorSpace:is,depthBuffer:t})}function Ys(i,e,t){return new pt({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Zt,blending:Cr,depthTest:!1,depthWrite:!1})}function Lm(){return Ys("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dd}u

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
	`)}function Dm(){return Ys("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hd}},`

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
	`)}function Nm(){return Ys("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Em}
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
	`)}function q0(){return Ys("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function X0(){return Ys("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Fm(i){let e=new WeakMap,t=new WeakMap,n=null;function r(d,h=!1){return d==null?null:h?s(d):a(d)}function a(d){if(d&&d.isTexture){let h=d.mapping;if(h===El||h===Rl)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new Xs(g.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function s(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,g=h===El||h===Rl,x=h===Rr||h===Aa;if(g||x){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new x1(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let S=d.image;return g&&S&&S.height>0||x&&S&&f(S)?(n===null&&(n=new x1(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function o(d,h){return h===El?d.mapping=Rr:h===Rl&&(d.mapping=Aa),d}function f(d){let h=0,g=6;for(let x=0;x<g;x++)d[x]!==void 0&&h++;return h===g}function l(d){let h=d.target;h.removeEventListener("dispose",l);let g=e.get(h);g!==void 0&&(e.delete(h),g.dispose())}function c(d){let h=d.target;h.removeEventListener("dispose",c);let g=t.get(h);g!==void 0&&(t.delete(h),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function Um(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Qa("WebGLRenderer: "+n+" extension not supported."),r}}}function Bm(i,e,t,n){let r={},a=new WeakMap,s=new FinalizationRegistry(g=>delete r[g]);function o(g){f(g.target)}function f(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete r[g.id],s.unregister(g);let x=a.get(g);x&&(e.remove(x),a.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,x){return r[x.id]!==void 0||(x.addEventListener("dispose",o),r[x.id]=new WeakRef(x),s.register(x,x.id,x),t.memory.geometries++),x}function c(g){let x=g.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let S=x!==null?x.array.length:m.array.length/3-1,w=m.count>=65535?cs:fs,y=new w(Math.ceil(S/3)*6,1),T=y.array;if(x!==null){let v=x.array;p=x.version;for(let M=0,O=0;M<S;M+=3){let I=v[M+0],F=v[M+1],N=v[M+2];T[O++]=I,T[O++]=F,T[O++]=F,T[O++]=N,T[O++]=N,T[O++]=I}}else{p=m.version;for(let v=0,M=0;v<S;v+=3){let O=v+0,I=v+1,F=v+2;T[M++]=O,T[M++]=I,T[M++]=I,T[M++]=F,T[M++]=F,T[M++]=O}}y.version=p;let E=a.get(g);E&&e.remove(E),a.set(g,y)}function d(g){let x=a.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&u(g)}else u(g);return a.get(g)}function h(){for(let g in r){let x=r[g].deref();x!==void 0&&f(x)}}return{get:l,update:c,getWireframeAttribute:d,dispose:h}}function Om(i,e,t){let n;function r(u){n=u}let a,s;function o(u){a=u.type,s=u.bytesPerElement}function f(u,d){i.drawElements(n,d,a,u*s),t.update(d,n,1)}function l(u,d,h){h!==0&&(i.drawElementsInstanced(n,d,a,u*s,h),t.update(d,n,h))}function c(u,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,a,u,0,h);let x=0;for(let m=0;m<h;m++)x+=d[m];t.update(x,n,1)}this.setMode=r,this.setIndex=o,this.render=f,this.renderInstances=l,this.renderMultiDraw=c}function km(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:et("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function zm(i,e,t){let n=new WeakMap,r=new Pt;function a(s,o,f){let l=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==u){let O=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",O)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],w=0;h===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let y=o.attributes.position.count*w,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*T*4*u),v=new ss(E,y,T,u);v.type=qn,v.needsUpdate=!0;let M=w*4;for(let I=0;I<u;I++){let F=m[I],N=p[I],B=S[I],A=y*T*4*I;for(let b=0;b<F.count;b++){let L=b*M;h===!0&&(r.fromBufferAttribute(F,b),E[A+L+0]=r.x,E[A+L+1]=r.y,E[A+L+2]=r.z,E[A+L+3]=0),g===!0&&(r.fromBufferAttribute(N,b),E[A+L+4]=r.x,E[A+L+5]=r.y,E[A+L+6]=r.z,E[A+L+7]=0),x===!0&&(r.fromBufferAttribute(B,b),E[A+L+8]=r.x,E[A+L+9]=r.y,E[A+L+10]=r.z,E[A+L+11]=B.itemSize===4?r.w:1)}}d={count:u,texture:v,size:new xe(y,T)},n.set(o,d),o.addEventListener("dispose",O)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let g=o.morphTargetsRelative?1:1-h;f.getUniforms().setValue(i,"morphTargetBaseInfluence",g),f.getUniforms().setValue(i,"morphTargetInfluences",l)}f.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:a}}function Gm(i,e,t,n,r){let a=new WeakMap;function s(l){let c=r.render.frame,u=l.geometry,d=e.get(l,u);if(a.get(d)!==c&&(e.update(d),a.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",f)===!1&&l.addEventListener("dispose",f),a.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;a.get(h)!==c&&(h.update(),a.set(h,c))}return d}function o(){a=new WeakMap}function f(l){let c=l.target;c.removeEventListener("dispose",f),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Hm={[Lf]:"LINEAR_TONE_MAPPING",[Df]:"REINHARD_TONE_MAPPING",[Nf]:"CINEON_TONE_MAPPING",[Ff]:"ACES_FILMIC_TONE_MAPPING",[Bf]:"AGX_TONE_MAPPING",[Of]:"NEUTRAL_TONE_MAPPING",[Uf]:"CUSTOM_TONE_MAPPING"};function Vm(i,e,t,n,r,a){let s=new Ht(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,f=null,l=null,c=new ft;c.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new je([0,2,0,0,2,0],2));let u=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new tt(c,u),h=new Ar(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,S=null,w=[],y=!1;this.setSize=function(T,E){s.setSize(T,E),o!==null&&o.setSize(T,E),f!==null&&f.setSize(T,E);for(let v=0;v<w.length;v++){let M=w[v];M.setSize&&M.setSize(T,E)}},this.setEffects=function(T){w=T,y=w.length>0&&w[0].isRenderPass===!0;let E=s.width,v=s.height;w.length>0&&o===null&&(o=new Ht(E,v,{type:ti,depthBuffer:!1,stencilBuffer:!1}),f=new Ht(E,v,{type:ti,depthBuffer:!1,stencilBuffer:!1}));let M=r===!0&&w.some(O=>O.needsDepthTexture===!0);M!==(s.depthTexture!==null)&&(M===!0&&l===null&&(l=new Fn(E,v),a===!0&&(l.format=Ni,l.type=Pr)),s.dispose(),s.depthTexture=M?l:null,s.resolveDepthBuffer=M,s.storeMultisampledDepthBuffer=M);for(let O=0;O<w.length;O++){let I=w[O];I.setSize&&I.setSize(E,v),M&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(T,E){if(m||T.toneMapping===mi&&w.length===0)return!1;if(S=E,E!==null){let v=E.width,M=E.height;(s.width!==v||s.height!==M)&&this.setSize(v,M)}return y===!1&&T.setRenderTarget(s),p=T.toneMapping,T.toneMapping=mi,!0},this.hasRenderPass=function(){return y},this.end=function(T,E){T.toneMapping=p,m=!0;let v=s,M=o;for(let O=0;O<w.length;O++){let I=w[O];I.enabled!==!1&&(I.render(T,M,v,E),I.needsSwap!==!1&&(v=M,M=M===o?f:o))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,u.defines={},ht.getTransfer(g)===St&&(u.defines.SRGB_TRANSFER="");let O=Hm[x];O&&(u.defines[O]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(S),T.render(d,h),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),f!==null&&f.dispose(),c.dispose(),u.dispose()}}var pd=new Gt,md=new Fn(1,1),gd=new xs(1),xd=new ss,vd=new al,yd=new gs,Y0=[],Z0=[],J0=new Float32Array(16),K0=new Float32Array(9),$0=new Float32Array(4);function Pa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,a=Y0[r];if(a===void 0&&(a=new Float32Array(r),Y0[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function v1(i,e){let t=Z0[e];t===void 0&&(t=new Int32Array(e),Z0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function Zm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;$0.set(n),i.uniformMatrix2fv(this.addr,!1,$0),rn(t,n)}}function Jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;K0.set(n),i.uniformMatrix3fv(this.addr,!1,K0),rn(t,n)}}function Km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;J0.set(n),i.uniformMatrix4fv(this.addr,!1,J0),rn(t,n)}}function $m(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function e6(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function t6(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function n6(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function i6(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function r6(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function y1(i){return i.version===0&&(i.compareFunction=Zf,i.needsUpdate=!0),i}function a6(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?a=y1(md):a=pd,t.setTexture2D(e||a,r)}function s6(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||vd,r)}function o6(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=y1(gd):a=yd,t.setTextureCube(e||a,r)}function l6(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||xd,r)}function f6(i){switch(i){case 5126:return Wm;case 35664:return qm;case 35665:return Xm;case 35666:return Ym;case 35674:return Zm;case 35675:return Jm;case 35676:return Km;case 5124:case 35670:return $m;case 35667:case 35671:return jm;case 35668:case 35672:return Qm;case 35669:case 35673:return e6;case 5125:return t6;case 36294:return n6;case 36295:return i6;case 36296:return r6;case 35678:case 36198:case 36298:case 36306:case 35682:return a6;case 35679:case 36299:case 36307:return s6;case 35680:case 36300:case 36308:case 36293:return o6;case 36289:case 36303:case 36311:case 36292:return l6}}function c6(i,e){i.uniform1fv(this.addr,e)}function u6(i,e){let t=Pa(e,this.size,2);i.uniform2fv(this.addr,t)}function d6(i,e){let t=Pa(e,this.size,3);i.uniform3fv(this.addr,t)}function h6(i,e){let t=Pa(e,this.size,4);i.uniform4fv(this.addr,t)}function p6(i,e){let t=Pa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function m6(i,e){let t=Pa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function g6(i,e){let t=Pa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function x6(i,e){i.uniform1iv(this.addr,e)}function v6(i,e){i.uniform2iv(this.addr,e)}function y6(i,e){i.uniform3iv(this.addr,e)}function _6(i,e){i.uniform4iv(this.addr,e)}function S6(i,e){i.uniform1uiv(this.addr,e)}function M6(i,e){i.uniform2uiv(this.addr,e)}function b6(i,e){i.uniform3uiv(this.addr,e)}function w6(i,e){i.uniform4uiv(this.addr,e)}function T6(i,e,t){let n=this.cache,r=e.length,a=v1(t,r);nn(n,a)||(i.uniform1iv(this.addr,a),rn(n,a));let s;this.type===i.SAMPLER_2D_SHADOW?s=y1(md):s=pd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function A6(i,e,t){let n=this.cache,r=e.length,a=v1(t,r);nn(n,a)||(i.uniform1iv(this.addr,a),rn(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||vd,a[s])}function C6(i,e,t){let n=this.cache,r=e.length,a=v1(t,r);nn(n,a)||(i.uniform1iv(this.addr,a),rn(n,a));let s;this.type===i.SAMPLER_CUBE_SHADOW?s=y1(gd):s=yd;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function E6(i,e,t){let n=this.cache,r=e.length,a=v1(t,r);nn(n,a)||(i.uniform1iv(this.addr,a),rn(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||xd,a[s])}function R6(i){switch(i){case 5126:return c6;case 35664:return u6;case 35665:return d6;case 35666:return h6;case 35674:return p6;case 35675:return m6;case 35676:return g6;case 5124:case 35670:return x6;case 35667:case 35671:return v6;case 35668:case 35672:return y6;case 35669:case 35673:return _6;case 5125:return S6;case 36294:return M6;case 36295:return b6;case 36296:return w6;case 35678:case 36198:case 36298:case 36306:case 35682:return T6;case 35679:case 36299:case 36307:return A6;case 35680:case 36300:case 36308:case 36293:return C6;case 36289:case 36303:case 36311:case 36292:return E6}}var rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=f6(t.type)}},ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R6(t.type)}},sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],n)}}},nc=/(\w+)(\])?(\[|\.)?/g;function j0(i,e){i.seq.push(e),i.map[e.id]=e}function P6(i,e,t){let n=i.name,r=n.length;for(nc.lastIndex=0;;){let a=nc.exec(n),s=nc.lastIndex,o=a[1],f=a[2]==="]",l=a[3];if(f&&(o=o|0),l===void 0||l==="["&&s+2===r){j0(t,l===void 0?new rc(o,i,e):new ac(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new sc(o),j0(t,u)),t=u}}}var Ra=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s),f=e.getUniformLocation(t,o.name);P6(o,f,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){let a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],f=n[o.id];f.needsUpdate!==!1&&o.setValue(e,f.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&n.push(s)}return n}};function Q0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var I6=37297,L6=0;function D6(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}var ed=new nt;function N6(i){ht._getMatrix(ed,ht.workingColorSpace,i);let e=`mat3( ${ed.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case rs:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function td(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+D6(i.getShaderSource(e),o)}else return a}function F6(i,e){let t=N6(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U6={[Lf]:"Linear",[Df]:"Reinhard",[Nf]:"Cineon",[Ff]:"ACESFilmic",[Bf]:"AgX",[Of]:"Neutral",[Uf]:"Custom"};function B6(i,e){let t=U6[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var g1=new V;function O6(){ht.getLuminanceCoefficients(g1);let i=g1.x.toFixed(4),e=g1.y.toFixed(4),t=g1.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k6(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function z6(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G6(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=i.getActiveAttrib(e,r),s=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function qs(i){return i!==""}function nd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function id(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H6=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(H6,V6)}function V6(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return oc(t)}var W6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(i){return i.replace(W6,q6)}function q6(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function ad(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var X6={[Fs]:"SHADOWMAP_TYPE_PCF",[wa]:"SHADOWMAP_TYPE_VSM"};function Y6(i){return X6[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z6={[Aa]:"ENVMAP_MODE_REFRACTION"};function J6(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Z6[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K6={[Us]:"ENVMAP_BLENDING_MULTIPLY",[g0]:"ENVMAP_BLENDING_MIX",[x0]:"ENVMAP_BLENDING_ADD"};function $6(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K6[i.combine]||"ENVMAP_BLENDING_NONE"}function j6(i,e,t,n){let r=i.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,f=Y6(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=J6(t),u=$6(t),d=k6(t),h=z6(a),g=r.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(qs).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(qs).join(`
`),m.length>0&&(m+=`
`)):(x=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),m=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?ot.tonemapping_pars_fragment:"",t.toneMapping!==mi?B6("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,F6("linearToOutputTexel",t.outputColorSpace),O6(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qs).join(`
`)),s=oc(s),s=nd(s,t),s=id(s,t),o=oc(o),o=nd(o,t),o=id(o,t),s=rd(s),o=rd(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=p+x+s,w=p+m+o,y=Q0(r,r.VERTEX_SHADER,S),T=Q0(r,r.FRAGMENT_SHADER,w);r.attachShader(g,y),r.attachShader(g,T),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(I){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(g)||"",N=r.getShaderInfoLog(y)||"",B=r.getShaderInfoLog(T)||"",A=F.trim(),b=N.trim(),L=B.trim(),R=!0,U=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,y,T);else{let P=td(r,y,"vertex"),z=td(r,T,"fragment");et("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+A+`
`+P+`
`+z)}else A!==""?Ke("WebGLProgram: Program Info Log:",A):(b===""||L==="")&&(U=!1);U&&(I.diagnostics={runnable:R,programLog:A,vertexShader:{log:b,prefix:x},fragmentShader:{log:L,prefix:m}})}r.deleteShader(y),r.deleteShader(T),v=new Ra(r,g),M=G6(r,g)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(g,I6)),O},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L6++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}var Q6=0,lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fc(e),t.set(e,n)),n}},fc=class{constructor(e){this.id=Q6++,this.code=e,this.usedTimes=0}};function e4(i){return i===ar||i===Hs||i===Vs}function t4(i,e,t,n,r,a){let s=new os,o=new lc,f=new Set,l=[],c=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return f.add(v),v===0?"uv":`uv${v}`}function g(v,M,O,I,F,N){let B=I.fog,A=F.geometry,b=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,R=e.get(v.envMap||b,L),U=d[v.type],P=n.precision;v.precision!==null&&(P=n.getMaxPrecision(v.precision),P!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",P,"instead."));let z=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,X=z!==void 0?z.length:0,le=0;A.morphAttributes.position!==void 0&&(le=1),A.morphAttributes.normal!==void 0&&(le=2),A.morphAttributes.color!==void 0&&(le=3);let fe,K,ce,we;if(U){let De=xi[U];fe=De.vertexShader,K=De.fragmentShader}else{fe=v.vertexShader,K=v.fragmentShader;let De=o.getVertexShaderStage(v),wt=o.getFragmentShaderStage(v);o.update(v,De,wt),ce=De.id,we=wt.id}let ke=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),ze=F.isInstancedMesh===!0,lt=F.isBatchedMesh===!0,Ue=!!v.map,$e=!!v.matcap,me=!!R,G=me&&R.isPMREMTexture===!0,Z=!!v.aoMap,W=!!v.lightMap,j=!!v.bumpMap&&v.wireframe===!1,$=!!v.normalMap,ge=!!v.displacementMap,pe=!!v.emissiveMap,Ie=!!v.metalnessMap,Oe=!!v.roughnessMap,Ge=v.anisotropy>0,H=v.clearcoat>0,Te=v.diffuseRoughness>0,Le=v.dispersion>0,Ae=v.retroreflectivity>0,ae=v.iridescence>0,Xe=v.sheen>0,Me=v.transmission>0,Pe=Ge&&!!v.anisotropyMap,D=H&&!!v.clearcoatMap,_=H&&!!v.clearcoatNormalMap,Y=H&&!!v.clearcoatRoughnessMap,ee=Te&&!!v.diffuseRoughnessMap,J=ae&&!!v.iridescenceMap,ue=ae&&!!v.iridescenceThicknessMap,he=Xe&&!!v.sheenColorMap,ne=Xe&&!!v.sheenRoughnessMap,ie=!!v.specularMap,de=!!v.specularColorMap,k=!!v.specularIntensityMap,oe=Me&&!!v.transmissionMap,se=Me&&!!v.thicknessMap,_e=!!v.gradientMap,ye=!!v.alphaMap,be=v.alphaTest>0,Ye=!!v.alphaHash,st=!!v.extensions,Se=mi;v.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(Se=i.toneMapping);let Ze=G?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,at={shaderID:U,shaderType:v.type,shaderName:v.name,vertexShader:fe,fragmentShader:K,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:we,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:P,batching:lt,batchingColor:lt&&F._colorsTexture!==null,instancing:ze,instancingColor:ze&&F.instanceColor!==null,instancingMorph:ze&&F.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ue,matcap:$e,envMap:me,envMapMode:me&&R.mapping,envMapPMREM:G,envMapMaxLod:G?Ze.length-1:null,envMapSize:G?Ze[0].width:null,aoMap:Z,lightMap:W,bumpMap:j,normalMap:$,displacementMap:ge,emissiveMap:pe,normalMapObjectSpace:$&&v.normalMapType===_0,normalMapTangentSpace:$&&v.normalMapType===Ea,packedNormalMap:$&&v.normalMapType===Ea&&e4(v.normalMap.format),metalnessMap:Ie,roughnessMap:Oe,anisotropy:Ge,anisotropyMap:Pe,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:_,clearcoatRoughnessMap:Y,diffuseRoughness:Te,diffuseRoughnessMap:ee,dispersion:Le,retroreflection:Ae,iridescence:ae,iridescenceMap:J,iridescenceThicknessMap:ue,sheen:Xe,sheenColorMap:he,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:de,specularIntensityMap:k,transmission:Me,transmissionMap:oe,thicknessMap:se,gradientMap:_e,opaque:v.transparent===!1&&v.blending===Ta&&v.alphaToCoverage===!1,alphaMap:ye,alphaTest:be,alphaHash:Ye,combine:v.combine,mapUv:Ue&&h(v.map.channel),aoMapUv:Z&&h(v.aoMap.channel),lightMapUv:W&&h(v.lightMap.channel),bumpMapUv:j&&h(v.bumpMap.channel),normalMapUv:$&&h(v.normalMap.channel),displacementMapUv:ge&&h(v.displacementMap.channel),emissiveMapUv:pe&&h(v.emissiveMap.channel),metalnessMapUv:Ie&&h(v.metalnessMap.channel),roughnessMapUv:Oe&&h(v.roughnessMap.channel),anisotropyMapUv:Pe&&h(v.anisotropyMap.channel),clearcoatMapUv:D&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:_&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:J&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:he&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:ne&&h(v.sheenRoughnessMap.channel),specularMapUv:ie&&h(v.specularMap.channel),specularColorMapUv:de&&h(v.specularColorMap.channel),specularIntensityMapUv:k&&h(v.specularIntensityMap.channel),transmissionMapUv:oe&&h(v.transmissionMap.channel),thicknessMapUv:se&&h(v.thicknessMap.channel),alphaMapUv:ye&&h(v.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&($||Ge),vertexNormals:!!A.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!A.attributes.uv&&(Ue||ye),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||A.attributes.normal===void 0&&$===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:le,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:N.filter(De=>De.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:Ue&&v.map.isVideoTexture===!0&&ht.getTransfer(v.map.colorSpace)===St,decodeVideoTextureEmissive:pe&&v.emissiveMap.isVideoTexture===!0&&ht.getTransfer(v.emissiveMap.colorSpace)===St,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ft,flipSided:v.side===Zt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:st&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&v.extensions.multiDraw===!0||lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return at.vertexUv1s=f.has(1),at.vertexUv2s=f.has(2),at.vertexUv3s=f.has(3),f.clear(),at}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)M.push(O),M.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(m(M,v),p(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function p(v,M){s.disableAll(),M.instancing&&s.enable(0),M.instancingColor&&s.enable(1),M.instancingMorph&&s.enable(2),M.matcap&&s.enable(3),M.envMap&&s.enable(4),M.normalMapObjectSpace&&s.enable(5),M.normalMapTangentSpace&&s.enable(6),M.clearcoat&&s.enable(7),M.iridescence&&s.enable(8),M.alphaTest&&s.enable(9),M.vertexColors&&s.enable(10),M.vertexAlphas&&s.enable(11),M.vertexUv1s&&s.enable(12),M.vertexUv2s&&s.enable(13),M.vertexUv3s&&s.enable(14),M.vertexTangents&&s.enable(15),M.anisotropy&&s.enable(16),M.alphaHash&&s.enable(17),M.batching&&s.enable(18),M.dispersion&&s.enable(19),M.retroreflection&&s.enable(24),M.diffuseRoughness&&s.enable(25),M.batchingColor&&s.enable(20),M.gradientMap&&s.enable(21),M.packedNormalMap&&s.enable(22),M.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reversedDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),M.numLightProbeGrids>0&&s.enable(22),M.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function S(v){let M=d[v.type],O;if(M){let I=xi[M];O=z0.clone(I.uniforms)}else O=v.uniforms;return O}function w(v,M){let O=c.get(M);return O!==void 0?++O.usedTimes:(O=new j6(i,M,v,r),l.push(O),c.set(M,O)),O}function y(v){if(--v.usedTimes===0){let M=l.indexOf(v);l[M]=l[l.length-1],l.pop(),c.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:S,acquireProgram:w,releaseProgram:y,releaseShaderCache:T,programs:l,dispose:E}}function n4(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,f){i.get(s)[o]=f}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function i4(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function sd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function od(){let i=[],e=0,t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function s(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,g,x,m,p){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:h,material:g,materialVariant:s(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:p},i[e]=S):(S.id=d.id,S.object=d,S.geometry=h,S.material=g,S.materialVariant=s(d),S.groupOrder=x,S.renderOrder=d.renderOrder,S.z=m,S.group=p),e++,S}function f(d,h,g,x,m,p,S){S.reversedDepth===!0&&(m=-m);let w=o(d,h,g,x,m,p);g.transmission>0?n.push(w):g.transparent===!0?r.push(w):t.push(w)}function l(d,h,g,x,m,p){let S=o(d,h,g,x,m,p);g.transmission>0?n.unshift(S):g.transparent===!0?r.unshift(S):t.unshift(S)}function c(d,h){t.length>1&&t.sort(d||i4),n.length>1&&n.sort(h||sd),r.length>1&&r.sort(h||sd)}function u(){for(let d=e,h=i.length;d<h;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:f,unshift:l,finish:u,sort:c}}function r4(){let i=new WeakMap;function e(n,r){let a=i.get(n),s;return a===void 0?(s=new od,i.set(n,[s])):r>=a.length?(s=new od,a.push(s)):s=a[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function a4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Je};break;case"SpotLight":t={position:new V,direction:new V,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function s4(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var o4=0;function l4(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function f4(i){let e=new a4,t=s4(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let r=new V,a=new yt,s=new yt;function o(l){let c=0,u=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let h=0,g=0,x=0,m=0,p=0,S=0,w=0,y=0,T=0,E=0,v=0,M=0,O=0,I=0;l.sort(l4);for(let N=0,B=l.length;N<B;N++){let A=l[N],b=A.color,L=A.intensity,R=A.distance,U=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===ar?U=A.shadow.map.texture:U=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)c+=b.r*L,u+=b.g*L,d+=b.b*L;else if(A.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(A.sh.coefficients[P],L);I++}else if(A.isSunLight){let P=e.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,X=t.get(A);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[g]=X,n.sunShadowMap[g]=U;let le=z.getViewportCount();for(let fe=0;fe<le;fe++)n.sunShadowMatrix[x+fe]=z.getMatrix(fe),n.sunShadowCascade[x+fe]=z._cascadeData[fe];x+=le,g++}n.sun[h]=P,h++}else if(A.isDirectionalLight){let P=e.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,X=t.get(A);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=A.shadow.matrix,T++}n.directional[m]=P,m++}else if(A.isSpotLight){let P=e.get(A);P.position.setFromMatrixPosition(A.matrixWorld),P.color.copy(b).multiplyScalar(L),P.distance=R,P.coneCos=Math.cos(A.angle),P.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),P.decay=A.decay,n.spot[S]=P;let z=A.shadow;if(A.map&&(n.spotLightMap[M]=A.map,M++,z.updateMatrices(A),A.castShadow&&O++),n.spotLightMatrix[S]=z.matrix,A.castShadow){let X=t.get(A);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,n.spotShadow[S]=X,n.spotShadowMap[S]=U,v++}S++}else if(A.isRectAreaLight){let P=e.get(A);P.color.copy(b).multiplyScalar(L),P.halfWidth.set(A.width*.5,0,0),P.halfHeight.set(0,A.height*.5,0),n.rectArea[w]=P,w++}else if(A.isPointLight){let P=e.get(A);if(P.color.copy(A.color).multiplyScalar(A.intensity),P.distance=A.distance,P.decay=A.decay,A.castShadow){let z=A.shadow,X=t.get(A);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,X.shadowCameraNear=z.camera.near,X.shadowCameraFar=z.camera.far,n.pointShadow[p]=X,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=A.shadow.matrix,E++}n.point[p]=P,p++}else if(A.isHemisphereLight){let P=e.get(A);P.skyColor.copy(A.color).multiplyScalar(L),P.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[y]=P,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let F=n.hash;(F.sunLength!==h||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==S||F.rectAreaLength!==w||F.hemiLength!==y||F.numSunShadows!==g||F.numDirectionalShadows!==T||F.numPointShadows!==E||F.numSpotShadows!==v||F.numSpotMaps!==M||F.numLightProbes!==I)&&(n.sun.length=h,n.directional.length=m,n.spot.length=S,n.rectArea.length=w,n.point.length=p,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-O,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=I,F.sunLength=h,F.directionalLength=m,F.pointLength=p,F.spotLength=S,F.rectAreaLength=w,F.hemiLength=y,F.numSunShadows=g,F.numDirectionalShadows=T,F.numPointShadows=E,F.numSpotShadows=v,F.numSpotMaps=M,F.numLightProbes=I,n.version=o4++)}function f(l,c){let u=0,d=0,h=0,g=0,x=0,m=0,p=c.matrixWorldInverse;for(let S=0,w=l.length;S<w;S++){let y=l[S];if(y.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),d++}else if(y.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),s.identity(),a.copy(y.matrixWorld),a.premultiply(p),s.extractRotation(a),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(s),T.halfHeight.applyMatrix4(s),x++}else if(y.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(p),h++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:o,setupView:f,state:n}}function ld(i){let e=new f4(i),t=[],n=[],r=[];function a(u){c.camera=u,t.length=0,n.length=0,r.length=0}function s(u){u.isLightProbeGrid?r.push(u):t.push(u)}function o(u){n.push(u)}function f(){e.setup(t),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:f,setupLightsView:l,pushLight:s,pushShadow:o}}function c4(i){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new ld(i),e.set(r,[o])):a>=s.length?(o=new ld(i),s.push(o)):o=s[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var u4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d4=`uniform sampler2D shadow_pass;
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
}`,h4=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],p4=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],fd=new yt,Ws=new V,ic=new V;function m4(i,e,t){let n=new $i,r=new xe,a=new xe,s=new Pt,o=new ml,f=new gl,l={},c=t.maxTextureSize,u={[rr]:Zt,[Zt]:rr,[Ft]:Ft},d=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:u4,fragmentShader:d4}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new ft;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let p=this.type;this.render=function(E,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===$u&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let O=i.getRenderTarget(),I=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Cr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=p!==this.type;B&&v.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(b=>b.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,b=E.length;A<b;A++){let L=E[A],R=L.shadow;if(R===void 0){Ke("WebGLShadowMap:",L,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;r.copy(R.mapSize);let U=R.getFrameExtents();r.multiply(U),a.copy(R.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(a.x=Math.floor(c/U.x),r.x=a.x*U.x,R.mapSize.x=a.x),r.y>c&&(a.y=Math.floor(c/U.y),r.y=a.y*U.y,R.mapSize.y=a.y));let P=i.state.buffers.depth.getReversed();if(R.camera._reversedDepth=P,R.map===null||B===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===wa){if(L.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Ht(r.x,r.y,{format:ar,type:ti,minFilter:ln,magFilter:ln,generateMipmaps:!1}),R.map.texture.name=L.name+".shadowMap",R.map.depthTexture=new Fn(r.x,r.y,qn),R.map.depthTexture.name=L.name+".shadowMapDepth",R.map.depthTexture.format=Ri,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Xt,R.map.depthTexture.magFilter=Xt}else L.isPointLight?(R.map=new Xs(r.x),R.map.depthTexture=new xs(r.x,ei)):(R.map=new Ht(r.x,r.y),R.map.depthTexture=new Fn(r.x,r.y,ei)),R.map.depthTexture.name=L.name+".shadowMap",R.map.depthTexture.format=Ri,this.type===Fs?(R.map.depthTexture.compareFunction=P?Yf:Xf,R.map.depthTexture.minFilter=ln,R.map.depthTexture.magFilter=ln):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=Xt,R.map.depthTexture.magFilter=Xt);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==r.x||R.map.height!==r.y)&&R.map.setSize(r.x,r.y);let z=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();L.isPointLight!==!0&&R.updateMatrices(L,M);let X=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:M.layers;for(let le=0;le<z;le++){let fe=R.getCamera(le);if(L.isPointLight){let K=R.camera,ce=R.matrix,we=L.distance||K.far;we!==K.far&&(K.far=we,K.updateProjectionMatrix()),Ws.setFromMatrixPosition(L.matrixWorld),K.position.copy(Ws),ic.copy(K.position),ic.add(h4[le]),K.up.copy(p4[le]),K.lookAt(ic),K.updateMatrixWorld(),ce.makeTranslation(-Ws.x,-Ws.y,-Ws.z),fd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),R._frustum.setFromProjectionMatrix(fd,K.coordinateSystem,K.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)i.setRenderTarget(R.map,le),i.clear();else{le===0&&(i.setRenderTarget(R.map),i.clear());let K=R.getViewport(le);s.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),N.viewport(s)}n=R.getFrustum(le),y(v,M,fe,L,X,this.type)}R.isPointLightShadow!==!0&&this.type===wa&&S(R,M),R.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(O,I,F)};function S(E,v){let M=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ht(r.x,r.y,{format:ar,type:ti}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,M,d,x,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,M,h,x,null)}function w(E,v,M,O){let I=null,F=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)I=F;else if(I=M.isPointLight===!0?f:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=I.uuid,B=v.uuid,A=l[N];A===void 0&&(A={},l[N]=A);let b=A[B];b===void 0&&(b=I.clone(),A[B]=b,v.addEventListener("dispose",T)),I=b}if(I.visible=v.visible,I.wireframe=v.wireframe,O===wa?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:u[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let N=i.properties.get(I);N.light=M}return I}function y(E,v,M,O,I,F){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===wa)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let A=e.update(E),b=E.material;if(Array.isArray(b)){let L=A.groups;for(let R=0,U=L.length;R<U;R++){let P=L[R],z=b[P.materialIndex];if(z&&z.visible){let X=w(E,z,O,F);E.onBeforeShadow(i,E,v,M,A,X,P),i.renderBufferDirect(M,null,A,X,E,P),E.onAfterShadow(i,E,v,M,A,X,P)}}}else if(b.visible){let L=w(E,b,O,F);E.onBeforeShadow(i,E,v,M,A,L,null),i.renderBufferDirect(M,null,A,L,E,null),E.onAfterShadow(i,E,v,M,A,L,null)}}let B=E.children;for(let A=0,b=B.length;A<b;A++)y(B[A],v,M,O,I,F)}function T(E){E.target.removeEventListener("dispose",T);for(let M in l){let O=l[M],I=E.target.uuid;I in O&&(O[I].dispose(),delete O[I])}}}function g4(i,e){function t(){let k=!1,oe=new Pt,se=null,_e=new Pt(0,0,0,0);return{setMask:function(ye){se!==ye&&!k&&(i.colorMask(ye,ye,ye,ye),se=ye)},setLocked:function(ye){k=ye},setClear:function(ye,be,Ye,st,Se){Se===!0&&(ye*=st,be*=st,Ye*=st),oe.set(ye,be,Ye,st),_e.equals(oe)===!1&&(i.clearColor(ye,be,Ye,st),_e.copy(oe))},reset:function(){k=!1,se=null,_e.set(-1,0,0,0)}}}function n(){let k=!1,oe=!1,se=null,_e=null,ye=null;return{setReversed:function(be){if(oe!==be){let Ye=e.get("EXT_clip_control");be?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),oe=be;let st=ye;ye=null,this.setClear(st)}},getReversed:function(){return oe},setTest:function(be){be?ve(i.DEPTH_TEST):ze(i.DEPTH_TEST)},setMask:function(be){se!==be&&!k&&(i.depthMask(be),se=be)},setFunc:function(be){if(oe&&(be=P0[be]),_e!==be){switch(be){case Yo:i.depthFunc(i.NEVER);break;case Zo:i.depthFunc(i.ALWAYS);break;case Jo:i.depthFunc(i.LESS);break;case la:i.depthFunc(i.LEQUAL);break;case Ko:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=be}},setLocked:function(be){k=be},setClear:function(be){ye!==be&&(ye=be,oe&&(be=1-be),i.clearDepth(be))},reset:function(){k=!1,se=null,_e=null,ye=null,oe=!1}}}function r(){let k=!1,oe=null,se=null,_e=null,ye=null,be=null,Ye=null,st=null,Se=null;return{setTest:function(Ze){k||(Ze?ve(i.STENCIL_TEST):ze(i.STENCIL_TEST))},setMask:function(Ze){oe!==Ze&&!k&&(i.stencilMask(Ze),oe=Ze)},setFunc:function(Ze,at,De){(se!==Ze||_e!==at||ye!==De)&&(i.stencilFunc(Ze,at,De),se=Ze,_e=at,ye=De)},setOp:function(Ze,at,De){(be!==Ze||Ye!==at||st!==De)&&(i.stencilOp(Ze,at,De),be=Ze,Ye=at,st=De)},setLocked:function(Ze){k=Ze},setClear:function(Ze){Se!==Ze&&(i.clearStencil(Ze),Se=Ze)},reset:function(){k=!1,oe=null,se=null,_e=null,ye=null,be=null,Ye=null,st=null,Se=null}}}let a=new t,s=new n,o=new r,f={},l=new WeakMap,c={},u={},d={},h=new WeakMap,g=[],x=null,m=!1,p=null,S=null,w=null,y=null,T=null,E=null,v=null,M=new Je(0,0,0),O=0,I=!1,F=null,N=null,B=null,A=null,b=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,U=0,P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(P)[1]),R=U>=1):P.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),R=U>=2);let z=null,X={},le=i.getParameter(i.SCISSOR_BOX),fe=i.getParameter(i.VIEWPORT),K=new Pt().fromArray(le),ce=new Pt().fromArray(fe);function we(k,oe,se,_e){let ye=new Uint8Array(4),be=i.createTexture();i.bindTexture(k,be),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<se;Ye++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(oe+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return be}let ke={};ke[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),s.setFunc(la),j(!1),$(Cf),ve(i.CULL_FACE),Z(Cr);function ve(k){c[k]!==!0&&(i.enable(k),c[k]=!0)}function ze(k){c[k]!==!1&&(i.disable(k),c[k]=!1)}function lt(k,oe){return d[k]!==oe?(i.bindFramebuffer(k,oe),d[k]=oe,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=oe),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ue(k,oe){let se=g,_e=!1;if(k){se=h.get(oe),se===void 0&&(se=[],h.set(oe,se));let ye=k.textures;if(se.length!==ye.length||se[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ye=ye.length;be<Ye;be++)se[be]=i.COLOR_ATTACHMENT0+be;se.length=ye.length,_e=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,_e=!0);_e&&i.drawBuffers(se)}function $e(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let me={[Er]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[e0]:i.FUNC_REVERSE_SUBTRACT};me[t0]=i.MIN,me[n0]=i.MAX;let G={[i0]:i.ZERO,[r0]:i.ONE,[a0]:i.SRC_COLOR,[Pf]:i.SRC_ALPHA,[u0]:i.SRC_ALPHA_SATURATE,[f0]:i.DST_COLOR,[o0]:i.DST_ALPHA,[s0]:i.ONE_MINUS_SRC_COLOR,[If]:i.ONE_MINUS_SRC_ALPHA,[c0]:i.ONE_MINUS_DST_COLOR,[l0]:i.ONE_MINUS_DST_ALPHA,[d0]:i.CONSTANT_COLOR,[h0]:i.ONE_MINUS_CONSTANT_COLOR,[p0]:i.CONSTANT_ALPHA,[m0]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(k,oe,se,_e,ye,be,Ye,st,Se,Ze){if(k===Cr){m===!0&&(ze(i.BLEND),m=!1);return}if(m===!1&&(ve(i.BLEND),m=!0),k!==ju){if(k!==p||Ze!==I){if((S!==Er||T!==Er)&&(i.blendEquation(i.FUNC_ADD),S=Er,T=Er),Ze)switch(k){case Ta:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFunc(i.ONE,i.ONE);break;case Ef:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",k);break}else switch(k){case Ta:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ef:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rf:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",k);break}w=null,y=null,E=null,v=null,M.set(0,0,0),O=0,p=k,I=Ze}return}ye=ye||oe,be=be||se,Ye=Ye||_e,(oe!==S||ye!==T)&&(i.blendEquationSeparate(me[oe],me[ye]),S=oe,T=ye),(se!==w||_e!==y||be!==E||Ye!==v)&&(i.blendFuncSeparate(G[se],G[_e],G[be],G[Ye]),w=se,y=_e,E=be,v=Ye),(st.equals(M)===!1||Se!==O)&&(i.blendColor(st.r,st.g,st.b,Se),M.copy(st),O=Se),p=k,I=!1}function W(k,oe){k.side===Ft?ze(i.CULL_FACE):ve(i.CULL_FACE);let se=k.side===Zt;oe&&(se=!se),j(se),k.blending===Ta&&k.transparent===!1?Z(Cr):Z(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),a.setMask(k.colorWrite);let _e=k.stencilWrite;o.setTest(_e),_e&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),pe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(k){F!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),F=k)}function $(k){k!==Ju?(ve(i.CULL_FACE),k!==N&&(k===Cf?i.cullFace(i.BACK):k===Ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ze(i.CULL_FACE),N=k}function ge(k){k!==B&&(R&&i.lineWidth(k),B=k)}function pe(k,oe,se){k?(ve(i.POLYGON_OFFSET_FILL),(A!==oe||b!==se)&&(A=oe,b=se,s.getReversed()&&(oe=-oe,se=-se),i.polygonOffset(oe,se))):ze(i.POLYGON_OFFSET_FILL)}function Ie(k){k?ve(i.SCISSOR_TEST):ze(i.SCISSOR_TEST)}function Oe(k){k===void 0&&(k=i.TEXTURE0+L-1),z!==k&&(i.activeTexture(k),z=k)}function Ge(k,oe,se){se===void 0&&(z===null?se=i.TEXTURE0+L-1:se=z);let _e=X[se];_e===void 0&&(_e={type:void 0,texture:void 0},X[se]=_e),(_e.type!==k||_e.texture!==oe)&&(z!==se&&(i.activeTexture(se),z=se),i.bindTexture(k,oe||ke[k]),_e.type=k,_e.texture=oe)}function H(){let k=X[z];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Te(){try{i.compressedTexImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function ae(){try{i.texSubImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function Pe(){try{i.texStorage2D(...arguments)}catch(k){et("WebGLState:",k)}}function D(){try{i.texStorage3D(...arguments)}catch(k){et("WebGLState:",k)}}function _(){try{i.texImage2D(...arguments)}catch(k){et("WebGLState:",k)}}function Y(){try{i.texImage3D(...arguments)}catch(k){et("WebGLState:",k)}}function ee(k){return u[k]!==void 0?u[k]:i.getParameter(k)}function J(k,oe){u[k]!==oe&&(i.pixelStorei(k,oe),u[k]=oe)}function ue(k){K.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),K.copy(k))}function he(k){ce.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ce.copy(k))}function ne(k,oe){let se=l.get(oe);se===void 0&&(se=new WeakMap,l.set(oe,se));let _e=se.get(k);_e===void 0&&(_e=i.getUniformBlockIndex(oe,k.name),i.uniformBlockBinding(oe,_e,_e),se.set(k,_e))}function ie(k,oe,se){let ye=l.get(oe).get(k);f[ye]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,se),f[ye]=se)}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},z=null,X={},d={},f={},h=new WeakMap,g=[],x=null,m=!1,p=null,S=null,w=null,y=null,T=null,E=null,v=null,M=new Je(0,0,0),O=0,I=!1,F=null,N=null,B=null,A=null,b=null,K.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:ve,disable:ze,bindFramebuffer:lt,drawBuffers:Ue,useProgram:$e,setBlending:Z,setMaterial:W,setFlipSided:j,setCullFace:$,setLineWidth:ge,setPolygonOffset:pe,setScissorTest:Ie,activeTexture:Oe,bindTexture:Ge,unbindTexture:H,compressedTexImage2D:Te,compressedTexImage3D:Le,texImage2D:_,texImage3D:Y,pixelStorei:J,getParameter:ee,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:Pe,texStorage3D:D,texSubImage2D:Ae,texSubImage3D:ae,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Me,scissor:ue,viewport:he,reset:de}}function x4(i,e,t,n,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xe,c=new WeakMap,u=new Set,d,h=new WeakMap,g=new Set,x=new FinalizationRegistry(D=>g.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,_){return m?new OffscreenCanvas(D,_):ca("canvas")}function S(D,_,Y){let ee=1,J=Pe(D);if((J.width>Y||J.height>Y)&&(ee=Y/Math.max(J.width,J.height)),ee<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ue=Math.floor(ee*J.width),he=Math.floor(ee*J.height);d===void 0&&(d=p(ue,he));let ne=_?p(ue,he):d;return ne.width=ue,ne.height=he,ne.getContext("2d").drawImage(D,0,0,ue,he),Ke("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ue+"x"+he+")."),ne}else return"data"in D&&Ke("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),D;return D}function w(D){return D.generateMipmaps}function y(D){i.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(D,_,Y,ee,J,ue=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let he;ee&&(he=e.get("EXT_texture_norm16"),he||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=_;if(_===i.RED&&(Y===i.FLOAT&&(ne=i.R32F),Y===i.HALF_FLOAT&&(ne=i.R16F),Y===i.UNSIGNED_BYTE&&(ne=i.R8),Y===i.UNSIGNED_SHORT&&he&&(ne=he.R16_EXT),Y===i.SHORT&&he&&(ne=he.R16_SNORM_EXT)),_===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.R8UI),Y===i.UNSIGNED_SHORT&&(ne=i.R16UI),Y===i.UNSIGNED_INT&&(ne=i.R32UI),Y===i.BYTE&&(ne=i.R8I),Y===i.SHORT&&(ne=i.R16I),Y===i.INT&&(ne=i.R32I)),_===i.RG&&(Y===i.FLOAT&&(ne=i.RG32F),Y===i.HALF_FLOAT&&(ne=i.RG16F),Y===i.UNSIGNED_BYTE&&(ne=i.RG8),Y===i.UNSIGNED_SHORT&&he&&(ne=he.RG16_EXT),Y===i.SHORT&&he&&(ne=he.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RG16UI),Y===i.UNSIGNED_INT&&(ne=i.RG32UI),Y===i.BYTE&&(ne=i.RG8I),Y===i.SHORT&&(ne=i.RG16I),Y===i.INT&&(ne=i.RG32I)),_===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),Y===i.UNSIGNED_INT&&(ne=i.RGB32UI),Y===i.BYTE&&(ne=i.RGB8I),Y===i.SHORT&&(ne=i.RGB16I),Y===i.INT&&(ne=i.RGB32I)),_===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ne=i.RGBA32UI),Y===i.BYTE&&(ne=i.RGBA8I),Y===i.SHORT&&(ne=i.RGBA16I),Y===i.INT&&(ne=i.RGBA32I)),_===i.RGB&&(Y===i.UNSIGNED_SHORT&&he&&(ne=he.RGB16_EXT),Y===i.SHORT&&he&&(ne=he.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),_===i.RGBA){let ie=ue?rs:ht.getTransfer(J);Y===i.FLOAT&&(ne=i.RGBA32F),Y===i.HALF_FLOAT&&(ne=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ne=ie===St?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&he&&(ne=he.RGBA16_EXT),Y===i.SHORT&&he&&(ne=he.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(D,_){let Y;return D?_===null||_===ei||_===Pr?Y=i.DEPTH24_STENCIL8:_===qn?Y=i.DEPTH32F_STENCIL8:_===Ca&&(Y=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===ei||_===Pr?Y=i.DEPTH_COMPONENT24:_===qn?Y=i.DEPTH_COMPONENT32F:_===Ca&&(Y=i.DEPTH_COMPONENT16),Y}function M(D,_){return w(D)===!0||D.isFramebufferTexture&&D.minFilter!==Xt&&D.minFilter!==ln?Math.log2(Math.max(_.width,_.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?_.mipmaps.length:1}function O(D){let _=new WeakRef(D);n.get(D).__ref=_,g.add(_),x.register(D,_,_)}function I(D){let _=n.get(D).__ref;_!==void 0&&(g.delete(_),x.unregister(_))}function F(D){B(D.target)}function N(D){A(D.target)}function B(D){D.removeEventListener("dispose",F),I(D),L(D),D.isVideoTexture&&c.delete(D),D.isHTMLTexture&&u.delete(D)}function A(D){D.removeEventListener("dispose",N),I(D),U(D)}function b(){for(let D of g){let _=D.deref();_!==void 0&&(_.isRenderTarget===!0?A(_):B(_))}g.clear(),u.clear()}function L(D){let _=n.get(D);if(_.__webglInit===void 0)return;let Y=D.source,ee=h.get(Y);if(ee){let J=ee[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&R(D),Object.keys(ee).length===0&&h.delete(Y)}n.remove(D)}function R(D){let _=n.get(D);i.deleteTexture(_.__webglTexture);let Y=D.source,ee=h.get(Y);delete ee[_.__cacheKey],s.memory.textures--}function U(D){let _=n.get(D);_.__depthDisposeCallback&&_.__depthDisposeCallback();let Y=D.depthTexture;if(Y&&Y.renderTarget===D&&B(Y),D.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let ue=0;ue<_.__webglFramebuffer[J].length;ue++)i.deleteFramebuffer(_.__webglFramebuffer[J][ue]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ee=D.textures;for(let J=0,ue=ee.length;J<ue;J++){let he=n.get(ee[J]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),s.memory.textures--),n.remove(ee[J])}n.remove(D)}let P=0;function z(){P=0}function X(){return P}function le(D){P=D}function fe(){let D=P;return D>=r.maxTextures&&Ke("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),P+=1,D}function K(D){let _=[];return _.push(D.wrapS),_.push(D.wrapT),_.push(D.wrapR||0),_.push(D.magFilter),_.push(D.minFilter),_.push(D.anisotropy),_.push(D.internalFormat),_.push(D.format),_.push(D.type),_.push(D.generateMipmaps),_.push(D.mipmapsAutoUpdate),_.push(D.premultiplyAlpha),_.push(D.flipY),_.push(D.unpackAlignment),_.push(D.colorSpace),_.join()}function ce(D,_){let Y=n.get(D);if(D.isVideoTexture&&Xe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){let ee=D.image;if(ee===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{W(Y,D,_);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+_)}function we(D,_){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){W(Y,D,_);return}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+_)}function ke(D,_){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){W(Y,D,_);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+_)}function ve(D,_){let Y=n.get(D);if(D.version>0&&Y.__version!==D.version){j(Y,D,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+_)}let ze={[Ji]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[el]:i.MIRRORED_REPEAT},lt={[Xt]:i.NEAREST,[v0]:i.NEAREST_MIPMAP_NEAREST,[Bs]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Pl]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},Ue={[M0]:i.NEVER,[Zf]:i.ALWAYS,[b0]:i.LESS,[Xf]:i.LEQUAL,[w0]:i.EQUAL,[Yf]:i.GEQUAL,[T0]:i.GREATER,[A0]:i.NOTEQUAL};function $e(D,_){if(_.type===qn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===ln||_.magFilter===Pl||_.magFilter===Bs||_.magFilter===Di||_.minFilter===ln||_.minFilter===Pl||_.minFilter===Bs||_.minFilter===Di)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,ze[_.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ze[_.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ze[_.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,lt[_.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,lt[_.minFilter]),_.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Ue[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Xt||_.minFilter!==Bs&&_.minFilter!==Di||_.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function me(D,_){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,_.addEventListener("dispose",F),O(_));let ee=_.source,J=h.get(ee);J===void 0&&(J={},h.set(ee,J));let ue=K(_);if(ue!==D.__cacheKey){J[ue]===void 0&&(J[ue]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,Y=!0),J[ue].usedTimes++;let he=J[D.__cacheKey];he!==void 0&&(J[D.__cacheKey].usedTimes--,he.usedTimes===0&&R(_)),D.__cacheKey=ue,D.__webglTexture=J[ue].texture}return Y}function G(D,_,Y){return Math.floor(Math.floor(D/Y)/_)}function Z(D,_,Y,ee){let ue=D.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,Y,ee,_.data);else{ue.sort((k,oe)=>k.start-oe.start);let he=0;for(let k=1;k<ue.length;k++){let oe=ue[he],se=ue[k],_e=oe.start+oe.count,ye=G(se.start,_.width,4),be=G(oe.start,_.width,4);se.start<=_e+1&&ye===be&&G(se.start+se.count-1,_.width,4)===ye?oe.count=Math.max(oe.count,se.start+se.count-oe.start):(++he,ue[he]=se)}ue.length=he+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let k=0,oe=ue.length;k<oe;k++){let se=ue[k],_e=Math.floor(se.start/4),ye=Math.ceil(se.count/4),be=_e%_.width,Ye=Math.floor(_e/_.width),st=ye,Se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,be,Ye,st,Se,Y,ee,_.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function W(D,_,Y){let ee=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ee=i.TEXTURE_3D);let J=me(D,_),ue=_.source;t.bindTexture(ee,D.__webglTexture,i.TEXTURE0+Y);let he=n.get(ue);if(ue.version!==he.__version||J===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let Se=ht.getPrimaries(ht.workingColorSpace),Ze=_.colorSpace===Fi?null:ht.getPrimaries(_.colorSpace),at=_.colorSpace===Fi||Se===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let ie=S(_.image,!1,r.maxTextureSize);ie=Me(_,ie);let de=a.convert(_.format,_.colorSpace),k=a.convert(_.type),oe=E(_.internalFormat,de,k,_.normalized,_.colorSpace,_.isVideoTexture);$e(ee,_);let se,_e=_.mipmaps,ye=_.isVideoTexture!==!0,be=he.__version===void 0||J===!0,Ye=ue.dataReady,st=M(_,ie);if(_.isDepthTexture)oe=v(_.format===Ni,_.type),be&&(ye?t.texStorage2D(i.TEXTURE_2D,1,oe,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,oe,ie.width,ie.height,0,de,k,null));else if(_.isDataTexture)if(_e.length>0){ye&&be&&t.texStorage2D(i.TEXTURE_2D,st,oe,_e[0].width,_e[0].height);for(let Se=0,Ze=_e.length;Se<Ze;Se++)se=_e[Se],ye?Ye&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,se.width,se.height,de,k,se.data):t.texImage2D(i.TEXTURE_2D,Se,oe,se.width,se.height,0,de,k,se.data);_.generateMipmaps=!1}else ye?(be&&t.texStorage2D(i.TEXTURE_2D,st,oe,ie.width,ie.height),Ye&&Z(_,ie,de,k)):t.texImage2D(i.TEXTURE_2D,0,oe,ie.width,ie.height,0,de,k,ie.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ye&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,oe,_e[0].width,_e[0].height,ie.depth);for(let Se=0,Ze=_e.length;Se<Ze;Se++)if(se=_e[Se],_.format!==ni)if(de!==null)if(ye){if(Ye)if(_.layerUpdates.size>0){let at=tc(se.width,se.height,_.format,_.type);for(let De of _.layerUpdates){let wt=se.data.subarray(De*at/se.data.BYTES_PER_ELEMENT,(De+1)*at/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,De,se.width,se.height,1,de,wt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,se.width,se.height,ie.depth,de,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,oe,se.width,se.height,ie.depth,0,se.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,se.width,se.height,ie.depth,de,k,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,oe,se.width,se.height,ie.depth,0,de,k,se.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ye&&be&&t.texStorage2D(i.TEXTURE_2D,st,oe,_e[0].width,_e[0].height);for(let Se=0,Ze=_e.length;Se<Ze;Se++)se=_e[Se],_.format!==ni?de!==null?ye?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,se.width,se.height,de,se.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,oe,se.width,se.height,0,se.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?Ye&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,se.width,se.height,de,k,se.data):t.texImage2D(i.TEXTURE_2D,Se,oe,se.width,se.height,0,de,k,se.data)}else if(_.isDataArrayTexture)if(ye){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,oe,ie.width,ie.height,ie.depth),Ye)if(_.layerUpdates.size>0){let Se=tc(ie.width,ie.height,_.format,_.type);for(let Ze of _.layerUpdates){let at=ie.data.subarray(Ze*Se/ie.data.BYTES_PER_ELEMENT,(Ze+1)*Se/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,ie.width,ie.height,1,de,k,at)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,de,k,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,ie.width,ie.height,ie.depth,0,de,k,ie.data);else if(_.isData3DTexture)ye?(be&&t.texStorage3D(i.TEXTURE_3D,st,oe,ie.width,ie.height,ie.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,de,k,ie.data)):t.texImage3D(i.TEXTURE_3D,0,oe,ie.width,ie.height,ie.depth,0,de,k,ie.data);else if(_.isFramebufferTexture){if(be)if(ye)t.texStorage2D(i.TEXTURE_2D,st,oe,ie.width,ie.height);else{let Se=ie.width,Ze=ie.height;for(let at=0;at<st;at++)t.texImage2D(i.TEXTURE_2D,at,oe,Se,Ze,0,de,k,null),Se>>=1,Ze>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let Se=i.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),ie.parentNode!==Se){Se.appendChild(ie),u.add(_),Se.onpaint=Ze=>{let at=Ze.changedElements;for(let De of u)at.includes(De.image)&&(De.needsUpdate=!0)},Se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let at=i.RGBA,De=i.RGBA,wt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,at,De,wt,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(ye&&be){let Se=Pe(_e[0]);t.texStorage2D(i.TEXTURE_2D,st,oe,Se.width,Se.height)}for(let Se=0,Ze=_e.length;Se<Ze;Se++)se=_e[Se],ye?Ye&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,de,k,se):t.texImage2D(i.TEXTURE_2D,Se,oe,de,k,se);_.generateMipmaps=!1}else if(ye){if(be){let Se=Pe(ie);t.texStorage2D(i.TEXTURE_2D,st,oe,Se.width,Se.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,k,ie)}else t.texImage2D(i.TEXTURE_2D,0,oe,de,k,ie);w(_)&&_.mipmapsAutoUpdate===!0&&y(ee),he.__version=ue.version,_.onUpdate&&_.onUpdate(_)}D.__version=_.version}function j(D,_,Y){if(_.image.length!==6)return;let ee=me(D,_),J=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Y);let ue=n.get(J);if(J.version!==ue.__version||ee===!0){t.activeTexture(i.TEXTURE0+Y);let he=ht.getPrimaries(ht.workingColorSpace),ne=_.colorSpace===Fi?null:ht.getPrimaries(_.colorSpace),ie=_.colorSpace===Fi||he===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let de=_.isCompressedTexture||_.image[0].isCompressedTexture,k=_.image[0]&&_.image[0].isDataTexture,oe=[];for(let De=0;De<6;De++)!de&&!k?oe[De]=S(_.image[De],!0,r.maxCubemapSize):oe[De]=k?_.image[De].image:_.image[De],oe[De]=Me(_,oe[De]);let se=oe[0],_e=a.convert(_.format,_.colorSpace),ye=a.convert(_.type),be=E(_.internalFormat,_e,ye,_.normalized,_.colorSpace),Ye=_.isVideoTexture!==!0,st=ue.__version===void 0||ee===!0,Se=J.dataReady,Ze=M(_,se);$e(i.TEXTURE_CUBE_MAP,_);let at;if(_.isDepthTexture){if(be=v(_.format===Ni,_.type),st)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,se.width,se.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,be,se.width,se.height,0,_e,ye,null)}else if(de){Ye&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,be,se.width,se.height);for(let De=0;De<6;De++){at=oe[De].mipmaps;for(let wt=0;wt<at.length;wt++){let an=at[wt];_.format!==ni?_e!==null?Ye?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,wt,0,0,an.width,an.height,_e,an.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,wt,be,an.width,an.height,0,an.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,wt,0,0,an.width,an.height,_e,ye,an.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,wt,be,an.width,an.height,0,_e,ye,an.data)}}}else{if(at=_.mipmaps,Ye&&st){at.length>0&&Ze++;let De=Pe(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,be,De.width,De.height)}for(let De=0;De<6;De++)if(k){Ye?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,oe[De].width,oe[De].height,_e,ye,oe[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,be,oe[De].width,oe[De].height,0,_e,ye,oe[De].data);for(let wt=0;wt<at.length;wt++){let Hi=at[wt].image[De].image;Ye?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,wt+1,0,0,Hi.width,Hi.height,_e,ye,Hi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,wt+1,be,Hi.width,Hi.height,0,_e,ye,Hi.data)}}else{Ye?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,_e,ye,oe[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,be,_e,ye,oe[De]);for(let wt=0;wt<at.length;wt++){let an=at[wt];Ye?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,wt+1,0,0,_e,ye,an.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,wt+1,be,_e,ye,an.image[De])}}}w(_)&&_.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ue.__version=J.version,_.onUpdate&&_.onUpdate(_)}D.__version=_.version}function $(D,_,Y,ee,J,ue){let he=a.convert(Y.format,Y.colorSpace),ne=a.convert(Y.type),ie=E(Y.internalFormat,he,ne,Y.normalized,Y.colorSpace),de=n.get(_),k=n.get(Y);if(k.__renderTarget=_,!de.__hasExternalTextures){let oe=Math.max(1,_.width>>ue),se=Math.max(1,_.height>>ue);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,ue,ie,oe,se,_.depth,0,he,ne,null):t.texImage2D(J,ue,ie,oe,se,0,he,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ae(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,J,k.__webglTexture,0,Ae(_)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,J,k.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(D,_,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,D),_.depthBuffer){let ee=_.depthTexture,J=ee&&ee.isDepthTexture?ee.type:null,ue=v(_.stencilBuffer,J),he=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ae(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(_),ue,_.width,_.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(_),ue,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ue,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,D)}else{let ee=_.textures;for(let J=0;J<ee.length;J++){let ue=ee[J],he=a.convert(ue.format,ue.colorSpace),ne=a.convert(ue.type),ie=E(ue.internalFormat,he,ne,ue.normalized,ue.colorSpace);ae(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(_),ie,_.width,_.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(_),ie,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ie,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(D,_,Y){let ee=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(_.depthTexture);J.__renderTarget=_;let ue=ee?_.depthTexture.image[0]:_.depthTexture.image;(!J.__webglTexture||ue.width!==_.width||ue.height!==_.height)&&(ue.width=_.width,ue.height=_.height,_.depthTexture.needsUpdate=!0),ee?ve(_.depthTexture,0):ce(_.depthTexture,0);let he=J.__webglTexture,ne=Ae(_),ie=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,de=_.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ri)ae(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ie,he,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,de,ie,he,0);else if(_.depthTexture.format===Ni)ae(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ie,he,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,de,ie,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(D){let _=n.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==D.depthTexture){let ee=D.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ee){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ee.removeEventListener("dispose",J)};ee.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=ee}if(D.depthTexture&&!_.__autoAllocateDepthBuffer)if(Y)for(let ee=0;ee<6;ee++)pe(_.__webglFramebuffer[ee],D,ee);else D.texture.mipmaps.length>0?pe(_.__webglFramebuffer[0],D,0):pe(_.__webglFramebuffer,D,0);else if(Y){_.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ee]),_.__webglDepthbuffer[ee]===void 0)_.__webglDepthbuffer[ee]=i.createRenderbuffer(),ge(_.__webglDepthbuffer[ee],D,!1);else{let J=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=_.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ue)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),ge(_.__webglDepthbuffer,D,!1);else{let J=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(D,_,Y){let ee=n.get(D);_!==void 0&&$(ee.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ie(D)}function Ge(D){let _=D.texture,Y=n.get(D),ee=n.get(_);D.addEventListener("dispose",N),O(D);let J=D.textures,ue=D.isWebGLCubeRenderTarget===!0,he=J.length>1;if(he||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=_.version,s.memory.textures++),ue){Y.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(_.mipmaps.length>0){Y.__webglFramebuffer[ne]=[];for(let ie=0;ie<_.mipmaps.length;ie++)Y.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else Y.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(_.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ne=0;ne<_.mipmaps.length;ne++)Y.__webglFramebuffer[ne]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(he)for(let ne=0,ie=J.length;ne<ie;ne++){let de=n.get(J[ne]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),s.memory.textures++)}if(D.samples>0&&ae(D)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ne=0;ne<J.length;ne++){let ie=J[ne];Y.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ne]);let de=a.convert(ie.format,ie.colorSpace),k=a.convert(ie.type),oe=E(ie.internalFormat,de,k,ie.normalized,ie.colorSpace,D.isXRRenderTarget===!0),se=Ae(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,oe,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(Y.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),$e(i.TEXTURE_CUBE_MAP,_);for(let ne=0;ne<6;ne++)if(_.mipmaps.length>0)for(let ie=0;ie<_.mipmaps.length;ie++)$(Y.__webglFramebuffer[ne][ie],D,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else $(Y.__webglFramebuffer[ne],D,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);w(_)?y(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(he){for(let ne=0,ie=J.length;ne<ie;ne++){let de=J[ne],k=n.get(de),oe=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,k.__webglTexture),$e(oe,de),$(Y.__webglFramebuffer,D,de,i.COLOR_ATTACHMENT0+ne,oe,0),w(de)&&y(oe)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ne=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,ee.__webglTexture),$e(ne,_),_.mipmaps.length>0)for(let ie=0;ie<_.mipmaps.length;ie++)$(Y.__webglFramebuffer[ie],D,_,i.COLOR_ATTACHMENT0,ne,ie);else $(Y.__webglFramebuffer,D,_,i.COLOR_ATTACHMENT0,ne,0);w(_)?y(ne):_.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Ie(D)}function H(D){let _=D.textures;for(let Y=0,ee=_.length;Y<ee;Y++){let J=_[Y];if(w(J)&&J.mipmapsAutoUpdate===!0){let ue=T(D),he=n.get(J).__webglTexture;t.bindTexture(ue,he),y(ue),t.unbindTexture()}}}let Te=[];function Le(D){if(D.samples>0){if(ae(D)===!1){let _=D.textures,Y=D.width,ee=D.height,J=i.COLOR_BUFFER_BIT,ue=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(D),ne=_.length>1;if(ne)for(let de=0;de<_.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let de=0;de<_.length;de++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[de]);let k=n.get(_[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,Y,ee,0,0,Y,ee,J,i.NEAREST),f===!0&&(Te.length=0,Te.push(i.COLOR_ATTACHMENT0+de),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Te.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let de=0;de<_.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,he.__webglColorRenderbuffer[de]);let k=n.get(_[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,k,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&f){let _=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Ae(D){return Math.min(r.maxSamples,D.samples)}function ae(D){let _=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Xe(D){let _=s.render.frame;c.get(D)!==_&&(c.set(D,_),D.update())}function Me(D,_){let Y=D.colorSpace,ee=D.format,J=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==is&&Y!==Fi&&(ht.getTransfer(Y)===St?(ee!==ni||J!==Rn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",Y)),_}function Pe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=fe,this.resetTextureUnits=z,this.getTextureUnits=X,this.setTextureUnits=le,this.setTexture2D=ce,this.setTexture2DArray=we,this.setTexture3D=ke,this.setTextureCube=ve,this.rebindTextures=Oe,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=$,this.useMultisampledRTT=ae,this.dispose=b}function v4(i,e){function t(n,r=Fi){let a,s=ht.getTransfer(r);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zf)return i.BYTE;if(n===Gf)return i.SHORT;if(n===Ca)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===Wf)return i.ALPHA;if(n===qf)return i.RGB;if(n===ni)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===ar)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Bl)return i.RGBA_INTEGER;if(n===Os||n===ks||n===zs||n===Gs)if(s===St)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Os)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ks)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Os)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ks)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ol||n===kl||n===zl||n===Gl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Ol)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hl||n===Vl||n===Wl||n===ql||n===Xl||n===Hs||n===Yl)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Hl||n===Vl)return s===St?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Wl)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===ql)return a.COMPRESSED_R11_EAC;if(n===Xl)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Hs)return a.COMPRESSED_RG11_EAC;if(n===Yl)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zl||n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===e1||n===t1||n===n1||n===i1||n===r1||n===a1||n===s1||n===o1)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Zl)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kl)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===e1)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===t1)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===n1)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===i1)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===r1)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===a1)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===s1)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===o1)return s===St?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===l1||n===f1||n===c1)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===l1)return s===St?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===f1)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===c1)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===u1||n===d1||n===Vs||n===h1)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===u1)return a.COMPRESSED_RED_RGTC1_EXT;if(n===d1)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vs)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===h1)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var y4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_4=`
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

}`,cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pt({vertexShader:y4,fragmentShader:_4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new At(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uc=class extends ui{constructor(e,t){super();let n=this,r=null,a=1,s=null,o="local-floor",f=1,l=null,c=null,u=null,d=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new cc,p={},S=t.getContextAttributes(),w=null,y=null,T=[],E=[],v=new xe,M=null,O=null,I=new Bt;I.viewport=new Pt;let F=new Bt;F.viewport=new Pt;let N=[I,F],B=new Cl,A=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ce=T[K];return ce===void 0&&(ce=new ha,T[K]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(K){let ce=T[K];return ce===void 0&&(ce=new ha,T[K]=ce),ce.getGripSpace()},this.getHand=function(K){let ce=T[K];return ce===void 0&&(ce=new ha,T[K]=ce),ce.getHandSpace()};function L(K){let ce=E.indexOf(K.inputSource);if(ce===-1)return;let we=T[ce];we!==void 0&&(we.update(K.inputSource,K.frame,l||s),we.dispatchEvent({type:K.type,data:K.inputSource}))}function R(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",R),r.removeEventListener("inputsourceschange",U);for(let K=0;K<T.length;K++){let ce=E[K];ce!==null&&(E[K]=null,T[K].disconnect(ce))}A=null,b=null,m.reset();for(let K in p)delete p[K];if(e.setRenderTarget(w),h=null,d=null,u=null,r=null,y=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),O!==null){let K=O.camera;K.fov=O.fov,K.zoom=O.zoom,K.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",R),r.addEventListener("inputsourceschange",U),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,ke=null,ve=null;S.depth&&(ve=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=S.stencil?Ni:Ri,ke=S.stencil?Pr:ei);let ze={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(ze),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ht(d.textureWidth,d.textureHeight,{format:ni,type:Rn,depthTexture:new Fn(d.textureWidth,d.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(r,t,we),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Ht(h.framebufferWidth,h.framebufferHeight,{format:ni,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(f),l=null,s=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(K){for(let ce=0;ce<K.removed.length;ce++){let we=K.removed[ce],ke=E.indexOf(we);ke>=0&&(E[ke]=null,T[ke].disconnect(we))}for(let ce=0;ce<K.added.length;ce++){let we=K.added[ce],ke=E.indexOf(we);if(ke===-1){for(let ze=0;ze<T.length;ze++)if(ze>=E.length){E.push(we),ke=ze;break}else if(E[ze]===null){E[ze]=we,ke=ze;break}if(ke===-1)break}let ve=T[ke];ve&&ve.connect(we)}}function P(K,ce){ce===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ce.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ce=K.near,we=K.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(we=m.depthFar)),B.near=F.near=I.near=ce,B.far=F.far=I.far=we,(A!==B.near||b!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),A=B.near,b=B.far),B.layers.mask=K.layers.mask|6,I.layers.mask=B.layers.mask&-5,F.layers.mask=B.layers.mask&-3;let ke=K.parent,ve=B.cameras;P(B,ke);for(let ze=0;ze<ve.length;ze++)P(ve[ze],ke);B.projectionMatrix.copy(I.projectionMatrix),B.projectionMatrixInverse.copy(I.projectionMatrixInverse),O===null&&K.isPerspectiveCamera&&(O={camera:K,fov:K.fov,zoom:K.zoom}),z(K,B,ke)};function z(K,ce,we){we===null?K.matrix.copy(ce.matrixWorld):(K.matrix.copy(we.matrixWorld),K.matrix.invert(),K.matrix.multiply(ce.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=nl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&h===null))return f},this.setFoveation=function(K){f=K,d!==null&&(d.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(K){return p[K]};let X=null;function le(K,ce){if(c=ce.getViewerPose(l||s),g=ce,c!==null){let we=c.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let ke=!1;we.length!==B.cameras.length&&(B.cameras.length=0,ke=!0);for(let Ue=0;Ue<we.length;Ue++){let $e=we[Ue],me=null;if(h!==null)me=h.getViewport($e);else{let Z=u.getViewSubImage(d,$e);me=Z.viewport,Ue===0&&(e.setRenderTargetTextures(y,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(y))}let G=N[Ue];G===void 0&&(G=new Bt,G.layers.enable(Ue),G.viewport=new Pt,N[Ue]=G),G.matrix.fromArray($e.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray($e.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(me.x,me.y,me.width,me.height),Ue===0&&(B.matrix.copy(G.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ke===!0&&B.cameras.push(G)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ue=u.getDepthInformation(we[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,r.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ue=0;Ue<we.length;Ue++){let $e=we[Ue].camera;if($e){let me=p[$e];me||(me=new vs,p[$e]=me);let G=u.getCameraImage($e);me.sourceTexture=G}}}}for(let we=0;we<T.length;we++){let ke=E[we],ve=T[we];ke!==null&&ve!==void 0&&ve.update(ke,ce,l||s)}X&&X(K,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let fe=new cd;fe.setAnimationLoop(le),this.setAnimationLoop=function(K){X=K},this.dispose=function(){}}},S4=new yt,_d=new nt;_d.set(-1,0,0,0,1,0,0,0,1);function M4(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,jf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,S,w,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(m,p):p.isMeshLambertMaterial?(a(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(m,p),u(m,p)):p.isMeshPhongMaterial?(a(m,p),c(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,y)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),x(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?f(m,p,S,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),w=S.envMap,y=S.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(S4.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_d),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function f(m,p,S,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,S){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function b4(i,e,t,n){let r={},a={};function s(S,w){let y=w.program;n.uniformBlockBinding(S,y,r[S.id])}function o(S,w){let y=r[S.id];y===void 0&&(g(S),y=f(S),r[S.id]=y,S.addEventListener("dispose",m));let T=w.program;n.updateUBOMapping(S,T);let E=e.render.frame;a[S.id]!==E&&(l(S),a[S.id]=E)}function f(S){let w=i.createBuffer(),y=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(S){let w=r[S.id],y=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,v=y.length;E<v;E++){let M=y[E];if(Array.isArray(M))for(let O=0,I=M.length;O<I;O++)c(M[O],E,O,T);else c(M,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(S,w,y,T){if(d(S,w,y,T)===!0){let E=S.__offset,v=S.value;if(Array.isArray(v)){let M=0;for(let O=0;O<v.length;O++){let I=v[O],F=x(I,!0);u(I,S.__data,M),M+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function u(S,w,y){typeof S=="number"||typeof S=="boolean"?w[y]=S:S.isMatrix3?(w[y]=S.elements[0],w[y+1]=S.elements[1],w[y+2]=S.elements[2],w[y+3]=0,w[y+4]=S.elements[3],w[y+5]=S.elements[4],w[y+6]=S.elements[5],w[y+7]=0,w[y+8]=S.elements[6],w[y+9]=S.elements[7],w[y+10]=S.elements[8],w[y+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-y),y):S.toArray(w,y)}function d(S,w,y,T){let E=S.value,v=w+"_"+y;if(Array.isArray(E)){T[v]===void 0&&(T[v]=[]);let M=T[v],O=!1;for(let I=0;I<E.length;I++)h(E[I],M,I)===!0&&(O=!0);return O}return h(E,T,v)}function h(S,w,y){if(w[y]===void 0)return typeof S=="number"||typeof S=="boolean"?w[y]=S:ArrayBuffer.isView(S)?w[y]=S.slice():w[y]=S.clone(),!0;{let T=w[y];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return w[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function g(S){let w=S.uniforms,y=0,T=16;for(let v=0,M=w.length;v<M;v++){let O=Array.isArray(w[v])?w[v]:[w[v]];for(let I=0,F=O.length;I<F;I++){let N=O[I],B=Array.isArray(N.value)?N.value:[N.value],A=Array.isArray(w[v])||Array.isArray(N.value),b=y;for(let R=0,U=B.length;R<U;R++){let P=B[R],z=x(P,A),X=y%T,le=X%z.boundary,fe=X+le;y+=le,fe!==0&&T-fe<z.storage&&(y+=T-fe),R===0&&(b=y),y+=z.storage}let L=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new L((y-b)/Float32Array.BYTES_PER_ELEMENT),N.__offset=b}}let E=y%T;return E>0&&(y+=T-E),S.__size=y,S.__cache={},this}function x(S,w){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(S){let w=S.target;w.removeEventListener("dispose",m),i.deleteBuffer(r[w.id]),delete r[w.id],delete a[w.id]}function p(){for(let S in r)i.deleteBuffer(r[S]);r={},a={}}return{bind:s,update:o,dispose:p}}var w4=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function T4(){return gi===null&&(gi=new ds(w4,16,16,ar,ti),gi.name="DFG_LUT",gi.minFilter=ln,gi.magFilter=ln,gi.wrapS=fi,gi.wrapT=fi,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var Xn=class{constructor(e={}){let{canvas:t=C0(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Rn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=s;let x=h,m=new Set([Bl,Ul,Fl]),p=new Set([Rn,ei,Ca,Pr,Ll,Dl]),S=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,E=null,v=[],M=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,F=!1,N=null,B=null,A=null,b=null;this._outputColorSpace=qt;let L=0,R=0,U=null,P=-1,z=null,X=new Pt,le=new Pt,fe=null,K=new Je(0),ce=0,we=t.width,ke=t.height,ve=1,ze=null,lt=null,Ue=new Pt(0,0,we,ke),$e=new Pt(0,0,we,ke),me=!1,G=new $i,Z=new sl,W=!1,j=!1,$=new yt,ge=new V,pe=new Pt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function Ge(){return U===null?ve:1}let H=n;function Te(C,q){return t.getContext(C,q)}let Le,Ae,ae,Xe,Me,Pe,D,_,Y,ee,J,ue,he,ne,ie,de,k,oe,se,_e,ye,be,Ye;try{let C={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",De,!1),H===null){let q="webgl2";if(H=Te(q,C),H===null)throw Te(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(C){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",De,!1),et("WebGLRenderer: "+C.message),C}function st(){Le=new Um(H),Le.init(),ye=new v4(H,Le),Ae=new Tm(H,Le,e,ye),ae=new g4(H,Le),Ae.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),B=H.createFramebuffer(),A=H.createFramebuffer(),b=H.createFramebuffer(),Xe=new km(H),Me=new n4,Pe=new x4(H,Le,ae,Me,Ae,ye,Xe),D=new Fm(I),_=new G2(H),be=new bm(H,_),Y=new Bm(H,_,Xe,be),ee=new Gm(H,Y,_,be,Xe),oe=new zm(H,Ae,Pe),ie=new Am(Me),J=new t4(I,D,Le,Ae,be,ie),ue=new M4(I,Me),he=new r4,ne=new c4(Le),k=new Mm(I,D,ae,ee,g,f),de=new m4(I,ee,Ae),Ye=new b4(H,Xe,Ae,ae),se=new wm(H,Le,Xe),_e=new Om(H,Le,Xe),Xe.programs=J.programs,I.capabilities=Ae,I.extensions=Le,I.properties=Me,I.renderLists=he,I.shadowMap=de,I.state=ae,I.info=Xe}x!==Rn&&(O=new Vm(x,t.width,t.height,o,r,a));let Se=new uc(I,H);this.xr=Se,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=Le.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Le.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(C){C!==void 0&&(ve=C,this.setSize(we,ke,!1))},this.getSize=function(C){return C.set(we,ke)},this.setSize=function(C,q,re=!0){if(Se.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}we=C,ke=q,t.width=Math.floor(C*ve),t.height=Math.floor(q*ve),re===!0&&(t.style.width=C+"px",t.style.height=q+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(we*ve,ke*ve).floor()},this.setDrawingBufferSize=function(C,q,re){we=C,ke=q,ve=re,t.width=Math.floor(C*re),t.height=Math.floor(q*re),this.setViewport(0,0,C,q)},this.setEffects=function(C){if(x===Rn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let q=0;q<C.length;q++)if(C[q].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(X)},this.getViewport=function(C){return C.copy(Ue)},this.setViewport=function(C,q,re,Q){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,q,re,Q),ae.viewport(X.copy(Ue).multiplyScalar(Ge()).round())},this.getScissor=function(C){return C.copy($e)},this.setScissor=function(C,q,re,Q){C.isVector4?$e.set(C.x,C.y,C.z,C.w):$e.set(C,q,re,Q),ae.scissor(le.copy($e).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(C){ae.setScissorTest(me=C)},this.setOpaqueSort=function(C){ze=C},this.setTransparentSort=function(C){lt=C},this.getClearColor=function(C){return C.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,re=!0){let Q=0;if(C){let te=!1;if(U!==null){let Ee=U.texture.format;te=m.has(Ee)}if(te){let Ee=U.texture.type,He=p.has(Ee),Ce=k.getClearColor(),Fe=k.getClearAlpha(),qe=Ce.r,it=Ce.g,ut=Ce.b;He?(S[0]=qe,S[1]=it,S[2]=ut,S[3]=Fe,H.clearBufferuiv(H.COLOR,0,S)):(w[0]=qe,w[1]=it,w[2]=ut,w[3]=Fe,H.clearBufferiv(H.COLOR,0,w))}else Q|=H.COLOR_BUFFER_BIT}q&&(Q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(Q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&H.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",De,!1),k.dispose(),he.dispose(),ne.dispose(),Pe.dispose(),Me.dispose(),D.dispose(),ee.dispose(),Y.dispose(),be.dispose(),Ye.dispose(),J.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",jc),Se.removeEventListener("sessionend",Qc),mr.stop()};function Ze(C){C.preventDefault(),as("WebGLRenderer: Context Lost."),F=!0}function at(){as("WebGLRenderer: Context Restored."),F=!1;let C=Xe.autoReset,q=de.enabled,re=de.autoUpdate,Q=de.needsUpdate,te=de.type;st(),Xe.autoReset=C,de.enabled=q,de.autoUpdate=re,de.needsUpdate=Q,de.type=te}function De(C){et("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function wt(C){let q=C.target;q.removeEventListener("dispose",wt),an(q)}function an(C){Hi(C),Me.remove(C)}function Hi(C){let q=Me.get(C).programs;q!==void 0&&(q.forEach(function(re){J.releaseProgram(re)}),C.isShaderMaterial&&J.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,re,Q,te,Ee){q===null&&(q=Ie);let He=te.isMesh&&te.matrixWorld.determinantAffine()<0,Ce=wh(C,q,re,Q,te);ae.setMaterial(Q,He);let Fe=re.index,qe=1;if(Q.wireframe===!0){if(Fe=Y.getWireframeAttribute(re),Fe===void 0)return;qe=2}let it=re.drawRange,ut=re.attributes.position,Ve=it.start*qe,dt=(it.start+it.count)*qe;Ee!==null&&(Ve=Math.max(Ve,Ee.start*qe),dt=Math.min(dt,(Ee.start+Ee.count)*qe)),Fe!==null?(Ve=Math.max(Ve,0),dt=Math.min(dt,Fe.count)):ut!=null&&(Ve=Math.max(Ve,0),dt=Math.min(dt,ut.count));let jt=dt-Ve;if(jt<0||jt===1/0)return;be.setup(te,Q,Ce,re,Fe);let Rt,Et=se;if(Fe!==null&&(Rt=_.get(Fe),Et=_e,Et.setIndex(Rt)),te.isMesh)Q.wireframe===!0?(ae.setLineWidth(Q.wireframeLinewidth*Ge()),Et.setMode(H.LINES)):Et.setMode(H.TRIANGLES);else if(te.isLine){let pn=Q.linewidth;pn===void 0&&(pn=1),ae.setLineWidth(pn*Ge()),te.isLineSegments?Et.setMode(H.LINES):te.isLineLoop?Et.setMode(H.LINE_LOOP):Et.setMode(H.LINE_STRIP)}else te.isPoints?Et.setMode(H.POINTS):te.isSprite&&Et.setMode(H.TRIANGLES);if(te.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Et.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let pn=te._multiDrawStarts,We=te._multiDrawCounts,Mn=te._multiDrawCount,vt=Fe?_.get(Fe).bytesPerElement:1,gr=Me.get(Q).currentProgram.getUniforms();for(let mn=0;mn<Mn;mn++)gr.setValue(H,"_gl_DrawID",mn),Et.render(pn[mn]/vt,We[mn])}else if(te.isInstancedMesh)Et.renderInstances(Ve,jt,te.count);else if(re.isInstancedBufferGeometry){let pn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,We=Math.min(re.instanceCount,pn);Et.renderInstances(Ve,jt,We)}else Et.render(Ve,jt)};function $c(C,q,re,Q){N!==null&&C.isNodeMaterial&&N.setObject(Q,C),W===!0&&ie.setState(C,re,!1),C.transparent===!0&&C.side===Ft&&C.forceSinglePass===!1?(C.side=Zt,C.needsUpdate=!0,Ga(C,q,Q),C.side=rr,C.needsUpdate=!0,Ga(C,q,Q),C.side=Ft):Ga(C,q,Q)}this.compile=function(C,q,re=null){re===null&&(re=C),N!==null&&N.renderStart(C,q,re),E=ne.get(re),E.init(q),M.push(E),re.traverseVisible(function(te){te.isLight&&te.layers.test(q.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),C!==re&&C.traverseVisible(function(te){te.isLight&&te.layers.test(q.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),j=this.localClippingEnabled,W=ie.init(this.clippingPlanes,j),W===!0&&ie.setGlobalState(this.clippingPlanes,q),N!==null&&de.render(E.state.shadowsArray,re,q);let Q=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ee=te.material;if(Ee)if(Array.isArray(Ee))for(let He=0;He<Ee.length;He++){let Ce=Ee[He];$c(Ce,re,q,te),Q.add(Ce)}else $c(Ee,re,q,te),Q.add(Ee)}),E=M.pop(),N!==null&&N.renderEnd(),Q},this.compileAsync=function(C,q,re=null){let Q=this.compile(C,q,re);return new Promise(te=>{function Ee(){if(Q.forEach(function(He){let Fe=Me.get(He).currentProgram;(Fe===void 0||Fe.isReady())&&Q.delete(He)}),Q.size===0){te(C);return}setTimeout(Ee,10)}Le.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let O1=null;function Mh(C){O1&&O1(C)}function jc(){mr.stop()}function Qc(){mr.start()}let mr=new cd;mr.setAnimationLoop(Mh),typeof self<"u"&&mr.setContext(self),this.setAnimationLoop=function(C){O1=C,Se.setAnimationLoop(C),C===null?mr.stop():mr.start()},Se.addEventListener("sessionstart",jc),Se.addEventListener("sessionend",Qc),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;N!==null&&N.renderStart(C,q);let re=Se.enabled===!0&&Se.isPresenting===!0,Q=O!==null&&(U===null||re)&&O.begin(I,U);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(q),q=Se.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,q,U),E=ne.get(C,M.length),E.init(q),E.state.textureUnits=Pe.getTextureUnits(),M.push(E),$.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Z.setFromArrayCamera(q):G.setFromProjectionMatrix($,Wn,q.reversedDepth),j=this.localClippingEnabled,W=ie.init(this.clippingPlanes,j),T=he.get(C,v.length),T.init(),v.push(T),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let He=I.xr.getDepthSensingMesh();He!==null&&k1(He,q,-1/0,I.sortObjects)}k1(C,q,0,I.sortObjects),T.finish(),N!==null&&N.updateLights(E.state.lightsArray),I.sortObjects===!0&&T.sort(ze,lt),Oe=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Oe&&k.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),W===!0&&ie.beginShadows();let te=E.state.shadowsArray;if(de.render(te,C,q),W===!0&&ie.endShadows(),(Q&&O.hasRenderPass())===!1){let He=T.opaque,Ce=T.transmissive;if(E.setupLights(),q.isArrayCamera){let Fe=q.cameras;if(Ce.length>0)for(let qe=0,it=Fe.length;qe<it;qe++){let ut=Fe[qe];tu(He,Ce,C,ut)}Oe&&k.render(C);for(let qe=0,it=Fe.length;qe<it;qe++){let ut=Fe[qe];eu(T,C,ut,ut.viewport)}}else Ce.length>0&&tu(He,Ce,C,q),Oe&&k.render(C),eu(T,C,q)}U!==null&&R===0&&(Pe.updateMultisampleRenderTarget(U),Pe.updateRenderTargetMipmap(U)),Q&&O.end(I),C.isScene===!0&&C.onAfterRender(I,C,q),be.resetDefaultState(),P=-1,z=null,M.pop(),M.length>0?(E=M[M.length-1],Pe.setTextureUnits(E.state.textureUnits),W===!0&&ie.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,N!==null&&N.renderEnd()};function k1(C,q,re,Q){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)re=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){let He=q.isArrayCamera?Z:G;if(!C.frustumCulled||C.intersectsFrustum(He)){Q&&pe.setFromMatrixPosition(C.matrixWorld).applyMatrix4($);let Ce=ee.update(C),Fe=C.material;Fe.visible&&T.push(C,Ce,Fe,re,pe.z,null,q)}}else if(C.isMesh||C.isLine||C.isPoints){let He=q.isArrayCamera?Z:G;if(!C.frustumCulled||C.intersectsFrustum(He)){let Ce=ee.update(C),Fe=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),pe.copy(C.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),pe.copy(Ce.boundingSphere.center)),pe.applyMatrix4(C.matrixWorld).applyMatrix4($)),Array.isArray(Fe)){let qe=Ce.groups;for(let it=0,ut=qe.length;it<ut;it++){let Ve=qe[it],dt=Fe[Ve.materialIndex];dt&&dt.visible&&T.push(C,Ce,dt,re,pe.z,Ve,q)}}else Fe.visible&&T.push(C,Ce,Fe,re,pe.z,null,q)}}}let Ee=C.children;for(let He=0,Ce=Ee.length;He<Ce;He++)k1(Ee[He],q,re,Q)}function eu(C,q,re,Q){let{opaque:te,transmissive:Ee,transparent:He}=C;E.setupLightsView(re),W===!0&&ie.setGlobalState(I.clippingPlanes,re),Q&&ae.viewport(X.copy(Q)),te.length>0&&oo(te,q,re),Ee.length>0&&oo(Ee,q,re),He.length>0&&oo(He,q,re),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function tu(C,q,re,Q){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){let Ve=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new Ht(1,1,{generateMipmaps:!0,type:Ve?ti:Rn,minFilter:Di,samples:Math.max(4,Ae.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Ee=E.state.transmissionRenderTarget[Q.id],He=Q.viewport||X;Ee.setSize(He.z*I.transmissionResolutionScale,He.w*I.transmissionResolutionScale);let Ce=I.getRenderTarget(),Fe=I.getActiveCubeFace(),qe=I.getActiveMipmapLevel();I.setRenderTarget(Ee),I.getClearColor(K),ce=I.getClearAlpha(),ce<1&&I.setClearColor(16777215,.5),I.clear(),Oe&&k.render(re);let it=I.toneMapping;I.toneMapping=mi;let ut=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),W===!0&&ie.setGlobalState(I.clippingPlanes,Q),oo(C,re,Q),Pe.updateMultisampleRenderTarget(Ee),Pe.updateRenderTargetMipmap(Ee),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let dt=0,jt=q.length;dt<jt;dt++){let Rt=q[dt],{object:Et,geometry:pn,material:We,group:Mn}=Rt;if(We.side===Ft&&Et.layers.test(Q.layers)){let vt=We.side;We.side=Zt,We.needsUpdate=!0,nu(Et,re,Q,pn,We,Mn),We.side=vt,We.needsUpdate=!0,Ve=!0}}Ve===!0&&(Pe.updateMultisampleRenderTarget(Ee),Pe.updateRenderTargetMipmap(Ee))}I.setRenderTarget(Ce,Fe,qe),I.setClearColor(K,ce),ut!==void 0&&(Q.viewport=ut),I.toneMapping=it}function oo(C,q,re){let Q=q.isScene===!0?q.overrideMaterial:null;for(let te=0,Ee=C.length;te<Ee;te++){let He=C[te],{object:Ce,geometry:Fe,group:qe}=He,it=He.material;it.allowOverride===!0&&Q!==null&&(it=Q),Ce.layers.test(re.layers)&&nu(Ce,q,re,Fe,it,qe)}}function nu(C,q,re,Q,te,Ee){N!==null&&te.isNodeMaterial&&N.setObject(C,te),C.onBeforeRender(I,q,re,Q,te,Ee),C.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(I,q,re,Q,C,Ee),te.transparent===!0&&te.side===Ft&&te.forceSinglePass===!1?(te.side=Zt,te.needsUpdate=!0,I.renderBufferDirect(re,q,Q,te,C,Ee),te.side=rr,te.needsUpdate=!0,I.renderBufferDirect(re,q,Q,te,C,Ee),te.side=Ft):I.renderBufferDirect(re,q,Q,te,C,Ee),C.onAfterRender(I,q,re,Q,te,Ee)}function iu(C){let q=0;for(let re of C)re.texture!==null&&q++;return q}function Ga(C,q,re){q.isScene!==!0&&(q=Ie);let Q=Me.get(C),te=E.state.lights,Ee=E.state.shadowsArray,He=te.state.version,Ce=J.getParameters(C,te.state,Ee,q,re,E.state.lightProbeGridArray),Fe=J.getProgramCacheKey(Ce),qe=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?q.environment:null,Q.fog=q.fog;let it=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=D.get(C.envMap||Q.environment,it),Q.envMapRotation=Q.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,qe===void 0&&(C.addEventListener("dispose",wt),qe=new Map,Q.programs=qe,Q.programVariants=new Map);let ut=qe.get(Fe);if(ut!==void 0){if(Q.currentProgram===ut&&Q.lightsStateVersion===He)return au(C,Ce),ut}else Ce.uniforms=J.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,re,Ce),C.onBeforeCompile(Ce,I),ut=J.acquireProgram(Ce,Fe),qe.set(Fe,ut),Q.uniforms=Ce.uniforms;let Ve=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ve.clippingPlanes=ie.uniform),au(C,Ce),Q.needsLights=Ah(C),Q.lightsStateVersion=He,Q.needsLights&&(Ve.ambientLightColor.value=te.state.ambient,Ve.lightProbe.value=te.state.probe,Ve.sunLights.value=te.state.sun,Ve.sunLightShadows.value=te.state.sunShadow,Ve.directionalLights.value=te.state.directional,Ve.directionalLightShadows.value=te.state.directionalShadow,Ve.spotLights.value=te.state.spot,Ve.spotLightShadows.value=te.state.spotShadow,Ve.rectAreaLights.value=te.state.rectArea,Ve.ltc_1.value=te.state.rectAreaLTC1,Ve.ltc_2.value=te.state.rectAreaLTC2,Ve.pointLights.value=te.state.point,Ve.pointLightShadows.value=te.state.pointShadow,Ve.hemisphereLights.value=te.state.hemi,Ve.sunShadowMatrix.value=te.state.sunShadowMatrix,Ve.sunShadowCascade.value=te.state.sunShadowCascade,Ve.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ve.spotLightMatrix.value=te.state.spotLightMatrix,Ve.spotLightMap.value=te.state.spotLightMap,Ve.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=iu(E.state.lightProbeGridArray),Q.currentProgram=ut,Q.uniformsList=null,ut}function bh(C,q,re,Q,te){let Ee=Me.get(C),He=Ee.currentProgram.id+","+Q+","+te,Ce=Ee.programVariants.get(He);return Ce===void 0?(Ce=Ga(C,q,re),Ee.programVariants.set(He,Ce)):(Ee.currentProgram=Ce,Ee.uniformsList=null,Ee.outputColorSpace=Q,Ee.toneMapping=te),Ce}function ru(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=Ra.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function au(C,q){let re=Me.get(C);re.outputColorSpace=q.outputColorSpace,re.batching=q.batching,re.batchingColor=q.batchingColor,re.instancing=q.instancing,re.instancingColor=q.instancingColor,re.instancingMorph=q.instancingMorph,re.skinning=q.skinning,re.morphTargets=q.morphTargets,re.morphNormals=q.morphNormals,re.morphColors=q.morphColors,re.morphTargetsCount=q.morphTargetsCount,re.numClippingPlanes=q.numClippingPlanes,re.numIntersection=q.numClipIntersection,re.vertexAlphas=q.vertexAlphas,re.vertexTangents=q.vertexTangents,re.toneMapping=q.toneMapping}function wh(C,q,re,Q,te){q.isScene!==!0&&(q=Ie),Pe.resetTextureUnits();let Ee=q.fog,He=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?q.environment:null,Ce=U===null?I.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ht.workingColorSpace,Fe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,qe=D.get(Q.envMap||He,Fe),it=Q.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ut=!!re.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ve=!!re.morphAttributes.position,dt=!!re.morphAttributes.normal,jt=!!re.morphAttributes.color,Rt=mi;Q.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Rt=I.toneMapping);let Et=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,pn=Et!==void 0?Et.length:0,We=Me.get(Q),Mn=E.state.lights;if(W===!0&&(j===!0||C!==z)){let Ot=C===z&&Q.id===P;ie.setState(Q,C,Ot)}let vt=!1,gr=!1;Q.version===We.__version?We.needsLights&&We.lightsStateVersion!==Mn.state.version||te.isBatchedMesh&&We.batching===!1||!te.isBatchedMesh&&We.batching===!0||te.isBatchedMesh&&We.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&We.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&We.instancing===!1||!te.isInstancedMesh&&We.instancing===!0||te.isSkinnedMesh&&We.skinning===!1||!te.isSkinnedMesh&&We.skinning===!0||te.isInstancedMesh&&We.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&We.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&We.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&We.instancingMorph===!1&&te.morphTexture!==null||We.envMap!==qe||Q.fog===!0&&We.fog!==Ee||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ie.numPlanes||We.numIntersection!==ie.numIntersection)||We.vertexAlphas!==it||We.vertexTangents!==ut||We.morphTargets!==Ve||We.morphNormals!==dt||We.morphColors!==jt||We.morphTargetsCount!==pn||We.numLightProbeGrids!==iu(E.state.lightProbeGridArray)?vt=!0:(We.outputColorSpace!==Ce||We.toneMapping!==Rt)&&(gr=!0):(vt=!0,We.__version=Q.version);let mn=We.currentProgram;(vt===!0||gr===!0)&&(mn=gr===!0?bh(Q,q,te,Ce,Rt):Ga(Q,q,te),N&&Q.isNodeMaterial&&N.onUpdateProgram(Q,mn,We));let lo=!1,Vi=!1,xr=!1,gt=mn.getUniforms(),cn=We.uniforms;if(ae.useProgram(mn.program)&&(lo=!0,Vi=!0,xr=!0),Q.id!==P&&(P=Q.id,Vi=!0),lo||z!==C){ae.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),gt.setValue(H,"projectionMatrix",C.projectionMatrix),gt.setValue(H,"viewMatrix",C.matrixWorldInverse);let sn=gt.map.cameraPosition;sn!==void 0&&sn.setValue(H,ge.setFromMatrixPosition(C.matrixWorld)),Ae.logarithmicDepthBuffer&&gt.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&gt.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),z!==C&&(z=C,Vi=!0,xr=!0)}if(We.needsLights&&(Mn.state.sunShadowMap.length>0&&gt.setValue(H,"sunShadowMap",Mn.state.sunShadowMap,Pe),Mn.state.directionalShadowMap.length>0&&gt.setValue(H,"directionalShadowMap",Mn.state.directionalShadowMap,Pe),Mn.state.spotShadowMap.length>0&&gt.setValue(H,"spotShadowMap",Mn.state.spotShadowMap,Pe),Mn.state.pointShadowMap.length>0&&gt.setValue(H,"pointShadowMap",Mn.state.pointShadowMap,Pe)),te.isSkinnedMesh){gt.setOptional(H,te,"bindMatrix"),gt.setOptional(H,te,"bindMatrixInverse");let Ot=te.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),gt.setValue(H,"boneTexture",Ot.boneTexture,Pe))}te.isBatchedMesh&&(gt.setOptional(H,te,"batchingTexture"),gt.setValue(H,"batchingTexture",te._matricesTexture,Pe),gt.setOptional(H,te,"batchingIdTexture"),gt.setValue(H,"batchingIdTexture",te._indirectTexture,Pe),gt.setOptional(H,te,"batchingColorTexture"),te._colorsTexture!==null&&gt.setValue(H,"batchingColorTexture",te._colorsTexture,Pe));let Jn=re.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&oe.update(te,re,mn),(Vi||We.receiveShadow!==te.receiveShadow)&&(We.receiveShadow=te.receiveShadow,gt.setValue(H,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&q.environment!==null&&(cn.envMapIntensity.value=q.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=T4()),Vi){if(gt.setValue(H,"toneMappingExposure",I.toneMappingExposure),We.needsLights&&Th(cn,xr),Ee&&Q.fog===!0&&ue.refreshFogUniforms(cn,Ee),ue.refreshMaterialUniforms(cn,Q,ve,ke,E.state.transmissionRenderTarget[C.id]),We.needsLights&&We.numLightProbeGrids>0){let Ot=y,sn=0;for(let Mi of E.state.lightProbeGridArray)Mi.texture!==null&&(Ot.textures[sn]=Mi.texture,Ot.min[sn]=Mi.boundingBox.min,Ot.max[sn]=Mi.boundingBox.max,Ot.resolution[sn]=Mi.resolution,sn++);for(let Mi in Ot)Ot[Mi].length=sn;cn.probesSH.value=Ot.textures,cn.probesMin.value=Ot.min,cn.probesMax.value=Ot.max,cn.probesResolution.value=Ot.resolution}Ra.upload(H,ru(We),cn,Pe)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ra.upload(H,ru(We),cn,Pe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&gt.setValue(H,"center",te.center),gt.setValue(H,"modelViewMatrix",te.modelViewMatrix),gt.setValue(H,"normalMatrix",te.normalMatrix),gt.setValue(H,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let Ot=Q.uniformsGroups;for(let sn=0,Mi=Ot.length;sn<Mi;sn++){let ou=Ot[sn];Ye.update(ou,mn),Ye.bind(ou,mn)}}return mn}function Th(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.sunLights.needsUpdate=q,C.sunLightShadows.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function Ah(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,q,re){let Q=Me.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Me.get(C.texture).__webglTexture=q,Me.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:re,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){let re=Me.get(C);re.__webglFramebuffer=q,re.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,re=0){U=C,L=q,R=re;let Q=null,te=!1,Ee=!1;if(C){let Ce=Me.get(C);if(Ce.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(H.FRAMEBUFFER,Ce.__webglFramebuffer),X.copy(C.viewport),le.copy(C.scissor),fe=C.scissorTest,ae.viewport(X),ae.scissor(le),ae.setScissorTest(fe),P=-1;return}else if(Ce.__webglFramebuffer===void 0)Pe.setupRenderTarget(C);else if(Ce.__hasExternalTextures)Pe.rebindTextures(C,Me.get(C.texture).__webglTexture,Me.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let it=C.depthTexture;if(Ce.__boundDepthTexture!==it){if(it!==null&&Me.has(it)&&(C.width!==it.image.width||C.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(C)}}let Fe=C.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ee=!0);let qe=Me.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qe[q])?Q=qe[q][re]:Q=qe[q],te=!0):C.samples>0&&Pe.useMultisampledRTT(C)===!1?Q=Me.get(C).__webglMultisampledFramebuffer:Array.isArray(qe)?Q=qe[re]:Q=qe,X.copy(C.viewport),le.copy(C.scissor),fe=C.scissorTest}else X.copy(Ue).multiplyScalar(ve).floor(),le.copy($e).multiplyScalar(ve).floor(),fe=me;if(re!==0&&(Q=B),ae.bindFramebuffer(H.FRAMEBUFFER,Q)&&ae.drawBuffers(C,Q),ae.viewport(X),ae.scissor(le),ae.setScissorTest(fe),te){let Ce=Me.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ce.__webglTexture,re)}else if(Ee){let Ce=q;for(let Fe=0;Fe<C.textures.length;Fe++){let qe=Me.get(C.textures[Fe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Fe,qe.__webglTexture,re,Ce)}}else if(C!==null&&re!==0){let Ce=Me.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ce.__webglTexture,re)}P=-1};function su(C){let q=Me.get(C);return(q.__readFormat!==C.format||q.__readType!==C.type)&&(q.__readFormat=C.format,q.__readType=C.type,q.__formatReadable=Ae.textureFormatReadable(C.format),q.__typeReadable=Ae.textureTypeReadable(C.type)),q}this.readRenderTargetPixels=function(C,q,re,Q,te,Ee,He,Ce=0){if(!(C&&C.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){ae.bindFramebuffer(H.FRAMEBUFFER,Fe);try{let qe=C.textures[Ce],it=qe.format,ut=qe.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let Ve=su(qe);if(Ve.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-Q&&re>=0&&re<=C.height-te&&H.readPixels(q,re,Q,te,ye.convert(it),ye.convert(ut),Ee)}finally{let qe=U!==null?Me.get(U).__webglFramebuffer:null;ae.bindFramebuffer(H.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(C,q,re,Q,te,Ee,He,Ce=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(q>=0&&q<=C.width-Q&&re>=0&&re<=C.height-te){ae.bindFramebuffer(H.FRAMEBUFFER,Fe);let qe=C.textures[Ce],it=qe.format,ut=qe.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let Ve=su(qe);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,dt),H.bufferData(H.PIXEL_PACK_BUFFER,Ee.byteLength,H.STREAM_READ),H.readPixels(q,re,Q,te,ye.convert(it),ye.convert(ut),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let jt=U!==null?Me.get(U).__webglFramebuffer:null;ae.bindFramebuffer(H.FRAMEBUFFER,jt);let Rt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await R0(H,Rt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,dt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ee),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(dt),H.deleteSync(Rt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,re=0){let Q=Math.pow(2,-re),te=Math.floor(C.image.width*Q),Ee=Math.floor(C.image.height*Q),He=q!==null?q.x:0,Ce=q!==null?q.y:0;Pe.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,re,0,0,He,Ce,te,Ee),ae.unbindTexture()},this.copyTextureToTexture=function(C,q,re=null,Q=null,te=0,Ee=0){let He,Ce,Fe,qe,it,ut,Ve,dt,jt,Rt=C.isCompressedTexture?C.mipmaps[Ee]:C.image;if(re!==null)He=re.max.x-re.min.x,Ce=re.max.y-re.min.y,Fe=re.isBox3?re.max.z-re.min.z:1,qe=re.min.x,it=re.min.y,ut=re.isBox3?re.min.z:0;else{let gt=Math.pow(2,-te);He=Math.floor(Rt.width*gt),Ce=Math.floor(Rt.height*gt),C.isDataArrayTexture?Fe=Rt.depth:C.isData3DTexture?Fe=Math.floor(Rt.depth*gt):Fe=1,qe=0,it=0,ut=0}Q!==null?(Ve=Q.x,dt=Q.y,jt=Q.z):(Ve=0,dt=0,jt=0);let Et=ye.convert(q.format),pn=ye.convert(q.type),We;q.isData3DTexture?(Pe.setTexture3D(q,0),We=H.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Pe.setTexture2DArray(q,0),We=H.TEXTURE_2D_ARRAY):(Pe.setTexture2D(q,0),We=H.TEXTURE_2D),ae.activeTexture(H.TEXTURE0),ae.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,q.flipY),ae.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),ae.pixelStorei(H.UNPACK_ALIGNMENT,q.unpackAlignment);let Mn=ae.getParameter(H.UNPACK_ROW_LENGTH),vt=ae.getParameter(H.UNPACK_IMAGE_HEIGHT),gr=ae.getParameter(H.UNPACK_SKIP_PIXELS),mn=ae.getParameter(H.UNPACK_SKIP_ROWS),lo=ae.getParameter(H.UNPACK_SKIP_IMAGES);ae.pixelStorei(H.UNPACK_ROW_LENGTH,Rt.width),ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Rt.height),ae.pixelStorei(H.UNPACK_SKIP_PIXELS,qe),ae.pixelStorei(H.UNPACK_SKIP_ROWS,it),ae.pixelStorei(H.UNPACK_SKIP_IMAGES,ut);let Vi=C.isDataArrayTexture||C.isData3DTexture,xr=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){let gt=Me.get(C),cn=Me.get(q),Jn=Me.get(gt.__renderTarget),Ot=Me.get(cn.__renderTarget);ae.bindFramebuffer(H.READ_FRAMEBUFFER,Jn.__webglFramebuffer),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let sn=0;sn<Fe;sn++)Vi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Me.get(C).__webglTexture,te,ut+sn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Me.get(q).__webglTexture,Ee,jt+sn)),H.blitFramebuffer(qe,it,qe+He,it+Ce,Ve,dt,Ve+He,dt+Ce,H.DEPTH_BUFFER_BIT,H.NEAREST);ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(te!==0||C.isRenderTargetTexture||Me.has(C)){let gt=Me.get(C),cn=Me.get(q);ae.bindFramebuffer(H.READ_FRAMEBUFFER,A),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,b);for(let Jn=0;Jn<Fe;Jn++)Vi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,gt.__webglTexture,te,ut+Jn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,gt.__webglTexture,te),xr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,cn.__webglTexture,Ee,jt+Jn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,cn.__webglTexture,Ee),te!==0?H.blitFramebuffer(qe,it,qe+He,it+Ce,Ve,dt,Ve+He,dt+Ce,H.COLOR_BUFFER_BIT,H.NEAREST):xr?H.copyTexSubImage3D(We,Ee,Ve,dt,jt+Jn,qe,it,He,Ce):H.copyTexSubImage2D(We,Ee,Ve,dt,qe,it,He,Ce);ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else xr?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(We,Ee,Ve,dt,jt,He,Ce,Fe,Et,pn,Rt.data):q.isCompressedArrayTexture?H.compressedTexSubImage3D(We,Ee,Ve,dt,jt,He,Ce,Fe,Et,Rt.data):H.texSubImage3D(We,Ee,Ve,dt,jt,He,Ce,Fe,Et,pn,Rt):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ee,Ve,dt,He,Ce,Et,pn,Rt.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ee,Ve,dt,Rt.width,Rt.height,Et,Rt.data):H.texSubImage2D(H.TEXTURE_2D,Ee,Ve,dt,He,Ce,Et,pn,Rt);ae.pixelStorei(H.UNPACK_ROW_LENGTH,Mn),ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,vt),ae.pixelStorei(H.UNPACK_SKIP_PIXELS,gr),ae.pixelStorei(H.UNPACK_SKIP_ROWS,mn),ae.pixelStorei(H.UNPACK_SKIP_IMAGES,lo),Ee===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&H.generateMipmap(We),ae.unbindTexture()},this.initRenderTarget=function(C){Me.get(C).__webglFramebuffer===void 0&&Pe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Pe.setTextureCube(C,0):C.isData3DTexture?Pe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Pe.setTexture2DArray(C,0):Pe.setTexture2D(C,0),ae.unbindTexture()},this.resetState=function(){L=0,R=0,U=null,ae.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function Sd(i,e,t){let n=new It,r=(A,b=.15,L=.46)=>new En({color:A,metalness:b,roughness:L});function a(A,b,L,R,U){let P=new tt(A,b);return P.position.set(L,R,U),n.add(P),P}let s=(A,b,L,R,U,P,z)=>a(new Vt(U,P,z),A,b,L,R),o=(A,b,L,R,U,P,z)=>{let X=a(new Lt(1,24,16),A,b,L,R);return X.scale.set(U,P,z),X},f=r(1385270,.68),l=r(527898),c=r(792358),u=r(12683598,.52);n.add(new On(13032703,7364686,1.15));for(let[A,b,L,R,U]of[[-3,3,-4,8765183,4],[3,2,1,16757371,.85],[-2,1,2,9747199,.56]]){let P=new Tn(R,U);P.position.set(A,b,L),n.add(P)}let d=(A,b=!1)=>new pt({uniforms:{t:i,dim:e,sweep:t},transparent:b,depthWrite:!b,vertexShader:"varying vec2 u;varying vec3 p;void main(){u=uv;p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 u;varying vec3 p;uniform float t,dim,sweep;
 float hash(vec2 p){return fract(sin(dot(p,vec2(41.7,263.1)))*17458.51);}
 float n(vec2 p){vec2 i=floor(p);vec2 f=smoothstep(0.,1.,fract(p));return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){`+A+"}"}),h=d(`float s=p.x+.14*n(p.xz*vec2(5.,90.));float a=.07+.15*n(p.xz*6.)+.23*n(p.xz*vec2(2.,60.));
 vec3 b=vec3(.016,.034,.071)+(vec3(.15,.34,.62)*(.65+exp(-abs(s+.7)*3.)+n(vec2(s*3.,.1)))+vec3(.86,.31,.09)*exp(-abs(s+2.33)*5.))*a*exp(-.51*(p.z+4.7));
 vec2 seam=abs(fract(p.xz*vec2(.64,1.4))-.5);gl_FragColor=vec4(b*(1.-dim*.52)*(.72+.28*smoothstep(.001,.006,min(seam.x,seam.y))),1.);`);a(new At(20,7),h,0,0,-1.2).rotation.x=-Math.PI/2,s(f,0,.042,-4.7,20,.084,.09);for(let A of[-2.87,2.87])s(f,A,2.55,-4.7,.022,5,.034),s(l,A,2.55,-4.678,.016,5,.006);let g=n.children.length;for(let A of[-3.18,-2.41]){for(let b of[-1,1])for(let L of[-1,1])s(f,A+.31*b,.11,-3.6+.29*L,.03,.22,.03);s(c,A,.27,-3.6,.75,.19,.7),s(c,A,.5,-3.29,.75,.53,.15).rotation.x=.18}o(l,-2.38,.705,-3.64,.207,.36,.145).rotation.x=-.21,o(l,-2.38,1.076,-3.695,.098,.13,.107),o(l,-2.38,1.132,-3.69,.111,.091,.112);for(let A of[-2.5,-2.26])o(c,A,.62,-3.77,.081,.24,.084).rotation.x=.67,o(l,A,.446,-3.91,.091,.09,.295),o(l,A,.246,-4.19,.068,.245,.071).rotation.x=.23,o(l,A,.062,-4.306,.079,.06,.144);let x=new zt;n.children.slice(g).forEach(A=>x.add(A)),n.add(x),x.scale.set(.64,.65,.69),x.position.set(-1.31,.012,-1.78),c.roughness=.99,c.color.setHex(462360),c.metalness=0;let m=d(`vec2 a=p.xz*vec2(5.,52.);a.y+=sin(a.x*1.6)+2.*n(p.xz*5.);float g=.25*n(a)+.35*n(a*4.)+.14*n(a*13.)+.25*n(a*.24);
 vec3 b=vec3(.041,.026,.028)+vec3(.17,.098,.06)*g+vec3(.045,.112,.214)*exp(-abs(p.x-.17)*5.)+vec3(.026,.063,.132)*exp(-abs(p.x-.7)*10.);
 b*=1.-.74*exp(-length((p.xz-vec2(.65,-1.134))*vec2(7.,14.)));b*=1.-dim*.42;b+=vec3(.045,.15,.26)*sweep*exp(-abs(p.x-.68+.19*p.z)*9.);gl_FragColor=vec4(b,1.);`);a(new Nt(.98,.98,.064,160),[l,m,l],.81,.718,-.554),a(new Nt(.981,.981,.004,160,1,!0),u,.81,.749,-.554);let p=n.children.length,S=r(1188150,.28),w=r(1055017,.4),y=(A,b,L,R,U)=>a(new Nt(L,R,b,96),U,.65,.752+A,-1.13);y(.109,.218,.083,.063,S);for(let A of[.025,.038])y(A,.004,.064+A*.092,.064+A*.092,u);y(.213,.012,.09,.09,w),y(.228,.021,.078,.085,w),y(.241,.007,.08,.08,w);let T=[[-.027,.005],[.028,.018],[-.002,-.02],[-.009,-.005],[-.027,.005],[-.009,-.005],[.028,.018],[-.008,-.016],[-.009,-.005]].map(([A,b])=>new V(.65+A*.866-.5*(.075+b*.09),.867+b,-1.13+A*.5+.866*(.075+b*.09)));n.add(new ji(new ft().setFromPoints(T),new Ii({color:14593646})));let E=d("float y=u.y;float x=u.x-.5;float o=0.;for(int i=0;i<4;i++){float k=float(i);float w=x+.09*sin(y*9.-t*1.4+k*.83)+.08*sin(y*14.-t*.84+k*.45)+.035*(k-1.5);o+=exp(-w*w*145.)*.164*(.6+.4*sin(11.*y-1.61*t+k));}gl_FragColor=vec4(.65,.8,1.,o*(1.-y)*smoothstep(0.,.13,y));",!0);a(new At(.196,.238),E,.65,1.112,-1.13).rotation.y=-.51;let v=new zt;n.children.slice(p).forEach(A=>v.add(A)),n.add(v),v.scale.setScalar(.87),v.position.set(.193,.098,-.349);let M=document.createElement("canvas");M.width=1024,M.height=386;let O=M.getContext("2d");O.fillStyle="#c4bcb1",O.fillRect(0,0,1024,386),O.fillStyle="#1d3450",O.fillRect(0,0,1024,67),O.fillStyle="#eeeeee",O.font="30px sans-serif",O.fillText("\u2708    BOARDING PASS                          18 : 30",34,45),O.fillStyle="#1b2531",O.font="bold 106px sans-serif",O.fillText("SHE  \u2192  PVG",32,209),O.font="30px sans-serif",O.fillText("SHENYANG                    SHANGHAI",42,271),O.fillText("GATE  08                           SEAT  12A",42,339);for(let A=0;A<52;A++)O.fillRect(783+A*4,97,1+A*A%5*.6,233);let I=new en(M);I.colorSpace=qt,I.anisotropy=8;let F=a(new At(.304,.114),new un({map:I,color:9542830}),.441,.755,-1.267);F.rotation.x=-Math.PI/2,F.rotateZ(.27);let N=n.children.filter(A=>A.isLight).map(A=>[A,A.intensity]),B=new Tr(8310015,0,.74,2);return n.add(B),n.userData.light=A=>{N.forEach(([b,L],R)=>b.intensity=L*(1-e.value*[.52,.36,.87,.56][R])),B.position.set(.34+.62*A,1.11,-1.09),B.intensity=.095*t.value},n}var Md=`uniform sampler2D nightTex,cloudTex,heightTex,atlas;
uniform float dim,arc,beacon,elapsed,focus;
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
  col+=dim*vec3(.5,.77,1.)*(meteor(sky,elapsed-1.7,.59)+.72*meteor(sky,elapsed-7.4,.11)+.64*meteor(sky,elapsed-12.,.42));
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
  vec3 nt=texture2D(nightTex,st,focus*2.4).rgb;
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
  float cloud=texture2D(cloudTex,cp,focus*1.8).r;
  float shadows=texture2D(cloudTex,cp+vec2(-.0015,.0002)).r;
  float cover=cloud*(.33+.68*smoothstep(6.,15.,length(deg-vec2(122.,39.))))*(1.-smoothstep(.35,.9,journey));
  vec3 mist=mix(vec3(.27,.39,.58)+daylight*.34,vec3(1.02,.59,.39),sun);
  col=mix(col*(1.-.27*shadows),mist*(.68+.36*cloud+.5*(cloud-shadows)),clamp(cover,0.,.94));
  col+=warmth*edgeLight*cloud*vec3(.26,.125,.036);
  col+=rim*(.64*exp(-hd*150.)+.23*exp(-hd*46.));
  col+=vec3(.78,.22,.043)*sunset*exp(-hd*8.)*.45;
  col+=vec3(.055,.11,.21)*exp(-hd*15.);
  col+=dim*rim*(.19*exp(-hd*69.)+.042*exp(-hd*9.));
  if(beacon>0.){
    vec2 v=(deg-vec2(122.57143,40.91892))*vec2(.756,1.);
    float h=clamp(1.+v.x/11.,0.,1.);
    float err=v.y+4.9*(1.-h)-2.6*sin(h*3.14159);
    float dist=length(vec2(v.x-11.*(h-1.),err));
    float aa=max(.012,fwidth(err)*.55);
    float stroke=1.-smoothstep(.0,aa*1.7,dist);
    float tail=smoothstep(0.,.32,h)*(1.-smoothstep(arc,arc+.009,h));
    float pulse=.5+.5*cos(elapsed*2.45);
    float r=length(v),head=length(vec2(v.x+11.*(1.-arc),err));
    vec3 blue=vec3(.25,.69,1.);
    col+=beacon*(blue*tail*(.84+.16*cos(h*7.-elapsed*2.1))*(.76*stroke+.32*exp(-dist*8.))+
      vec3(.69,.92,1.)*smoothstep(.02,.19,arc)*(.96*exp(-head*16.)+.36*exp(-head*3.))+
      blue*((.49+.24*pulse)*exp(-r*3.9)+.92*exp(-r*22.)+.46*exp(-abs(r-.18-.045*pulse)*29.)));
  }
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
`;function dc(i,e=!1){return i=(Math.floor(i)+86400)%86400,[Math.floor(i/3600),Math.floor(i/60)%60,i%60].slice(0,e?3:2).map(t=>String(t).padStart(2,"0")).join(":")}function Ia(){return{day:.075,gold:.47,phase:3}}var C4={nightTex:"night.webp?v=12",cloudTex:"cloud.webp?v=12",heightTex:"relief.webp?v=12"},E4;async function R4(){return E4??=Promise.all(Object.entries(C4).map(async([i,e])=>{for(let t=0;;t++)try{let n=(await new wr().loadAsync(e)).image;return await n.decode?.(),[i,n]}catch(n){if(t===2)throw n}}))}function hc(i,e,t,n){let r=window.bootDusk||window.dusk122(i);window.bootDusk=null;let a=document.documentElement,s=document.createElement("div"),o=me=>s.querySelector(me);s.id="lounge10",s.innerHTML='<canvas></canvas><div class="depart"><button id="hush" aria-label="\u73AF\u5883\u58F0" aria-pressed="false">\u25CC</button><button id="hGo" disabled>\xB7\xB7\xB7</button></div><div id="hTime"><span>18:30</span><small>'+(i?"BEIJING TIME":"\u5317\u4EAC\u65F6\u95F4")+'</small></div><button id="jump" hidden>'+(i?"Skip":"\u8DF3\u8FC7")+" \u2197</button>",document.body.inert=!0,document.documentElement.append(s);let f=o("canvas"),l=o("#hGo"),c=o("#jump"),u=document.createElement("canvas"),d=new Xn({canvas:f,antialias:!0,powerPreference:"high-performance"}),h,g,x=!0,m=!1,p=0,S=o("#hush");S.title=i?"Hall ambience":"\u5927\u5385\u73AF\u5883\u58F0";function w(){if(!h){h=new AudioContext;let me=h.createBuffer(2,h.sampleRate*7,h.sampleRate);for(let W=0;W<2;W++){let j=me.getChannelData(W),$=0;for(let ge=0;ge<j.length;ge++)$=.97*$+.03*(2*Math.random()-1),j[ge]=$*Math.min(1,ge/1500,(j.length-ge)/1500)}let G=h.createBufferSource(),Z=h.createBiquadFilter();Z.frequency.value=480,G.buffer=me,G.loop=!0,g=h.createGain(),g.gain.value=0,G.connect(Z).connect(g).connect(h.destination),G.start()}h.resume(),x=!x,g.gain.setTargetAtTime(x?0:.115,h.currentTime,.22),S.setAttribute("aria-pressed",String(!x)),S.textContent=x?"\u25CC":"\u224B"}S.onclick=w,d.autoClear=!1;let y={},T=(me,G)=>y[me]?y[me].value=G:y[me]={value:G};for(let me of["time","angle","journey","lines","settle","aspect","eye","forwardDir","rightDir","skyUp"])T(me,0);for(let me of["dim","sweep","arc","beacon","elapsed","focus"])T(me,0);let E=Sd(y.time,y.dim,y.sweep),v=new Bt(48,1,.01,30),M=new wn,O=new It;O.add(new tt(new At(2,2),new pt({uniforms:y,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Md})));let I,F,N=null,B,A=-1;function b(){let me=f.clientWidth,G=f.clientHeight,Z=Math.min(2,devicePixelRatio,2560/me,1600/G);I=Math.round(me*Z),F=Math.round(G*Z),d.setSize(I,F,!1),v.aspect=I/F,v.updateProjectionMatrix(),T("aspect",I/F),K&&(e(),y.atlas.value.needsUpdate=!0),A=-1}let L=Math.PI/180,R=(me,G)=>new V(Math.cos(G)*Math.sin(me),Math.sin(G),Math.cos(G)*Math.cos(me)),U=me=>Math.min(1,Math.max(0,me)),P=(me,G,Z)=>{let W=U((me-G)/(Z-G));return W*W*(3-2*W)};u.width=u.height=1;let z=new en(u);z.generateMipmaps=!1,z.minFilter=ln,T("atlas",z);function X(me,G){let{day:W,gold:j}=Ia(66660),$=P(G,.05,1.6);T("east",66660%86400<43200?1:-1),T("daylight",W*$),T("warmth",j*$),G>6.8&&(a.classList.contains("landing")||a.classList.add("landing"),s.style.opacity=1-P(G,7.18,8))}function le(me,G,Z){let W=r.age(Z),j=1-P(G,0,1.65),$=P(me,.18,1.32),ge=$*P(Math.max(0,W-G),.06,1.22)*(1-P(W,1.22,2.97))*(1-P(G,0,.72)),pe=P(W,.32,3.3),Ie=(1-Math.exp(-W*.32))**2,Oe=P(W,.1,2.8);T("elapsed",W),T("focus",ge),T("dim",pe*j),T("sweep",Math.sin(Math.PI*Oe)*j);let Ge=P(G,0,.82),H=P(W,2.48,5.34);T("arc",H+(1-H)*Ge),T("beacon",Math.max(P(W,1.64,2.72),P(G,0,.36))*(1-P(G,.25,1.65))),E.userData.light(Oe);let Te=-.047*ge;v.rotation.x=Te;let Le=$*(.155*Ie+.039*ge)*(1-P(G,0,1.35));X(me,G);let Ae=Math.max(0,G-.42*(1-Math.exp(-G/.42))),ae=1-(1-U(Ae/7.58))**2.22,Xe=1-(1-U(Ae/4.28))**2.28,Me=(120+2.57142857*ae)*L,Pe=(38.6+2.3189189*ae)*L,D=1+1580*(584/1580)**ae/6371,_=36.65*L*(1-ae),Y=Pe-Math.asin(D*Math.sin(_))+_,ee=R(Me,Y).multiplyScalar(D),J=R(Me,Pe).sub(ee).normalize(),ue=new V(Math.cos(Me),0,-Math.sin(Me)).applyAxisAngle(J,-.046*(1-ae));J.applyAxisAngle(ue,Te),T("eye",ee),T("forwardDir",J),T("skyUp",ue.clone().cross(J)),T("rightDir",ue),T("angle",Math.tan(24*L)),T("journey",ae),T("time",me),T("lines",P(G,4.55,7.45)),T("settle",P(G,4.85,7.45)),(G<8||A<8||location.hash==="#render")&&(d.clear(),d.render(O,M),Xe<.84&&(v.position.set(0,1.26+.29*Xe-.016*ge,-5.8*Xe-Le),d.clearDepth(),d.render(E,v))),A=G}function fe(){if(!m){m=!0,a.classList.remove("landing"),window.removeEventListener("resize",b),document.removeEventListener("visibilitychange",ze),window.removeEventListener("keydown",ve,!0),r.stop(),s.remove(),document.body.inert=!1,h?.close(),t();for(let me of[O,E])me.traverse(G=>{if(G.geometry?.dispose(),G.material)for(let Z of[G.material].flat())Z.map?.dispose(),Z.dispose()});Object.values(y).forEach(({value:me})=>{me?.isTexture&&me.dispose()}),d.dispose(),d.forceContextLoss()}}let K=!1,ce=window.early121||"";window.early121="";function we(me){if(!K){ce=me,r.begin(),l.disabled=!0,S.disabled=!0;return}me==="skip"?fe():ke()}function ke(){if(N===null){if(matchMedia("(prefers-reduced-motion: reduce)").matches){fe();return}r.begin(),N=performance.now(),r.launch(N),performance.mark("departure"),l.disabled=!0,S.disabled=!0,c.hidden=!1,g?.gain.setTargetAtTime(0,h.currentTime,.45)}}function ve(me){me.key==="Escape"?(me.stopPropagation(),we("skip")):!me.repeat&&["Enter"," "].includes(me.key)&&me.target!==S&&me.target!==c&&(me.preventDefault(),me.stopPropagation(),we("go"))}function ze(){if(document.hidden)p=performance.now(),h?.suspend();else if(p){let me=performance.now()-p;B+=me,N!==null&&(N+=me),p=0,h?.resume()}}function lt(me){if(m)return;let G=r.progress(me);if(G>=8){performance.mark("landed"),fe();return}le(N===null?(me-B)*.001:(N-B)*.001+G,G,me),requestAnimationFrame(lt)}let Ue=()=>new Promise(requestAnimationFrame);async function $e(){l.disabled=!1,l.onclick=()=>we("go"),c.onclick=fe,l.textContent=i?"Depart \u2197":"\u51FA \u53D1 \u2197",ce&&we(ce),window.removeEventListener("keydown",window.earlyKey121,!0),window.addEventListener("keydown",ve,!0);let me=document.getElementById("arrival");if(me&&(f.after(me,document.getElementById("sky122")),document.getElementById("boot")?.remove()),s.append(r.layer),ce){let W=r.age(performance.now());o(".depart").style.opacity=1-P(W,0,.38),W>=1.14&&(o("#hTime span").textContent="18:31"),W>=3.03&&(o("#hTime").style.opacity=0)}for(let[W,j]of await R4()){let $=new Gt(j);$.needsUpdate=!0,T(W,$),d.initTexture($)}if(b(),le(0,0,performance.now()),B=performance.now(),window.addEventListener("resize",b),document.addEventListener("visibilitychange",ze),s.classList.add("loaded"),performance.mark("hall-live"),requestAnimationFrame(lt),await Ue(),await Ue(),n&&await n(),m)return;if(!e())throw Error("Map not ready");let G=document.querySelector("#atlas canvas"),Z=new en(G);Z.generateMipmaps=!1,Z.minFilter=ln,T("atlas",Z),d.initTexture(Z),z.dispose(),await Ue(),e(),await Ue(),K=!0,s.dataset.ready="yes",performance.mark("map-ready"),ce&&we(ce)}$e().catch(me=>{console.error(me),r.stop(),window.removeEventListener("keydown",ve,!0),o(".depart").style.opacity=1,l.disabled=!1,l.textContent=i?"Retry":"\u91CD\u65B0\u52A0\u8F7D",l.onclick=()=>location.reload()})}var bd=[[{code:"G8069",stops:[["\u5927\u8FDE\u5317","Dalian North",1179,1179,0],["\u8425\u53E3\u4E1C","Yingkou East",1228,1230,537],["\u978D\u5C71\u897F","Anshan West",1250,1252,671],["\u8FBD\u9633","Liaoyang",1263,1265,743],["\u6C88\u9633\u5317","Shenyang North",1291,1291,980]],path:[[-11740,33125],[-11722,33113],[-11719,33112],[-11715,33110],[-11711,33108],[-11707,33106],[-11703,33105],[-11699,33104],[-11694,33102],[-11686,33100],[-11680,33098],[-11678,33098],[-11675,33097],[-11673,33096],[-11670,33095],[-11667,33094],[-11665,33093],[-11663,33092],[-11660,33091],[-11657,33090],[-11649,33086],[-11646,33084],[-11635,33078],[-11632,33077],[-11613,33068],[-11606,33064],[-11600,33061],[-11594,33058],[-11588,33055],[-11582,33050],[-11577,33046],[-11571,33040],[-11565,33035],[-11544,33012],[-11534,33001],[-11528,32994],[-11523,32987],[-11520,32980],[-11517,32974],[-11514,32969],[-11512,32964],[-11508,32950],[-11489,32885],[-11486,32871],[-11485,32864],[-11484,32857],[-11484,32848],[-11484,32832],[-11484,32805],[-11484,32746],[-11485,32717],[-11485,32673],[-11484,32664],[-11484,32656],[-11483,32645],[-11481,32638],[-11479,32631],[-11477,32624],[-11473,32615],[-11468,32608],[-11464,32602],[-11458,32595],[-11452,32588],[-11441,32580],[-11391,32545],[-11378,32535],[-11363,32524],[-11354,32516],[-11344,32507],[-11337,32500],[-11328,32491],[-11321,32482],[-11312,32470],[-11293,32445],[-11277,32425],[-11262,32406],[-11252,32395],[-11243,32385],[-11234,32376],[-11225,32368],[-11215,32360],[-11194,32342],[-11173,32325],[-11141,32298],[-11124,32283],[-11116,32276],[-11101,32261],[-11094,32254],[-11086,32245],[-11078,32235],[-11071,32226],[-11065,32218],[-11059,32209],[-11053,32199],[-11041,32178],[-11034,32163],[-11029,32152],[-11025,32141],[-11021,32129],[-11015,32112],[-11011,32095],[-11007,32078],[-11005,32062],[-11003,32043],[-11001,32022],[-11e3,32003],[-10997,31971],[-10995,31948],[-10992,31927],[-10989,31908],[-10985,31885],[-10980,31869],[-10975,31853],[-10969,31835],[-10964,31823],[-10959,31812],[-10953,31798],[-10947,31787],[-10941,31777],[-10935,31766],[-10931,31759],[-10915,31732],[-10885,31680],[-10863,31640],[-10846,31607],[-10825,31562],[-10812,31533],[-10799,31504],[-10784,31472],[-10769,31442],[-10752,31410],[-10738,31382],[-10723,31356],[-10703,31325],[-10686,31300],[-10669,31278],[-10657,31263],[-10650,31255],[-10642,31247],[-10631,31235],[-10618,31223],[-10601,31207],[-10580,31188],[-10564,31175],[-10550,31163],[-10537,31153],[-10520,31139],[-10507,31129],[-10493,31118],[-10462,31093],[-10447,31081],[-10432,31069],[-10401,31043],[-10391,31035],[-10365,31013],[-10354,31002],[-10343,30991],[-10331,30978],[-10318,30966],[-10307,30954],[-10296,30940],[-10290,30932],[-10273,30911],[-10263,30898],[-10253,30884],[-10246,30874],[-10240,30865],[-10232,30852],[-10214,30822],[-10198,30794],[-10187,30776],[-10163,30734],[-10156,30723],[-10143,30702],[-10127,30674],[-10115,30652],[-10102,30626],[-10091,30603],[-10082,30581],[-10073,30559],[-10069,30545],[-10066,30537],[-10061,30524],[-10047,30474],[-10040,30447],[-10035,30423],[-10031,30397],[-10029,30379],[-10026,30355],[-10024,30341],[-10023,30330],[-10022,30318],[-10022,30312],[-10021,30286],[-10021,30276],[-10021,30265],[-10022,30239],[-10022,30225],[-10023,30210],[-10024,30199],[-10025,30184],[-10026,30177],[-10028,30155],[-10037,30064],[-10042,30017],[-10046,29974],[-10048,29945],[-10048,29923],[-10048,29911],[-10048,29899],[-10046,29859],[-10042,29823],[-10042,29818],[-10040,29805],[-10038,29793],[-10035,29773],[-10029,29744],[-10021,29702],[-10020,29698],[-10018,29689],[-10006,29626],[-10002,29610],[-1e4,29597],[-9997,29585],[-9995,29576],[-9989,29547],[-9987,29533],[-9981,29504],[-9978,29489],[-9976,29475],[-9974,29463],[-9972,29450],[-9970,29437],[-9968,29421],[-9967,29404],[-9965,29387],[-9964,29371],[-9964,29351],[-9963,29328],[-9963,29310],[-9964,29293],[-9964,29276],[-9965,29260],[-9966,29246],[-9967,29227],[-9971,29196],[-9978,29134],[-9995,28988],[-9999,28955],[-10003,28924],[-10005,28906],[-10009,28873],[-10015,28823],[-10024,28746],[-10027,28722],[-10029,28694],[-10031,28657],[-10031,28633],[-10030,28617],[-10026,28535],[-10025,28487],[-10025,28460],[-10025,28431],[-10026,28404],[-10029,28367],[-10029,28363],[-10031,28347],[-10033,28328],[-10036,28306],[-10038,28292],[-10041,28276],[-10045,28256],[-10049,28240],[-10054,28215],[-10059,28195],[-10065,28165],[-10074,28122],[-10081,28092],[-10099,28007],[-10121,27907],[-10127,27871],[-10131,27848],[-10135,27821],[-10137,27802],[-10139,27783],[-10141,27743],[-10141,27725],[-10141,27712],[-10141,27687],[-10139,27656],[-10137,27625],[-10131,27583],[-10129,27569],[-10128,27564],[-10121,27521],[-10116,27486],[-10113,27464],[-10108,27432],[-10100,27384],[-10094,27344],[-10089,27311],[-10087,27298],[-10080,27257],[-10075,27224],[-10068,27184],[-10052,27089],[-10033,26973],[-10019,26909],[-10013,26886],[-10007,26864],[-9994,26822],[-9985,26792],[-9977,26765],[-9964,26722],[-9955,26693],[-9938,26635],[-9931,26614],[-9922,26583],[-9916,26564],[-9906,26531],[-9883,26457],[-9874,26428],[-9851,26352],[-9842,26320],[-9839,26309],[-9833,26283],[-9826,26250],[-9819,26203],[-9810,26119],[-9807,26098],[-9807,26095],[-9805,26072],[-9804,26063],[-9802,26042],[-9799,26018],[-9797,25998],[-9795,25977],[-9793,25955],[-9789,25920],[-9784,25874],[-9782,25838],[-9780,25806],[-9781,25764],[-9796,25511],[-9798,25355],[-9799,25238],[-9798,25129],[-9791,25053],[-9769,24952],[-9745,24867],[-9596,24369],[-9566,24273],[-9536,24201],[-9458,24024],[-9204,23453],[-9194,23427],[-9096,23209],[-9064,23136],[-9055,23117],[-9044,23092],[-8964,22909],[-8950,22869],[-8909,22751],[-8881,22672],[-8774,22366],[-8757,22315],[-8730,22244],[-8718,22215],[-8703,22179],[-8681,22127],[-8667,22093],[-8614,21964],[-8585,21892],[-8546,21794],[-8505,21703],[-8498,21688],[-8435,21581],[-8404,21525],[-8375,21466],[-8295,21271],[-8268,21221],[-8258,21203],[-8213,21135],[-8205,21123],[-8112,20986],[-8083,20944],[-8082,20943],[-8075,20932],[-7947,20746],[-7917,20699],[-7904,20676],[-7885,20639],[-7869,20607],[-7853,20574],[-7820,20504],[-7724,20300],[-7681,20210],[-7668,20183],[-7664,20174],[-7657,20160],[-7655,20156],[-7628,20098],[-7624,20089],[-7610,20060],[-7609,20059],[-7599,20039],[-7576,19988],[-7562,19960],[-7551,19939],[-7541,19922],[-7524,19895],[-7510,19874],[-7497,19856],[-7484,19840],[-7473,19827],[-7468,19821],[-7458,19810],[-7440,19791],[-7417,19768],[-7404,19756],[-7391,19745],[-7379,19735],[-7366,19725],[-7349,19712],[-7301,19676],[-7256,19642],[-7235,19626],[-7206,19600],[-7186,19579],[-7170,19562],[-7157,19548],[-7135,19521],[-7115,19494],[-7093,19462],[-7074,19432],[-7052,19397],[-7032,19365],[-7027,19357],[-7017,19343],[-7007,19329],[-6996,19315],[-6985,19302],[-6963,19276],[-6931,19241],[-6888,19194],[-6850,19149],[-6834,19127],[-6811,19096],[-6786,19060],[-6767,19033],[-6746,19003],[-6727,18976],[-6694,18928],[-6676,18901],[-6658,18869],[-6641,18837],[-6629,18812],[-6622,18797],[-6615,18782],[-6593,18733],[-6569,18681],[-6552,18645],[-6544,18628],[-6525,18583],[-6512,18551],[-6508,18540],[-6505,18527],[-6495,18498],[-6478,18450],[-6462,18404],[-6448,18367],[-6431,18328],[-6416,18296],[-6405,18275],[-6395,18254],[-6379,18222],[-6350,18163],[-6341,18146],[-6316,18095],[-6311,18084],[-6296,18053],[-6280,18020],[-6273,18006],[-6251,17961],[-6221,17900],[-6206,17870],[-6192,17839],[-6172,17800],[-6161,17776],[-6155,17765],[-6127,17707],[-6122,17698],[-6120,17694],[-6118,17691],[-6109,17673],[-6103,17661],[-6086,17624],[-6054,17558],[-6021,17493],[-5987,17433],[-5937,17352],[-5899,17287],[-5861,17222],[-5824,17163],[-5786,17113],[-5746,17065],[-5670,16974],[-5631,16927],[-5622,16917],[-5552,16838],[-5467,16736],[-5427,16687],[-5397,16646],[-5369,16603],[-5342,16555],[-5313,16502],[-5283,16448],[-5226,16344],[-5196,16287],[-5175,16246],[-5151,16194],[-5130,16140],[-5073,15984],[-5025,15852],[-5007,15806],[-4993,15772],[-4976,15734],[-4921,15613],[-4908,15581],[-4897,15550],[-4890,15526],[-4884,15503],[-4875,15469],[-4871,15449],[-4854,15358],[-4850,15335],[-4847,15320],[-4844,15278],[-4831,15237],[-4826,15210],[-4826,15206],[-4825,15199],[-4822,15185],[-4814,15144],[-4809,15117],[-4804,15093],[-4798,15068],[-4789,15039],[-4785,15026],[-4776,15e3],[-4773,14993],[-4760,14962],[-4745,14930],[-4733,14907],[-4717,14881],[-4708,14866],[-4522,14587],[-4503,14558],[-4490,14537],[-4477,14516],[-4461,14485],[-4450,14464],[-4438,14438],[-4423,14404],[-4215,13896],[-4081,13569],[-4059,13516],[-4045,13486],[-4036,13468],[-4025,13446],[-4017,13432],[-4012,13423],[-3998,13400],[-3984,13379],[-3959,13341],[-3595,12809],[-3586,12796],[-3561,12759],[-3505,12678],[-3490,12656],[-3475,12637],[-3460,12618],[-3446,12602],[-3430,12583],[-3412,12563],[-3395,12546],[-3378,12529],[-3363,12515],[-3346,12500],[-3329,12486],[-3309,12470],[-3178,12369],[-3155,12351],[-3132,12332],[-3112,12315],[-3091,12296],[-3073,12278],[-3054,12258],[-3037,12239],[-3016,12215],[-2999,12193],[-2981,12170],[-2960,12140],[-2938,12111],[-2936,12109],[-2882,12033],[-2866,12011],[-2862,12006],[-2613,11663],[-2500,11506],[-2459,11449],[-2423,11399],[-2379,11339],[-2342,11288],[-2294,11222],[-2225,11128],[-2208,11104],[-2181,11070],[-2166,11051],[-2141,11024],[-2116,10998],[-2095,10978],[-2064,10952],[-2025,10922],[-1978,10891],[-1920,10858],[-1859,10825],[-1811,10798],[-1776,10779],[-1734,10755],[-1703,10738],[-1677,10723],[-1660,10714],[-1631,10698],[-1586,10673],[-1556,10656],[-1495,10622],[-1419,10580],[-1407,10574],[-1378,10557],[-1367,10551],[-1344,10538],[-1317,10522],[-1300,10510],[-1283,10499],[-1265,10485],[-1246,10470],[-1228,10454],[-1218,10445],[-1196,10423],[-1164,10390],[-1155,10382],[-1105,10331],[-1080,10305],[-1034,10258],[-986,10208],[-963,10182],[-957,10175],[-948,10164],[-936,10149],[-928,10138],[-908,10110],[-895,10090],[-880,10067],[-849,10008],[-805,9905],[-801,9895],[-791,9872],[-786,9858],[-777,9836],[-774,9829],[-765,9808],[-756,9787],[-743,9756],[-740,9749],[-739,9746],[-726,9716],[-722,9706],[-714,9686],[-707,9668],[-699,9649],[-693,9634],[-688,9618],[-685,9610],[-682,9598],[-678,9586],[-676,9576],[-673,9565],[-670,9554],[-668,9544],[-661,9512],[-651,9461],[-646,9438],[-640,9410],[-633,9384],[-619,9336],[-602,9291],[-580,9245],[-553,9196],[-531,9162],[-509,9133],[-493,9113],[-477,9095],[-460,9076],[-436,9053],[-415,9034],[-386,9011],[-220,8878],[-180,8847],[-146,8823],[-102,8796],[-54,8771],[-15,8754],[27,8738],[85,8720],[113,8713],[287,8681],[320,8674],[347,8667],[401,8649],[437,8634],[519,8596],[626,8544],[641,8537],[645,8535],[708,8505],[743,8486],[769,8471],[781,8463],[795,8454],[809,8444],[825,8432],[969,8313],[1036,8258],[1101,8205],[1222,8106],[1268,8067],[1283,8054],[1292,8046],[1303,8038],[1320,8024],[1327,8018],[1344,8004],[1370,7997],[1378,7976],[1394,7962],[1400,7957],[1408,7951],[1446,7920],[1471,7899],[1509,7868],[1544,7839],[1552,7832],[1593,7799],[1640,7764],[1651,7756],[1675,7741],[1692,7731],[1715,7717],[1740,7703],[1804,7670],[1905,7618],[2066,7535],[2144,7495],[2200,7466],[2305,7411],[2342,7391],[2369,7376],[2391,7363],[2408,7352],[2463,7312],[2478,7300],[2501,7280],[2511,7271],[2536,7247],[2554,7228],[2576,7203],[2592,7183],[2608,7163],[2623,7142],[2635,7124],[2649,7103],[2663,7078],[2681,7047],[2701,7008],[2851,6727],[2858,6712],[2872,6681],[2886,6649],[2929,6537],[2947,6483],[2961,6427],[2972,6371],[2979,6317],[2983,6270],[3004,6072],[3016,5943],[3024,5889],[3026,5876],[3029,5863],[3034,5837],[3057,5730],[3087,5591],[3117,5451],[3155,5269],[3165,5222],[3177,5168],[3194,5088],[3213,4999],[3226,4939],[3244,4855],[3276,4707],[3284,4667],[3300,4592],[3310,4543],[3320,4498],[3324,4473],[3327,4452],[3329,4435],[3332,4401],[3333,4393],[3335,4358],[3337,4315],[3339,4255],[3342,4173],[3345,4108],[3348,4050],[3350,3989],[3351,3958],[3352,3937],[3354,3908],[3356,3869],[3357,3839],[3357,3832],[3358,3813],[3358,3802],[3359,3787],[3359,3778],[3365,3645],[3366,3625],[3367,3609],[3368,3595],[3368,3591],[3369,3550],[3371,3507],[3371,3481],[3371,3456],[3371,3442],[3367,3418],[3364,3399],[3358,3379],[3352,3361],[3346,3347],[3338,3330],[3328,3311],[3314,3291],[3308,3282],[3297,3266],[3231,3175],[3210,3146],[3198,3128],[3189,3111],[3184,3100],[3179,3089],[3175,3076],[3170,3061],[3166,3045],[3163,3028],[3108,2766],[3106,2754],[3105,2749],[3104,2745],[3103,2738],[3102,2734],[3102,2729],[3102,2725],[3101,2719],[3101,2712],[3101,2707],[3101,2703],[3102,2699],[3102,2695],[3103,2690],[3104,2685],[3104,2682],[3105,2678],[3106,2675],[3107,2672],[3108,2668],[3109,2664],[3110,2659],[3120,2631],[3122,2625],[3124,2620],[3170,2479],[3172,2471],[3174,2467],[3175,2465],[3177,2459],[3180,2455],[3181,2452],[3183,2448],[3192,2432],[3196,2426],[3200,2418],[3202,2415],[3211,2400],[3213,2395],[3214,2393],[3215,2391],[3216,2389],[3217,2387],[3218,2385],[3219,2382],[3220,2379],[3224,2370],[3234,2345],[3235,2341],[3237,2336],[3238,2334],[3239,2331],[3240,2329],[3256,2303],[3256,2302],[3265,2286],[3267,2284],[3268,2281],[3270,2279],[3271,2277],[3280,2266],[3288,2255],[3291,2251],[3292,2249],[3294,2246],[3296,2242],[3321,2198],[3336,2173],[3337,2171],[3338,2169],[3340,2166],[3341,2165],[3345,2160],[3348,2156],[3350,2153],[3353,2151],[3356,2148],[3360,2145],[3362,2143],[3374,2134],[3389,2123],[3393,2120],[3396,2117],[3400,2114],[3404,2112],[3407,2109],[3411,2107],[3413,2106],[3415,2105],[3418,2103],[3421,2102],[3426,2099],[3435,2094],[3439,2093],[3444,2091],[3448,2089],[3452,2087],[3456,2086],[3460,2084],[3462,2084],[3487,2076],[3492,2075],[3495,2074],[3503,2071],[3542,2059],[3546,2057],[3550,2055],[3551,2055],[3555,2053],[3563,2049],[3607,2029],[3607,2028]],src:["anshan-shenyang","dalian-anshan","dalian-liaoyang","dalian-yingkou","liaoyang-shenyang","yingkou-shenyang"]},{code:"G8102",stops:[["\u6C88\u9633","Shenyang",410,410,0],["\u8425\u53E3\u4E1C","Yingkou East",452,454,376],["\u5927\u8FDE\u5317","Dalian North",502,502,911]],path:[[3259,2304],[3261,2305],[3247,2330],[3245,2334],[3239,2347],[3237,2351],[3231,2363],[3231,2365],[3230,2367],[3220,2386],[3211,2400],[3202,2415],[3200,2418],[3196,2426],[3192,2432],[3183,2448],[3181,2452],[3180,2455],[3177,2459],[3175,2465],[3174,2467],[3172,2471],[3170,2479],[3124,2620],[3122,2625],[3120,2631],[3110,2659],[3109,2664],[3108,2668],[3107,2672],[3106,2675],[3105,2678],[3104,2682],[3104,2685],[3103,2690],[3102,2695],[3102,2699],[3101,2703],[3101,2707],[3101,2712],[3101,2719],[3102,2725],[3102,2729],[3102,2734],[3103,2738],[3104,2745],[3105,2749],[3106,2754],[3108,2766],[3163,3028],[3166,3045],[3170,3061],[3175,3076],[3179,3089],[3184,3100],[3189,3111],[3198,3128],[3210,3146],[3231,3175],[3297,3266],[3308,3282],[3314,3291],[3328,3311],[3338,3330],[3346,3347],[3352,3361],[3358,3379],[3364,3399],[3367,3418],[3371,3442],[3371,3456],[3371,3481],[3371,3507],[3369,3550],[3368,3591],[3368,3595],[3367,3609],[3366,3625],[3365,3645],[3359,3778],[3359,3787],[3358,3802],[3358,3813],[3357,3832],[3357,3839],[3356,3869],[3354,3908],[3352,3937],[3351,3958],[3350,3989],[3348,4050],[3345,4108],[3342,4173],[3339,4255],[3337,4315],[3335,4358],[3333,4393],[3332,4401],[3329,4435],[3327,4452],[3324,4473],[3320,4498],[3310,4543],[3300,4592],[3284,4667],[3276,4707],[3244,4855],[3226,4939],[3213,4999],[3194,5088],[3177,5168],[3165,5222],[3155,5269],[3117,5451],[3087,5591],[3057,5730],[3034,5837],[3029,5863],[3026,5876],[3024,5889],[3016,5943],[3004,6072],[2983,6270],[2979,6317],[2972,6371],[2961,6427],[2947,6483],[2929,6537],[2886,6649],[2872,6681],[2858,6712],[2851,6727],[2701,7008],[2681,7047],[2663,7078],[2649,7103],[2635,7124],[2623,7142],[2608,7163],[2592,7183],[2576,7203],[2554,7228],[2536,7247],[2511,7271],[2501,7280],[2478,7300],[2463,7312],[2408,7352],[2391,7363],[2369,7376],[2342,7391],[2305,7411],[2200,7466],[2144,7495],[2066,7535],[1905,7618],[1804,7670],[1740,7703],[1715,7717],[1692,7731],[1675,7741],[1651,7756],[1640,7764],[1593,7799],[1552,7832],[1544,7839],[1509,7868],[1471,7899],[1446,7920],[1436,7929],[1414,7946],[1397,7960],[1339,8008],[1325,8020],[1313,8030],[1302,8039],[1292,8047],[1283,8055],[1268,8067],[1222,8106],[1101,8205],[1036,8258],[969,8313],[825,8432],[809,8444],[795,8454],[781,8463],[769,8471],[743,8486],[708,8505],[645,8535],[641,8537],[626,8544],[519,8596],[437,8634],[401,8649],[347,8667],[320,8674],[287,8681],[113,8713],[85,8720],[27,8738],[-15,8754],[-54,8771],[-102,8796],[-146,8823],[-180,8847],[-220,8878],[-386,9011],[-415,9034],[-436,9053],[-460,9076],[-477,9095],[-493,9113],[-509,9133],[-531,9162],[-553,9196],[-580,9245],[-602,9291],[-619,9336],[-633,9384],[-640,9410],[-646,9438],[-651,9461],[-661,9512],[-668,9544],[-670,9554],[-673,9565],[-676,9576],[-678,9586],[-682,9598],[-685,9610],[-688,9618],[-693,9634],[-699,9649],[-707,9668],[-714,9686],[-722,9706],[-726,9716],[-739,9746],[-740,9749],[-743,9756],[-756,9787],[-774,9829],[-777,9836],[-786,9858],[-791,9872],[-801,9895],[-805,9905],[-849,10008],[-880,10067],[-895,10090],[-908,10110],[-928,10138],[-936,10149],[-948,10164],[-957,10175],[-963,10182],[-986,10208],[-1034,10258],[-1080,10305],[-1105,10331],[-1155,10382],[-1164,10390],[-1196,10423],[-1218,10445],[-1228,10454],[-1246,10470],[-1265,10485],[-1283,10499],[-1300,10510],[-1317,10522],[-1344,10538],[-1367,10551],[-1378,10557],[-1407,10574],[-1419,10580],[-1495,10622],[-1556,10656],[-1586,10673],[-1631,10698],[-1660,10714],[-1677,10723],[-1703,10738],[-1734,10755],[-1776,10779],[-1811,10798],[-1859,10825],[-1920,10858],[-1978,10891],[-2025,10922],[-2064,10952],[-2095,10978],[-2116,10998],[-2141,11024],[-2166,11051],[-2181,11070],[-2208,11104],[-2225,11128],[-2294,11222],[-2342,11288],[-2379,11339],[-2423,11399],[-2459,11449],[-2500,11506],[-2613,11663],[-2862,12006],[-2866,12011],[-2882,12033],[-2936,12109],[-2938,12111],[-2960,12140],[-2981,12170],[-2999,12193],[-3016,12215],[-3037,12239],[-3054,12258],[-3073,12278],[-3091,12296],[-3112,12315],[-3132,12332],[-3155,12351],[-3178,12369],[-3309,12470],[-3329,12486],[-3346,12500],[-3363,12515],[-3378,12529],[-3395,12546],[-3412,12563],[-3430,12583],[-3446,12602],[-3460,12618],[-3475,12637],[-3490,12656],[-3505,12678],[-3561,12759],[-3586,12796],[-3595,12809],[-3959,13341],[-3984,13379],[-3998,13400],[-4012,13423],[-4017,13432],[-4025,13446],[-4036,13468],[-4045,13486],[-4059,13516],[-4081,13569],[-4215,13896],[-4423,14404],[-4438,14438],[-4450,14464],[-4461,14485],[-4477,14516],[-4490,14537],[-4503,14558],[-4522,14587],[-4708,14866],[-4717,14881],[-4733,14907],[-4745,14930],[-4760,14962],[-4773,14993],[-4776,15e3],[-4785,15026],[-4789,15039],[-4798,15068],[-4804,15093],[-4809,15117],[-4814,15144],[-4822,15185],[-4825,15199],[-4826,15206],[-4826,15210],[-4831,15237],[-4844,15278],[-4847,15320],[-4850,15335],[-4854,15358],[-4871,15449],[-4875,15469],[-4884,15503],[-4890,15526],[-4897,15550],[-4908,15581],[-4921,15613],[-4976,15734],[-4993,15772],[-5007,15806],[-5025,15852],[-5073,15984],[-5130,16140],[-5151,16194],[-5175,16246],[-5196,16287],[-5226,16344],[-5283,16448],[-5313,16502],[-5342,16555],[-5369,16603],[-5397,16646],[-5427,16687],[-5467,16736],[-5552,16838],[-5622,16917],[-5631,16927],[-5670,16974],[-5746,17065],[-5786,17113],[-5824,17163],[-5861,17222],[-5899,17287],[-5937,17352],[-5987,17433],[-6021,17493],[-6054,17558],[-6086,17624],[-6103,17661],[-6109,17673],[-6118,17691],[-6120,17694],[-6122,17698],[-6127,17707],[-6155,17765],[-6161,17776],[-6172,17800],[-6192,17839],[-6206,17870],[-6221,17900],[-6251,17961],[-6273,18006],[-6280,18020],[-6296,18053],[-6311,18084],[-6316,18095],[-6341,18146],[-6350,18163],[-6379,18222],[-6395,18254],[-6405,18275],[-6416,18296],[-6431,18328],[-6448,18367],[-6462,18404],[-6478,18450],[-6495,18498],[-6505,18527],[-6508,18540],[-6512,18551],[-6525,18583],[-6544,18628],[-6552,18645],[-6569,18681],[-6593,18733],[-6615,18782],[-6622,18797],[-6629,18812],[-6641,18837],[-6658,18869],[-6676,18901],[-6694,18928],[-6727,18976],[-6746,19003],[-6767,19033],[-6786,19060],[-6811,19096],[-6834,19127],[-6850,19149],[-6888,19194],[-6931,19241],[-6963,19276],[-6985,19302],[-6996,19315],[-7007,19329],[-7017,19343],[-7027,19357],[-7032,19365],[-7052,19397],[-7074,19432],[-7093,19462],[-7115,19494],[-7135,19521],[-7157,19548],[-7170,19562],[-7186,19579],[-7206,19600],[-7235,19626],[-7256,19642],[-7301,19676],[-7349,19712],[-7366,19725],[-7379,19735],[-7391,19745],[-7404,19756],[-7417,19768],[-7440,19791],[-7458,19810],[-7468,19821],[-7473,19827],[-7484,19840],[-7497,19856],[-7510,19874],[-7524,19895],[-7541,19922],[-7551,19939],[-7562,19960],[-7576,19988],[-7599,20039],[-7609,20059],[-7610,20060],[-7624,20089],[-7628,20098],[-7655,20156],[-7657,20160],[-7664,20174],[-7668,20183],[-7681,20210],[-7724,20300],[-7820,20504],[-7853,20574],[-7869,20607],[-7885,20639],[-7904,20676],[-7917,20699],[-7947,20746],[-8075,20932],[-8082,20943],[-8083,20944],[-8112,20986],[-8205,21123],[-8213,21135],[-8258,21203],[-8268,21221],[-8295,21271],[-8375,21466],[-8404,21525],[-8435,21581],[-8498,21688],[-8505,21703],[-8546,21794],[-8585,21892],[-8614,21964],[-8667,22093],[-8681,22127],[-8703,22179],[-8718,22215],[-8730,22244],[-8757,22315],[-8774,22366],[-8881,22672],[-8909,22751],[-8950,22869],[-8964,22909],[-9044,23092],[-9055,23117],[-9064,23136],[-9096,23209],[-9194,23427],[-9204,23453],[-9458,24024],[-9536,24201],[-9566,24273],[-9596,24369],[-9745,24867],[-9769,24952],[-9791,25053],[-9798,25129],[-9799,25238],[-9798,25355],[-9796,25511],[-9781,25764],[-9780,25806],[-9782,25838],[-9784,25874],[-9789,25920],[-9793,25955],[-9795,25977],[-9797,25998],[-9799,26018],[-9802,26042],[-9804,26063],[-9805,26072],[-9807,26095],[-9807,26098],[-9810,26119],[-9819,26203],[-9826,26250],[-9833,26283],[-9839,26309],[-9842,26320],[-9851,26352],[-9874,26428],[-9883,26457],[-9906,26531],[-9916,26564],[-9922,26583],[-9931,26614],[-9938,26635],[-9955,26693],[-9964,26722],[-9977,26765],[-9985,26792],[-9994,26822],[-10007,26864],[-10013,26886],[-10019,26909],[-10033,26973],[-10052,27089],[-10068,27184],[-10075,27224],[-10080,27257],[-10087,27298],[-10089,27311],[-10094,27344],[-10100,27384],[-10108,27432],[-10113,27464],[-10116,27486],[-10121,27521],[-10128,27564],[-10129,27569],[-10131,27583],[-10137,27625],[-10139,27656],[-10141,27687],[-10141,27712],[-10141,27725],[-10141,27743],[-10139,27783],[-10137,27802],[-10135,27821],[-10131,27848],[-10127,27871],[-10121,27907],[-10099,28007],[-10081,28092],[-10074,28122],[-10065,28165],[-10059,28195],[-10054,28215],[-10049,28240],[-10045,28256],[-10041,28276],[-10038,28292],[-10036,28306],[-10033,28328],[-10031,28347],[-10029,28363],[-10029,28367],[-10026,28404],[-10025,28431],[-10025,28460],[-10025,28487],[-10026,28535],[-10030,28617],[-10031,28633],[-10031,28657],[-10029,28694],[-10027,28722],[-10024,28746],[-10015,28823],[-10009,28873],[-10005,28906],[-10003,28924],[-9999,28955],[-9995,28988],[-9978,29134],[-9971,29196],[-9967,29227],[-9966,29246],[-9965,29260],[-9964,29276],[-9964,29293],[-9963,29310],[-9963,29328],[-9964,29351],[-9964,29371],[-9965,29387],[-9967,29404],[-9968,29421],[-9970,29437],[-9972,29450],[-9974,29463],[-9976,29475],[-9978,29489],[-9981,29504],[-9987,29533],[-9989,29547],[-9995,29576],[-9997,29585],[-1e4,29597],[-10002,29610],[-10006,29626],[-10018,29689],[-10020,29698],[-10021,29702],[-10029,29744],[-10035,29773],[-10038,29793],[-10040,29805],[-10042,29818],[-10042,29823],[-10046,29859],[-10048,29899],[-10048,29923],[-10048,29945],[-10046,29974],[-10042,30017],[-10037,30064],[-10028,30155],[-10026,30177],[-10025,30184],[-10024,30199],[-10023,30210],[-10022,30225],[-10022,30239],[-10021,30265],[-10021,30286],[-10022,30312],[-10022,30318],[-10023,30330],[-10024,30341],[-10026,30355],[-10029,30379],[-10031,30397],[-10035,30423],[-10040,30447],[-10047,30474],[-10061,30524],[-10066,30537],[-10069,30545],[-10073,30559],[-10082,30581],[-10091,30603],[-10102,30626],[-10115,30652],[-10127,30674],[-10143,30702],[-10156,30723],[-10163,30734],[-10187,30776],[-10198,30794],[-10214,30822],[-10232,30852],[-10240,30865],[-10246,30874],[-10253,30884],[-10263,30898],[-10273,30911],[-10290,30932],[-10296,30940],[-10307,30954],[-10318,30966],[-10331,30978],[-10343,30991],[-10354,31002],[-10365,31013],[-10391,31035],[-10401,31043],[-10432,31069],[-10447,31081],[-10462,31093],[-10493,31118],[-10507,31129],[-10520,31139],[-10537,31153],[-10550,31163],[-10564,31175],[-10580,31188],[-10601,31207],[-10618,31223],[-10631,31235],[-10642,31247],[-10650,31255],[-10657,31263],[-10669,31278],[-10686,31300],[-10703,31325],[-10723,31356],[-10738,31382],[-10752,31410],[-10769,31442],[-10784,31472],[-10799,31504],[-10812,31533],[-10825,31562],[-10846,31607],[-10863,31640],[-10885,31680],[-10915,31732],[-10931,31759],[-10935,31766],[-10941,31777],[-10947,31787],[-10953,31798],[-10959,31812],[-10964,31823],[-10969,31835],[-10975,31853],[-10980,31869],[-10985,31885],[-10989,31908],[-10992,31927],[-10995,31948],[-10997,31971],[-11e3,32003],[-11001,32022],[-11003,32043],[-11005,32062],[-11007,32078],[-11011,32095],[-11015,32112],[-11021,32129],[-11025,32141],[-11029,32152],[-11034,32163],[-11041,32178],[-11053,32199],[-11059,32209],[-11065,32218],[-11071,32226],[-11078,32235],[-11086,32245],[-11094,32254],[-11101,32261],[-11116,32276],[-11124,32283],[-11141,32298],[-11173,32325],[-11194,32342],[-11215,32360],[-11225,32368],[-11234,32376],[-11243,32385],[-11252,32395],[-11262,32406],[-11277,32425],[-11293,32445],[-11312,32470],[-11321,32482],[-11328,32491],[-11337,32500],[-11344,32507],[-11354,32516],[-11363,32524],[-11378,32535],[-11391,32545],[-11441,32580],[-11452,32588],[-11458,32595],[-11464,32602],[-11468,32608],[-11473,32615],[-11477,32624],[-11479,32631],[-11481,32638],[-11483,32645],[-11484,32656],[-11484,32664],[-11485,32673],[-11485,32717],[-11484,32746],[-11484,32805],[-11484,32832],[-11484,32848],[-11484,32857],[-11485,32864],[-11486,32871],[-11489,32885],[-11508,32950],[-11512,32964],[-11514,32969],[-11517,32974],[-11520,32980],[-11523,32987],[-11528,32994],[-11534,33001],[-11544,33012],[-11565,33035],[-11571,33040],[-11577,33046],[-11582,33050],[-11588,33055],[-11594,33058],[-11600,33061],[-11606,33064],[-11613,33068],[-11632,33077],[-11635,33078],[-11646,33084],[-11649,33086],[-11657,33090],[-11660,33091],[-11663,33092],[-11665,33093],[-11667,33094],[-11670,33095],[-11673,33096],[-11675,33097],[-11678,33098],[-11680,33098],[-11686,33100],[-11694,33102],[-11699,33104],[-11703,33105],[-11707,33106],[-11711,33108],[-11715,33110],[-11719,33112],[-11722,33113],[-11740,33125]],src:["shenyang-dalian","shenyang-yingkou","yingkou-dalian"]},{code:"G8064",stops:[["\u6C88\u9633","Shenyang",927,927,0],["\u8FBD\u9633","Liaoyang",949,951,173],["\u74E6\u623F\u5E97\u897F","Wafangdian West",1002,1004,581],["\u5927\u8FDE\u5317","Dalian North",1028,1028,914]],path:[[3259,2304],[3261,2305],[3247,2330],[3245,2334],[3239,2347],[3237,2351],[3231,2363],[3231,2365],[3230,2367],[3220,2386],[3211,2400],[3202,2415],[3200,2418],[3196,2426],[3192,2432],[3183,2448],[3181,2452],[3180,2455],[3177,2459],[3175,2465],[3174,2467],[3172,2471],[3170,2479],[3124,2620],[3122,2625],[3120,2631],[3110,2659],[3109,2664],[3108,2668],[3107,2672],[3106,2675],[3105,2678],[3104,2682],[3104,2685],[3103,2690],[3102,2695],[3102,2699],[3101,2703],[3101,2707],[3101,2712],[3101,2719],[3102,2725],[3102,2729],[3102,2734],[3103,2738],[3104,2745],[3105,2749],[3106,2754],[3108,2766],[3163,3028],[3166,3045],[3170,3061],[3175,3076],[3179,3089],[3184,3100],[3189,3111],[3198,3128],[3210,3146],[3231,3175],[3297,3266],[3308,3282],[3314,3291],[3328,3311],[3338,3330],[3346,3347],[3352,3361],[3358,3379],[3364,3399],[3367,3418],[3371,3442],[3371,3456],[3371,3481],[3371,3507],[3369,3550],[3368,3591],[3368,3595],[3367,3609],[3366,3625],[3365,3645],[3359,3778],[3359,3787],[3358,3802],[3358,3813],[3357,3832],[3357,3839],[3356,3869],[3354,3908],[3352,3937],[3351,3958],[3350,3989],[3348,4050],[3345,4108],[3342,4173],[3339,4255],[3337,4315],[3335,4358],[3333,4393],[3332,4401],[3329,4435],[3327,4452],[3324,4473],[3320,4498],[3310,4543],[3300,4592],[3284,4667],[3276,4707],[3244,4855],[3226,4939],[3213,4999],[3194,5088],[3177,5168],[3165,5222],[3155,5269],[3117,5451],[3087,5591],[3057,5730],[3034,5837],[3029,5863],[3026,5876],[3024,5889],[3016,5943],[3004,6072],[2983,6270],[2979,6317],[2972,6371],[2961,6427],[2947,6483],[2929,6537],[2886,6649],[2872,6681],[2858,6712],[2851,6727],[2701,7008],[2681,7047],[2663,7078],[2649,7103],[2635,7124],[2623,7142],[2608,7163],[2592,7183],[2576,7203],[2554,7228],[2536,7247],[2511,7271],[2501,7280],[2478,7300],[2463,7312],[2408,7352],[2391,7363],[2369,7376],[2342,7391],[2305,7411],[2200,7466],[2144,7495],[2066,7535],[1905,7618],[1804,7670],[1740,7703],[1715,7717],[1692,7731],[1675,7741],[1651,7756],[1640,7764],[1593,7799],[1552,7832],[1544,7839],[1509,7868],[1471,7899],[1446,7920],[1408,7951],[1400,7957],[1394,7962],[1378,7976],[1370,7997],[1344,8004],[1327,8018],[1320,8024],[1303,8038],[1292,8046],[1283,8054],[1268,8067],[1222,8106],[1101,8205],[1036,8258],[969,8313],[825,8432],[809,8444],[795,8454],[781,8463],[769,8471],[743,8486],[708,8505],[645,8535],[641,8537],[626,8544],[519,8596],[437,8634],[401,8649],[347,8667],[320,8674],[287,8681],[113,8713],[85,8720],[27,8738],[-15,8754],[-54,8771],[-102,8796],[-146,8823],[-180,8847],[-220,8878],[-386,9011],[-415,9034],[-436,9053],[-460,9076],[-477,9095],[-493,9113],[-509,9133],[-531,9162],[-553,9196],[-580,9245],[-602,9291],[-619,9336],[-633,9384],[-640,9410],[-646,9438],[-651,9461],[-661,9512],[-668,9544],[-670,9554],[-673,9565],[-676,9576],[-678,9586],[-682,9598],[-685,9610],[-688,9618],[-693,9634],[-699,9649],[-707,9668],[-714,9686],[-722,9706],[-726,9716],[-739,9746],[-740,9749],[-743,9756],[-756,9787],[-774,9829],[-777,9836],[-786,9858],[-791,9872],[-801,9895],[-805,9905],[-849,10008],[-880,10067],[-895,10090],[-908,10110],[-928,10138],[-936,10149],[-948,10164],[-957,10175],[-963,10182],[-986,10208],[-1034,10258],[-1080,10305],[-1105,10331],[-1155,10382],[-1164,10390],[-1196,10423],[-1218,10445],[-1228,10454],[-1246,10470],[-1265,10485],[-1283,10499],[-1300,10510],[-1317,10522],[-1344,10538],[-1367,10551],[-1378,10557],[-1407,10574],[-1419,10580],[-1495,10622],[-1556,10656],[-1586,10673],[-1631,10698],[-1660,10714],[-1677,10723],[-1703,10738],[-1734,10755],[-1776,10779],[-1811,10798],[-1859,10825],[-1920,10858],[-1978,10891],[-2025,10922],[-2064,10952],[-2095,10978],[-2116,10998],[-2141,11024],[-2166,11051],[-2181,11070],[-2208,11104],[-2225,11128],[-2294,11222],[-2342,11288],[-2379,11339],[-2423,11399],[-2459,11449],[-2500,11506],[-2613,11663],[-2862,12006],[-2866,12011],[-2882,12033],[-2936,12109],[-2938,12111],[-2960,12140],[-2981,12170],[-2999,12193],[-3016,12215],[-3037,12239],[-3054,12258],[-3073,12278],[-3091,12296],[-3112,12315],[-3132,12332],[-3155,12351],[-3178,12369],[-3309,12470],[-3329,12486],[-3346,12500],[-3363,12515],[-3378,12529],[-3395,12546],[-3412,12563],[-3430,12583],[-3446,12602],[-3460,12618],[-3475,12637],[-3490,12656],[-3505,12678],[-3561,12759],[-3586,12796],[-3595,12809],[-3959,13341],[-3984,13379],[-3998,13400],[-4012,13423],[-4017,13432],[-4025,13446],[-4036,13468],[-4045,13486],[-4059,13516],[-4081,13569],[-4215,13896],[-4423,14404],[-4438,14438],[-4450,14464],[-4461,14485],[-4477,14516],[-4490,14537],[-4503,14558],[-4522,14587],[-4708,14866],[-4717,14881],[-4733,14907],[-4745,14930],[-4760,14962],[-4773,14993],[-4776,15e3],[-4785,15026],[-4789,15039],[-4798,15068],[-4804,15093],[-4809,15117],[-4814,15144],[-4822,15185],[-4825,15199],[-4826,15206],[-4829,15224],[-4830,15228],[-4847,15320],[-4850,15335],[-4854,15358],[-4871,15449],[-4875,15469],[-4884,15503],[-4890,15526],[-4897,15550],[-4908,15581],[-4921,15613],[-4976,15734],[-4993,15772],[-5007,15806],[-5025,15852],[-5073,15984],[-5130,16140],[-5151,16194],[-5175,16246],[-5196,16287],[-5226,16344],[-5283,16448],[-5313,16502],[-5342,16555],[-5369,16603],[-5397,16646],[-5427,16687],[-5467,16736],[-5552,16838],[-5622,16917],[-5631,16927],[-5670,16974],[-5746,17065],[-5786,17113],[-5824,17163],[-5861,17222],[-5899,17287],[-5937,17352],[-5987,17433],[-6021,17493],[-6054,17558],[-6086,17624],[-6103,17661],[-6109,17673],[-6118,17691],[-6120,17694],[-6122,17698],[-6127,17707],[-6155,17765],[-6161,17776],[-6172,17800],[-6192,17839],[-6206,17870],[-6221,17900],[-6251,17961],[-6273,18006],[-6280,18020],[-6296,18053],[-6311,18084],[-6316,18095],[-6341,18146],[-6350,18163],[-6379,18222],[-6395,18254],[-6405,18275],[-6416,18296],[-6431,18328],[-6448,18367],[-6462,18404],[-6478,18450],[-6495,18498],[-6505,18527],[-6508,18540],[-6512,18551],[-6525,18583],[-6544,18628],[-6552,18645],[-6569,18681],[-6593,18733],[-6615,18782],[-6622,18797],[-6629,18812],[-6641,18837],[-6658,18869],[-6676,18901],[-6694,18928],[-6727,18976],[-6746,19003],[-6767,19033],[-6786,19060],[-6811,19096],[-6834,19127],[-6850,19149],[-6888,19194],[-6931,19241],[-6963,19276],[-6985,19302],[-6996,19315],[-7007,19329],[-7017,19343],[-7027,19357],[-7032,19365],[-7052,19397],[-7074,19432],[-7093,19462],[-7115,19494],[-7135,19521],[-7157,19548],[-7170,19562],[-7186,19579],[-7206,19600],[-7235,19626],[-7256,19642],[-7301,19676],[-7349,19712],[-7366,19725],[-7379,19735],[-7391,19745],[-7404,19756],[-7417,19768],[-7440,19791],[-7458,19810],[-7468,19821],[-7473,19827],[-7484,19840],[-7497,19856],[-7510,19874],[-7524,19895],[-7541,19922],[-7551,19939],[-7562,19960],[-7576,19988],[-7599,20039],[-7609,20059],[-7610,20060],[-7624,20089],[-7628,20098],[-7655,20156],[-7657,20160],[-7664,20174],[-7668,20183],[-7681,20210],[-7724,20300],[-7820,20504],[-7853,20574],[-7869,20607],[-7885,20639],[-7904,20676],[-7917,20699],[-7947,20746],[-8075,20932],[-8082,20943],[-8083,20944],[-8112,20986],[-8205,21123],[-8213,21135],[-8258,21203],[-8268,21221],[-8295,21271],[-8375,21466],[-8404,21525],[-8435,21581],[-8498,21688],[-8505,21703],[-8546,21794],[-8585,21892],[-8614,21964],[-8667,22093],[-8681,22127],[-8703,22179],[-8718,22215],[-8730,22244],[-8757,22315],[-8774,22366],[-8881,22672],[-8909,22751],[-8950,22869],[-8964,22909],[-9044,23092],[-9055,23117],[-9064,23136],[-9096,23209],[-9194,23427],[-9204,23453],[-9458,24024],[-9536,24201],[-9566,24273],[-9596,24369],[-9745,24867],[-9769,24952],[-9791,25053],[-9798,25129],[-9799,25238],[-9798,25355],[-9796,25511],[-9781,25764],[-9780,25806],[-9782,25838],[-9784,25874],[-9789,25920],[-9793,25955],[-9795,25977],[-9797,25998],[-9799,26018],[-9803,26021],[-9799,26018],[-9802,26042],[-9804,26063],[-9805,26072],[-9807,26095],[-9807,26098],[-9810,26119],[-9819,26203],[-9826,26250],[-9833,26283],[-9839,26309],[-9842,26320],[-9851,26352],[-9874,26428],[-9883,26457],[-9906,26531],[-9916,26564],[-9922,26583],[-9931,26614],[-9938,26635],[-9955,26693],[-9964,26722],[-9977,26765],[-9985,26792],[-9994,26822],[-10007,26864],[-10013,26886],[-10019,26909],[-10033,26973],[-10052,27089],[-10068,27184],[-10075,27224],[-10080,27257],[-10087,27298],[-10089,27311],[-10094,27344],[-10100,27384],[-10108,27432],[-10113,27464],[-10116,27486],[-10121,27521],[-10128,27564],[-10129,27569],[-10131,27583],[-10137,27625],[-10139,27656],[-10141,27687],[-10141,27712],[-10141,27725],[-10141,27743],[-10139,27783],[-10137,27802],[-10135,27821],[-10131,27848],[-10127,27871],[-10121,27907],[-10099,28007],[-10081,28092],[-10074,28122],[-10065,28165],[-10059,28195],[-10054,28215],[-10049,28240],[-10045,28256],[-10041,28276],[-10038,28292],[-10036,28306],[-10033,28328],[-10031,28347],[-10029,28363],[-10029,28367],[-10026,28404],[-10025,28431],[-10025,28460],[-10025,28487],[-10026,28535],[-10030,28617],[-10031,28633],[-10031,28657],[-10029,28694],[-10027,28722],[-10024,28746],[-10015,28823],[-10009,28873],[-10005,28906],[-10003,28924],[-9999,28955],[-9995,28988],[-9978,29134],[-9971,29196],[-9967,29227],[-9966,29246],[-9965,29260],[-9964,29276],[-9964,29293],[-9963,29310],[-9963,29328],[-9964,29351],[-9964,29371],[-9965,29387],[-9967,29404],[-9968,29421],[-9970,29437],[-9972,29450],[-9974,29463],[-9976,29475],[-9978,29489],[-9981,29504],[-9987,29533],[-9989,29547],[-9995,29576],[-9997,29585],[-1e4,29597],[-10002,29610],[-10006,29626],[-10018,29689],[-10020,29698],[-10021,29702],[-10029,29744],[-10035,29773],[-10038,29793],[-10040,29805],[-10042,29818],[-10042,29823],[-10046,29859],[-10048,29899],[-10048,29923],[-10048,29945],[-10046,29974],[-10042,30017],[-10037,30064],[-10028,30155],[-10026,30177],[-10025,30184],[-10024,30199],[-10023,30210],[-10022,30225],[-10022,30239],[-10021,30265],[-10021,30286],[-10022,30312],[-10022,30318],[-10023,30330],[-10024,30341],[-10026,30355],[-10029,30379],[-10031,30397],[-10035,30423],[-10040,30447],[-10047,30474],[-10061,30524],[-10066,30537],[-10069,30545],[-10073,30559],[-10082,30581],[-10091,30603],[-10102,30626],[-10115,30652],[-10127,30674],[-10143,30702],[-10156,30723],[-10163,30734],[-10187,30776],[-10198,30794],[-10214,30822],[-10232,30852],[-10240,30865],[-10246,30874],[-10253,30884],[-10263,30898],[-10273,30911],[-10290,30932],[-10296,30940],[-10307,30954],[-10318,30966],[-10331,30978],[-10343,30991],[-10354,31002],[-10365,31013],[-10391,31035],[-10401,31043],[-10432,31069],[-10447,31081],[-10462,31093],[-10493,31118],[-10507,31129],[-10520,31139],[-10537,31153],[-10550,31163],[-10564,31175],[-10580,31188],[-10601,31207],[-10618,31223],[-10631,31235],[-10642,31247],[-10650,31255],[-10657,31263],[-10669,31278],[-10686,31300],[-10703,31325],[-10723,31356],[-10738,31382],[-10752,31410],[-10769,31442],[-10784,31472],[-10799,31504],[-10812,31533],[-10825,31562],[-10846,31607],[-10863,31640],[-10885,31680],[-10915,31732],[-10931,31759],[-10935,31766],[-10941,31777],[-10947,31787],[-10953,31798],[-10959,31812],[-10964,31823],[-10969,31835],[-10975,31853],[-10980,31869],[-10985,31885],[-10989,31908],[-10992,31927],[-10995,31948],[-10997,31971],[-11e3,32003],[-11001,32022],[-11003,32043],[-11005,32062],[-11007,32078],[-11011,32095],[-11015,32112],[-11021,32129],[-11025,32141],[-11029,32152],[-11034,32163],[-11041,32178],[-11053,32199],[-11059,32209],[-11065,32218],[-11071,32226],[-11078,32235],[-11086,32245],[-11094,32254],[-11101,32261],[-11116,32276],[-11124,32283],[-11141,32298],[-11173,32325],[-11194,32342],[-11215,32360],[-11225,32368],[-11234,32376],[-11243,32385],[-11252,32395],[-11262,32406],[-11277,32425],[-11293,32445],[-11312,32470],[-11321,32482],[-11328,32491],[-11337,32500],[-11344,32507],[-11354,32516],[-11363,32524],[-11378,32535],[-11391,32545],[-11441,32580],[-11452,32588],[-11458,32595],[-11464,32602],[-11468,32608],[-11473,32615],[-11477,32624],[-11479,32631],[-11481,32638],[-11483,32645],[-11484,32656],[-11484,32664],[-11485,32673],[-11485,32717],[-11484,32746],[-11484,32805],[-11484,32832],[-11484,32848],[-11484,32857],[-11485,32864],[-11486,32871],[-11489,32885],[-11508,32950],[-11512,32964],[-11514,32969],[-11517,32974],[-11520,32980],[-11523,32987],[-11528,32994],[-11534,33001],[-11544,33012],[-11565,33035],[-11571,33040],[-11577,33046],[-11582,33050],[-11588,33055],[-11594,33058],[-11600,33061],[-11606,33064],[-11613,33068],[-11632,33077],[-11635,33078],[-11646,33084],[-11649,33086],[-11657,33090],[-11660,33091],[-11663,33092],[-11665,33093],[-11667,33094],[-11670,33095],[-11673,33096],[-11675,33097],[-11678,33098],[-11680,33098],[-11686,33100],[-11694,33102],[-11699,33104],[-11703,33105],[-11707,33106],[-11711,33108],[-11715,33110],[-11719,33112],[-11722,33113],[-11740,33125]],src:["liaoyang-dalian","shenyang-dalian","shenyang-liaoyang","shenyang-wafangdian","wafangdian-dalian"]},{code:"G8063",stops:[["\u5927\u8FDE\u5317","Dalian North",735,735,0],["\u9C85\u9C7C\u5708","Bayuquan",772,774,401],["\u76D6\u5DDE\u897F","Gaizhou West",785,787,491],["\u6D77\u57CE\u897F","Haicheng West",806,808,606],["\u6C88\u9633","Shenyang",844,844,915]],path:[[-11740,33125],[-11722,33113],[-11719,33112],[-11715,33110],[-11711,33108],[-11707,33106],[-11703,33105],[-11699,33104],[-11694,33102],[-11686,33100],[-11680,33098],[-11678,33098],[-11675,33097],[-11673,33096],[-11670,33095],[-11667,33094],[-11665,33093],[-11663,33092],[-11660,33091],[-11657,33090],[-11649,33086],[-11646,33084],[-11635,33078],[-11632,33077],[-11613,33068],[-11606,33064],[-11600,33061],[-11594,33058],[-11588,33055],[-11582,33050],[-11577,33046],[-11571,33040],[-11565,33035],[-11544,33012],[-11534,33001],[-11528,32994],[-11523,32987],[-11520,32980],[-11517,32974],[-11514,32969],[-11512,32964],[-11508,32950],[-11489,32885],[-11486,32871],[-11485,32864],[-11484,32857],[-11484,32848],[-11484,32832],[-11484,32805],[-11484,32746],[-11485,32717],[-11485,32673],[-11484,32664],[-11484,32656],[-11483,32645],[-11481,32638],[-11479,32631],[-11477,32624],[-11473,32615],[-11468,32608],[-11464,32602],[-11458,32595],[-11452,32588],[-11441,32580],[-11391,32545],[-11378,32535],[-11363,32524],[-11354,32516],[-11344,32507],[-11337,32500],[-11328,32491],[-11321,32482],[-11312,32470],[-11293,32445],[-11277,32425],[-11262,32406],[-11252,32395],[-11243,32385],[-11234,32376],[-11225,32368],[-11215,32360],[-11194,32342],[-11173,32325],[-11141,32298],[-11124,32283],[-11116,32276],[-11101,32261],[-11094,32254],[-11086,32245],[-11078,32235],[-11071,32226],[-11065,32218],[-11059,32209],[-11053,32199],[-11041,32178],[-11034,32163],[-11029,32152],[-11025,32141],[-11021,32129],[-11015,32112],[-11011,32095],[-11007,32078],[-11005,32062],[-11003,32043],[-11001,32022],[-11e3,32003],[-10997,31971],[-10995,31948],[-10992,31927],[-10989,31908],[-10985,31885],[-10980,31869],[-10975,31853],[-10969,31835],[-10964,31823],[-10959,31812],[-10953,31798],[-10947,31787],[-10941,31777],[-10935,31766],[-10931,31759],[-10915,31732],[-10885,31680],[-10863,31640],[-10846,31607],[-10825,31562],[-10812,31533],[-10799,31504],[-10784,31472],[-10769,31442],[-10752,31410],[-10738,31382],[-10723,31356],[-10703,31325],[-10686,31300],[-10669,31278],[-10657,31263],[-10650,31255],[-10642,31247],[-10631,31235],[-10618,31223],[-10601,31207],[-10580,31188],[-10564,31175],[-10550,31163],[-10537,31153],[-10520,31139],[-10507,31129],[-10493,31118],[-10462,31093],[-10447,31081],[-10432,31069],[-10401,31043],[-10391,31035],[-10365,31013],[-10354,31002],[-10343,30991],[-10331,30978],[-10318,30966],[-10307,30954],[-10296,30940],[-10290,30932],[-10273,30911],[-10263,30898],[-10253,30884],[-10246,30874],[-10240,30865],[-10232,30852],[-10214,30822],[-10198,30794],[-10187,30776],[-10163,30734],[-10156,30723],[-10143,30702],[-10127,30674],[-10115,30652],[-10102,30626],[-10091,30603],[-10082,30581],[-10073,30559],[-10069,30545],[-10066,30537],[-10061,30524],[-10047,30474],[-10040,30447],[-10035,30423],[-10031,30397],[-10029,30379],[-10026,30355],[-10024,30341],[-10023,30330],[-10022,30318],[-10022,30312],[-10021,30286],[-10021,30276],[-10021,30265],[-10022,30239],[-10022,30225],[-10023,30210],[-10024,30199],[-10025,30184],[-10026,30177],[-10028,30155],[-10037,30064],[-10042,30017],[-10046,29974],[-10048,29945],[-10048,29923],[-10048,29911],[-10048,29899],[-10046,29859],[-10042,29823],[-10042,29818],[-10040,29805],[-10038,29793],[-10035,29773],[-10029,29744],[-10021,29702],[-10020,29698],[-10018,29689],[-10006,29626],[-10002,29610],[-1e4,29597],[-9997,29585],[-9995,29576],[-9989,29547],[-9987,29533],[-9981,29504],[-9978,29489],[-9976,29475],[-9974,29463],[-9972,29450],[-9970,29437],[-9968,29421],[-9967,29404],[-9965,29387],[-9964,29371],[-9964,29351],[-9963,29328],[-9963,29310],[-9964,29293],[-9964,29276],[-9965,29260],[-9966,29246],[-9967,29227],[-9971,29196],[-9978,29134],[-9995,28988],[-9999,28955],[-10003,28924],[-10005,28906],[-10009,28873],[-10015,28823],[-10024,28746],[-10027,28722],[-10029,28694],[-10031,28657],[-10031,28633],[-10030,28617],[-10026,28535],[-10025,28487],[-10025,28460],[-10025,28431],[-10026,28404],[-10029,28367],[-10029,28363],[-10031,28347],[-10033,28328],[-10036,28306],[-10038,28292],[-10041,28276],[-10045,28256],[-10049,28240],[-10054,28215],[-10059,28195],[-10065,28165],[-10074,28122],[-10081,28092],[-10099,28007],[-10121,27907],[-10127,27871],[-10131,27848],[-10135,27821],[-10137,27802],[-10139,27783],[-10141,27743],[-10141,27725],[-10141,27712],[-10141,27687],[-10139,27656],[-10137,27625],[-10131,27583],[-10129,27569],[-10128,27564],[-10121,27521],[-10116,27486],[-10113,27464],[-10108,27432],[-10100,27384],[-10094,27344],[-10089,27311],[-10087,27298],[-10080,27257],[-10075,27224],[-10068,27184],[-10052,27089],[-10033,26973],[-10019,26909],[-10013,26886],[-10007,26864],[-9994,26822],[-9985,26792],[-9977,26765],[-9964,26722],[-9955,26693],[-9938,26635],[-9931,26614],[-9922,26583],[-9916,26564],[-9906,26531],[-9883,26457],[-9874,26428],[-9851,26352],[-9842,26320],[-9839,26309],[-9833,26283],[-9826,26250],[-9819,26203],[-9810,26119],[-9807,26098],[-9807,26095],[-9805,26072],[-9804,26063],[-9802,26042],[-9799,26018],[-9797,25998],[-9795,25977],[-9793,25955],[-9789,25920],[-9784,25874],[-9782,25838],[-9780,25806],[-9781,25764],[-9796,25511],[-9798,25355],[-9799,25238],[-9798,25129],[-9791,25053],[-9769,24952],[-9745,24867],[-9596,24369],[-9566,24273],[-9536,24201],[-9458,24024],[-9204,23453],[-9194,23427],[-9096,23209],[-9064,23136],[-9055,23117],[-9044,23092],[-8964,22909],[-8950,22869],[-8909,22751],[-8881,22672],[-8774,22366],[-8757,22315],[-8730,22244],[-8718,22215],[-8703,22179],[-8681,22127],[-8667,22093],[-8614,21964],[-8585,21892],[-8546,21794],[-8505,21703],[-8498,21688],[-8435,21581],[-8404,21525],[-8375,21466],[-8295,21271],[-8268,21221],[-8258,21203],[-8213,21135],[-8205,21123],[-8112,20986],[-8083,20944],[-8082,20943],[-8075,20932],[-7947,20746],[-7917,20699],[-7904,20676],[-7885,20639],[-7869,20607],[-7853,20574],[-7820,20504],[-7724,20300],[-7681,20210],[-7668,20183],[-7664,20174],[-7657,20160],[-7655,20156],[-7645,20129],[-7628,20098],[-7624,20089],[-7610,20060],[-7609,20059],[-7599,20039],[-7576,19988],[-7562,19960],[-7551,19939],[-7541,19922],[-7524,19895],[-7510,19874],[-7497,19856],[-7484,19840],[-7473,19827],[-7468,19821],[-7458,19810],[-7440,19791],[-7417,19768],[-7404,19756],[-7391,19745],[-7379,19735],[-7366,19725],[-7349,19712],[-7301,19676],[-7256,19642],[-7235,19626],[-7206,19600],[-7186,19579],[-7170,19562],[-7157,19548],[-7135,19521],[-7115,19494],[-7093,19462],[-7074,19432],[-7052,19397],[-7032,19365],[-7027,19357],[-7017,19343],[-7007,19329],[-6996,19315],[-6985,19302],[-6963,19276],[-6931,19241],[-6888,19194],[-6850,19149],[-6834,19127],[-6811,19096],[-6786,19060],[-6767,19033],[-6746,19003],[-6727,18976],[-6694,18928],[-6676,18901],[-6658,18869],[-6641,18837],[-6629,18812],[-6622,18797],[-6615,18782],[-6593,18733],[-6569,18681],[-6552,18645],[-6544,18628],[-6525,18583],[-6512,18551],[-6508,18540],[-6505,18527],[-6495,18498],[-6478,18450],[-6462,18404],[-6448,18367],[-6431,18328],[-6416,18296],[-6405,18275],[-6395,18254],[-6379,18222],[-6350,18163],[-6341,18146],[-6316,18095],[-6311,18084],[-6296,18053],[-6280,18020],[-6273,18006],[-6251,17961],[-6221,17900],[-6206,17870],[-6191,17839],[-6172,17801],[-6165,17786],[-6154,17765],[-6140,17728],[-6126,17708],[-6121,17698],[-6120,17694],[-6118,17691],[-6109,17673],[-6103,17661],[-6086,17624],[-6054,17558],[-6021,17493],[-5987,17433],[-5937,17352],[-5899,17287],[-5861,17222],[-5824,17163],[-5786,17113],[-5746,17065],[-5670,16974],[-5631,16927],[-5622,16917],[-5552,16838],[-5467,16736],[-5427,16687],[-5397,16646],[-5369,16603],[-5342,16555],[-5313,16502],[-5283,16448],[-5226,16344],[-5196,16287],[-5175,16246],[-5151,16194],[-5130,16140],[-5073,15984],[-5025,15852],[-5007,15806],[-4993,15772],[-4976,15734],[-4921,15613],[-4908,15581],[-4897,15550],[-4890,15526],[-4884,15503],[-4875,15469],[-4871,15449],[-4854,15358],[-4850,15335],[-4847,15320],[-4830,15228],[-4829,15224],[-4826,15206],[-4825,15199],[-4822,15185],[-4814,15144],[-4809,15117],[-4804,15093],[-4798,15068],[-4789,15039],[-4785,15026],[-4776,15e3],[-4773,14993],[-4760,14962],[-4745,14930],[-4733,14907],[-4717,14881],[-4708,14866],[-4522,14587],[-4503,14558],[-4490,14537],[-4477,14516],[-4461,14485],[-4450,14464],[-4438,14438],[-4423,14404],[-4215,13896],[-4081,13569],[-4059,13516],[-4045,13486],[-4036,13468],[-4025,13446],[-4017,13432],[-4012,13423],[-3998,13400],[-3984,13379],[-3959,13341],[-3595,12809],[-3586,12796],[-3561,12759],[-3505,12678],[-3490,12656],[-3475,12637],[-3460,12618],[-3446,12602],[-3430,12583],[-3412,12563],[-3395,12546],[-3378,12529],[-3363,12515],[-3346,12500],[-3329,12486],[-3309,12470],[-3178,12369],[-3155,12351],[-3132,12332],[-3112,12315],[-3091,12296],[-3073,12278],[-3054,12258],[-3037,12239],[-3016,12215],[-2999,12193],[-2981,12170],[-2960,12140],[-2938,12111],[-2936,12109],[-2902,12074],[-2882,12033],[-2866,12011],[-2862,12006],[-2613,11663],[-2500,11506],[-2459,11449],[-2423,11399],[-2379,11339],[-2342,11288],[-2294,11222],[-2225,11128],[-2208,11104],[-2181,11070],[-2166,11051],[-2141,11024],[-2116,10998],[-2095,10978],[-2064,10952],[-2025,10922],[-1978,10891],[-1920,10858],[-1859,10825],[-1811,10798],[-1776,10779],[-1734,10755],[-1703,10738],[-1677,10723],[-1660,10714],[-1631,10698],[-1586,10673],[-1556,10656],[-1495,10622],[-1419,10580],[-1407,10574],[-1378,10557],[-1367,10551],[-1344,10538],[-1317,10522],[-1300,10510],[-1283,10499],[-1265,10485],[-1246,10470],[-1228,10454],[-1218,10445],[-1196,10423],[-1164,10390],[-1155,10382],[-1105,10331],[-1080,10305],[-1034,10258],[-986,10208],[-963,10182],[-957,10175],[-948,10164],[-936,10149],[-928,10138],[-908,10110],[-895,10090],[-880,10067],[-849,10008],[-805,9905],[-801,9895],[-791,9872],[-786,9858],[-777,9836],[-774,9829],[-756,9787],[-743,9756],[-740,9749],[-739,9746],[-726,9716],[-722,9706],[-714,9686],[-707,9668],[-699,9649],[-693,9634],[-688,9618],[-685,9610],[-682,9598],[-678,9586],[-676,9576],[-673,9565],[-670,9554],[-668,9544],[-661,9512],[-651,9461],[-646,9438],[-640,9410],[-633,9384],[-619,9336],[-602,9291],[-580,9245],[-553,9196],[-531,9162],[-509,9133],[-493,9113],[-477,9095],[-460,9076],[-436,9053],[-415,9034],[-386,9011],[-220,8878],[-180,8847],[-146,8823],[-102,8796],[-54,8771],[-15,8754],[27,8738],[85,8720],[113,8713],[287,8681],[320,8674],[347,8667],[401,8649],[437,8634],[519,8596],[626,8544],[641,8537],[645,8535],[708,8505],[743,8486],[769,8471],[781,8463],[795,8454],[809,8444],[825,8432],[969,8313],[1036,8258],[1101,8205],[1222,8106],[1268,8067],[1283,8055],[1292,8047],[1302,8039],[1313,8030],[1325,8020],[1339,8008],[1397,7960],[1414,7946],[1436,7929],[1446,7920],[1471,7899],[1509,7868],[1544,7839],[1552,7832],[1593,7799],[1640,7764],[1651,7756],[1675,7741],[1692,7731],[1715,7717],[1740,7703],[1804,7670],[1905,7618],[2066,7535],[2144,7495],[2200,7466],[2305,7411],[2342,7391],[2369,7376],[2391,7363],[2408,7352],[2463,7312],[2478,7300],[2501,7280],[2511,7271],[2536,7247],[2554,7228],[2576,7203],[2592,7183],[2608,7163],[2623,7142],[2635,7124],[2649,7103],[2663,7078],[2681,7047],[2701,7008],[2851,6727],[2858,6712],[2872,6681],[2886,6649],[2929,6537],[2947,6483],[2961,6427],[2972,6371],[2979,6317],[2983,6270],[3004,6072],[3016,5943],[3024,5889],[3026,5876],[3029,5863],[3034,5837],[3057,5730],[3087,5591],[3117,5451],[3155,5269],[3165,5222],[3177,5168],[3194,5088],[3213,4999],[3226,4939],[3244,4855],[3276,4707],[3284,4667],[3300,4592],[3310,4543],[3320,4498],[3324,4473],[3327,4452],[3329,4435],[3332,4401],[3333,4393],[3335,4358],[3337,4315],[3339,4255],[3342,4173],[3345,4108],[3348,4050],[3350,3989],[3351,3958],[3352,3937],[3354,3908],[3356,3869],[3357,3839],[3357,3832],[3358,3813],[3358,3802],[3359,3787],[3359,3778],[3365,3645],[3366,3625],[3367,3609],[3368,3595],[3368,3591],[3369,3550],[3371,3507],[3371,3481],[3371,3456],[3371,3442],[3367,3418],[3364,3399],[3358,3379],[3352,3361],[3346,3347],[3338,3330],[3328,3311],[3314,3291],[3308,3282],[3297,3266],[3231,3175],[3210,3146],[3198,3128],[3189,3111],[3184,3100],[3179,3089],[3175,3076],[3170,3061],[3166,3045],[3163,3028],[3108,2766],[3106,2754],[3105,2749],[3104,2745],[3103,2738],[3102,2734],[3102,2729],[3102,2725],[3101,2719],[3101,2712],[3101,2707],[3101,2703],[3102,2699],[3102,2695],[3103,2690],[3104,2685],[3104,2682],[3105,2678],[3106,2675],[3107,2672],[3108,2668],[3109,2664],[3110,2659],[3120,2631],[3122,2625],[3124,2620],[3170,2479],[3172,2471],[3174,2467],[3175,2465],[3177,2459],[3180,2455],[3181,2452],[3183,2448],[3192,2432],[3196,2426],[3200,2418],[3202,2415],[3211,2400],[3220,2386],[3230,2367],[3231,2365],[3231,2363],[3237,2351],[3239,2347],[3245,2334],[3247,2330],[3261,2305],[3259,2304]],src:["bayuquan-shenyang","dalian-bayuquan","dalian-gaizhou","dalian-haicheng","gaizhou-shenyang","haicheng-shenyang"]},{code:"D7613",stops:[["\u6C88\u9633\u5317","Shenyang North",514,514,0],["\u672C\u6EAA","Benxi",549,551,368],["\u5357\u82AC\u5317","Nanfen North",561,563,403],["\u4E39\u4E1C","Dandong",606,606,743]],path:[[3607,2028],[3607,2029],[3563,2049],[3555,2053],[3551,2055],[3550,2055],[3546,2057],[3542,2059],[3503,2071],[3495,2074],[3492,2075],[3487,2076],[3462,2084],[3460,2084],[3456,2086],[3452,2087],[3448,2089],[3444,2091],[3439,2093],[3435,2094],[3426,2099],[3421,2102],[3418,2103],[3415,2105],[3413,2106],[3411,2107],[3407,2109],[3404,2112],[3400,2114],[3396,2117],[3393,2120],[3389,2123],[3374,2134],[3362,2143],[3360,2145],[3356,2148],[3353,2151],[3350,2153],[3348,2156],[3345,2160],[3341,2165],[3340,2166],[3338,2169],[3337,2171],[3336,2173],[3321,2198],[3296,2242],[3294,2246],[3292,2249],[3291,2251],[3288,2255],[3280,2266],[3271,2277],[3270,2279],[3268,2281],[3267,2284],[3265,2286],[3256,2302],[3256,2303],[3240,2329],[3239,2331],[3238,2334],[3237,2336],[3235,2341],[3234,2345],[3224,2370],[3220,2379],[3219,2382],[3218,2385],[3217,2387],[3216,2389],[3215,2391],[3214,2393],[3213,2395],[3211,2400],[3202,2415],[3200,2418],[3196,2426],[3192,2432],[3183,2448],[3181,2452],[3180,2455],[3177,2459],[3175,2465],[3174,2467],[3172,2471],[3170,2479],[3124,2620],[3122,2625],[3120,2631],[3110,2659],[3109,2664],[3108,2668],[3107,2672],[3106,2675],[3105,2678],[3104,2682],[3104,2685],[3103,2690],[3102,2695],[3102,2699],[3101,2703],[3101,2707],[3101,2712],[3101,2719],[3102,2725],[3102,2729],[3102,2734],[3103,2738],[3104,2745],[3105,2749],[3106,2754],[3108,2766],[3163,3028],[3166,3045],[3170,3061],[3175,3076],[3179,3089],[3184,3100],[3189,3111],[3198,3128],[3210,3146],[3231,3175],[3297,3266],[3308,3282],[3314,3291],[3328,3311],[3338,3330],[3346,3347],[3352,3361],[3358,3379],[3364,3399],[3367,3418],[3371,3442],[3371,3456],[3371,3481],[3371,3507],[3369,3550],[3368,3591],[3368,3595],[3367,3609],[3366,3625],[3366,3635],[3367,3645],[3367,3657],[3367,3661],[3368,3669],[3368,3676],[3368,3683],[3366,3731],[3365,3749],[3363,3763],[3362,3774],[3361,3782],[3361,3790],[3360,3795],[3359,3821],[3359,3827],[3358,3839],[3358,3842],[3356,3906],[3356,3914],[3354,3959],[3353,3992],[3352,4009],[3351,4041],[3349,4072],[3347,4110],[3346,4153],[3344,4201],[3341,4267],[3340,4306],[3340,4313],[3340,4320],[3341,4334],[3344,4346],[3346,4358],[3350,4371],[3355,4383],[3360,4394],[3367,4408],[3375,4421],[3384,4431],[3390,4439],[3397,4447],[3410,4458],[3425,4471],[3430,4475],[3441,4483],[3466,4503],[3489,4520],[3510,4536],[3528,4548],[3543,4557],[3558,4566],[3575,4575],[3616,4595],[3642,4608],[3686,4630],[3738,4656],[3792,4684],[3869,4726],[3964,4778],[3996,4796],[4048,4825],[4096,4851],[4130,4867],[4159,4879],[4199,4894],[4265,4917],[4325,4938],[4387,4960],[4410,4969],[4430,4978],[4451,4987],[4509,5018],[4536,5034],[4585,5065],[4680,5125],[4790,5193],[4845,5229],[4882,5249],[4905,5260],[4925,5269],[4931,5272],[4956,5283],[4967,5287],[4974,5289],[4998,5297],[5018,5303],[5035,5308],[5064,5316],[5105,5326],[5131,5333],[5138,5335],[5165,5344],[5183,5351],[5230,5371],[5255,5383],[5274,5393],[5299,5407],[5317,5418],[5330,5426],[5342,5435],[5386,5466],[5425,5495],[5440,5506],[5462,5523],[5474,5534],[5489,5548],[5499,5557],[5508,5567],[5527,5586],[5556,5626],[5579,5662],[5603,5705],[5607,5712],[5619,5733],[5650,5790],[5658,5804],[5670,5827],[5672,5830],[5680,5844],[5682,5848],[5685,5853],[5686,5855],[5696,5874],[5766,6002],[5776,6021],[5788,6042],[5801,6066],[5808,6079],[5817,6096],[5827,6113],[5838,6133],[5840,6137],[5854,6163],[5892,6232],[5904,6250],[5913,6262],[5929,6285],[5941,6301],[5965,6330],[6035,6406],[6052,6424],[6081,6455],[6105,6481],[6119,6496],[6194,6577],[6237,6623],[6341,6735],[6362,6758],[6430,6831],[6451,6853],[6489,6894],[6506,6913],[6522,6932],[6556,6968],[6565,6977],[6575,6988],[6578,6992],[6586,7002],[6603,7022],[6635,7065],[6658,7104],[6682,7154],[6720,7242],[6726,7256],[6747,7301],[6754,7316],[6757,7326],[6760,7335],[6762,7345],[6763,7361],[6762,7380],[6761,7401],[6759,7412],[6757,7425],[6754,7439],[6752,7448],[6745,7466],[6739,7480],[6732,7494],[6723,7509],[6718,7515],[6701,7536],[6692,7544],[6678,7556],[6671,7562],[6666,7566],[6659,7571],[6649,7577],[6645,7579],[6639,7582],[6629,7586],[6614,7592],[6601,7596],[6567,7605],[6486,7626],[6449,7636],[6429,7641],[6423,7643],[6414,7646],[6407,7649],[6401,7652],[6393,7656],[6390,7659],[6384,7663],[6377,7669],[6369,7677],[6363,7684],[6359,7689],[6357,7692],[6355,7694],[6354,7697],[6350,7703],[6345,7715],[6342,7722],[6340,7729],[6339,7734],[6338,7742],[6332,7772],[6332,7773],[6331,7778],[6329,7790],[6328,7796],[6326,7810],[6321,7839],[6327,7846],[6319,7846],[6313,7877],[6307,7912],[6305,7922],[6302,7940],[6301,7946],[6296,7968],[6295,7973],[6293,7979],[6285,7999],[6274,8019],[6270,8026],[6268,8028],[6254,8054],[6228,8103],[6218,8123],[6203,8164],[6190,8213],[6179,8269],[6174,8329],[6172,8388],[6170,8580],[6170,8665],[6173,8710],[6174,8727],[6177,8752],[6188,8825],[6200,8896],[6204,8927],[6212,9003],[6209,9552],[6209,9559],[6209,9572],[6209,9592],[6207,9616],[6208,9659],[6208,9670],[6208,9690],[6208,9729],[6207,9770],[6207,9787],[6206,9813],[6202,9838],[6195,9876],[6181,9936],[6171,9971],[6166,9989],[6163,1e4],[6162,10003],[6122,10151],[6071,10327],[6062,10359],[6052,10404],[6045,10444],[6042,10483],[6043,10528],[6047,10567],[6057,10613],[6068,10653],[6093,10720],[6103,10748],[6116,10778],[6130,10810],[6135,10820],[6174,10894],[6176,10897],[6197,10936],[6226,10990],[6240,11016],[6256,11047],[6262,11057],[6267,11066],[6270,11071],[6273,11076],[6280,11087],[6287,11098],[6294,11108],[6310,11129],[6338,11169],[6349,11184],[6441,11310],[6448,11319],[6553,11463],[6555,11465],[6567,11481],[6757,11750],[6761,11758],[6765,11765],[6775,11784],[6793,11817],[6809,11848],[6878,11979],[6882,11987],[7100,12399],[7121,12437],[7210,12607],[7222,12628],[7231,12642],[7250,12674],[7270,12703],[7290,12730],[7305,12752],[7315,12765],[7340,12799],[7454,12966],[7456,12969],[7564,13149],[7568,13156],[7579,13174],[7591,13193],[7604,13218],[7618,13249],[7628,13281],[7633,13302],[7639,13333],[7643,13355],[7645,13374],[7647,13384],[7648,13391],[7649,13400],[7649,13406],[7650,13481],[7651,13511],[7651,13515],[7651,13519],[7651,13523],[7651,13593],[7652,13617],[7652,13624],[7652,13635],[7652,13690],[7652,13695],[7652,13700],[7652,13706],[7654,13733],[7656,13756],[7659,13782],[7662,13804],[7669,13836],[7670,13841],[7678,13867],[7679,13872],[7680,13875],[7681,13879],[7745,14050],[7754,14072],[7757,14080],[7819,14244],[7822,14251],[7823,14254],[7827,14263],[7865,14362],[7878,14397],[7887,14420],[7945,14574],[7946,14577],[7957,14604],[7979,14658],[8009,14716],[8017,14730],[8162,14932],[8174,14947],[8190,14967],[8199,14979],[8235,15024],[8252,15046],[8319,15130],[8321,15133],[8436,15278],[8443,15288],[8479,15333],[8489,15345],[8523,15388],[8527,15392],[8532,15397],[8535,15401],[8567,15442],[8620,15510],[8623,15514],[8651,15549],[8664,15566],[8682,15589],[8697,15608],[8701,15612],[8831,15776],[8835,15782],[8843,15793],[8851,15803],[8859,15814],[8863,15819],[8866,15824],[8871,15832],[8882,15848],[8886,15854],[8890,15860],[8905,15885],[8915,15901],[8917,15904],[8923,15915],[8929,15927],[9043,16198],[9050,16215],[9055,16228],[9083,16300],[9085,16307],[9096,16334],[9097,16338],[9126,16413],[9131,16426],[9178,16548],[9181,16555],[9199,16599],[9206,16619],[9207,16620],[9241,16708],[9249,16727],[9260,16754],[9271,16778],[9285,16805],[9302,16835],[9319,16863],[9340,16894],[9361,16922],[9371,16934],[9385,16950],[9400,16967],[9417,16986],[9428,16998],[9432,17002],[9436,17006],[9458,17030],[9462,17035],[9471,17044],[9515,17092],[9538,17117],[9546,17126],[9560,17141],[9561,17142],[9573,17154],[9637,17224],[9717,17311],[9785,17387],[9802,17406],[9830,17442],[9847,17465],[9913,17555],[9921,17566],[9947,17602],[9950,17606],[9977,17643],[10002,17676],[10007,17684],[10016,17696],[10018,17698],[10046,17740],[10050,17746],[10058,17759],[10066,17773],[10076,17790],[10080,17799],[10099,17840],[10102,17848],[10108,17863],[10112,17875],[10120,17897],[10122,17906],[10124,17912],[10126,17920],[10126,17921],[10133,17951],[10139,17978],[10161,18121],[10162,18129],[10167,18164],[10169,18183],[10172,18205],[10174,18220],[10175,18227],[10190,18334],[10191,18343],[10197,18378],[10204,18412],[10210,18437],[10216,18459],[10223,18481],[10226,18488],[10241,18528],[10243,18534],[10265,18581],[10281,18610],[10294,18633],[10317,18667],[10378,18752],[10396,18777],[10485,18901],[10494,18912],[10531,18963],[10549,18990],[10555,18999],[10578,19031],[10583,19038],[10593,19051],[10602,19063],[10621,19089],[10625,19095],[10644,19122],[10663,19148],[10670,19157],[10677,19166],[10678,19168],[10684,19175],[10686,19178],[10711,19209],[10714,19212],[10735,19238],[10738,19242],[10763,19273],[10788,19303],[10794,19311],[10806,19325],[10852,19381],[10855,19385],[10864,19396],[10876,19412],[10882,19419],[10892,19433],[10918,19473],[10927,19489],[10937,19507],[10944,19523],[10955,19547],[10961,19562],[10969,19586],[10973,19602],[10979,19626],[10985,19650],[10987,19659],[11007,19763],[11022,19847],[11029,19878],[11036,19906],[11037,19912],[11045,19937],[11048,19947],[11049,19951],[11061,19983],[11064,19991],[11072,20011],[11080,20030],[11086,20043],[11113,20099],[11160,20183],[11164,20190],[11259,20366],[11274,20394],[11302,20445],[11350,20521],[11513,20747],[11538,20778],[11540,20781],[11543,20784],[11551,20793],[11555,20796],[11560,20801],[11564,20805],[11568,20809],[11572,20813],[11577,20817],[11579,20819],[11580,20820],[11585,20823],[11591,20827],[11593,20828],[11604,20839],[11607,20836]],src:["benxi-dandong","nanfen-dandong","shenyang-benxi","shenyang-nanfen"]},{code:"D7631",stops:[["\u6C88\u9633","Shenyang",420,420,0],["\u672C\u6EAA","Benxi",451,453,304],["\u4E39\u4E1C","Dandong",508,508,678]],path:[[3259,2304],[3261,2305],[3247,2330],[3245,2334],[3239,2347],[3237,2351],[3231,2363],[3231,2365],[3230,2367],[3220,2386],[3211,2400],[3202,2415],[3200,2418],[3196,2426],[3192,2432],[3183,2448],[3181,2452],[3180,2455],[3177,2459],[3175,2465],[3174,2467],[3172,2471],[3170,2479],[3124,2620],[3122,2625],[3120,2631],[3110,2659],[3109,2664],[3108,2668],[3107,2672],[3106,2675],[3105,2678],[3104,2682],[3104,2685],[3103,2690],[3102,2695],[3102,2699],[3101,2703],[3101,2707],[3101,2712],[3101,2719],[3102,2725],[3102,2729],[3102,2734],[3103,2738],[3104,2745],[3105,2749],[3106,2754],[3108,2766],[3163,3028],[3166,3045],[3170,3061],[3175,3076],[3179,3089],[3184,3100],[3189,3111],[3198,3128],[3210,3146],[3231,3175],[3297,3266],[3308,3282],[3314,3291],[3328,3311],[3338,3330],[3346,3347],[3352,3361],[3358,3379],[3364,3399],[3367,3418],[3371,3442],[3371,3456],[3371,3481],[3371,3507],[3369,3550],[3368,3591],[3368,3595],[3367,3609],[3366,3625],[3366,3635],[3367,3645],[3367,3657],[3367,3661],[3368,3669],[3368,3676],[3368,3683],[3366,3731],[3365,3749],[3363,3763],[3362,3774],[3361,3782],[3361,3790],[3360,3795],[3359,3821],[3359,3827],[3358,3839],[3358,3842],[3356,3906],[3356,3914],[3354,3959],[3353,3992],[3352,4009],[3351,4041],[3349,4072],[3347,4110],[3346,4153],[3344,4201],[3341,4267],[3340,4306],[3340,4313],[3340,4320],[3341,4334],[3344,4346],[3346,4358],[3350,4371],[3355,4383],[3360,4394],[3367,4408],[3375,4421],[3384,4431],[3390,4439],[3397,4447],[3410,4458],[3425,4471],[3430,4475],[3441,4483],[3466,4503],[3489,4520],[3510,4536],[3528,4548],[3543,4557],[3558,4566],[3575,4575],[3616,4595],[3642,4608],[3686,4630],[3738,4656],[3792,4684],[3869,4726],[3964,4778],[3996,4796],[4048,4825],[4096,4851],[4130,4867],[4159,4879],[4199,4894],[4265,4917],[4325,4938],[4387,4960],[4410,4969],[4430,4978],[4451,4987],[4509,5018],[4536,5034],[4585,5065],[4680,5125],[4790,5193],[4845,5229],[4882,5249],[4905,5260],[4925,5269],[4931,5272],[4956,5283],[4967,5287],[4974,5289],[4998,5297],[5018,5303],[5035,5308],[5064,5316],[5105,5326],[5131,5333],[5138,5335],[5165,5344],[5183,5351],[5230,5371],[5255,5383],[5274,5393],[5299,5407],[5317,5418],[5330,5426],[5342,5435],[5386,5466],[5425,5495],[5440,5506],[5462,5523],[5474,5534],[5489,5548],[5499,5557],[5508,5567],[5527,5586],[5556,5626],[5579,5662],[5603,5705],[5607,5712],[5619,5733],[5650,5790],[5658,5804],[5670,5827],[5672,5830],[5680,5844],[5682,5848],[5685,5853],[5686,5855],[5696,5874],[5766,6002],[5776,6021],[5788,6042],[5801,6066],[5808,6079],[5817,6096],[5827,6113],[5838,6133],[5840,6137],[5854,6163],[5892,6232],[5904,6250],[5913,6262],[5929,6285],[5941,6301],[5965,6330],[6035,6406],[6052,6424],[6081,6455],[6105,6481],[6119,6496],[6194,6577],[6237,6623],[6341,6735],[6362,6758],[6430,6831],[6451,6853],[6489,6894],[6506,6913],[6522,6932],[6556,6968],[6565,6977],[6575,6988],[6578,6992],[6586,7002],[6603,7022],[6635,7065],[6658,7104],[6682,7154],[6720,7242],[6726,7256],[6747,7301],[6754,7316],[6757,7326],[6760,7335],[6762,7345],[6763,7361],[6762,7380],[6761,7401],[6759,7412],[6757,7425],[6754,7439],[6752,7448],[6745,7466],[6739,7480],[6732,7494],[6723,7509],[6718,7515],[6701,7536],[6692,7544],[6678,7556],[6671,7562],[6666,7566],[6659,7571],[6649,7577],[6645,7579],[6639,7582],[6629,7586],[6614,7592],[6601,7596],[6567,7605],[6486,7626],[6449,7636],[6429,7641],[6423,7643],[6414,7646],[6407,7649],[6401,7652],[6393,7656],[6390,7659],[6384,7663],[6377,7669],[6369,7677],[6363,7684],[6359,7689],[6357,7692],[6355,7694],[6354,7697],[6350,7703],[6345,7715],[6342,7722],[6340,7729],[6339,7734],[6338,7742],[6332,7772],[6332,7773],[6331,7778],[6329,7790],[6328,7796],[6326,7810],[6321,7839],[6327,7846],[6319,7846],[6313,7877],[6307,7912],[6305,7922],[6302,7940],[6301,7946],[6296,7968],[6295,7973],[6293,7979],[6285,7999],[6274,8019],[6270,8026],[6268,8028],[6254,8054],[6228,8103],[6218,8123],[6203,8164],[6190,8213],[6179,8269],[6174,8329],[6172,8388],[6170,8580],[6170,8665],[6173,8710],[6174,8727],[6177,8752],[6188,8825],[6200,8896],[6204,8927],[6212,9003],[6209,9552],[6209,9559],[6209,9572],[6209,9592],[6208,9659],[6208,9670],[6208,9690],[6208,9729],[6207,9770],[6207,9787],[6206,9813],[6202,9838],[6195,9876],[6181,9936],[6171,9971],[6166,9989],[6163,1e4],[6162,10003],[6122,10151],[6071,10327],[6062,10359],[6052,10404],[6045,10444],[6042,10483],[6043,10528],[6047,10567],[6057,10613],[6068,10653],[6093,10720],[6103,10748],[6116,10778],[6130,10810],[6135,10820],[6174,10894],[6176,10897],[6197,10936],[6226,10990],[6240,11016],[6256,11047],[6262,11057],[6267,11066],[6270,11071],[6273,11076],[6280,11087],[6287,11098],[6294,11108],[6310,11129],[6338,11169],[6349,11184],[6441,11310],[6448,11319],[6553,11463],[6555,11465],[6567,11481],[6757,11750],[6761,11758],[6765,11765],[6775,11784],[6793,11817],[6809,11848],[6878,11979],[6882,11987],[7100,12399],[7121,12437],[7210,12607],[7222,12628],[7231,12642],[7250,12674],[7270,12703],[7290,12730],[7305,12752],[7315,12765],[7340,12799],[7454,12966],[7456,12969],[7564,13149],[7568,13156],[7579,13174],[7591,13193],[7604,13218],[7618,13249],[7628,13281],[7633,13302],[7639,13333],[7643,13355],[7645,13374],[7647,13384],[7648,13391],[7649,13400],[7649,13406],[7650,13481],[7651,13511],[7651,13515],[7651,13519],[7651,13523],[7651,13593],[7652,13617],[7652,13624],[7652,13635],[7652,13690],[7652,13695],[7652,13700],[7652,13706],[7654,13733],[7656,13756],[7659,13782],[7662,13804],[7669,13836],[7670,13841],[7678,13867],[7679,13872],[7680,13875],[7681,13879],[7745,14050],[7754,14072],[7757,14080],[7819,14244],[7822,14251],[7823,14254],[7827,14263],[7865,14362],[7878,14397],[7887,14420],[7945,14574],[7946,14577],[7957,14604],[7979,14658],[8009,14716],[8017,14730],[8162,14932],[8174,14947],[8190,14967],[8199,14979],[8235,15024],[8252,15046],[8319,15130],[8321,15133],[8436,15278],[8443,15288],[8479,15333],[8489,15345],[8523,15388],[8527,15392],[8532,15397],[8535,15401],[8567,15442],[8620,15510],[8623,15514],[8651,15549],[8664,15566],[8682,15589],[8697,15608],[8701,15612],[8831,15776],[8835,15782],[8843,15793],[8851,15803],[8859,15814],[8863,15819],[8866,15824],[8871,15832],[8882,15848],[8886,15854],[8890,15860],[8905,15885],[8915,15901],[8917,15904],[8923,15915],[8929,15927],[9043,16198],[9050,16215],[9055,16228],[9083,16300],[9085,16307],[9096,16334],[9097,16338],[9126,16413],[9131,16426],[9178,16548],[9181,16555],[9199,16599],[9206,16619],[9207,16620],[9241,16708],[9249,16727],[9260,16754],[9271,16778],[9285,16805],[9302,16835],[9319,16863],[9340,16894],[9361,16922],[9371,16934],[9385,16950],[9400,16967],[9417,16986],[9428,16998],[9432,17002],[9436,17006],[9458,17030],[9462,17035],[9471,17044],[9515,17092],[9538,17117],[9546,17126],[9560,17141],[9561,17142],[9573,17154],[9637,17224],[9717,17311],[9785,17387],[9802,17406],[9830,17442],[9847,17465],[9913,17555],[9921,17566],[9947,17602],[9950,17606],[9977,17643],[10002,17676],[10007,17684],[10016,17696],[10018,17698],[10046,17740],[10050,17746],[10058,17759],[10066,17773],[10076,17790],[10080,17799],[10099,17840],[10102,17848],[10108,17863],[10112,17875],[10120,17897],[10122,17906],[10124,17912],[10126,17920],[10126,17921],[10133,17951],[10139,17978],[10161,18121],[10162,18129],[10167,18164],[10169,18183],[10172,18205],[10174,18220],[10175,18227],[10190,18334],[10191,18343],[10197,18378],[10204,18412],[10210,18437],[10216,18459],[10223,18481],[10226,18488],[10241,18528],[10243,18534],[10265,18581],[10281,18610],[10294,18633],[10317,18667],[10378,18752],[10396,18777],[10485,18901],[10494,18912],[10531,18963],[10549,18990],[10555,18999],[10578,19031],[10583,19038],[10593,19051],[10602,19063],[10621,19089],[10625,19095],[10644,19122],[10663,19148],[10670,19157],[10677,19166],[10678,19168],[10684,19175],[10686,19178],[10711,19209],[10714,19212],[10735,19238],[10738,19242],[10763,19273],[10788,19303],[10794,19311],[10806,19325],[10852,19381],[10855,19385],[10864,19396],[10876,19412],[10882,19419],[10892,19433],[10918,19473],[10927,19489],[10937,19507],[10944,19523],[10955,19547],[10961,19562],[10969,19586],[10973,19602],[10979,19626],[10985,19650],[10987,19659],[11007,19763],[11022,19847],[11029,19878],[11036,19906],[11037,19912],[11045,19937],[11048,19947],[11049,19951],[11061,19983],[11064,19991],[11072,20011],[11080,20030],[11086,20043],[11113,20099],[11160,20183],[11164,20190],[11259,20366],[11274,20394],[11302,20445],[11350,20521],[11513,20747],[11538,20778],[11540,20781],[11543,20784],[11551,20793],[11555,20796],[11560,20801],[11564,20805],[11568,20809],[11572,20813],[11577,20817],[11579,20819],[11580,20820],[11585,20823],[11591,20827],[11593,20828],[11604,20839],[11607,20836]],src:["benxi-dandong","shenyang-benxi"]},{code:"D7620",stops:[["\u4E39\u4E1C","Dandong",816,816,0],["\u672C\u6EAA","Benxi",859,861,374],["\u6C88\u9633","Shenyang",893,893,678]],path:[[11607,20836],[11604,20839],[11593,20828],[11591,20827],[11585,20823],[11580,20820],[11579,20819],[11577,20817],[11572,20813],[11568,20809],[11564,20805],[11560,20801],[11555,20796],[11551,20793],[11543,20784],[11540,20781],[11538,20778],[11513,20747],[11350,20521],[11302,20445],[11274,20394],[11259,20366],[11164,20190],[11160,20183],[11113,20099],[11086,20043],[11080,20030],[11072,20011],[11064,19991],[11061,19983],[11049,19951],[11048,19947],[11045,19937],[11037,19912],[11036,19906],[11029,19878],[11022,19847],[11007,19763],[10987,19659],[10985,19650],[10979,19626],[10973,19602],[10969,19586],[10961,19562],[10955,19547],[10944,19523],[10937,19507],[10927,19489],[10918,19473],[10892,19433],[10882,19419],[10876,19412],[10864,19396],[10855,19385],[10852,19381],[10806,19325],[10794,19311],[10788,19303],[10763,19273],[10738,19242],[10735,19238],[10714,19212],[10711,19209],[10686,19178],[10684,19175],[10678,19168],[10677,19166],[10670,19157],[10663,19148],[10644,19122],[10625,19095],[10621,19089],[10602,19063],[10593,19051],[10583,19038],[10578,19031],[10555,18999],[10549,18990],[10531,18963],[10494,18912],[10485,18901],[10396,18777],[10378,18752],[10317,18667],[10294,18633],[10281,18610],[10265,18581],[10243,18534],[10241,18528],[10226,18488],[10223,18481],[10216,18459],[10210,18437],[10204,18412],[10197,18378],[10191,18343],[10190,18334],[10175,18227],[10174,18220],[10172,18205],[10169,18183],[10167,18164],[10162,18129],[10161,18121],[10139,17978],[10133,17951],[10126,17921],[10126,17920],[10124,17912],[10122,17906],[10120,17897],[10112,17875],[10108,17863],[10102,17848],[10099,17840],[10080,17799],[10076,17790],[10066,17773],[10058,17759],[10050,17746],[10046,17740],[10018,17698],[10016,17696],[10007,17684],[10002,17676],[9977,17643],[9950,17606],[9947,17602],[9921,17566],[9913,17555],[9847,17465],[9830,17442],[9802,17406],[9785,17387],[9717,17311],[9637,17224],[9573,17154],[9561,17142],[9560,17141],[9546,17126],[9538,17117],[9515,17092],[9471,17044],[9462,17035],[9458,17030],[9436,17006],[9432,17002],[9428,16998],[9417,16986],[9400,16967],[9385,16950],[9371,16934],[9361,16922],[9340,16894],[9319,16863],[9302,16835],[9285,16805],[9271,16778],[9260,16754],[9249,16727],[9241,16708],[9207,16620],[9206,16619],[9199,16599],[9181,16555],[9178,16548],[9131,16426],[9126,16413],[9097,16338],[9096,16334],[9085,16307],[9083,16300],[9055,16228],[9050,16215],[9043,16198],[8929,15927],[8923,15915],[8917,15904],[8915,15901],[8905,15885],[8890,15860],[8886,15854],[8882,15848],[8871,15832],[8866,15824],[8863,15819],[8859,15814],[8851,15803],[8843,15793],[8835,15782],[8831,15776],[8701,15612],[8697,15608],[8682,15589],[8664,15566],[8651,15549],[8623,15514],[8620,15510],[8567,15442],[8535,15401],[8532,15397],[8527,15392],[8523,15388],[8489,15345],[8479,15333],[8443,15288],[8436,15278],[8321,15133],[8319,15130],[8252,15046],[8235,15024],[8199,14979],[8190,14967],[8174,14947],[8162,14932],[8017,14730],[8009,14716],[7979,14658],[7957,14604],[7946,14577],[7945,14574],[7887,14420],[7878,14397],[7865,14362],[7827,14263],[7823,14254],[7822,14251],[7819,14244],[7757,14080],[7754,14072],[7745,14050],[7681,13879],[7680,13875],[7679,13872],[7678,13867],[7670,13841],[7669,13836],[7662,13804],[7659,13782],[7656,13756],[7654,13733],[7652,13706],[7652,13700],[7652,13695],[7652,13690],[7652,13635],[7652,13624],[7652,13617],[7651,13593],[7651,13523],[7651,13519],[7651,13515],[7651,13511],[7650,13481],[7649,13406],[7649,13400],[7648,13391],[7647,13384],[7645,13374],[7643,13355],[7639,13333],[7633,13302],[7628,13281],[7618,13249],[7604,13218],[7591,13193],[7579,13174],[7568,13156],[7564,13149],[7456,12969],[7454,12966],[7340,12799],[7315,12765],[7305,12752],[7290,12730],[7270,12703],[7250,12674],[7231,12642],[7222,12628],[7210,12607],[7121,12437],[7100,12399],[6882,11987],[6878,11979],[6809,11848],[6793,11817],[6775,11784],[6765,11765],[6761,11758],[6757,11750],[6567,11481],[6555,11465],[6553,11463],[6448,11319],[6441,11310],[6349,11184],[6338,11169],[6310,11129],[6294,11108],[6287,11098],[6280,11087],[6273,11076],[6270,11071],[6267,11066],[6262,11057],[6256,11047],[6240,11016],[6226,10990],[6197,10936],[6176,10897],[6174,10894],[6135,10820],[6130,10810],[6116,10778],[6103,10748],[6093,10720],[6068,10653],[6057,10613],[6047,10567],[6043,10528],[6042,10483],[6045,10444],[6052,10404],[6062,10359],[6071,10327],[6122,10151],[6162,10003],[6163,1e4],[6166,9989],[6171,9971],[6181,9936],[6195,9876],[6202,9838],[6206,9813],[6207,9787],[6207,9770],[6208,9729],[6208,9690],[6208,9670],[6208,9659],[6209,9592],[6209,9572],[6209,9559],[6209,9552],[6212,9003],[6204,8927],[6200,8896],[6188,8825],[6177,8752],[6174,8727],[6173,8710],[6170,8665],[6170,8580],[6172,8388],[6174,8329],[6179,8269],[6190,8213],[6203,8164],[6218,8123],[6228,8103],[6254,8054],[6268,8028],[6270,8026],[6274,8019],[6285,7999],[6293,7979],[6295,7973],[6296,7968],[6301,7946],[6302,7940],[6305,7922],[6307,7912],[6313,7877],[6319,7846],[6327,7846],[6321,7839],[6326,7810],[6328,7796],[6329,7790],[6331,7778],[6332,7773],[6332,7772],[6338,7742],[6339,7734],[6340,7729],[6342,7722],[6345,7715],[6350,7703],[6354,7697],[6355,7694],[6357,7692],[6359,7689],[6363,7684],[6369,7677],[6377,7669],[6384,7663],[6390,7659],[6393,7656],[6401,7652],[6407,7649],[6414,7646],[6423,7643],[6429,7641],[6449,7636],[6486,7626],[6567,7605],[6601,7596],[6614,7592],[6629,7586],[6639,7582],[6645,7579],[6649,7577],[6659,7571],[6666,7566],[6671,7562],[6678,7556],[6692,7544],[6701,7536],[6718,7515],[6723,7509],[6732,7494],[6739,7480],[6745,7466],[6752,7448],[6754,7439],[6757,7425],[6759,7412],[6761,7401],[6762,7380],[6763,7361],[6762,7345],[6760,7335],[6757,7326],[6754,7316],[6747,7301],[6726,7256],[6720,7242],[6682,7154],[6658,7104],[6635,7065],[6603,7022],[6586,7002],[6578,6992],[6575,6988],[6565,6977],[6556,6968],[6522,6932],[6506,6913],[6489,6894],[6451,6853],[6430,6831],[6362,6758],[6341,6735],[6237,6623],[6194,6577],[6119,6496],[6105,6481],[6081,6455],[6052,6424],[6035,6406],[5965,6330],[5941,6301],[5929,6285],[5913,6262],[5904,6250],[5892,6232],[5854,6163],[5840,6137],[5838,6133],[5827,6113],[5817,6096],[5808,6079],[5801,6066],[5788,6042],[5776,6021],[5766,6002],[5696,5874],[5686,5855],[5685,5853],[5682,5848],[5680,5844],[5672,5830],[5670,5827],[5658,5804],[5650,5790],[5619,5733],[5607,5712],[5603,5705],[5579,5662],[5556,5626],[5527,5586],[5508,5567],[5499,5557],[5489,5548],[5474,5534],[5462,5523],[5440,5506],[5425,5495],[5386,5466],[5342,5435],[5330,5426],[5317,5418],[5299,5407],[5274,5393],[5255,5383],[5230,5371],[5183,5351],[5165,5344],[5138,5335],[5131,5333],[5105,5326],[5064,5316],[5035,5308],[5018,5303],[4998,5297],[4974,5289],[4967,5287],[4956,5283],[4931,5272],[4925,5269],[4905,5260],[4882,5249],[4845,5229],[4790,5193],[4680,5125],[4585,5065],[4536,5034],[4509,5018],[4451,4987],[4430,4978],[4410,4969],[4387,4960],[4325,4938],[4265,4917],[4199,4894],[4159,4879],[4130,4867],[4096,4851],[4048,4825],[3996,4796],[3964,4778],[3869,4726],[3792,4684],[3738,4656],[3686,4630],[3642,4608],[3616,4595],[3575,4575],[3558,4566],[3543,4557],[3528,4548],[3510,4536],[3489,4520],[3466,4503],[3441,4483],[3430,4475],[3425,4471],[3410,4458],[3397,4447],[3390,4439],[3384,4431],[3375,4421],[3367,4408],[3360,4394],[3355,4383],[3350,4371],[3346,4358],[3344,4346],[3341,4334],[3340,4320],[3340,4313],[3340,4306],[3341,4267],[3344,4201],[3346,4153],[3347,4110],[3349,4072],[3351,4041],[3352,4009],[3353,3992],[3354,3959],[3356,3914],[3356,3906],[3358,3842],[3358,3839],[3359,3827],[3359,3821],[3360,3795],[3361,3790],[3361,3782],[3362,3774],[3363,3763],[3365,3749],[3366,3731],[3368,3683],[3368,3676],[3368,3669],[3367,3661],[3367,3657],[3367,3645],[3366,3635],[3366,3625],[3367,3609],[3368,3595],[3368,3591],[3369,3550],[3371,3507],[3371,3481],[3371,3456],[3371,3442],[3367,3418],[3364,3399],[3358,3379],[3352,3361],[3346,3347],[3338,3330],[3328,3311],[3314,3291],[3308,3282],[3297,3266],[3231,3175],[3210,3146],[3198,3128],[3189,3111],[3184,3100],[3179,3089],[3175,3076],[3170,3061],[3166,3045],[3163,3028],[3108,2766],[3106,2754],[3105,2749],[3104,2745],[3103,2738],[3102,2734],[3102,2729],[3102,2725],[3101,2719],[3101,2712],[3101,2707],[3101,2703],[3102,2699],[3102,2695],[3103,2690],[3104,2685],[3104,2682],[3105,2678],[3106,2675],[3107,2672],[3108,2668],[3109,2664],[3110,2659],[3120,2631],[3122,2625],[3124,2620],[3170,2479],[3172,2471],[3174,2467],[3175,2465],[3177,2459],[3180,2455],[3181,2452],[3183,2448],[3192,2432],[3196,2426],[3200,2418],[3202,2415],[3211,2400],[3220,2386],[3230,2367],[3231,2365],[3231,2363],[3237,2351],[3239,2347],[3245,2334],[3247,2330],[3261,2305],[3259,2304]],src:["benxi-shenyang","dandong-benxi"]},{code:"D7638",stops:[["\u4E39\u4E1C","Dandong",1214,1214,0],["\u672C\u6EAA","Benxi",1257,1260,374],["\u6C88\u9633\u5317","Shenyang North",1296,1296,742]],path:[[11607,20836],[11604,20839],[11593,20828],[11591,20827],[11585,20823],[11580,20820],[11579,20819],[11577,20817],[11572,20813],[11568,20809],[11564,20805],[11560,20801],[11555,20796],[11551,20793],[11543,20784],[11540,20781],[11538,20778],[11513,20747],[11350,20521],[11302,20445],[11274,20394],[11259,20366],[11164,20190],[11160,20183],[11113,20099],[11086,20043],[11080,20030],[11072,20011],[11064,19991],[11061,19983],[11049,19951],[11048,19947],[11045,19937],[11037,19912],[11036,19906],[11029,19878],[11022,19847],[11007,19763],[10987,19659],[10985,19650],[10979,19626],[10973,19602],[10969,19586],[10961,19562],[10955,19547],[10944,19523],[10937,19507],[10927,19489],[10918,19473],[10892,19433],[10882,19419],[10876,19412],[10864,19396],[10855,19385],[10852,19381],[10806,19325],[10794,19311],[10788,19303],[10763,19273],[10738,19242],[10735,19238],[10714,19212],[10711,19209],[10686,19178],[10684,19175],[10678,19168],[10677,19166],[10670,19157],[10663,19148],[10644,19122],[10625,19095],[10621,19089],[10602,19063],[10593,19051],[10583,19038],[10578,19031],[10555,18999],[10549,18990],[10531,18963],[10494,18912],[10485,18901],[10396,18777],[10378,18752],[10317,18667],[10294,18633],[10281,18610],[10265,18581],[10243,18534],[10241,18528],[10226,18488],[10223,18481],[10216,18459],[10210,18437],[10204,18412],[10197,18378],[10191,18343],[10190,18334],[10175,18227],[10174,18220],[10172,18205],[10169,18183],[10167,18164],[10162,18129],[10161,18121],[10139,17978],[10133,17951],[10126,17921],[10126,17920],[10124,17912],[10122,17906],[10120,17897],[10112,17875],[10108,17863],[10102,17848],[10099,17840],[10080,17799],[10076,17790],[10066,17773],[10058,17759],[10050,17746],[10046,17740],[10018,17698],[10016,17696],[10007,17684],[10002,17676],[9977,17643],[9950,17606],[9947,17602],[9921,17566],[9913,17555],[9847,17465],[9830,17442],[9802,17406],[9785,17387],[9717,17311],[9637,17224],[9573,17154],[9561,17142],[9560,17141],[9546,17126],[9538,17117],[9515,17092],[9471,17044],[9462,17035],[9458,17030],[9436,17006],[9432,17002],[9428,16998],[9417,16986],[9400,16967],[9385,16950],[9371,16934],[9361,16922],[9340,16894],[9319,16863],[9302,16835],[9285,16805],[9271,16778],[9260,16754],[9249,16727],[9241,16708],[9207,16620],[9206,16619],[9199,16599],[9181,16555],[9178,16548],[9131,16426],[9126,16413],[9097,16338],[9096,16334],[9085,16307],[9083,16300],[9055,16228],[9050,16215],[9043,16198],[8929,15927],[8923,15915],[8917,15904],[8915,15901],[8905,15885],[8890,15860],[8886,15854],[8882,15848],[8871,15832],[8866,15824],[8863,15819],[8859,15814],[8851,15803],[8843,15793],[8835,15782],[8831,15776],[8701,15612],[8697,15608],[8682,15589],[8664,15566],[8651,15549],[8623,15514],[8620,15510],[8567,15442],[8535,15401],[8532,15397],[8527,15392],[8523,15388],[8489,15345],[8479,15333],[8443,15288],[8436,15278],[8321,15133],[8319,15130],[8252,15046],[8235,15024],[8199,14979],[8190,14967],[8174,14947],[8162,14932],[8017,14730],[8009,14716],[7979,14658],[7957,14604],[7946,14577],[7945,14574],[7887,14420],[7878,14397],[7865,14362],[7827,14263],[7823,14254],[7822,14251],[7819,14244],[7757,14080],[7754,14072],[7745,14050],[7681,13879],[7680,13875],[7679,13872],[7678,13867],[7670,13841],[7669,13836],[7662,13804],[7659,13782],[7656,13756],[7654,13733],[7652,13706],[7652,13700],[7652,13695],[7652,13690],[7652,13635],[7652,13624],[7652,13617],[7651,13593],[7651,13523],[7651,13519],[7651,13515],[7651,13511],[7650,13481],[7649,13406],[7649,13400],[7648,13391],[7647,13384],[7645,13374],[7643,13355],[7639,13333],[7633,13302],[7628,13281],[7618,13249],[7604,13218],[7591,13193],[7579,13174],[7568,13156],[7564,13149],[7456,12969],[7454,12966],[7340,12799],[7315,12765],[7305,12752],[7290,12730],[7270,12703],[7250,12674],[7231,12642],[7222,12628],[7210,12607],[7121,12437],[7100,12399],[6882,11987],[6878,11979],[6809,11848],[6793,11817],[6775,11784],[6765,11765],[6761,11758],[6757,11750],[6567,11481],[6555,11465],[6553,11463],[6448,11319],[6441,11310],[6349,11184],[6338,11169],[6310,11129],[6294,11108],[6287,11098],[6280,11087],[6273,11076],[6270,11071],[6267,11066],[6262,11057],[6256,11047],[6240,11016],[6226,10990],[6197,10936],[6176,10897],[6174,10894],[6135,10820],[6130,10810],[6116,10778],[6103,10748],[6093,10720],[6068,10653],[6057,10613],[6047,10567],[6043,10528],[6042,10483],[6045,10444],[6052,10404],[6062,10359],[6071,10327],[6122,10151],[6162,10003],[6163,1e4],[6166,9989],[6171,9971],[6181,9936],[6195,9876],[6202,9838],[6206,9813],[6207,9787],[6207,9770],[6208,9729],[6208,9690],[6208,9670],[6208,9659],[6209,9592],[6209,9572],[6209,9559],[6209,9552],[6212,9003],[6204,8927],[6200,8896],[6188,8825],[6177,8752],[6174,8727],[6173,8710],[6170,8665],[6170,8580],[6172,8388],[6174,8329],[6179,8269],[6190,8213],[6203,8164],[6218,8123],[6228,8103],[6254,8054],[6268,8028],[6270,8026],[6274,8019],[6285,7999],[6293,7979],[6295,7973],[6296,7968],[6301,7946],[6302,7940],[6305,7922],[6307,7912],[6313,7877],[6319,7846],[6327,7846],[6321,7839],[6326,7810],[6328,7796],[6329,7790],[6331,7778],[6332,7773],[6332,7772],[6338,7742],[6339,7734],[6340,7729],[6342,7722],[6345,7715],[6350,7703],[6354,7697],[6355,7694],[6357,7692],[6359,7689],[6363,7684],[6369,7677],[6377,7669],[6384,7663],[6390,7659],[6393,7656],[6401,7652],[6407,7649],[6414,7646],[6423,7643],[6429,7641],[6449,7636],[6486,7626],[6567,7605],[6601,7596],[6614,7592],[6629,7586],[6639,7582],[6645,7579],[6649,7577],[6659,7571],[6666,7566],[6671,7562],[6678,7556],[6692,7544],[6701,7536],[6718,7515],[6723,7509],[6732,7494],[6739,7480],[6745,7466],[6752,7448],[6754,7439],[6757,7425],[6759,7412],[6761,7401],[6762,7380],[6763,7361],[6762,7345],[6760,7335],[6757,7326],[6754,7316],[6747,7301],[6726,7256],[6720,7242],[6682,7154],[6658,7104],[6635,7065],[6603,7022],[6586,7002],[6578,6992],[6575,6988],[6565,6977],[6556,6968],[6522,6932],[6506,6913],[6489,6894],[6451,6853],[6430,6831],[6362,6758],[6341,6735],[6237,6623],[6194,6577],[6119,6496],[6105,6481],[6081,6455],[6052,6424],[6035,6406],[5965,6330],[5941,6301],[5929,6285],[5913,6262],[5904,6250],[5892,6232],[5854,6163],[5840,6137],[5838,6133],[5827,6113],[5817,6096],[5808,6079],[5801,6066],[5788,6042],[5776,6021],[5766,6002],[5696,5874],[5686,5855],[5685,5853],[5682,5848],[5680,5844],[5672,5830],[5670,5827],[5658,5804],[5650,5790],[5619,5733],[5607,5712],[5603,5705],[5579,5662],[5556,5626],[5527,5586],[5508,5567],[5499,5557],[5489,5548],[5474,5534],[5462,5523],[5440,5506],[5425,5495],[5386,5466],[5342,5435],[5330,5426],[5317,5418],[5299,5407],[5274,5393],[5255,5383],[5230,5371],[5183,5351],[5165,5344],[5138,5335],[5131,5333],[5105,5326],[5064,5316],[5035,5308],[5018,5303],[4998,5297],[4974,5289],[4967,5287],[4956,5283],[4931,5272],[4925,5269],[4905,5260],[4882,5249],[4845,5229],[4790,5193],[4680,5125],[4585,5065],[4536,5034],[4509,5018],[4451,4987],[4430,4978],[4410,4969],[4387,4960],[4325,4938],[4265,4917],[4199,4894],[4159,4879],[4130,4867],[4096,4851],[4048,4825],[3996,4796],[3964,4778],[3869,4726],[3792,4684],[3738,4656],[3686,4630],[3642,4608],[3616,4595],[3575,4575],[3558,4566],[3543,4557],[3528,4548],[3510,4536],[3489,4520],[3466,4503],[3441,4483],[3430,4475],[3425,4471],[3410,4458],[3397,4447],[3390,4439],[3384,4431],[3375,4421],[3367,4408],[3360,4394],[3355,4383],[3350,4371],[3346,4358],[3344,4346],[3341,4334],[3340,4320],[3340,4313],[3340,4306],[3341,4267],[3344,4201],[3346,4153],[3347,4110],[3349,4072],[3351,4041],[3352,4009],[3353,3992],[3354,3959],[3356,3914],[3356,3906],[3358,3842],[3358,3839],[3359,3827],[3359,3821],[3360,3795],[3361,3790],[3361,3782],[3362,3774],[3363,3763],[3365,3749],[3366,3731],[3368,3683],[3368,3676],[3368,3669],[3367,3661],[3367,3657],[3367,3645],[3366,3635],[3366,3625],[3367,3609],[3368,3595],[3368,3591],[3369,3550],[3371,3507],[3371,3481],[3371,3456],[3371,3442],[3367,3418],[3364,3399],[3358,3379],[3352,3361],[3346,3347],[3338,3330],[3328,3311],[3314,3291],[3308,3282],[3297,3266],[3231,3175],[3210,3146],[3198,3128],[3189,3111],[3184,3100],[3179,3089],[3175,3076],[3170,3061],[3166,3045],[3163,3028],[3108,2766],[3106,2754],[3105,2749],[3104,2745],[3103,2738],[3102,2734],[3102,2729],[3102,2725],[3101,2719],[3101,2712],[3101,2707],[3101,2703],[3102,2699],[3102,2695],[3103,2690],[3104,2685],[3104,2682],[3105,2678],[3106,2675],[3107,2672],[3108,2668],[3109,2664],[3110,2659],[3120,2631],[3122,2625],[3124,2620],[3170,2479],[3172,2471],[3174,2467],[3175,2465],[3177,2459],[3180,2455],[3181,2452],[3183,2448],[3192,2432],[3196,2426],[3200,2418],[3202,2415],[3211,2400],[3213,2395],[3214,2393],[3215,2391],[3216,2389],[3217,2387],[3218,2385],[3219,2382],[3220,2379],[3224,2370],[3234,2345],[3235,2341],[3237,2336],[3238,2334],[3239,2331],[3240,2329],[3256,2303],[3256,2302],[3265,2286],[3267,2284],[3268,2281],[3270,2279],[3271,2277],[3280,2266],[3288,2255],[3291,2251],[3292,2249],[3294,2246],[3296,2242],[3321,2198],[3336,2173],[3337,2171],[3338,2169],[3340,2166],[3341,2165],[3345,2160],[3348,2156],[3350,2153],[3353,2151],[3356,2148],[3360,2145],[3362,2143],[3374,2134],[3389,2123],[3393,2120],[3396,2117],[3400,2114],[3404,2112],[3407,2109],[3411,2107],[3413,2106],[3415,2105],[3418,2103],[3421,2102],[3426,2099],[3435,2094],[3439,2093],[3444,2091],[3448,2089],[3452,2087],[3456,2086],[3460,2084],[3462,2084],[3487,2076],[3492,2075],[3495,2074],[3503,2071],[3542,2059],[3546,2057],[3550,2055],[3551,2055],[3555,2053],[3563,2049],[3607,2029],[3607,2028]],src:["benxi-shenyang","dandong-benxi"]},{code:"D8074",stops:[["\u6C88\u9633","Shenyang",995,995,0],["\u8FBD\u4E2D","Liaozhong",1027,1029,222],["\u9526\u5DDE\u5317","Jinzhou North",1087,1087,555]],path:[[3259,2304],[3261,2305],[3283,2267],[3285,2264],[3295,2247],[3300,2237],[3302,2233],[3306,2226],[3317,2208],[3323,2197],[3325,2194],[3326,2192],[3328,2189],[3330,2187],[3332,2185],[3335,2182],[3337,2180],[3347,2171],[3350,2169],[3351,2168],[3353,2165],[3355,2163],[3356,2161],[3357,2159],[3358,2156],[3359,2154],[3360,2152],[3360,2149],[3360,2147],[3360,2144],[3362,2143],[3374,2134],[3389,2123],[3393,2120],[3396,2117],[3400,2114],[3404,2112],[3407,2109],[3411,2107],[3413,2105],[3411,2106],[3405,2109],[3402,2111],[3399,2112],[3396,2113],[3393,2114],[3390,2115],[3388,2116],[3385,2116],[3382,2117],[3379,2117],[3376,2117],[3373,2117],[3369,2117],[3354,2115],[3350,2114],[3346,2114],[3342,2113],[3335,2111],[3328,2109],[3168,2056],[3034,2012],[2988,1997],[2981,1994],[2974,1991],[2967,1988],[2960,1984],[2953,1980],[2946,1977],[2940,1972],[2932,1967],[2925,1961],[2829,1882],[2791,1851],[2784,1845],[2759,1823],[2740,1805],[2728,1793],[2704,1767],[2698,1760],[2685,1746],[2678,1740],[2674,1735],[2667,1727],[2661,1721],[2655,1714],[2635,1690],[2630,1684],[2626,1679],[2622,1674],[2617,1669],[2614,1666],[2610,1662],[2607,1659],[2604,1656],[2600,1653],[2596,1650],[2592,1647],[2587,1644],[2583,1641],[2579,1639],[2573,1636],[2568,1633],[2563,1631],[2558,1629],[2553,1627],[2547,1626],[2541,1624],[2535,1622],[2530,1621],[2525,1621],[2518,1620],[2512,1620],[2504,1619],[2497,1620],[2492,1620],[2486,1620],[2481,1621],[2476,1622],[2468,1623],[2442,1629],[2430,1632],[2422,1634],[2408,1637],[2400,1639],[2381,1644],[2374,1646],[2354,1652],[2341,1657],[2328,1662],[2311,1670],[2304,1673],[2300,1675],[2298,1676],[2293,1678],[2287,1681],[2283,1684],[2259,1698],[2242,1711],[2216,1732],[2201,1747],[2166,1783],[2097,1855],[2060,1886],[2026,1912],[2008,1925],[2002,1929],[1978,1943],[1967,1950],[1961,1953],[1948,1960],[1732,2075],[1727,2078],[1703,2090],[1702,2091],[1662,2113],[1612,2139],[1572,2160],[1548,2175],[1525,2190],[1500,2207],[1478,2223],[1455,2241],[1437,2256],[1416,2276],[1337,2349],[1328,2357],[1274,2407],[1247,2432],[1206,2465],[1186,2481],[1017,2602],[835,2732],[816,2746],[812,2750],[784,2772],[750,2803],[621,2932],[538,3013],[521,3029],[497,3050],[495,3051],[350,3165],[304,3201],[-159,3616],[-415,3846],[-452,3878],[-471,3894],[-781,4130],[-873,4202],[-879,4206],[-883,4209],[-935,4249],[-1043,4331],[-1074,4352],[-1096,4366],[-1125,4381],[-1149,4392],[-1175,4403],[-1219,4419],[-1248,4430],[-1288,4445],[-1316,4458],[-1343,4472],[-1360,4483],[-1381,4496],[-1400,4509],[-1425,4528],[-1443,4544],[-1474,4571],[-1497,4591],[-1544,4633],[-1592,4675],[-1599,4681],[-1614,4693],[-1648,4720],[-1696,4752],[-1726,4770],[-1770,4796],[-1814,4821],[-1834,4833],[-1948,4898],[-1969,4912],[-1948,4898],[-2085,4975],[-2136,5005],[-2167,5022],[-2271,5080],[-2379,5139],[-2395,5147],[-2397,5148],[-2430,5164],[-2534,5212],[-2582,5235],[-2589,5239],[-2623,5257],[-2658,5280],[-2712,5321],[-2742,5344],[-2747,5348],[-2754,5352],[-2766,5360],[-2793,5379],[-2795,5380],[-2796,5381],[-2818,5393],[-2834,5401],[-2835,5402],[-2848,5408],[-2876,5421],[-2892,5427],[-2922,5437],[-2960,5447],[-3e3,5455],[-3034,5459],[-3039,5460],[-3087,5462],[-3159,5459],[-3251,5453],[-3291,5452],[-3336,5454],[-3370,5457],[-3409,5464],[-3458,5476],[-3499,5490],[-3548,5511],[-3593,5535],[-3619,5551],[-3759,5648],[-3761,5649],[-3788,5668],[-3821,5689],[-3830,5694],[-3831,5695],[-3843,5702],[-3880,5720],[-4387,5960],[-4487,6008],[-4493,6011],[-4702,6111],[-4708,6114],[-4750,6134],[-4829,6171],[-4904,6207],[-4966,6236],[-4972,6239],[-4980,6243],[-5359,6398],[-5444,6433],[-5471,6446],[-5480,6450],[-5527,6472],[-5551,6485],[-5558,6489],[-5605,6515],[-5720,6577],[-5764,6596],[-5776,6601],[-5896,6648],[-6010,6700],[-6023,6706],[-6118,6747],[-6148,6758],[-6244,6793],[-6251,6796],[-6418,6859],[-6423,6861],[-6560,6912],[-6567,6915],[-6653,6947],[-6660,6950],[-6679,6957],[-6684,6959],[-6743,6981],[-6748,6983],[-6774,6993],[-6779,6995],[-6852,7022],[-6855,7023],[-6859,7024],[-6873,7030],[-6885,7035],[-6892,7037],[-6925,7047],[-6954,7054],[-6963,7056],[-6967,7057],[-6972,7058],[-7017,7068],[-7108,7087],[-7114,7089],[-7131,7092],[-7139,7094],[-7174,7100],[-7183,7101],[-7220,7104],[-7463,7120],[-7593,7130],[-7598,7130],[-7718,7138],[-7725,7139],[-7774,7141],[-7823,7144],[-7863,7147],[-7991,7155],[-8195,7168],[-8239,7172],[-8243,7172],[-8316,7177],[-8451,7186],[-8458,7186],[-8679,7201],[-8783,7208],[-8799,7209],[-8989,7222],[-8998,7223],[-9039,7225],[-9083,7226],[-9116,7224],[-9123,7224],[-9160,7221],[-9202,7216],[-9224,7214],[-9247,7211],[-9297,7206],[-9436,7191],[-9443,7190],[-9472,7188],[-9499,7186],[-9515,7186],[-9536,7186],[-9568,7188],[-9583,7190],[-9601,7193],[-9620,7196],[-9646,7202],[-9665,7207],[-9692,7216],[-9708,7221],[-9722,7227],[-9739,7234],[-9755,7242],[-9776,7253],[-9868,7301],[-9943,7340],[-9992,7366],[-10011,7376],[-10019,7380],[-10059,7401],[-10101,7423],[-10120,7433],[-10191,7471],[-10267,7512],[-10286,7521],[-10319,7538],[-10363,7561],[-10388,7573],[-10426,7589],[-10458,7602],[-10701,7706],[-10766,7734],[-10817,7757],[-10860,7782],[-10900,7806],[-10997,7865],[-11077,7913],[-11096,7924],[-11133,7947],[-11183,7977],[-11291,8043],[-11309,8054],[-11325,8064],[-11351,8079],[-11358,8083],[-11462,8146],[-11493,8162],[-11521,8174],[-11522,8175],[-11529,8178],[-11540,8182],[-11566,8192],[-11581,8197],[-11617,8211],[-11641,8220],[-11669,8233],[-11700,8249],[-11740,8275],[-11803,8319],[-11865,8362],[-11936,8412],[-12003,8459],[-12079,8513],[-12160,8569],[-12207,8602],[-12285,8655],[-12324,8678],[-12362,8696],[-12368,8699],[-12380,8703],[-12389,8706],[-12404,8712],[-12416,8716],[-12454,8727],[-12489,8737],[-12499,8740],[-12511,8743],[-12520,8746],[-12528,8749],[-12536,8752],[-12556,8760],[-12572,8768],[-12586,8775],[-12600,8782],[-12611,8789],[-12621,8795],[-12663,8822],[-12680,8832],[-12693,8839],[-12710,8848],[-12727,8856],[-12744,8862],[-12772,8871],[-12799,8877],[-12842,8884],[-12880,8890],[-12900,8894],[-12919,8899],[-12942,8906],[-12962,8914],[-12979,8922],[-12997,8932],[-13012,8941],[-13027,8950],[-13058,8972],[-13109,9008],[-13120,9015],[-13132,9022],[-13136,9025],[-13195,9060],[-13307,9123],[-13373,9161],[-13478,9221],[-13512,9242],[-13543,9263],[-13569,9286],[-13595,9314],[-13607,9329],[-13626,9352],[-13636,9364],[-13649,9378],[-13657,9388],[-13671,9404],[-13732,9480],[-13753,9506],[-13764,9519],[-13793,9553],[-13825,9584],[-13863,9620],[-13892,9646],[-13916,9664],[-13928,9671],[-13944,9679],[-13970,9690],[-13986,9696],[-14012,9704],[-14026,9707],[-14041,9710],[-14055,9711],[-14070,9712],[-14089,9712],[-14117,9710],[-14223,9702],[-14266,9699],[-14294,9696],[-14323,9691],[-14352,9684],[-14384,9676],[-14408,9668],[-14442,9655],[-14455,9650],[-14491,9635],[-14509,9627],[-14521,9622],[-14795,9497],[-14852,9467],[-14887,9449],[-14924,9433],[-14948,9423],[-14976,9414],[-15009,9403],[-15041,9394],[-15078,9386],[-15111,9380],[-15164,9371],[-15194,9365],[-15223,9359],[-15250,9353],[-15278,9345],[-15303,9337],[-15329,9327],[-15354,9316],[-15382,9304],[-15411,9288],[-15452,9264],[-15497,9237],[-15532,9217],[-15566,9199],[-15597,9186],[-15628,9173],[-15652,9163],[-15664,9158],[-15684,9150],[-15707,9140],[-15714,9138],[-15735,9129],[-15780,9110]],src:["liaozhong-jinzhou","shenyang-jinzhou","shenyang-liaozhong"]},{code:"D8073",stops:[["\u9526\u5DDE\u5317","Jinzhou North",479,479,0],["\u76D8\u9526\u5317","Panjin North",507,509,168],["\u53F0\u5B89","Taian",531,533,276],["\u8FBD\u4E2D","Liaozhong",549,552,337],["\u6C88\u9633","Shenyang",588,588,559]],path:[[-15780,9110],[-15735,9129],[-15714,9138],[-15707,9140],[-15684,9150],[-15664,9158],[-15652,9163],[-15628,9173],[-15597,9186],[-15566,9199],[-15532,9217],[-15497,9237],[-15452,9264],[-15411,9288],[-15382,9304],[-15354,9316],[-15329,9327],[-15303,9337],[-15278,9345],[-15250,9353],[-15223,9359],[-15194,9365],[-15164,9371],[-15111,9380],[-15078,9386],[-15041,9394],[-15009,9403],[-14976,9414],[-14948,9423],[-14924,9433],[-14887,9449],[-14852,9467],[-14795,9497],[-14521,9622],[-14509,9627],[-14491,9635],[-14455,9650],[-14442,9655],[-14408,9668],[-14384,9676],[-14352,9684],[-14323,9691],[-14294,9696],[-14266,9699],[-14223,9702],[-14117,9710],[-14089,9712],[-14070,9712],[-14055,9711],[-14041,9710],[-14026,9707],[-14012,9704],[-13986,9696],[-13970,9690],[-13944,9679],[-13928,9671],[-13916,9664],[-13892,9646],[-13863,9620],[-13825,9584],[-13793,9553],[-13764,9519],[-13753,9506],[-13732,9480],[-13671,9404],[-13657,9388],[-13649,9378],[-13636,9364],[-13626,9352],[-13607,9329],[-13595,9314],[-13569,9286],[-13543,9263],[-13512,9242],[-13478,9221],[-13373,9161],[-13307,9123],[-13195,9060],[-13136,9025],[-13132,9022],[-13120,9015],[-13109,9008],[-13058,8972],[-13027,8950],[-13012,8941],[-12997,8932],[-12979,8922],[-12962,8914],[-12942,8906],[-12919,8899],[-12900,8894],[-12880,8890],[-12842,8884],[-12799,8877],[-12772,8871],[-12744,8862],[-12727,8856],[-12710,8848],[-12693,8839],[-12680,8832],[-12663,8822],[-12621,8795],[-12611,8789],[-12600,8782],[-12586,8775],[-12572,8768],[-12556,8760],[-12536,8752],[-12528,8749],[-12520,8746],[-12511,8743],[-12499,8740],[-12489,8737],[-12454,8727],[-12416,8716],[-12404,8712],[-12389,8706],[-12380,8703],[-12368,8699],[-12362,8696],[-12324,8678],[-12285,8655],[-12207,8602],[-12160,8569],[-12079,8513],[-12003,8459],[-11936,8412],[-11865,8362],[-11803,8319],[-11740,8275],[-11700,8249],[-11669,8233],[-11641,8220],[-11617,8211],[-11581,8197],[-11566,8192],[-11540,8182],[-11529,8178],[-11522,8175],[-11521,8174],[-11493,8162],[-11462,8146],[-11358,8083],[-11351,8079],[-11325,8064],[-11309,8054],[-11291,8043],[-11183,7977],[-11133,7947],[-11096,7924],[-11077,7913],[-10997,7865],[-10900,7806],[-10860,7782],[-10817,7757],[-10766,7734],[-10701,7706],[-10458,7602],[-10426,7589],[-10388,7573],[-10363,7561],[-10319,7538],[-10286,7521],[-10267,7512],[-10191,7471],[-10120,7433],[-10101,7423],[-10059,7401],[-10058,7401],[-10059,7401],[-10019,7380],[-10011,7376],[-9992,7366],[-9943,7340],[-9868,7301],[-9776,7253],[-9755,7242],[-9739,7234],[-9722,7227],[-9708,7221],[-9692,7216],[-9665,7207],[-9646,7202],[-9620,7196],[-9601,7193],[-9583,7190],[-9568,7188],[-9536,7186],[-9515,7186],[-9499,7186],[-9472,7188],[-9443,7190],[-9436,7191],[-9297,7206],[-9247,7211],[-9224,7214],[-9202,7216],[-9160,7221],[-9123,7224],[-9116,7224],[-9083,7226],[-9039,7225],[-8998,7223],[-8989,7222],[-8799,7209],[-8783,7208],[-8679,7201],[-8458,7186],[-8451,7186],[-8316,7177],[-8243,7172],[-8239,7172],[-8195,7168],[-7991,7155],[-7863,7147],[-7823,7144],[-7774,7141],[-7725,7139],[-7718,7138],[-7598,7130],[-7593,7130],[-7463,7120],[-7220,7104],[-7183,7101],[-7174,7100],[-7139,7094],[-7131,7092],[-7114,7089],[-7108,7087],[-7017,7068],[-6972,7058],[-6967,7057],[-6963,7056],[-6954,7054],[-6925,7047],[-6892,7037],[-6885,7035],[-6873,7030],[-6859,7024],[-6855,7023],[-6852,7022],[-6779,6995],[-6774,6993],[-6748,6983],[-6743,6981],[-6684,6959],[-6679,6957],[-6660,6950],[-6653,6947],[-6567,6915],[-6560,6912],[-6423,6861],[-6418,6859],[-6251,6796],[-6244,6793],[-6148,6758],[-6118,6747],[-6023,6706],[-6010,6700],[-5896,6648],[-5776,6601],[-5764,6596],[-5720,6577],[-5605,6515],[-5558,6489],[-5551,6485],[-5527,6472],[-5480,6450],[-5471,6446],[-5444,6433],[-5359,6398],[-4980,6243],[-4972,6239],[-4965,6236],[-4903,6207],[-4829,6172],[-4829,6172],[-4829,6172],[-4750,6134],[-4708,6114],[-4702,6111],[-4493,6011],[-4487,6008],[-4387,5960],[-3880,5720],[-3843,5702],[-3831,5695],[-3830,5694],[-3821,5689],[-3788,5668],[-3761,5649],[-3759,5648],[-3619,5551],[-3593,5535],[-3548,5511],[-3499,5490],[-3458,5476],[-3409,5464],[-3370,5457],[-3336,5454],[-3291,5452],[-3251,5453],[-3159,5459],[-3087,5462],[-3039,5460],[-3034,5459],[-3e3,5455],[-2960,5447],[-2922,5437],[-2892,5427],[-2876,5421],[-2848,5408],[-2835,5402],[-2834,5401],[-2818,5393],[-2796,5381],[-2795,5380],[-2793,5379],[-2766,5360],[-2754,5352],[-2747,5348],[-2742,5344],[-2712,5321],[-2658,5280],[-2623,5257],[-2589,5239],[-2582,5235],[-2534,5212],[-2430,5164],[-2397,5148],[-2395,5147],[-2379,5139],[-2271,5080],[-2167,5022],[-2136,5005],[-2085,4975],[-1948,4898],[-1969,4912],[-1948,4898],[-1834,4833],[-1814,4821],[-1770,4796],[-1726,4770],[-1696,4752],[-1648,4720],[-1614,4693],[-1599,4681],[-1592,4675],[-1544,4633],[-1497,4591],[-1474,4571],[-1443,4544],[-1425,4528],[-1400,4509],[-1381,4496],[-1360,4483],[-1343,4472],[-1316,4458],[-1288,4445],[-1248,4430],[-1219,4419],[-1175,4403],[-1149,4392],[-1125,4381],[-1096,4366],[-1074,4352],[-1043,4331],[-935,4249],[-883,4209],[-879,4206],[-873,4202],[-781,4130],[-471,3894],[-452,3878],[-415,3846],[-159,3616],[304,3201],[350,3165],[495,3051],[497,3050],[521,3029],[538,3013],[621,2932],[750,2803],[784,2772],[812,2750],[816,2746],[835,2732],[1017,2602],[1186,2481],[1206,2465],[1247,2432],[1274,2407],[1328,2357],[1337,2349],[1416,2276],[1437,2256],[1455,2241],[1478,2223],[1500,2207],[1525,2190],[1548,2175],[1572,2160],[1612,2139],[1662,2113],[1702,2091],[1703,2090],[1727,2078],[1732,2075],[1948,1960],[1961,1953],[1967,1950],[1978,1943],[2002,1929],[2008,1925],[2026,1912],[2060,1886],[2097,1855],[2166,1783],[2201,1747],[2216,1732],[2242,1711],[2259,1698],[2283,1684],[2287,1681],[2293,1678],[2298,1676],[2300,1675],[2304,1673],[2311,1670],[2328,1662],[2341,1657],[2354,1652],[2374,1646],[2381,1644],[2400,1639],[2408,1637],[2422,1634],[2430,1632],[2442,1629],[2468,1623],[2476,1622],[2481,1621],[2486,1620],[2492,1620],[2497,1620],[2504,1619],[2512,1620],[2518,1620],[2525,1621],[2530,1621],[2535,1622],[2541,1624],[2547,1626],[2553,1627],[2558,1629],[2563,1631],[2568,1633],[2573,1636],[2579,1639],[2583,1641],[2587,1644],[2592,1647],[2596,1650],[2600,1653],[2604,1656],[2607,1659],[2610,1662],[2614,1666],[2617,1669],[2622,1674],[2626,1679],[2630,1684],[2635,1690],[2655,1714],[2661,1721],[2667,1727],[2674,1735],[2678,1740],[2685,1746],[2698,1760],[2704,1767],[2728,1793],[2740,1805],[2759,1823],[2784,1845],[2791,1851],[2829,1882],[2925,1961],[2932,1967],[2940,1972],[2946,1977],[2953,1980],[2960,1984],[2967,1988],[2974,1991],[2981,1994],[2988,1997],[3034,2012],[3168,2056],[3328,2109],[3335,2111],[3342,2113],[3346,2114],[3350,2114],[3354,2115],[3369,2117],[3373,2117],[3376,2117],[3379,2117],[3382,2117],[3385,2116],[3388,2116],[3390,2115],[3393,2114],[3396,2113],[3399,2112],[3402,2111],[3405,2109],[3411,2106],[3413,2105],[3411,2107],[3407,2109],[3404,2112],[3400,2114],[3396,2117],[3393,2120],[3389,2123],[3374,2134],[3362,2143],[3360,2144],[3360,2147],[3360,2149],[3360,2152],[3359,2154],[3358,2156],[3357,2159],[3356,2161],[3355,2163],[3353,2165],[3351,2168],[3350,2169],[3347,2171],[3337,2180],[3335,2182],[3332,2185],[3330,2187],[3328,2189],[3326,2192],[3325,2194],[3323,2197],[3317,2208],[3306,2226],[3302,2233],[3300,2237],[3295,2247],[3285,2264],[3283,2267],[3261,2305],[3259,2304]],src:["jinzhou-liaozhong","jinzhou-panjin","jinzhou-shenyang","jinzhou-taian","liaozhong-shenyang","panjin-shenyang","taian-shenyang"]},{code:"Z102",stops:[["\u94C1\u5CAD","Tieling",1068,1068,0],["\u6C88\u9633\u5317","Shenyang North",1111,1125,241],["\u9526\u5DDE\u5357","Jinzhou South",1223,1223,1158]],path:[[6980,-3232],[6975,-3233],[6959,-3177],[6958,-3172],[6956,-3167],[6953,-3159],[6947,-3144],[6947,-3143],[6941,-3126],[6939,-3121],[6937,-3117],[6934,-3112],[6932,-3108],[6929,-3104],[6927,-3100],[6923,-3095],[6920,-3091],[6916,-3088],[6912,-3084],[6909,-3081],[6904,-3077],[6859,-3045],[6804,-3006],[6749,-2968],[6695,-2930],[6567,-2840],[6441,-2749],[6423,-2737],[6406,-2723],[6390,-2706],[6357,-2665],[6281,-2567],[6108,-2345],[6100,-2336],[6049,-2270],[6033,-2249],[6031,-2246],[6012,-2221],[6007,-2216],[6003,-2210],[5987,-2190],[5982,-2183],[5971,-2170],[5940,-2130],[5932,-2120],[5924,-2111],[5905,-2093],[5896,-2084],[5877,-2068],[5759,-1968],[5734,-1947],[5635,-1863],[5603,-1836],[5601,-1834],[5485,-1736],[5269,-1551],[5254,-1539],[5155,-1466],[5015,-1362],[5005,-1355],[4819,-1219],[4802,-1205],[4510,-965],[4500,-955],[4486,-939],[4480,-931],[4440,-884],[4423,-865],[4410,-851],[4400,-842],[4390,-834],[4379,-826],[4363,-816],[4348,-807],[4339,-800],[4320,-785],[4302,-766],[4295,-756],[4288,-744],[4281,-730],[4277,-721],[4273,-707],[4270,-689],[4268,-676],[4265,-648],[4265,-645],[4265,-640],[4246,-437],[4245,-431],[4241,-388],[4240,-370],[4239,-357],[4239,-345],[4240,-330],[4242,-308],[4247,-264],[4256,-174],[4256,-170],[4259,-142],[4269,-44],[4272,-14],[4277,36],[4279,55],[4278,70],[4277,85],[4268,151],[4268,153],[4262,190],[4261,198],[4259,214],[4254,246],[4252,265],[4250,283],[4250,286],[4240,419],[4240,423],[4233,521],[4232,529],[4232,531],[4229,559],[4229,563],[4228,567],[4228,569],[4227,573],[4227,575],[4227,578],[4226,582],[4226,584],[4225,587],[4224,591],[4223,594],[4216,623],[4207,658],[4206,661],[4201,683],[4199,690],[4196,704],[4196,707],[4195,709],[4195,710],[4193,716],[4192,719],[4187,732],[4184,737],[4172,767],[4170,772],[4162,792],[4138,850],[4125,880],[4105,928],[4104,931],[4058,1040],[4008,1160],[4004,1170],[3995,1188],[3987,1204],[3983,1212],[3979,1220],[3976,1228],[3972,1244],[3966,1269],[3964,1281],[3960,1303],[3952,1394],[3951,1404],[3950,1418],[3947,1458],[3947,1461],[3942,1513],[3939,1544],[3937,1562],[3936,1571],[3932,1587],[3926,1616],[3925,1620],[3913,1674],[3911,1679],[3910,1682],[3910,1685],[3887,1783],[3887,1785],[3883,1800],[3882,1805],[3880,1811],[3878,1817],[3876,1824],[3874,1829],[3872,1834],[3870,1838],[3868,1842],[3866,1846],[3844,1882],[3836,1896],[3830,1906],[3829,1908],[3827,1911],[3825,1913],[3819,1920],[3814,1926],[3809,1931],[3801,1938],[3797,1941],[3793,1943],[3789,1945],[3765,1960],[3762,1962],[3759,1963],[3757,1964],[3755,1965],[3753,1966],[3751,1967],[3750,1967],[3748,1968],[3745,1968],[3729,1972],[3727,1973],[3725,1973],[3723,1974],[3721,1974],[3719,1975],[3716,1977],[3714,1978],[3712,1979],[3706,1983],[3701,1986],[3697,1988],[3695,1989],[3690,1992],[3686,1994],[3681,1996],[3677,1998],[3675,1999],[3669,2001],[3663,2003],[3658,2005],[3646,2010],[3639,2012],[3632,2015],[3626,2018],[3624,2019],[3607,2027],[3607,2028],[3607,2027],[3606,2027],[3582,2038],[3579,2040],[3566,2046],[3559,2050],[3553,2053],[3551,2054],[3548,2055],[3544,2057],[3540,2058],[3534,2060],[3530,2061],[3525,2063],[3492,2073],[3487,2075],[3471,2080],[3460,2083],[3455,2085],[3451,2086],[3447,2087],[3443,2089],[3439,2091],[3434,2093],[3421,2099],[3417,2101],[3415,2102],[3411,2105],[3406,2107],[3402,2110],[3399,2111],[3394,2113],[3389,2114],[3385,2115],[3382,2116],[3379,2116],[3376,2116],[3373,2116],[3364,2115],[3354,2114],[3350,2113],[3346,2112],[3342,2111],[3336,2110],[3328,2108],[2970,1990],[2966,1988],[2958,1986],[2954,1984],[2950,1983],[2947,1982],[2945,1981],[2943,1980],[2941,1979],[2939,1978],[2938,1977],[2936,1976],[2935,1975],[2933,1974],[2925,1967],[2916,1959],[2913,1957],[2860,1913],[2851,1906],[2845,1901],[2842,1898],[2840,1897],[2829,1888],[2824,1885],[2822,1883],[2821,1882],[2819,1880],[2817,1878],[2807,1870],[2799,1863],[2784,1851],[2780,1848],[2776,1845],[2752,1825],[2750,1823],[2748,1821],[2745,1819],[2743,1817],[2741,1815],[2736,1811],[2711,1784],[2704,1777],[2702,1774],[2700,1772],[2697,1769],[2695,1766],[2693,1763],[2687,1756],[2681,1747],[2679,1745],[2677,1743],[2675,1741],[2673,1738],[2671,1736],[2669,1734],[2667,1732],[2666,1730],[2648,1711],[2645,1707],[2643,1705],[2632,1693],[2629,1689],[2627,1688],[2614,1672],[2611,1669],[2608,1665],[2604,1661],[2603,1659],[2601,1657],[2599,1655],[2597,1653],[2594,1652],[2593,1650],[2591,1649],[2588,1647],[2586,1645],[2583,1644],[2580,1642],[2577,1641],[2574,1639],[2571,1638],[2567,1637],[2564,1635],[2560,1634],[2557,1634],[2553,1633],[2539,1630],[2536,1630],[2534,1629],[2531,1629],[2529,1628],[2526,1627],[2524,1626],[2521,1625],[2519,1625],[2517,1624],[2514,1622],[2512,1620],[2510,1619],[2508,1618],[2505,1616],[2501,1614],[2499,1613],[2497,1611],[2491,1606],[2344,1488],[2343,1486],[2341,1485],[2336,1481],[2335,1481],[2334,1480],[2327,1475],[2317,1467],[2311,1462],[2308,1459],[2303,1455],[2224,1391],[2143,1326],[2109,1298],[2103,1294],[2098,1290],[2093,1286],[2089,1282],[2073,1267],[2068,1263],[2067,1262],[2064,1259],[2057,1253],[2051,1248],[2047,1245],[2042,1241],[2038,1237],[2034,1233],[2020,1221],[1985,1190],[1981,1186],[1974,1179],[1941,1148],[1898,1110],[1884,1097],[1880,1093],[1876,1090],[1874,1088],[1862,1078],[1852,1068],[1850,1066],[1847,1064],[1843,1060],[1769,993],[1723,952],[1718,947],[1657,891],[1650,884],[1633,868],[1630,865],[1625,861],[1621,858],[1618,854],[1614,851],[1585,827],[1580,822],[1557,803],[1553,800],[1549,796],[1543,791],[1434,692],[1427,686],[1402,664],[1397,660],[1376,640],[1373,638],[1370,635],[1367,632],[1365,630],[1342,609],[1340,607],[1316,585],[1294,566],[1247,523],[1243,520],[1238,515],[1236,514],[1228,508],[1084,378],[1078,372],[1073,368],[1068,364],[1062,360],[1057,356],[1051,353],[1045,350],[1040,347],[1034,345],[1029,343],[1023,341],[1017,339],[1011,337],[1005,336],[1e3,335],[993,334],[736,293],[491,252],[490,252],[358,232],[353,231],[348,230],[133,197],[34,181],[25,179],[17,177],[7,174],[-1,171],[-9,168],[-20,164],[-28,160],[-36,155],[-44,150],[-52,145],[-57,141],[-62,137],[-162,52],[-167,47],[-287,-56],[-293,-61],[-300,-66],[-308,-72],[-327,-85],[-335,-91],[-353,-105],[-371,-119],[-445,-177],[-452,-183],[-460,-189],[-467,-196],[-482,-211],[-488,-217],[-494,-222],[-499,-226],[-509,-234],[-536,-255],[-545,-262],[-600,-305],[-628,-327],[-632,-330],[-652,-345],[-657,-349],[-663,-352],[-668,-356],[-673,-358],[-679,-361],[-684,-363],[-690,-365],[-696,-367],[-702,-368],[-707,-369],[-713,-370],[-719,-372],[-724,-372],[-730,-373],[-734,-373],[-740,-374],[-745,-374],[-749,-374],[-754,-373],[-761,-373],[-767,-372],[-774,-371],[-780,-370],[-787,-369],[-794,-366],[-802,-364],[-916,-326],[-921,-324],[-983,-303],[-994,-300],[-997,-299],[-1e3,-298],[-1006,-296],[-1031,-289],[-1036,-287],[-1100,-265],[-1103,-264],[-1120,-258],[-1127,-255],[-1139,-251],[-1141,-250],[-1151,-247],[-1152,-247],[-1279,-204],[-1317,-191],[-1342,-182],[-1345,-181],[-1357,-177],[-1381,-169],[-1384,-168],[-1427,-153],[-1432,-152],[-1436,-150],[-1442,-148],[-1446,-146],[-1452,-143],[-1456,-140],[-1462,-136],[-1467,-132],[-1472,-127],[-1475,-124],[-1510,-83],[-1515,-77],[-1535,-55],[-1537,-53],[-1549,-38],[-1553,-34],[-1563,-22],[-1581,-1],[-1601,23],[-1609,32],[-1619,43],[-1622,46],[-1626,52],[-1650,80],[-1654,84],[-1684,119],[-1707,145],[-1748,194],[-1749,195],[-1788,241],[-1800,255],[-1844,306],[-1885,355],[-1896,368],[-1910,382],[-1968,437],[-1995,463],[-2009,477],[-2025,491],[-2051,512],[-2095,547],[-2116,563],[-2134,578],[-2174,609],[-2190,621],[-2198,627],[-2206,633],[-2220,643],[-2230,651],[-2234,653],[-2238,656],[-2246,663],[-2252,668],[-2261,676],[-2269,682],[-2276,689],[-2284,695],[-2290,700],[-2306,712],[-2327,728],[-2347,743],[-2368,760],[-2385,773],[-2411,793],[-2430,808],[-2458,829],[-2463,832],[-2464,833],[-2476,842],[-2477,842],[-2500,858],[-2532,881],[-2576,913],[-2579,914],[-2580,915],[-2657,970],[-2660,972],[-2667,977],[-2682,989],[-2701,1003],[-2715,1014],[-2727,1023],[-2742,1035],[-2752,1042],[-2753,1043],[-2766,1052],[-2808,1085],[-2819,1094],[-2820,1095],[-2829,1102],[-2942,1188],[-2997,1231],[-3007,1238],[-3017,1245],[-3040,1259],[-3135,1318],[-3137,1319],[-3183,1348],[-3191,1353],[-3199,1359],[-3212,1368],[-3216,1371],[-3222,1376],[-3224,1377],[-3267,1408],[-3288,1423],[-3302,1432],[-3319,1443],[-3325,1448],[-3330,1451],[-3377,1483],[-3407,1504],[-3410,1506],[-3420,1512],[-3432,1521],[-3454,1536],[-3468,1546],[-3482,1556],[-3521,1583],[-3530,1589],[-3583,1626],[-3695,1706],[-3843,1810],[-3857,1820],[-3902,1852],[-3904,1853],[-3959,1892],[-3962,1894],[-3997,1918],[-4019,1933],[-4051,1953],[-4219,2071],[-4276,2111],[-4348,2162],[-4349,2162],[-4448,2231],[-4474,2249],[-4489,2259],[-4496,2264],[-4508,2273],[-4511,2275],[-4515,2277],[-4529,2288],[-4563,2311],[-4616,2348],[-4618,2349],[-4679,2392],[-4712,2415],[-4713,2416],[-4814,2488],[-4934,2572],[-4948,2581],[-4949,2582],[-5009,2624],[-5042,2647],[-5093,2683],[-5183,2746],[-5203,2760],[-5205,2762],[-5330,2849],[-5376,2882],[-5403,2901],[-5408,2904],[-5429,2920],[-5430,2921],[-5447,2933],[-5480,2956],[-5549,3003],[-5550,3004],[-5623,3055],[-5670,3089],[-5693,3104],[-5695,3106],[-5726,3127],[-5786,3167],[-5807,3181],[-5944,3274],[-6003,3316],[-6013,3323],[-6015,3325],[-6100,3386],[-6101,3387],[-6165,3433],[-6169,3436],[-6173,3439],[-6180,3445],[-6181,3446],[-6194,3458],[-6210,3473],[-6241,3503],[-6251,3512],[-6254,3515],[-6262,3523],[-6268,3529],[-6272,3533],[-6280,3540],[-6300,3559],[-6321,3579],[-6345,3602],[-6352,3609],[-6354,3611],[-6355,3612],[-6356,3613],[-6391,3646],[-6405,3659],[-6460,3706],[-6561,3793],[-6566,3798],[-6567,3799],[-6601,3828],[-6617,3842],[-6618,3843],[-6623,3847],[-6656,3875],[-6694,3908],[-6704,3917],[-6715,3927],[-6749,3956],[-6794,3997],[-6814,4014],[-6859,4048],[-6891,4073],[-6901,4081],[-6967,4137],[-6968,4138],[-7026,4186],[-7028,4188],[-7033,4192],[-7039,4197],[-7046,4204],[-7054,4213],[-7059,4218],[-7064,4222],[-7070,4227],[-7102,4251],[-7108,4255],[-7123,4268],[-7124,4269],[-7141,4282],[-7142,4283],[-7154,4293],[-7175,4311],[-7190,4322],[-7214,4342],[-7219,4346],[-7247,4366],[-7253,4371],[-7259,4375],[-7277,4389],[-7280,4392],[-7280,4393],[-7283,4394],[-7318,4423],[-7341,4442],[-7373,4469],[-7421,4506],[-7425,4510],[-7501,4573],[-7585,4640],[-7604,4656],[-7627,4675],[-7651,4694],[-7668,4708],[-7684,4721],[-7702,4735],[-7725,4754],[-7742,4768],[-7758,4781],[-7774,4794],[-7778,4797],[-7797,4813],[-7814,4827],[-7823,4834],[-7828,4839],[-7835,4845],[-7844,4853],[-7874,4882],[-7915,4920],[-8052,5051],[-8309,5297],[-8338,5325],[-8344,5331],[-8456,5438],[-8473,5455],[-8477,5459],[-8517,5496],[-8560,5536],[-8576,5551],[-8623,5595],[-8643,5614],[-8648,5619],[-8702,5669],[-8761,5725],[-8790,5754],[-8803,5768],[-8817,5784],[-8839,5805],[-9002,5969],[-9023,5990],[-9032,5999],[-9086,6053],[-9088,6055],[-9123,6091],[-9155,6122],[-9160,6127],[-9170,6137],[-9172,6139],[-9203,6169],[-9228,6195],[-9263,6228],[-9339,6302],[-9452,6412],[-9474,6434],[-9503,6462],[-9505,6464],[-9592,6545],[-9616,6570],[-9650,6599],[-9668,6613],[-9683,6624],[-9710,6645],[-10104,6939],[-10109,6943],[-10113,6947],[-10119,6952],[-10123,6956],[-10126,6959],[-10130,6963],[-10132,6967],[-10134,6970],[-10135,6974],[-10136,6978],[-10137,6982],[-10138,6987],[-10138,6990],[-10140,7010],[-10142,7026],[-10142,7030],[-10141,7033],[-10140,7040],[-10139,7043],[-10138,7047],[-10135,7051],[-10132,7056],[-10126,7063],[-10121,7067],[-10115,7071],[-10108,7077],[-10106,7078],[-10098,7083],[-10078,7096],[-10071,7099],[-10058,7104],[-9999,7121],[-9932,7142],[-9889,7155],[-9822,7175],[-9786,7186],[-9772,7191],[-9755,7198],[-9733,7210],[-9667,7256],[-9627,7284],[-9631,7282],[-9655,7265],[-9662,7261],[-9669,7256],[-9678,7251],[-9685,7249],[-9698,7245],[-9714,7243],[-9725,7243],[-9737,7244],[-9750,7247],[-9765,7253],[-9786,7261],[-9805,7269],[-9868,7302],[-9934,7336],[-9942,7341],[-9960,7349],[-9997,7369],[-10019,7380],[-10059,7401],[-10101,7423],[-10120,7433],[-10191,7471],[-10267,7512],[-10286,7521],[-10319,7538],[-10363,7561],[-10388,7573],[-10426,7589],[-10458,7602],[-10701,7706],[-10766,7734],[-10817,7757],[-10860,7782],[-10900,7806],[-10997,7865],[-11077,7913],[-11096,7924],[-11133,7947],[-11183,7977],[-11291,8043],[-11309,8054],[-11325,8064],[-11351,8079],[-11358,8083],[-11462,8146],[-11493,8162],[-11521,8174],[-11522,8175],[-11529,8178],[-11540,8182],[-11566,8192],[-11581,8197],[-11617,8211],[-11641,8220],[-11669,8233],[-11700,8249],[-11740,8275],[-11803,8319],[-11865,8362],[-11936,8412],[-12003,8459],[-12079,8513],[-12160,8569],[-12207,8602],[-12285,8655],[-12324,8678],[-12362,8696],[-12368,8699],[-12380,8703],[-12389,8706],[-12404,8712],[-12416,8716],[-12454,8727],[-12489,8737],[-12499,8740],[-12511,8743],[-12520,8746],[-12528,8749],[-12536,8752],[-12556,8760],[-12572,8768],[-12586,8775],[-12600,8782],[-12611,8789],[-12621,8795],[-12663,8822],[-12680,8832],[-12693,8839],[-12710,8848],[-12727,8856],[-12744,8862],[-12772,8871],[-12799,8877],[-12842,8884],[-12880,8890],[-12900,8894],[-12919,8899],[-12942,8906],[-12962,8914],[-12979,8922],[-12997,8932],[-13012,8941],[-13027,8950],[-13058,8972],[-13109,9008],[-13120,9015],[-13132,9022],[-13136,9025],[-13195,9060],[-13307,9123],[-13373,9161],[-13478,9221],[-13512,9242],[-13543,9263],[-13569,9286],[-13595,9314],[-13607,9329],[-13626,9352],[-13636,9364],[-13643,9373],[-13654,9387],[-13722,9472],[-13731,9483],[-13758,9517],[-13792,9556],[-13829,9593],[-13915,9677],[-13938,9699],[-13967,9723],[-13983,9734],[-13998,9745],[-14013,9755],[-14061,9783],[-14216,9876],[-14294,9923],[-14430,10005],[-14481,10029],[-14504,10037],[-14509,10039],[-14530,10045],[-14599,10060],[-14624,10065],[-14660,10075],[-14681,10083],[-14688,10086],[-14716,10099],[-14758,10124],[-14811,10154],[-14832,10168],[-14843,10175],[-14857,10185],[-14866,10192],[-14877,10201],[-14891,10214],[-14908,10232],[-14925,10253],[-14936,10269],[-14954,10297],[-14974,10327],[-15022,10402],[-15038,10426],[-15071,10477],[-15081,10491],[-15091,10505],[-15109,10527],[-15126,10545],[-15141,10561],[-15174,10596],[-15186,10607],[-15201,10621],[-15213,10631],[-15226,10640],[-15243,10651],[-15259,10660],[-15274,10668],[-15291,10676],[-15306,10681],[-15335,10690],[-15354,10694],[-15374,10698],[-15396,10701],[-15461,10705],[-15509,10713],[-15557,10729],[-15598,10748],[-15637,10774],[-15660,10793],[-15674,10805],[-15686,10817],[-15724,10866],[-15731,10873],[-15734,10876],[-15736,10878],[-15739,10883],[-15741,10885],[-15744,10889],[-15746,10891],[-15748,10893],[-15749,10895],[-15751,10897],[-15752,10899],[-15754,10902],[-15757,10904],[-15762,10912],[-15764,10914],[-15764,10915],[-15765,10915],[-15770,10922],[-15771,10923],[-15784,10939],[-15782,10939]],src:["shenyang-jinzhou","tieling-shenyang"]},{code:"Z518",stops:[["\u94C1\u5CAD","Tieling",1079,1079,0],["\u6C88\u9633\u5317","Shenyang North",1123,1133,241],["\u9526\u5DDE\u5357","Jinzhou South",1235,1235,1158]],path:[[6980,-3232],[6975,-3233],[6959,-3177],[6958,-3172],[6956,-3167],[6953,-3159],[6947,-3144],[6947,-3143],[6941,-3126],[6939,-3121],[6937,-3117],[6934,-3112],[6932,-3108],[6929,-3104],[6927,-3100],[6923,-3095],[6920,-3091],[6916,-3088],[6912,-3084],[6909,-3081],[6904,-3077],[6859,-3045],[6804,-3006],[6749,-2968],[6695,-2930],[6567,-2840],[6441,-2749],[6423,-2737],[6406,-2723],[6390,-2706],[6357,-2665],[6281,-2567],[6108,-2345],[6100,-2336],[6049,-2270],[6033,-2249],[6031,-2246],[6012,-2221],[6007,-2216],[6003,-2210],[5987,-2190],[5982,-2183],[5971,-2170],[5940,-2130],[5932,-2120],[5924,-2111],[5905,-2093],[5896,-2084],[5877,-2068],[5759,-1968],[5734,-1947],[5635,-1863],[5603,-1836],[5601,-1834],[5485,-1736],[5269,-1551],[5254,-1539],[5155,-1466],[5015,-1362],[5005,-1355],[4819,-1219],[4802,-1205],[4510,-965],[4500,-955],[4486,-939],[4480,-931],[4440,-884],[4423,-865],[4410,-851],[4400,-842],[4390,-834],[4379,-826],[4363,-816],[4348,-807],[4339,-800],[4320,-785],[4302,-766],[4295,-756],[4288,-744],[4281,-730],[4277,-721],[4273,-707],[4270,-689],[4268,-676],[4265,-648],[4265,-645],[4265,-640],[4246,-437],[4245,-431],[4241,-388],[4240,-370],[4239,-357],[4239,-345],[4240,-330],[4242,-308],[4247,-264],[4256,-174],[4256,-170],[4259,-142],[4269,-44],[4272,-14],[4277,36],[4279,55],[4278,70],[4277,85],[4268,151],[4268,153],[4262,190],[4261,198],[4259,214],[4254,246],[4252,265],[4250,283],[4250,286],[4240,419],[4240,423],[4233,521],[4232,529],[4232,531],[4229,559],[4229,563],[4228,567],[4228,569],[4227,573],[4227,575],[4227,578],[4226,582],[4226,584],[4225,587],[4224,591],[4223,594],[4216,623],[4207,658],[4206,661],[4201,683],[4199,690],[4196,704],[4196,707],[4195,709],[4195,710],[4193,716],[4192,719],[4187,732],[4184,737],[4172,767],[4170,772],[4162,792],[4138,850],[4125,880],[4105,928],[4104,931],[4058,1040],[4008,1160],[4004,1170],[3995,1188],[3987,1204],[3983,1212],[3979,1220],[3976,1228],[3972,1244],[3966,1269],[3964,1281],[3960,1303],[3952,1394],[3951,1404],[3950,1418],[3947,1458],[3947,1461],[3942,1513],[3939,1544],[3937,1562],[3936,1571],[3932,1587],[3926,1616],[3925,1620],[3913,1674],[3911,1679],[3910,1682],[3910,1685],[3887,1783],[3887,1785],[3883,1800],[3882,1805],[3880,1811],[3878,1817],[3876,1824],[3874,1829],[3872,1834],[3870,1838],[3868,1842],[3866,1846],[3844,1882],[3836,1896],[3830,1906],[3829,1908],[3827,1911],[3825,1913],[3819,1920],[3814,1926],[3809,1931],[3801,1938],[3797,1941],[3793,1943],[3789,1945],[3765,1960],[3762,1962],[3759,1963],[3757,1964],[3755,1965],[3753,1966],[3751,1967],[3750,1967],[3748,1968],[3745,1968],[3729,1972],[3727,1973],[3725,1973],[3723,1974],[3721,1974],[3719,1975],[3716,1977],[3714,1978],[3712,1979],[3706,1983],[3701,1986],[3697,1988],[3695,1989],[3690,1992],[3686,1994],[3681,1996],[3677,1998],[3675,1999],[3669,2001],[3663,2003],[3658,2005],[3646,2010],[3639,2012],[3632,2015],[3626,2018],[3624,2019],[3607,2027],[3607,2028],[3607,2027],[3606,2027],[3582,2038],[3579,2040],[3566,2046],[3559,2050],[3553,2053],[3551,2054],[3548,2055],[3544,2057],[3540,2058],[3534,2060],[3530,2061],[3525,2063],[3492,2073],[3487,2075],[3471,2080],[3460,2083],[3455,2085],[3451,2086],[3447,2087],[3443,2089],[3439,2091],[3434,2093],[3421,2099],[3417,2101],[3415,2102],[3411,2105],[3406,2107],[3402,2110],[3399,2111],[3394,2113],[3389,2114],[3385,2115],[3382,2116],[3379,2116],[3376,2116],[3373,2116],[3364,2115],[3354,2114],[3350,2113],[3346,2112],[3342,2111],[3336,2110],[3328,2108],[2970,1990],[2966,1988],[2958,1986],[2954,1984],[2950,1983],[2947,1982],[2945,1981],[2943,1980],[2941,1979],[2939,1978],[2938,1977],[2936,1976],[2935,1975],[2933,1974],[2925,1967],[2916,1959],[2913,1957],[2860,1913],[2851,1906],[2845,1901],[2842,1898],[2840,1897],[2829,1888],[2824,1885],[2822,1883],[2821,1882],[2819,1880],[2817,1878],[2807,1870],[2799,1863],[2784,1851],[2780,1848],[2776,1845],[2752,1825],[2750,1823],[2748,1821],[2745,1819],[2743,1817],[2741,1815],[2736,1811],[2711,1784],[2704,1777],[2702,1774],[2700,1772],[2697,1769],[2695,1766],[2693,1763],[2687,1756],[2681,1747],[2679,1745],[2677,1743],[2675,1741],[2673,1738],[2671,1736],[2669,1734],[2667,1732],[2666,1730],[2648,1711],[2645,1707],[2643,1705],[2632,1693],[2629,1689],[2627,1688],[2614,1672],[2611,1669],[2608,1665],[2604,1661],[2603,1659],[2601,1657],[2599,1655],[2597,1653],[2594,1652],[2593,1650],[2591,1649],[2588,1647],[2586,1645],[2583,1644],[2580,1642],[2577,1641],[2574,1639],[2571,1638],[2567,1637],[2564,1635],[2560,1634],[2557,1634],[2553,1633],[2539,1630],[2536,1630],[2534,1629],[2531,1629],[2529,1628],[2526,1627],[2524,1626],[2521,1625],[2519,1625],[2517,1624],[2514,1622],[2512,1620],[2510,1619],[2508,1618],[2505,1616],[2501,1614],[2499,1613],[2497,1611],[2491,1606],[2344,1488],[2343,1486],[2341,1485],[2336,1481],[2335,1481],[2334,1480],[2327,1475],[2317,1467],[2311,1462],[2308,1459],[2303,1455],[2224,1391],[2143,1326],[2109,1298],[2103,1294],[2098,1290],[2093,1286],[2089,1282],[2073,1267],[2068,1263],[2067,1262],[2064,1259],[2057,1253],[2051,1248],[2047,1245],[2042,1241],[2038,1237],[2034,1233],[2020,1221],[1985,1190],[1981,1186],[1974,1179],[1941,1148],[1898,1110],[1884,1097],[1880,1093],[1876,1090],[1874,1088],[1862,1078],[1852,1068],[1850,1066],[1847,1064],[1843,1060],[1769,993],[1723,952],[1718,947],[1657,891],[1650,884],[1633,868],[1630,865],[1625,861],[1621,858],[1618,854],[1614,851],[1585,827],[1580,822],[1557,803],[1553,800],[1549,796],[1543,791],[1434,692],[1427,686],[1402,664],[1397,660],[1376,640],[1373,638],[1370,635],[1367,632],[1365,630],[1342,609],[1340,607],[1316,585],[1294,566],[1247,523],[1243,520],[1238,515],[1236,514],[1228,508],[1084,378],[1078,372],[1073,368],[1068,364],[1062,360],[1057,356],[1051,353],[1045,350],[1040,347],[1034,345],[1029,343],[1023,341],[1017,339],[1011,337],[1005,336],[1e3,335],[993,334],[736,293],[491,252],[490,252],[358,232],[353,231],[348,230],[133,197],[34,181],[25,179],[17,177],[7,174],[-1,171],[-9,168],[-20,164],[-28,160],[-36,155],[-44,150],[-52,145],[-57,141],[-62,137],[-162,52],[-167,47],[-287,-56],[-293,-61],[-300,-66],[-308,-72],[-327,-85],[-335,-91],[-353,-105],[-371,-119],[-445,-177],[-452,-183],[-460,-189],[-467,-196],[-482,-211],[-488,-217],[-494,-222],[-499,-226],[-509,-234],[-536,-255],[-545,-262],[-600,-305],[-628,-327],[-632,-330],[-652,-345],[-657,-349],[-663,-352],[-668,-356],[-673,-358],[-679,-361],[-684,-363],[-690,-365],[-696,-367],[-702,-368],[-707,-369],[-713,-370],[-719,-372],[-724,-372],[-730,-373],[-734,-373],[-740,-374],[-745,-374],[-749,-374],[-754,-373],[-761,-373],[-767,-372],[-774,-371],[-780,-370],[-787,-369],[-794,-366],[-802,-364],[-916,-326],[-921,-324],[-983,-303],[-994,-300],[-997,-299],[-1e3,-298],[-1006,-296],[-1031,-289],[-1036,-287],[-1100,-265],[-1103,-264],[-1120,-258],[-1127,-255],[-1139,-251],[-1141,-250],[-1151,-247],[-1152,-247],[-1279,-204],[-1317,-191],[-1342,-182],[-1345,-181],[-1357,-177],[-1381,-169],[-1384,-168],[-1427,-153],[-1432,-152],[-1436,-150],[-1442,-148],[-1446,-146],[-1452,-143],[-1456,-140],[-1462,-136],[-1467,-132],[-1472,-127],[-1475,-124],[-1510,-83],[-1515,-77],[-1535,-55],[-1537,-53],[-1549,-38],[-1553,-34],[-1563,-22],[-1581,-1],[-1601,23],[-1609,32],[-1619,43],[-1622,46],[-1626,52],[-1650,80],[-1654,84],[-1684,119],[-1707,145],[-1748,194],[-1749,195],[-1788,241],[-1800,255],[-1844,306],[-1885,355],[-1896,368],[-1910,382],[-1968,437],[-1995,463],[-2009,477],[-2025,491],[-2051,512],[-2095,547],[-2116,563],[-2134,578],[-2174,609],[-2190,621],[-2198,627],[-2206,633],[-2220,643],[-2230,651],[-2234,653],[-2238,656],[-2246,663],[-2252,668],[-2261,676],[-2269,682],[-2276,689],[-2284,695],[-2290,700],[-2306,712],[-2327,728],[-2347,743],[-2368,760],[-2385,773],[-2411,793],[-2430,808],[-2458,829],[-2463,832],[-2464,833],[-2476,842],[-2477,842],[-2500,858],[-2532,881],[-2576,913],[-2579,914],[-2580,915],[-2657,970],[-2660,972],[-2667,977],[-2682,989],[-2701,1003],[-2715,1014],[-2727,1023],[-2742,1035],[-2752,1042],[-2753,1043],[-2766,1052],[-2808,1085],[-2819,1094],[-2820,1095],[-2829,1102],[-2942,1188],[-2997,1231],[-3007,1238],[-3017,1245],[-3040,1259],[-3135,1318],[-3137,1319],[-3183,1348],[-3191,1353],[-3199,1359],[-3212,1368],[-3216,1371],[-3222,1376],[-3224,1377],[-3267,1408],[-3288,1423],[-3302,1432],[-3319,1443],[-3325,1448],[-3330,1451],[-3377,1483],[-3407,1504],[-3410,1506],[-3420,1512],[-3432,1521],[-3454,1536],[-3468,1546],[-3482,1556],[-3521,1583],[-3530,1589],[-3583,1626],[-3695,1706],[-3843,1810],[-3857,1820],[-3902,1852],[-3904,1853],[-3959,1892],[-3962,1894],[-3997,1918],[-4019,1933],[-4051,1953],[-4219,2071],[-4276,2111],[-4348,2162],[-4349,2162],[-4448,2231],[-4474,2249],[-4489,2259],[-4496,2264],[-4508,2273],[-4511,2275],[-4515,2277],[-4529,2288],[-4563,2311],[-4616,2348],[-4618,2349],[-4679,2392],[-4712,2415],[-4713,2416],[-4814,2488],[-4934,2572],[-4948,2581],[-4949,2582],[-5009,2624],[-5042,2647],[-5093,2683],[-5183,2746],[-5203,2760],[-5205,2762],[-5330,2849],[-5376,2882],[-5403,2901],[-5408,2904],[-5429,2920],[-5430,2921],[-5447,2933],[-5480,2956],[-5549,3003],[-5550,3004],[-5623,3055],[-5670,3089],[-5693,3104],[-5695,3106],[-5726,3127],[-5786,3167],[-5807,3181],[-5944,3274],[-6003,3316],[-6013,3323],[-6015,3325],[-6100,3386],[-6101,3387],[-6165,3433],[-6169,3436],[-6173,3439],[-6180,3445],[-6181,3446],[-6194,3458],[-6210,3473],[-6241,3503],[-6251,3512],[-6254,3515],[-6262,3523],[-6268,3529],[-6272,3533],[-6280,3540],[-6300,3559],[-6321,3579],[-6345,3602],[-6352,3609],[-6354,3611],[-6355,3612],[-6356,3613],[-6391,3646],[-6405,3659],[-6460,3706],[-6561,3793],[-6566,3798],[-6567,3799],[-6601,3828],[-6617,3842],[-6618,3843],[-6623,3847],[-6656,3875],[-6694,3908],[-6704,3917],[-6715,3927],[-6749,3956],[-6794,3997],[-6814,4014],[-6859,4048],[-6891,4073],[-6901,4081],[-6967,4137],[-6968,4138],[-7026,4186],[-7028,4188],[-7033,4192],[-7039,4197],[-7046,4204],[-7054,4213],[-7059,4218],[-7064,4222],[-7070,4227],[-7102,4251],[-7108,4255],[-7123,4268],[-7124,4269],[-7141,4282],[-7142,4283],[-7154,4293],[-7175,4311],[-7190,4322],[-7214,4342],[-7219,4346],[-7247,4366],[-7253,4371],[-7259,4375],[-7277,4389],[-7280,4392],[-7280,4393],[-7283,4394],[-7318,4423],[-7341,4442],[-7373,4469],[-7421,4506],[-7425,4510],[-7501,4573],[-7585,4640],[-7604,4656],[-7627,4675],[-7651,4694],[-7668,4708],[-7684,4721],[-7702,4735],[-7725,4754],[-7742,4768],[-7758,4781],[-7774,4794],[-7778,4797],[-7797,4813],[-7814,4827],[-7823,4834],[-7828,4839],[-7835,4845],[-7844,4853],[-7874,4882],[-7915,4920],[-8052,5051],[-8309,5297],[-8338,5325],[-8344,5331],[-8456,5438],[-8473,5455],[-8477,5459],[-8517,5496],[-8560,5536],[-8576,5551],[-8623,5595],[-8643,5614],[-8648,5619],[-8702,5669],[-8761,5725],[-8790,5754],[-8803,5768],[-8817,5784],[-8839,5805],[-9002,5969],[-9023,5990],[-9032,5999],[-9086,6053],[-9088,6055],[-9123,6091],[-9155,6122],[-9160,6127],[-9170,6137],[-9172,6139],[-9203,6169],[-9228,6195],[-9263,6228],[-9339,6302],[-9452,6412],[-9474,6434],[-9503,6462],[-9505,6464],[-9592,6545],[-9616,6570],[-9650,6599],[-9668,6613],[-9683,6624],[-9710,6645],[-10104,6939],[-10109,6943],[-10113,6947],[-10119,6952],[-10123,6956],[-10126,6959],[-10130,6963],[-10132,6967],[-10134,6970],[-10135,6974],[-10136,6978],[-10137,6982],[-10138,6987],[-10138,6990],[-10140,7010],[-10142,7026],[-10142,7030],[-10141,7033],[-10140,7040],[-10139,7043],[-10138,7047],[-10135,7051],[-10132,7056],[-10126,7063],[-10121,7067],[-10115,7071],[-10108,7077],[-10106,7078],[-10098,7083],[-10078,7096],[-10071,7099],[-10058,7104],[-9999,7121],[-9932,7142],[-9889,7155],[-9822,7175],[-9786,7186],[-9772,7191],[-9755,7198],[-9733,7210],[-9667,7256],[-9627,7284],[-9631,7282],[-9655,7265],[-9662,7261],[-9669,7256],[-9678,7251],[-9685,7249],[-9698,7245],[-9714,7243],[-9725,7243],[-9737,7244],[-9750,7247],[-9765,7253],[-9786,7261],[-9805,7269],[-9868,7302],[-9934,7336],[-9942,7341],[-9960,7349],[-9997,7369],[-10019,7380],[-10059,7401],[-10101,7423],[-10120,7433],[-10191,7471],[-10267,7512],[-10286,7521],[-10319,7538],[-10363,7561],[-10388,7573],[-10426,7589],[-10458,7602],[-10701,7706],[-10766,7734],[-10817,7757],[-10860,7782],[-10900,7806],[-10997,7865],[-11077,7913],[-11096,7924],[-11133,7947],[-11183,7977],[-11291,8043],[-11309,8054],[-11325,8064],[-11351,8079],[-11358,8083],[-11462,8146],[-11493,8162],[-11521,8174],[-11522,8175],[-11529,8178],[-11540,8182],[-11566,8192],[-11581,8197],[-11617,8211],[-11641,8220],[-11669,8233],[-11700,8249],[-11740,8275],[-11803,8319],[-11865,8362],[-11936,8412],[-12003,8459],[-12079,8513],[-12160,8569],[-12207,8602],[-12285,8655],[-12324,8678],[-12362,8696],[-12368,8699],[-12380,8703],[-12389,8706],[-12404,8712],[-12416,8716],[-12454,8727],[-12489,8737],[-12499,8740],[-12511,8743],[-12520,8746],[-12528,8749],[-12536,8752],[-12556,8760],[-12572,8768],[-12586,8775],[-12600,8782],[-12611,8789],[-12621,8795],[-12663,8822],[-12680,8832],[-12693,8839],[-12710,8848],[-12727,8856],[-12744,8862],[-12772,8871],[-12799,8877],[-12842,8884],[-12880,8890],[-12900,8894],[-12919,8899],[-12942,8906],[-12962,8914],[-12979,8922],[-12997,8932],[-13012,8941],[-13027,8950],[-13058,8972],[-13109,9008],[-13120,9015],[-13132,9022],[-13136,9025],[-13195,9060],[-13307,9123],[-13373,9161],[-13478,9221],[-13512,9242],[-13543,9263],[-13569,9286],[-13595,9314],[-13607,9329],[-13626,9352],[-13636,9364],[-13643,9373],[-13654,9387],[-13722,9472],[-13731,9483],[-13758,9517],[-13792,9556],[-13829,9593],[-13915,9677],[-13938,9699],[-13967,9723],[-13983,9734],[-13998,9745],[-14013,9755],[-14061,9783],[-14216,9876],[-14294,9923],[-14430,10005],[-14481,10029],[-14504,10037],[-14509,10039],[-14530,10045],[-14599,10060],[-14624,10065],[-14660,10075],[-14681,10083],[-14688,10086],[-14716,10099],[-14758,10124],[-14811,10154],[-14832,10168],[-14843,10175],[-14857,10185],[-14866,10192],[-14877,10201],[-14891,10214],[-14908,10232],[-14925,10253],[-14936,10269],[-14954,10297],[-14974,10327],[-15022,10402],[-15038,10426],[-15071,10477],[-15081,10491],[-15091,10505],[-15109,10527],[-15126,10545],[-15141,10561],[-15174,10596],[-15186,10607],[-15201,10621],[-15213,10631],[-15226,10640],[-15243,10651],[-15259,10660],[-15274,10668],[-15291,10676],[-15306,10681],[-15335,10690],[-15354,10694],[-15374,10698],[-15396,10701],[-15461,10705],[-15509,10713],[-15557,10729],[-15598,10748],[-15637,10774],[-15660,10793],[-15674,10805],[-15686,10817],[-15724,10866],[-15731,10873],[-15734,10876],[-15736,10878],[-15739,10883],[-15741,10885],[-15744,10889],[-15746,10891],[-15748,10893],[-15749,10895],[-15751,10897],[-15752,10899],[-15754,10902],[-15757,10904],[-15762,10912],[-15764,10914],[-15764,10915],[-15765,10915],[-15770,10922],[-15771,10923],[-15784,10939],[-15782,10939]],src:["shenyang-jinzhou","tieling-shenyang"]},{code:"Z517",stops:[["\u9526\u5DDE\u5357","Jinzhou South",512,512,0],["\u6C88\u9633\u5317","Shenyang North",626,635,917],["\u94C1\u5CAD","Tieling",673,673,1158]],path:[[-15782,10939],[-15784,10939],[-15771,10923],[-15770,10922],[-15765,10915],[-15764,10915],[-15764,10914],[-15762,10912],[-15757,10904],[-15754,10902],[-15752,10899],[-15751,10897],[-15749,10895],[-15748,10893],[-15746,10891],[-15744,10889],[-15741,10885],[-15739,10883],[-15736,10878],[-15734,10876],[-15731,10873],[-15724,10866],[-15686,10817],[-15674,10805],[-15660,10793],[-15637,10774],[-15598,10748],[-15557,10729],[-15509,10713],[-15461,10705],[-15396,10701],[-15374,10698],[-15354,10694],[-15335,10690],[-15306,10681],[-15291,10676],[-15274,10668],[-15259,10660],[-15243,10651],[-15226,10640],[-15213,10631],[-15201,10621],[-15186,10607],[-15174,10596],[-15141,10561],[-15126,10545],[-15109,10527],[-15091,10505],[-15081,10491],[-15071,10477],[-15038,10426],[-15022,10402],[-14974,10327],[-14954,10297],[-14936,10269],[-14925,10253],[-14908,10232],[-14891,10214],[-14877,10201],[-14866,10192],[-14857,10185],[-14843,10175],[-14832,10168],[-14811,10154],[-14758,10124],[-14716,10099],[-14688,10086],[-14681,10083],[-14660,10075],[-14624,10065],[-14599,10060],[-14530,10045],[-14509,10039],[-14504,10037],[-14481,10029],[-14430,10005],[-14294,9923],[-14216,9876],[-14061,9783],[-14013,9755],[-13998,9745],[-13983,9734],[-13967,9723],[-13938,9699],[-13915,9677],[-13829,9593],[-13792,9556],[-13758,9517],[-13731,9483],[-13722,9472],[-13654,9387],[-13643,9373],[-13636,9364],[-13626,9352],[-13607,9329],[-13595,9314],[-13569,9286],[-13543,9263],[-13512,9242],[-13478,9221],[-13373,9161],[-13307,9123],[-13195,9060],[-13136,9025],[-13132,9022],[-13120,9015],[-13109,9008],[-13058,8972],[-13027,8950],[-13012,8941],[-12997,8932],[-12979,8922],[-12962,8914],[-12942,8906],[-12919,8899],[-12900,8894],[-12880,8890],[-12842,8884],[-12799,8877],[-12772,8871],[-12744,8862],[-12727,8856],[-12710,8848],[-12693,8839],[-12680,8832],[-12663,8822],[-12621,8795],[-12611,8789],[-12600,8782],[-12586,8775],[-12572,8768],[-12556,8760],[-12536,8752],[-12528,8749],[-12520,8746],[-12511,8743],[-12499,8740],[-12489,8737],[-12454,8727],[-12416,8716],[-12404,8712],[-12389,8706],[-12380,8703],[-12368,8699],[-12362,8696],[-12324,8678],[-12285,8655],[-12207,8602],[-12160,8569],[-12079,8513],[-12003,8459],[-11936,8412],[-11865,8362],[-11803,8319],[-11740,8275],[-11700,8249],[-11669,8233],[-11641,8220],[-11617,8211],[-11581,8197],[-11566,8192],[-11540,8182],[-11529,8178],[-11522,8175],[-11521,8174],[-11493,8162],[-11462,8146],[-11358,8083],[-11351,8079],[-11325,8064],[-11309,8054],[-11291,8043],[-11183,7977],[-11133,7947],[-11096,7924],[-11077,7913],[-10997,7865],[-10900,7806],[-10860,7782],[-10817,7757],[-10766,7734],[-10701,7706],[-10458,7602],[-10426,7589],[-10388,7573],[-10363,7561],[-10319,7538],[-10286,7521],[-10267,7512],[-10191,7471],[-10120,7433],[-10101,7423],[-10059,7401],[-10019,7380],[-9997,7369],[-9960,7349],[-9942,7341],[-9934,7336],[-9868,7302],[-9805,7269],[-9786,7261],[-9765,7253],[-9750,7247],[-9737,7244],[-9725,7243],[-9714,7243],[-9698,7245],[-9685,7249],[-9678,7251],[-9669,7256],[-9662,7261],[-9655,7265],[-9631,7282],[-9627,7284],[-9667,7256],[-9733,7210],[-9755,7198],[-9772,7191],[-9786,7186],[-9822,7175],[-9889,7155],[-9932,7142],[-9999,7121],[-10058,7104],[-10071,7099],[-10078,7096],[-10098,7083],[-10106,7078],[-10108,7077],[-10115,7071],[-10121,7067],[-10126,7063],[-10132,7056],[-10135,7051],[-10138,7047],[-10139,7043],[-10140,7040],[-10141,7033],[-10142,7030],[-10142,7026],[-10140,7010],[-10138,6990],[-10138,6987],[-10137,6982],[-10136,6978],[-10135,6974],[-10134,6970],[-10132,6967],[-10130,6963],[-10126,6959],[-10123,6956],[-10119,6952],[-10113,6947],[-10109,6943],[-10104,6939],[-9710,6645],[-9683,6624],[-9668,6613],[-9650,6599],[-9616,6570],[-9592,6545],[-9505,6464],[-9503,6462],[-9474,6434],[-9452,6412],[-9339,6302],[-9263,6228],[-9228,6195],[-9203,6169],[-9172,6139],[-9170,6137],[-9160,6127],[-9155,6122],[-9123,6091],[-9088,6055],[-9086,6053],[-9032,5999],[-9023,5990],[-9002,5969],[-8839,5805],[-8817,5784],[-8803,5768],[-8790,5754],[-8761,5725],[-8702,5669],[-8648,5619],[-8643,5614],[-8623,5595],[-8576,5551],[-8560,5536],[-8517,5496],[-8477,5459],[-8473,5455],[-8456,5438],[-8344,5331],[-8338,5325],[-8309,5297],[-8052,5051],[-7915,4920],[-7874,4882],[-7844,4853],[-7835,4845],[-7828,4839],[-7823,4834],[-7814,4827],[-7797,4813],[-7778,4797],[-7774,4794],[-7758,4781],[-7742,4768],[-7725,4754],[-7702,4735],[-7684,4721],[-7668,4708],[-7651,4694],[-7627,4675],[-7604,4656],[-7585,4640],[-7501,4573],[-7425,4510],[-7421,4506],[-7373,4469],[-7341,4442],[-7318,4423],[-7283,4394],[-7280,4393],[-7280,4392],[-7277,4389],[-7259,4375],[-7253,4371],[-7247,4366],[-7219,4346],[-7214,4342],[-7190,4322],[-7175,4311],[-7154,4293],[-7142,4283],[-7141,4282],[-7124,4269],[-7123,4268],[-7108,4255],[-7102,4251],[-7070,4227],[-7064,4222],[-7059,4218],[-7054,4213],[-7046,4204],[-7039,4197],[-7033,4192],[-7028,4188],[-7026,4186],[-6968,4138],[-6967,4137],[-6901,4081],[-6891,4073],[-6859,4048],[-6814,4014],[-6794,3997],[-6749,3956],[-6715,3927],[-6704,3917],[-6694,3908],[-6656,3875],[-6623,3847],[-6618,3843],[-6617,3842],[-6601,3828],[-6567,3799],[-6566,3798],[-6561,3793],[-6460,3706],[-6405,3659],[-6391,3646],[-6356,3613],[-6355,3612],[-6354,3611],[-6352,3609],[-6345,3602],[-6321,3579],[-6300,3559],[-6280,3540],[-6272,3533],[-6268,3529],[-6262,3523],[-6254,3515],[-6251,3512],[-6241,3503],[-6210,3473],[-6194,3458],[-6181,3446],[-6180,3445],[-6173,3439],[-6169,3436],[-6165,3433],[-6101,3387],[-6100,3386],[-6015,3325],[-6013,3323],[-6003,3316],[-5944,3274],[-5807,3181],[-5786,3167],[-5726,3127],[-5695,3106],[-5693,3104],[-5670,3089],[-5623,3055],[-5550,3004],[-5549,3003],[-5480,2956],[-5447,2933],[-5430,2921],[-5429,2920],[-5408,2904],[-5403,2901],[-5376,2882],[-5330,2849],[-5205,2762],[-5203,2760],[-5183,2746],[-5093,2683],[-5042,2647],[-5009,2624],[-4949,2582],[-4948,2581],[-4934,2572],[-4814,2488],[-4713,2416],[-4712,2415],[-4679,2392],[-4618,2349],[-4616,2348],[-4563,2311],[-4529,2288],[-4515,2277],[-4511,2275],[-4508,2273],[-4496,2264],[-4489,2259],[-4474,2249],[-4448,2231],[-4349,2162],[-4348,2162],[-4276,2111],[-4219,2071],[-4051,1953],[-4019,1933],[-3997,1918],[-3962,1894],[-3959,1892],[-3904,1853],[-3902,1852],[-3857,1820],[-3843,1810],[-3695,1706],[-3583,1626],[-3530,1589],[-3521,1583],[-3482,1556],[-3468,1546],[-3454,1536],[-3432,1521],[-3420,1512],[-3410,1506],[-3407,1504],[-3377,1483],[-3330,1451],[-3325,1448],[-3319,1443],[-3302,1432],[-3288,1423],[-3267,1408],[-3224,1377],[-3222,1376],[-3216,1371],[-3212,1368],[-3199,1359],[-3191,1353],[-3183,1348],[-3137,1319],[-3135,1318],[-3040,1259],[-3017,1245],[-3007,1238],[-2997,1231],[-2942,1188],[-2829,1102],[-2820,1095],[-2819,1094],[-2808,1085],[-2766,1052],[-2753,1043],[-2752,1042],[-2742,1035],[-2727,1023],[-2715,1014],[-2701,1003],[-2682,989],[-2667,977],[-2660,972],[-2657,970],[-2580,915],[-2579,914],[-2576,913],[-2532,881],[-2500,858],[-2477,842],[-2476,842],[-2464,833],[-2463,832],[-2458,829],[-2430,808],[-2411,793],[-2385,773],[-2368,760],[-2347,743],[-2327,728],[-2306,712],[-2290,700],[-2284,695],[-2276,689],[-2269,682],[-2261,676],[-2252,668],[-2246,663],[-2238,656],[-2234,653],[-2230,651],[-2220,643],[-2206,633],[-2198,627],[-2190,621],[-2174,609],[-2134,578],[-2116,563],[-2095,547],[-2051,512],[-2025,491],[-2009,477],[-1995,463],[-1968,437],[-1910,382],[-1896,368],[-1885,355],[-1844,306],[-1800,255],[-1788,241],[-1749,195],[-1748,194],[-1707,145],[-1684,119],[-1654,84],[-1650,80],[-1626,52],[-1622,46],[-1619,43],[-1609,32],[-1601,23],[-1581,-1],[-1563,-22],[-1553,-34],[-1549,-38],[-1537,-53],[-1535,-55],[-1515,-77],[-1510,-83],[-1475,-124],[-1472,-127],[-1467,-132],[-1462,-136],[-1456,-140],[-1452,-143],[-1446,-146],[-1442,-148],[-1436,-150],[-1432,-152],[-1427,-153],[-1384,-168],[-1381,-169],[-1357,-177],[-1345,-181],[-1342,-182],[-1317,-191],[-1279,-204],[-1152,-247],[-1151,-247],[-1141,-250],[-1139,-251],[-1127,-255],[-1120,-258],[-1103,-264],[-1100,-265],[-1036,-287],[-1031,-289],[-1006,-296],[-1e3,-298],[-997,-299],[-994,-300],[-983,-303],[-921,-324],[-916,-326],[-802,-364],[-794,-366],[-787,-369],[-780,-370],[-774,-371],[-767,-372],[-761,-373],[-754,-373],[-749,-374],[-745,-374],[-740,-374],[-734,-373],[-730,-373],[-724,-372],[-719,-372],[-713,-370],[-707,-369],[-702,-368],[-696,-367],[-690,-365],[-684,-363],[-679,-361],[-673,-358],[-668,-356],[-663,-352],[-657,-349],[-652,-345],[-632,-330],[-628,-327],[-600,-305],[-545,-262],[-536,-255],[-509,-234],[-499,-226],[-494,-222],[-488,-217],[-482,-211],[-467,-196],[-460,-189],[-452,-183],[-445,-177],[-371,-119],[-353,-105],[-335,-91],[-327,-85],[-308,-72],[-300,-66],[-293,-61],[-287,-56],[-167,47],[-162,52],[-62,137],[-57,141],[-52,145],[-44,150],[-36,155],[-28,160],[-20,164],[-9,168],[-1,171],[7,174],[17,177],[25,179],[34,181],[133,197],[348,230],[353,231],[358,232],[490,252],[491,252],[736,293],[993,334],[1e3,335],[1005,336],[1011,337],[1017,339],[1023,341],[1029,343],[1034,345],[1040,347],[1045,350],[1051,353],[1057,356],[1062,360],[1068,364],[1073,368],[1078,372],[1084,378],[1228,508],[1236,514],[1238,515],[1243,520],[1247,523],[1294,566],[1316,585],[1340,607],[1342,609],[1365,630],[1367,632],[1370,635],[1373,638],[1376,640],[1397,660],[1402,664],[1427,686],[1434,692],[1543,791],[1549,796],[1553,800],[1557,803],[1580,822],[1585,827],[1614,851],[1618,854],[1621,858],[1625,861],[1630,865],[1633,868],[1650,884],[1657,891],[1718,947],[1723,952],[1769,993],[1843,1060],[1847,1064],[1850,1066],[1852,1068],[1862,1078],[1874,1088],[1876,1090],[1880,1093],[1884,1097],[1898,1110],[1941,1148],[1974,1179],[1981,1186],[1985,1190],[2020,1221],[2034,1233],[2038,1237],[2042,1241],[2047,1245],[2051,1248],[2057,1253],[2064,1259],[2067,1262],[2068,1263],[2073,1267],[2089,1282],[2093,1286],[2098,1290],[2103,1294],[2109,1298],[2143,1326],[2224,1391],[2303,1455],[2308,1459],[2311,1462],[2317,1467],[2327,1475],[2334,1480],[2335,1481],[2336,1481],[2341,1485],[2343,1486],[2344,1488],[2491,1606],[2497,1611],[2499,1613],[2501,1614],[2505,1616],[2508,1618],[2510,1619],[2512,1620],[2514,1622],[2517,1624],[2519,1625],[2521,1625],[2524,1626],[2526,1627],[2529,1628],[2531,1629],[2534,1629],[2536,1630],[2539,1630],[2553,1633],[2557,1634],[2560,1634],[2564,1635],[2567,1637],[2571,1638],[2574,1639],[2577,1641],[2580,1642],[2583,1644],[2586,1645],[2588,1647],[2591,1649],[2593,1650],[2594,1652],[2597,1653],[2599,1655],[2601,1657],[2603,1659],[2604,1661],[2608,1665],[2611,1669],[2614,1672],[2627,1688],[2629,1689],[2632,1693],[2643,1705],[2645,1707],[2648,1711],[2666,1730],[2667,1732],[2669,1734],[2671,1736],[2673,1738],[2675,1741],[2677,1743],[2679,1745],[2681,1747],[2687,1756],[2693,1763],[2695,1766],[2697,1769],[2700,1772],[2702,1774],[2704,1777],[2711,1784],[2736,1811],[2741,1815],[2743,1817],[2745,1819],[2748,1821],[2750,1823],[2752,1825],[2776,1845],[2780,1848],[2784,1851],[2799,1863],[2807,1870],[2817,1878],[2819,1880],[2821,1882],[2822,1883],[2824,1885],[2829,1888],[2840,1897],[2842,1898],[2845,1901],[2851,1906],[2860,1913],[2913,1957],[2916,1959],[2925,1967],[2933,1974],[2935,1975],[2936,1976],[2938,1977],[2939,1978],[2941,1979],[2943,1980],[2945,1981],[2947,1982],[2950,1983],[2954,1984],[2958,1986],[2966,1988],[2970,1990],[3328,2108],[3336,2110],[3342,2111],[3346,2112],[3350,2113],[3354,2114],[3364,2115],[3373,2116],[3376,2116],[3379,2116],[3382,2116],[3385,2115],[3389,2114],[3394,2113],[3399,2111],[3402,2110],[3406,2107],[3411,2105],[3415,2102],[3417,2101],[3421,2099],[3434,2093],[3439,2091],[3443,2089],[3447,2087],[3451,2086],[3455,2085],[3460,2083],[3471,2080],[3487,2075],[3492,2073],[3525,2063],[3530,2061],[3534,2060],[3540,2058],[3544,2057],[3548,2055],[3551,2054],[3553,2053],[3559,2050],[3566,2046],[3579,2040],[3582,2038],[3606,2027],[3607,2027],[3607,2028],[3607,2027],[3624,2019],[3626,2018],[3632,2015],[3639,2012],[3646,2010],[3658,2005],[3663,2003],[3669,2001],[3675,1999],[3677,1998],[3681,1996],[3686,1994],[3690,1992],[3695,1989],[3697,1988],[3701,1986],[3706,1983],[3712,1979],[3714,1978],[3716,1977],[3719,1975],[3721,1974],[3723,1974],[3725,1973],[3727,1973],[3729,1972],[3745,1968],[3748,1968],[3750,1967],[3751,1967],[3753,1966],[3755,1965],[3757,1964],[3759,1963],[3762,1962],[3765,1960],[3789,1945],[3793,1943],[3797,1941],[3801,1938],[3809,1931],[3814,1926],[3819,1920],[3825,1913],[3827,1911],[3829,1908],[3830,1906],[3836,1896],[3844,1882],[3866,1846],[3868,1842],[3870,1838],[3872,1834],[3874,1829],[3876,1824],[3878,1817],[3880,1811],[3882,1805],[3883,1800],[3887,1785],[3887,1783],[3910,1685],[3910,1682],[3911,1679],[3913,1674],[3925,1620],[3926,1616],[3932,1587],[3936,1571],[3937,1562],[3939,1544],[3942,1513],[3947,1461],[3947,1458],[3950,1418],[3951,1404],[3952,1394],[3960,1303],[3964,1281],[3966,1269],[3972,1244],[3976,1228],[3979,1220],[3983,1212],[3987,1204],[3995,1188],[4004,1170],[4008,1160],[4058,1040],[4104,931],[4105,928],[4125,880],[4138,850],[4162,792],[4170,772],[4172,767],[4184,737],[4187,732],[4192,719],[4193,716],[4195,710],[4195,709],[4196,707],[4196,704],[4199,690],[4201,683],[4206,661],[4207,658],[4216,623],[4223,594],[4224,591],[4225,587],[4226,584],[4226,582],[4227,578],[4227,575],[4227,573],[4228,569],[4228,567],[4229,563],[4229,559],[4232,531],[4232,529],[4233,521],[4240,423],[4240,419],[4250,286],[4250,283],[4252,265],[4254,246],[4259,214],[4261,198],[4262,190],[4268,153],[4268,151],[4277,85],[4278,70],[4279,55],[4277,36],[4272,-14],[4269,-44],[4259,-142],[4256,-170],[4256,-174],[4247,-264],[4242,-308],[4240,-330],[4239,-345],[4239,-357],[4240,-370],[4241,-388],[4245,-431],[4246,-437],[4265,-640],[4265,-645],[4265,-648],[4268,-676],[4270,-689],[4273,-707],[4277,-721],[4281,-730],[4288,-744],[4295,-756],[4302,-766],[4320,-785],[4339,-800],[4348,-807],[4363,-816],[4379,-826],[4390,-834],[4400,-842],[4410,-851],[4423,-865],[4440,-884],[4480,-931],[4486,-939],[4500,-955],[4510,-965],[4802,-1205],[4819,-1219],[5005,-1355],[5015,-1362],[5155,-1466],[5254,-1539],[5269,-1551],[5485,-1736],[5601,-1834],[5603,-1836],[5635,-1863],[5734,-1947],[5759,-1968],[5877,-2068],[5896,-2084],[5905,-2093],[5924,-2111],[5932,-2120],[5940,-2130],[5971,-2170],[5982,-2183],[5987,-2190],[6003,-2210],[6007,-2216],[6012,-2221],[6031,-2246],[6033,-2249],[6049,-2270],[6100,-2336],[6108,-2345],[6281,-2567],[6357,-2665],[6390,-2706],[6406,-2723],[6423,-2737],[6441,-2749],[6567,-2840],[6695,-2930],[6749,-2968],[6804,-3006],[6859,-3045],[6904,-3077],[6909,-3081],[6912,-3084],[6916,-3088],[6920,-3091],[6923,-3095],[6927,-3100],[6929,-3104],[6932,-3108],[6934,-3112],[6937,-3117],[6939,-3121],[6941,-3126],[6947,-3143],[6947,-3144],[6953,-3159],[6956,-3167],[6958,-3172],[6959,-3177],[6975,-3233],[6980,-3232]],src:["jinzhou-shenyang","shenyang-tieling"]},{code:"Z174",stops:[["\u6C88\u9633\u5317","Shenyang North",1116,1116,0],["\u9526\u5DDE\u5357","Jinzhou South",1213,1213,917]],path:[[3607,2028],[3607,2027],[3606,2027],[3582,2038],[3579,2040],[3566,2046],[3559,2050],[3553,2053],[3551,2054],[3548,2055],[3544,2057],[3540,2058],[3534,2060],[3530,2061],[3525,2063],[3492,2073],[3487,2075],[3471,2080],[3460,2083],[3455,2085],[3451,2086],[3447,2087],[3443,2089],[3439,2091],[3434,2093],[3421,2099],[3417,2101],[3415,2102],[3411,2105],[3406,2107],[3402,2110],[3399,2111],[3394,2113],[3389,2114],[3385,2115],[3382,2116],[3379,2116],[3376,2116],[3373,2116],[3364,2115],[3354,2114],[3350,2113],[3346,2112],[3342,2111],[3336,2110],[3328,2108],[2970,1990],[2966,1988],[2958,1986],[2954,1984],[2950,1983],[2947,1982],[2945,1981],[2943,1980],[2941,1979],[2939,1978],[2938,1977],[2936,1976],[2935,1975],[2933,1974],[2925,1967],[2916,1959],[2913,1957],[2860,1913],[2851,1906],[2845,1901],[2842,1898],[2840,1897],[2829,1888],[2824,1885],[2822,1883],[2821,1882],[2819,1880],[2817,1878],[2807,1870],[2799,1863],[2784,1851],[2780,1848],[2776,1845],[2752,1825],[2750,1823],[2748,1821],[2745,1819],[2743,1817],[2741,1815],[2736,1811],[2711,1784],[2704,1777],[2702,1774],[2700,1772],[2697,1769],[2695,1766],[2693,1763],[2687,1756],[2681,1747],[2679,1745],[2677,1743],[2675,1741],[2673,1738],[2671,1736],[2669,1734],[2667,1732],[2666,1730],[2648,1711],[2645,1707],[2643,1705],[2632,1693],[2629,1689],[2627,1688],[2614,1672],[2611,1669],[2608,1665],[2604,1661],[2603,1659],[2601,1657],[2599,1655],[2597,1653],[2594,1652],[2593,1650],[2591,1649],[2588,1647],[2586,1645],[2583,1644],[2580,1642],[2577,1641],[2574,1639],[2571,1638],[2567,1637],[2564,1635],[2560,1634],[2557,1634],[2553,1633],[2539,1630],[2536,1630],[2534,1629],[2531,1629],[2529,1628],[2526,1627],[2524,1626],[2521,1625],[2519,1625],[2517,1624],[2514,1622],[2512,1620],[2510,1619],[2508,1618],[2505,1616],[2501,1614],[2499,1613],[2497,1611],[2491,1606],[2344,1488],[2343,1486],[2341,1485],[2336,1481],[2335,1481],[2334,1480],[2327,1475],[2317,1467],[2311,1462],[2308,1459],[2303,1455],[2224,1391],[2143,1326],[2109,1298],[2103,1294],[2098,1290],[2093,1286],[2089,1282],[2073,1267],[2068,1263],[2067,1262],[2064,1259],[2057,1253],[2051,1248],[2047,1245],[2042,1241],[2038,1237],[2034,1233],[2020,1221],[1985,1190],[1981,1186],[1974,1179],[1941,1148],[1898,1110],[1884,1097],[1880,1093],[1876,1090],[1874,1088],[1862,1078],[1852,1068],[1850,1066],[1847,1064],[1843,1060],[1769,993],[1723,952],[1718,947],[1657,891],[1650,884],[1633,868],[1630,865],[1625,861],[1621,858],[1618,854],[1614,851],[1585,827],[1580,822],[1557,803],[1553,800],[1549,796],[1543,791],[1434,692],[1427,686],[1402,664],[1397,660],[1376,640],[1373,638],[1370,635],[1367,632],[1365,630],[1342,609],[1340,607],[1316,585],[1294,566],[1247,523],[1243,520],[1238,515],[1236,514],[1228,508],[1084,378],[1078,372],[1073,368],[1068,364],[1062,360],[1057,356],[1051,353],[1045,350],[1040,347],[1034,345],[1029,343],[1023,341],[1017,339],[1011,337],[1005,336],[1e3,335],[993,334],[736,293],[491,252],[490,252],[358,232],[353,231],[348,230],[133,197],[34,181],[25,179],[17,177],[7,174],[-1,171],[-9,168],[-20,164],[-28,160],[-36,155],[-44,150],[-52,145],[-57,141],[-62,137],[-162,52],[-167,47],[-287,-56],[-293,-61],[-300,-66],[-308,-72],[-327,-85],[-335,-91],[-353,-105],[-371,-119],[-445,-177],[-452,-183],[-460,-189],[-467,-196],[-482,-211],[-488,-217],[-494,-222],[-499,-226],[-509,-234],[-536,-255],[-545,-262],[-600,-305],[-628,-327],[-632,-330],[-652,-345],[-657,-349],[-663,-352],[-668,-356],[-673,-358],[-679,-361],[-684,-363],[-690,-365],[-696,-367],[-702,-368],[-707,-369],[-713,-370],[-719,-372],[-724,-372],[-730,-373],[-734,-373],[-740,-374],[-745,-374],[-749,-374],[-754,-373],[-761,-373],[-767,-372],[-774,-371],[-780,-370],[-787,-369],[-794,-366],[-802,-364],[-916,-326],[-921,-324],[-983,-303],[-994,-300],[-997,-299],[-1e3,-298],[-1006,-296],[-1031,-289],[-1036,-287],[-1100,-265],[-1103,-264],[-1120,-258],[-1127,-255],[-1139,-251],[-1141,-250],[-1151,-247],[-1152,-247],[-1279,-204],[-1317,-191],[-1342,-182],[-1345,-181],[-1357,-177],[-1381,-169],[-1384,-168],[-1427,-153],[-1432,-152],[-1436,-150],[-1442,-148],[-1446,-146],[-1452,-143],[-1456,-140],[-1462,-136],[-1467,-132],[-1472,-127],[-1475,-124],[-1510,-83],[-1515,-77],[-1535,-55],[-1537,-53],[-1549,-38],[-1553,-34],[-1563,-22],[-1581,-1],[-1601,23],[-1609,32],[-1619,43],[-1622,46],[-1626,52],[-1650,80],[-1654,84],[-1684,119],[-1707,145],[-1748,194],[-1749,195],[-1788,241],[-1800,255],[-1844,306],[-1885,355],[-1896,368],[-1910,382],[-1968,437],[-1995,463],[-2009,477],[-2025,491],[-2051,512],[-2095,547],[-2116,563],[-2134,578],[-2174,609],[-2190,621],[-2198,627],[-2206,633],[-2220,643],[-2230,651],[-2234,653],[-2238,656],[-2246,663],[-2252,668],[-2261,676],[-2269,682],[-2276,689],[-2284,695],[-2290,700],[-2306,712],[-2327,728],[-2347,743],[-2368,760],[-2385,773],[-2411,793],[-2430,808],[-2458,829],[-2463,832],[-2464,833],[-2476,842],[-2477,842],[-2500,858],[-2532,881],[-2576,913],[-2579,914],[-2580,915],[-2657,970],[-2660,972],[-2667,977],[-2682,989],[-2701,1003],[-2715,1014],[-2727,1023],[-2742,1035],[-2752,1042],[-2753,1043],[-2766,1052],[-2808,1085],[-2819,1094],[-2820,1095],[-2829,1102],[-2942,1188],[-2997,1231],[-3007,1238],[-3017,1245],[-3040,1259],[-3135,1318],[-3137,1319],[-3183,1348],[-3191,1353],[-3199,1359],[-3212,1368],[-3216,1371],[-3222,1376],[-3224,1377],[-3267,1408],[-3288,1423],[-3302,1432],[-3319,1443],[-3325,1448],[-3330,1451],[-3377,1483],[-3407,1504],[-3410,1506],[-3420,1512],[-3432,1521],[-3454,1536],[-3468,1546],[-3482,1556],[-3521,1583],[-3530,1589],[-3583,1626],[-3695,1706],[-3843,1810],[-3857,1820],[-3902,1852],[-3904,1853],[-3959,1892],[-3962,1894],[-3997,1918],[-4019,1933],[-4051,1953],[-4219,2071],[-4276,2111],[-4348,2162],[-4349,2162],[-4448,2231],[-4474,2249],[-4489,2259],[-4496,2264],[-4508,2273],[-4511,2275],[-4515,2277],[-4529,2288],[-4563,2311],[-4616,2348],[-4618,2349],[-4679,2392],[-4712,2415],[-4713,2416],[-4814,2488],[-4934,2572],[-4948,2581],[-4949,2582],[-5009,2624],[-5042,2647],[-5093,2683],[-5183,2746],[-5203,2760],[-5205,2762],[-5330,2849],[-5376,2882],[-5403,2901],[-5408,2904],[-5429,2920],[-5430,2921],[-5447,2933],[-5480,2956],[-5549,3003],[-5550,3004],[-5623,3055],[-5670,3089],[-5693,3104],[-5695,3106],[-5726,3127],[-5786,3167],[-5807,3181],[-5944,3274],[-6003,3316],[-6013,3323],[-6015,3325],[-6100,3386],[-6101,3387],[-6165,3433],[-6169,3436],[-6173,3439],[-6180,3445],[-6181,3446],[-6194,3458],[-6210,3473],[-6241,3503],[-6251,3512],[-6254,3515],[-6262,3523],[-6268,3529],[-6272,3533],[-6280,3540],[-6300,3559],[-6321,3579],[-6345,3602],[-6352,3609],[-6354,3611],[-6355,3612],[-6356,3613],[-6391,3646],[-6405,3659],[-6460,3706],[-6561,3793],[-6566,3798],[-6567,3799],[-6601,3828],[-6617,3842],[-6618,3843],[-6623,3847],[-6656,3875],[-6694,3908],[-6704,3917],[-6715,3927],[-6749,3956],[-6794,3997],[-6814,4014],[-6859,4048],[-6891,4073],[-6901,4081],[-6967,4137],[-6968,4138],[-7026,4186],[-7028,4188],[-7033,4192],[-7039,4197],[-7046,4204],[-7054,4213],[-7059,4218],[-7064,4222],[-7070,4227],[-7102,4251],[-7108,4255],[-7123,4268],[-7124,4269],[-7141,4282],[-7142,4283],[-7154,4293],[-7175,4311],[-7190,4322],[-7214,4342],[-7219,4346],[-7247,4366],[-7253,4371],[-7259,4375],[-7277,4389],[-7280,4392],[-7280,4393],[-7283,4394],[-7318,4423],[-7341,4442],[-7373,4469],[-7421,4506],[-7425,4510],[-7501,4573],[-7585,4640],[-7604,4656],[-7627,4675],[-7651,4694],[-7668,4708],[-7684,4721],[-7702,4735],[-7725,4754],[-7742,4768],[-7758,4781],[-7774,4794],[-7778,4797],[-7797,4813],[-7814,4827],[-7823,4834],[-7828,4839],[-7835,4845],[-7844,4853],[-7874,4882],[-7915,4920],[-8052,5051],[-8309,5297],[-8338,5325],[-8344,5331],[-8456,5438],[-8473,5455],[-8477,5459],[-8517,5496],[-8560,5536],[-8576,5551],[-8623,5595],[-8643,5614],[-8648,5619],[-8702,5669],[-8761,5725],[-8790,5754],[-8803,5768],[-8817,5784],[-8839,5805],[-9002,5969],[-9023,5990],[-9032,5999],[-9086,6053],[-9088,6055],[-9123,6091],[-9155,6122],[-9160,6127],[-9170,6137],[-9172,6139],[-9203,6169],[-9228,6195],[-9263,6228],[-9339,6302],[-9452,6412],[-9474,6434],[-9503,6462],[-9505,6464],[-9592,6545],[-9616,6570],[-9650,6599],[-9668,6613],[-9683,6624],[-9710,6645],[-10104,6939],[-10109,6943],[-10113,6947],[-10119,6952],[-10123,6956],[-10126,6959],[-10130,6963],[-10132,6967],[-10134,6970],[-10135,6974],[-10136,6978],[-10137,6982],[-10138,6987],[-10138,6990],[-10140,7010],[-10142,7026],[-10142,7030],[-10141,7033],[-10140,7040],[-10139,7043],[-10138,7047],[-10135,7051],[-10132,7056],[-10126,7063],[-10121,7067],[-10115,7071],[-10108,7077],[-10106,7078],[-10098,7083],[-10078,7096],[-10071,7099],[-10058,7104],[-9999,7121],[-9932,7142],[-9889,7155],[-9822,7175],[-9786,7186],[-9772,7191],[-9755,7198],[-9733,7210],[-9667,7256],[-9627,7284],[-9631,7282],[-9655,7265],[-9662,7261],[-9669,7256],[-9678,7251],[-9685,7249],[-9698,7245],[-9714,7243],[-9725,7243],[-9737,7244],[-9750,7247],[-9765,7253],[-9786,7261],[-9805,7269],[-9868,7302],[-9934,7336],[-9942,7341],[-9960,7349],[-9997,7369],[-10019,7380],[-10059,7401],[-10101,7423],[-10120,7433],[-10191,7471],[-10267,7512],[-10286,7521],[-10319,7538],[-10363,7561],[-10388,7573],[-10426,7589],[-10458,7602],[-10701,7706],[-10766,7734],[-10817,7757],[-10860,7782],[-10900,7806],[-10997,7865],[-11077,7913],[-11096,7924],[-11133,7947],[-11183,7977],[-11291,8043],[-11309,8054],[-11325,8064],[-11351,8079],[-11358,8083],[-11462,8146],[-11493,8162],[-11521,8174],[-11522,8175],[-11529,8178],[-11540,8182],[-11566,8192],[-11581,8197],[-11617,8211],[-11641,8220],[-11669,8233],[-11700,8249],[-11740,8275],[-11803,8319],[-11865,8362],[-11936,8412],[-12003,8459],[-12079,8513],[-12160,8569],[-12207,8602],[-12285,8655],[-12324,8678],[-12362,8696],[-12368,8699],[-12380,8703],[-12389,8706],[-12404,8712],[-12416,8716],[-12454,8727],[-12489,8737],[-12499,8740],[-12511,8743],[-12520,8746],[-12528,8749],[-12536,8752],[-12556,8760],[-12572,8768],[-12586,8775],[-12600,8782],[-12611,8789],[-12621,8795],[-12663,8822],[-12680,8832],[-12693,8839],[-12710,8848],[-12727,8856],[-12744,8862],[-12772,8871],[-12799,8877],[-12842,8884],[-12880,8890],[-12900,8894],[-12919,8899],[-12942,8906],[-12962,8914],[-12979,8922],[-12997,8932],[-13012,8941],[-13027,8950],[-13058,8972],[-13109,9008],[-13120,9015],[-13132,9022],[-13136,9025],[-13195,9060],[-13307,9123],[-13373,9161],[-13478,9221],[-13512,9242],[-13543,9263],[-13569,9286],[-13595,9314],[-13607,9329],[-13626,9352],[-13636,9364],[-13643,9373],[-13654,9387],[-13722,9472],[-13731,9483],[-13758,9517],[-13792,9556],[-13829,9593],[-13915,9677],[-13938,9699],[-13967,9723],[-13983,9734],[-13998,9745],[-14013,9755],[-14061,9783],[-14216,9876],[-14294,9923],[-14430,10005],[-14481,10029],[-14504,10037],[-14509,10039],[-14530,10045],[-14599,10060],[-14624,10065],[-14660,10075],[-14681,10083],[-14688,10086],[-14716,10099],[-14758,10124],[-14811,10154],[-14832,10168],[-14843,10175],[-14857,10185],[-14866,10192],[-14877,10201],[-14891,10214],[-14908,10232],[-14925,10253],[-14936,10269],[-14954,10297],[-14974,10327],[-15022,10402],[-15038,10426],[-15071,10477],[-15081,10491],[-15091,10505],[-15109,10527],[-15126,10545],[-15141,10561],[-15174,10596],[-15186,10607],[-15201,10621],[-15213,10631],[-15226,10640],[-15243,10651],[-15259,10660],[-15274,10668],[-15291,10676],[-15306,10681],[-15335,10690],[-15354,10694],[-15374,10698],[-15396,10701],[-15461,10705],[-15509,10713],[-15557,10729],[-15598,10748],[-15637,10774],[-15660,10793],[-15674,10805],[-15686,10817],[-15724,10866],[-15731,10873],[-15734,10876],[-15736,10878],[-15739,10883],[-15741,10885],[-15744,10889],[-15746,10891],[-15748,10893],[-15749,10895],[-15751,10897],[-15752,10899],[-15754,10902],[-15757,10904],[-15762,10912],[-15764,10914],[-15764,10915],[-15765,10915],[-15770,10922],[-15771,10923],[-15784,10939],[-15782,10939]],src:["shenyang-jinzhou"]},{code:"Z383",stops:[["\u9526\u5DDE\u5357","Jinzhou South",429,429,0],["\u6C88\u9633\u5317","Shenyang North",545,545,917]],path:[[-15782,10939],[-15784,10939],[-15771,10923],[-15770,10922],[-15765,10915],[-15764,10915],[-15764,10914],[-15762,10912],[-15757,10904],[-15754,10902],[-15752,10899],[-15751,10897],[-15749,10895],[-15748,10893],[-15746,10891],[-15744,10889],[-15741,10885],[-15739,10883],[-15736,10878],[-15734,10876],[-15731,10873],[-15724,10866],[-15686,10817],[-15674,10805],[-15660,10793],[-15637,10774],[-15598,10748],[-15557,10729],[-15509,10713],[-15461,10705],[-15396,10701],[-15374,10698],[-15354,10694],[-15335,10690],[-15306,10681],[-15291,10676],[-15274,10668],[-15259,10660],[-15243,10651],[-15226,10640],[-15213,10631],[-15201,10621],[-15186,10607],[-15174,10596],[-15141,10561],[-15126,10545],[-15109,10527],[-15091,10505],[-15081,10491],[-15071,10477],[-15038,10426],[-15022,10402],[-14974,10327],[-14954,10297],[-14936,10269],[-14925,10253],[-14908,10232],[-14891,10214],[-14877,10201],[-14866,10192],[-14857,10185],[-14843,10175],[-14832,10168],[-14811,10154],[-14758,10124],[-14716,10099],[-14688,10086],[-14681,10083],[-14660,10075],[-14624,10065],[-14599,10060],[-14530,10045],[-14509,10039],[-14504,10037],[-14481,10029],[-14430,10005],[-14294,9923],[-14216,9876],[-14061,9783],[-14013,9755],[-13998,9745],[-13983,9734],[-13967,9723],[-13938,9699],[-13915,9677],[-13829,9593],[-13792,9556],[-13758,9517],[-13731,9483],[-13722,9472],[-13654,9387],[-13643,9373],[-13636,9364],[-13626,9352],[-13607,9329],[-13595,9314],[-13569,9286],[-13543,9263],[-13512,9242],[-13478,9221],[-13373,9161],[-13307,9123],[-13195,9060],[-13136,9025],[-13132,9022],[-13120,9015],[-13109,9008],[-13058,8972],[-13027,8950],[-13012,8941],[-12997,8932],[-12979,8922],[-12962,8914],[-12942,8906],[-12919,8899],[-12900,8894],[-12880,8890],[-12842,8884],[-12799,8877],[-12772,8871],[-12744,8862],[-12727,8856],[-12710,8848],[-12693,8839],[-12680,8832],[-12663,8822],[-12621,8795],[-12611,8789],[-12600,8782],[-12586,8775],[-12572,8768],[-12556,8760],[-12536,8752],[-12528,8749],[-12520,8746],[-12511,8743],[-12499,8740],[-12489,8737],[-12454,8727],[-12416,8716],[-12404,8712],[-12389,8706],[-12380,8703],[-12368,8699],[-12362,8696],[-12324,8678],[-12285,8655],[-12207,8602],[-12160,8569],[-12079,8513],[-12003,8459],[-11936,8412],[-11865,8362],[-11803,8319],[-11740,8275],[-11700,8249],[-11669,8233],[-11641,8220],[-11617,8211],[-11581,8197],[-11566,8192],[-11540,8182],[-11529,8178],[-11522,8175],[-11521,8174],[-11493,8162],[-11462,8146],[-11358,8083],[-11351,8079],[-11325,8064],[-11309,8054],[-11291,8043],[-11183,7977],[-11133,7947],[-11096,7924],[-11077,7913],[-10997,7865],[-10900,7806],[-10860,7782],[-10817,7757],[-10766,7734],[-10701,7706],[-10458,7602],[-10426,7589],[-10388,7573],[-10363,7561],[-10319,7538],[-10286,7521],[-10267,7512],[-10191,7471],[-10120,7433],[-10101,7423],[-10059,7401],[-10019,7380],[-9997,7369],[-9960,7349],[-9942,7341],[-9934,7336],[-9868,7302],[-9805,7269],[-9786,7261],[-9765,7253],[-9750,7247],[-9737,7244],[-9725,7243],[-9714,7243],[-9698,7245],[-9685,7249],[-9678,7251],[-9669,7256],[-9662,7261],[-9655,7265],[-9631,7282],[-9627,7284],[-9667,7256],[-9733,7210],[-9755,7198],[-9772,7191],[-9786,7186],[-9822,7175],[-9889,7155],[-9932,7142],[-9999,7121],[-10058,7104],[-10071,7099],[-10078,7096],[-10098,7083],[-10106,7078],[-10108,7077],[-10115,7071],[-10121,7067],[-10126,7063],[-10132,7056],[-10135,7051],[-10138,7047],[-10139,7043],[-10140,7040],[-10141,7033],[-10142,7030],[-10142,7026],[-10140,7010],[-10138,6990],[-10138,6987],[-10137,6982],[-10136,6978],[-10135,6974],[-10134,6970],[-10132,6967],[-10130,6963],[-10126,6959],[-10123,6956],[-10119,6952],[-10113,6947],[-10109,6943],[-10104,6939],[-9710,6645],[-9683,6624],[-9668,6613],[-9650,6599],[-9616,6570],[-9592,6545],[-9505,6464],[-9503,6462],[-9474,6434],[-9452,6412],[-9339,6302],[-9263,6228],[-9228,6195],[-9203,6169],[-9172,6139],[-9170,6137],[-9160,6127],[-9155,6122],[-9123,6091],[-9088,6055],[-9086,6053],[-9032,5999],[-9023,5990],[-9002,5969],[-8839,5805],[-8817,5784],[-8803,5768],[-8790,5754],[-8761,5725],[-8702,5669],[-8648,5619],[-8643,5614],[-8623,5595],[-8576,5551],[-8560,5536],[-8517,5496],[-8477,5459],[-8473,5455],[-8456,5438],[-8344,5331],[-8338,5325],[-8309,5297],[-8052,5051],[-7915,4920],[-7874,4882],[-7844,4853],[-7835,4845],[-7828,4839],[-7823,4834],[-7814,4827],[-7797,4813],[-7778,4797],[-7774,4794],[-7758,4781],[-7742,4768],[-7725,4754],[-7702,4735],[-7684,4721],[-7668,4708],[-7651,4694],[-7627,4675],[-7604,4656],[-7585,4640],[-7501,4573],[-7425,4510],[-7421,4506],[-7373,4469],[-7341,4442],[-7318,4423],[-7283,4394],[-7280,4393],[-7280,4392],[-7277,4389],[-7259,4375],[-7253,4371],[-7247,4366],[-7219,4346],[-7214,4342],[-7190,4322],[-7175,4311],[-7154,4293],[-7142,4283],[-7141,4282],[-7124,4269],[-7123,4268],[-7108,4255],[-7102,4251],[-7070,4227],[-7064,4222],[-7059,4218],[-7054,4213],[-7046,4204],[-7039,4197],[-7033,4192],[-7028,4188],[-7026,4186],[-6968,4138],[-6967,4137],[-6901,4081],[-6891,4073],[-6859,4048],[-6814,4014],[-6794,3997],[-6749,3956],[-6715,3927],[-6704,3917],[-6694,3908],[-6656,3875],[-6623,3847],[-6618,3843],[-6617,3842],[-6601,3828],[-6567,3799],[-6566,3798],[-6561,3793],[-6460,3706],[-6405,3659],[-6391,3646],[-6356,3613],[-6355,3612],[-6354,3611],[-6352,3609],[-6345,3602],[-6321,3579],[-6300,3559],[-6280,3540],[-6272,3533],[-6268,3529],[-6262,3523],[-6254,3515],[-6251,3512],[-6241,3503],[-6210,3473],[-6194,3458],[-6181,3446],[-6180,3445],[-6173,3439],[-6169,3436],[-6165,3433],[-6101,3387],[-6100,3386],[-6015,3325],[-6013,3323],[-6003,3316],[-5944,3274],[-5807,3181],[-5786,3167],[-5726,3127],[-5695,3106],[-5693,3104],[-5670,3089],[-5623,3055],[-5550,3004],[-5549,3003],[-5480,2956],[-5447,2933],[-5430,2921],[-5429,2920],[-5408,2904],[-5403,2901],[-5376,2882],[-5330,2849],[-5205,2762],[-5203,2760],[-5183,2746],[-5093,2683],[-5042,2647],[-5009,2624],[-4949,2582],[-4948,2581],[-4934,2572],[-4814,2488],[-4713,2416],[-4712,2415],[-4679,2392],[-4618,2349],[-4616,2348],[-4563,2311],[-4529,2288],[-4515,2277],[-4511,2275],[-4508,2273],[-4496,2264],[-4489,2259],[-4474,2249],[-4448,2231],[-4349,2162],[-4348,2162],[-4276,2111],[-4219,2071],[-4051,1953],[-4019,1933],[-3997,1918],[-3962,1894],[-3959,1892],[-3904,1853],[-3902,1852],[-3857,1820],[-3843,1810],[-3695,1706],[-3583,1626],[-3530,1589],[-3521,1583],[-3482,1556],[-3468,1546],[-3454,1536],[-3432,1521],[-3420,1512],[-3410,1506],[-3407,1504],[-3377,1483],[-3330,1451],[-3325,1448],[-3319,1443],[-3302,1432],[-3288,1423],[-3267,1408],[-3224,1377],[-3222,1376],[-3216,1371],[-3212,1368],[-3199,1359],[-3191,1353],[-3183,1348],[-3137,1319],[-3135,1318],[-3040,1259],[-3017,1245],[-3007,1238],[-2997,1231],[-2942,1188],[-2829,1102],[-2820,1095],[-2819,1094],[-2808,1085],[-2766,1052],[-2753,1043],[-2752,1042],[-2742,1035],[-2727,1023],[-2715,1014],[-2701,1003],[-2682,989],[-2667,977],[-2660,972],[-2657,970],[-2580,915],[-2579,914],[-2576,913],[-2532,881],[-2500,858],[-2477,842],[-2476,842],[-2464,833],[-2463,832],[-2458,829],[-2430,808],[-2411,793],[-2385,773],[-2368,760],[-2347,743],[-2327,728],[-2306,712],[-2290,700],[-2284,695],[-2276,689],[-2269,682],[-2261,676],[-2252,668],[-2246,663],[-2238,656],[-2234,653],[-2230,651],[-2220,643],[-2206,633],[-2198,627],[-2190,621],[-2174,609],[-2134,578],[-2116,563],[-2095,547],[-2051,512],[-2025,491],[-2009,477],[-1995,463],[-1968,437],[-1910,382],[-1896,368],[-1885,355],[-1844,306],[-1800,255],[-1788,241],[-1749,195],[-1748,194],[-1707,145],[-1684,119],[-1654,84],[-1650,80],[-1626,52],[-1622,46],[-1619,43],[-1609,32],[-1601,23],[-1581,-1],[-1563,-22],[-1553,-34],[-1549,-38],[-1537,-53],[-1535,-55],[-1515,-77],[-1510,-83],[-1475,-124],[-1472,-127],[-1467,-132],[-1462,-136],[-1456,-140],[-1452,-143],[-1446,-146],[-1442,-148],[-1436,-150],[-1432,-152],[-1427,-153],[-1384,-168],[-1381,-169],[-1357,-177],[-1345,-181],[-1342,-182],[-1317,-191],[-1279,-204],[-1152,-247],[-1151,-247],[-1141,-250],[-1139,-251],[-1127,-255],[-1120,-258],[-1103,-264],[-1100,-265],[-1036,-287],[-1031,-289],[-1006,-296],[-1e3,-298],[-997,-299],[-994,-300],[-983,-303],[-921,-324],[-916,-326],[-802,-364],[-794,-366],[-787,-369],[-780,-370],[-774,-371],[-767,-372],[-761,-373],[-754,-373],[-749,-374],[-745,-374],[-740,-374],[-734,-373],[-730,-373],[-724,-372],[-719,-372],[-713,-370],[-707,-369],[-702,-368],[-696,-367],[-690,-365],[-684,-363],[-679,-361],[-673,-358],[-668,-356],[-663,-352],[-657,-349],[-652,-345],[-632,-330],[-628,-327],[-600,-305],[-545,-262],[-536,-255],[-509,-234],[-499,-226],[-494,-222],[-488,-217],[-482,-211],[-467,-196],[-460,-189],[-452,-183],[-445,-177],[-371,-119],[-353,-105],[-335,-91],[-327,-85],[-308,-72],[-300,-66],[-293,-61],[-287,-56],[-167,47],[-162,52],[-62,137],[-57,141],[-52,145],[-44,150],[-36,155],[-28,160],[-20,164],[-9,168],[-1,171],[7,174],[17,177],[25,179],[34,181],[133,197],[348,230],[353,231],[358,232],[490,252],[491,252],[736,293],[993,334],[1e3,335],[1005,336],[1011,337],[1017,339],[1023,341],[1029,343],[1034,345],[1040,347],[1045,350],[1051,353],[1057,356],[1062,360],[1068,364],[1073,368],[1078,372],[1084,378],[1228,508],[1236,514],[1238,515],[1243,520],[1247,523],[1294,566],[1316,585],[1340,607],[1342,609],[1365,630],[1367,632],[1370,635],[1373,638],[1376,640],[1397,660],[1402,664],[1427,686],[1434,692],[1543,791],[1549,796],[1553,800],[1557,803],[1580,822],[1585,827],[1614,851],[1618,854],[1621,858],[1625,861],[1630,865],[1633,868],[1650,884],[1657,891],[1718,947],[1723,952],[1769,993],[1843,1060],[1847,1064],[1850,1066],[1852,1068],[1862,1078],[1874,1088],[1876,1090],[1880,1093],[1884,1097],[1898,1110],[1941,1148],[1974,1179],[1981,1186],[1985,1190],[2020,1221],[2034,1233],[2038,1237],[2042,1241],[2047,1245],[2051,1248],[2057,1253],[2064,1259],[2067,1262],[2068,1263],[2073,1267],[2089,1282],[2093,1286],[2098,1290],[2103,1294],[2109,1298],[2143,1326],[2224,1391],[2303,1455],[2308,1459],[2311,1462],[2317,1467],[2327,1475],[2334,1480],[2335,1481],[2336,1481],[2341,1485],[2343,1486],[2344,1488],[2491,1606],[2497,1611],[2499,1613],[2501,1614],[2505,1616],[2508,1618],[2510,1619],[2512,1620],[2514,1622],[2517,1624],[2519,1625],[2521,1625],[2524,1626],[2526,1627],[2529,1628],[2531,1629],[2534,1629],[2536,1630],[2539,1630],[2553,1633],[2557,1634],[2560,1634],[2564,1635],[2567,1637],[2571,1638],[2574,1639],[2577,1641],[2580,1642],[2583,1644],[2586,1645],[2588,1647],[2591,1649],[2593,1650],[2594,1652],[2597,1653],[2599,1655],[2601,1657],[2603,1659],[2604,1661],[2608,1665],[2611,1669],[2614,1672],[2627,1688],[2629,1689],[2632,1693],[2643,1705],[2645,1707],[2648,1711],[2666,1730],[2667,1732],[2669,1734],[2671,1736],[2673,1738],[2675,1741],[2677,1743],[2679,1745],[2681,1747],[2687,1756],[2693,1763],[2695,1766],[2697,1769],[2700,1772],[2702,1774],[2704,1777],[2711,1784],[2736,1811],[2741,1815],[2743,1817],[2745,1819],[2748,1821],[2750,1823],[2752,1825],[2776,1845],[2780,1848],[2784,1851],[2799,1863],[2807,1870],[2817,1878],[2819,1880],[2821,1882],[2822,1883],[2824,1885],[2829,1888],[2840,1897],[2842,1898],[2845,1901],[2851,1906],[2860,1913],[2913,1957],[2916,1959],[2925,1967],[2933,1974],[2935,1975],[2936,1976],[2938,1977],[2939,1978],[2941,1979],[2943,1980],[2945,1981],[2947,1982],[2950,1983],[2954,1984],[2958,1986],[2966,1988],[2970,1990],[3328,2108],[3336,2110],[3342,2111],[3346,2112],[3350,2113],[3354,2114],[3364,2115],[3373,2116],[3376,2116],[3379,2116],[3382,2116],[3385,2115],[3389,2114],[3394,2113],[3399,2111],[3402,2110],[3406,2107],[3411,2105],[3415,2102],[3417,2101],[3421,2099],[3434,2093],[3439,2091],[3443,2089],[3447,2087],[3451,2086],[3455,2085],[3460,2083],[3471,2080],[3487,2075],[3492,2073],[3525,2063],[3530,2061],[3534,2060],[3540,2058],[3544,2057],[3548,2055],[3551,2054],[3553,2053],[3559,2050],[3566,2046],[3579,2040],[3582,2038],[3606,2027],[3607,2027],[3607,2028]],src:["jinzhou-shenyang"]},{code:"Z368",stops:[["\u94C1\u5CAD","Tieling",1039,1039,0],["\u6C88\u9633\u5317","Shenyang North",1081,1081,241]],path:[[6980,-3232],[6975,-3233],[6959,-3177],[6958,-3172],[6956,-3167],[6953,-3159],[6947,-3144],[6947,-3143],[6941,-3126],[6939,-3121],[6937,-3117],[6934,-3112],[6932,-3108],[6929,-3104],[6927,-3100],[6923,-3095],[6920,-3091],[6916,-3088],[6912,-3084],[6909,-3081],[6904,-3077],[6859,-3045],[6804,-3006],[6749,-2968],[6695,-2930],[6567,-2840],[6441,-2749],[6423,-2737],[6406,-2723],[6390,-2706],[6357,-2665],[6281,-2567],[6108,-2345],[6100,-2336],[6049,-2270],[6033,-2249],[6031,-2246],[6012,-2221],[6007,-2216],[6003,-2210],[5987,-2190],[5982,-2183],[5971,-2170],[5940,-2130],[5932,-2120],[5924,-2111],[5905,-2093],[5896,-2084],[5877,-2068],[5759,-1968],[5734,-1947],[5635,-1863],[5603,-1836],[5601,-1834],[5485,-1736],[5269,-1551],[5254,-1539],[5155,-1466],[5015,-1362],[5005,-1355],[4819,-1219],[4802,-1205],[4510,-965],[4500,-955],[4486,-939],[4480,-931],[4440,-884],[4423,-865],[4410,-851],[4400,-842],[4390,-834],[4379,-826],[4363,-816],[4348,-807],[4339,-800],[4320,-785],[4302,-766],[4295,-756],[4288,-744],[4281,-730],[4277,-721],[4273,-707],[4270,-689],[4268,-676],[4265,-648],[4265,-645],[4265,-640],[4246,-437],[4245,-431],[4241,-388],[4240,-370],[4239,-357],[4239,-345],[4240,-330],[4242,-308],[4247,-264],[4256,-174],[4256,-170],[4259,-142],[4269,-44],[4272,-14],[4277,36],[4279,55],[4278,70],[4277,85],[4268,151],[4268,153],[4262,190],[4261,198],[4259,214],[4254,246],[4252,265],[4250,283],[4250,286],[4240,419],[4240,423],[4233,521],[4232,529],[4232,531],[4229,559],[4229,563],[4228,567],[4228,569],[4227,573],[4227,575],[4227,578],[4226,582],[4226,584],[4225,587],[4224,591],[4223,594],[4216,623],[4207,658],[4206,661],[4201,683],[4199,690],[4196,704],[4196,707],[4195,709],[4195,710],[4193,716],[4192,719],[4187,732],[4184,737],[4172,767],[4170,772],[4162,792],[4138,850],[4125,880],[4105,928],[4104,931],[4058,1040],[4008,1160],[4004,1170],[3995,1188],[3987,1204],[3983,1212],[3979,1220],[3976,1228],[3972,1244],[3966,1269],[3964,1281],[3960,1303],[3952,1394],[3951,1404],[3950,1418],[3947,1458],[3947,1461],[3942,1513],[3939,1544],[3937,1562],[3936,1571],[3932,1587],[3926,1616],[3925,1620],[3913,1674],[3911,1679],[3910,1682],[3910,1685],[3887,1783],[3887,1785],[3883,1800],[3882,1805],[3880,1811],[3878,1817],[3876,1824],[3874,1829],[3872,1834],[3870,1838],[3868,1842],[3866,1846],[3844,1882],[3836,1896],[3830,1906],[3829,1908],[3827,1911],[3825,1913],[3819,1920],[3814,1926],[3809,1931],[3801,1938],[3797,1941],[3793,1943],[3789,1945],[3765,1960],[3762,1962],[3759,1963],[3757,1964],[3755,1965],[3753,1966],[3751,1967],[3750,1967],[3748,1968],[3745,1968],[3729,1972],[3727,1973],[3725,1973],[3723,1974],[3721,1974],[3719,1975],[3716,1977],[3714,1978],[3712,1979],[3706,1983],[3701,1986],[3697,1988],[3695,1989],[3690,1992],[3686,1994],[3681,1996],[3677,1998],[3675,1999],[3669,2001],[3663,2003],[3658,2005],[3646,2010],[3639,2012],[3632,2015],[3626,2018],[3624,2019],[3607,2027],[3607,2028]],src:["tieling-shenyang"]}],{"dalian-gaizhou":"2026-12-17","shenyang-liaoyang":"2026-12-17","nanfen-dandong":"2026-12-17","shenyang-wafangdian":"2026-12-17","taian-shenyang":"2026-12-17","jinzhou-panjin":"2026-12-17","tieling-shenyang":"2026-12-17","yingkou-shenyang":"2026-12-17","panjin-shenyang":"2026-12-17","dalian-liaoyang":"2026-12-17","wafangdian-dalian":"2026-12-17","shenyang-tieling":"2026-12-17","jinzhou-liaozhong":"2026-12-17","anshan-shenyang":"2026-12-17","jinzhou-shenyang":"2026-12-17","dalian-bayuquan":"2026-12-17","dandong-benxi":"2026-12-17","liaozhong-jinzhou":"2026-12-17","shenyang-yingkou":"2026-12-17","shenyang-jinzhou":"2026-12-17","liaoyang-shenyang":"2026-12-17","shenyang-benxi":"2026-12-17","shenyang-nanfen":"2026-12-17","dalian-yingkou":"2026-12-17","benxi-dandong":"2026-12-17","shenyang-dalian":"2026-12-17","yingkou-dalian":"2026-12-17","benxi-shenyang":"2026-12-17","dalian-anshan":"2026-12-17","bayuquan-shenyang":"2026-12-17","dalian-haicheng":"2026-12-17","liaozhong-shenyang":"2026-12-17","haicheng-shenyang":"2026-12-17","liaoyang-dalian":"2026-12-17","shenyang-liaozhong":"2026-12-17","gaizhou-shenyang":"2026-12-17","jinzhou-taian":"2026-12-17"}];var I4={SHE:["\u6C88\u9633\u6843\u4ED9","Shenyang Taoxian",123.483,41.64],DLC:["\u5927\u8FDE\u5468\u6C34\u5B50","Dalian Zhoushuizi",121.539,38.966],PVG:["\u4E0A\u6D77\u6D66\u4E1C","Shanghai Pudong",121.805,31.145],PEK:["\u5317\u4EAC\u9996\u90FD","Beijing Capital",116.59,40.08],CAN:["\u5E7F\u5DDE\u767D\u4E91","Guangzhou Baiyun",113.3,23.39],TFU:["\u6210\u90FD\u5929\u5E9C","Chengdu Tianfu",104.44,30.31],AS:["\u978D\u5C71","Anshan",122.99,41.1],YK:["\u8425\u53E3","Yingkou",122.24,40.65],DL:["\u5927\u8FDE","Dalian",121.62,38.92],YT:["\u70DF\u53F0","Yantai",121.39,37.5],QD:["\u9752\u5C9B","Qingdao",120.39,36.06],YC:["\u76D0\u57CE","Yancheng",120.16,33.35],JZ:["\u9526\u5DDE","Jinzhou",121.13,41.1],QH:["\u79E6\u7687\u5C9B","Qinhuangdao",119.6,39.93],TS:["\u5510\u5C71","Tangshan",118.18,39.63],TJ:["\u5929\u6D25","Tianjin",117.21,39.12],JN:["\u6D4E\u5357","Jinan",117,36.66],ZZ:["\u90D1\u5DDE","Zhengzhou",113.62,34.75],XA:["\u897F\u5B89","Xi\u2019an",108.95,34.26],WH:["\u6B66\u6C49","Wuhan",114.3,30.59],CS:["\u957F\u6C99","Changsha",112.95,28.23],XZ:["\u5F90\u5DDE","Xuzhou",117.2,34.2],PJ:["\u76D8\u9526","Panjin",122.07,41.12],BH:["\u6E24\u6D77","Bohai Sea",120.33,39.2]},Jt=bd[0];for(let[i,e,t,n,r]of[["CZ6503","A320neo",480,635,"SHE AS YK DL YT QD YC PVG"],["CZ6301","A321neo",480,750,"SHE YK BH JN XZ WH CS CAN"],["CA1602","737-800",540,645,"SHE PJ JZ QH TS PEK"],["CZ6401","A321neo",495,750,"SHE PJ JZ QH TJ ZZ XA TFU"],["CA8953","737-800",470,595,"DLC YT QD YC PVG"],["CZ6321","A321neo",450,685,"DLC YT XZ WH CS CAN"],["CA8991","737-800",450,545,"DLC BH TS PEK"],["CA8925","737-800",445,655,"DLC BH JN ZZ XA TFU"]]){let a=r.split(" "),s=a.map(o=>I4[o]);Jt.push({code:i,type:e,air:!0,from:a[0],to:a.at(-1),path:s.map(([,,o,f])=>[(o-123)*8400,(42-f)*11100]),stops:s.map(([o,f],l)=>[o,f,l?n:t,l?n:t,l])})}function Ui(i){return(i>=86400?"+1 ":"")+[Math.floor(i/3600)%24,Math.floor(i/60)%60].map(e=>String(e).padStart(2,"0")).join(":")}var pc=i=>{try{return JSON.parse(localStorage.getItem("dep12."+i))||[]}catch{return[]}},Bi=new Set(pc("saves")),Zs=pc("recent"),mc=pc("queries");function gc(i,e){try{localStorage.setItem("dep12."+i,JSON.stringify(e))}catch{}}function xc(i,e,t){if(!e)return;let n=i.indexOf(e);n>=0&&i.splice(n,1),i.unshift(e),i.length=Math.min(8,i.length),gc(t,i)}var or=[["\u8FBD\u5357\u6D77\u5CB8","Liaoning coast"],["\u8FBD\u4E1C\u5C71\u8C37","Eastern valley"],["\u8FBD\u897F\u5E73\u539F","Western plain"],["\u57CE\u5E02\u8FD1\u90CA","City outskirts"],["\u4E91\u7AEF\u84DD\u8C03","Blue hour"]];for(let[i,e]of Jt.entries()){e.i=i,e.slow=e.code.startsWith("Z"),e.type??=e.slow?"25T":e.code.startsWith("G")?"CR400BF":"CRH5A",e.zone=e.air?4:i<4?0:i<8?1:i<10?2:3,e.org=e.air?e.code.startsWith("CZ")?["\u4E2D\u56FD\u5357\u65B9\u822A\u7A7A","China Southern"]:["\u4E2D\u56FD\u56FD\u9645\u822A\u7A7A","Air China"]:["\u56FD\u94C1\u6C88\u9633\u5C40\u8F96\u533A","Shenyang railway region"];let t=0,n=e.path.map(([r,a],s)=>{if(s){let[o,f]=e.path[s-1];t+=Math.hypot(r-o,a-f)}return t});if(e.km=t/100,e.air){let r=Math.PI/180;e.km=e.path.reduce((a,[s,o],f)=>{if(!f)return a;let[l,c]=e.path[f-1];return a+12742*Math.asin(Math.sqrt(Math.sin((c-o)/22200*r)**2+Math.cos((42-o/11100)*r)*Math.cos((42-c/11100)*r)*Math.sin((s-l)/16800*r)**2))},0),e.ramp=Math.min(.31,Math.max(.1,1-e.km/((e.stops.at(-1)[2]-e.stops[0][2])/60)/810))}e.stops.forEach((r,a)=>{if(r[5]=n[r[4]]/t,e.air&&a&&a<e.stops.length-1){let s=e.ramp,o=r[5],f=l=>l<s/(2*(1-s))?Math.sqrt(2*s*(1-s)*l):l*(1-s)+s/2;r[2]=r[3]=Math.round(e.stops[0][2]/60+(e.stops.at(-1)[2]-e.stops[0][2]/60)*(o<=.5?f(o):1-f(1-o)))}r[2]*=60,r[3]*=60}),e.start=e.stops[0][2],e.duration=e.stops.at(-1)[2]-e.start,e.line=r=>e.stops[0][+r]+" \u2192 "+e.stops.at(-1)[+r],e.highlight=e.air?[.115,.066,.24,.107,.056,.039,.17,.06][i-16]:[.53,.29,.2,.42,.36,.6,.2,.72,.51,.36,.43,.13,.25,.73,.57,.56][i],e.air&&(e.highlight=e.highlight<e.ramp/(2*(1-e.ramp))?Math.sqrt(2*e.ramp*(1-e.ramp)*e.highlight):e.highlight*(1-e.ramp)+e.ramp/2),e.elapsed=e.highlight*e.duration}var Re=Jt[location.hash==="#air"?16:0];function _1(i){Re=Jt[i],xc(Zs,Re.code,"recent"),yn.paused=!1,yn.rate=1,Re.elapsed>=Re.duration&&(Re.elapsed=Re.duration*Re.highlight)}var yn={paused:!1,rate:1};function wd(i,e,t){for(let n of Jt)e&&n===Re?!t&&!yn.paused&&(n.elapsed=Math.min(n.duration,n.elapsed+i*yn.rate)):n.elapsed=(n.elapsed+i)%n.duration}function hn(i=Re){let e=i.start+i.elapsed,t=i.stops,n=0;for(;n<t.length-1&&e>=t[n+1][2];)n++;let r=t[n],a=t[n+1]||r,s=Math.max(0,(e-r[3])/Math.max(1,a[2]-r[3])),o=i.slow?.018:i.type==="CRH5A"?.035:.08,f=Math.min(1,s/o,(1-s)/o)/(1-o),l=s<o?s*s/(2*o*(1-o)):s>1-o?1-(1-s)**2/(2*o*(1-o)):(s-o/2)/(1-o),c=r[5]+(a[5]-r[5])*l,u=f*i.km*3600*(a[5]-r[5])/Math.max(1,a[2]-r[3]);if(i.air){let d=i.elapsed/i.duration;o=i.ramp,c=d<o?d*d/(2*o*(1-o)):d>1-o?1-(1-d)**2/(2*o*(1-o)):(d-o/2)/(1-o),u=i.km*3600/i.duration*Math.min(1,d/o,(1-d)/o)/(1-o)}return{t:e,j:n,a:r,b:a,f:c,speed:Math.round(u),height:Math.round(1010*Math.min(1,c*6,(1-c)*6))*10,done:e>=t.at(-1)[2]}}var Qe={active:!1,wet:!1,elapsed:0,blend:0},Td=`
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
`;function Ad(i,e,t,n){let r=(l,c)=>e?c:l,a=document.createElement("button");a.className="shutter glass",a.title=r("\u7A97\u8FB9\u7559\u5F71 \xB7 P","Window postcard \xB7 P"),a.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 6h4l2-3h4l2 3h4q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2Z"/><circle cx="12" cy="13" r="4"/></svg>'+r("\u7A97\u8FB9\u7559\u5F71","Postcard"),i.append(a);let s;function o(){if(s||!i.classList.contains("aboard"))return;let l=hn(),c="T "+[Math.floor(l.t/3600),Math.floor(l.t/60)%60,Math.floor(l.t%60)].map(B=>String(B).padStart(2,"0")).join(":")+" \xB7 "+r("\u56DE\u653E","Replay"),u=Re.code,d=Re.line(e),h=!n&&Qe.active&&Qe.wet,g=l.a[+e]+" \xB7 "+or[Re.zone][+e]+" \xB7 "+r("\u6A21\u62DF","Sim."),x=n?r("\u5929\u8FB9\u8FD8\u7559\u7740\u4E00\u7EBF\u6A58\u8272\u3002","A ribbon of amber at the edge of night."):h?r("\u96E8\u843D\u5728\u7A97\u4E0A\uFF0C\u706F\u706B\u843D\u8FDB\u6CB3\u91CC\u3002","Rain on the glass, lights on the river."):r("\u5C71\u4E00\u7A0B\uFF0C\u6C34\u4E00\u7A0B\uFF0C\u4ECA\u591C\u5411\u6D77\u800C\u884C\u3002","Past the hills and rivers, on to the sea."),m=i.querySelectorAll("canvas")[1],p=document.createElement("canvas");t.invalidate(),t.draw(0);let S=p.width=m.width,w=p.height=m.height;p.getContext("2d").drawImage(m,0,0);let y=s=document.createElement("dialog");y.className="print9",y.innerHTML='<div class="printHead"><b>'+r("\u7A97\u8FB9\u7559\u5F71","Window postcard")+"</b><small>"+S+" \xD7 "+w+' \xB7 PNG</small><button class="dismiss" aria-label="'+r("\u5173\u95ED","Close")+'">\xD7</button></div><canvas></canvas><div class="printTools"><input maxlength="42" aria-label="'+r("\u4FEE\u6539\u5BC4\u8BED","Edit message")+'"><button class="original">'+r("\u4FDD\u5B58\u539F\u56FE","Save original")+'</button><button class="save">'+r("\u4FDD\u5B58\u660E\u4FE1\u7247","Save postcard")+'</button></div><small role="status"></small>',document.body.append(y);let T=B=>y.querySelector(B),E=T("input"),v=T("canvas"),M=v.getContext("2d");E.value=x;let O=Math.min(S/1300,w/720),I=48*O;v.width=S,v.height=w;function F(){M.drawImage(p,0,0);let B=M.createLinearGradient(0,w-245*O,0,w);B.addColorStop(0,"#02091300"),B.addColorStop(.65,"#020913bb"),B.addColorStop(1,"#020913f5"),M.fillStyle=B,M.fillRect(0,0,S,w),M.save(),M.translate(I,w-I),M.scale(O,O);let A=(S-2*I)/O;M.fillStyle="#ffd79b",M.font="500 17px Helvetica Neue, sans-serif",M.fillText((n?"\u2708   ":"\u25C6   ")+u+"    /    "+d,0,-61,A*.64),M.font="30px Songti SC,STSong,Georgia,serif",M.fillStyle="#fffaf2",M.fillText(E.value.trim()||d,0,-11,A*.67),M.textAlign="right",M.font="17px Helvetica Neue, sans-serif",M.fillStyle="#e0ebfe",M.fillText(g,A,-37,A*.3),M.font="15px Menlo,monospace",M.fillStyle="#adbed5",M.fillText(c+"  UTC+8",A,-9,A*.3),M.restore()}function N(B){(B?p:v).toBlob(b=>{if(!b){T("[role=status]").textContent=r("\u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5","Export failed. Try again.");return}let L=document.createElement("a"),R=URL.createObjectURL(b);L.href=R,L.download=u+"-"+c.replace(/[^0-9]/g,"")+(B?"-view":"-postcard")+".png",L.click(),setTimeout(()=>URL.revokeObjectURL(R),6e4),T("[role=status]").textContent=r("\u5DF2\u751F\u6210 ","Created ")+L.download},"image/png")}E.oninput=F,T(".save").onclick=()=>N(!1),T(".original").onclick=()=>N(!0),T(".dismiss").onclick=()=>y.close(),y.onclick=B=>{B.target===y&&y.close()},y.onclose=()=>{y.remove(),s=null,p.width=v.width=0},F(),y.showModal(),T(".save").focus()}let f=l=>{if(s){l.stopImmediatePropagation(),l.key==="Escape"&&!l.isComposing&&(l.preventDefault(),s.close());return}l.code==="KeyP"&&!l.repeat&&!l.metaKey&&!l.ctrlKey&&!l.altKey&&i.classList.contains("aboard")&&(l.preventDefault(),o())};return a.onclick=o,window.addEventListener("keydown",f,!0),()=>{window.removeEventListener("keydown",f,!0),s?.close()}}var Cd=`\u5373\u5C06\u51FA\u53D1 \xB7 DEPARTURES\u3000/\u3000V12\u30002026-12-16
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
`;var vc={airzh:"203166_3793224-lq.mp3",airen:"203165.mp3",railzh:"474615.mp3",railen:"187247.mp3"},Fa=[1,1,1],Ct,La,lr,fr,S1,Mc,Oi,Fr=!1,Ua=!1,M1=!1,yc=!1,ur=!1,_c=.34,Nr=!1,Sc,Js,cr=(i,e)=>{let t=Ct.createGain();return t.gain.value=i,t.connect(e),t};function Lr(i,e,t){let n=Ct.createOscillator();return n.frequency.value=i,n.connect(cr(e,t)),n.start(),n}function D4(){Ct=new AudioContext;let i=Ct.createDynamicsCompressor();i.threshold.value=-14,i.connect(Ct.destination),La=cr(0,i),lr=cr(0,La),fr=cr(0,La),S1=cr(0,La),Mc=cr(1,La);let e=Ct.createBuffer(2,Ct.sampleRate*9,Ct.sampleRate);for(let s=0;s<2;s++){let o=e.getChannelData(s);for(let f=0;f<o.length;f++)o[f]=2*Math.random()-1}function t(s,o,f,l){let c=Ct.createBufferSource(),u=Ct.createBiquadFilter();c.buffer=e,c.loop=!0,u.type="bandpass",u.frequency.value=s,u.Q.value=o,c.connect(u);let d=cr(f,l);return u.connect(d),c.start(0,Math.random()*8),d}t(78,.91,2,lr),t(360,.85,.34,lr),t(1400,.63,.063,lr),Lr(56,.044,lr),Lr(110,.009,lr);let n=t(125,.66,1.9,fr);Lr(.106,.23,n.gain),t(575,.62,.34,fr),t(2400,.68,.033,fr),Lr(89,.027,fr),Lr(90.2,.014,fr),Lr(183,.006,fr);let r=t(2260,.68,.18,S1);Lr(.14,.029,r.gain),t(720,.75,.35,S1);let a=Ct.createBuffer(2,Math.ceil(Ct.sampleRate*4.84),Ct.sampleRate);for(let s=0;s<2;s++){let o=a.getChannelData(s);for(let f=0;f<8;f++)for(let l of[0,.127]){let c=Math.floor((f*.605+l+.004*s)*Ct.sampleRate);for(let u=0;u<Ct.sampleRate*.22;u++){let d=u/Ct.sampleRate;o[c+u]+=(.7+.15*Math.cos(f*5))*(1-Math.exp(-d*1100))*Math.exp(-d*27)*(.19*Math.sin(477*d)+.075*Math.sin(1111*d)+.057*(Math.random()-.5))}}}Js=Ct.createBufferSource(),Js.buffer=a,Js.loop=!0,Js.connect(lr),Js.start()}function Ks(i,e,t=.25){i.gain.setTargetAtTime(e,Ct.currentTime,t)}function Dr(){Ct&&(Ks(La,Fr&&!ur?_c:0,.075),Ks(lr,Ua?0:Fa[0]),Ks(fr,Ua?Fa[0]:0),Ks(S1,yc?Fa[1]:0),Ks(Mc,Fa[2]))}function b1(){window.syncRecording8?.()}function Da(){if(Oi){try{Oi.stop()}catch{}Oi=null,b1()}}async function Ed(i=!1){if(!Fr||ur||!Ct||!i&&!Nr)return;let e=(Ua?"air":"rail")+(M1?"en":"zh"),t=Ct.createBufferSource();Da(),Oi=t,b1();try{let a=vc[e].endsWith(".mp3")?await(await fetch(vc[e])).arrayBuffer():Uint8Array.from(atob(vc[e]),s=>s.charCodeAt(0)).buffer;t.buffer=await Ct.decodeAudioData(a)}catch{Oi=null,b1();return}if(Oi!==t||!Fr||ur||!i&&!Nr)return;let n=Ct.createBiquadFilter();n.type="lowpass",n.frequency.value=3800,t.connect(n),n.connect(cr(.55,Mc));let r=Ct.currentTime;t.start(r),t.onended=()=>{Oi===t&&(Oi=null,b1())}}function Na(i){clearTimeout(Sc),Fr&&Nr&&!ur&&(Sc=setTimeout(()=>{Ed(),Na(6e5)},i))}var Mt={mix:Fa,setMix(i,e){Fa[i]=e,Dr()},start(i,e,t,n){Ct||D4(),Ct.resume(),Ua=i,M1=e,yc=t,Fr=!0,ur=n,Dr(),Na(35e3)},stop(){Fr=!1,clearTimeout(Sc),Da(),Dr(),setTimeout(()=>{Fr||Ct?.suspend()},500)},change(i,e){(Ua!==i||M1!==e)&&(Da(),Ua=i,M1=e,Dr(),Na(35e3))},rain(i){yc=i,Dr()},volume(i){_c=i,Dr()},get level(){return _c},pause(i){ur!==i&&(ur=i,i&&Da(),Dr(),Na(35e3))},get playing(){return!!Oi},cancel:Da,get enabled(){return Nr},toggle(){Nr=!Nr,Nr||Da(),Na(35e3)},preview(){ur||(Ed(!0),Na(6e5))},get status(){return Ct?.state}};function bc(){Qe.active=!1,Qe.elapsed=Qe.blend=0,Mt.stop()}function Rd(i,e,t,n){let r=(m,p)=>e?p:m,a=document.createElement("button");a.className="nightEntry glass",i.append(a);let s=document.createElement("div");s.className="nightPanel pill",s.innerHTML='<button class="clearSky">\u2600 '+r("\u6674\u5929\u65E5\u843D","Clear sunset")+'</button><button class="wetSky">\u2602 '+r("\u96E8\u591C\u65E5\u843D","Rainy sunset")+'</button><i></i><button class="sound" aria-label="'+r("\u9759\u97F3","Mute")+'"></button><input aria-label="'+r("\u97F3\u91CF","Volume")+'" type="range" min="0" max="65" value="'+Math.round(Mt.level*100)+'"><i></i><button class="ann"></button><button class="listen">'+r("\u8BD5\u542C","Preview")+"</button>",i.append(s),n&&(s.querySelector(".wetSky").hidden=!0,s.querySelector(".clearSky").textContent=r("\u2727 \u84DD\u8C03\u65F6\u523B","\u2727 Blue hour"),s.querySelector(".clearSky").hidden=!1);let o=m=>s.querySelector(m),f=o("input"),l=.34,c=document.createElement("button"),u=document.createElement("div");c.textContent="\u224B",c.title=r("\u5206\u8F68\u97F3\u91CF","Mixer"),u.hidden=!0,u.className="mix12",s.append(c,u),c.onclick=()=>u.hidden=!u.hidden;let d=n&&Re.code.startsWith("CZ");d&&(o(".listen").hidden=o(".ann").hidden=!0,Mt.enabled&&Mt.toggle(),Mt.cancel()),[r("\u73AF\u5883","Cabin"),r("\u96E8\u58F0","Rain"),r("\u5B9E\u5F55","Recording")].forEach((m,p)=>{if(p===1&&n||p===2&&d)return;let S=document.createElement("label");S.textContent=m;let w=document.createElement("input");w.type="range",w.value=Mt.mix[p]*100,w.oninput=()=>Mt.setMix(p,+w.value/100),S.append(w),u.append(S)});function h(){a.textContent=Qe.active?r("\u263E  \u7ED3\u675F\u966A\u4F34","\u263E  End night"):r("\u263E  \u661F\u591C\u540C\u884C","\u263E  Night Journey"),a.setAttribute("aria-pressed",Qe.active),i.classList.toggle("night",Qe.active),o(".clearSky").classList.toggle("sel",n||!Qe.wet),o(".wetSky").classList.toggle("sel",Qe.wet),o(".clearSky").setAttribute("aria-pressed",n||!Qe.wet),o(".wetSky").setAttribute("aria-pressed",Qe.wet),o(".ann").textContent=r("\u81EA\u52A8","Auto")+" "+(Mt.enabled?r("\u5F00","On"):r("\u5173","Off")),o(".ann").setAttribute("aria-pressed",Mt.enabled),o(".sound").textContent=Mt.level?r("\u97F3\u91CF","Vol"):r("\u9759\u97F3","Muted"),o(".listen").disabled=t.paused(),o(".listen").textContent=Mt.playing?r("\u505C\u6B62","Stop"):n?r("\u56FD\u822A\u5B9E\u5F55","Air China"):r("\u5217\u8F66\u5B9E\u5F55","Rail audio"),o(".listen").title=r("\u5176\u4ED6\u884C\u7A0B\u7684\u73B0\u573A\u5F55\u97F3\uFF0C\u975E\u5F53\u524D\u73ED\u6B21\u3002\u70B9\u51FB\u64AD\u653E\u6216\u505C\u6B62\u3002","Field recording from another trip. Click to play or stop.")}function g(m){n||(Qe.wet=m),Mt.rain(!n&&m),t.aboard(),t.invalidate(),h()}o(".clearSky").onclick=()=>g(!1),o(".wetSky").onclick=()=>g(!0),o(".ann").onclick=()=>{Mt.toggle(),h()},window.syncRecording8=h,o(".listen").onclick=()=>{if(Mt.playing){Mt.cancel(),h();return}Mt.level||(Mt.volume(l),f.value=l*100),Mt.preview(),h()},f.oninput=()=>{Mt.volume(+f.value/100),h()},o(".sound").onclick=()=>{Mt.level?(l=Mt.level,Mt.volume(0)):Mt.volume(l),f.value=Mt.level*100,h()};let x=i.querySelector(".picker button:last-child");x.addEventListener("click",()=>{Qe.active&&Mt.pause(t.paused()),h()}),a.onclick=()=>{Qe.active?(bc(),t.invalidate()):(Qe.active=!0,Qe.elapsed=0,t.paused()&&x.click(),Mt.start(n,e,!n&&Qe.wet,!1),t.aboard(),t.invalidate()),h()},Qe.active&&(t.aboard(),Mt.change(n,e),Mt.rain(!n&&Qe.wet),Mt.pause(t.paused())),h()}function Pd(i){let e=new pt({side:Zt,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
 gl_FragColor=vec4(c,1.);}`}),t=new tt(new Lt(3500,64,36),e);return t.renderOrder=101,t.visible=!1,i.add(t),(n,r,a)=>{t.visible=n,t.position.copy(a.position),e.uniforms.t.value=r}}var $s=new V;function Yn(i,e,t,n,r,a){let s=2*Math.PI*r/4,o=Math.max(a-2*r,0),f=Math.PI/4;$s.copy(e),$s[n]=0,$s.normalize();let l=.5*s/(s+o),c=1-$s.angleTo(i)/f;return Math.sign($s[t])===1?c*l:o/(s+o)+l+l*(1-c)}var _n=class i extends Vt{constructor(e=1,t=1,n=1,r=2,a=.1){let s=r*2+1;if(a=Math.min(e/2,t/2,n/2,a),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:a},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let f=new V,l=new V,c=new V(e,t,n).divideScalar(2).subScalar(a),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=u.length/6,x=new V,m=.5/s;for(let p=0,S=0;p<u.length;p+=3,S+=2)switch(f.fromArray(u,p),l.copy(f),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=c.x*Math.sign(f.x)+l.x*a,u[p+1]=c.y*Math.sign(f.y)+l.y*a,u[p+2]=c.z*Math.sign(f.z)+l.z*a,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),h[S+0]=Yn(x,l,"z","y",a,n),h[S+1]=1-Yn(x,l,"y","z",a,t);break;case 1:x.set(-1,0,0),h[S+0]=1-Yn(x,l,"z","y",a,n),h[S+1]=1-Yn(x,l,"y","z",a,t);break;case 2:x.set(0,1,0),h[S+0]=1-Yn(x,l,"x","z",a,e),h[S+1]=Yn(x,l,"z","x",a,n);break;case 3:x.set(0,-1,0),h[S+0]=1-Yn(x,l,"x","z",a,e),h[S+1]=1-Yn(x,l,"z","x",a,n);break;case 4:x.set(0,0,1),h[S+0]=1-Yn(x,l,"x","y",a,e),h[S+1]=1-Yn(x,l,"y","x",a,t);break;case 5:x.set(0,0,-1),h[S+0]=Yn(x,l,"x","y",a,e),h[S+1]=1-Yn(x,l,"y","x",a,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function js(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),a={},s={},o=i[0].morphTargetsRelative,f=new ft;f.morphTargetsRelative=o;let l=0;for(let c=0;c<i.length;++c){let u=i[c],d=0,h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(u.morphAttributes[g]),h++}if(h!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;f.addGroup(l,g,c),l+=g}}if(t){let c=0,u=[];for(let d=0;d<i.length;++d){let h=i[d].index;for(let g=0;g<h.count;++g)u.push(h.getX(g)+c);c+=i[d].attributes.position.count}f.setIndex(u)}for(let c in a){let u=Id(a[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;f.setAttribute(c,u)}for(let c in s){let u=s[c][0].length;if(u!==0){f.morphAttributes=f.morphAttributes||{},f.morphAttributes[c]=[];for(let d=0;d<u;++d){let h=[];for(let x=0;x<s[c].length;++x)h.push(s[c][x][d]);let g=Id(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;f.morphAttributes[c].push(g)}}}return f}function Id(i){let e,t,n,r=-1,a=0;for(let l=0;l<i.length;++l){let c=i[l];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=c.count*t}let s=new e(a),o=new tn(s,t,n),f=0;for(let l=0;l<i.length;++l){let c=i[l];if(c.isInterleavedBufferAttribute){let u=f/t;for(let d=0,h=c.count;d<h;d++)for(let g=0;g<t;g++){let x=c.getComponent(d,g);o.setComponent(d+u,g,x)}}else s.set(c.array,f);f+=c.count*t}return r!==void 0&&(o.gpuType=r),o}function Ba(i,e,t){return i.customProgramCacheKey=()=>e,i.onBeforeCompile=n=>{n.uniforms.rideTime=t,n.vertexShader=`varying vec3 ridePos;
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
 gl_FragColor=vec4(reflected*.315+vec3(.006,.018,.054)+vec3(.029,.036,.045)*smoothstep(.25,.74,y),1.);`}`)},i}function Ld(){let i=document.createElement("canvas");i.width=1024,i.height=512;let e=i.getContext("2d"),t=854,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;function r(f,l,c,u,d,h){e.lineWidth=d,e.strokeStyle=h,e.beginPath(),e.moveTo(f,l),e.lineTo(c,u),e.stroke()}for(let f=0;f<4;f++){if(e.save(),e.translate(f*256,0),r(128,510,128,49,8,"#263d44"),f<2)for(let l=0;l<123;l++){let c=34+l*3.4,u=(15+.24*c)*(.5+.44*n()),d=l%2?-1:1,h=u*(.16+n()*.48);r(128,c,128+d*u,c+h,3,"#193e43");for(let g=0;g<43;g++){let x=n(),m=128+d*u*x,p=c+x*h,S=["#143539","#325c55","#2e5660","#143d42","#466d68"][Math.floor(n()*5)];r(m,p,m+d*(5+n()*14),p-18+n()*36,1.5+n()*2.5,S)}}else for(let l=0;l<105;l++){let c=n()*Math.PI*2,u=Math.sqrt(n()),d=128+Math.sin(c)*u*100,h=211+Math.cos(c)*u*148;r(128,365-n()*158,d,h,2,"#1d383f");for(let g=0;g<64;g++){let x=d+n()*38-19,m=h+n()*56-28;e.fillStyle=["#1a3534","#33565b","#3c6460","#46685c","#2c5755","#5e705a"][Math.floor(n()*6)],e.beginPath(),e.ellipse(x,m,1+n()*5,1+n()*4,c,0,7),e.fill()}}e.restore()}let a=new en(i);a.colorSpace=qt;let s=new un({map:a,side:Ft,alphaTest:.34,fog:!0});s.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv.x=(vMapUv.x+mod(floor(float(gl_InstanceID)/3.),4.))*.25;`),f.fragmentShader=f.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);gl_FragColor.rgb*=vec3(.72,.84,.97)*(.6+.45*vMapUv.y);")};let o=new At(.65,1).translate(0,.5,0);return{geometry:o,mat:s,dispose(){a.dispose(),s.dispose(),o.dispose()}}}function wc(i){return i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor=sRGBTransferOETF(gl_FragColor);")},i}function Dd(){let i=new zt,e=new Map,t=[],n=[],r=Ba(new En({color:16054527,roughness:.32,metalness:.25,side:2}),"enamel",{value:0}),a=(v,M=.23)=>wc(new En({color:v,metalness:M,roughness:.35,side:2})),s=v=>wc(new un({color:v,side:2})),o=a(14214640),f=a(1393786),l=a(2464704),c=a(728368),u=a(10399171,.43),d=a(528671),h=[16768914,16772021,15574356,3228769].map(s);function g(v,M,O=0,I=0,F=0){e.has(M)||e.set(M,[]),v.translate(O,I,F),v.index&&(v=v.toNonIndexed()),v.deleteAttribute("uv"),e.get(M).push(v)}function x(v,M,O,I){let F=[],N=[];for(let A=0;A<=M;A++)for(let b=0;b<=O;b++){F.push(...I(A/M,b/O));let L=A*(O+1)+b;A*b&&N.push(L-O-2,L-1,L,L-O-2,L,L-O-1)}let B=new ft;B.setAttribute("position",new je(F,3)),B.setIndex(N),B.computeVertexNormals(),g(B,v)}function m(v,M){x(v,1,1,(O,I)=>M[O*2+I])}let p=new Qi([[-18.8,.002,-.45],[-18.56,.78,-.4],[-17.8,1.23,-.32],[-16.55,1.62,-.17],[-15,1.91,-.04],[-13,1.98,0],[0,1.98,0],[9,1.98,0],[12,1.84,.13],[14,1.51,.39],[16.7,.92,.79],[18.8,.25,1.14]].map(v=>new V(...v)));function S(v,M,O=0){let I=p.getPoint(v);return[(I.y+O)*Math.cos(M),I.z+(I.y+O)*Math.sin(M),I.x]}x(r,132,64,(v,M)=>S(v,2*Math.PI*M));for(let v of[-1,1]){let A=function(R,U,P,z,X){g(new Nt(R,U,P,48,1,!0).rotateX(-Math.PI/2),X,F,N,B+z)},M=R=>v>0?R:Math.PI-R;x(f,96,6,(R,U)=>S(R,M(-.64+.19*U+.44*R**5),.009)),x(l,96,2,(R,U)=>S(R,M(-.42+.04*U+.44*R**5),.012));for(let R=0;R<3;R++){let U=[.125,.188,.244][R],P=[.06,.053,.039][R];x(c,9,6,(z,X)=>S(U+z*P+X*.018,M(.335-.24*R*.42+.36*X),.035))}for(let R=0;R<36;R++){let U=-12.36+R*.663;Math.abs(U-.8)<.72||Math.abs(U+1.25)<.45||(g(new _n(.086,.49,.35,2,.042),f,1.931*v,.418,U),g(new _n(.075,.39,.264,2,.036),h[R*13%11%4],1.953*v,.414,U))}for(let R of[-13.35,-1.1,.84,11.74])x(u,10,2,(U,P)=>[v*1.998*Math.cos(U*1.12-.495),1.998*Math.sin(U*1.12-.495),R+P*.92-.46]),x(o,10,2,(U,P)=>[v*2.004*Math.cos(U*1.094-.482),2.004*Math.sin(U*1.094-.482),R+P*.845-.423]),g(new Lt(.132,12,8).scale(.42,1.36,1),c,v*1.96,.48,R);let O=(R,U,P=1)=>[v*(1.23+16*R),-.85+R*1.89+.15*Math.sin(U*Math.PI)+(1-R)*P*.32*Math.sin(U*Math.PI)**.55,-4.52+R*8.44+U*(7.77-6.57*R)];for(let R of[-1,1])x(o,8,24,(U,P)=>O(U,P,R));for(let R of[.08,.62,.81])x(u,8,1,(U,P)=>{let z=O(U,R+.012*P);return z[1]+=.015,z});for(let R of[.22,.48,.68,.9]){x(u,1,8,(P,z)=>{let X=O(R+P*.003,.61+z*.39);return X[1]+=.013,X});let U=O(R,.86);g(new Lt(1,12,8).scale(.112,.164,1.18),u,U[0],U[1]-.31,U[2])}let I=(R,U)=>[v*(17.21+2.12*Math.sqrt(R)),1+R*2.28,3.91+R*.67+U*(1.27-.91*R)];x(f,14,2,I),x(l,4,1,(R,U)=>{let P=I(R*.15+.61,U);return P[0]+=v*.013,P}),m(o,[[1*v,1.12,12.78],[1*v,1.12,16.87],[6.3*v,1.87,16.26],[6.3*v,1.87,17.45]]);let F=5.77*v,N=-1.95,B=-3.54;m(u,[[F-.18,-.86,B-1.45],[F-.18,-.21,B+.81],[F-.18,-1.28,B+.55],[F-.18,-1.2,B+2.3]]),g(new _n(.39,.73,2.9,3,.17),u,F,-.77,B+.98),A(1.22,1.27,1.8,-.6,f),A(1.27,.98,1.56,1.08,f),A(.96,.68,.76,2.16,u),A(.68,.34,.43,2.66,c),A(1.16,1.21,.51,-1.34,c),g(new Li(1.166,.089,10,52),u,F,N,B-1.52),g(new Mr(1.17,40),d,F,N,B-1.14);let b=[];for(let R=0;R<24;R++){let U=R*Math.PI/12;b.push(new Vt(.092,.97,.041).rotateY(.52).translate(.068,.64,0).rotateZ(U))}let L=new tt(js(b),u);L.position.set(F,N,B-1.25),i.add(L),t.push(L),g(new Lt(.237,20,10),c,F,N,B-1.33),g(new Lt(.064),s(v>0?5701567:16719928),v*17.26,1.03,3.91)}m(f,[[0,1.37,9.75],[0,1.12,17.7],[0,8.33,15.86],[0,8.33,17.97]]);for(let v of[-1,1])m(l,[[.02*v,2,11],[.02*v,2,13.75],[.02*v,7.89,16.08],[.02*v,7.89,16.65]]),m(o,[[.04*v,4.6,14.44],[.04*v,4.31,15.39],[.04*v,6.42,16.27],[.04*v,6.42,16.27]]);let w=document.createElement("canvas");w.width=512,w.height=80;let y=w.getContext("2d");y.fillStyle="#17395d",y.font="600 51px Arial",y.letterSpacing="9px",y.textAlign="center",y.fillText("DEPARTURES",256,60);let T=new en(w);T.colorSpace=qt;for(let v of[-1,1])g(new At(6.2,.87).rotateY(v*Math.PI/2),wc(new un({map:T,transparent:!0,depthWrite:!1,alphaTest:.08})),v*1.9,1.087,-8.4);for(let[v,M]of e)i.add(new tt(js(M),v));function E(v,M,O,I){let F=new tt(new Lt(.116,12,8),s(I));F.position.set(v,M,O),i.add(F),n.push(F)}E(0,2.02,1,16730949);for(let v of[-1,1])E(17.25*v,1.04,4.97,16777197);return{root:i,update(v){for(let M of t)M.rotation.z=v*18;n.forEach((M,O)=>M.visible=(v+.42*(O>0))%1.45<.128)},dispose(){T.dispose()}}}function Oa(i){let e=i.map(([t,n,r=0,a=0,s=0])=>{let o=t.index?t.toNonIndexed():t;o.deleteAttribute("uv"),o.translate(r,a,s);let f=new Float32Array(o.attributes.position.count*3),l=new Je(n);for(let c=0;c<f.length;c+=3)l.toArray(f,c);return o.setAttribute("color",new tn(f,3)),o});return js(e)}function dr(i,e){e.traverse(t=>{t.geometry?.dispose(),t.material?.dispose()}),i.dispose(),i.forceContextLoss()}function Nd(i,e=!1){let t={value:0},n=new tt(new Lt(3800,48,36),new pt({side:Zt,depthWrite:!1,uniforms:{nightfall:{value:0},overcast:{value:0},clock:t,cruise:{value:e?1:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`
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
dusk=mix(dusk,vec3(.21,.265,.40),cruise*(1.-smoothstep(-.063,.035,v.y)));gl_FragColor=vec4(dusk,1.);}`}));return n.renderOrder=100,i.add(n),(r,a,s=!1)=>{n.visible=!s,n.position.copy(r.position),t.value=a,n.material.uniforms.nightfall.value=!e&&Qe.active?Qe.blend:0,n.material.uniforms.overcast.value=!e&&Qe.active&&Qe.wet?1:0}}function Fd(i,e,t,n=!1){let r=new Ht(1,1,{depthTexture:new Fn(1,1),samples:2}),a=new Ht(1,1,{depthBuffer:!1}),s=new It,o=new pt({uniforms:{source:{value:r.texture},px:{value:new xe}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D source;uniform vec2 px;
 void main(){vec2 p=vec2(px.x,-px.y);
 vec3 a=texture2D(source,v+px).rgb,b=texture2D(source,v-px).rgb,c=texture2D(source,v+p).rgb,d=texture2D(source,v-p).rgb;
 gl_FragColor=vec4(mix((a+b+c+d)*.25,max(max(a,b),max(c,d)),.24),1.);}`}),f=new It,l=new wn,c={soft:{value:a.texture},aboard:{value:0},wet:{value:0},late:{value:0},resolution:{value:new xe},src:{value:r.texture},depth:{value:r.depthTexture},pv:{value:t.projectionMatrixInverse},world:{value:t.matrixWorld},eye:{value:t.position},t:{value:0}},u=new tt(new At(2,2),new pt({uniforms:c,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
uniform sampler2D src,depth;uniform mat4 pv,world;uniform vec3 eye;uniform float t;varying vec2 v;
float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
${Td}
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
}`}));return f.add(u),s.add(new tt(u.geometry,o)),{draw(d,h){let g=i.domElement.width,x=i.domElement.height;c.resolution.value.set(g,x),c.wet.value=!n&&Qe.active&&Qe.wet?1:0,c.late.value=!n&&Qe.active?.14+Qe.blend*.78:0,c.aboard.value=h?1:0,r.setSize(g,x),c.t.value=d,i.setRenderTarget(r),i.render(e,t),h&&c.wet.value&&(a.setSize(Math.max(1,g>>2),Math.max(1,x>>2)),o.uniforms.px.value.set(1/g,1/x),i.setRenderTarget(a),i.render(s,l)),i.setRenderTarget(null),h&&(i.setScissor(0,innerHeight*.07,innerWidth,innerHeight*.86),i.setScissorTest(!0)),i.render(f,l),h&&i.setScissorTest(!1)},dispose(){o.dispose(),a.dispose(),r.dispose(),u.material.dispose(),u.geometry.dispose()}}}function w1(i,e=!1){let t=new It,n=new Bt(40,1,.01,22);n.position.set(0,.13,3.25),n.lookAt(0,0,0);let r=new zt;t.add(r);let a=new On(12965879,6313035,1);t.add(a);let s=new Tr(16759175,4.3,7);s.position.set(1.24,1.26,1.65),t.add(s);let o=new Tn(8961279,1.6);o.position.set(-2,2,-.6),t.add(o);let f=(U,P=.1,z=.6)=>new En({color:U,metalness:P,roughness:z}),l=(U,P,z,X,le,fe=r)=>{let K=new tt(U,P);return K.position.set(z,X,le),fe.add(K),K},c=(U,P,z)=>{let X=new er,le=-U/2,fe=-P/2;return X.moveTo(le+z,fe),X.lineTo(-le-z,fe),X.quadraticCurveTo(-le,fe,-le,fe+z),X.lineTo(-le,-fe-z),X.quadraticCurveTo(-le,-fe,-le-z,-fe),X.lineTo(le+z,-fe),X.quadraticCurveTo(le,-fe,le,-fe-z),X.lineTo(le,fe+z),X.quadraticCurveTo(le,fe,le+z,fe),X};function u(U,P,z,X,le,fe){let K=c(8,5,.45);K.holes.push(c(U,P,z)),l(new Rs(K,{depth:.025,bevelSize:fe,bevelThickness:fe,bevelSegments:6,curveSegments:14}),f(le,.25,.44),0,.04,X)}e?(u(2.94,1.82,.77,0,660517,.015),u(3.02,1.89,.81,.048,3360869,.022),u(3.16,2.01,.85,.116,10398648,.045),u(3.48,2.26,.94,.24,4608618,.095),u(3.84,2.55,1.03,.4,2569292,.077)):(u(3.54,1.79,.28,0,528152,.012),u(3.59,1.84,.29,.04,3426136,.018),u(3.69,1.94,.33,.085,6517634,.034),u(3.89,2.13,.4,.19,2437957,.087),u(4.1,2.31,.48,.31,1516341,.054));let d=new pt({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},flight:{value:+e},late:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float t,flight,late;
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
}`}),h=l(new At(3.55,1.8),d,0,.04,.012),g=r.children.length,x=l(new _n(4.8,.083,.9,4,.035),f(6702638,.1,.55),0,-.852,.49);l(new _n(4.62,.02,.06,3,.008),f(10858173,.72,.21),0,-.811,.122);let m=new zt;r.add(m),m.position.set(1.03,-.8,.49);let p=f(15196105,.03,.68),S=f(1514531,.12,.29),w=f(2310244,.03,.44);l(new Nt(.137,.101,.35,64),p,0,.175,0,m),l(new Nt(.131,.111,.18,64),w,0,.179,0,m);for(let[U,P,z]of[[.144,.026,.354],[.135,.032,.376],[.116,.012,.397]])l(new Nt(U,U+.003,P,64),S,0,z,0,m);for(let U of[.105,.242])l(new Nt(.105+U*.11,.105+U*.11,.004,64),f(14070119),0,U,0,m);let y=new er;y.moveTo(-.055,-.008),y.lineTo(.044,.043),y.lineTo(.001,-.039),y.lineTo(-.01,-.008),y.lineTo(.02,.017),y.lineTo(-.023,-.004);let T=l(new Is(y),f(16242585),-.041,.173,.119,m);T.rotation.y=-.32,m.rotation.y=-.025,m.scale.y=1.09;let E=document.createElement("canvas");E.width=1024,E.height=256;let v=E.getContext("2d");v.fillStyle="#122943",v.fillRect(0,0,1024,256);for(let U=0;U<1024;U+=4)v.fillStyle="#8ea6ba18",v.fillRect(U,0,2,256);v.fillStyle="#f9d89a",v.textAlign="center",v.font="bold 21px Georgia",v.fillText("D E P A R T U R E S",454,204);for(let U=0;U<9;U++){v.strokeStyle="#dbb37477",v.beginPath();for(let P=0;P<=1024;P+=3)v.lineTo(P,58+Math.sin(P*.022+U*.12)*13+U*3);v.stroke()}let M=new en(E);M.colorSpace=qt,M.wrapS=Ji,M.offset.x=.5,M.anisotropy=8,w.color.set(16777215),w.map=M;for(let[U,P]of[[.143,.347],[.138,.369],[.132,.388],[.111,.396],[.104,.01]])l(new Li(U,.0026,10,112).rotateX(Math.PI/2),f(10464961,.62,.24),0,P,0,m);l(new _n(.063,.009,.021,3,.004),f(527895),-.031,.404,.085,m);let O=new un({transparent:!0,opacity:.16,color:658451});l(new Mr(.156,48).rotateX(-Math.PI/2),O,0,-.009,0,m);let I=f(1913159,.02,.9);l(new _n(.65,1.74,.46,6,.155),I,-1.674,-.42,.97),l(new _n(.62,.43,.45,6,.113),f(12173252),-1.677,.25,.99);let F=l(new At(.33,.44),new pt({transparent:!0,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float t;void main(){float a=0.;for(int i=0;i<3;i++){float f=float(i);float x=p.x-.5+(.04+p.y*.13)*sin(p.y*8.-t*1.7+f*1.5)+p.y*.15*cos(p.y*4.+f+t*.6);float w=.034+p.y*.087;a+=exp(-x*x/(w*w))*(.32+.24*sin(p.y*8.+f-t*1.6));}gl_FragColor=vec4(.96,.94,.87,a*.135*(1.-p.y)*smoothstep(.0,.08,p.y));}"}),.025,.611,0,m);e&&r.children.slice(g).forEach(U=>U.visible=!1),h.layers.set(0),F.layers.set(1);let N=new Ht(1,1,{samples:4,minFilter:Xt,magFilter:Xt}),B=new Set;t.traverse(U=>{U.material?.isMeshStandardMaterial&&B.add(U.material)});for(let U of B)U.onBeforeCompile=P=>{P.vertexShader=`varying vec3 pos11;
`+P.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
pos11=position;`),P.fragmentShader=`varying vec3 pos11;
`+P.fragmentShader.replace("#include <colorspace_fragment>",`
 vec3 V11=normalize(vViewPosition);
 float Fr11=pow(1.-abs(dot(normal,V11)),3.);
 gl_FragColor.rgb+=vec3(.038,.092,.19)*Fr11;
 ${U===x.material?`
 vec2 q=pos11.xz;vec2 v=q-vec2(1.03,0.);
 float oc=exp(-max(length(v)-.103,0.)*19.);
 float shadow11=exp(-pow(abs(v.x-v.y*.62)/(.105+.21*max(0.,v.y)),2.))*smoothstep(-.025,.1,v.y);
 float wood=sin(q.y*520.+4.*sin(q.x*5.+q.y*16.)+sin(q.y*83.))+sin(q.y*156.+4.*sin(q.x*3.));
 gl_FragColor.rgb*=1.+wood*.061;
 gl_FragColor.rgb+=vec3(.034,.055,.095)*exp(-abs(q.y+.35)*4.2)+vec3(.13,.052,.015)*exp(-abs(q.x+.61+q.y*.72)*2.3);
 gl_FragColor.rgb*=1.-.74*oc;gl_FragColor.rgb*=1.-.42*shadow11;
 `:"gl_FragColor.rgb+=vec3(.021,.039,.074)*pow(max(0.,dot(normal,normalize(vec3(-1.,.5,.35)))),4.);"}
 gl_FragColor=sRGBTransferOETF(gl_FragColor);`)};x.material.customProgramCacheKey=()=>"wood11";let A=new It,b=new wn,L=new tt(new At(2,2),new pt({uniforms:{image:{value:N.texture}},transparent:!0,premultipliedAlpha:!0,depthWrite:!1,depthTest:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D image;void main(){gl_FragColor=texelFetch(image,ivec2(gl_FragCoord.xy),0);}"}));L.frustumCulled=!1,A.add(L);let R=-1;return{draw(U){let P=i.domElement.width,z=i.domElement.height,X=e?0:Math.round((Qe.active?Qe.blend:0)*96);if(N.width!==P||N.height!==z||R!==X){N.setSize(P,z),R=X,n.aspect=P/z,n.updateProjectionMatrix(),r.scale.x=n.aspect/1.68*(e?1.15:1),r.scale.y=e?1.11:1,m.scale.x=1/r.scale.x,s.intensity=e?.62:5.3*(1-.66*X/96),d.uniforms.late.value=X/96,n.layers.set(0),i.setRenderTarget(N);let le=i.getClearAlpha();i.setClearAlpha(0),i.render(t,n),i.setClearAlpha(le),i.setRenderTarget(null)}d.uniforms.late.value=X/96,d.uniforms.t.value=U,F.material.uniforms.t.value=U,n.layers.set(1),i.autoClear=!1,i.clearDepth(),i.render(t,n),i.render(A,b),i.autoClear=!0},dispose(){L.geometry.dispose(),L.material.dispose(),N.dispose(),M.dispose(),t.traverse(U=>{U.geometry?.dispose(),U.material?.dispose()})}}}function T1(i,e){let t=0,n=0,r=!1,a=1,s=0,o=0,f=0;return{resize(l,c,u=!1){let d=u!==r||innerWidth!==t||innerHeight!==n;if(r=u,!u&&!c&&l>0&&!d&&(s+=Math.min(.05,l),++o>=36)){let h=s/o;f=h<.019?f+1:0,h>.024&&a>.68?(a=Math.max(.68,a-.12),d=!0):f>=5&&a<1&&(a=Math.min(1,a+.08),d=!0,f=0),o=s=0}return d&&(t=innerWidth,n=innerHeight,i.setPixelRatio(u?Math.min(2,Math.max(1.35,devicePixelRatio),3840/t,2400/n):Math.min(devicePixelRatio,1.4,1800/t)*a),i.setSize(t,n),e.aspect=t/n,e.updateProjectionMatrix()),d}}}function Ud(i,e,t){let n=document.createElement("button");i.append(n),n.className="quiet glass",n.textContent=e?"\u26F6  Hide UI":"\u26F6  \u9759\u770B";let r=!1,a=()=>{r=!1,document.body.classList.remove("quietMode")},s=()=>{r=!0,n.blur(),document.body.classList.add("quietMode")};n.onclick=s;let o=l=>{r&&l.isTrusted&&a()},f=l=>{l.altKey||l.ctrlKey||l.metaKey||(l.key==="Escape"&&r&&(l.stopImmediatePropagation(),a()),l.code==="KeyH"&&(l.preventDefault(),r?a():s()),l.target.tagName!=="INPUT"&&(l.code==="Space"&&!l.repeat&&(l.preventDefault(),i.querySelector(".picker button:last-child").click()),l.key==="Tab"&&a()))};return window.addEventListener("keydown",f,!0),window.addEventListener("pointermove",o),window.addEventListener("pointerdown",o),()=>{window.removeEventListener("keydown",f,!0),window.removeEventListener("pointermove",o),window.removeEventListener("pointerdown",o)}}function N4(){let i=document.createElement("canvas");i.width=i.height=1536;let e=i.getContext("2d"),t=35,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;e.fillStyle="#0a192b",e.fillRect(0,0,1536,1536);for(let o=0;o<96;o++){let f=n()*1536,l=n()*1536,c=30+n()**3*202,u=e.createRadialGradient(f,l,0,f,l,c);u.addColorStop(0,"#c16c343d"),u.addColorStop(1,"#90522500"),e.fillStyle=u,e.fillRect(f-c,l-c,c*2,c*2),e.save(),e.translate(f,l),e.rotate(n()*1.4);for(let d=0;d<700;d++){let h=(n()-.5)*c*1.76,g=(n()-.5)*c*1.7;n()>Math.hypot(h,g)/c&&(e.fillStyle=["#ffd692","#eeb887","#ffca76","#af8357","#8497ad"][d%5],e.fillRect(Math.floor(h/5)*5,g,.66+n()*.86,n()*2.4))}e.restore()}function r(o,f,l){e.beginPath();for(let c=0;c<=1536;c+=3)e.lineTo(c,f+99*Math.sin(c*Math.PI/384)+28*Math.cos(c*Math.PI/96)+26*Math.sin(c*Math.PI/256));e.strokeStyle=l,e.lineWidth=o,e.stroke()}for(let o of[413,1160])r(74,o,"#836846"),r(71,o,"#07162b"),r(59,o,"#0b2038");for(let o=0;o<18;o++){e.beginPath();let f=n()*1536,l=n()*1536;e.moveTo(f,l),e.bezierCurveTo(f+270,l-272,f-90,l-249,f+369,l-478),e.lineWidth=.95,e.strokeStyle="#d09b61",e.stroke()}let a=new en(i);a.wrapS=a.wrapT=Ji,a.anisotropy=4;let s=new tt(new At(6800,6800).rotateX(-Math.PI/2),new pt({uniforms:{city:{value:a},flow:{value:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`
 varying vec3 p;uniform sampler2D city;uniform float flow;void main(){
 vec2 q=vec2(p.x,p.z-flow);q+=vec2(25.*sin(q.y*.007),12.*cos(q.x*.012));
 vec3 col=texture2D(city,q/1140.).rgb;
 float haze=smoothstep(270.,2130.,length(p.xz));
 gl_FragColor=vec4(mix(col*vec3(1.94,1.58,1.31)+vec3(.006,.024,.049),vec3(.21,.265,.40),haze),1.);}`}));return s.position.y=-325,{g:s,move(o){s.material.uniforms.flow.value=o*24},dispose(){a.dispose()}}}function F4(){let i=document.createElement("canvas");i.width=512,i.height=160;let e=i.getContext("2d"),t=75,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;e.scale(1,.52);for(let o=0;o<185;o++){let f=68+n()*373,l=175-56*Math.sin(f*.006)+n()*61,c=12+n()*54,u=e.createRadialGradient(f,l,1,f,l,c);u.addColorStop(0,"#7797cc70"),u.addColorStop(.65,"#6681b136"),u.addColorStop(1,"#40598800"),e.fillStyle=u,e.fillRect(f-c,l-c,c*2,c*2)}let r=new en(i),a=new zt,s=new Pi({map:r,transparent:!0,depthWrite:!1,opacity:.52});for(let o=0;o<148;o++){let f=new Ki(s);f.position.set((n()-.5)*2400,-80-n()*140,n()*2200-1100),f.userData.start=f.position.z,f.scale.set(165+n()*430,55+n()*90,1),a.add(f)}return{root:a,move(o){for(let f of a.children)f.position.z=(f.userData.start+1100+o*19)%2200-1100},dispose(){r.dispose()}}}var Kt=3,Bd=0,vi=!1,Ur=!1;function Od(i,e){vi=!1,Kt=3;let t=new Xn({powerPreference:"high-performance",antialias:!0}),n=new It,r=new Bt(43,1,.07,4400);i.append(t.domElement),i.classList.add("flight8");let a=Pd(n),s=Nd(n,!0),o=Fd(t,n,r,!0),f=w1(t,!0),l=Dd(),c=N4(),u=F4(),d=T1(t,r);n.add(c.g,u.root,l.root,new On(13427711,6323108,1.57));let h=n.children.find(b=>b.isHemisphereLight),g=new Tn(16763545,2.35);g.position.set(-100,65,160),n.add(g);let x=new Tn(9420799,1.55);x.position.set(120,12,-55),n.add(x);let m=document.createElement("canvas");m.width=m.height=96;let p=m.getContext("2d"),S=p.createRadialGradient(48,48,0,48,48,48);for(let[b,L]of[[0,"#fffde3"],[.12,"#fff1abed"],[.26,"#ffb25768"],[1,"#ff973000"]])S.addColorStop(b,L);p.fillStyle=S,p.fillRect(0,0,96,96);let w=new en(m),y=new Ki(new Pi({map:w,blending:pi,depthWrite:!1,transparent:!0}));l.root.scale.z=Re.type==="A321neo"?1.18:Re.type==="737-800"?1.05:1,y.position.set(-17.4,1.13,3.88),y.scale.set(1.24,1.24,1),l.root.add(y);let T=new V,E=!0,v=!0,M=document.createElement("div");M.className="views pill",i.append(M);let O=()=>{i.classList.toggle("trackside",Kt===1),i.classList.toggle("aboard",Kt===3),[...M.children].forEach((b,L)=>b.className=L===Kt?"sel":"")};(e?["Chase","Air to air","Forward","Window seat"]:["\u4E91\u4E0A\u8FFD\u5149","\u51CC\u7A7A\u4F34\u98DE","\u524D\u65B9\u4E4B\u5883","\u8237\u7A97\u5EA7"]).forEach((b,L)=>{let R=document.createElement("button");R.textContent=b,R.onclick=()=>{E=vi||Kt===3||L===3||Kt===2||L===2,Kt=L,v=!0,O()},M.append(R)}),O();let I=document.createElement("button");I.className="closer glass",i.append(I);let F=()=>I.textContent=Ur?e?"Pull back":"\u62C9\u8FDC":e?"Closer":"\u8FD1\u770B";I.onclick=()=>{Ur=!Ur,v=!0,F()},F();let N=document.createElement("div");N.className="picker pill airControls",i.append(N);let B=document.createElement("button");N.append(B);let A=()=>B.textContent=vi?e?"\u25B6 Play":"\u25B6 \u7EE7\u7EED":e?"\u2161 Pause":"\u2161 \u6682\u505C";return B.onclick=()=>{vi=!vi,A()},A(),{aboard(){Kt!==3&&M.children[3].click()},invalidate(){v=!0},paused:()=>vi,draw(b){if(d.resize(b,vi,Kt===3)&&(v=!0),vi&&!v)return;vi||(Bd+=b);let L=Bd,R=l.root;R.rotation.z=Kt===3?0:.094*Math.sin(L*.203)-.045,R.rotation.x=Kt===3?.015:.015+.017*Math.sin(L*.23),R.position.y=.52*Math.sin(L*.59),R.updateMatrixWorld(),Kt!==3&&(c.move(L),u.move(L)),l.update(L);let U=new V,P=new V;Kt===1&&(U.set(Ur?11:33+2*Math.sin(L*.13),Ur?3.3:8.1+1.4*Math.sin(L*.22),Ur?-24:-36),P.set(0,.84,Ur?-9:0)),Kt===0&&(U.set(-12+8*Math.sin(L*.11),13,49),P.set(0,0,-4)),Kt===2&&(U.set(0,2.6,-17),P.set(0,-6,-72)),Kt===3&&(U.set(-2.08,.89,-10.14),P.set(-14.5,1.88,1.45)),Kt>=2&&(U.applyMatrix4(R.matrixWorld),P.applyMatrix4(R.matrixWorld));let z=E||vi||Kt>=2?1:1-Math.exp(-b*3.4);r.position.lerp(U,z),T.lerp(P,z),r.lookAt(T),Kt>=2&&r.rotateZ(-R.rotation.z*.6),Kt===3&&(r.rotateY(-.115),r.rotateZ(.049));let X=Kt===3;c.g.visible=u.root.visible=!X,h.intensity=X?.075:1.57,g.intensity=X?.005:2.35,x.intensity=X?.035:1.55,a(X,L,r),r.updateMatrixWorld(),s(r,L,X),X?(t.setScissor(innerWidth*.045,innerHeight*.041,innerWidth*.91,innerHeight*.918),t.setScissorTest(!0),t.render(n,r),t.setScissorTest(!1),f.draw(L)):o.draw(L,!1),E=v=!1},dispose(){w.dispose(),c.dispose(),u.dispose(),l.dispose(),o.dispose(),f.dispose(),dr(t,n)}}}var U4=new wr,Qs=new Gt,eo=new Gt,to=new Gt,Br=0;async function Tc(i,e){for(let t=0;;t++)try{let n=(await U4.loadAsync(e)).image;await n.decode?.(),i.image=n,i.flipY=!1,i.needsUpdate=!0;return}catch(n){if(t===2)throw n;await new Promise(r=>setTimeout(r,500*(t+1)))}}var kd=()=>Tc(Qs,"terrain.webp?v=12");async function zd(){await Tc(eo,"fine11.webp?v=12"),Br++,await Tc(to,"close11.webp?v=12"),Br++,performance.mark("terrain-full")}function Gd(i){let e=new It,t=new wn,n={dem:{value:Qs},detail:{value:eo},peak:{value:to},rect:{value:new Pt},zoom:{value:1}},r=new tt(new At(2,2,210,142),new pt({uniforms:n,side:Ft,vertexShader:`uniform sampler2D dem,detail,peak;uniform vec4 rect;uniform float zoom;varying vec2 loc,uv1a,wp;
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
 }`}));return r.frustumCulled=!1,e.add(r),{ready:()=>!!Qs.image,paint(a,s,o,f,l,c,u,d){n.rect.value.set(s,o,f-s,l-o),n.detail.value=eo.image?eo:Qs,n.peak.value=to.image?to:n.detail.value,n.zoom.value=Br===2?d:Br===1?Math.min(d,6):Math.min(d,1.15),i.render(e,t),a.save(),a.drawImage(i.domElement,0,0,c,u),a.restore()},dispose(){Qs.dispose(),eo.dispose(),to.dispose(),r.geometry.dispose(),r.material.dispose()}}}var Hd=-1,A1=Jt.map((i,e)=>[String(e),i.code,i.line(!1),i.line(!0),[i.type,i.from,i.to,...i.org,...or[i.zone],i.air?"\u822A\u73ED \u98DE\u673A flight "+(i.code.startsWith("CZ")?"\u5357\u822A Airbus":"\u56FD\u822A Boeing"):i.slow?"\u666E\u901F \u7EFF\u76AE\u8F66 \u6C88\u9633\u5C40":"\u9AD8\u94C1 \u52A8\u8F66 \u6C88\u9633\u5C40 "+(i.type==="CRH5A"?"\u548C\u8C10\u53F7":"\u590D\u5174\u53F7"),...i.stops.flatMap(t=>t.slice(0,2))].join(" "),i.line(!1).replace(/桃仙|周水子|浦东|首都|白云|天府|(?<=沈阳|大连|锦州)[北南]/g,"")]),ka=i=>i.toLowerCase().replace(/机场|车站|高铁站|火车站|[市站]|从|到|至|→|[\s—–>·-]/g,""),Vd=i=>'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+i+"</svg>",B4=Vd('<circle cx="10" cy="10" r="6.8"/><path d="m15 15 6 6"/>'),O4=Vd('<path d="M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3"/>');function Wd(i,e,t,n,r,a){let s=document.createElement("div"),o=document.createElement("div"),f=document.createElement("div");s.className="discover",o.className="beacon",f.className="destiny",s.innerHTML='<div class="findbar"><label>'+B4+'<input autocomplete="off" spellcheck="false" maxlength="64"><kbd>/</kbd></label><button class="lucky"></button></div><div class="hits" hidden></div>',i.append(s,o,f);let l=s.querySelector("input"),c=s.querySelector(".lucky"),u=s.querySelector(".hits"),d=(I,F)=>t?F:I,h=0,g=[],x,m,p=e.filter(I=>I[5]<5).map(I=>[I,ka(I[2]),ka(I[3]||"")]);p.unshift([[4104,4091,"\u6C88\u9633\u6843\u4ED9\u56FD\u9645\u673A\u573A","Shenyang Taoxian \xB7 SHE","airport",1],"\u6C88\u9633\u6843\u4ED9\u56FD\u9645\u6843\u4ED9","shenyangtaoxianshe"],[[-12308,33735,"\u5927\u8FDE\u5468\u6C34\u5B50\u56FD\u9645\u673A\u573A","Dalian Zhoushuizi \xB7 DLC","airport",1],"\u5927\u8FDE\u5468\u6C34\u5B50\u56FD\u9645\u5468\u6C34\u5B50","dalianzhoushuizidlc"]);function S(){u.hidden=!0,l.blur(),s.classList.remove("expanded")}function w(){x=null,l.value="",o.hidden=!0,f.hidden=!0,clearTimeout(m),S()}function y(I,F){t=I,n=F,w(),l.placeholder=d("\u641C\u8F66\u6B21\u3001\u822A\u73ED\u3001\u5730\u70B9","Search routes & places"),l.setAttribute("aria-label",l.placeholder),c.innerHTML=O4+d("\u968F\u9047\u800C\u5B89","Surprise me")}y(t,n);function T(I){let F=g[I];if(F){if(F.query){l.value=F.query,v();return}if(xc(mc,l.value.trim(),"queries"),w(),F.id){a(F.id);return}n&&document.querySelector("[data-a=home]").click(),x=F.p,o.textContent=F.name+(x[4]==="airport"?d(" \xB7 \u793A\u610F"," \xB7 Illustration"):""),o.hidden=!1,r(x[0],x[1],x[4]==="airport"?66:x[4]==="station"?54:x[4]==="city"?9:24)}}function E(){[...u.querySelectorAll("button")].forEach((I,F)=>I.classList.toggle("hot",F===h))}function v(){u.hidden=!1,s.classList.add("expanded"),h=0;let I=l.value.trim(),F=ka(I).replace(/shenyangbei/g,"shenyangnorth").replace(/dalianbei/g,"daliannorth");g=A1.filter(b=>!I||F&&ka(b.join(" ")).includes(F)||b.join(" ").toLowerCase().includes(I.toLowerCase())||F&&ka(b[5])===F||ka(b[3]).replace(/north|south|taoxian|zhoushuizi|pudong|capital|baiyun|tianfu/g,"")===F).map(b=>({id:b[0],name:b[1],sub:b[t?3:2]})),I||(g=mc.map(b=>({query:b,name:b,sub:d("\u6700\u8FD1\u641C\u7D22","Recent")})).concat(g));let N=["she","dlc","pvg","pek","can","tfu"].includes(F);N&&(g=g.filter(b=>[Jt[+b.id].from,Jt[+b.id].to].includes(F.toUpperCase())));let B=[];for(let[b,L,R]of p){if(N&&b[4]!=="airport"||!I&&!(b[2]==="\u6C88\u9633\u5317"||b[2]==="\u5927\u8FDE\u5317"||b[2]==="\u672C\u6EAA\u5E02")||I&&!(F&&(L.includes(F)||R.includes(F))||b[2].includes(I)))continue;let U=b[4]==="airport"&&(["she","dlc"].includes(F)||L.startsWith(F)&&I.includes("\u673A\u573A"))?-1:L===F||R===F||b[2]===I?0:L.startsWith(F)||R.startsWith(F)?1:2;B.push({p:b,name:t&&b[3]?b[3]:b[2],score:U*10+b[5],sub:b[4]==="airport"?d("\u673A\u573A","Airport"):b[4]==="station"?d("\u8F66\u7AD9","Station"):b[4]==="city"?d("\u57CE\u5E02","City"):d("\u5730\u70B9","Place")})}B.sort((b,L)=>b.score-L.score),I&&B[0]?.score<10&&g.unshift(B.shift()),g=g.concat(B).slice(0,32),u.replaceChildren();let A=document.createElement("small");A.textContent=g.length?I?d("\u641C\u7D22\u7ED3\u679C","RESULTS"):d("\u63A2\u7D22\u8FBD\u5B81","EXPLORE LIAONING"):d("\u6CA1\u6709\u5339\u914D\uFF0C\u8BD5\u8BD5 G8069 \u6216 \u5927\u8FDE\u5317","No matches \xB7 Try G8069"),u.append(A),g.forEach((b,L)=>{let R=document.createElement("button"),U=document.createElement("strong"),P=document.createElement("span");U.textContent=b.name,P.textContent=b.sub,R.append(U,P),R.onclick=()=>T(L),u.append(R)}),E()}l.oninput=l.onfocus=v,l.onkeydown=I=>{if(!I.isComposing){if(I.key==="Escape")S();else if(I.key==="Enter")T(h);else if(g.length&&["ArrowUp","ArrowDown"].includes(I.key))h=(h+g.length+(I.key==="ArrowUp"?-1:1))%g.length,E(),u.querySelector(".hot")?.scrollIntoView({block:"nearest"});else return;I.preventDefault(),I.stopPropagation()}};function M(I){(I.key==="/"||I.key.toLowerCase()==="k"&&(I.metaKey||I.ctrlKey))&&!i.inert&&I.target!==l&&(I.preventDefault(),l.focus(),l.select())}function O(I){s.contains(I.target)||S()}return document.addEventListener("pointerdown",O),document.addEventListener("keydown",M),c.onclick=()=>{w();let I=A1.findIndex(A=>A[1]===document.querySelector("#head b")?.textContent),F=A1.map((A,b)=>b).filter(A=>A!==Hd&&(!n||A!==I)),N=F[Math.floor(Math.random()*F.length)];Hd=N;let B=A1[N];a(B[0]),f.hidden=!1,f.innerHTML="<small>"+d("\u968F\u9047\u800C\u5B89","SURPRISE")+"\u3000 /\u3000 "+or[Jt[N].zone][+t]+"</small><b>"+B[1]+"</b><span>"+B[t?3:2]+"</span>",m=setTimeout(()=>f.hidden=!0,3900)},{language:y,clear:w,covers(I,F,N){return x&&Math.abs(x[0]-I)*N<46&&Math.abs(x[1]-F)*N<45},place(I,F){if(!x)return;let[N,B]=I(...x);o.style.transform="translate("+N+"px,"+B+"px) translate(-50%, -100%) translateY(-33px)"},dispose(){w(),document.removeEventListener("pointerdown",O),document.removeEventListener("keydown",M)}}}var yi=(...i)=>new V(...i);function qd(i,e){return k4(i?0:2,e,!0).skin}function k4(i,e,t=!1){let n=i===1,r=i===2,a=!!e&&!r,s=[],o=[],f=[],l=1187115,c=6583691,u=n?14755380:r?16104024:1472196,d=r?1397067:n?12503771:14938106,h=r&&e?1728086:d,g=(N,B,A=0,b=0,L=0,R=s)=>R.push([N,B,A,b,L]),x=(N,B,A,b,L,R,U,P=0,z=s)=>g(!t&&P?new _n(N,B,A,2,P):new Vt(N,B,A),b,L,R,U,z),m=(N,B,A,b,L=s)=>{let R=B.clone().sub(N),U=new Nt(A,A,R.length(),t?4:8);U.applyQuaternion(new Cn().setFromUnitVectors(yi(0,1,0),R.normalize())),g(U,b,...N.clone().lerp(B,.5).toArray(),L)};function p(N,B,A,b,L=s){let R=[],U=[];for(let z=0;z<=B;z++)for(let X=0;X<=A;X++){R.push(...N(z/B,X/A));let le=z*(A+1)+X;z&&X&&U.push(le-A-2,le-1,le,le-A-2,le,le-A-1)}let P=new ft;P.setAttribute("position",new je(R,3)),P.setIndex(U),P.computeVertexNormals(),g(P,b,0,0,0,L)}let S=a?n?-4.8:-2.2:-11.78,w=a?n?[[-12,0,0,1.34],[-11.84,.65,.42,1.36],[-11.3,1.13,.7,1.44],[-10,1.43,.97,1.62],[-8.8,1.52,1.23,1.88],[-7,1.59,1.53,2.13],[-5.1,1.62,1.64,2.23]]:[[-12,0,0,1.21],[-11.76,.59,.34,1.24],[-11.1,.95,.49,1.32],[-9.1,1.29,.74,1.52],[-7.8,1.43,1.04,1.79],[-5.7,1.55,1.44,2.09],[-3.45,1.61,1.63,2.22],[-2.2,1.62,1.64,2.23]]:[[-11.82,1.62,1.64,2.23]],y=[];for(let N=0;N<w.length-1;N++)for(let B=0;B<8;B++){let A=B/8;y.push(w[N].map((b,L)=>{let R=w[N+1][L],U=(R-(w[N-1]||w[N])[L])*.5,P=((w[N+2]||w[N+1])[L]-b)*.5;return b+(R-b)*A*A*(3-2*A)+A*(A-1)*((A-1)*U+A*P)}))}y.push(w.at(-1),[11.82,1.62,1.64,2.23]);function T(N){let B=1;for(;B<y.length-1&&y[B][0]<N;)B++;let A=y[B-1],b=y[B],L=(N-A[0])/(b[0]-A[0]);return A.map((R,U)=>R*(1-L)+b[U]*L)}let E=r?.48:n?.57:.64,v=N=>Math.sign(N)*Math.abs(N)**E;function M(N,B,A=0){let[,b,L,R]=T(N);return[(b+A)*v(Math.cos(B)),R+(L+A)*v(Math.sin(B)),N]}if(p((N,B)=>M(y[Math.round(N*(y.length-1))][0],B*Math.PI*2),y.length-1,t?24:64,h),a){let N=n?-10.7:-8.95,B=n?-6.03:-4.34,A=(b,L,R=.026)=>{let U=L*2-1,P=N+(B-N)*b+U*U*(1-b)*.98;return M(P,Math.PI*.5+U*(.57+.26*b),R)};if(p(A,28,36,1387848,o),!t){for(let b of[0,.994])p((L,R)=>A(b+.006*L,R,.044),1,40,5136761);for(let b=0;b<5;b++)p((L,R)=>A(.1+b*.008+.004*L,R,.041),1,30,3556954)}if(!t)for(let b of[0,.48,.52,1])p((L,R)=>A(L,b+.006*R,.042),16,1,c);for(let b of[-1,1]){p((R,U)=>M(-11.32+R*(S+11.32),b>0?.06+.13*U+.13*Math.sin(R*3):Math.PI-.06-.13*U-.13*Math.sin(R*3),.022),32,3,u);let L=(R,U)=>M((n?-11.68:-11.35)+R*(n?.96:1.45),b>0?.37+U*.34+R*.2:Math.PI-(.37+U*.34+R*.2),.036);if(p(L,10,5,595232),p((R,U)=>{let P=L(.06+R*.86,.22+U*.31);return P[0]*=1.025,P[1]+=.012,P},10,3,e===2?16726345:16186623,f),!t){let R=(P,z)=>yi(...A(P,z,.084)),U=b>0?.26:.74;m(R(.14,U),R(.41,U+.07*b),.018,1185825),m(R(.41,U+.07*b),R(.69,U+.095*b),.022,l),p((P,z)=>M(-11.85+P*.029,.18+z*2.8,.022),1,50,4937582),p((P,z)=>M(-11.23+P*1.63,b===1?-.32+z*.033:Math.PI+.32-z*.033,.022),12,1,l);for(let P=0;P<4;P++)p((z,X)=>M(-9.27+P*.128+z*.066,b===1?-.49+X*.2:Math.PI+.49-X*.2,.02),1,5,l);p((P,z)=>M(-10.9+P*(S+10.9),b===1?-.29+z*.029:Math.PI+.29-z*.029,.02),28,1,u)}}}else if(x(2.98,2.86,.11,h,0,2.13,-11.81,.05),e){x(3.08,1.2,.14,l,0,2.83,-11.92,.07);for(let N of[-1,1])x(1.27,.84,.08,2703706,N*.72,2.86,-12,.035,o),x(.46,.29,.1,16766095,N*.96,1.49,-11.93,.05,f);x(3.1,.21,.15,u,0,1.98,-11.93),x(2.84,.6,.38,1584954,0,.59,-11.9,.09)}x(3.04,2.94,.15,l,0,2.13,11.78,.07),x(2.76,2.58,.44,2634561,0,2.08,11.96,.1);let O=11.74-S,I=S+O/2;for(let N of[-1,1]){let B=N*1.626;x(.06,1.13,O,r?1127726:l,B,2.54,I),x(.061,.16,O,u,B,1.77,I),x(.053,.09,O,r?u:c,B,1.03,I);let A=Math.floor((O-2.9)/1.6);for(let b=0;b<A;b++){let L=S+2.2+(O-3.6)/A*(b+.5);if(e&&r){if(!t)for(let U=-3;U<=3;U++)x(.096,.068,1.25,c,B,2.47+U*.13,L);continue}x(.083,.95,1.34,1188147,B,2.55,L,.04);let R=[16767891,16772526,15244373,16761191,9730393][(b*7+i)%5];x(.112,.73,1.13,R,B,2.54,L,.05,f),t||(x(.035,.69,.035,l,N*1.692,2.54,L+.22),x(.028,.061,1.12,16773075,N*1.689,2.834,L,0,f),b%3!==0&&(x(.053,.215,.29,6833201,N*1.69,2.26,L-.23,.025),g(new Lt(.098,10,6).scale(.52,1.12,.86),3681582,N*1.697,2.405+Math.sin(b)*.042,L-.24)))}if(!t){for(let b of[S+2.9,6.15]){x(.13,.14,1.06,l,B,1.31,b);for(let L=0;L<5;L++)x(.148,.062,.068,11326174,B,1.31,b-.32+L*.14)}for(let b of[S+1,10.98]){x(.082,2.18,1.03,l,B,2.11,b,.03),x(.092,2.12,.95,h,B,2.11,b,.03),x(.112,.8,.58,2177360,B,2.54,b,.05,o),x(.145,.06,.2,u,B,1.81,b);for(let L=0;L<4;L++)x(.112,.028,.64,c,B,1.24+L*.061,b);x(.112,.115,.23,16299334,B,3.04,b,0,f),x(.19,.08,.94,c,B,.99,b)}for(let b of[S+2,9.35])x(.105,1.28,.05,c,B,2.09,b),x(.098,.21,.48,465187,B,3.1,b+.4)}}if(r&&e&&!t){for(let N of[-1,1]){m(yi(N*.24,2.48,-12.06),yi(N*1.02,2.83,-12.06),.028,l),m(yi(N*1.29,1.11,-12.03),yi(N*1.29,2.15,-12.03),.034,c);for(let B=0;B<6;B++)x(1.17,.052,.08,c,0,.88+B*.12,-11.98)}x(1.98,.14,.18,c,0,3.51,-11.88),x(.55,.43,.52,l,0,.58,-12.27)}x(2.7,.56,O-.3,2504260,0,.65,I,.16);for(let N of[a?-2.6:-7.8,8.16])if(x(2.64,.51,3.5,l,0,.49,N,.14),!t)for(let B of[-1,1])for(let A of[-1,1]){let b=(L,R,U,P)=>g(new Nt(L,L,R,20).rotateZ(Math.PI/2),U,B*P,.45,N+A*1.19);b(.435,.24,1319987,1.03),b(.32,.14,c,1.17),b(.185,.28,l,1.28),x(.18,.14,3.14,c,B*1.31,.57,N,.05)}for(let N of[1.2,8.1])if(x(1.75,.17,2.8,9018285,0,3.88,N,.08),!t)for(let B=-7;B<=7;B++)x(1.47,.03,.067,4740969,0,3.976,N+B*.15);if(!t&&(r&&e||!e)){for(let N of[-1,1])m(yi(N*.47,3.9,-6),yi(N*.36,4.68,-3.7),.045,l),m(yi(N*.36,4.68,-3.7),yi(N*.39,5.43,-5.66),.038,c);x(1.95,.08,.13,l,0,5.46,-5.66)}let F=t?{skin:Oa([...s,...f,...o])}:Object.fromEntries(Object.entries({skin:s,lights:f,glass:o}).filter(([,N])=>N.length).map(([N,B])=>[N,Oa(B)]));for(let N of Object.values(F))e===2&&N.rotateY(Math.PI);return F}var kn=Uint8Array,za=Uint16Array,z4=Int32Array,Xd=new kn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Yd=new kn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),G4=new kn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Zd=function(i,e){for(var t=new za(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new z4(t[30]),n=1;n<30;++n)for(var a=t[n];a<t[n+1];++a)r[a]=a-t[n]<<5|n;return{b:t,r}},Jd=Zd(Xd,2),Kd=Jd.b,H4=Jd.r;Kd[28]=258,H4[258]=28;var $d=Zd(Yd,0),V4=$d.b,_g=$d.r,Ec=new za(32768);for(_t=0;_t<32768;++_t)ki=(_t&43690)>>1|(_t&21845)<<1,ki=(ki&52428)>>2|(ki&13107)<<2,ki=(ki&61680)>>4|(ki&3855)<<4,Ec[_t]=((ki&65280)>>8|(ki&255)<<8)>>1;var ki,_t,no=(function(i,e,t){for(var n=i.length,r=0,a=new za(e);r<n;++r)i[r]&&++a[i[r]-1];var s=new za(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new za(1<<e);var f=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],c=e-i[r],u=s[i[r]-1]++<<c,d=u|(1<<c)-1;u<=d;++u)o[Ec[u]>>f]=l}else for(o=new za(n),r=0;r<n;++r)i[r]&&(o[r]=Ec[s[i[r]-1]++]>>15-i[r]);return o}),io=new kn(288);for(_t=0;_t<144;++_t)io[_t]=8;var _t;for(_t=144;_t<256;++_t)io[_t]=9;var _t;for(_t=256;_t<280;++_t)io[_t]=7;var _t;for(_t=280;_t<288;++_t)io[_t]=8;var _t,jd=new kn(32);for(_t=0;_t<32;++_t)jd[_t]=5;var _t;var W4=no(io,9,1);var q4=no(jd,5,1),Ac=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},ii=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Cc=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},X4=function(i){return(i+7)/8|0},Y4=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new kn(i.subarray(e,t))};var Z4=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],ri=function(i,e,t){var n=new Error(e||Z4[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ri),!t)throw n;return n},J4=function(i,e,t,n){var r=i.length,a=n?n.length:0,s=r*8,o=!t,f=e.i,l=o||f!=2,c=e.f||0,u=e.p||0,d=e.b||0,h=e.l,g=e.d,x=e.m,m=e.n;if(!r||c&&!h)return o?new kn(0):t.subarray(0,e.b||0);o&&(t=new kn(r*3));var p=function(Ue){var $e=t.length;if(Ue>$e){var me=new kn(Math.max($e*2,Ue));me.set(t),t=me}};do{if(!h){c=ii(i,u,1);var S=ii(i,u+1,3);if(u+=3,S)if(S==1)h=W4,g=q4,x=9,m=5;else if(S==2){var E=ii(i,u,31)+257,v=ii(i,u+10,15)+4,M=E+ii(i,u+5,31)+1;u+=14;for(var O=new kn(M),I=new kn(19),F=0;F<v;++F)I[G4[F]]=ii(i,u+F*3,7);u+=v*3;for(var N=Ac(I),B=(1<<N)-1,A=no(I,N,1),F=0;F<M;){var b=A[ii(i,u,B)];u+=b&15;var w=b>>4;if(w<16)O[F++]=w;else{var L=0,R=0;for(w==16?(R=3+ii(i,u,3),u+=2,L=O[F-1]):w==17?(R=3+ii(i,u,7),u+=3):w==18&&(R=11+ii(i,u,127),u+=7);R--;)O[F++]=L}}var U=O.subarray(0,E),P=O.subarray(E);x=Ac(U),m=Ac(P),h=no(U,x,1),g=no(P,m,1)}else ri(1);else{var w=X4(u)+4,y=i[w-4]|i[w-3]<<8,T=w+y;if(T>r){f&&ri(0);break}l&&p(d+y),t.set(i.subarray(w,Math.min(T,w+t.length-d)),d),e.b=d+=y,e.p=u=T*8,e.f=c;continue}if(u>s){f&&ri(0);break}}l&&p(d+131072);for(var z=(1<<x)-1,X=(1<<m)-1,le=u;;le=u){var L=h[Cc(i,u)&z],fe=L>>4;if(u+=L&15,u>s){f&&ri(0);break}if(L||ri(2),fe<256)t[d++]=fe;else if(fe==256){le=u,h=null;break}else{var K=fe-254;if(fe>264){var F=fe-257,ce=Xd[F];K=ii(i,u,(1<<ce)-1)+Kd[F],u+=ce}var we=g[Cc(i,u)&X],ke=we>>4;we||ri(3),u+=we&15;var P=V4[ke];if(ke>3){var ce=Yd[ke];P+=Cc(i,u)&(1<<ce)-1,u+=ce}if(u>s){f&&ri(0);break}l&&p(d+131072);var ve=d+K;if(d<P){var ze=a-P,lt=Math.min(P,ve);for(ze+d<0&&ri(3);d<lt;++d)t[d]=n[ze+d]}for(;d<ve;++d)t[d]=t[d-P]}}e.l=h,e.p=le,e.b=d,e.f=c,h&&(c=1,e.m=x,e.d=g,e.n=m)}while(!c&&(l||d<t.length));return d!=t.length&&o?Y4(t,0,d):t.subarray(0,d)};var K4=new kn(0);var $4=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ri(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},j4=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Qd(i,e){var t=$4(i),n=i.length-t-8,r=j4(i);return(n<0||r>n*1032)&&ri(6,"invalid gzip data"),J4(i.subarray(t,-8),{i:2},e&&e.out||new kn(r),e&&e.dictionary)}var Q4=typeof TextDecoder<"u"&&new TextDecoder,e5=0;try{Q4.decode(K4,{stream:!0}),e5=1}catch{}var t5=()=>new Promise(requestAnimationFrame);async function n5(i){let e;for(let t=0;t<3;t++){let n=new AbortController,r=setTimeout(()=>n.abort(),45e3);try{let a=await fetch(i+"-121.bin",{signal:n.signal,priority:i==="overview"?"high":"low",cache:t?"reload":"default"});if(!a.ok)throw Error(i+" "+a.status);return typeof DecompressionStream=="function"&&a.body?new Uint8Array(await new Response(a.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):Qd(new Uint8Array(await a.arrayBuffer()))}catch(a){e=a}finally{clearTimeout(r)}}throw e}var C1={road:[],street:[]},E1=0;async function R1(i){let e=await n5(i),t=0,n=performance.now()+4;function r(){let l=0,c=0,u;do{if(t>=e.length||c>28)throw Error("bad map");u=e[t++],l|=(u&127)<<c,c+=7}while(u&128);return l}function a(){let l=r();return l>>>1^-(l&1)}let s=r(),[o,f]=JSON.parse(new TextDecoder().decode(e.subarray(t,t+s)));t+=s;for(let l of o){let c=new Map,u=l==="street"?520:2400;for(let d=r();d>0;d--){let h=r(),g=t,x=1/0,m=x,p=-x,S=-x,w=0,y=0;for(let v=0;v<h;v++)w+=a(),y+=a(),x=Math.min(x,w),p=Math.max(p,w),m=Math.min(m,y),S=Math.max(S,y);let T=Math.floor((x+p)/2/u)*2e3+Math.floor((m+S)/2/u),E=c.get(T);E||(E={path:new Path2D,l:x,t:m,r:p,b:S},c.set(T,E)),E.l=Math.min(E.l,x),E.r=Math.max(E.r,p),E.t=Math.min(E.t,m),E.b=Math.max(E.b,S),t=g,w=y=0;for(let v=0;v<h;v++)w+=a(),y+=a(),v?E.path.lineTo(w,y):E.path.moveTo(w,y);!(d%64)&&performance.now()>n&&(await t5(),n=performance.now()+3)}C1[l]=Array.from(c.values())}if(t!==e.length)throw Error("bad geometry");return i!=="overview"&&E1++,performance.mark("map-"+i),f}var Or,P1,eh=[],I1,i5;function Pc(){return i5??=Promise.all([R1("overview"),kd()]).then(([i])=>{Or=i,th()})}async function L1(){if((await Promise.allSettled([R1("roads").then(()=>R1("streets")),zd()])).some(e=>e.status==="rejected")){let e=document.createElement("button");e.className="detailRetry glass",e.textContent="\u9AD8\u6E05\u56FE\u5C42\u52A0\u8F7D\u4E2D\u65AD \xB7 \u91CD\u8BD5 / Retry",e.onclick=()=>{e.remove(),L1()},document.documentElement.append(e)}}function th(){if(I1)return;let i="\u6C88\u9633 \u5927\u8FDE \u978D\u5C71 \u629A\u987A \u672C\u6EAA \u4E39\u4E1C \u9526\u5DDE \u76D8\u9526 \u961C\u65B0 \u671D\u9633 \u8425\u53E3 \u846B\u82A6\u5C9B \u8FBD\u9633 \u94C1\u5CAD".split(" ");Or.forEach(e=>{e[5]=e[4]==="city"&&i.includes(e[2].replace(/市$/,""))?0:e[4]==="station"?1:e[4]==="city"?2:e[4]==="town"?3:e[4]==="road"?5:4}),Or.sort((e,t)=>e[5]-t[5]),P1=Jt.map(e=>e.path),I1=P1.map(e=>{let t=0,n=e.map(([r,a],s)=>(s&&(t+=Math.hypot(r-e[s-1][0],a-e[s-1][1])),t));return eh.push(t),r=>{let a=Math.max(0,Math.min(t,r*t)),s=1,o=e.length-1;for(;s<o;){let l=s+o>>1;n[l]<a?s=l+1:o=l}let f=(a-n[s-1])/(n[s]-n[s-1]||1);return e[s].map((l,c)=>e[s-1][c]*(1-f)+l*f)}})}var Pn=-3600,In=12e3,rt=1,Rc=!1;function nh(i,e,t,n,r,a,s){th();let o=0,f=i.querySelector("canvas"),l=f.getContext("2d"),c=new Xn({alpha:!0,antialias:!0}),u=new It,d=new Ar(-1,1,1,-1,.1,3e3),h=Gd(c),g=!1;i.append(c.domElement),d.position.set(0,1900,800),d.lookAt(0,0,0),u.add(new On(16777215,10269132,2.3));let x=new Tn(16777215,2.1);x.position.set(-1,2,1),u.add(x);let m=[!1,!0].map(G=>[0,1,2].map(Z=>qd(G,Z))),p=new En({vertexColors:!0,side:Ft}),S=[],w,y,T,E,v,M=!0,O=null,I=0;I1.forEach((G,Z)=>{let W=Z>=16,j=Z<10;for(let $=0;$<1;$++){let ge=[];if(!W)for(let Ie=0;Ie<4;Ie++){let Oe=new tt(m[+j][Ie===0?1:Ie===3&&j?2:0],p);ge.push(Oe),u.add(Oe)}let pe=document.createElement("button");pe.className="vehicle "+(W?"jet":""),i.append(pe),pe.innerHTML=W?"\u2708":"",pe.title=Jt[Z].code+" \xB7 "+Jt[Z].line(e),pe.setAttribute("aria-label",pe.title),pe.onclick=()=>{Rc||a(Z)},S.push({fn:G,i:Z,j:$,cars:ge,tag:pe,air:W,fast:j})}});function F(G,Z){return[E+(G-Pn)*T,v+(Z-In)*T]}let N=new Map;for(let G of Or){let Z=Math.floor(G[0]/1600)*2e3+Math.floor(G[1]/1600);N.has(Z)||N.set(Z,[]),N.get(Z).push(G)}let B=Or.filter(G=>G[5]<=2),A=new Map,b=P1.map(G=>{let Z=new Path2D;return G.forEach(([W,j],$)=>$?Z.lineTo(W,j):Z.moveTo(W,j)),Z}),L=new Path2D;for(let G of C1.land)L.addPath(G.path);let R=(G,Z)=>Math.min(1,Math.max(0,(rt-G)/(Z-G))),U=i.querySelector("output"),P=Array.from({length:6},()=>[]),z=Array.from({length:150},(G,Z)=>[Math.cos(Z*55)*(Z%43)**1.5*.14,Math.sin(Z*55)*(Z%43)**1.5*.14*.7]),X=0;function le(){X=Math.floor(Date.now()/6e4);let{day:G,gold:Z}=Ia();w=innerWidth,y=innerHeight;let W=Math.min(devicePixelRatio,2);T=y/52e3*rt,E=(w-(t?document.querySelector("#panel").clientWidth:0))/2,v=y*.5,(f.width!==Math.round(w*W)||f.height!==Math.round(y*W))&&(f.width=Math.round(w*W),f.height=Math.round(y*W),c.setPixelRatio(W),c.setSize(w,y),Object.assign(d,{left:-w/2,right:w/2,top:y/2,bottom:-y/2}),d.updateProjectionMatrix()),l.setTransform(W,0,0,W,0,0),l.fillStyle="#03152c",l.fillRect(0,0,w,y);let j=Pn-E/T,$=In-v/T,ge=j+w/T,pe=$+y/T;function Ie(Ae,ae,Xe=0,Me=0,Pe=1){if(!(Pe<=0)){l.save(),l.globalAlpha=Pe,l.translate(E-Pn*T,v-In*T),l.scale(T,T),l.strokeStyle=ae,l.fillStyle=ae,l.lineWidth=Xe/T;for(let D of C1[Ae])D.r<j||D.l>ge||D.b<$||D.t>pe||(Xe?l.stroke(D.path):l.fill(D.path));l.restore()}}if(l.save(),l.translate(E-Pn*T,v-In*T),l.scale(T,T),l.clip(L),l.setTransform(W,0,0,W,0,0),h.ready()&&(h.paint(l,j,$,ge,pe,w,y,rt),g=!0),l.restore(),G||Z){if(l.save(),l.globalCompositeOperation="screen",G&&(l.fillStyle="rgba(52,105,145,"+G*.23+")",l.fillRect(0,0,w,y)),Z){let Ae=!1,ae=l.createLinearGradient(Ae?w:0,0,Ae?0:w,y);ae.addColorStop(0,"rgba(255,137,65,"+Z*.22+")"),ae.addColorStop(1,"rgba(95,109,209,"+Z*.03+")"),l.fillStyle=ae,l.fillRect(0,0,w,y)}l.restore()}if(Ie("land","#356889",1.1),rt<3){l.font="italic 15px Georgia,serif",l.fillStyle="#79a9c9";for(let[Ae,ae,Xe]of[[-15800,22400,e?"Bo Hai":"\u6E24\u3000\u6D77"],[3950,30700,e?"Yellow Sea":"\u9EC4\u3000\u6D77"]])l.fillText(Xe,...F(Ae,ae))}if(Ie("lake","#075080",0,2),Ie("water","#246698",Math.min(5,.82+rt*.048),5),rt>7&&Ie("street","#344d66",Math.min(3,.61+rt*.016),0,R(7,15)*.83),rt>2&&Ie("road","#46607a",Math.min(4,.5+rt*.024),.6,R(2,5)),Ie("major",rt>4?"#a18266":"#726352aa",Math.min(5,.55+rt*.03)),Ie("rail","#78a0c185",1+R(3,18)*1.25),rt<7)for(let[Ae,ae,,,Xe,Me]of B){if(Me>0&&!(Me===2&&rt>1.7))continue;let Pe=E+(Ae-Pn)*T,D=v+(ae-In)*T,_=Me===0?53:21;if(Pe<-60||Pe>w+60||D<-60||D>y+60)continue;l.save(),l.globalAlpha=(1-.85*G)*(1-R(4,7));let Y=l.createRadialGradient(Pe,D,0,Pe,D,_);if(Y.addColorStop(0,"#ffa44866"),Y.addColorStop(1,"#ff963000"),l.fillStyle=Y,l.fillRect(Pe-_,D-_,_*2,_*2),rt<4){l.fillStyle="#ffd899ab";for(let ee of z)l.fillRect(Pe+ee[0],D+ee[1],1,1)}l.restore()}P1.forEach((Ae,ae)=>{let Xe=ae>=16,Me=t&&ae===Re.i;r&&!t&&r!==(Xe?3:ae<10?1:2)||(l.save(),l.translate(E-Pn*T,v-In*T),l.scale(T,T),l.strokeStyle=Xe?"#addcff":ae<10?"#61caff":"#ffad49",l.globalAlpha=Me?1:t?.12:Xe?.34:.39,l.lineWidth=(Me?3:Xe?1:1.8+R(2,14)*.7)/T,l.shadowColor=l.strokeStyle,l.shadowBlur=K||rt>7?0:Me?8:3,l.stroke(b[ae]),l.restore())});let Oe=[];l.textAlign="center";let Ge=B;if(rt>4){for(let Ae of P)Ae.length=0;Ge=[];for(let Ae=Math.floor(j/1600);Ae<=Math.floor(ge/1600);Ae++)for(let ae=Math.floor($/1600);ae<=Math.floor(pe/1600);ae++){let Xe=N.get(Ae*2e3+ae);if(Xe)for(let Me of Xe)Me[0]>=j&&Me[0]<=ge&&Me[1]>=$&&Me[1]<=pe&&P[Me[5]].push(Me)}for(let Ae of P)Ge.push(...Ae)}for(let[Ae,ae,Xe,Me,Pe,D]of Ge){if(rt<[0,2.4,1.65,5,15,26][D])continue;let _=E+(Ae-Pn)*T,Y=v+(ae-In)*T;if(Ue.covers(Ae,ae,T)||_<18||_>w-18||Y<94||Y>y-56)continue;let ee=e?Me:Xe;if(!ee)continue;!e&&D===0&&(ee=ee.replace(/市$/,""));let J=[17,14,14,13,12,11][D];l.font="500 "+J+"px Arial, sans-serif";let ue=J+ee,he=A.get(ue);he||(he=l.measureText(ee).width/2+8,A.set(ue,he));let ne=Math.floor(Y/32),ie=!1;for(let de=ne-1;de<=ne+1&&!ie;de++){let k=Oe[de];if(k){for(let oe=0;oe<k.length;oe+=3)if(Math.abs(_-k[oe])<he+k[oe+2]&&Math.abs(Y-k[oe+1])<J+10){ie=!0;break}}}ie||((Oe[ne]??=[]).push(_,Y,he),l.fillStyle=D===1?"#97efff":D===0?"#fff":D===5?"#89a4bb":"#bfd8ee",l.strokeStyle="#091d35",l.lineWidth=3,l.strokeText(ee,_,Y-9),l.fillText(ee,_,Y-9),D<3&&(l.beginPath(),l.arc(_,Y,D===0?3:2,0,7),l.fill()))}if(rt>14){l.save(),l.globalAlpha=.86*R(14,34);for(let[Ae,ae,Xe,Me]of[[4104,4091,"SHE",-.51],[-12308,33735,"DLC",1.37]]){let[Pe,D]=F(Ae,ae);if(Pe<-300||Pe>w+300||D<-300||D>y+300)continue;l.save(),l.translate(Pe,D),l.rotate(Me);let _=Math.max(.32,T),Y=302*_;l.fillStyle="#132434",l.strokeStyle="#88b9d3",l.lineWidth=1,l.beginPath(),l.roundRect(11*_,-Y/2,12*_,Y,1.8),l.fill(),l.stroke(),l.fillStyle="#bde9ff";for(let ee=-.46;ee<.5;ee+=.055)l.fillRect(16*_,ee*Y,1.5*_,5*_);for(let ee of[-1,1])for(let J=0;J<4;J++)l.fillRect((12+J*2.7)*_,ee*Y*.47,1.1*_,6*_);l.strokeStyle="#f5bd7c",l.beginPath(),l.moveTo(6*_,-Y*.39),l.lineTo(6*_,Y*.39),l.stroke(),l.fillStyle="#87bdd4",l.fillRect(-28*_,-40*_,17*_,80*_);for(let ee=-3;ee<=3;ee++)l.fillRect(-11*_,ee*11*_,8*_,3*_);l.restore()}l.restore()}if(rt>18){l.save(),l.globalAlpha=R(18,42);for(let[Ae,ae,Xe,,Me]of Ge){if(Me!=="station")continue;let[Pe,D]=F(Ae,ae);if(!(Pe<0||D<0||Pe>w||D>y)&&!(Xe==="\u6843\u4ED9\u673A\u573A"||Xe==="\u673A\u573A")){l.save(),l.translate(Pe,D+6),l.scale(.65+R(22,90),.65+R(22,90)),l.fillStyle="#091e31",l.strokeStyle="#7cdefa",l.lineWidth=.8,l.beginPath(),l.roundRect(-10,-4,20,10,2),l.fill(),l.stroke();for(let _=-6;_<=6;_+=3)l.fillStyle="#e6bb80",l.fillRect(_,-1,1.45,4);l.fillStyle="#91d4f4",l.fillRect(-12,-5,24,2),l.restore()}}l.restore()}let H=[.2,.5,1,2,5,10,20,50,100].filter(Ae=>Ae*100*T<115).pop()||.2,Te=U,Le=H+":"+e;Te.dataset.id!==Le&&(Te.dataset.id=Le,Te.innerHTML='<span style="width:'+H*100*T+'px">'+H+" km</span>\u3000"+(e?"Demo":"\u6F14\u793A")+' \xB7 <a href="https://www.openstreetmap.org/copyright" target="_blank">\xA9 OpenStreetMap</a> \xB7 Natural Earth \xB7 Mapzen'),Te.firstChild.style.width=H*100*T+"px",M=!1}let fe=null,K=!1,ce=new Map,we=0,ke=matchMedia("(prefers-reduced-motion: reduce)");function ve(G,Z,W,j,$){let ge=Math.hypot(G-Pn,Z-In),pe=Math.min(rt,W,ge>1?35e3/ge:1e6);fe={arc:pe<Math.min(rt,W)*.72?Math.max(1,pe):0,ax:Pn,ay:In,az:rt,x:G,y:Z,z:W,duration:ke.matches?0:j,when:performance.now(),done:$}}function ze(G){if(we=G,!fe)return;let Z=fe,W=Z.duration?Math.min(1,Math.max(0,(performance.now()-Z.when)/Z.duration)):1,j=Z.wheel?1-(1-W)**3:W*W*(3-2*W);rt=Z.az*(Z.z/Z.az)**j;let $=Math.abs(Z.z-Z.az)<1e-5?j:(1/Z.az-1/rt)/(1/Z.az-1/Z.z);if(Z.arc&&!Z.wheel){let ge=Math.min(Z.arc,Z.az,Z.z),pe=(1-j)*2*j;rt=Math.max(1,Math.exp((1-j)*(1-j)*Math.log(Z.az)+j*j*Math.log(Z.z)+pe*Math.log(ge*ge/Math.sqrt(Z.az*Z.z)))),$=j*j*(3-2*j)}Pn=Z.ax+(Z.x-Z.ax)*$,In=Z.ay+(Z.y-Z.ay)*$,K=W<1,M=!0,K||(fe=null,Z.done?.())}function lt(G,Z=E,W=v){let j=Math.min(160,Math.max(1,(fe?.wheel?fe.z:rt)*G));ve(Pn+(Z-E)/T*(1-rt/j),In+(W-v)/T*(1-rt/j),j,265),fe.wheel=!0}i.onwheel=G=>{G.target.closest(".discover")||(G.preventDefault(),lt(Math.exp(-Math.max(-1,Math.min(1,G.deltaY*(G.ctrlKey?.012:G.deltaMode?.049:.0028)))),G.clientX,G.clientY))},i.onpointerdown=G=>{Rc=!1,!G.target.closest("button,a,.discover,input")&&(fe=null,K=!1,O=[G.clientX,G.clientY],ce.set(G.pointerId,O),i.setPointerCapture(G.pointerId))},i.onpointermove=G=>{if(!ce.has(G.pointerId))return;let Z=ce.get(G.pointerId),W=[G.clientX,G.clientY];if(ce.set(G.pointerId,W),ce.size===2){let j=[...ce.values()].find(ge=>ge!==W),$=rt;rt=Math.min(160,Math.max(1,rt*Math.hypot(W[0]-j[0],W[1]-j[1])/Math.max(1,Math.hypot(Z[0]-j[0],Z[1]-j[1])))),Pn+=((Z[0]+j[0])/2-E-((W[0]+j[0])/2-E)*$/rt)/T,In+=((Z[1]+j[1])/2-v-((W[1]+j[1])/2-v)*$/rt)/T,T*=rt/$}else Pn-=(W[0]-Z[0])/T,In-=(W[1]-Z[1])/T;M=Rc=!0},i.onpointerup=i.onpointercancel=G=>{ce.delete(G.pointerId),ce.size||(O=null)},i.querySelectorAll("[data-zoom]").forEach(G=>G.onclick=()=>{let Z=+G.dataset.zoom;Z?lt(Z):(Ue.clear(),ve(-3600,12e3,1,700))});let Ue=Wd(i,Or,e,t,(G,Z,W)=>ve(G,Z,W,1150),G=>a(+G));function $e(G=3.45){let[Z,W]=I1[Re.i](hn().f);Re.air&&(W>37500||Z<-33e3)&&([Z,W]=Re.path.findLast($=>$[1]<35e3&&$[0]>-32e3),G=1.25),ve(Z,W,G,900)}let me=-1;return{locate:$e,ready:()=>g,reset(){fe=null,K=!1,Ue.clear(),Pn=-3600,In=12e3,rt=1,M=!0},updateMap(G,Z,W,j,$){Z&&(!t||me!==Re.i)&&(me=Re.i,M=!0,$e()),(s!==$||G!==e||t!==Z||n!==W||r!==j)&&(M=!0),s=$,Ue.language(G,Z);for(let{tag:ge,i:pe}of S)ge.title=Jt[pe].code+" \xB7 "+Jt[pe].line(G);e=G,t=Z,n=W,r=j},draw(G){ze(G),o!==E1+Br&&(o=E1+Br,rt>1.15&&(M=!0)),(w!==innerWidth||y!==innerHeight||M||X!==Math.floor(Date.now()/6e4)||!g&&h.ready())&&le(),Ue.place(F,rt);let Z=[];for(let{i:W,j,fn:$,tag:ge,cars:pe,air:Ie,fast:Oe}of S){let Ge=hn(Jt[W]).f,[H,Te]=F(...$(Ge)),[Le,Ae]=F(...$(Ge+.001)),ae=Math.atan2(Ae-Te,Le-H),Xe=t&&W===Re.i&&j===0;ge.classList.toggle("tracked",Xe),ge.style.zIndex!==(Xe?"5":"2")&&(ge.style.zIndex=Xe?5:2);let Me=t&&!Xe&&(Ie||n)||!t&&r!==0&&r!==(Ie?3:Oe?1:2)||H<-220||Te<-220||H>w+220||Te>y+220||!Xe&&!Ie&&(Z.some(([D,_])=>Math.hypot(D-H,_-Te)<(rt<2?45:72))||rt<2&&W>0&&Or.slice(0,14).some(D=>{let[_,Y]=F(D[0],D[1]);return Math.abs(_-H)<31&&Math.abs(Y-16-Te)<16}));if(ge.hidden!==Me&&(ge.hidden=Me,ge.style.display=Me?"none":""),Me){pe.forEach(D=>D.visible=!1);continue}Ie||Z.push([H,Te]),ge.style.transform="translate("+(H-21)+"px,"+(Te-21)+"px) rotate("+ae+"rad)";let Pe=Math.min(3.1,1.04+Math.log2(rt)*.29)+(Xe?.22:0);pe.forEach((D,_)=>{if(D.visible=H>-200&&Te>-200&&H<w+200&&Te<y+200&&(_===0||rt>1.4&&_<2||rt>5),!D.visible)return;let Y=24.4*_*Pe,ee=H-Y*Math.cos(ae),J=Te-Y*Math.sin(ae),ue=ae;if(rt>1.4){let he=eh[W]*T,ne=Ge-Y/Math.max(20,he);if(ne<0){D.visible=!1;return}[ee,J]=F(...$(ne));let[ie,de]=F(...$(ne+2e-4));ue=Math.atan2(de-J,ie-ee)}D.position.set(ee-w/2,0,(J-y/2)*1.085),D.rotation.y=-Math.PI/2-ue,D.scale.set(Pe*2.9,Pe*2.5,Pe)})}c.render(u,d)},dispose(){Ue.dispose(),h.dispose(),dr(c,u)}}}var r5=new Vt,a5=new ys(4.6,1.75,4).rotateY(.785);function Ic(){let i=[],e=0,t=0;function n(r,a,s,o,f,l,c,u=0,d=0,h=r5){i.push([r,a,s,o,f,l,c,u,d,h]),e+=h.attributes.position.count,t+=h.index.count}return{add:n,roof:(r,a,s,o)=>n(1,1,1,r,a,s,o,0,0,a5),finish(){let r=new Float32Array(e*3),a=new Float32Array(e*3),s=new Float32Array(e*3),o=new(e>65535?Uint32Array:Uint16Array)(t),f=new Je,l=0,c=0;for(let[d,h,g,x,m,p,S,w,y,T]of i){let E=T.attributes.position.array,v=T.attributes.normal.array,M=Math.cos(w),O=Math.sin(w),I=Math.cos(y),F=Math.sin(y);f.setHex(x);for(let N of T.index.array)o[c++]=l/3+N;for(let N=0;N<E.length;N+=3){let B=E[N]*d,A=E[N+1]*h,b=E[N+2]*g;r[l]=m+M*B+O*b+(I-1)*B-F*A,r[l+1]=p+F*B+I*A,r[l+2]=S+M*b-O*B,B=v[N],A=v[N+1],b=v[N+2],a[l]=M*B+O*b+(I-1)*B-F*A,a[l+1]=F*B+I*A,a[l+2]=M*b-O*B,f.toArray(s,l),l+=3}}let u=new ft;for(let[d,h]of Object.entries({position:r,normal:a,color:s}))u.setAttribute(d,new tn(h,3));return u.setIndex(new tn(o,1)),u.computeBoundingSphere(),u}}}var zn=(...i)=>new V(...i);function ih(i,e,t=!1){let n=i===1,r=i===2,a=!!e&&!r,s=[],o=[],f=[],l=[],c=[],u=1187115,d=6583691,h=n?14755380:r?16104024:1472196,g=r?1397067:n?12503771:14938106,x=r&&e?1728086:g,m=(b,L,R=0,U=0,P=0,z=s)=>z.push([b,L,R,U,P]),p=(b,L,R,U,P,z,X,le=0,fe=s)=>m(!t&&le&&fe!==c&&fe!==l?new _n(b,L,R,1,le):new Vt(b,L,R),U,P,z,X,fe),S=(b,L,R,U,P=s)=>{let z=L.clone().sub(b),X=new Nt(R,R,z.length(),t?4:8);X.applyQuaternion(new Cn().setFromUnitVectors(zn(0,1,0),z.normalize())),m(X,U,...b.clone().lerp(L,.5).toArray(),P)};function w(b,L,R,U,P=s){let z=[],X=[];for(let fe=0;fe<=L;fe++)for(let K=0;K<=R;K++){z.push(...b(fe/L,K/R));let ce=fe*(R+1)+K;fe&&K&&X.push(ce-R-2,ce-1,ce,ce-R-2,ce,ce-R-1)}let le=new ft;le.setAttribute("position",new je(z,3)),le.setIndex(X),le.computeVertexNormals(),m(le,U,0,0,0,P)}let y=a?n?-4.8:-2.2:-11.78,T=a?n?[[-12,0,0,1.34],[-11.84,.65,.42,1.36],[-11.3,1.13,.7,1.44],[-10,1.43,.97,1.62],[-8.8,1.52,1.23,1.88],[-7,1.59,1.53,2.13],[-5.1,1.62,1.64,2.23]]:[[-12,0,0,1.21],[-11.76,.59,.34,1.24],[-11.1,.95,.49,1.32],[-9.1,1.29,.74,1.52],[-7.8,1.43,1.04,1.79],[-5.7,1.55,1.44,2.09],[-3.45,1.61,1.63,2.22],[-2.2,1.62,1.64,2.23]]:[[-11.82,1.62,1.64,2.23]],E=[];for(let b=0;b<T.length-1;b++)for(let L=0;L<8;L++){let R=L/8;E.push(T[b].map((U,P)=>{let z=T[b+1][P],X=(z-(T[b-1]||T[b])[P])*.5,le=((T[b+2]||T[b+1])[P]-U)*.5;return U+(z-U)*R*R*(3-2*R)+R*(R-1)*((R-1)*X+R*le)}))}E.push(T.at(-1),[11.82,1.62,1.64,2.23]);function v(b){let L=1;for(;L<E.length-1&&E[L][0]<b;)L++;let R=E[L-1],U=E[L],P=(b-R[0])/(U[0]-R[0]);return R.map((z,X)=>z*(1-P)+U[X]*P)}let M=r?.48:n?.57:.64,O=b=>Math.sign(b)*Math.abs(b)**M;function I(b,L,R=0){let[,U,P,z]=v(b);return[(U+R)*O(Math.cos(L)),z+(P+R)*O(Math.sin(L)),b]}let F=!t&&!(r&&e);if(!F)w((b,L)=>I(E[Math.round(b*(E.length-1))][0],L*Math.PI*2),E.length-1,t?24:64,x);else{a&&w((U,P)=>I(E[Math.round(U*(E.length-2))][0],P*Math.PI*2),E.length-2,72,x);let b=E.at(-2)[0],L=-Math.asin(Math.pow(.29/1.64,1/M)),R=Math.asin(Math.pow(.87/1.64,1/M));for(let[U,P]of[[R,Math.PI-R],[Math.PI-L,2*Math.PI+L]])w((z,X)=>I(b+(11.82-b)*z,U+X*(P-U)),2,42,x);p(2.91,.08,11.82-b,16369283,0,3.11,(11.82+b)/2,0,f),p(2.91,.08,11.82-b,2370104,0,1.86,(11.82+b)/2)}if(a){let b=n?-10.7:-8.95,L=n?-6.03:-4.34,R=(U,P,z=.026)=>{let X=P*2-1,le=b+(L-b)*U+X*X*(1-U)*.98;return I(le,Math.PI*.5+X*(.57+.26*U),z)};if(w(R,28,36,1387848,o),!t){for(let U of[0,.994])w((P,z)=>R(U+.006*P,z,.044),1,40,5136761);for(let U=0;U<5;U++)w((P,z)=>R(.1+U*.008+.004*P,z,.041),1,30,3556954)}if(!t)for(let U of[0,.48,.52,1])w((P,z)=>R(P,U+.006*z,.042),16,1,d);for(let U of[-1,1]){w((z,X)=>I(-11.32+z*(y+11.32),U>0?.06+.13*X+.13*Math.sin(z*3):Math.PI-.06-.13*X-.13*Math.sin(z*3),.022),32,3,h);let P=(z,X)=>I((n?-11.68:-11.35)+z*(n?.96:1.45),U>0?.37+X*.34+z*.2:Math.PI-(.37+X*.34+z*.2),.036);if(w(P,10,5,595232),w((z,X)=>{let le=P(.06+z*.86,.22+X*.31);return le[0]*=1.025,le[1]+=.012,le},10,3,e===2?16726345:16186623,f),!t){let z=(le,fe)=>zn(...R(le,fe,.084)),X=U>0?.26:.74;S(z(.14,X),z(.41,X+.07*U),.018,1185825),S(z(.41,X+.07*U),z(.69,X+.095*U),.022,u),w((le,fe)=>I(-11.85+le*.029,.18+fe*2.8,.022),1,50,4937582),w((le,fe)=>I(-11.23+le*1.63,U===1?-.32+fe*.033:Math.PI+.32-fe*.033,.022),12,1,u);for(let le=0;le<4;le++)w((fe,K)=>I(-9.27+le*.128+fe*.066,U===1?-.49+K*.2:Math.PI+.49-K*.2,.02),1,5,u);w((le,fe)=>I(-10.9+le*(y+10.9),U===1?-.29+fe*.029:Math.PI+.29-fe*.029,.02),28,1,h)}}}else if(p(2.98,2.86,.11,x,0,2.13,-11.81,.05),e){p(3.08,1.2,.14,u,0,2.83,-11.92,.07);for(let b of[-1,1])p(1.27,.84,.08,2703706,b*.72,2.86,-12,.035,o),p(.46,.29,.1,16766095,b*.96,1.49,-11.93,.05,f);p(3.1,.21,.15,h,0,1.98,-11.93),p(2.84,.6,.38,1584954,0,.59,-11.9,.09)}p(3.04,2.94,.15,u,0,2.13,11.78,.07),p(2.76,2.58,.44,2634561,0,2.08,11.96,.1);let N=11.74-y,B=y+N/2;for(let b of[-1,1]){let L=b*1.626,R=r?1062958:858406;if(F){for(let[P,z]of[[2.06,.3],[3.01,.24]])p(.085,z,N,R,L,P,B,.018);for(let[P,z]of[[y+1.1,2.24],[11.06,1.43]])p(.074,1.14,z,R,L,2.54,P);p(.04,1.13,N,16301949,b*.32,2.54,B,0,f),p(.13,.116,N,16770744,b*1.465,2.91,B,.028,f),p(.14,.14,N,10049848,b*.88,2.78,B,.02,f),p(.042,.028,N,9613508,b*1.64,1.62,B)}else p(.06,1.13,N,R,L,2.54,B);p(.061,.16,N,h,L,1.77,B),p(.053,.09,N,r?h:d,L,1.03,B);let U=Math.floor((N-2.9)/1.6);for(let P=0;P<U;P++){let z=y+2.2+(N-3.6)/U*(P+.5);if(e&&r){if(!t)for(let K=-3;K<=3;K++)p(.096,.068,1.25,d,L,2.47+K*.13,z);continue}if(!F){p(.11,.75,1.13,16765836,L,2.54,z,.04,f);continue}let X=(N-3.6)/U,le=X-1.18;for(let K of[-1,1])p(.088,.91,le/2+.025,R,L,2.53,z+K*(.59+le/4)),p(.11,.761,.043,5333102,L,2.546,z+K*.582);p(.019,.713,1.135,2111572,b*1.677,2.552,z,.008,l),p(.015,.035,1.146,9149100,b*1.678,2.2,z),p(.012,.035,1.13,16767890,b*1.65,2.865,z,0,f);let fe=[16765849,15971189,16565632,13736032,16766368][(P*3+i)%5];p(.056,.98,X+.015,fe,b*1.085,2.48,z,0,f),p(.03,.167,X,11367749,b*1.125,2.23,z,0,f),p(.04,.038,X,16773053,b*1.131,2.713,z,0,f),p(.058,.037,X,8083785,b*1.135,2.75,z,0,f),p(.056,.48,.037,14529669,b*1.137,2.521,z+.045,0,f);for(let K of[-1,1]){let ce=z+K*.376;p(.415,.42,.123,3816268,b*1.36,2.21,ce,.052,c),p(.36,.134,.127,14069374,b*1.36,2.394,ce,.03,c)}if((P+i)%4!==1){let K=z-.2+.06*Math.sin(P*4),ce=2.477+.039*Math.cos(P*7),we=[5258816,2701385,4402218,6640451][P%4];if(m(new Lt(.173,8,6).scale(1.09,1.36,.63),we,b*1.37,ce-.261,K,c),p(.105,.14,.104,6766386,b*1.378,ce-.085,K,.035,c),m(new Lt(.109,8,6).scale(.94,1.06,.94),3745320,b*1.38,ce+.012,K+.018,c),m(new Lt(.08,8,6).scale(.95,1,.75),9458485,b*1.382,ce-.008,K+.094,c),P%3===0){let ke=zn(b*1.49,ce-.265,K+.136),ve=zn(b*1.46,ce-.143,K+.257);S(zn(b*1.51,ce-.154,K),ke,.049,we,c),S(ke,ve,.039,we,c),m(new Lt(.043,8,6),9331524,...ve.toArray(),c),m(new Vt(.073,.12,.022).rotateX(-.19),1976631,b*1.46,ce-.102,K+.272,c)}else P%3===2&&m(new Lt(.073,8,6).scale(.99,1.19,.81),3745320,b*1.373,ce+.048,K-.066,c)}P%5===3&&p(.03,.23,1.13,9989194,b*1.602,2.78,z,0,f)}if(!t){for(let P of[y+2.9,6.15]){p(.13,.14,1.06,u,L,1.31,P);for(let z=0;z<5;z++)p(.148,.062,.068,11326174,L,1.31,P-.32+z*.14)}for(let P of[y+1,10.98]){p(.082,2.18,1.03,u,L,2.11,P,.03),p(.092,2.12,.95,x,L,2.11,P,.03),p(.112,.8,.58,2177360,L,2.54,P,.05,o),p(.145,.06,.2,h,L,1.81,P);for(let z=0;z<4;z++)p(.112,.028,.64,d,L,1.24+z*.061,P);p(.112,.115,.23,16299334,L,3.04,P,0,f),p(.19,.08,.94,d,L,.99,P)}for(let P of[y+2,9.35])p(.105,1.28,.05,d,L,2.09,P),p(.098,.21,.48,465187,L,3.1,P+.4)}}if(r&&e&&!t){for(let b of[-1,1]){S(zn(b*.24,2.48,-12.06),zn(b*1.02,2.83,-12.06),.028,u),S(zn(b*1.29,1.11,-12.03),zn(b*1.29,2.15,-12.03),.034,d);for(let L=0;L<6;L++)p(1.17,.052,.08,d,0,.88+L*.12,-11.98)}p(1.98,.14,.18,d,0,3.51,-11.88),p(.55,.43,.52,u,0,.58,-12.27)}p(2.7,.56,N-.3,2504260,0,.65,B,.16);for(let b of[a?-2.6:-7.8,8.16])if(p(2.64,.51,3.5,u,0,.49,b,.14),!t)for(let L of[-1,1])for(let R of[-1,1]){let U=(P,z,X,le)=>m(new Nt(P,P,z,20).rotateZ(Math.PI/2),X,L*le,.45,b+R*1.19);U(.435,.24,1319987,1.03),U(.32,.14,d,1.17),U(.185,.28,u,1.28),p(.18,.14,3.14,d,L*1.31,.57,b,.05)}for(let b of[1.2,8.1])if(p(1.75,.17,2.8,9018285,0,3.88,b,.08),!t)for(let L=-7;L<=7;L++)p(1.47,.03,.067,4740969,0,3.976,b+L*.15);if(!t&&(r&&e||!e)){for(let b of[-1,1])S(zn(b*.47,3.9,-6),zn(b*.36,4.68,-3.7),.045,u),S(zn(b*.36,4.68,-3.7),zn(b*.39,5.43,-5.66),.038,d);p(1.95,.08,.13,u,0,5.46,-5.66)}let A=t?{skin:Oa([...s,...f,...o])}:Object.fromEntries(Object.entries({skin:s,lights:f,glass:o,panes:l,inside:c}).filter(([,b])=>b.length).map(([b,L])=>[b,Oa(L)]));for(let b of Object.values(A))e===2&&b.rotateY(Math.PI);return A}var rh=`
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
`;function ah(i,e=!1){let t={value:0},n=new tt(new Lt(3800,48,36),new pt({side:Zt,depthWrite:!1,uniforms:{nightfall:{value:0},overcast:{value:0},clock:t,cruise:{value:e?1:0}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`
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
dusk=mix(dusk,vec3(.21,.265,.40),cruise*(1.-smoothstep(-.063,.035,v.y)));gl_FragColor=vec4(dusk,1.);}`}));return n.renderOrder=100,i.add(n),(r,a,s=!1)=>{n.visible=!s,n.position.copy(r.position),t.value=a,n.material.uniforms.nightfall.value=!e&&Qe.active?Qe.blend:0,n.material.uniforms.overcast.value=!e&&Qe.active&&Qe.wet?1:0}}function sh(i,e,t,n){let r=new Ht(1024,576),a=t.clone(),s={value:0},o=new tt(new At(5200,5700).rotateX(-Math.PI/2),new pt({uniforms:{lake:{value:r.texture},clock:s},side:Ft,vertexShader:"varying vec4 proj;varying vec3 wp;void main(){wp=(modelMatrix*vec4(position,1.)).xyz;proj=projectionMatrix*viewMatrix*vec4(wp,1.);gl_Position=proj;}",fragmentShader:`uniform sampler2D lake;uniform float clock;varying vec4 proj;varying vec3 wp;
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
gl_FragColor=vec4(mix(col,vec3(.12,.205,.31),smoothstep(230.,1400.,proj.w)),1.);}`}));o.renderOrder=90,e.add(o),o.position.y=-14.4;let f=0,l=[new An(new V(0,1,0),14.36)];return{draw(c,u,d){s.value=c,o.position.z=t.position.z,!(!d&&f++%2)&&(a.copy(t),a.position.y=-28.8-t.position.y,a.lookAt(u.x,-28.8-u.y,u.z),o.visible=!1,n(a,c),i.clippingPlanes=l,i.setRenderTarget(r),i.render(e,a),i.clippingPlanes=[],i.setRenderTarget(null),o.visible=!0)},dispose(){r.dispose()}}}function oh(i,e,t,n=!1){let r=new Ht(1,1,{depthTexture:new Fn(1,1),samples:2}),a=new Ht(1,1,{depthBuffer:!1}),s=new It,o=new pt({uniforms:{source:{value:r.texture},px:{value:new xe}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D source;uniform vec2 px;
 void main(){vec2 p=vec2(px.x,-px.y);
 vec3 a=texture2D(source,v+px).rgb,b=texture2D(source,v-px).rgb,c=texture2D(source,v+p).rgb,d=texture2D(source,v-p).rgb;
 gl_FragColor=vec4(mix((a+b+c+d)*.25,max(max(a,b),max(c,d)),.24),1.);}`}),f=new It,l=new wn,c={soft:{value:a.texture},aboard:{value:0},wet:{value:0},late:{value:0},resolution:{value:new xe},src:{value:r.texture},depth:{value:r.depthTexture},pv:{value:t.projectionMatrixInverse},world:{value:t.matrixWorld},eye:{value:t.position},t:{value:0}},u=new tt(new At(2,2),new pt({uniforms:c,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
uniform sampler2D src,depth;uniform mat4 pv,world;uniform vec3 eye;uniform float t;varying vec2 v;
float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
${rh}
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
}`}));return f.add(u),s.add(new tt(u.geometry,o)),{draw(d,h){let g=i.domElement.width,x=i.domElement.height;c.resolution.value.set(g,x),c.wet.value=!n&&Qe.active&&Qe.wet?1:0,c.late.value=!n&&Qe.active?.14+Qe.blend*.78:0,c.aboard.value=h?1:0,r.setSize(g,x),c.t.value=d,r.scissorTest=h,h&&r.scissor.set(Math.floor(g*.026),Math.floor(x*.055),Math.ceil(g*.948),Math.ceil(x*.89)),i.setRenderTarget(r),i.render(e,t),h&&c.wet.value&&(a.setSize(Math.max(1,g>>2),Math.max(1,x>>2)),o.uniforms.px.value.set(1/g,1/x),a.scissorTest=!0,a.scissor.set(Math.floor(a.width*.035),Math.floor(a.height*.07),Math.ceil(a.width*.93),Math.ceil(a.height*.86)),i.setRenderTarget(a),i.render(s,l)),i.setRenderTarget(null),h&&(i.setScissor(innerWidth*.046,innerHeight*.084,innerWidth*.908,innerHeight*.832),i.setScissorTest(!0)),i.render(f,l),h&&i.setScissorTest(!1)},dispose(){o.dispose(),a.dispose(),r.dispose(),u.material.dispose(),u.geometry.dispose()}}}var zi=!1,Wt=1,lh=172,Zn=0,Sn=0,Lc=!1,_i=!1;function fh(i,e,t,n){Sn=t?2:Re.type==="CRH5A"?1:0,Lc=t,_i=!1,Wt=1,zi=!1;let r=Re.zone,a=new Xn({powerPreference:"high-performance",antialias:!0}),s=new It,o=new Bt(46,1,.35,5e3);i.append(a.domElement),a.setPixelRatio(Math.min(devicePixelRatio,1.5,1920/innerWidth)),s.fog=new ls(3428730,.00175),s.add(new On(12638975,5464964,1.27));let f=new Tn(16762009,2.25);f.position.set(-100,65,160),s.add(f);let l=new Tn(9420799,1.42);l.position.set(120,12,-55),s.add(l);let c=W=>65*Math.sin(W/298)+29*Math.sin(W/164),u=(W,j=0,$=0)=>new V(c(W)+$,j,-W),d=ah(s),h=sh(a,s,o,d),g=oh(a,s,o);function x(W){return W.onBeforeCompile=j=>{j.fragmentShader=j.fragmentShader.replace("#include <colorspace_fragment>","gl_FragColor = sRGBTransferOETF(gl_FragColor);")},W}let m=x(new Ls({vertexColors:!0,side:Ft})),p=x(new un({vertexColors:!0,side:Ft})),S=x(new En({vertexColors:!0,metalness:.26,roughness:.32,side:Ft})),w=x(new _a({vertexColors:!0,shininess:60,specular:10207487,side:Ft})),y={value:Zn},T=w1(a),E=Ld();Ba(S,"enamel",y),Ba(w,"glass",y);let v=Ba(new _a({transparent:!0,depthWrite:!1,side:Ft,vertexColors:!0}),"pane",y),M=document.createElement("canvas");M.width=M.height=96;let O=M.getContext("2d"),I=O.createRadialGradient(48,48,0,48,48,48);for(let[W,j]of[[0,1],[.09,.96],[.22,.53],[.44,.18],[.7,.053],[1,0]])I.addColorStop(W,"rgba(255,255,255,"+j+")");O.fillStyle=I,O.fillRect(0,0,96,96);let F=new en(M),N=(W,j,$)=>new xa({size:j,color:W,opacity:$,map:F,transparent:!0,depthWrite:!1,blending:pi}),B=N(16756826,7.2,.93),A=N(2727935,1.58,.6),b=N(16764561,3.8,.91);function L(W,j,$){let ge=new ft;ge.setAttribute("position",new je(j,3)),W.add(new ms(ge,$))}let R=[],U=new Map,P=!0;function z(){for(let j of R)s.remove(j);if(!U.has(Sn)){let j=[0,1,2].map($=>{let ge=ih(Sn,$),pe=new zt;for(let[Te,Le]of Object.entries(ge))pe.add(Object.assign(new tt(Le,Te==="glass"?w:Te==="skin"?S:Te==="inside"?m:Te==="panes"?v:p),{name:Te}));let Ie=Sn===2?[.99,1.49,-12.04]:Sn===1?[.91,1.84,-11.39]:[.82,1.73,-10.78];if($)for(let Te of[-1,1]){let Le=new Ki(new Pi({map:F,color:$===1?11463423:16720944,blending:pi,transparent:!0,depthWrite:!1}));Le.position.set(Ie[0]*Te,Ie[1],Ie[2]*($===1?1:-1)),Le.scale.set(2.7,1.65,1),pe.add(Le)}let Oe=[],Ge=$&&Sn!==2?Sn===0?-2.2:-4.8:-11.78,H=11.74-Ge;if(!$||Sn!==2)for(let Te=0;Te<Math.floor((H-2.9)/1.6);Te++)for(let Le of[-1,1])Oe.push(1.76*Le,2.58,(Ge+2.2+(H-3.6)/Math.floor((H-2.9)/1.6)*(Te+.5))*($===2?-1:1));return Oe.length&&L(pe,Oe,N(16755536,3.1,.415)),pe});U.set(Sn,Array.from({length:6},($,ge)=>j[ge?ge===5&&Sn!==2?2:0:1].clone()))}R=U.get(Sn),s.add(...R),P=!0;let W=document.querySelector("#rideData")}function X(W){let j=(W+1243+r*327)*63,$=()=>(j=Math.imul(1664525,j)+1013904223>>>0)/4294967296,ge=new zt,pe=[],Ie=Ic(),Oe=Ic(),Ge=[],H=[],Te=[],Le=[],Ae=[],ae=(ee,J,ue,he,ne,ie,de,k=!1)=>(k?Oe:Ie).add(ee,J,ue,he,ne,ie,de),Xe=ee=>-36+Math.sin(ee*.009)*9;function Me(ee,J){let ue=Math.max(0,Math.abs(ee)-133),he=-10+ue*(.132+.035*Math.sin(J/89+ee/115)+.065*Math.sin(J/152)+.033*Math.cos(ee/75+J/42))+Math.min(1,ue/78)*8*Math.sin(ee/15+J/42)+Math.sin(ee*.052+J*.02)+Math.sin(J/24);return(Math.abs(ee-Xe(J))<23+Math.sin(J*.014)*6||Math.abs(ee-82-15*Math.sin(J*.009))<24)&&(he=-20),r===0&&ee<-72?-23:he*(he>0?[.71,1.52,.27,.52][r]:1)}let Pe=[...Array.from({length:41},(ee,J)=>-950+J*20),...Array.from({length:76},(ee,J)=>-146+J*4),...Array.from({length:40},(ee,J)=>170+J*20)];for(let ee=0;ee<=40;ee++){let J=W+ee*5,ue=c(J);for(let[de,k]of Pe.entries()){let oe=Me(k,J);Te.push(ue+k,oe,-J);let se=new Je(Math.abs(k)>152?1324114:1258297).multiplyScalar(.45+.165*Math.sin(k*.18+J/24)+$()*.35);Le.push(...se.toArray());let _e=ee*Pe.length+de,ye=Pe.length;ee&&de&&Ae.push(_e-ye-1,_e-1,_e,_e-ye-1,_e,_e-ye)}if(ee===40)break;for(let de=0;de<12;de++)for(let k of[-2.31,2.31])pe.push(c(J+de*5/12)+k,.19,-J-de*5/12);let he=c(J+5),ne=-Math.atan2(he-ue,5);for(let[de,k,oe,se,_e]of[[0,-.75,5,1.19,4544876],[0,-1.46,3.7,.36,2374995],[-.79,0,.13,.16,11195882],[.79,0,.13,.16,11195882],[-2.32,.12,.095,.08,8511743],[2.32,.12,.095,.08,8511743],[0,5.55,.037,.04,5464695],[0,6.18,.034,.036,7505052]])(se===.08?Oe:Ie).add(oe,se,Math.hypot(5,he-ue)+.13,_e,(ue+he)/2+de,k,-J-2.5,ne);for(let de=0;de<6;de++){let k=J+de*.833;Ie.add(2.36,.14,.19,5465205,c(k),-.09,-k,ne)}ee%5===0&&(ae(1.75,16,2.45,3032407,ue,-9,-J),ae(3.45,.74,2.9,4413549,ue,-1.95,-J),ae(.155,7.66,.16,8425901,ue-2.88,2.7,-J),ae(3.54,.069,.1,9545138,ue-1.24,5.63,-J),Ie.add(2.95,.066,.084,8689579,ue-1.54,6.04,-J,0,-.32),ae(.19,.23,.13,16768930,ue-2.74,5.93,-J,!0),H.push(ue-2.63,5.9,-J)),ee%2===0&&(Ge.push(ue+116,-8,-J),Ge.push(ue-69,-8,-J));let ie=Xe(J)-25-Math.sin(J*.014)*6;ae(1,.82,5.73,3360086,ue+ie,-10.52,-J),ee%3===0&&(ae(.092,3.9,.092,5861505,ue+ie,-8.4,-J),ae(.37,.21,.37,16766602,ue+ie,-6.4,-J,!0),Ge.push(ue+ie,-6.3,-J));for(let de=0;de<9;de++){let k=J+$()*5,oe=$()<.67?-64-$()*110:116+$()*95;H.push(c(k)+oe,Me(oe,k)+1+$()*6,-k)}}let D=new ft;D.setAttribute("position",new je(Te,3)),D.setAttribute("color",new je(Le,3)),D.setIndex(Ae),D.computeVertexNormals(),ge.add(new tt(D,m));let _=new hs(le,E.mat,1080),Y=new Yt;for(let ee=0;ee<360;ee++){let J=W+$()*200,ue=ee<110?6+$()*38:($()<.6?-1:1)*(8+$()**1.5*298),he=Me(ue,J),ne=ee<110?2.5+$()*5.8:3.5+$()*7.4;(he<-14||Math.abs(ue-Xe(J))<20)&&(ne=0);let ie=$()*6,de=new Je().setScalar(.1+.2*$());Y.position.set(c(J)+ue,he-.31,-J),Y.scale.set(ne*1.05,ne*1.23,ne*1.05);for(let k=0;k<3;k++)Y.rotation.y=ie+k*1.047,Y.updateMatrix(),_.setMatrixAt(ee*3+k,Y.matrix),_.setColorAt(ee*3+k,de)}ge.add(_);for(let ee=0;ee<[46,29,37,91][r];ee++){let J=W+$()*200,ue=$()<.62?-71-$()*116:118+$()*100,he=c(J)+ue,ne=3+$()**4*[13,9,7,35][r],ie=Me(ue,J);if(!(ie<-15)){ae(5.7,ne+2,6.2,2373451,he,ie+ne/2-1,-J),Ie.roof(2503234,he,ie+ne+.7,-J);for(let de=0;de<ne/3;de++)for(let k=-1;k<=1;k++)if($()>.33){let oe=ie+.98+de*2.55,se=-J-3.14;ae(.82,.82,.06,$()>.3?16758383:16772040,he+k*1.53,oe,se,!0),Ge.push(he+k*1.53,oe,se-.15),H.push(he+2.94,oe,-J+k*1.6),Ge.push(he+1.53*k,oe,-J+3.18)}Ge.push(he-3,ie+2,-J+3)}}return ge.add(new tt(Ie.finish(),m),new tt(Oe.finish(),p)),L(ge,Ge,B),L(ge,H,b),L(ge,pe,A),s.add(ge),ge}let le=E.geometry,fe=new Map,K=new V,ce=!0,we=0,ke=0;function ve(W,j,$,ge){let pe=document.createElement("div");return pe.className=W+" pill",i.append(pe),j.forEach((Ie,Oe)=>{let Ge=document.createElement("button");Ge.innerHTML=Ie,Ge.className=$===Oe?"sel":"",Ge.onclick=()=>{ge(Oe),[...pe.children].forEach((H,Te)=>H.className=Oe===Te?"sel":"")},pe.append(Ge)}),pe}ve("views",e?["Chase","Trackside","Forward","Window seat"]:["\u66AE\u8272\u8FFD\u5149","\u6CBF\u7A97\u63A0\u5F71","\u524D\u65B9\u4E4B\u5883","\u9760\u7A97\u5EA7"],Wt,W=>{ce=_i||Wt===3||W===3,Wt=W,P=!0,i.classList.toggle("aboard",Wt===3),i.classList.toggle("trackside",Wt===1)}),i.classList.toggle("aboard",Wt===3),i.classList.toggle("trackside",Wt===1);let ze=ve("picker",(e?["Pearl","Crimson","Jade"]:["\u971C\u767D\u6D41\u7EBF","\u8D64\u971E\u94F6\u7FFC","\u677E\u7EFF\u591C\u884C"]).map((W,j)=>'<i class="color" style="--dot:'+["#b4eaff","#ff625d","#5cedb4"][j]+'"></i>'+W),Sn,W=>{Sn=W,Lc=W===2,n(Lc),z()});for(let W=0;W<3;W++)ze.children[W].hidden=!0;let lt=document.createElement("button");lt.className="closer glass";function Ue(){lt.textContent=zi?e?"Pull back":"\u62C9\u8FDC":e?"Closer":"\u8FD1\u770B",lt.setAttribute("aria-pressed",zi)}lt.onclick=()=>{zi=!zi,P=!0,Ue()},Ue(),i.append(lt);let $e=document.createElement("button");function me(){$e.textContent=_i?e?"\u25B6 Play":"\u25B6 \u7EE7\u7EED":e?"\u2161 Pause":"\u2161 \u6682\u505C"}me(),$e.onclick=()=>{_i=!_i,me()},ze.append($e);let G=new V,Z=T1(a,o);return z(),{aboard(){Wt!==3&&i.querySelector(".views").children[3].click()},invalidate(){P=!0},paused:()=>_i,draw(W){if(Z.resize(W,_i,Wt===3)&&(P=!0),_i&&!P)return;_i||(lh+=W*Math.min(Sn===2?34:58,hn().speed/3.6),Zn+=W),y.value=Zn;let j=lh,$=Math.floor(j/200)*200,ge=Wt===0||Wt===2;for(let Te=$-(ge?400:1e3);Te<=$+(ge?1e3:400);Te+=200)fe.has(Te)||fe.set(Te,X(Te));for(let[Te,Le]of fe)Te<$-1e3&&(s.remove(Le),Le.traverse(Ae=>{Ae.geometry&&Ae.geometry!==le&&Ae.geometry.dispose(),Ae.isInstancedMesh&&Ae.dispose()}),fe.delete(Te));let pe=j;R.forEach((Te,Le)=>{if(Le){let Ae=pe-24;for(let ae=0;ae<3;ae++)Ae=pe-Math.sqrt(24.06**2-(c(pe)-c(Ae))**2);pe=Ae}Te.position.copy(u(pe)),Te.rotation.y=-Math.atan2(c(pe+12)-c(pe-12),24)});let Ie=(c(j+12)-c(j-12))/24,Oe=Wt===0?u(pe-75,22,19):Wt===1?u(j+22,5.05+Math.sin(Zn*.29)*1.05,13.2+2*Math.sin(Zn*.22)):u(j+26,4.5),Ge=Wt===0?u(pe+52,-1):Wt===1?u(j-6,2.2,2.75):u(j+117,1.3);if(Wt===1){let Te=1/Math.hypot(1,Ie),Le=zi?8.85:14+1.25*Math.sin(Zn*.28),Ae=zi?-12.8:23.4;Oe.set(c(j)+(Ie*Ae+Le)*Te,zi?3.39+Math.sin(Zn*.3)*.24:7.15+Math.sin(Zn*.31)*1.3,-j+(-Ae+Ie*Le)*Te);let ae=zi?18:5;Ge.set(c(j)+(-ae*Ie+1.1)*Te,2.36,-j+(ae+Ie*1.1)*Te)}if(Wt===3){let Te=j-24.06/Math.hypot(1,Ie),Le=(c(Te+12)-c(Te-12))/24,Ae=1/Math.hypot(1,Le);Oe.set(c(Te)-2.15*Ae,2.58,-Te-2.15*Le*Ae),Ge.set(Oe.x+(-.83-1.06*Le)*Ae,Oe.y-.1,Oe.z+(1.06-.83*Le)*Ae)}let H=ce?1:1-Math.exp(-W*6.7);ce||P&&_i||Wt===3?(o.position.copy(Oe),K.copy(Ge)):(o.position.add(u(j).sub(u(j-W*(Sn===2?28:43)))),K.add(u(j).sub(u(j-W*(Sn===2?28:43)))),o.position.lerp(Oe,H),K.lerp(Ge,H)),ce=!1,o.lookAt(K),o.updateMatrixWorld();for(let[Te,Le]of fe)Le.visible=ge?Te>=$-400:Te<=$+400;for(let[Te,Le]of R.entries()){Le.visible=!0;let Ae=o.position.distanceToSquared(Le.position)<4624;for(let ae of Le.children)(ae.name==="inside"||ae.name==="panes")&&(ae.visible=Ae)}h.draw(Zn,Wt===3?o.getWorldDirection(G).add(o.position):K,P),d(o,Zn),g.draw(Zn,Wt===3),Wt===3&&T.draw(Zn),P=!1},dispose(){E.dispose(),T.dispose(),h.dispose(),g.dispose(),F.dispose();for(let W of U.values())for(let j of W)s.add(j);for(let W of fe.values())W.traverse(j=>j.isInstancedMesh&&j.dispose());dr(a,s)}}}var D1={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var ch=([i,e,t])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(r=>{n.setAttribute(r,String(e[r]))}),t?.length&&t.forEach(r=>{let a=ch(r);n.appendChild(a)}),n},uh=(i,e={})=>{let n={...D1,...e};return ch(["svg",n,i])};var dh=(...i)=>{let e=new Set;for(let t of i)if(typeof t=="string")for(let n of t.split(/\s+/))n&&e.add(n);return[...e].join(" ")};var hh=i=>{if(i==null||typeof i!="object")return!1;for(let e in i)if(Object.prototype.hasOwnProperty.call(i,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&i[e]!=null)return!0;return!1};var ph=i=>{let e="",t=!1;for(let n of i){if(n==="-"||n==="_"||n<=" "){t=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=t?n.toUpperCase():n,t=!1}return e};var mh=i=>{let e=ph(i);return e.charAt(0).toUpperCase()+e.slice(1)};var s5=i=>Array.from(i.attributes).reduce((e,t)=>(e[t.name]=t.value,e),{}),gh=i=>typeof i=="string"?i.split(" ").filter(Boolean):!i||!i.class?[]:i.class&&typeof i.class=="string"?i.class.split(" ").filter(Boolean):i.class&&Array.isArray(i.class)?i.class.filter(Boolean):[],Dc=(i,{nameAttr:e,icons:t,attrs:n})=>{let r=i.getAttribute(e);if(r==null)return;let a=mh(r),s=t[a];if(!s)return console.warn(`${i.outerHTML} icon name was not found in the provided icons object.`);let o=s5(i),f=hh(o)?{}:{"aria-hidden":"true"},l={...D1,"data-lucide":r,...f,...n,...o},c=gh(o),u=gh(n),d=dh("lucide",`lucide-${r}`,...c,...u);d&&Object.assign(l,{class:d});let h=uh(s,l);return i.parentNode?.replaceChild(h,i)};var Nc=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var Fc=[["path",{d:"m6 9 6 6 6-6"}]];var Uc=[["path",{d:"m18 15-6-6-6 6"}]];var Bc=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"}],["path",{d:"M2 12h20"}]];var Oc=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"}]];var N1=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];var kc=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];var zc=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var Gc=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];var Hc=[["path",{d:"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2"}]];var F1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];var Vc=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var Wc=[["path",{d:"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"}],["circle",{cx:"18",cy:"19",r:"3"}],["circle",{cx:"6",cy:"5",r:"3"}]];var qc=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1"}],["path",{d:"m9 15-1-1"}],["path",{d:"m15 15 1-1"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"}],["path",{d:"m8 19-2 3"}],["path",{d:"m16 19 2 3"}]];var Xc=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Yc=({icons:i={},nameAttr:e="data-lucide",attrs:t={},root:n=document,inTemplates:r}={})=>{if(!Object.values(i).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof n>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(n.querySelectorAll(`[${e}]`)).forEach(s=>Dc(s,{nameAttr:e,icons:i,attrs:t})),r&&Array.from(n.querySelectorAll("template")).forEach(o=>Yc({icons:i,nameAttr:e,attrs:t,root:o.content,inTemplates:r})),e==="data-lucide"){let s=n.querySelectorAll("[icon-name]");s.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(s).forEach(o=>Dc(o,{nameAttr:"icon-name",icons:i,attrs:t})))}};function xh(i,e){let t=new It,n=new zt,r=new Bt(31,1,.1,100),a=new Xn({antialias:!0,alpha:!0});i.append(a.domElement),t.add(n),a.setPixelRatio(2);let s=0,o=null;i.onpointerdown=x=>{o=x.clientX,i.setPointerCapture(x.pointerId)},i.onpointermove=x=>{o!=null&&(s+=(x.clientX-o)*.012,o=x.clientX)},i.onpointercancel=i.onpointerup=()=>o=null;let f=new pt({transparent:!0,depthWrite:!1,blending:pi,vertexShader:"varying vec3 n,v;void main(){n=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),2.);gl_FragColor=vec4(.03+.42*f,.35+.65*f,1.,.35+.65*f);}"});function l(x,m=0,p=0,S=0,w=0){let y=new tt(x,w?new un({color:w,transparent:!0,opacity:.85}):f);return y.position.set(m,p,S),n.add(y),w||y.add(new ps(new _s(x,14),new Ii({color:7334655,transparent:!0,opacity:.65}))),y}let c=(x,m,p,...S)=>l(new Vt(x,m,p),...S);function u(x,m=8973823,p=.67){n.add(new ji(new ft().setFromPoints(x.map(S=>new V(...S))),new Ii({color:m,transparent:!0,opacity:p})))}function d(x){let m=[],p=[],S=[],w=new Qi(x.map(([T,E,v])=>new V(T,E,v)));for(let T=0;T<=72;T++){let{x:E,y:v,z:M}=w.getPoint(T/72),O=[];for(let I=0;I<=48;I++){let F=I*Math.PI/24,N=e?1:.68,B=L=>Math.sign(L)*Math.pow(Math.abs(L),N),A=[E,M+v*B(Math.sin(F)),v*B(Math.cos(F))*(e?1:.96)];p.push(...A),O.push(A);let b=T*49+I;T&&I&&S.push(b-50,b-1,b,b-50,b,b-49)}m.push(O),T%3===0&&u(O,4639487,.32)}for(let T=0;T<48;T+=3)u(m.map(E=>E[T]),7134463,.36);let y=new ft;y.setAttribute("position",new je(p,3)),y.setIndex(S),y.computeVertexNormals(),l(y)}function h(x){let m=new ft;m.setAttribute("position",new je(x.flat(),3)),m.setIndex([0,1,2,0,2,3,2,1,0,3,2,0]),m.computeVertexNormals(),l(m),u([...x,x[0]])}if(e){d([[-4.6,.015,-.11],[-4.39,.28,-.07],[-3.75,.48,0],[-3,.5,0],[2.5,.5,0],[3.5,.34,.12],[4.65,.04,.29]]),h([[2.85,.4,0],[3.96,1.93,0],[4.38,1.93,0],[4.5,.31,0]]);for(let x of[-1,1]){h([[-1.06,0,0],[1.14,.23,4.14*x],[1.62,.23,4.14*x],[1.28,-.13,0]]),h([[1.14,.23,4.14*x],[1.48,.68,4.23*x],[1.65,.68,4.23*x],[1.62,.23,4.14*x]]),h([[3.04,.21,0],[4.04,.31,1.56*x],[4.47,.31,1.56*x],[4.24,.21,0]]);let m=1.6*x;l(new Nt(.29,.38,1.05,32,1,!0),-.55,-.34,m).rotation.z=-Math.PI/2;for(let p=0;p<6;p++)l(new Li(.37-p*.014,.013,6,36),-1.08+p*.19,-.34,m,8907519).rotation.y=Math.PI/2;for(let p=0;p<18;p++){let S=p*.349;u([[-1.06,-.34,m],[-1.07,-.34+.34*Math.sin(S),m+.34*Math.cos(S)]])}for(let p=0;p<32;p++)c(.075,.097,.025,-3.2+p*.18,.09,.49*x,10943231);h([[-4.31,.08,.2*x],[-4,.29,.19*x],[-3.72,.22,.42*x],[-3.83,.09,.46*x]])}n.scale.x=Re.type==="A321neo"?1.16:Re.type==="737-800"?1.06:1}else if(Re.slow){c(7.4,1.48,1.56,0,0,0),c(7.44,.13,1.6,0,-.63,0,3178159);for(let x of[-1,1]){for(let m=-4;m<=4;m++)c(.47,.49,.027,m*.695,.14,.79*x,3247043),c(.41,.022,.03,m*.695,.28,.81*x,14023423);for(let m of[-2.9,-2.2,2.2,2.9])l(new Nt(.22,.22,.14,24),m,-.83,.59*x).rotation.x=Math.PI/2;for(let m of[-3.4,3.4])c(.38,1.2,.03,m,-.02,.79*x,3498375);c(7.45,.045,.025,0,-.26,.81*x,10158079),c(1.4,.19,1.1,x*2.28,.8,0)}}else{Re.type==="CRH5A"&&(n.scale.x=.87),d([[-3.9,.04,-.37],[-3.75,.35,-.31],[-3.24,.51,-.21],[-2.2,.71,-.04],[-1.3,.8,.01],[1,.8,.01],[3.85,.8,.01]]);for(let x of[-1,1]){h([[-3.25,.2,0],[-2.04,.7,0],[-1.92,.56,.57*x],[-3.03,.09,.48*x]]),u([[-3.83,-.24,.32*x],[-3.35,-.26,.53*x],[-2.3,-.21,.71*x],[-1.3,-.14,.79*x],[3.8,-.14,.79*x]],11337727,1);for(let m=0;m<8;m++)c(.4,.29,.025,-.76+m*.57,.23,.77*x,1473477),c(.24,.36,.22,-.76+m*.57,-.16,.39*x);for(let m of[-1.25,-.75,2.5,3])l(new Nt(.18,.18,.1,18),m,-.76,.54*x).rotation.x=Math.PI/2;c(.32,.06,.07,-3.48,-.15,.45*x,15400959).rotation.y=-x*.35}c(6.6,.12,1.18,.46,-.72,0)}let g=e?1.15:1.35;for(let x=0;x<3;x++){let m=l(new Ps(3.54+x*.15,3.566+x*.15,120),0,-g,0,4898815);m.rotation.x=-Math.PI/2,m.material.opacity=.32}return{draw(x){let m=i.clientWidth,p=i.clientHeight;!m||!p||((a.domElement.width!==m*2||a.domElement.height!==p*2)&&a.setSize(m,p,!1),r.aspect=m/p,r.position.set(0,0,Math.max(e?9.8:7.5,(e?18.6:15.8)/r.aspect)),r.updateProjectionMatrix(),n.rotation.order="YXZ",n.rotation.y=s+(e?.57:.5)+.29*Math.sin(x*.62),n.rotation.x=.32,n.rotation.z=e?.08:0,n.position.y=.065*Math.sin(x*1.6),a.render(t,r))},dispose(){t.traverse(x=>{x.geometry?.dispose(),x.material?.dispose()}),a.dispose(),a.forceContextLoss()}}}var hr=!1,Zc,bt,si=!1,o5={Navigation:Gc,TrainFront:qc,Plane:Hc,MapPin:zc,Route:Wc,History:F1,Heart:Oc,X:Xc,RotateCcw:Vc,LocateFixed:kc,ArrowUpRight:Nc,Globe:Bc,ChevronUp:Uc,ChevronDown:Fc,Layers:N1},mt=i=>document.querySelector(i),Gn=i=>'<i data-lucide="'+i+'"></i>',fn=(i,e,t="",n="")=>'<button data-a="'+i+'" class="'+t+'" title="'+n+'" aria-label="'+(n||i)+'">'+e+"</button>",Tt=!1,$t=!1,xt=["#air","#rail"].includes(location.hash),Ut=location.hash==="#air",ai=0,Gr=0;var Si=0,Hn=2,_h=performance.now(),pr=!0,U1,Gi=0,l5=!1,Be=(i,e)=>Tt?e:i;function f5(){return'<div id="atlas"><canvas></canvas><div class="zoom glass"><button data-zoom="1.75">\uFF0B</button><button data-zoom=".57">\u2212</button><button data-zoom="0">\u25CE</button></div><output></output></div>'}function c5(){let i=Jt.filter(n=>!!n.air==!!Re.air&&n.slow===Re.slow&&n!==Re).sort((n,r)=>+(r.type===Re.type)-+(n.type===Re.type)||n.start-r.start).slice(0,3),e=Ut?Re.type.startsWith("A")?"Airbus":"Boeing":si?Be("\u56FD\u5185\u591A\u5BB6\u8F66\u8F86\u5382","Multiple builders"):Be("\u4E2D\u8F66\u957F\u5BA2 \xB7 \u53C2\u8003","CRRC Changchun \xB7 Ref."),t=Ut?Be("\u6CBF\u9014\u7684\u57CE\u5E02\u6309\u6A21\u62DF\u822A\u7EBF\u6392\u5217\uFF0C\u98DE\u8D8A\u70B9\u4E0D\u4EE3\u8868\u5B9E\u9645\u822A\u8DEF\u3002","Cities follow an illustrative route, not a filed flight plan."):si?Be("\u76F4\u8FBE\u7279\u5FEB\u5728\u8FBD\u5B81\u7684\u65C5\u7A0B\u3002\u8F66\u53A2\u7531\u673A\u8F66\u7275\u5F15\uFF0C\u7F16\u7EC4\u968F\u62C5\u5F53\u4EFB\u52A1\u53D8\u5316\u3002","A regional section of a locomotive-hauled express. Formations vary."):Re.type==="CRH5A"?Be("\u548C\u8C10\u53F7\u4EE5\u4E94\u52A8\u4E09\u62D6\u7684\u7F16\u7EC4\u7A7F\u884C\u5728\u4E1C\u5317\u7684\u57CE\u9645\u94C1\u8DEF\u4E0A\u3002","A Harmony EMU with five motor cars and three trailers."):Be("\u590D\u5174\u53F7\u91C7\u7528\u5206\u5E03\u5F0F\u52A8\u529B\uFF0C\u516B\u8282\u8F66\u53A2\u4E2D\u6709\u56DB\u8282\u63D0\u4F9B\u7275\u5F15\u3002","Four of the eight cars of this Fuxing EMU provide traction.");return'<section class="record"><h2>'+Re.org[+Tt]+"</h2><p>"+Re.type+" \xB7 "+e+" \xB7 "+or[Re.zone][+Tt]+"</p><p>"+t+"</p><p>"+Be("\u76F8\u5173\u65C5\u7A0B \xB7 \u975E\u4E2A\u4F53\u8FD0\u884C\u8BB0\u5F55","Related itineraries \xB7 not unit history")+'</p><div class="stubs">'+i.map((n,r)=>'<section class="stub" style="--i:'+r+'"><div class="etch"></div><div class="pass"><small>'+n.code+"\u3000/\u3000"+Ui(n.start)+"</small><strong>"+n.line(Tt)+"</strong><sub>"+Math.round(n.duration/60)+' min</sub></div><div class="strip"><i></i>0'+(r+1)+"</div></section>").join("")+"</div><p>"+Be("\u672A\u6838\u5B9E\u5177\u4F53\u8F66\u8F86\u7F16\u53F7\u3001\u68C0\u4FEE\u8BB0\u5F55\u548C\u670D\u5F79\u65E5\u671F\u3002","Unit, maintenance and service dates unavailable.")+"</p>"+fn("about",Be("\u67E5\u770B\u8D44\u6599\u6765\u6E90","View sources"),"glass")+"</section>"}function vh(){return'<div class="deck"><div><small>'+Be(Ut?"\u6A21\u62DF\u822A\u8FF9":si?"\u8FBD\u5B81\u9009\u6BB5 \xB7 \u63A8\u7B97":"\u7CBE\u9009\u7AD9 \xB7 \u63A8\u7B97\u56DE\u653E",Ut?"SIMULATED PATH":"SELECTED STOPS")+'</small><b id="journeyTime"></b></div><div>'+fn("play","\u2161")+'<input id="seek" aria-label="Timeline" type="range" min="0" max="'+Re.duration+'" value="'+Re.elapsed+'">'+fn("rate",yn.rate+"\xD7")+fn("highlight","\u2727","",Be("\u7CBE\u5F69\u7247\u6BB5","Highlight"))+'</div></div><div id="bar">'+fn("replay",Gn("rotate-ccw"),"",Be("\u91CD\u64AD","Replay"))+fn("back",Gn("locate-fixed")+Be("\u5B9A\u4F4D","Locate"))+fn("ride",Be("\u4E0E\u5B83\u540C\u884C","Ride Along")+Gn("arrow-up-right"),"cta")+"</div>"}function u5(){let i=Re;return Ut?'<div class="airTrip"><div class="flightBoard"><b>'+i.from+'</b><div class="arc"><i>\u2708</i></div><b>'+i.to+'</b></div><div class="airStats" id="stats"></div><div class="airStops">'+i.stops.map((e,t)=>'<div role="button" tabindex="0" data-stop="'+t+'" style="--n:'+t+'"><time>'+Ui(e[2])+"</time><i></i><strong>"+e[+Tt]+"</strong><small>"+(t?t===i.stops.length-1?Be("\u62B5\u8FBE","Arrival"):Be("\u6A21\u62DF\u98DE\u8D8A","Flyover"):Be("\u8D77\u98DE","Takeoff"))+"</small></div>").join("")+"</div></div>"+vh():'<div id="scroll" tabindex="0"><div id="rail"></div>'+i.stops.map((e,t)=>'<div class="stop" data-a="s'+t+'"><div class="house" style="background-position:'+t%2*100+"% "+Math.floor(t/2)%3*50+'%"></div><div class="info"><strong>'+e[+Tt]+"</strong><em>"+Ui(e[2])+"</em><small></small></div></div>").join("")+'<div id="light"></div></div>'+vh()}function d5(){let i=Re.type,e=Ut?Be("\u673A\u578B \u5236\u9020\u5546 \u7CFB\u5217 \u52A8\u529B \u53D1\u52A8\u673A\u6570 \u5E03\u5C40 \u673A\u957F \u7FFC\u5C55 \u822A\u7A0B \u5BA2\u8231 \u5DE1\u822A\u9A6C\u8D6B\u6570 \u8D77\u843D\u67B6","Model Maker Family Power Engines Layout Length Span Range Cabin Cruise Gear"):Be("\u8F66\u578B \u7C7B\u522B \u901F\u5EA6\u7B49\u7EA7 \u53C2\u8003\u7F16\u7EC4 \u6280\u672F\u5E73\u53F0 \u52A8\u529B \u4F9B\u7535 \u8F68\u8DDD \u8F66\u4F53 \u7528\u9014 \u5BA2\u8231\u914D\u7F6E \u8FD0\u884C\u65B9\u5F0F","Series Class Speed Formation Platform Power Supply Gauge Body Use Interior Operation"),t=i==="737-800",n=i==="A321neo",r=i==="CRH5A",a=Ut?[i,t?"Boeing":"Airbus",t?"737 NG":"A320neo",Be("\u6DA1\u6247","Turbofan"),2,Be("\u4E0B\u5355\u7FFC","Low wing"),t?"39.47 m":n?"44.51 m":"37.57 m","35.8 m",t?"5,765 km":n?"7,400 km":"6,300 km",Be("\u5355\u901A\u9053","Single aisle"),"M 0.78",Be("\u524D\u4E09\u70B9\u5F0F","Tricycle")]:si?["25T",Be("\u5BA2\u8F66","Coach"),"160 km/h",Be("\u53EF\u53D8","Variable"),"25T",Be("\u673A\u8F66\u7275\u5F15","Loco hauled"),"DC 600 V","1435 mm",Be("\u94A2\u5236","Steel"),Be("\u957F\u9014","Intercity"),Be("\u5EA7\u8F66 / \u5367\u8F66","Seat / berth"),Be("\u666E\u901F","Conventional")]:[i,Be("\u52A8\u8F66\u7EC4","EMU"),r?"200 km/h":"350 km/h","8",r?"CRH5":"CR400",r?"5M3T":"4M4T","AC 25 kV","1435 mm",r?Be("\u4E0D\u9508\u94A2","Steel"):Be("\u94DD\u5408\u91D1","Aluminium"),Be("\u57CE\u9645 / \u957F\u9014","Intercity"),Be("\u4E00\u7B49 / \u4E8C\u7B49","First / second"),Be("\u52A8\u529B\u5206\u6563","Distributed")];return"<h2>"+i+"</h2><small>"+Be(Ut?"\u53C2\u8003\u673A\u578B \xB7 \u62D6\u52A8\u65CB\u8F6C":"\u53C2\u8003\u8F66\u578B \xB7 \u62D6\u52A8\u65CB\u8F6C","Reference \xB7 Drag to rotate")+'</small><div id="holo"></div><div class="spec">'+e.split(" ").map((s,o)=>'<div style="animation-delay:'+o*.032+'s"><small>'+s+"</small>"+a[o]+"</div>").join("")+"</div>"}var so=!0;function Kc(i){_1(i),Ut=!!Re.air,si=Re.slow,$t=!0,xt=!1,ai=Gr=0,so=!0,Sh(),ao(),bt.locate()}function zr(i){Re.elapsed=Math.max(0,Math.min(Re.duration,i)),so=!0,pr=!1,Hn=hn().j,bt.locate?.(),B1()}function B1(){let{t:i,a:e,b:t,j:n,speed:r,f:a,height:s,done:o}=hn(),f=Re;function l(c,u){let d=mt(c);d&&d.textContent!==u&&(d.textContent=u)}if(l("#speed",r+" km/h \xB7 "+Be("\u63A8\u7B97","Est.")),xt){let c="<b>"+f.code+"</b><span>"+f.line(Tt)+"</span><span>"+r+" km/h</span><span>"+Ui(i)+" \xB7 "+Be("\u56DE\u653E","Replay")+"</span>";mt("#rideData").innerHTML!==c&&(mt("#rideData").innerHTML=c);return}if(mt("#seek"))if(l("#journeyTime",Ui(i)+"  \xB7  "+(o?Be("\u5DF2\u62B5\u8FBE","Arrived"):Math.round(a*100)+"%")),mt("#seek").value=f.elapsed,l("[data-a=play]",yn.paused||o?"\u25B6":"\u2161"),Ut){mt(".arc i").style.left=a*100+"%";let c=mt("#beyond");if(c){let u=f.stops[n],d=f.stops[n+1]||u,h=f.path[u[4]],g=f.path[d[4]],x=(a-u[5])/(d[5]-u[5]||1);c.hidden=!(h[1]+(g[1]-h[1])*x>37500||h[0]+(g[0]-h[0])*x<-33e3),c.textContent=Be("\u5DF2\u98DE\u51FA\u8FBD\u5B81\u89C6\u91CE\u3000\xB7\u3000","Beyond Liaoning\u3000\xB7\u3000")+e[+Tt]+" \u2192 "+t[+Tt]}l("#stats",s.toLocaleString()+" m\u3000 /\u3000 "+Math.ceil((f.duration-f.elapsed)/60)+" min"),mt(".airStops").querySelectorAll("[data-stop]").forEach((u,d)=>{let h=d===n?"here":d<n?"passed":"";u.className!==h&&(u.className=h,u.querySelector("i").textContent=d===n?"\u2708":"")})}else pr||(so&&(Hn=n),mt("#scroll").dataset.painted="")}function h5(i=!1){let e=document.createElement("dialog");e.className="library";let t="all",n=()=>{let r=Jt.filter(a=>t==="all"||t==="saved"&&Bi.has(a.code)||t==="recent"&&Zs.includes(a.code)||t===String(a.zone));t==="recent"&&r.sort((a,s)=>Zs.indexOf(a.code)-Zs.indexOf(s.code)),e.innerHTML='<button class="dismiss">\xD7</button><small>DEPARTURES\u3000 /\u3000 LIAONING</small><h2>'+Be(i?"\u5173\u4E8E\u65C5\u7A0B":"\u65C5\u7A0B\u624B\u518C",i?"About":"Journey book")+"</h2>"+(i?'<div class="source">'+Be("\u9EC4\u660F\u5F00\u573A\u56FA\u5B9A\u4E3A\u5317\u4EAC\u65F6\u95F4 18:30\u3002\u5404\u8D9F\u65C5\u7A0B\u72EC\u7ACB\u56DE\u653E\u3002\u94C1\u8DEF\u5C55\u793A 2026-12-17 \u90E8\u5206\u7AD9\u70B9\uFF0CZ \u5B57\u5934\u4E3A\u8FBD\u5B81\u9009\u6BB5\u3002\u822A\u73ED\u4E3A\u516C\u5F00\u73ED\u8868\u6837\u672C\uFF0C\u57CE\u5E02\u3001\u4F4D\u7F6E\u3001\u901F\u5EA6\u3001\u9AD8\u5EA6\u548C\u6CBF\u9014\u753B\u9762\u5747\u4E3A\u6A21\u62DF\u3002\u8F66\u578B\u4E3A\u53C2\u8003\uFF0C\u4E0D\u7528\u4E8E\u51FA\u884C\u3002","The lobby opens at 18:30 Beijing time. Independent replays use selected rail stops for 17 Dec 2026 and sample flight schedules. Z trains show regional sections. Paths, speeds, scenery and aircraft assignments are illustrative.")+"<p>\xA9 OpenStreetMap contributors \xB7 ODbL\u3000/\u3000Mapzen Terrain Tiles\u3000/\u3000Solar System Scope \xB7 CC BY 4.0</p><p>Freesound \xB7 fkunze (CC BY 4.0), mycompasstv & timsc (CC0)</p><details><summary>"+Be("\u5168\u90E8\u6765\u6E90\u4E0E\u7F72\u540D","Sources and credits")+'</summary><pre id="credits"></pre></details></div>':'<div class="tabs">'+[Be("\u5168\u90E8","All"),Be("\u6536\u85CF","Saved"),Be("\u6700\u8FD1","Recent"),...or.map(a=>a[+Tt])].map((a,s)=>'<button data-view="'+(["all","saved","recent"][s]??s-3)+'">'+a+"</button>").join("")+'</div><div class="listing">'+(r.map(a=>'<button data-trip="'+a.i+'"><b>'+a.code+"</b><span>"+a.line(Tt)+"</span><small>"+Ui(a.start)+" \u2013 "+Ui(a.start+a.duration)+"\u3000"+(Bi.has(a.code)?"\u2665":"")+"</small></button>").join("")||"<p>"+Be("\u8FD9\u91CC\u8FD8\u6CA1\u6709\u65C5\u7A0B\u3002","No journeys yet.")+"</p>")+"</div>"),i?e.querySelector("pre").textContent=Cd:e.querySelector('[data-view="'+t+'"]').className="sel"};e.onclick=r=>{let a=r.target.closest("button");a&&(a.dataset.view?(t=a.dataset.view,n()):(e.close(),a.dataset.trip&&Kc(+a.dataset.trip)))},e.onclose=()=>e.remove(),document.body.append(e),n(),e.showModal()}var kr;function ao(){xt&&bt?.updateMap&&(kr={world:bt,el:mt("#atlas")},kr.el.inert=!0,bt=null);let i=!xt&&!!kr;i&&(bt?.dispose(),bt=kr.world,kr.el.inert=!1);let e=!xt&&bt?.updateMap?kr?.el||mt("#atlas"):null;i&&(kr=null),U1?.dispose(),U1=null,document.documentElement.lang=Tt?"en":"zh-CN",document.body.className=$t?"open":xt?"ride":"";let t=[Be("\u5168\u90E8","All"),Be("\u9AD8\u94C1","High-speed"),Be("\u666E\u901F","Rail"),Be("\u98DE\u673A","Flights")],n=Re.code,r=Re.line(Tt);if(document.body.innerHTML=f5()+"<header>"+fn("home",Gn("navigation")+"<div>"+Be("\u5373\u5C06\u51FA\u53D1","Departures")+"<small>"+Be("DEPARTURES","LIAONING")+"</small></div>","logo","Home")+'<div class="filters pill">'+t.map((s,o)=>fn("f"+o,Gn(["layers","train-front","train-front","plane"][o])+s,Gr===o?"sel":"",s)).join("")+'</div><div class="tools">'+(xt?fn("switch",Gn(Ut?"train-front":"plane")+(Ut?Be("\u5217\u8F66","Train"):Be("\u98DE\u673A","Flight")),"glass shellSwitch"):"<button data-a=lobby class=toHall>"+Be("\u51FA\u53D1\u5927\u5385","Lobby")+"</button><span id=localtime></span>")+"<small>"+Be("\u56DE\u653E","REPLAY")+"</small>"+fn("lang",Gn("globe")+(Tt?"\u4E2D\u6587":"EN"),"glass",Be("\u5207\u6362\u81F3\u82F1\u6587","Switch to Chinese"))+'</div></header><footer><div class="pill">'+(xt?fn("exit",Gn("x")+Be("\u9000\u51FA\u540C\u884C","Exit Ride Along"))+"<div id=rideData>"+r+"</div>":fn("book",Gn("layers")+Be("\u65C5\u7A0B\u624B\u518C","Journeys"))+[0,10,16].map(s=>fn("pick"+s,Gn(s===16?"plane":"train-front")+Jt[s].code,$t&&Re.i===s?"sel":"")).join("")+fn("about","\u24D8","",Be("\u5173\u4E8E","About")))+"</div><small>"+(xt?"":"<span id=phase></span>")+'</small></footer><section id="panel"><canvas id="sky"></canvas><div id="head"><div><b>'+n+'</b>\u3000<small id="speed"></small><span>'+r+"</span></div>"+fn("fav",Gn("heart"),Bi.has(Re.code)?"sel":"",Be("\u6536\u85CF","Save"))+fn("home",Gn("x"),"",Be("\u5173\u95ED","Close"))+"</div><main><nav>"+[Be("\u6CBF\u9014","Route"),Be("\u56FE\u9274","Model"),Be("\u5C65\u5386","History")].map((s,o)=>fn("t"+o,Gn(["route",Ut?"plane":"train-front","history"][o])+s,o===ai?"sel":"",s)).join("")+"</nav><article>"+(ai===1?d5():ai===2?c5():u5())+"</article></main></section>",$t&&Ut&&!ai){let s=document.createElement("div");s.id="beyond",s.className="glass",s.hidden=!0,document.body.append(s)}if(window.syncRecording8=null,Zc?.(),e?(mt("#atlas").replaceWith(e),bt.updateMap(Tt,$t,Ut,Gr,si)):(bt?.dispose(),bt=xt?Ut?Od(mt("#atlas"),Tt):fh(mt("#atlas"),Tt,si,s=>{si=s}):nh(mt("#atlas"),Tt,$t,Ut,Gr,Kc,si)),$t&&(!e||i)&&bt.locate(),xt&&Ut&&bt.aboard(),xt?Rd(mt("#atlas"),Tt,bt,Ut):Qe.active&&bc(),xt){let s=Ad(mt("#atlas"),Tt,bt,Ut),o=Ud(mt("#atlas"),Tt,bt);Zc=()=>{s(),o()}}else Zc=null;if(Yc({icons:o5,attrs:{width:17,height:17,"stroke-width":1.65}}),mt("#panel").inert=!$t,$t&&ai===1&&(U1=xh(mt("#holo"),Ut)),($t||xt)&&B1(),$t&&!ai){mt("#seek").oninput=s=>zr(+s.target.value);for(let s of document.querySelectorAll("[data-stop]"))s.onclick=()=>zr(Re.stops[+s.dataset.stop][2]-Re.start),s.onkeydown=o=>{o.key==="Enter"&&s.click()}}let a=mt("#scroll");if(a){let s=null,o,f=l=>{so=!1,a.dataset.painted="",pr=!1,Hn=Math.min(Re.stops.length-1,Math.max(0,Hn+l)),clearTimeout(o),o=setTimeout(()=>Hn=Math.round(Hn),145)};a.onwheel=l=>{l.preventDefault(),f(Math.sign(l.deltaY)*Math.min(1,Math.abs(l.deltaY)*(l.deltaMode?.22:.009)))},a.onpointerdown=l=>{s=l.clientY,a.setPointerCapture(l.pointerId)},a.onpointermove=l=>{s!==null&&(f((s-l.clientY)*4.5/a.clientHeight),s=l.clientY)},a.onpointerup=l=>{s=null;let c=document.elementFromPoint(l.clientX,l.clientY)?.closest(".stop");c&&Math.abs(Si-Hn)<.08&&zr(Re.stops[+c.dataset.a.slice(1)][2]-Re.start)},a.onpointercancel=()=>s=null}document.querySelectorAll(".mover").forEach(s=>{let o=mt("#p"+s.dataset.p);s.path=o,s.len=o.getTotalLength()})}function Sh(){_h=performance.now(),pr=!0,Si=0,Hn=hn().j}document.onclick=i=>{let e=i.target.closest("button")?.dataset.a;if(e){if(e==="lobby"){g5();return}if(e==="lang")Tt=!Tt;else if(e==="switch")_1(Ut?0:16),Ut=!!Re.air,si=!1,ai=0,$t=!1,xt=!0;else if(e==="book"||e==="about"){h5(e==="about");return}else if(e.startsWith("pick")){Kc(+e.slice(4));return}else if(e==="fav"){let t=Re.code;Bi.has(t)?Bi.delete(t):Bi.add(t),gc("saves",[...Bi]),i.target.closest("button").classList.toggle("sel",Bi.has(t));return}else if(e==="play"){hn().done?(yn.paused=!1,zr(0)):yn.paused=!yn.paused,B1();return}else if(e==="rate"){yn.rate=yn.rate===1?5:yn.rate===5?20:1,i.target.textContent=yn.rate+"\xD7";return}else if(e==="highlight"){zr(Re.duration*Re.highlight);return}else if(e==="home")$t=xt=!1,Gr=0;else if(e==="ride")yn.paused=!1,hn().done&&(Re.elapsed=Re.duration*Re.highlight),$t=!1,xt=!0;else if(e==="exit")$t=!0,xt=!1;else if(e==="replay"){yn.paused=!1,zr(0);return}else if(e==="back"){zr(Re.elapsed);return}else if(e.startsWith("f"))Gr=+e[1],$t=xt=!1;else if(/^t[0-2]$/.test(e))ai=+e[1],ai||Sh();else return;ao()}};document.onkeydown=i=>{!bt||document.querySelector("dialog[open]")||hr||i.defaultPrevented||i.target.tagName==="INPUT"||(i.key==="Escape"&&(xt?document.querySelector("[data-a=exit]"):mt(".logo")).click(),$t&&!ai&&!Ut&&["ArrowUp","ArrowDown"].includes(i.key)&&(so=!1,pr=!1,Hn=Math.max(0,Math.min(Re.stops.length-1,Math.round(Hn)+(i.key==="ArrowUp"?-1:1)))))};function p5(i){let e=mt("#sky"),t=e.clientWidth,n=e.clientHeight;(e.width!==t*2||e.height!==n*2)&&(e.width=t*2,e.height=n*2);let r=e.getContext("2d");r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,t,n);for(let a=0;a<170;a++)r.fillStyle="rgba(193,229,255,"+(.23+.18*Math.sin(a*67+i))+")",r.beginPath(),r.arc(a*167.81%t,a*227.19%n,a%9?.56:1.1,0,7),r.fill();for(let a=0;a<3;a++){let s=(i+a*.27)%5.7/1.65;if(s>1)continue;r.save(),r.translate(t*(1.13-s*1.45)+a*45,n*(.05+a*.19)+s*t*.72),r.rotate(-.48),r.globalAlpha=Math.sin(Math.PI*s)*(a===1?.42:.94);let o=r.createLinearGradient(0,0,170,0);o.addColorStop(0,"white"),o.addColorStop(.24,"#8ad5ffbd"),o.addColorStop(1,"#559aff00"),r.shadowColor="#69caff",r.shadowBlur=10,r.fillStyle=o,r.beginPath(),r.moveTo(0,-1.3),r.lineTo(170,0),r.lineTo(0,1.3),r.fill(),r.fillStyle="white",r.beginPath(),r.arc(0,0,1.9,0,7),r.fill(),r.restore()}}window.addEventListener("resize",()=>{let i=mt("#scroll");i&&(i.dataset.painted="")});var ro=0,yh=0;function Jc(i){if(document.hidden||i-ro<1e3/66){requestAnimationFrame(Jc);return}let e=(i-ro)*.001,t=Math.min(.083,e);if(ro=i,xt&&Qe.active&&!bt.paused()&&(Qe.elapsed+=t,Qe.blend=Math.min(1,Qe.elapsed/300)),hr||wd(Math.min(.5,e),$t||xt,xt&&bt.paused()),($t||xt)&&i-yh>140&&(yh=i,B1(),hn().done&&xt&&!bt.paused()&&mt(".picker button:last-child")?.click()),l5||(Gi=i/1e3),!xt&&mt("#localtime")){let n=66660,r=dc(n);if(mt("#localtime").textContent!==r){mt("#localtime").textContent=r;let a=Ia(n).phase;mt("#phase").textContent=(Tt?"LIAONING\u3000 /\u3000 ":"\u8FBD\u5B81\u3000 /\u3000 ")+(Tt?["NIGHT","BLUE HOUR","SUNRISE","SUNSET","DAYLIGHT"]:["\u591C\u8272","\u84DD\u8C03\u65F6\u523B","\u6668\u5149","\u66AE\u8272","\u65E5\u5149"])[a]}}if((!hr||!bt.ready()||document.documentElement.classList.contains("landing"))&&bt.draw(xt?t:Gi),$t){p5(Gi+.34*Math.sin(Gi*.41)),U1?.draw(Gi);let n=mt("#scroll");if(n&&(pr||Math.abs(Si-Hn)>1e-4||n.dataset.painted!=="yes")){n.dataset.painted="yes";let r=hn(),a=(i-_h)/1e3,s=r.j+Math.min(1,Math.max(0,(r.f-r.a[5])/(r.b[5]-r.a[5]||1)));pr?(s=Math.min(Re.stops.length-1,Math.max(0,(a-.32)*1.68)),Si=Math.max(0,Math.min(Re.stops.length-1,s-.2*Math.sin(s*Math.PI*2))),a>.6+(Re.stops.length-1)/1.68&&(pr=!1,Hn=hn().j)):Si+=(Hn-Si)*(1-Math.exp(-t*10));let o=n.clientHeight/4.42,f=n.clientHeight*.5;mt("#rail").style.cssText="top:"+(f-Si*o)+"px;height:"+o*(Re.stops.length-1)+"px",mt("#light").style.top=f+(s-Si)*o+"px",n.querySelectorAll(".stop").forEach((l,c)=>{let u=Math.abs(c-Si),d=Math.max(0,1-u),h=l.firstChild,g=l.lastChild;l.style.top=f+(c-Si)*o+"px",h.style.transform="translate(-50%,-79%) scale("+Math.max(.38,1-u*.29)+")",h.style.opacity=Math.max(.16,1-.36*u),h.style.filter="drop-shadow(0 0 "+(4+d*10)+"px #269eff66) brightness("+(1+d*.25)+")",g.style.opacity=Math.max(.35,1-.25*u),g.firstChild.style.fontSize=(Tt?14:15)+d*(Tt?2:5)+"px";let x=Re.stops[c],m=u<.52?(c===Re.stops.length-1?Be("\u62B5\u8FBE","Arrival"):Be("\u53D1 ","Dep ")+Ui(x[3])+(c?" \xB7 "+(x[3]-x[2])/60+" min":""))+"<br>"+Math.round(x[5]*Re.km)+" km":"";g.lastChild.innerHTML!==m&&(g.lastChild.innerHTML=m)})}}requestAnimationFrame(Jc)}document.addEventListener("webglcontextlost",i=>{i.target.isConnected&&!i.target.closest("#holo")&&i.target.closest("#atlas")&&(i.preventDefault(),sessionStorage.rescue12?failure():(sessionStorage.rescue12="1",location.reload()))},!0);window.inspect12=()=>({code:Re.code,elapsed:Re.elapsed,...hn()});async function m5(){let i=!xt&&location.hash!=="#map",e=async()=>{xt||await Pc(),ao(),requestAnimationFrame(Jc),xt||(bt.draw(Gi),setTimeout(L1,200))};i?(hr=!0,hc(Tt,()=>(bt.draw(Gi),bt.ready()),()=>{hr=!1,ro=performance.now()},e)):(xt&&await Pc(),await e(),xt&&L1())}function g5(){hr||(hr=!0,$t=xt=Ut=si=!1,_1(0),Gr=0,bt?.reset||ao(),bt.reset(),ao(),bt.draw(Gi),hc(Tt,()=>(bt.draw(Gi),bt.ready()),()=>{hr=!1,ro=performance.now()}))}m5().catch(i=>{console.error(i),failure()});})();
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
