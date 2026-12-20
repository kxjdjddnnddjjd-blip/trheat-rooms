(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,P=2302,lt=2303,ut=2400,dt=2401,F=2402,ft=3200,pt=`srgb`,I=`srgb-linear`,mt=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=2e3;function yt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function St(){let e=xt(`canvas`);return e.style.display=`block`,e}var Ct={};function wt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=Tt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Et(...e){let t=e.join(` `);t in Ct||(Ct[t]=!0,L(...e))}function en(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),an=1234567,on=Math.PI/180,sn=180/Math.PI;function cn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+`-`+rn[t&255]+rn[t>>8&255]+`-`+rn[t>>16&15|64]+rn[t>>24&255]+`-`+rn[n&63|128]+rn[n>>8&255]+`-`+rn[n>>16&255]+rn[n>>24&255]+rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]).toLowerCase()}function ln(e,t,n){return Math.max(t,Math.min(n,e))}function un(e,t){return(e%t+t)%t}function dn(e,t,n){return(1-n)*e+n*t}function fn(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function pn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function mn(e,t){if(t.constructor===Float32Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function hn(e,t){if(t.constructor===Float32Array)return e;let n=pn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var gn={DEG2RAD:on,RAD2DEG:sn,generateUUID:cn,clamp:ln,euclideanModulo:un,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:dn,damp:function(e,t,n,r){return dn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(un(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(an=e);let t=an+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*on},radToDeg:function(e){return e*sn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:fn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:hn,denormalize:mn},z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ln(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vn.copy(this).projectOnVector(e),this.sub(vn)}reflect(e){return this.sub(vn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ln(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vn=new B,yn=new _n,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(bn.makeScale(e,t)),this}rotate(e){return Et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(bn.makeRotation(-e)),this}translate(e,t){return Et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(bn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bn=new V,xn=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sn=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Cn=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=wn(e.r),e.g=wn(e.g),e.b=wn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:xn,fromXYZ:Sn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function wn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var En,er=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{En===void 0&&(En=xt(`canvas`)),En.width=e.width,En.height=e.height;let t=En.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=En}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=wn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(wn(t[e]/255)*255):t[e]=wn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},tr=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(rr(r[t].image)):e.push(rr(r[t]))}else e=rr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function rr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?er.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var ir=0,ar=new B,or=class r extends nn{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=cn(),this.name=``,this.source=new nr(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ar).x}get height(){return this.source.getSize(ar).y}get depth(){return this.source.getSize(ar).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};or.DEFAULT_IMAGE=null,or.DEFAULT_MAPPING=300,or.DEFAULT_ANISOTROPY=1;var sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ln(this.x,e.x,t.x),this.y=ln(this.y,e.y,t.y),this.z=ln(this.z,e.z,t.z),this.w=ln(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ln(this.x,e,t),this.y=ln(this.y,e,t),this.z=ln(this.z,e,t),this.w=ln(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ln(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cr=class extends nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sr(0,0,e,t),this.scissorTest=!1,this.viewport=new sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new or({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},lr=class extends cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ur=class extends or{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dr=class extends or{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},fr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),i=1/pr.setFromMatrixColumn(e,1).length(),a=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hr,e,gr)}lookAt(e,t,n){let r=this.elements;return yr.subVectors(e,t),yr.lengthSq()===0&&(yr.z=1),yr.normalize(),_r.crossVectors(n,yr),_r.lengthSq()===0&&(Math.abs(n.z)===1?yr.x+=1e-4:yr.z+=1e-4,yr.normalize(),_r.crossVectors(n,yr)),_r.normalize(),vr.crossVectors(yr,_r),r[0]=_r.x,r[4]=vr.x,r[8]=yr.x,r[1]=_r.y,r[5]=vr.y,r[9]=yr.y,r[2]=_r.z,r[6]=vr.z,r[10]=yr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=pr.set(r[0],r[1],r[2]).length(),o=pr.set(r[4],r[5],r[6]).length(),s=pr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),mr.copy(this);let c=1/a,l=1/o,u=1/s;return mr.elements[0]*=c,mr.elements[1]*=c,mr.elements[2]*=c,mr.elements[4]*=l,mr.elements[5]*=l,mr.elements[6]*=l,mr.elements[8]*=u,mr.elements[9]*=u,mr.elements[10]*=u,t.setFromRotationMatrix(mr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pr=new B,mr=new fr,hr=new B(0,0,0),gr=new B(1,1,1),_r=new B,vr=new B,yr=new B,br=new fr,xr=new _n,Sr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ln(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ln(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ln(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ln(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return br.makeRotationFromQuaternion(e),this.setFromRotationMatrix(br,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xr.setFromEuler(this),this.setFromQuaternion(xr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER=`XYZ`;var Cr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},wr=0,Tr=new B,Er=new _n,ei=new fr,ti=new B,ni=new B,ri=new B,ii=new _n,ai=new B(1,0,0),oi=new B(0,1,0),si=new B(0,0,1),ci={type:`added`},li={type:`removed`},ui={type:`childadded`,child:null},di={type:`childremoved`,child:null},fi=class e extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=cn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Sr,r=new _n,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fr},normalMatrix:{value:new V}}),this.matrix=new fr,this.matrixWorld=new fr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ai,e)}rotateY(e){return this.rotateOnAxis(oi,e)}rotateZ(e){return this.rotateOnAxis(si,e)}translateOnAxis(e,t){return Tr.copy(e).applyQuaternion(this.quaternion),this.position.add(Tr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ai,e)}translateY(e){return this.translateOnAxis(oi,e)}translateZ(e){return this.translateOnAxis(si,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ti.copy(e):ti.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(ni,ti,this.up):ei.lookAt(ti,ni,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),Er.setFromRotationMatrix(ei),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,e,ri),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ni,ii,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};fi.DEFAULT_UP=new B(0,1,0),fi.DEFAULT_MATRIX_AUTO_UPDATE=!0,fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=class extends fi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},mi={type:`move`},hi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_i={h:0,s:0,l:0},vi={h:0,s:0,l:0};function yi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Cn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Cn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Cn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Cn.workingColorSpace){if(e=un(e,1),t=ln(t,0,1),n=ln(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=yi(i,r,e+1/3),this.g=yi(i,r,e),this.b=yi(i,r,e-1/3)}return Cn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=gi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wn(e.r),this.g=wn(e.g),this.b=wn(e.b),this}copyLinearToSRGB(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return Cn.workingToColorSpace(bi.copy(this),e),Math.round(ln(bi.r*255,0,255))*65536+Math.round(ln(bi.g*255,0,255))*256+Math.round(ln(bi.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Cn.workingColorSpace){Cn.workingToColorSpace(bi.copy(this),t);let n=bi.r,r=bi.g,i=bi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Cn.workingColorSpace){return Cn.workingToColorSpace(bi.copy(this),t),e.r=bi.r,e.g=bi.g,e.b=bi.b,e}getStyle(e=pt){Cn.workingToColorSpace(bi.copy(this),e);let t=bi.r,n=bi.g,r=bi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(vi);let n=dn(_i.h,vi.h,t),r=dn(_i.s,vi.s,t),i=dn(_i.l,vi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new H;H.NAMES=gi;var xi=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new H(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Si=class extends fi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=new B,wi=new B,Ti=new B,Ei=new B,ea=new B,ta=new B,na=new B,ra=new B,ia=new B,aa=new B,oa=new sr,sa=new sr,ca=new sr,la=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ci.subVectors(e,t),r.cross(Ci);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ci.subVectors(r,t),wi.subVectors(n,t),Ti.subVectors(e,t);let a=Ci.dot(Ci),o=Ci.dot(wi),s=Ci.dot(Ti),c=wi.dot(wi),l=wi.dot(Ti),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ei)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ei.x),s.addScaledVector(a,Ei.y),s.addScaledVector(o,Ei.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oa.setScalar(0),sa.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oa,i.x),a.addScaledVector(sa,i.y),a.addScaledVector(ca,i.z),a}static isFrontFacing(e,t,n,r){return Ci.subVectors(n,t),wi.subVectors(e,t),Ci.cross(wi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Ci.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ea.subVectors(r,n),ta.subVectors(i,n),ra.subVectors(e,n);let s=ea.dot(ra),c=ta.dot(ra);if(s<=0&&c<=0)return t.copy(n);ia.subVectors(e,r);let l=ea.dot(ia),u=ta.dot(ia);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ea,a);aa.subVectors(e,i);let f=ea.dot(aa),p=ta.dot(aa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ta,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return na.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(na,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ea,a).addScaledVector(ta,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ua=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fa):fa.fromBufferAttribute(r,t),fa.applyMatrix4(e.matrixWorld),this.expandByPoint(fa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fa),fa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ba),xa.subVectors(this.max,ba),ma.subVectors(e.a,ba),ha.subVectors(e.b,ba),ga.subVectors(e.c,ba),_a.subVectors(ha,ma),va.subVectors(ga,ha),ya.subVectors(ma,ga);let t=[0,-_a.z,_a.y,0,-va.z,va.y,0,-ya.z,ya.y,_a.z,0,-_a.x,va.z,0,-va.x,ya.z,0,-ya.x,-_a.y,_a.x,0,-va.y,va.x,0,-ya.y,ya.x,0];return!wa(t,ma,ha,ga,xa)||(t=[1,0,0,0,1,0,0,0,1],!wa(t,ma,ha,ga,xa))?!1:(Sa.crossVectors(_a,va),t=[Sa.x,Sa.y,Sa.z],wa(t,ma,ha,ga,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(da)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},da=[new B,new B,new B,new B,new B,new B,new B,new B],fa=new B,pa=new ua,ma=new B,ha=new B,ga=new B,_a=new B,va=new B,ya=new B,ba=new B,xa=new B,Sa=new B,Ca=new B;function wa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ca.fromArray(e,a);let o=i.x*Math.abs(Ca.x)+i.y*Math.abs(Ca.y)+i.z*Math.abs(Ca.z),s=t.dot(Ca),c=n.dot(Ca),l=r.dot(Ca);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ta=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function Ea(e){Math.abs(e)>65504&&L(`DataUtils.toHalfFloat(): Value out of range.`),e=ln(e,-65504,65504),Ta.floatView[0]=e;let t=Ta.uint32View[0],n=t>>23&511;return Ta.baseTable[n]+((t&8388607)>>Ta.shiftTable[n])}function eo(e){let t=e>>10;return Ta.uint32View[0]=Ta.mantissaTable[Ta.offsetTable[t]+(e&1023)]+Ta.exponentTable[t],Ta.floatView[0]}var to=class{static toHalfFloat(e){return Ea(e)}static fromHalfFloat(e){return eo(e)}},no=new B,ro=new z,io=0,ao=class extends nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:io++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:pn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix4(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyNormalMatrix(e),this.setXYZ(t,no.x,no.y,no.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.transformDirection(e),this.setXYZ(t,no.x,no.y,no.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?mn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.round(e*t)}},oo=class extends ao{constructor(e,t,n){super(new Uint16Array(e),t,n)}},so=class extends ao{constructor(e,t,n){super(new Uint32Array(e),t,n)}},co=class extends ao{constructor(e,t,n){super(new Float32Array(e),t,n)}},lo=new ua,uo=new B,fo=new B,po=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(uo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(fo)),this.expandByPoint(uo.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mo=0,ho=new fr,go=new fi,_o=new B,vo=new ua,yo=new ua,bo=new B,xo=class e extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mo++}),this.uuid=cn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(yt(e)?so:oo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ho.makeRotationFromQuaternion(e),this.applyMatrix4(ho),this}rotateX(e){return ho.makeRotationX(e),this.applyMatrix4(ho),this}rotateY(e){return ho.makeRotationY(e),this.applyMatrix4(ho),this}rotateZ(e){return ho.makeRotationZ(e),this.applyMatrix4(ho),this}translate(e,t,n){return ho.makeTranslation(e,t,n),this.applyMatrix4(ho),this}scale(e,t,n){return ho.makeScale(e,t,n),this.applyMatrix4(ho),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new co(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ua);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,vo.min),this.boundingBox.expandByPoint(bo),bo.addVectors(this.boundingBox.max,vo.max),this.boundingBox.expandByPoint(bo)):(this.boundingBox.expandByPoint(vo.min),this.boundingBox.expandByPoint(vo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(vo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(vo.min,yo.min),vo.expandByPoint(bo),bo.addVectors(vo.max,yo.max),vo.expandByPoint(bo)):(vo.expandByPoint(yo.min),vo.expandByPoint(yo.max))}vo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bo.fromBufferAttribute(a,t),o&&(_o.fromBufferAttribute(e,t),bo.add(_o)),r=Math.max(r,n.distanceToSquared(bo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ao(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ao(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bo.fromBufferAttribute(e,t),bo.normalize(),e.setXYZ(t,bo.x,bo.y,bo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ao(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},So=new B,Co=new B,wo=new V,To=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=So.subVectors(n,t).cross(Co.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(So),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wo.getNormalMatrix(e),r=this.coplanarPoint(So).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Eo=0,es=class extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=cn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new To().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ts=new B,ns=new B,rs=new B,is=new B,as=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ns.copy(e).add(t).multiplyScalar(.5),rs.copy(t).sub(e).normalize(),is.copy(this.origin).sub(ns);let i=e.distanceTo(t)*.5,a=-this.direction.dot(rs),o=is.dot(this.direction),s=-is.dot(rs),c=is.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ns).addScaledVector(rs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),r=ts.dot(ts)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*te);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},os=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ss=new fr,cs=new as,ls=new po,us=new B,ds=new B,fs=new B,ps=new B,ms=new B,hs=new B,gs=new B,_s=new B,vs=class extends fi{constructor(e=new xo,t=new os){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){hs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ms.fromBufferAttribute(s,e),a?hs.addScaledVector(ms,r):hs.addScaledVector(ms.sub(t),r))}t.add(hs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ls.copy(n.boundingSphere),ls.applyMatrix4(i),cs.copy(e.ray).recast(e.near),ls.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ls,us)===null||cs.origin.distanceToSquared(us)>(e.far-e.near)**2)||(ss.copy(i).invert(),cs.copy(e.ray).applyMatrix4(ss),(n.boundingBox===null||cs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=bs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=bs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=bs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=bs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ys(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;_s.copy(s),_s.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(_s);return c<n.near||c>n.far?null:{distance:c,point:_s.clone(),object:e}}function bs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ds),e.getVertexPosition(c,fs),e.getVertexPosition(l,ps);let u=ys(e,t,n,r,ds,fs,ps,gs);if(u){let e=new B;la.getBarycoord(gs,ds,fs,ps,e),i&&(u.uv=la.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=la.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=la.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};la.getNormal(ds,fs,ps,t.normal),u.face=t,u.barycoord=e}return u}var xs=class extends or{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ss=class extends ao{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cs=new fr,ws=new fr,Ts=[],Es=new ua,ec=new fr,tc=new vs,nc=new po,rc=class extends vs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ec)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ua),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),Es.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Es)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new po),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),nc.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(nc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(tc.geometry=this.geometry,tc.material=this.material,tc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nc.copy(this.boundingSphere),nc.applyMatrix4(n),e.ray.intersectsSphere(nc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Cs),ws.multiplyMatrices(n,Cs),tc.matrixWorld=ws,tc.raycast(e,Ts);for(let e=0,n=Ts.length;e<n;e++){let n=Ts[e];n.instanceId=i,n.object=this,t.push(n)}Ts.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xs(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ic=new po,ac=new z(.5,.5),oc=new B,sc=class{constructor(e=new To,t=new To,n=new To,r=new To,i=new To,a=new To){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ic.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ic.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ic)}intersectsSprite(e){return ic.center.set(0,0,0),ic.radius=.7071067811865476+ac.distanceTo(e.center),ic.applyMatrix4(e.matrixWorld),this.intersectsSphere(ic)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(oc.x=r.normal.x>0?e.max.x:e.min.x,oc.y=r.normal.y>0?e.max.y:e.min.y,oc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cc=new fr,lc=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new sc),n[e].setFromProjectionMatrix(cc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},uc=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dc=new fr,fc=new as,pc=new po,mc=new B,hc=class extends fi{constructor(e=new xo,t=new uc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pc.copy(n.boundingSphere),pc.applyMatrix4(r),pc.radius+=i,e.ray.intersectsSphere(pc)===!1)return;dc.copy(r).invert(),fc.copy(e.ray).applyMatrix4(dc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);mc.fromBufferAttribute(l,n),gc(mc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)mc.fromBufferAttribute(l,a),gc(mc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function gc(e,t,n,r,i,a,o){let s=fc.distanceSqToPoint(e);if(s<n){let n=new B;fc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _c=class extends or{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vc=class extends or{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yc=class extends or{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},bc=class extends yc{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xc=class extends or{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sc=class e extends xo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new co(c,3)),this.setAttribute(`normal`,new co(l,3)),this.setAttribute(`uv`,new co(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Cc=class e extends xo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new co(u,3)),this.setAttribute(`normal`,new co(d,3)),this.setAttribute(`uv`,new co(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wc=class e extends xo{constructor(e=[new z(0,-.5),new z(.5,0),new z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ln(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new z,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new co(a,3)),this.setAttribute(`uv`,new co(o,2)),this.setAttribute(`normal`,new co(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Tc=class e extends xo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new co(p,3)),this.setAttribute(`normal`,new co(m,3)),this.setAttribute(`uv`,new co(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ec=class e extends xo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new co(p,3)),this.setAttribute(`normal`,new co(m,3)),this.setAttribute(`uv`,new co(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function el(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(nl(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(nl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function tl(e){let t={};for(let n=0;n<e.length;n++){let r=el(e[n]);for(let e in r)t[e]=r[e]}return t}function nl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rl(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function il(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Cn.workingColorSpace}var al={clone:el,merge:tl},ol=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cl=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ol,this.fragmentShader=sl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=el(e.uniforms),this.uniformsGroups=rl(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new fr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ll=class extends cl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ul=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dl=class extends es{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fl=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pl=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ml(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function hl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var gl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},_l=class extends gl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case F:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case F:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},vl=class extends gl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},yl=class extends gl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bl=class extends gl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Cl(n,t,g,y,r);i[p]=xl(x,o,_,b,m)}return i}};function xl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Sl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Cl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=xl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Sl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var wl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ml(t,this.TimeBufferType),this.values=ml(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ml(e.times,Array),values:ml(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),hl(e.settings)&&(n.settings={inTangents:ml(e.settings.inTangents,Array),outTangents:ml(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case P:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return P;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;hl(this.settings)&&(Tl(this.settings.inTangents,e),Tl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;hl(this.settings)&&(El(this.settings.inTangents,e),El(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&bt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===P,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,hl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Tl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function El(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}wl.prototype.ValueTypeName=``,wl.prototype.TimeBufferType=Float32Array,wl.prototype.ValueBufferType=Float32Array,wl.prototype.DefaultInterpolation=ct;var eu=class extends wl{constructor(e,t,n){super(e,t,n)}};eu.prototype.ValueTypeName=`bool`,eu.prototype.ValueBufferType=Array,eu.prototype.DefaultInterpolation=st,eu.prototype.InterpolantFactoryMethodLinear=void 0,eu.prototype.InterpolantFactoryMethodSmooth=void 0;var tu=class extends wl{constructor(e,t,n,r){super(e,t,n,r)}};tu.prototype.ValueTypeName=`color`;var nu=class extends wl{constructor(e,t,n,r){super(e,t,n,r)}};nu.prototype.ValueTypeName=`number`;var ru=class extends gl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)_n.slerpFlat(i,0,a,c-o,a,c,s);return i}},iu=class extends wl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ru(this.times,this.values,this.getValueSize(),e)}};iu.prototype.ValueTypeName=`quaternion`,iu.prototype.InterpolantFactoryMethodSmooth=void 0;var au=class extends wl{constructor(e,t,n){super(e,t,n)}};au.prototype.ValueTypeName=`string`,au.prototype.ValueBufferType=Array,au.prototype.DefaultInterpolation=st,au.prototype.InterpolantFactoryMethodLinear=void 0,au.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends wl{constructor(e,t,n,r){super(e,t,n,r)}};ou.prototype.ValueTypeName=`vector`;var su={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(cu(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!cu(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function cu(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var lu=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},uu=class{constructor(e){this.manager=e===void 0?lu:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};uu.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var du=new WeakMap,fu=class extends uu{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=su.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=du.get(a);e===void 0&&(e=[],du.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xt(`img`);function s(){l(),t&&t(this);let n=du.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}du.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),su.remove(`image:${e}`);let n=du.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}du.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),su.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},pu=class extends uu{constructor(e){super(e)}load(e,t,n,r){let i=new or,a=new fu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},mu=class extends fi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hu=class extends mu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gu=new fr,_u=new B,vu=new B,yu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new fr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sc,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_u.setFromMatrixPosition(e.matrixWorld),t.position.copy(_u),vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bu=new B,xu=new _n,Su=new B,Cu=class extends fi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new fr,this.projectionMatrix=new fr,this.projectionMatrixInverse=new fr,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bu,xu,Su),Su.x===1&&Su.y===1&&Su.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bu,xu,Su.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(bu,xu,Su),Su.x===1&&Su.y===1&&Su.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bu,xu,Su.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wu=new B,Tu=new z,Eu=new z,ed=class extends Cu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(on*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sn*2*Math.atan(Math.tan(on*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wu.x,wu.y).multiplyScalar(-e/wu.z),wu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wu.x,wu.y).multiplyScalar(-e/wu.z)}getViewSize(e,t){return this.getViewBounds(e,Tu,Eu),t.subVectors(Eu,Tu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(on*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},td=class extends yu{constructor(){super(new ed(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=sn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},nd=class extends mu{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new td}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},rd=class extends yu{constructor(){super(new ed(90,1,.5,500)),this.isPointLightShadow=!0}},id=class extends mu{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new rd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ad=class extends Cu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},od=class extends yu{constructor(){super(new ad(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sd=class extends mu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new od}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},cd=class extends xo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ld=-90,ud=1,dd=class extends fi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ed(ld,ud,e,t);r.layers=this.layers,this.add(r);let i=new ed(ld,ud,e,t);i.layers=this.layers,this.add(i);let a=new ed(ld,ud,e,t);a.layers=this.layers,this.add(a);let o=new ed(ld,ud,e,t);o.layers=this.layers,this.add(o);let s=new ed(ld,ud,e,t);s.layers=this.layers,this.add(s);let c=new ed(ld,ud,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fd=class extends ed{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pd=RegExp(`[\\[\\]\\.:\\/]`,`g`),md=`[^\\[\\]\\.:\\/]`,hd=`((?:WC+[\\/:])*)`.replace(`WC`,md),gd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,md),_d=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,md),vd=RegExp(`^`+hd+`([^\\[\\]:\\/]+)?`+gd+_d+`$`),yd=[`material`,`materials`,`bones`,`map`],bd=class{constructor(e,t,n){let r=n||xd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pd,``)}static parseTrackName(e){let t=vd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);yd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xd.Composite=bd,xd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xd.prototype.GetterByBindingType=[xd.prototype._getValue_direct,xd.prototype._getValue_array,xd.prototype._getValue_arrayElement,xd.prototype._getValue_toArray],xd.prototype.SetterByBindingTypeAndVersioning=[[xd.prototype._setValue_direct,xd.prototype._setValue_direct_setNeedsUpdate,xd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xd.prototype._setValue_array,xd.prototype._setValue_array_setNeedsUpdate,xd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xd.prototype._setValue_arrayElement,xd.prototype._setValue_arrayElement_setNeedsUpdate,xd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xd.prototype._setValue_fromArray,xd.prototype._setValue_fromArray_setNeedsUpdate,xd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Sd(e,t,n,r){let i=Cd(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Cd(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function wd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Td(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Ed={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},U={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},ef={basic:{uniforms:tl([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:Ed.meshbasic_vert,fragmentShader:Ed.meshbasic_frag},lambert:{uniforms:tl([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:Ed.meshlambert_vert,fragmentShader:Ed.meshlambert_frag},phong:{uniforms:tl([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ed.meshphong_vert,fragmentShader:Ed.meshphong_frag},standard:{uniforms:tl([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ed.meshphysical_vert,fragmentShader:Ed.meshphysical_frag},toon:{uniforms:tl([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new H(0)}}]),vertexShader:Ed.meshtoon_vert,fragmentShader:Ed.meshtoon_frag},matcap:{uniforms:tl([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:Ed.meshmatcap_vert,fragmentShader:Ed.meshmatcap_frag},points:{uniforms:tl([U.points,U.fog]),vertexShader:Ed.points_vert,fragmentShader:Ed.points_frag},dashed:{uniforms:tl([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ed.linedashed_vert,fragmentShader:Ed.linedashed_frag},depth:{uniforms:tl([U.common,U.displacementmap]),vertexShader:Ed.depth_vert,fragmentShader:Ed.depth_frag},normal:{uniforms:tl([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:Ed.meshnormal_vert,fragmentShader:Ed.meshnormal_frag},sprite:{uniforms:tl([U.sprite,U.fog]),vertexShader:Ed.sprite_vert,fragmentShader:Ed.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ed.background_vert,fragmentShader:Ed.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:Ed.backgroundCube_vert,fragmentShader:Ed.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ed.cube_vert,fragmentShader:Ed.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ed.equirect_vert,fragmentShader:Ed.equirect_frag},distance:{uniforms:tl([U.common,U.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ed.distance_vert,fragmentShader:Ed.distance_frag},shadow:{uniforms:tl([U.lights,U.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:Ed.shadow_vert,fragmentShader:Ed.shadow_frag}};ef.physical={uniforms:tl([ef.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:Ed.meshphysical_vert,fragmentShader:Ed.meshphysical_frag};var tf={r:0,b:0,g:0},nf=new fr,rf=new V;rf.set(-1,0,0,0,1,0,0,0,1);function af(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(tf,il(e)),n.buffers.color.setClear(tf.r,tf.g,tf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new vs(new Sc(1,1,1),new cl({name:`BackgroundCubeMaterial`,uniforms:el(ef.backgroundCube.uniforms),vertexShader:ef.backgroundCube.vertexShader,fragmentShader:ef.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rf),l.material.toneMapped=Cn.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new vs(new Tc(2,2),new cl({name:`BackgroundMaterial`,uniforms:el(ef.background.uniforms),vertexShader:ef.background.vertexShader,fragmentShader:ef.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Cn.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function of(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function sf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cf(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function lf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new To,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var uf=class extends lr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _c(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sc(5,5,5),i=new cl({name:`CubemapFromEquirect`,uniforms:el(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new vs(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new dd(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},df=256,ff=3,pf=20,mf=256,hf=16,gf=3,_f=new B,vf=new H,yf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dd(1,10,null),this._boxMesh=new vs(new Sc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_f}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vf));let h=new dd(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(df,fn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?df:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bf(e,!1,!1),n=Math.log2(e)-ff;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ef()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sf(),this._integrationMaterial=Cf());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hf);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gf)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(mf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wf());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function bf(e,t,n){return new uf(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:I,depthBuffer:n})}function xf(e,t,n){return new cl({name:e,uniforms:t,vertexShader:Ed.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sf(){return xf(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mf}u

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
	`)}function Cf(){return xf(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hf}},`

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
	`)}function wf(){return xf(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pf}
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
	`)}function Tf(){return xf(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ef(){return xf(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ep(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new uf(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new yf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new yf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function tp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function np(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?so:oo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function rp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ip(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function ap(e,t,n){let r=new WeakMap,i=new sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new ur(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new z(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function op(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var sp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function cp(e,t,n,r,i,a){let o=new lr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new xo;u.setAttribute(`position`,new co([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new co([0,2,0,0,2,0],2));let d=new ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new vs(u,d),p=new ad(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new lr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new lr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new yc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Cn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=sp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var lp=new or,up=new yc(1,1),dp=new bc(1),fp=new ur,pp=new dr,mp=new _c,hp=[],gp=[],_p=new Float32Array(16),vp=new Float32Array(9),yp=new Float32Array(4);function bp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=hp[i];if(a===void 0&&(a=new Float32Array(i),hp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function xp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Sp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Cp(e,t){let n=gp[t];n===void 0&&(n=new Int32Array(t),gp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function wp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xp(n,t))return;e.uniform2fv(this.addr,t),Sp(n,t)}}function Ep(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xp(n,t))return;e.uniform3fv(this.addr,t),Sp(n,t)}}function em(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xp(n,t))return;e.uniform4fv(this.addr,t),Sp(n,t)}}function tm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Sp(n,t)}else{if(xp(n,r))return;yp.set(r),e.uniformMatrix2fv(this.addr,!1,yp),Sp(n,r)}}function nm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Sp(n,t)}else{if(xp(n,r))return;vp.set(r),e.uniformMatrix3fv(this.addr,!1,vp),Sp(n,r)}}function rm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(xp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Sp(n,t)}else{if(xp(n,r))return;_p.set(r),e.uniformMatrix4fv(this.addr,!1,_p),Sp(n,r)}}function im(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function am(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xp(n,t))return;e.uniform2iv(this.addr,t),Sp(n,t)}}function om(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xp(n,t))return;e.uniform3iv(this.addr,t),Sp(n,t)}}function sm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xp(n,t))return;e.uniform4iv(this.addr,t),Sp(n,t)}}function cm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function lm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xp(n,t))return;e.uniform2uiv(this.addr,t),Sp(n,t)}}function um(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xp(n,t))return;e.uniform3uiv(this.addr,t),Sp(n,t)}}function dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xp(n,t))return;e.uniform4uiv(this.addr,t),Sp(n,t)}}function fm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function pm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?fm(up):lp,n.setTexture2D(t||a,i)}function mm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||pp,i)}function hm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?fm(dp):mp,n.setTextureCube(t||a,i)}function gm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||fp,i)}function _m(e){switch(e){case 5126:return wp;case 35664:return Tp;case 35665:return Ep;case 35666:return em;case 35674:return tm;case 35675:return nm;case 35676:return rm;case 5124:case 35670:return im;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return sm;case 5125:return cm;case 36294:return lm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return gm}}function vm(e,t){e.uniform1fv(this.addr,t)}function ym(e,t){let n=bp(t,this.size,2);e.uniform2fv(this.addr,n)}function bm(e,t){let n=bp(t,this.size,3);e.uniform3fv(this.addr,n)}function xm(e,t){let n=bp(t,this.size,4);e.uniform4fv(this.addr,n)}function Sm(e,t){let n=bp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Cm(e,t){let n=bp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function wm(e,t){let n=bp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Tm(e,t){e.uniform1iv(this.addr,t)}function Em(e,t){e.uniform2iv(this.addr,t)}function eh(e,t){e.uniform3iv(this.addr,t)}function th(e,t){e.uniform4iv(this.addr,t)}function nh(e,t){e.uniform1uiv(this.addr,t)}function rh(e,t){e.uniform2uiv(this.addr,t)}function ih(e,t){e.uniform3uiv(this.addr,t)}function ah(e,t){e.uniform4uiv(this.addr,t)}function oh(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i),o;xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?fm(up):lp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function sh(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i);xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||pp,a[e])}function ch(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i),o;xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?fm(dp):mp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function lh(e,t,n){let r=this.cache,i=t.length,a=Cp(n,i);xp(r,a)||(e.uniform1iv(this.addr,a),Sp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||fp,a[e])}function uh(e){switch(e){case 5126:return vm;case 35664:return ym;case 35665:return bm;case 35666:return xm;case 35674:return Sm;case 35675:return Cm;case 35676:return wm;case 5124:case 35670:return Tm;case 35667:case 35671:return Em;case 35668:case 35672:return eh;case 35669:case 35673:return th;case 5125:return nh;case 36294:return rh;case 36295:return ih;case 36296:return ah;case 35678:case 36198:case 36298:case 36306:case 35682:return oh;case 35679:case 36299:case 36307:return sh;case 35680:case 36300:case 36308:case 36293:return ch;case 36289:case 36303:case 36311:case 36292:return lh}}var dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_m(t.type)}},fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uh(t.type)}},ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},mh=/(\w+)(\])?(\[|\.)?/g;function hh(e,t){e.seq.push(t),e.map[t.id]=t}function gh(e,t,n){let r=e.name,i=r.length;for(mh.lastIndex=0;;){let a=mh.exec(r),o=mh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){hh(n,l===void 0?new dh(s,e,t):new fh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ph(s),hh(n,e)),n=e}}}var _h=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);gh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function vh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var yh=37297,bh=0;function xh(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Sh=new V;function Ch(e){Cn._getMatrix(Sh,Cn.workingColorSpace,e);let t=`mat3( ${Sh.elements.map(e=>e.toFixed(4))} )`;switch(Cn.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function wh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+xh(e.getShaderSource(t),r)}return i}var Th={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Eh=new B;function eg(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function tg(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ng(e){return e!==``}function rg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ig(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function og(e){return e.replace(ag,sg)}function sg(e,t){let n=Ed[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return og(n)}var cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lg(e){return e.replace(cg,ug)}function ug(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function dg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var fg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},pg={302:`ENVMAP_MODE_REFRACTION`},mg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return fg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:pg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:mg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ng).join(`
`),p=eg(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ng).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ng).join(`
`)).length>0&&(g+=`
`)):(h=[dg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ng).join(`
`),g=[dg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ed.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Th[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ed.colorspace_pars_fragment,function(e,t){let n=Ch(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Cn.getLuminanceCoefficients(Eh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Eh.x.toFixed(4)}, ${Eh.y.toFixed(4)}, ${Eh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ng).join(`
`)),o=og(o),o=rg(o,n),o=ig(o,n),s=og(s),s=rg(s,n),s=ig(s,n),o=lg(o),s=lg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=vh(i,i.VERTEX_SHADER,v),x=vh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=wh(i,b,`vertex`),n=wh(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new _h(i,m),w=tg(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,yh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=bh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var gg=0,_g=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vg(e),t.set(e,n)),n}},vg=class{constructor(e){this.id=gg++,this.code=e,this.usedTimes=0}};function yg(e,t,n,r,i,a){let o=new Cr,s=new _g,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ef[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,P=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,F=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(F=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Cn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:P&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Cn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Cn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ef[t];n=al.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new hg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function bg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function xg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||xg),r.length>1&&r.sort(t||Sg),i.length>1&&i.sort(t||Sg)}}}function wg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Cg,e.set(t,[i])):n>=r.length?(i=new Cg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Tg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new H};break;case`SpotLight`:n={position:new B,direction:new B,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function Eg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var e_=0;function t_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function n_(e){let t=new Tg,n=Eg(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new fr,o=new fr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(t_);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=e_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function r_(e){let t=new n_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function i_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new r_(e),t.set(n,[a])):r>=i.length?(a=new r_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
}`,s_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],c_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],l_=new fr,u_=new B,d_=new B;function f_(e,t,n){let i=new sc,a=new z,s=new z,c=new sr,l=new fl,u=new pl,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new cl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:a_,fragmentShader:o_}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new xo;y.setAttribute(`position`,new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new vs(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new lr(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new yc(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new uf(a.x),p.map.depthTexture=new bc(a.x,m)):(p.map=new lr(a.x,a.y),p.map.depthTexture=new yc(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),u_.setFromMatrixPosition(d.matrixWorld),e.position.copy(u_),d_.copy(e.position),d_.add(s_[t]),e.up.copy(c_[t]),e.lookAt(d_),e.updateMatrixWorld(),n.makeTranslation(-u_.x,-u_.y,-u_.z),l_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(l_,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new lr(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function p_(e,t){let n=new function(){let t=!1,n=new sr,r=null,i=new sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let te=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new sr().fromArray(ne),ie=new sr().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+k-1:te);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new H(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function m_(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):xt(`canvas`)}function O(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?mt:Cn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function le(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Se(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let me={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},he={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ge={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function _e(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,me[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,me[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,me[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,he[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,he[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ge[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ve(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=de(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ye(r.start,t.width,4),c=ye(n.start,t.width,4);r.start<=o+1&&s===c&&ye(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function xe(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ve(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Cn.getPrimaries(Cn.workingColorSpace),n=t.colorSpace===``?null:Cn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=rt(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);_e(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&be(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Sd(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Sd(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=it(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=it(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n){if(t.image.length!==6)return;let r=ve(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Cn.getPrimaries(Cn.workingColorSpace),o=t.colorSpace===``?null:Cn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=rt(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h),C;if(_e(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=it(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,tt(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function we(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;nt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,tt(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,tt(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);nt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,tt(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,tt(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Te(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?pe(t.depthTexture,0):fe(t.depthTexture,0);let o=i.__webglTexture,s=tt(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Te(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Te(t.__webglFramebuffer[0],e,0):Te(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),we(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),we(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(p.maxSamples,e.samples)}function nt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Cn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ue;return e>=p.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=pe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Ce(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ee(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&nt(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=tt(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),we(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),_e(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ce(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),_e(o,r),Ce(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),_e(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Ce(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ee(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(nt(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(et.length=0,et.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&et.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,et))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function h_(e,t){return{convert:function(n,r=``){let i,a=Cn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var g_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,__=`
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

}`,v_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cl({vertexShader:g_,fragmentShader:__,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vs(new Tc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},y_=class extends nn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new v_,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new z,k=null,A=null,ee=new ed;ee.viewport=new sr;let j=new ed;j.viewport=new sr;let te=[ee,j],M=new fd,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new hi,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new lr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new yc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new lr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=sn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new wd;le.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new ed,o.layers.enable(n),o.viewport=new sr,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new xc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},b_=new fr,x_=new V;x_.set(-1,0,0,0,1,0,0,0,1);function S_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(x_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,il(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function C_(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var w_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),T_=null;function E_(){return T_===null&&(T_=new xs(w_,16,16,k,g),T_.name=`DFG_LUT`,T_.minFilter=o,T_.magFilter=o,T_.wrapS=t,T_.wrapT=t,T_.generateMipmaps=!1,T_.needsUpdate=!0),T_}var e1=class{constructor(e={}){let{canvas:t=St(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=pt;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new sr,me=new sr,he=null,ge=new H(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new sr(0,0,ve,ye),we=new sr(0,0,ve,ye),Te=!1,Ee=new sc,et=new lc,tt=!1,nt=!1,rt=new fr,it=new B,at=new sr,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let P=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,F,ft,I,mt,ht,gt,_t,yt,bt,xt,Ct,Tt,Et,tn,nn,rn,an,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),P===null){let t=`webgl2`;if((P=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),R(`WebGLRenderer: `+e.message),e}function un(){ut=new tp(P),ut.init(),sn=new h_(P,ut),dt=new cf(P,ut,e,sn),F=new p_(P,ut),dt.reversedDepthBuffer&&h&&F.buffers.depth.setReversed(!0),ae=P.createFramebuffer(),oe=P.createFramebuffer(),se=P.createFramebuffer(),ft=new ip(P),I=new bg,mt=new m_(P,ut,F,I,dt,sn,ft),ht=new ep(N),gt=new Td(P),cn=new of(P,gt),_t=new np(P,gt,ft,cn),yt=new op(P,_t,gt,cn,ft),rn=new ap(P,dt,mt),Et=new lf(I),bt=new yg(N,ht,ut,dt,cn,Et),xt=new S_(N,I),Ct=new wg,Tt=new i_(ut),nn=new af(N,ht,F,yt,x,s),tn=new f_(N,yt,dt),ln=new C_(P,ft,dt,F),an=new sf(P,ut,ft),on=new rp(P,ut,ft),ft.programs=bt.programs,N.capabilities=dt,N.extensions=ut,N.properties=I,N.renderLists=Ct,N.shadowMap=tn,N.state=F,N.info=ft}S!==1009&&(ne=new cp(S,t.width,t.height,o,r,i));let dn=new y_(N,P);this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){dn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=C.has(t)}if(e){let e=ue.texture.type,t=w.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),nn.dispose(),Ct.dispose(),Tt.dispose(),mt.dispose(),I.dispose(),ht.dispose(),yt.dispose(),_t.dispose(),cn.dispose(),ln.dispose(),bt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,_n),dn.removeEventListener(`sessionend`,vn),yn.stop()};function fn(e){e.preventDefault(),wt(`WebGLRenderer: Context Lost.`),re=!0}function pn(){wt(`WebGLRenderer: Context Restored.`),re=!1;let e=ft.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;un(),ft.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function mn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial&&bt.releaseShaderCache(e))})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=rr(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;cn.setup(i,r,s,n,c);let h,g=an;if(c!==null&&(h=gt.get(c),(g=on).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ct()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ct()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gn(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),tt===!0&&Et.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Tt.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),nt=this.localClippingEnabled,(tt=Et.init(this.clippingPlanes,nt))===!0&&Et.setGlobalState(this.clippingPlanes,t),ie!==null&&tn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let z=null;function _n(){yn.stop()}function vn(){yn.start()}let yn=new wd;yn.setAnimationLoop(function(e){z&&z(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){z=e,dn.setAnimationLoop(e),e===null?yn.stop():yn.start()},dn.addEventListener(`sessionstart`,_n),dn.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ne!==null&&(ue===null||n)&&ne.begin(N,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ue),j=Tt.get(e,M.length),j.init(t),j.state.textureUnits=mt.getTextureUnits(),M.push(j),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,vt,t.reversedDepth),nt=this.localClippingEnabled,tt=Et.init(this.clippingPlanes,nt),k=Ct.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&V(e,t,-1/0,N.sortObjects)}V(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(xe,Se),(st=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&nn.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Et.beginShadows();let i=j.state.shadowsArray;if(tn.render(i,e,t),tt===!0&&Et.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);st&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(k,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),st&&nn.render(e),bn(k,e,t)}ue!==null&&le===0&&(mt.updateMultisampleRenderTarget(ue),mt.updateRenderTargetMipmap(ue)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),cn.resetDefaultState(),de=-1,fe=null,M.pop(),M.length>0?(j=M[M.length-1],mt.setTextureUnits(j.state.textureUnits),tt===!0&&Et.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function V(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=yt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,at.z,s,t)}}else a.visible&&k.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)V(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),tt===!0&&Et.setGlobalState(N.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new lr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Cn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ge),(_e=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),st&&nn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),tt===!0&&Et.setGlobalState(N.clippingPlanes,r),Sn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=ot);let r=I.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=bt.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Et.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=_h.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e,t,n,r,i){t.isScene!==!0&&(t=ot),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Cn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=j.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;Et.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Et.numPlanes||v.numIntersection!==Et.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tn(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?er(r,t,i,s,h):En(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(T=w=C=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,mt),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,mt),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,mt),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,mt)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,mt),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,mt),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,mt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&rn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=E_()),w){if(E.setValue(P,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&ir(O,T),a&&r.fog===!0&&xt.refreshFogUniforms(O,a),xt.refreshMaterialUniforms(O,r,be,ye,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}_h.upload(P,tr(v),O,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(_h.upload(P,tr(v),O,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,S),ln.bind(n,S)}}return S}function ir(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(n!==0&&(r=ae),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function ar(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=ar(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{let e=ue===null?null:I.get(ue).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=ar(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,sn.convert(l),sn.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=ue===null?null:I.get(ue).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await en(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,oe),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,F.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Cn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Cn._getUnpackColorSpace()}},t1={sofa:{min:[-1.023,-.004,-.558],max:[1.023,.974,.462],parts:[{mat:`wood`,v:0,vc:984,i:27552,ic:2964},{mat:`fabric!`,v:39408,vc:3861,i:147516,ic:19344},{mat:`fabric`,v:224892,vc:1056,i:254460,ic:5616}],tris:9308},armchair:{min:[-.352,-.001,-.429],max:[.352,.942,.331],parts:[{mat:`wood`,v:276924,vc:792,i:299100,ic:2592},{mat:`fabric!`,v:309468,vc:2320,i:374428,ic:12168}],tris:4920},bed:{min:[-.554,0,-1.003],max:[.554,.875,1.003],parts:[{mat:`wood`,v:423100,vc:1046,i:452388,ic:3336},{mat:`fabric`,v:465732,vc:1756,i:514900,ic:9e3},{mat:`fabric!`,v:550900,vc:3034,i:635852,ic:17280}],tris:9872},wardrobe:{min:[-.62,0,-.295],max:[.62,2.34,.308],parts:[{mat:`wood`,v:704972,vc:864,i:729164,ic:2184},{mat:`chrome`,v:737900,vc:390,i:748820,ic:1080},{mat:`leather`,v:753140,vc:670,i:771900,ic:2112},{mat:`cardboard`,v:780348,vc:144,i:784380,ic:324}],tris:1900},serving:{min:[-.4,0,-.2],max:[.4,2.1,.227],parts:[{mat:`wood`,v:785676,vc:1736,i:834284,ic:3576},{mat:`chrome`,v:848588,vc:520,i:863148,ic:1440},{mat:`clear`,v:868908,vc:1721,i:917096,ic:4260},{mat:`ceramic`,v:934136,vc:2663,i:0xf643c,ic:8616},{mat:`leather`,v:0xfeadc,vc:1296,i:1079452,ic:2916},{mat:`plastic`,v:1091116,vc:672,i:1109932,ic:1008}],tris:7272},tv:{min:[-.52,-.003,-.225],max:[.52,1.513,.242],parts:[{mat:`wood`,v:1113964,vc:1008,i:1142188,ic:2964},{mat:`chrome`,v:1154044,vc:624,i:1171516,ic:1680},{mat:`plastic`,v:1178236,vc:4146,i:1294324,ic:11628},{mat:`screen`,v:1340836,vc:195,i:1346296,ic:1008},{mat:`fabric`,v:1350328,vc:3410,i:1445808,ic:19440},{mat:`leather`,v:1523568,vc:576,i:1539696,ic:1296}],tris:12672},desk:{min:[-.55,-.001,-.29],max:[.55,1.163,.292],parts:[{mat:`wood`,v:1544880,vc:1268,i:1580384,ic:3156},{mat:`chrome`,v:1593008,vc:599,i:1609780,ic:1764},{mat:`leather`,v:1616836,vc:1440,i:1657156,ic:3240},{mat:`plastic`,v:1670116,vc:763,i:1691480,ic:1212},{mat:`enamel`,v:1696328,vc:283,i:1704252,ic:1008},{mat:`lamp`,v:1708284,vc:38,i:1709348,ic:108},{mat:`notebook`,v:1709780,vc:175,i:1714680,ic:864},{mat:`cardboard`,v:1718136,vc:80,i:1720376,ic:132}],tris:3828},chair:{min:[-.202,-.001,-.28],max:[.2,.852,.211],parts:[{mat:`leather!`,v:1720904,vc:584,i:1737256,ic:2916},{mat:`wood`,v:1748920,vc:642,i:1766896,ic:2244}],tris:1720},stool:{min:[-.17,-.001,-.17],max:[.17,.45,.17],parts:[{mat:`enamel`,v:1775872,vc:1290,i:1811992,ic:3156}],tris:1052},table:{min:[-.399,-0,-.615],max:[.399,.845,.6],parts:[{mat:`enamel`,v:1824616,vc:344,i:1834248,ic:852},{mat:`wood`,v:1837656,vc:144,i:1841688,ic:324},{mat:`oilcloth!`,v:1842984,vc:2230,i:1905424,ic:12096},{mat:`ceramic`,v:1953808,vc:1087,i:1984244,ic:3228},{mat:`newspaper`,v:1997156,vc:261,i:2004464,ic:996}],tris:5832},counter:{min:[-.555,0,-.29],max:[.555,1.026,.304],parts:[{mat:`enamel`,v:2008448,vc:1220,i:2042608,ic:4200},{mat:`plastic`,v:2059408,vc:288,i:2067472,ic:648},{mat:`chrome`,v:2070064,vc:816,i:2092912,ic:2688},{mat:`linoleum`,v:2103664,vc:152,i:2107920,ic:564},{mat:`wood`,v:2110176,vc:144,i:2114208,ic:564},{mat:`clear`,v:2116464,vc:266,i:2123912,ic:1080},{mat:`ceramic`,v:2128232,vc:180,i:2133272,ic:504}],tris:3416},sink:{min:[-.3,0,-.28],max:[.3,1.089,.304],parts:[{mat:`enamel`,v:2135288,vc:1325,i:2172388,ic:5244},{mat:`plastic`,v:2193364,vc:276,i:2201092,ic:684},{mat:`chrome`,v:2203828,vc:669,i:2222560,ic:2460},{mat:`ceramic`,v:2232400,vc:504,i:2246512,ic:1800}],tris:3396},stove:{min:[-.284,0,-.311],max:[.284,1.249,.359],parts:[{mat:`enamel`,v:2253712,vc:2097,i:2312428,ic:7524},{mat:`plastic`,v:2342524,vc:1371,i:2380912,ic:4080},{mat:`chrome`,v:2397232,vc:312,i:2405968,ic:1272},{mat:`steel`,v:2411056,vc:1704,i:2458768,ic:3576}],tris:5484},fridge:{min:[-.285,0,-.29],max:[.285,1.65,.336],parts:[{mat:`enamel`,v:2473072,vc:2560,i:2544752,ic:13068},{mat:`plastic`,v:2597024,vc:1008,i:2625248,ic:2268},{mat:`chrome`,v:2634320,vc:440,i:2646640,ic:1356},{mat:`ceramic`,v:2652064,vc:152,i:2656320,ic:540}],tris:5744},cabinet:{min:[-.55,0,-.15],max:[.55,.62,.2],parts:[{mat:`enamel`,v:2658480,vc:452,i:2671136,ic:1452},{mat:`chrome`,v:2676944,vc:332,i:2686240,ic:1128}],tris:860},radiator:{min:[-.42,0,-.057],max:[.55,.665,.057],parts:[{mat:`enamel`,v:2690752,vc:4812,i:2825488,ic:15300}],tris:5100},bath:{min:[-.75,-.006,-.371],max:[.75,.926,.34],parts:[{mat:`enamel`,v:2886688,vc:1852,i:2938544,ic:9936},{mat:`steel`,v:2978288,vc:168,i:2982992,ic:432},{mat:`chrome`,v:2984720,vc:420,i:2996480,ic:1272}],tris:3880},toilet:{min:[-.195,0,-.39],max:[.288,1.6,.223],parts:[{mat:`ceramic`,v:3001568,vc:1169,i:3034300,ic:4908},{mat:`plastic`,v:3053932,vc:290,i:3062052,ic:840},{mat:`chrome`,v:3065412,vc:174,i:3070284,ic:576}],tris:2108},basin:{min:[-.28,.436,-.26],max:[.28,1.732,.232],parts:[{mat:`ceramic`,v:3072588,vc:740,i:3093308,ic:2904},{mat:`chrome`,v:3104924,vc:593,i:3121528,ic:2172},{mat:`clear`,v:3130216,vc:224,i:3136488,ic:516},{mat:`plastic`,v:3138552,vc:288,i:3146616,ic:648}],tris:2080},curtain:{min:[-.265,-.008,-.037],max:[.257,2.28,.034],parts:[{mat:`curtain!`,v:3149208,vc:714,i:3169200,ic:3240}],tris:1080},tulle:{min:[-.947,-.008,-.023],max:[.952,2.28,.024],parts:[{mat:`tulle`,v:3182160,vc:1496,i:3224048,ic:8100}],tris:2700},lampshade:{min:[-.234,-.557,-.235],max:[.235,0,.235],parts:[{mat:`enamel`,v:3256448,vc:76,i:3258576,ic:216},{mat:`plastic`,v:3259440,vc:36,i:3260448,ic:60},{mat:`shade!`,v:3260688,vc:2686,i:3335896,ic:10260},{mat:`lamp`,v:3376936,vc:91,i:3379484,ic:432}],tris:3656},bulb:{min:[-.045,-.465,-.045],max:[.045,0,.045],parts:[{mat:`plastic`,v:3381212,vc:181,i:3386280,ic:504},{mat:`lamp`,v:3388296,vc:102,i:3391152,ic:480}],tris:328},dome:{min:[-.125,-.133,-.125],max:[.125,0,.125],parts:[{mat:`steel`,v:3393072,vc:760,i:3414352,ic:1980},{mat:`lamp`,v:3422272,vc:115,i:3425492,ic:528}],tris:836},door_flat:{min:[-.013,0,-.081],max:[.82,2.01,.081],parts:[{mat:`wood`,v:3427604,vc:144,i:3431636,ic:324},{mat:`leather!`,v:3432932,vc:4278,i:3552716,ic:24480},{mat:`chrome`,v:3650636,vc:8004,i:3874748,ic:16008},{mat:`plastic`,v:3938780,vc:48,i:3940124,ic:72},{mat:`steel`,v:3940412,vc:68,i:3942316,ic:168}],tris:13684},door_wood:{min:[-.013,0,-.081],max:[.82,2.01,.081],parts:[{mat:`wood!`,v:3942988,vc:8737,i:4187624,ic:19764},{mat:`chrome`,v:4266680,vc:612,i:4283816,ic:1896},{mat:`plastic`,v:4291400,vc:48,i:4292744,ic:72},{mat:`steel`,v:4293032,vc:68,i:4294936,ic:168}],tris:7300},door_room:{min:[-.013,0,-.081],max:[.7,2.02,.081],parts:[{mat:`enamel`,v:4295608,vc:1306,i:4332176,ic:3156},{mat:`frosted`,v:4344800,vc:24,i:4345472,ic:36},{mat:`chrome`,v:4345616,vc:482,i:4359112,ic:1464},{mat:`plastic`,v:4364968,vc:48,i:4366312,ic:72},{mat:`steel`,v:4366600,vc:68,i:4368504,ic:168}],tris:1632},door_iron:{min:[-.013,0,-.127],max:[.9,2.04,.095],parts:[{mat:`green`,v:4369176,vc:4672,i:4499992,ic:9588},{mat:`steel`,v:4538344,vc:860,i:4562424,ic:2880}],tris:4156},door_roof:{min:[-.013,0,-.079],max:[.86,1.96,.079],parts:[{mat:`rust`,v:4573944,vc:1296,i:4610232,ic:2916},{mat:`steel`,v:4621896,vc:396,i:4632984,ic:1296}],tris:1404},lift:{min:[-.61,0,-.01],max:[.785,2.2,.07],parts:[{mat:`steel`,v:4638168,vc:704,i:4657880,ic:1620},{mat:`green`,v:4664360,vc:1152,i:4696616,ic:2592},{mat:`plastic`,v:4706984,vc:136,i:4710792,ic:384},{mat:`lamp`,v:4712328,vc:18,i:4712832,ic:48}],tris:1548},mailbox:{min:[-.58,0,0],max:[.58,.86,.382],parts:[{mat:`green`,v:4713024,vc:5328,i:4862208,ic:11988},{mat:`plastic`,v:4910160,vc:1752,i:4959216,ic:3924},{mat:`chrome`,v:4974912,vc:528,i:4989696,ic:1440},{mat:`newspaper`,v:4995456,vc:96,i:4998144,ic:144}],tris:5832},shield:{min:[-.34,0,0],max:[.34,1.1,.11],parts:[{mat:`steel`,v:4998720,vc:144,i:5002752,ic:324},{mat:`white`,v:5004048,vc:288,i:5012112,ic:648},{mat:`plastic`,v:5014704,vc:1224,i:5048976,ic:2700},{mat:`chrome`,v:5059776,vc:130,i:5063416,ic:360}],tris:1344},chute:{min:[-.22,0,-.22],max:[.22,2.6,.356],parts:[{mat:`asbestos`,v:5064856,vc:50,i:5066256,ic:144},{mat:`rust`,v:5066832,vc:1201,i:5100460,ic:3720},{mat:`steel`,v:5115340,vc:164,i:5119932,ic:564}],tris:1476},intercom:{min:[-.06,0,0],max:[.06,.3,.024],parts:[{mat:`steel`,v:5122188,vc:1874,i:5174660,ic:4452},{mat:`plastic`,v:5192468,vc:144,i:5196500,ic:216}],tris:1556},coats:{min:[-.505,0,-.016],max:[.533,2.018,.339],parts:[{mat:`wood`,v:5197364,vc:576,i:5213492,ic:1296},{mat:`chrome`,v:5218676,vc:480,i:5232116,ic:1200},{mat:`fabric`,v:5236916,vc:2724,i:5313188,ic:13176},{mat:`plastic`,v:5365892,vc:648,i:5384036,ic:2880},{mat:`leather`,v:5395556,vc:3741,i:5500304,ic:16272},{mat:`rubber`,v:5565392,vc:864,i:5589584,ic:1944}],tris:12256},shoebox:{min:[-.42,.05,0],max:[.42,1.85,.345],parts:[{mat:`wood`,v:5597360,vc:760,i:5618640,ic:2100},{mat:`chrome`,v:5627040,vc:350,i:5636840,ic:864},{mat:`mirror`,v:5640296,vc:144,i:5644328,ic:324},{mat:`plastic`,v:5645624,vc:1818,i:5696528,ic:6384},{mat:`ceramic`,v:5722064,vc:190,i:5727384,ic:540}],tris:3404},plant:{min:[-.198,0,-.294],max:[.347,.421,.236],parts:[{mat:`ceramic`,v:5729544,vc:294,i:5737776,ic:840},{mat:`plastic`,v:5741136,vc:732,i:5761632,ic:2520}],tris:1120},mattress:{min:[-.46,-.012,-.93],max:[.488,.25,.937],parts:[{mat:`fabric`,v:5771712,vc:4449,i:5896284,ic:23976}],tris:7992},bottle:{min:[-.037,0,-.037],max:[.037,.288,.037],parts:[{mat:`bottle`,v:5992188,vc:238,i:5998852,ic:864},{mat:`newspaper`,v:6002308,vc:34,i:6003260,ic:96}],tris:320},junkbox:{min:[-.23,0,-.321],max:[.23,.453,.281],parts:[{mat:`cardboard`,v:6003644,vc:192,i:6009020,ic:396},{mat:`plastic`,v:6010604,vc:24,i:6011276,ic:36},{mat:`leather`,v:6011420,vc:864,i:6035612,ic:1944}],tris:792},ladder:{min:[-.218,-.004,-.016],max:[.218,1.68,.329],parts:[{mat:`wood`,v:6043388,vc:1152,i:6075644,ic:2592}],tris:864},debris:{min:[-.572,-.025,-.551],max:[.578,.116,.546],parts:[{mat:`concrete`,v:6086012,vc:1824,i:6137084,ic:2508},{mat:`white`,v:6147116,vc:2592,i:6219692,ic:3564},{mat:`wood`,v:6233948,vc:268,i:6241452,ic:396},{mat:`newspaper`,v:6243036,vc:726,i:6263364,ic:3600}],tris:3356}},n1={car:{min:[-.925,-.004,-2.125],max:[.925,1.425,2.136],parts:[{mat:`carpaint!`,v:0,vc:4481,i:125468,ic:20808},{mat:`plastic`,v:208700,vc:4581,i:336968,ic:12300},{mat:`chrome`,v:386168,vc:3684,i:489320,ic:10464},{mat:`carglass`,v:531176,vc:408,i:542600,ic:1896},{mat:`mirror`,v:550184,vc:288,i:558248,ic:648},{mat:`rubber`,v:560840,vc:6942,i:755216,ic:16728},{mat:`leather`,v:822128,vc:1992,i:877904,ic:9180},{mat:`headlight`,v:914624,vc:336,i:924032,ic:1440},{mat:`taillight`,v:929792,vc:888,i:954656,ic:3384},{mat:`plate`,v:968192,vc:8,i:968416,ic:12},{mat:`steel`,v:968464,vc:2026,i:0xfa4a8,ic:7308}],tris:28056},mycar:{min:[-.925,-.004,-2.125],max:[.925,1.425,2.136],parts:[{mat:`carpaint!`,v:1054424,vc:4481,i:1179892,ic:20808},{mat:`plastic`,v:1263124,vc:5374,i:1413596,ic:14736},{mat:`chrome`,v:1472540,vc:4428,i:1596524,ic:12324},{mat:`clear`,v:1645820,vc:408,i:1657244,ic:1896},{mat:`mirror`,v:1664828,vc:312,i:1673564,ic:684},{mat:`rubber`,v:1676300,vc:7086,i:1874708,ic:17052},{mat:`leather`,v:1942916,vc:2803,i:2021400,ic:12948},{mat:`plain`,v:2073192,vc:648,i:2091336,ic:972},{mat:`taillight`,v:2095224,vc:960,i:2122104,ic:3492},{mat:`fabric`,v:2136072,vc:81,i:2138340,ic:384},{mat:`headlight`,v:2139876,vc:336,i:2149284,ic:1440},{mat:`plate`,v:2155044,vc:8,i:2155268,ic:12},{mat:`steel`,v:2155316,vc:2026,i:2212044,ic:7308}],tris:31352},tree1:{min:[-3.482,-.164,-3.853],max:[4.491,11.182,4.584],parts:[{mat:`bark`,v:2241276,vc:3336,i:2334684,ic:8634},{mat:`lime`,v:2369220,vc:48,i:2370564,ic:198},{mat:`twig`,v:2371356,vc:1300,i:2407756,ic:1950}],tris:3594},tree2:{min:[-4.119,-.178,-3.009],max:[3.608,9.227,4.099],parts:[{mat:`bark`,v:2415556,vc:3072,i:2501572,ic:7986},{mat:`lime`,v:2533516,vc:48,i:2534860,ic:198},{mat:`twig`,v:2535652,vc:1192,i:2569028,ic:1788}],tris:3324},tree3:{min:[-3.618,-.181,-2.668],max:[3.972,13.149,4.002],parts:[{mat:`bark`,v:2576180,vc:3864,i:2684372,ic:9930},{mat:`lime`,v:2724092,vc:48,i:2725436,ic:198},{mat:`twig`,v:2726228,vc:1516,i:2768676,ic:2274}],tris:4134},birch1:{min:[-3.383,-.183,-3.579],max:[5.709,11.142,6.466],parts:[{mat:`birch`,v:2777772,vc:3444,i:2874204,ic:8922},{mat:`twigb`,v:2909892,vc:1292,i:2946068,ic:1938}],tris:3620},birch2:{min:[-3.683,-.152,-3.199],max:[3.786,9.382,3.417],parts:[{mat:`birch`,v:2953820,vc:2976,i:3037148,ic:7770},{mat:`twigb`,v:3068228,vc:1108,i:3099252,ic:1662}],tris:3144},cherry:{min:[-1.595,-.167,-2.143],max:[2.34,5.125,2.044],parts:[{mat:`bark`,v:3105900,vc:2274,i:3169572,ic:6042},{mat:`lime`,v:3193740,vc:60,i:3195420,ic:264},{mat:`bloom`,v:3196476,vc:832,i:3219772,ic:1248}],tris:2518},shrub:{min:[-1.035,-.24,-1.061],max:[.939,1.915,1.031],parts:[{mat:`bark`,v:3224764,vc:336,i:3234172,ic:672},{mat:`twig`,v:3236860,vc:168,i:3241564,ic:252}],tris:308},lilac:{min:[-1.947,-.352,-2.029],max:[1.665,3.346,1.891],parts:[{mat:`bark`,v:3242572,vc:480,i:3256012,ic:960},{mat:`lilac`,v:3259852,vc:240,i:3266572,ic:360}],tris:440},flowerbed:{min:[-.253,.17,-.26],max:[.253,.528,.26],parts:[{mat:`plain`,v:3268012,vc:60,i:3269692,ic:252},{mat:`plastic`,v:3270700,vc:1560,i:3314380,ic:4680}],tris:1644},bench:{min:[-.863,0,-.313],max:[.863,.872,.212],parts:[{mat:`concrete`,v:3333100,vc:328,i:3342284,ic:1128},{mat:`steel`,v:3346796,vc:288,i:3354860,ic:648},{mat:`plank`,v:3357452,vc:980,i:3384892,ic:3384}],tris:1720},urn:{min:[-.202,0,-.185],max:[.202,.541,.185],parts:[{mat:`rust`,v:3398428,vc:209,i:3404280,ic:648},{mat:`steel`,v:3406872,vc:200,i:3412472,ic:648},{mat:`plastic`,v:3415064,vc:192,i:3420440,ic:840},{mat:`newspaper`,v:3423800,vc:144,i:3427832,ic:630}],tris:922},lamppost:{min:[-.65,-.1,-2.083],max:[.65,8.857,.155],parts:[{mat:`concrete`,v:3430352,vc:63,i:3432116,ic:204},{mat:`steel`,v:3432932,vc:863,i:3457096,ic:3360},{mat:`rust`,v:3470536,vc:120,i:3473896,ic:504},{mat:`ceramic`,v:3475912,vc:429,i:3487924,ic:1296},{mat:`lamp`,v:3493108,vc:376,i:3503636,ic:1764}],tris:2376},bin:{min:[-.681,.002,-.496],max:[.681,1.245,.497],parts:[{mat:`green!`,v:3510692,vc:1724,i:3558964,ic:5340},{mat:`steel`,v:3580324,vc:912,i:3605860,ic:2424},{mat:`rubber`,v:3615556,vc:360,i:3625636,ic:1008},{mat:`plastic`,v:3629668,vc:5059,i:3771320,ic:18648}],tris:9140},bags:{min:[-.519,-.011,-.55],max:[.643,.494,.552],parts:[{mat:`plastic`,v:3845912,vc:2906,i:3927280,ic:10656},{mat:`cardboard`,v:3969904,vc:144,i:3973936,ic:324}],tris:3660},ac:{min:[-.37,-.22,-.013],max:[.454,.53,.36],parts:[{mat:`steel`,v:3975232,vc:272,i:3982848,ic:600},{mat:`enamel`,v:3985248,vc:216,i:3991296,ic:900},{mat:`plastic`,v:3994896,vc:1194,i:4028328,ic:3168}],tris:1556},dish:{min:[-.334,-.06,0],max:[.334,.533,.603],parts:[{mat:`steel`,v:4041e3,vc:323,i:4050044,ic:888},{mat:`enamel`,v:4053596,vc:261,i:4060904,ic:1176},{mat:`plastic`,v:4065608,vc:42,i:4066784,ic:108}],tris:724},antenna:{min:[-1.039,-.001,-1.292],max:[1.2,3.1,.787],parts:[{mat:`steel`,v:4067216,vc:442,i:4079592,ic:738}],tris:246},laundry:{min:[-1.35,-.927,-.04],max:[1.35,.002,.27],parts:[{mat:`plastic`,v:4082544,vc:208,i:4088368,ic:576},{mat:`fabric`,v:4090672,vc:848,i:4114416,ic:3888},{mat:`wood`,v:4129968,vc:1152,i:4162224,ic:1584}],tris:2016},bike:{min:[-.289,0,-.83],max:[.289,1.011,.85],parts:[{mat:`rubber`,v:4168560,vc:1240,i:4203280,ic:3336},{mat:`chrome`,v:4216624,vc:1322,i:4253640,ic:3156},{mat:`steel`,v:4266264,vc:206,i:4272032,ic:564},{mat:`carpaint`,v:4274288,vc:238,i:4280952,ic:588},{mat:`leather`,v:4283304,vc:286,i:4291312,ic:1296}],tris:2980},balconyjunk:{min:[-.65,-.394,-.298],max:[.662,1.945,.213],parts:[{mat:`plank`,v:4296496,vc:1296,i:4332784,ic:2916},{mat:`clear`,v:4344448,vc:546,i:4359736,ic:2160},{mat:`ceramic`,v:4368376,vc:396,i:4379464,ic:1080},{mat:`chrome`,v:4383784,vc:368,i:4394088,ic:804}],tris:2320},swing:{min:[-2.1,-.013,-1.031],max:[2.1,2.389,1.031],parts:[{mat:`oldpaint`,v:4397304,vc:286,i:4405312,ic:732},{mat:`steel`,v:4408240,vc:340,i:4417760,ic:672},{mat:`plank`,v:4420448,vc:948,i:4446992,ic:3384}],tris:1596},slide:{min:[-.311,-.009,-1.721],max:[.311,2.673,2.953],parts:[{mat:`oldpaint`,v:4460528,vc:600,i:4477328,ic:2364},{mat:`steel`,v:4486784,vc:756,i:4507952,ic:2904},{mat:`plank`,v:4519568,vc:144,i:4523600,ic:324}],tris:1864},mushroom:{min:[-1.45,0,-1.4],max:[1.45,2.61,1.4],parts:[{mat:`plank`,v:4524896,vc:912,i:4550432,ic:3384},{mat:`plain`,v:4563968,vc:225,i:4570268,ic:1176},{mat:`oldpaint`,v:4574972,vc:1440,i:4615292,ic:6516}],tris:3692},climber:{min:[-.63,0,-1.83],max:[.63,2.229,1.83],parts:[{mat:`oldpaint`,v:4641356,vc:304,i:4649868,ic:1416},{mat:`steel`,v:4655532,vc:578,i:4671716,ic:1428}],tris:948},rugbar:{min:[-1.35,-.01,-.078],max:[1.35,1.949,.62],parts:[{mat:`oldpaint`,v:4677428,vc:202,i:4683084,ic:516},{mat:`rug`,v:4685148,vc:2050,i:4742548,ic:11520}],tris:4012},tyre:{min:[-.375,0,-.097],max:[.375,.375,.097],parts:[{mat:`oldpaint!`,v:4788628,vc:750,i:4809628,ic:4032}],tris:1344},garage:{min:[-1.675,0,-.075],max:[1.675,2.3,.06],parts:[{mat:`rust!`,v:4825756,vc:2448,i:4894300,ic:5508},{mat:`steel`,v:4916332,vc:428,i:4928316,ic:1224},{mat:`chrome`,v:4933212,vc:156,i:4937580,ic:420}],tris:2384}},r1={fridge_body:{min:[-.285,0,-.292],max:[.285,1.65,.21],parts:[{mat:`enamel`,v:0,vc:1408,i:39424,ic:5052},{mat:`plastic`,v:59632,vc:786,i:81640,ic:1920},{mat:`chrome`,v:89320,vc:1026,i:118048,ic:1656},{mat:`clear`,v:124672,vc:277,i:132428,ic:864},{mat:`plain`,v:135884,vc:1088,i:166348,ic:4932},{mat:`steel`,v:186076,vc:114,i:189268,ic:324},{mat:`ceramic`,v:190564,vc:152,i:194820,ic:540}],tris:5096},fridge_door:{min:[.002,0,-.101],max:[.567,1.24,.111],parts:[{mat:`enamel`,v:196980,vc:1168,i:229684,ic:6084},{mat:`plastic`,v:254020,vc:1906,i:307388,ic:4308},{mat:`chrome`,v:324620,vc:296,i:332908,ic:1032},{mat:`plain`,v:337036,vc:1176,i:369964,ic:5184},{mat:`ceramic`,v:390700,vc:136,i:394508,ic:480}],tris:5696},sandwich0:{min:[-.075,-.001,-.058],max:[.075,.026,.052],parts:[{mat:`plain`,v:396428,vc:752,i:417484,ic:3144},{mat:`plastic`,v:430060,vc:1696,i:477548,ic:5316}],tris:2820},sandwich1:{min:[-.075,-.001,-.058],max:[.044,.023,.052],parts:[{mat:`plain`,v:498812,vc:1148,i:530956,ic:4008},{mat:`plastic`,v:546988,vc:1450,i:587588,ic:4500}],tris:2836},sandwich2:{min:[-.075,-.001,-.058],max:[.009,.022,.054],parts:[{mat:`plain`,v:605588,vc:1154,i:637900,ic:4056},{mat:`plastic`,v:654124,vc:1024,i:682796,ic:3300}],tris:2452},sandwich3:{min:[-.075,-.001,-.06],max:[-.024,.019,.055],parts:[{mat:`plain`,v:695996,vc:1235,i:730576,ic:3960},{mat:`plastic`,v:746416,vc:616,i:763664,ic:1980}],tris:1980},food:{min:[-.078,-.004,-.054],max:[.097,.064,.137],parts:[{mat:`leather`,v:771584,vc:168,i:776288,ic:600},{mat:`plastic`,v:778688,vc:42,i:779864,ic:120},{mat:`plain`,v:780344,vc:506,i:794512,ic:2304}],tris:1008},choco:{min:[-.092,-.001,-.026],max:[.092,.022,.026],parts:[{mat:`plastic`,v:803728,vc:884,i:828480,ic:3564},{mat:`chrome`,v:842736,vc:1344,i:880368,ic:1848}],tris:1804},water:{min:[-.039,0,-.039],max:[.039,.27,.039],parts:[{mat:`clear`,v:887760,vc:451,i:900388,ic:1800},{mat:`plastic`,v:907588,vc:248,i:914532,ic:612}],tris:804},remote:{min:[-.029,0,-.088],max:[.029,.023,.085],parts:[{mat:`plastic`,v:916980,vc:504,i:931092,ic:1548},{mat:`rubber`,v:937284,vc:3024,i:0xf9804,ic:6804},{mat:`clear`,v:1049172,vc:24,i:1049844,ic:36}],tris:2796},backpack:{min:[-.207,-.006,-.181],max:[.206,.538,.175],parts:[{mat:`fabric`,v:1049988,vc:4148,i:1166132,ic:20100},{mat:`leather`,v:1246532,vc:426,i:1258460,ic:1212},{mat:`chrome`,v:1263308,vc:288,i:1271372,ic:648}],tris:7320},respirator:{min:[-.104,.005,-.139],max:[.104,.112,.094],parts:[{mat:`rubber`,v:1273964,vc:630,i:1291604,ic:3360},{mat:`plastic`,v:1305044,vc:764,i:1326436,ic:2340},{mat:`fabric`,v:1335796,vc:312,i:1344532,ic:840}],tris:2180},torch:{min:[-.027,-0,-.095],max:[.027,.055,.087],parts:[{mat:`chrome`,v:1347892,vc:275,i:1355592,ic:1008},{mat:`plastic`,v:1359624,vc:998,i:1387568,ic:2004},{mat:`clear`,v:1395584,vc:42,i:1396760,ic:120}],tris:1044},bandage:{min:[-.059,-.001,-.043],max:[.068,.098,.09],parts:[{mat:`fabric`,v:1397240,vc:504,i:1411352,ic:1800},{mat:`cardboard`,v:1418552,vc:144,i:1422584,ic:324},{mat:`plastic`,v:1423880,vc:48,i:1425224,ic:72}],tris:732},stream:{min:[-.006,-.2,-.006],max:[.006,0,.006],parts:[{mat:`clear`,v:1425512,vc:44,i:1426744,ic:180}],tris:60}},i1={bus:{min:[-1.29,.005,-4.93],max:[1.29,2.92,4.93],parts:[{mat:`carpaint`,v:0,vc:5688,i:159264,ic:14172},{mat:`carglass`,v:215952,vc:720,i:236112,ic:1296},{mat:`rubber`,v:241296,vc:1376,i:279824,ic:4656},{mat:`steel`,v:298448,vc:608,i:315472,ic:1728},{mat:`taillight`,v:322384,vc:288,i:330448,ic:648},{mat:`headlight`,v:333040,vc:288,i:341104,ic:648},{mat:`plastic`,v:343696,vc:144,i:347728,ic:324},{mat:`leather`,v:349024,vc:2016,i:405472,ic:4536}],tris:9336},stop:{min:[-2.3,0,-1.05],max:[2.3,2.56,1.25],parts:[{mat:`plaster`,v:423616,vc:288,i:431680,ic:648},{mat:`mosaic`,v:434272,vc:144,i:438304,ic:324},{mat:`concrete`,v:439600,vc:576,i:455728,ic:1296},{mat:`plank`,v:460912,vc:144,i:464944,ic:324}],tris:864},kiosk:{min:[-1.375,0,-1.025],max:[1.375,2.52,1.15],parts:[{mat:`oldpaint`,v:466240,vc:1728,i:514624,ic:3888},{mat:`rust`,v:530176,vc:144,i:534208,ic:324},{mat:`carglass`,v:535504,vc:72,i:537520,ic:108},{mat:`plain`,v:537952,vc:72,i:539968,ic:108},{mat:`newspaper`,v:540400,vc:144,i:544432,ic:216}],tris:1548},barrier:{min:[-1.02,-.02,-.252],max:[1.02,1.102,.252],parts:[{mat:`paint`,v:545296,vc:834,i:568648,ic:1596}],tris:532},monument:{min:[-2.2,0,-2.2],max:[2.2,8.549,2.2],parts:[{mat:`concrete`,v:575032,vc:556,i:590600,ic:1296},{mat:`steel`,v:595784,vc:1984,i:651336,ic:9108}],tris:3468},fountain:{min:[-3.85,0,-3.85],max:[3.85,1.72,3.85],parts:[{mat:`concrete`,v:687768,vc:717,i:707844,ic:2376}],tris:792},crate:{min:[-.391,0,-.31],max:[.391,.64,.31],parts:[{mat:`wood`,v:717348,vc:2528,i:788132,ic:4068}],tris:1356},rack:{min:[-.895,0,-.2],max:[.895,1.8,.2],parts:[{mat:`paint`,v:804404,vc:1032,i:833300,ic:2304},{mat:`clear`,v:842516,vc:2109,i:901568,ic:6048},{mat:`plain`,v:925760,vc:1494,i:967592,ic:5076},{mat:`plastic`,v:987896,vc:624,i:0xf5738,ic:1728},{mat:`cardboard`,v:0xf7238,vc:480,i:0xfa6b8,ic:660},{mat:`bottle`,v:0xfb108,vc:1040,i:1057480,ic:3600}],tris:6472},rack2:{min:[-.895,0,-.35],max:[.895,1.8,.35],parts:[{mat:`paint`,v:1071880,vc:1032,i:1100776,ic:2304},{mat:`plastic`,v:1109992,vc:2262,i:1173328,ic:6264},{mat:`clear`,v:1198384,vc:2568,i:1270288,ic:7776},{mat:`cardboard`,v:1301392,vc:1632,i:1347088,ic:2244},{mat:`plain`,v:1356064,vc:2178,i:1417048,ic:7776},{mat:`bottle`,v:1448152,vc:728,i:1468536,ic:2520}],tris:9628},till:{min:[-.93,0,-.33],max:[.93,1.26,.33],parts:[{mat:`enamel`,v:1478616,vc:288,i:1486680,ic:648},{mat:`linoleum`,v:1489272,vc:144,i:1493304,ic:324},{mat:`plastic`,v:1494600,vc:2357,i:1560596,ic:4092},{mat:`steel`,v:1576964,vc:105,i:1579904,ic:360}],tris:1808},cart:{min:[-.266,0,-.475],max:[.267,1.015,.444],parts:[{mat:`chrome`,v:1581344,vc:1012,i:1609680,ic:1872},{mat:`rubber`,v:1617168,vc:504,i:1631280,ic:1152},{mat:`plastic`,v:1635888,vc:34,i:1636840,ic:84}],tris:1036},mannequin:{min:[-.319,0,-.2],max:[.319,1.801,.2],parts:[{mat:`chrome`,v:1637176,vc:126,i:1640704,ic:360},{mat:`plastic`,v:1642144,vc:413,i:1653708,ic:1728},{mat:`fabric`,v:1660620,vc:401,i:1671848,ic:1608}],tris:1232},clothes:{min:[-.716,.006,-.221],max:[.716,1.516,.221],parts:[{mat:`chrome`,v:1678280,vc:188,i:1683544,ic:516},{mat:`fabric`,v:1685608,vc:3440,i:1781928,ic:15552}],tris:5356},mallbench:{min:[-.8,0,-.24],max:[.8,.43,.24],parts:[{mat:`wood`,v:1844136,vc:720,i:1864296,ic:1620},{mat:`concrete`,v:1870776,vc:288,i:1878840,ic:648}],tris:756},planter:{min:[-.594,0,-.794],max:[.671,1.453,.625],parts:[{mat:`concrete`,v:1881432,vc:275,i:1889132,ic:864},{mat:`bark`,v:1892588,vc:1760,i:1941868,ic:4356},{mat:`plain`,v:1959292,vc:1584,i:2003644,ic:4752}],tris:3324},cafetable:{min:[-.405,0,-.405],max:[.405,.75,.405],parts:[{mat:`chrome`,v:2022652,vc:210,i:2028532,ic:600},{mat:`wood`,v:2030932,vc:203,i:2036616,ic:672}],tris:424},plasticchair:{min:[-.22,-.002,-.28],max:[.22,.929,.211],parts:[{mat:`plastic`,v:2039304,vc:390,i:2050224,ic:2016},{mat:`chrome`,v:2058288,vc:136,i:2062096,ic:336}],tris:784},hospbed:{min:[-.481,0,-1.043],max:[.481,1.017,1.043],parts:[{mat:`paint`,v:2063440,vc:1020,i:2092e3,ic:2832},{mat:`rubber`,v:2103328,vc:264,i:2110720,ic:1200},{mat:`fabric`,v:2115520,vc:2367,i:2181796,ic:12324}],tris:5452},gurney:{min:[-.321,.002,-.951],max:[.321,1.031,.951],parts:[{mat:`leather`,v:2231092,vc:592,i:2247668,ic:2916},{mat:`chrome`,v:2259332,vc:608,i:2276356,ic:1788},{mat:`rubber`,v:2283508,vc:584,i:2299860,ic:1344}],tris:2016},drip:{min:[-.233,.039,-.27],max:[.282,1.946,.27],parts:[{mat:`chrome`,v:2305236,vc:310,i:2313916,ic:624},{mat:`clear`,v:2316412,vc:280,i:2324252,ic:768}],tris:464},wheelchair:{min:[-.305,-.005,-.405],max:[.305,1.01,.54],parts:[{mat:`leather`,v:2327324,vc:767,i:2348800,ic:3528},{mat:`rubber`,v:2362912,vc:836,i:2386320,ic:3936},{mat:`chrome`,v:2402064,vc:832,i:2425360,ic:2736},{mat:`steel`,v:2436304,vc:288,i:2444368,ic:648}],tris:3616},medcab:{min:[-.41,0,-.2],max:[.41,1.79,.2],parts:[{mat:`paint`,v:2446960,vc:720,i:2467120,ic:1620},{mat:`clear`,v:2473600,vc:1177,i:2506556,ic:3096},{mat:`cardboard`,v:2518940,vc:960,i:2545820,ic:1320},{mat:`plain`,v:2551100,vc:330,i:2560340,ic:900},{mat:`bottle`,v:2563940,vc:312,i:2572676,ic:1080}],tris:2672},seats:{min:[-1.114,-.002,-.273],max:[1.114,.916,.23],parts:[{mat:`wood`,v:2576996,vc:1240,i:2611716,ic:4512},{mat:`steel`,v:2629764,vc:528,i:2644548,ic:1944}],tris:2152},post:{min:[-1.25,0,-.4],max:[1.25,1.16,.38],parts:[{mat:`wood`,v:2652324,vc:720,i:2672484,ic:1620},{mat:`cardboard`,v:2678964,vc:624,i:2696436,ic:984},{mat:`plain`,v:2700372,vc:144,i:2704404,ic:324},{mat:`enamel`,v:2705700,vc:311,i:2714408,ic:1224},{mat:`chrome`,v:2719304,vc:79,i:2721516,ic:324}],tris:1492},jars:{min:[-.8,0,-.19],max:[.8,1.75,.19],parts:[{mat:`wood`,v:2722812,vc:928,i:2748796,ic:1824},{mat:`clear`,v:2756092,vc:3336,i:2849500,ic:8640},{mat:`plain`,v:2884060,vc:1584,i:2928412,ic:4320},{mat:`steel`,v:2945692,vc:1248,i:2980636,ic:3456}],tris:6080},valves:{min:[-1.5,.406,.048],max:[1.5,1.294,.311],parts:[{mat:`rust`,v:2994460,vc:1446,i:3034948,ic:3312},{mat:`steel`,v:3048196,vc:102,i:3051052,ic:252},{mat:`paint`,v:3052060,vc:855,i:3076e3,ic:2952},{mat:`plastic`,v:3087808,vc:133,i:3091532,ic:432}],tris:2316},bunk:{min:[-1.005,0,-.385],max:[1.005,1.75,.385],parts:[{mat:`wood`,v:3093260,vc:1456,i:3134028,ic:2616},{mat:`fabric`,v:3144492,vc:474,i:3157764,ic:2304}],tris:1640},gasmask:{min:[-.085,-.017,-.071],max:[.249,.2,.27],parts:[{mat:`rubber`,v:3166980,vc:751,i:3188008,ic:3624},{mat:`chrome`,v:3202504,vc:190,i:3207824,ic:648},{mat:`carglass`,v:3210416,vc:68,i:3212320,ic:192},{mat:`paint`,v:3213088,vc:114,i:3216280,ic:324}],tris:1596}},a1={old_body:{min:[-.213,0,-.161],max:[.314,1.534,.258],parts:[{mat:`fabric`,v:0,vc:2530,i:70840,ic:12912},{mat:`leather`,v:122488,vc:714,i:142480,ic:3840},{mat:`rubber`,v:157840,vc:288,i:165904,ic:648},{mat:`plastic`,v:168496,vc:270,i:176056,ic:1200},{mat:`plain`,v:180856,vc:281,i:188724,ic:612}],tris:6404},old_head:{min:[-.117,-.035,-.114],max:[.117,.293,.15],parts:[{mat:`plain`,v:191172,vc:2531,i:262040,ic:12216},{mat:`ceramic`,v:310904,vc:344,i:320536,ic:1464},{mat:`plastic`,v:326392,vc:44,i:327624,ic:120},{mat:`fabric`,v:328104,vc:1656,i:374472,ic:7320}],tris:7040},old_arm:{min:[-.116,-.663,-.062],max:[.074,.038,.123],parts:[{mat:`fabric`,v:403752,vc:338,i:413216,ic:1764},{mat:`plain`,v:420272,vc:281,i:428140,ic:612}],tris:792},guard_body:{min:[-.302,0,-.154],max:[.393,1.5,.302],parts:[{mat:`rubber`,v:430588,vc:3100,i:517388,ic:14760},{mat:`plastic`,v:576428,vc:270,i:583988,ic:1200},{mat:`leather`,v:588788,vc:255,i:595928,ic:1152},{mat:`chrome`,v:600536,vc:144,i:604568,ic:324},{mat:`fabric`,v:605864,vc:194,i:611296,ic:660},{mat:`steel`,v:613936,vc:376,i:624464,ic:936},{mat:`wood`,v:628208,vc:416,i:639856,ic:1248}],tris:6760},guard_head:{min:[-.15,-.035,-.154],max:[.15,.312,.2],parts:[{mat:`plain`,v:644848,vc:2531,i:715716,ic:12216},{mat:`ceramic`,v:764580,vc:344,i:774212,ic:1464},{mat:`plastic`,v:780068,vc:44,i:781300,ic:120},{mat:`fabric`,v:781780,vc:96,i:784468,ic:192},{mat:`rubber`,v:785236,vc:2065,i:843056,ic:10752},{mat:`chrome`,v:886064,vc:252,i:893120,ic:720},{mat:`carglass`,v:896e3,vc:114,i:899192,ic:432},{mat:`paint`,v:900920,vc:506,i:915088,ic:1452}],tris:9116},guard_arm:{min:[-.125,-.663,-.066],max:[.074,.042,.123],parts:[{mat:`rubber`,v:920896,vc:625,i:938396,ic:2376}],tris:792},nurse_body:{min:[-.185,0,-.141],max:[.285,1.455,.306],parts:[{mat:`fabric`,v:947900,vc:1813,i:998664,ic:9660},{mat:`leather`,v:0xfd3f8,vc:714,i:1057296,ic:3840},{mat:`rubber`,v:1072656,vc:288,i:1080720,ic:648},{mat:`plastic`,v:1083312,vc:270,i:1090872,ic:1200},{mat:`plain`,v:1095672,vc:305,i:1104212,ic:648},{mat:`wood`,v:1106804,vc:144,i:1110836,ic:324},{mat:`chrome`,v:1112132,vc:144,i:1116164,ic:324}],tris:5548},nurse_head:{min:[-.083,-.073,-.112],max:[.083,.238,.138],parts:[{mat:`plain`,v:1117460,vc:2531,i:1188328,ic:12216},{mat:`ceramic`,v:1237192,vc:344,i:1246824,ic:1464},{mat:`plastic`,v:1252680,vc:44,i:1253912,ic:120},{mat:`fabric`,v:1254392,vc:1929,i:1308404,ic:9084}],tris:7628},nurse_arm:{min:[-.104,-.421,-.053],max:[.096,.028,.342],parts:[{mat:`fabric`,v:1344740,vc:338,i:1354204,ic:1764},{mat:`plain`,v:1361260,vc:281,i:1369128,ic:612}],tris:792},sit_man:{min:[-.305,0,-.16],max:[.301,1.345,.609],parts:[{mat:`fabric`,v:1371576,vc:2885,i:1452356,ic:13860},{mat:`leather`,v:1507796,vc:390,i:1518716,ic:2016},{mat:`plain`,v:1526780,vc:3093,i:1613384,ic:13440},{mat:`ceramic`,v:1667144,vc:344,i:1676776,ic:1464},{mat:`plastic`,v:1682632,vc:44,i:1683864,ic:120}],tris:10300},sit_woman:{min:[-.305,0,-.163],max:[.301,1.319,.609],parts:[{mat:`fabric`,v:1684344,vc:3797,i:1790660,ic:19332},{mat:`leather`,v:1867988,vc:390,i:1878908,ic:2016},{mat:`plain`,v:1886972,vc:3093,i:1973576,ic:13440},{mat:`ceramic`,v:2027336,vc:344,i:2036968,ic:1464},{mat:`plastic`,v:2042824,vc:44,i:2044056,ic:120}],tris:12124},gate_leaf:{min:[-.016,0,-.051],max:[1.495,2.1,.043],parts:[{mat:`rust!`,v:2044536,vc:800,i:2066936,ic:1752},{mat:`steel`,v:2073944,vc:334,i:2083296,ic:744}],tris:832},workbench:{min:[-.95,0,-.4],max:[.95,1.535,.36],parts:[{mat:`wood`,v:2086272,vc:1008,i:2114496,ic:2268},{mat:`steel`,v:2123568,vc:928,i:2149552,ic:2340},{mat:`clear`,v:2158912,vc:156,i:2163280,ic:432},{mat:`plastic`,v:2165008,vc:356,i:2174976,ic:864},{mat:`chrome`,v:2178432,vc:996,i:2206320,ic:2304}],tris:2736},battery:{min:[-.123,0,-.087],max:[.123,.258,.087],parts:[{mat:`plastic`,v:2215536,vc:600,i:2232336,ic:1512},{mat:`steel`,v:2238384,vc:104,i:2241296,ic:288},{mat:`plain`,v:2242448,vc:24,i:2243120,ic:36},{mat:`rubber`,v:2243264,vc:124,i:2246736,ic:564}],tris:800},canister:{min:[-.17,0,-.091],max:[.17,.496,.091],parts:[{mat:`paint`,v:2248992,vc:844,i:2272624,ic:2928},{mat:`steel`,v:2284336,vc:136,i:2288144,ic:384}],tris:1104},steer:{min:[-.202,-.202,-.03],max:[.202,.202,.032],parts:[{mat:`plastic`,v:2289680,vc:522,i:2304296,ic:2556},{mat:`chrome`,v:2314520,vc:246,i:2321408,ic:576}],tris:1044},pump:{min:[-.31,0,-.25],max:[.452,1.53,.25],parts:[{mat:`concrete`,v:2323712,vc:144,i:2327744,ic:324},{mat:`enamel`,v:2329040,vc:144,i:2333072,ic:564},{mat:`paint`,v:2335328,vc:432,i:2347424,ic:972},{mat:`plastic`,v:2351312,vc:432,i:2363408,ic:972},{mat:`clear`,v:2367296,vc:48,i:2368640,ic:72},{mat:`plain`,v:2368928,vc:240,i:2375648,ic:360},{mat:`rubber`,v:2377088,vc:261,i:2384396,ic:1044},{mat:`chrome`,v:2388572,vc:97,i:2391288,ic:408}],tris:1572},boomgate:{min:[-.23,0,-.23],max:[.23,1.1,.23],parts:[{mat:`paint`,v:2392920,vc:284,i:2400872,ic:888},{mat:`taillight`,v:2404424,vc:114,i:2407616,ic:324}],tris:404},boom:{min:[-.55,-.45,-.07],max:[7.05,.14,.07],parts:[{mat:`paint`,v:2408912,vc:1344,i:2446544,ic:1848},{mat:`steel`,v:2453936,vc:294,i:2462168,ic:564}],tris:804},fbs:{min:[-1.2,0,-.25],max:[1.2,.692,.254],parts:[{mat:`concrete`,v:2464424,vc:144,i:2468456,ic:324},{mat:`rust`,v:2469752,vc:312,i:2478488,ic:1128},{mat:`oldpaint`,v:2483e3,vc:96,i:2485688,ic:144}],tris:532},tent:{min:[-2.506,0,-3.104],max:[2.506,2.6,3.105],parts:[{mat:`fabric`,v:2486264,vc:2616,i:2559512,ic:12648},{mat:`wood`,v:2610104,vc:68,i:2612008,ic:168}],tris:4272},roadsign:{min:[-1.2,0,-.035],max:[1.2,2.9,.05],parts:[{mat:`steel`,v:2612680,vc:84,i:2615032,ic:216},{mat:`enamel`,v:2615896,vc:144,i:2619928,ic:324}],tris:180},milepost:{min:[-.073,0,-.043],max:[.073,.75,.043],parts:[{mat:`oldpaint`,v:2621224,vc:288,i:2629288,ic:648}],tris:216},cot:{min:[-.344,-.002,-.964],max:[.344,.475,.964],parts:[{mat:`chrome`,v:2631880,vc:604,i:2648792,ic:2028},{mat:`fabric!`,v:2656904,vc:584,i:2673256,ic:2916},{mat:`fabric`,v:2684920,vc:376,i:2695448,ic:1764}],tris:2236},clipboardtable:{min:[-.725,0,-.3],max:[.725,1.079,.309],parts:[{mat:`steel`,v:2702504,vc:576,i:2718632,ic:1296},{mat:`wood`,v:2723816,vc:240,i:2730536,ic:456},{mat:`plain`,v:2732360,vc:168,i:2737064,ic:252},{mat:`enamel`,v:2738072,vc:152,i:2742328,ic:432},{mat:`paint`,v:2744056,vc:215,i:2750076,ic:672}],tris:1036}},o1={pal_body:{min:[-.207,.8,-.157],max:[.208,1.519,.166],parts:[{mat:`fabric!`,v:0,vc:1810,i:50680,ic:7272},{mat:`plastic`,v:79768,vc:270,i:87328,ic:1200}],tris:2824},pal_pack:{min:[-.2,.947,-.392],max:[.2,1.543,.161],parts:[{mat:`leather`,v:92128,vc:716,i:112176,ic:2736},{mat:`fabric`,v:123120,vc:1634,i:168872,ic:7800}],tris:3512},pal_head:{min:[-.101,-.035,-.11],max:[.101,.304,.145],parts:[{mat:`plain`,v:200072,vc:2531,i:270940,ic:12216},{mat:`ceramic`,v:319804,vc:344,i:329436,ic:1464},{mat:`plastic`,v:335292,vc:44,i:336524,ic:120},{mat:`fabric`,v:337004,vc:1389,i:375896,ic:6864}],tris:6888},pal_mask:{min:[-.093,.065,-.1],max:[.093,.173,.16],parts:[{mat:`rubber`,v:403352,vc:598,i:420096,ic:3168},{mat:`plastic`,v:432768,vc:228,i:439152,ic:864},{mat:`fabric`,v:442608,vc:280,i:450448,ic:756}],tris:1596},pal_arm:{min:[-.115,-.663,-.061],max:[.074,.037,.123],parts:[{mat:`fabric!`,v:453472,vc:338,i:462936,ic:1764},{mat:`leather`,v:469992,vc:281,i:477860,ic:612}],tris:792},pal_thigh:{min:[-.091,-.46,-.098],max:[.092,.04,.104],parts:[{mat:`fabric`,v:480308,vc:195,i:485768,ic:1008}],tris:336},pal_shin:{min:[-.067,-.46,-.098],max:[.066,.05,.208],parts:[{mat:`fabric`,v:489800,vc:135,i:493580,ic:672},{mat:`leather`,v:496268,vc:289,i:504360,ic:1536},{mat:`rubber`,v:510504,vc:144,i:514536,ic:324}],tris:844},mom_body:{min:[-.182,.599,-.151],max:[.295,1.496,.16],parts:[{mat:`fabric`,v:515832,vc:2201,i:577460,ic:10080},{mat:`plastic`,v:617780,vc:270,i:625340,ic:1200},{mat:`leather`,v:630140,vc:340,i:639660,ic:1608},{mat:`plain`,v:646092,vc:48,i:647436,ic:72}],tris:4320},mom_head:{min:[-.086,-.063,-.152],max:[.085,.261,.138],parts:[{mat:`plain`,v:647724,vc:2531,i:718592,ic:12216},{mat:`ceramic`,v:767456,vc:344,i:777088,ic:1464},{mat:`plastic`,v:782944,vc:44,i:784176,ic:120},{mat:`fabric`,v:784656,vc:4311,i:905364,ic:18756}],tris:10852},mom_arm:{min:[-.098,-.614,-.053],max:[.074,.028,.111],parts:[{mat:`fabric`,v:980388,vc:341,i:989936,ic:1764},{mat:`plain`,v:996992,vc:281,i:0xf553c,ic:612}],tris:792},mom_thigh:{min:[-.078,-.46,-.084],max:[.079,.04,.089],parts:[{mat:`fabric`,v:0xf5ecc,vc:195,i:0xf7420,ic:1008}],tris:336},mom_shin:{min:[-.066,-.46,-.098],max:[.066,.05,.208],parts:[{mat:`fabric`,v:0xf83e0,vc:135,i:0xf92a4,ic:672},{mat:`leather`,v:0xf9d24,vc:289,i:0xfbcc0,ic:1536},{mat:`rubber`,v:0xfd4c0,vc:144,i:0xfe480,ic:324}],tris:844},fire_body:{min:[-.209,0,-.166],max:[.347,1.5,.213],parts:[{mat:`fabric`,v:0xfe990,vc:1817,i:1093708,ic:9660},{mat:`rubber`,v:1132348,vc:1002,i:1160404,ic:4488},{mat:`plastic`,v:1178356,vc:270,i:1185916,ic:1200},{mat:`plain`,v:1190716,vc:280,i:1198556,ic:816},{mat:`leather`,v:1201820,vc:572,i:1217836,ic:1956},{mat:`chrome`,v:1225660,vc:355,i:1235600,ic:1128}],tris:6416},fire_head:{min:[-.155,-.035,-.161],max:[.156,.347,.148],parts:[{mat:`plain`,v:1240112,vc:2531,i:1310980,ic:12216},{mat:`ceramic`,v:1359844,vc:344,i:1369476,ic:1464},{mat:`plastic`,v:1375332,vc:44,i:1376564,ic:120},{mat:`fabric`,v:1377044,vc:855,i:1400984,ic:3828},{mat:`enamel`,v:1416296,vc:385,i:1427076,ic:1548},{mat:`paint`,v:1433268,vc:93,i:1435872,ic:360}],tris:6512},crew_head:{min:[-.155,-.035,-.161],max:[.156,.347,.2],parts:[{mat:`plain`,v:1437312,vc:2531,i:1508180,ic:12216},{mat:`ceramic`,v:1557044,vc:344,i:1566676,ic:1464},{mat:`plastic`,v:1572532,vc:44,i:1573764,ic:120},{mat:`fabric`,v:1574244,vc:530,i:1589084,ic:2352},{mat:`rubber`,v:1598492,vc:1003,i:1626576,ic:5280},{mat:`chrome`,v:1647696,vc:252,i:1654752,ic:720},{mat:`carglass`,v:1657632,vc:114,i:1660824,ic:432},{mat:`paint`,v:1662552,vc:599,i:1679324,ic:1812},{mat:`enamel`,v:1686572,vc:385,i:1697352,ic:1548}],tris:8648},fire_arm:{min:[-.125,-.663,-.067],max:[.074,.043,.123],parts:[{mat:`fabric`,v:1703544,vc:344,i:1713176,ic:1764},{mat:`leather`,v:1720232,vc:281,i:1728100,ic:612}],tris:792},fire_sit:{min:[-.356,-.024,-.294],max:[.641,.71,.885],parts:[{mat:`fabric`,v:1730548,vc:1737,i:1779184,ic:8796},{mat:`rubber`,v:1814368,vc:390,i:1825288,ic:2016},{mat:`plain`,v:1833352,vc:702,i:1853008,ic:1632},{mat:`enamel`,v:1859536,vc:243,i:1866340,ic:936}],tris:4460},hurt_head:{min:[-.098,-.035,-.106],max:[.098,.29,.145],parts:[{mat:`plain`,v:1870084,vc:2531,i:1940952,ic:12216},{mat:`ceramic`,v:1989816,vc:344,i:1999448,ic:1464},{mat:`plastic`,v:2005304,vc:44,i:2006536,ic:120},{mat:`fabric`,v:2007016,vc:594,i:2023648,ic:2592}],tris:5464},pine1:{min:[-3.73,-.157,-3.91],max:[3.925,13.312,3.533],parts:[{mat:`bark`,v:2034016,vc:1364,i:2072208,ic:2958},{mat:`needle`,v:2084040,vc:1164,i:2116632,ic:1746}],tris:1568},pine2:{min:[-3.02,-.152,-3.053],max:[2.796,10.65,3.068],parts:[{mat:`bark`,v:2123616,vc:1364,i:2161808,ic:2958},{mat:`needle`,v:2173640,vc:1164,i:2206232,ic:1746}],tris:1568},rust1:{min:[-3.778,-.157,-3.952],max:[3.671,13.312,3.52],parts:[{mat:`bark`,v:2213216,vc:1172,i:2246032,ic:2574},{mat:`needlered`,v:2256328,vc:972,i:2283544,ic:1458}],tris:1344},rust2:{min:[-2.641,-.156,-2.774],max:[3.066,10.118,2.657],parts:[{mat:`bark`,v:2289376,vc:1004,i:2317488,ic:2238},{mat:`needlered`,v:2326440,vc:804,i:2348952,ic:1206}],tris:1148},log:{min:[-3.515,-.032,-.633],max:[3.511,1.043,.79],parts:[{mat:`bark`,v:2353776,vc:574,i:2369848,ic:1386}],tris:462},firetruck:{min:[-1.4,.005,-3.71],max:[1.4,2.988,3.79],parts:[{mat:`steel`,v:2375392,vc:1775,i:2425092,ic:4452},{mat:`rubber`,v:2442900,vc:1372,i:2481316,ic:3432},{mat:`carpaint`,v:2495044,vc:10267,i:2782520,ic:25140},{mat:`chrome`,v:2883080,vc:2488,i:2952744,ic:5988},{mat:`headlight`,v:2976696,vc:252,i:2983752,ic:960},{mat:`paint`,v:2987592,vc:288,i:2995656,ic:888},{mat:`carglass`,v:2999208,vc:120,i:3002568,ic:180},{mat:`mirror`,v:3003288,vc:288,i:3011352,ic:648},{mat:`wood`,v:3013944,vc:608,i:3030968,ic:1068},{mat:`taillight`,v:3035240,vc:288,i:3043304,ic:648}],tris:14468},beacon:{min:[-.079,0,-.08],max:[.079,.145,.08],parts:[{mat:`steel`,v:3045896,vc:76,i:3048024,ic:216},{mat:`lamp`,v:3048888,vc:95,i:3051548,ic:324}],tris:180},uaz:{min:[-1,.004,-2.29],max:[1,2.15,2.29],parts:[{mat:`carpaint`,v:3052844,vc:1329,i:3090056,ic:6552},{mat:`rubber`,v:3116264,vc:1456,i:3157032,ic:4068},{mat:`steel`,v:3173304,vc:896,i:3198392,ic:2376},{mat:`carglass`,v:3207896,vc:1728,i:3256280,ic:3888},{mat:`headlight`,v:3271832,vc:190,i:3277152,ic:648},{mat:`taillight`,v:3279744,vc:288,i:3287808,ic:648},{mat:`chrome`,v:3290400,vc:288,i:3298464,ic:648},{mat:`plain`,v:3301056,vc:96,i:3303744,ic:144},{mat:`paint`,v:3304320,vc:312,i:3313056,ic:1128}],tris:6700},turbine:{min:[-7.5,0,-2],max:[7.5,4.98,2],parts:[{mat:`concrete`,v:3317568,vc:864,i:3341760,ic:1944},{mat:`steel`,v:3349536,vc:1808,i:3400160,ic:3672},{mat:`enamel`,v:3414848,vc:8172,i:3643664,ic:28056},{mat:`paint`,v:3755888,vc:1076,i:3786016,ic:1848}],tris:11840},rubble:{min:[-4.781,-.252,-2.996],max:[3.921,1.896,2.517],parts:[{mat:`concrete`,v:3793408,vc:2448,i:3861952,ic:5508},{mat:`rust`,v:3883984,vc:4680,i:4015024,ic:14358},{mat:`slab`,v:4072456,vc:1872,i:4124872,ic:4212}],tris:8026},truss:{min:[-.1,0,-11.03],max:[.1,1.22,11.03],parts:[{mat:`rust`,v:4141720,vc:1252,i:4176776,ic:1908}],tris:636},bpanel:{min:[-1,0,-.514],max:[1,1.292,.444],parts:[{mat:`enamel`,v:4184408,vc:576,i:4200536,ic:1296},{mat:`ceramic`,v:4205720,vc:3190,i:4295040,ic:10440},{mat:`plastic`,v:4336800,vc:10016,i:4617248,ic:22440},{mat:`plain`,v:4707008,vc:384,i:4717760,ic:576},{mat:`clear`,v:4720064,vc:192,i:4725440,ic:288},{mat:`wood`,v:4726592,vc:34,i:4727544,ic:84}],tris:11708},wpanel:{min:[-1.5,0,-.15],max:[1.5,2.6,.179],parts:[{mat:`enamel`,v:4727880,vc:288,i:4735944,ic:648},{mat:`plain`,v:4738536,vc:1596,i:4783224,ic:2964},{mat:`ceramic`,v:4795080,vc:2025,i:4851780,ic:6804},{mat:`plastic`,v:4878996,vc:2568,i:4950900,ic:6288}],tris:5568},lever:{min:[-.03,0,-.06],max:[.03,.066,.06],parts:[{mat:`chrome`,v:4976052,vc:114,i:4979244,ic:324},{mat:`plastic`,v:4980540,vc:152,i:4984796,ic:564},{mat:`plain`,v:4987052,vc:24,i:4987724,ic:36}],tris:308},locker:{min:[-.21,0,-.235],max:[.21,1.865,.414],parts:[{mat:`paint`,v:4987868,vc:1128,i:5019452,ic:2448},{mat:`chrome`,v:5029244,vc:144,i:5033276,ic:324},{mat:`fabric`,v:5034572,vc:496,i:5048460,ic:2304},{mat:`leather`,v:5057676,vc:144,i:5061708,ic:324}],tris:1800},suit:{min:[-.25,-.005,-.184],max:[.252,.249,.185],parts:[{mat:`rubber`,v:5063004,vc:1695,i:5110464,ic:8280},{mat:`leather`,v:5143584,vc:43,i:5144788,ic:132}],tris:2804},dosimeter:{min:[-.057,0,-.023],max:[.057,.267,.037],parts:[{mat:`plastic`,v:5145316,vc:224,i:5151588,ic:756},{mat:`plain`,v:5154612,vc:48,i:5155956,ic:72},{mat:`clear`,v:5156244,vc:24,i:5156916,ic:36},{mat:`leather`,v:5157060,vc:216,i:5163108,ic:600}],tris:488},iodine:{min:[-.028,0,-.029],max:[.028,.088,.029],parts:[{mat:`bottle`,v:5165508,vc:167,i:5170184,ic:432},{mat:`plastic`,v:5171912,vc:95,i:5174572,ic:324},{mat:`plain`,v:5175868,vc:76,i:5177996,ic:216}],tris:324},radio:{min:[-.21,-.006,-.14],max:[.21,1,.285],parts:[{mat:`paint`,v:5178860,vc:144,i:5182892,ic:564},{mat:`plastic`,v:5185148,vc:480,i:5198588,ic:1392},{mat:`steel`,v:5204156,vc:416,i:5215804,ic:1140},{mat:`plain`,v:5220364,vc:24,i:5221036,ic:36},{mat:`rubber`,v:5221180,vc:156,i:5225548,ic:420}],tris:1184},hose:{min:[-4.549,0,-.928],max:[4.549,.1,.925],parts:[{mat:`fabric`,v:5227228,vc:528,i:5242012,ic:1476},{mat:`chrome`,v:5247916,vc:60,i:5249596,ic:168}],tris:548},hatch:{min:[.01,0,-.138],max:[1.09,2,.138],parts:[{mat:`green`,v:5250268,vc:577,i:5266424,ic:1536},{mat:`paint`,v:5272568,vc:726,i:5292896,ic:2664}],tris:1400},tap:{min:[-.25,-.045,-.25],max:[.25,.55,.25],parts:[{mat:`steel`,v:5303552,vc:36,i:5304560,ic:60},{mat:`enamel`,v:5304800,vc:175,i:5309700,ic:720},{mat:`lamp`,v:5312580,vc:102,i:5315436,ic:288}],tris:356}},s1={note_bus:{u:[.00293,.80924,.21777,.99805],w:.3143,h:.4143,paper:!0},note_bus2:{u:[.22363,.80924,.43848,.99805],w:.3143,h:.4143,paper:!0},lists:{u:[.44434,.81608,.64941,.99805],w:.483,h:.643,paper:!0},note_log:{u:[.65527,.83691,.85059,.99805],w:.2526,h:.3126,paper:!0},ad_water:{u:[.00293,.64616,.17871,.80534],w:.2224,h:.3024,paper:!0},note_mom:{u:[.18457,.65137,.36035,.80534],w:.1588,h:.2088,paper:!0},note_mom2:{u:[.36621,.65137,.54199,.80534],w:.1588,h:.2088,paper:!0},note_ward:{u:[.54785,.66895,.72363,.80534],w:.18,h:.21,paper:!0},note_ward2:{u:[.72949,.66895,.90527,.80534],w:.18,h:.21,paper:!0},ad_room:{u:[.00293,.50749,.15918,.64225],w:.2027,h:.2627,paper:!0},note_bus6:{u:[.16504,.51432,.34082,.64225],w:.2118,h:.2318,paper:!0},note_bus62:{u:[.34668,.51432,.52246,.64225],w:.2118,h:.2318,paper:!0},ad_cat:{u:[.52832,.5179,.6748,.64225],w:.1821,h:.2322,paper:!0},note_lift:{u:[.68066,.55013,.84863,.64225],w:.2257,h:.1858,paper:!0},pass:{u:[.00293,.4235,.17871,.50358],w:.1588,h:.1088,paper:!0},g_tsoy:{u:[.18457,.43392,.43848,.50358],w:1.5,h:.62,paper:!1},portraits:{u:[.44434,.43555,.75684,.50358],w:3.7161,h:1.2164,paper:!0},danger:{u:[.7627,.43587,.88965,.50358],w:.3,h:.24,paper:!1},note_smoke:{u:[.00293,.35286,.15918,.4196],w:.224,h:.1441,paper:!0},street:{u:[.16504,.35645,.43848,.4196],w:1.15,h:.4,paper:!1},floor1:{u:[.44434,.36328,.51758,.4196],w:.26,h:.3,paper:!1},floor2:{u:[.52344,.36328,.59668,.4196],w:.26,h:.3,paper:!1},floor3:{u:[.60254,.36328,.67578,.4196],w:.26,h:.3,paper:!1},floor4:{u:[.68164,.36328,.75488,.4196],w:.26,h:.3,paper:!1},floor5:{u:[.76074,.36328,.83398,.4196],w:.26,h:.3,paper:!1},floor6:{u:[.83984,.36328,.91309,.4196],w:.26,h:.3,paper:!1},floor7:{u:[.91895,.36328,.99219,.4196],w:.26,h:.3,paper:!1},floor8:{u:[.00293,.29264,.07617,.34896],w:.26,h:.3,paper:!1},floor9:{u:[.08203,.29264,.15527,.34896],w:.26,h:.3,paper:!1},g_spartak:{u:[.16113,.29427,.36621,.34896],w:1.25,h:.5,paper:!1},ad_scrap:{u:[.37207,.29525,.47949,.34896],w:.16,h:.12,paper:!0},entrance1:{u:[.48535,.30371,.66113,.34896],w:.62,h:.24,paper:!1},entrance2:{u:[.66699,.30371,.84277,.34896],w:.62,h:.24,paper:!1},entrance3:{u:[.00293,.24349,.17871,.28874],w:.62,h:.24,paper:!1},g_vasya:{u:[.18457,.24674,.41406,.28874],w:1.45,h:.4,paper:!1},s_shelter:{u:[.41992,.25423,.54297,.28874],w:1.3,h:.55,paper:!1},s_mall:{u:[.54883,.25553,.84375,.28874],w:10,h:1.7,paper:!1},tp:{u:[.84961,.25749,.98486,.28874],w:.8,h:.28,paper:!1},cellar:{u:[.00293,.20866,.13379,.23958],w:.62,h:.22,paper:!1},s_closed:{u:[.13965,.21061,.27051,.23958],w:1.5,h:.5,paper:!1},s_med:{u:[.27637,.21191,.43213,.23958],w:3,h:.8,paper:!1},g_lena:{u:[.43799,.21289,.60986,.23958],w:.85,h:.2,paper:!1},s_food:{u:[.61572,.21322,.84521,.23958],w:4.6,h:.8,paper:!1},s_center:{u:[.85107,.21419,.97412,.23958],w:1.6,h:.5,paper:!1},s_gather:{u:[.00293,.18001,.1748,.20475],w:3.2,h:.7,paper:!1},s_stopzone:{u:[.18066,.18034,.31982,.20475],w:1.9,h:.5,paper:!1},s_welcome:{u:[.32568,.18066,.46484,.20475],w:2.3,h:.6,paper:!1},s_station:{u:[.4707,.18066,.60986,.20475],w:2.3,h:.6,paper:!1},s_cafe:{u:[.61572,.18099,.8125,.20475],w:4.4,h:.8,paper:!1},n37:{u:[.81836,.18197,.86719,.20475],w:.1,h:.07,paper:!1},n38:{u:[.87305,.18197,.92188,.20475],w:.1,h:.07,paper:!1},n39:{u:[.92773,.18197,.97656,.20475],w:.1,h:.07,paper:!1},n40:{u:[.00293,.15332,.05176,.17611],w:.1,h:.07,paper:!1},n41:{u:[.05762,.15332,.10645,.17611],w:.1,h:.07,paper:!1},n42:{u:[.1123,.15332,.16113,.17611],w:.1,h:.07,paper:!1},n43:{u:[.16699,.15332,.21582,.17611],w:.1,h:.07,paper:!1},n44:{u:[.22168,.15332,.27051,.17611],w:.1,h:.07,paper:!1},n45:{u:[.27637,.15332,.3252,.17611],w:.1,h:.07,paper:!1},n46:{u:[.33105,.15332,.37988,.17611],w:.1,h:.07,paper:!1},n47:{u:[.38574,.15332,.43457,.17611],w:.1,h:.07,paper:!1},n48:{u:[.44043,.15332,.48926,.17611],w:.1,h:.07,paper:!1},n49:{u:[.49512,.15332,.54395,.17611],w:.1,h:.07,paper:!1},n50:{u:[.5498,.15332,.59863,.17611],w:.1,h:.07,paper:!1},n51:{u:[.60449,.15332,.65332,.17611],w:.1,h:.07,paper:!1},n52:{u:[.65918,.15332,.70801,.17611],w:.1,h:.07,paper:!1},n53:{u:[.71387,.15332,.7627,.17611],w:.1,h:.07,paper:!1},n54:{u:[.76855,.15332,.81738,.17611],w:.1,h:.07,paper:!1},n55:{u:[.82324,.15332,.87207,.17611],w:.1,h:.07,paper:!1},n56:{u:[.87793,.15332,.92676,.17611],w:.1,h:.07,paper:!1},n57:{u:[.93262,.15332,.98145,.17611],w:.1,h:.07,paper:!1},n58:{u:[.00293,.12663,.05176,.14941],w:.1,h:.07,paper:!1},n59:{u:[.05762,.12663,.10645,.14941],w:.1,h:.07,paper:!1},n60:{u:[.1123,.12663,.16113,.14941],w:.1,h:.07,paper:!1},n61:{u:[.16699,.12663,.21582,.14941],w:.1,h:.07,paper:!1},n62:{u:[.22168,.12663,.27051,.14941],w:.1,h:.07,paper:!1},n63:{u:[.27637,.12663,.3252,.14941],w:.1,h:.07,paper:!1},n64:{u:[.33105,.12663,.37988,.14941],w:.1,h:.07,paper:!1},n65:{u:[.38574,.12663,.43457,.14941],w:.1,h:.07,paper:!1},n66:{u:[.44043,.12663,.48926,.14941],w:.1,h:.07,paper:!1},n67:{u:[.49512,.12663,.54395,.14941],w:.1,h:.07,paper:!1},n68:{u:[.5498,.12663,.59863,.14941],w:.1,h:.07,paper:!1},n69:{u:[.60449,.12663,.65332,.14941],w:.1,h:.07,paper:!1},n70:{u:[.65918,.12663,.70801,.14941],w:.1,h:.07,paper:!1},n71:{u:[.71387,.12663,.7627,.14941],w:.1,h:.07,paper:!1},n72:{u:[.76855,.12663,.81738,.14941],w:.1,h:.07,paper:!1},s_g27:{u:[.82324,.12663,.86816,.14941],w:.34,h:.26,paper:!1},s_g12:{u:[.87402,.12663,.91895,.14941],w:.34,h:.26,paper:!1},s_abk:{u:[.00293,.10026,.31445,.12272],w:11,h:1.2,paper:!1},s_hospital:{u:[.32031,.10091,.63184,.12272],w:9,h:.95,paper:!1},s_dk:{u:[.6377,.10091,.8999,.12272],w:8,h:1,paper:!1},s_post2:{u:[.00293,.07454,.12598,.09635],w:1.5,h:.4,paper:!1},s_azs:{u:[.13184,.0765,.2627,.09635],w:2.6,h:.6,paper:!1},s_sinegorsk:{u:[.26855,.0765,.40771,.09635],w:2.3,h:.5,paper:!1},s_medpost:{u:[.41357,.0765,.52832,.09635],w:1.3,h:.34,paper:!1},s_stop:{u:[.53418,.07682,.66504,.09635],w:1.5,h:.34,paper:!1},s_exit:{u:[.6709,.07747,.76074,.09635],w:1,h:.32,paper:!1},s_power:{u:[.7666,.0778,.85645,.09635],w:.9,h:.28,paper:!1},s_azs2:{u:[.8623,.0778,.98535,.09635],w:2,h:.46,paper:!1},s_kpp:{u:[.00293,.05241,.11768,.07064],w:1.5,h:.36,paper:!1},s_second:{u:[.12354,.05339,.2627,.07064],w:1.8,h:.34,paper:!1},s_tunnel:{u:[.26855,.05339,.3916,.07064],w:1.6,h:.34,paper:!1},s_reg:{u:[.39746,.05404,.54492,.07064],w:2,h:.34,paper:!1},s_school:{u:[.55078,.05404,.68164,.07064],w:2.4,h:.46,paper:!1},s_wash:{u:[.6875,.05404,.82666,.07064],w:2,h:.36,paper:!1},s_hall:{u:[.83252,.05404,.97168,.07064],w:2.2,h:.4,paper:!1},s_control:{u:[.00293,.0319,.14209,.0485],w:1.9,h:.34,paper:!1},s_ward:{u:[.14795,.03223,.2627,.0485],w:1.4,h:.3,paper:!1},s_gsk:{u:[.26855,.03255,.42432,.0485],w:3.2,h:.5,paper:!1},s_lists:{u:[.43018,.03353,.57764,.0485],w:1.7,h:.26,paper:!1},s_post:{u:[.5835,.03385,.73096,.0485],w:2,h:.3,paper:!1},s_shoes:{u:[.73682,.03385,.85156,.0485],w:2.6,h:.5,paper:!1},s_wear:{u:[.85742,.03385,.97217,.0485],w:2.6,h:.5,paper:!1},s_toys:{u:[.00293,.01335,.11768,.02799],w:2.6,h:.5,paper:!1},s_radio:{u:[.12354,.01335,.23828,.02799],w:2.6,h:.5,paper:!1},s_books:{u:[.24414,.01335,.35889,.02799],w:2.6,h:.5,paper:!1},s_honour:{u:[.36475,.01335,.56152,.02799],w:4.4,h:.5,paper:!1},s_pumps:{u:[.56738,.0166,.66553,.02799],w:.62,h:.11,paper:!1},pump1:{u:[.67139,.02051,.6958,.02799],w:.13,h:.06,paper:!1},pump2:{u:[.70166,.02051,.72607,.02799],w:.13,h:.06,paper:!1},pump3:{u:[.73193,.02051,.75635,.02799],w:.13,h:.06,paper:!1},pump4:{u:[.76221,.02051,.78662,.02799],w:.13,h:.06,paper:!1}},c1={indoor:t1,outdoor:n1,story:r1,city:i1,road:a1,plant:o1},l1={...t1,...n1,...r1,...i1,...a1,...o1};function u1(e){let t=l1[e];if(!t)throw Error(`Нет модели `+e);return t}var d1={gravel:{dir:`facade/gravel_embedded_concrete`,size:1.7,res:2048},mosaic:{dir:`facade/rounded_square_tiled_wall`,size:1.9,res:2048},slab:{dir:`facade/concrete_slab_wall`,size:2.2,res:2048},concrete:{dir:`facade/concrete_wall_008`,size:4.2,res:2048},plaster:{dir:`facade/worn_plaster_wall`,size:2.6,res:2048},asphalt:{dir:`ground/asphalt_02`,size:4,res:2048},cracked:{dir:`ground/cracked_concrete`,size:3,res:2048},green:{dir:`metal/green_metal_rust`,size:2,res:2048},rust:{dir:`metal/rusty_painted_metal`,size:2,res:2048},asbestos:{dir:`roof_balcony/asbestos_sheet_02`,size:1.8,res:1024},bitumen:{dir:`roof_balcony/bitumen`,size:3,res:1024},blue:{dir:`entrance/blue_plaster_weathered`,size:2,res:2048},white:{dir:`entrance/painted_plaster_wall`,size:2.4,res:2048},floor:{dir:`entrance/concrete_floor_worn_001`,size:2,res:2048},wallpaper:{dir:`apartment/decrepit_wallpaper`,size:2.4,res:2048},parquet:{dir:`apartment/herringbone_parquet`,size:2,res:2048},linoleum:{dir:`apartment/old_linoleum_flooring_01`,size:2.4,res:2048},wood:{dir:``,size:.9,res:1024},fabric:{dir:``,size:.5,res:1024},enamel:{dir:``,size:1.4,res:1024},leather:{dir:``,size:.6,res:1024},bark:{dir:``,size:.9,res:1024},birch:{dir:``,size:1.1,res:1024},soil:{dir:``,size:2.6,res:1024}},f1=[1,1,1],p1={plain:1.5,paint:1.4};function m1(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function W(e){let t=e=>(e/=255)<=.04045?e/12.92:((e+.055)/1.055)**2.4;return[t(e>>16&255),t(e>>8&255),t(e&255)]}var h1=class{geos=new Map;solids=[];occluders=[];decals=[];doors=[];lamps=[];props=[];lawns=[];zone=`world`;tr=null;tp(e){if(!this.tr)return e;let{x:t,z:n,r}=this.tr,i=[1,0,-1,0][r&3],a=[0,1,0,-1][r&3];return[e[0]*i+e[2]*a+t,e[1],-e[0]*a+e[2]*i+n]}geo(e){let t=this.zone+`|`+e,n=this.geos.get(t);return n||this.geos.set(t,n={mat:e,zone:this.zone,pos:[],nor:[],uv:[],col:[],idx:[]}),n}quad(e,t,n={},r){this.tr&&(t=[this.tp(t[0]),this.tp(t[1]),this.tp(t[2]),this.tp(t[3])]);let i=this.geo(e),a=n.tint??f1,o=i.pos.length/3,s=t[1][0]-t[0][0],c=t[1][1]-t[0][1],l=t[1][2]-t[0][2],u=t[3][0]-t[0][0],d=t[3][1]-t[0][1],f=t[3][2]-t[0][2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u,g=Math.hypot(p,m,h)||1;p/=g,m/=g,h/=g;let _=e in d1?d1[e].size:p1[e]??1,v=Math.abs(p),y=Math.abs(m),b=Math.abs(h);for(let e=0;e<4;e++){let o=t[e];if(i.pos.push(o[0],o[1],o[2]),i.nor.push(p,m,h),i.col.push(a[0],a[1],a[2]),r)i.uv.push(r[e*2],r[e*2+1]);else{let e=y>v&&y>b?o[0]:v>b?-Math.sign(p)*o[2]:Math.sign(h)*o[0],t=y>v&&y>b?-o[2]:o[1];i.uv.push(e/_+(n.uo??0),t/_+(n.vo??0))}}i.idx.push(o,o+1,o+2,o,o+2,o+3)}hexa(e,t,n){let r=n.skip??``;r.includes(`+x`)||this.quad(e,[t[5],t[1],t[3],t[7]],n),r.includes(`-x`)||this.quad(e,[t[0],t[4],t[6],t[2]],n),r.includes(`+y`)||this.quad(e,[t[6],t[7],t[3],t[2]],n),r.includes(`-y`)||this.quad(e,[t[0],t[1],t[5],t[4]],n),r.includes(`+z`)||this.quad(e,[t[4],t[5],t[7],t[6]],n),r.includes(`-z`)||this.quad(e,[t[1],t[0],t[2],t[3]],n)}box(e,t,n,r,i,a,o,s={}){let c=[];for(let e=0;e<8;e++)c.push([e&1?i:t,e&2?a:n,e&4?o:r]);this.hexa(e,c,s);let l=this.tp(c[0]),u=this.tp(c[7]),d={min:[Math.min(l[0],u[0]),n,Math.min(l[2],u[2])],max:[Math.max(l[0],u[0]),a,Math.max(l[2],u[2])]};(s.solid??!0)&&this.solids.push(d),(s.occ??!0)&&this.occluders.push(d)}trim(e,t,n,r,i,a,o,s={}){this.box(e,t,n,r,i,a,o,{solid:!1,occ:!1,...s})}rbox(e,t,n,r,i=0,a={}){let o=Math.cos(r),s=Math.sin(r),c=Math.cos(i),l=Math.sin(i),u=[];for(let e=0;e<8;e++){let r=(e&1?.5:-.5)*n[0],i=(e&2?.5:-.5)*n[1],a=(e&4?.5:-.5)*n[2],d=i*c-a*l,f=i*l+a*c;u.push([t[0]+r*o+f*s,t[1]+d,t[2]-r*s+f*o])}this.hexa(e,u,a),a.solid&&this.solidAround(u)}solidAround(e){let t=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];for(let r of e.map(e=>this.tp(e)))for(let e=0;e<3;e++)t[e]=Math.min(t[e],r[e]),n[e]=Math.max(n[e],r[e]);this.solids.push({min:t,max:n})}cyl(e,t,n,r,i=r,a=10,o={}){o.solid&&this.solidAround([[t[0]-r,t[1],t[2]-r],[t[0]+r,t[1],t[2]+r],[n[0]-i,n[1],n[2]-i],[n[0]+i,n[1],n[2]+i]]),t=this.tp(t),n=this.tp(n);let s=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],c=Math.hypot(...s)||1;s[0]/=c,s[1]/=c,s[2]/=c;let l=_1(g1(Math.abs(s[1])>.9?[1,0,0]:[0,1,0],s)),u=g1(s,l),d=this.geo(e),f=o.tint??f1,p=d.pos.length/3,m=e in d1?d1[e].size:1.5,h=Math.max(1,Math.round(2*Math.PI*Math.max(r,i)/m));for(let e=0;e<=a;e++){let o=e/a*Math.PI*2,s=Math.cos(o),g=Math.sin(o),_=[l[0]*s+u[0]*g,l[1]*s+u[1]*g,l[2]*s+u[2]*g];for(let[o,s,l]of[[t,r,0],[n,i,c/m]])d.pos.push(o[0]+_[0]*s,o[1]+_[1]*s,o[2]+_[2]*s),d.nor.push(..._),d.col.push(...f),d.uv.push(e/a*h,l);if(e<a){let t=p+e*2;d.idx.push(t,t+2,t+3,t,t+3,t+1)}}if(o.caps??!0)for(let[e,o,c]of[[t,r,-1],[n,i,1]]){if(o<.02)continue;let t=d.pos.length/3;d.pos.push(...e),d.nor.push(s[0]*c,s[1]*c,s[2]*c),d.col.push(...f),d.uv.push(.5,.5);for(let n=0;n<=a;n++){let r=n/a*Math.PI*2,i=Math.cos(r)*o,p=Math.sin(r)*o;d.pos.push(e[0]+l[0]*i+u[0]*p,e[1]+l[1]*i+u[1]*p,e[2]+l[2]*i+u[2]*p),d.nor.push(s[0]*c,s[1]*c,s[2]*c),d.col.push(...f),d.uv.push(.5+i/m,.5+p/m),n<a&&(c>0?d.idx.push(t,t+1+n,t+2+n):d.idx.push(t,t+2+n,t+1+n))}}}wall(e,t,n,r,i,a=[],o={}){for(let[s,c,l,u]of v1(i,a))t===`z`?this.box(e,s,c,n,l,u,r,o):this.box(e,n,c,s,r,u,l,o)}skin(e,t,n,r,i,a=[],o={}){for(let[s,c,l,u]of v1(i,a)){let i=(e,r)=>t===`z`?[e,r,n]:t===`x`?[n,r,e]:[e,n,r],a=(t===`z`?1:-1)*r<0;this.quad(e,a?[i(l,c),i(s,c),i(s,u),i(l,u)]:[i(s,c),i(l,c),i(l,u),i(s,u)],o)}}prop(e,t,n,r,i=0,a={}){let o=typeof a.s==`number`?[a.s,a.s,a.s]:a.s??[1,1,1],s=u1(e);this.props.push({model:e,zone:this.zone,pos:[t,n,r],yaw:i,pitch:a.pitch??0,roll:a.roll??0,scale:o,tint:a.tint??f1});let c=a.solid??!0,l=a.occ??c;if(!c&&!l)return;let u=Math.cos(i),d=Math.sin(i),f=[1e9,n+s.min[1]*o[1],1e9],p=[-1e9,n+s.max[1]*o[1],-1e9];for(let e of[s.min[0]*o[0],s.max[0]*o[0]])for(let n of[s.min[2]*o[2],s.max[2]*o[2]]){let i=t+e*u+n*d,a=r-e*d+n*u;f[0]=Math.min(f[0],i),p[0]=Math.max(p[0],i),f[2]=Math.min(f[2],a),p[2]=Math.max(p[2],a)}c&&this.solids.push({min:f,max:p,soft:!0}),l&&this.occluders.push({min:f,max:p})}terrain(e,t,n,r,i,a,o){e===`soil`&&this.lawns.push({x0:t,z0:n,x1:r,z1:i,h:o});let s=this.geo(e),c=Math.round((r-t)/a),l=Math.round((i-n)/a),u=new Map,d=e in d1?d1[e].size:1,f=(e,t,n)=>o(e,t)??n,p=(e,o)=>{let p=o*(c+1)+e,m=u.get(p);if(m!==void 0)return m;let h=t+(r-t)*e/c,g=n+(i-n)*o/l,_=f(h,g,0),v=a*.5,y=_1([f(h-v,g,_)-f(h+v,g,_),2*v,f(h,g-v,_)-f(h,g+v,_)]),b=s.pos.length/3;return s.pos.push(h,_,g),s.nor.push(...y),s.uv.push(h/d,-g/d),s.col.push(1,1,1),u.set(p,b),b};for(let e=0;e<l;e++)for(let a=0;a<c;a++){if(o(t+(r-t)*(a+.5)/c,n+(i-n)*(e+.5)/l)===null)continue;let u=p(a,e),d=p(a+1,e),f=p(a+1,e+1),m=p(a,e+1);s.idx.push(u,m,f,u,f,d)}}blocker(e,t,n,r,i,a){this.solidAround([[e,t,n],[r,i,a]])}occluder(e,t,n,r,i,a){this.occluders.push({min:[e,t,n],max:[r,i,a]})}},g1=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],_1=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function v1(e,t){let n=t.filter(t=>t[0]<e[2]&&t[2]>e[0]&&t[1]<e[3]&&t[3]>e[1]);if(!n.length)return[e];let r=t=>Math.min(e[3],Math.max(e[1],t)),i=[...new Set([e[1],e[3],...n.flatMap(e=>[r(e[1]),r(e[3])])])].sort((e,t)=>e-t),a=[];for(let t=0;t+1<i.length;t++){let r=i[t],o=i[t+1],s=(r+o)/2,c=e[0];for(let e of n.filter(e=>e[1]<s&&e[3]>s).sort((e,t)=>e[0]-t[0]))e[0]>c+1e-6&&a.push([c,r,e[0],o]),c=Math.max(c,e[2]);c<e[2]-1e-6&&a.push([c,r,e[2],o])}return a}var y1=W(0xd8d4c8),b1=W(4861984),x1=W(0xe6e6e0),S1=W(0xb9b6a8),C1=2.05;function w1(e,t,n){let r=t===5,i=m1(t*7919+3),a=t===2||t===6||t===8,o=n+2.6;e.box(`white`,-10.5,n-.2,-.3,-1.6,n,5.2,{skip:`+y`}),t===9&&e.box(`white`,-10.5,o,-.3,-1.6,o+.08,5.2);let s=[-3.6,n,-2.8,n+C1],c=[-6.6,n,-5.4,n+2.15],l=[.1,n,.8,n+C1],u=[2,n,2.8,n+C1],d=[.1,n,1,n+C1];e.wall(`white`,`z`,-.3,-.15,[-10.5,n,-1.6,o]),e.wall(`white`,`x`,-10.5,-10.35,[-.15,n,5.2,o]),e.wall(`white`,`z`,1.15,1.25,[-7.45,n,-1.6,o],[s,c]),e.wall(`white`,`x`,-4.55,-4.45,[1.25,n,5.2,o]),e.wall(`white`,`x`,-7.55,-7.45,[-.15,n,5.2,o],[l,u]),e.wall(`white`,`z`,1.6,1.7,[-10.35,n,-7.55,o]);let f=.004,p=(t,r,a,s,c)=>{let l=(n,o,l,u)=>{let d={tint:u,uo:i(),vo:i()},p=e=>c.holes?.[e]??[];e.skin(n,`z`,r+f,1,[t,o,a,l],p(`back`),d),e.skin(n,`z`,s-f,-1,[t,o,a,l],p(`front`),d),e.skin(n,`x`,t+f,1,[r,o,s,l],p(`left`),d),e.skin(n,`x`,a-f,-1,[r,o,s,l],p(`right`),d)},u=c.panel?n+c.panel[1]:n;c.panel&&l(c.panel[0],n,u,c.panel[2]),l(c.wall,u,o,c.tint),e.skin(c.floor,`y`,n+.001,1,[t,r,a,s]);let d=.018,p={solid:!1,occ:!1,tint:b1},m=e=>c.holes?.[e]??[];e.wall(`paint`,`z`,r,r+d,[t,n,a,n+.06],m(`back`),p),e.wall(`paint`,`z`,s-d,s,[t,n,a,n+.06],m(`front`),p),e.wall(`paint`,`x`,t,t+d,[r,n,s,n+.06],m(`left`),p),e.wall(`paint`,`x`,a-d,a,[r,n,s,n+.06],m(`right`),p)},m=[[1.5,1.5,1.45],[1.3,1.45,1.4],[1.5,1.38,1.25],[1.3,1.38,1.5],[1.5,1.45,1.25]],h=()=>m[Math.floor(i()*m.length)],g=[-3.65,n+.85,-2.35,n+2.3],_=[-9.65,n+.85,-8.35,n+2.3],v=[-6.3,n+.85,-4.95,n+2.25],y=[-7.05,n+.12,-6.3,n+2.25];p(-7.45,-.15,-1.6,1.15,{wall:`wallpaper`,tint:h(),floor:`linoleum`,holes:{front:[s,c],left:[l],right:[d]}}),p(-4.45,1.25,-1.6,5.2,{wall:`white`,floor:`linoleum`,panel:[`blue`,1.5],holes:{back:[s],front:[g]}}),p(-7.45,1.25,-4.55,5.2,{wall:`wallpaper`,tint:h(),floor:`parquet`,holes:{back:[c],front:[v,y],left:[u]}}),p(-10.35,1.7,-7.55,5.2,{wall:`wallpaper`,tint:h(),floor:`parquet`,holes:{front:[_],right:[u]}}),p(-10.35,-.15,-7.55,1.6,{wall:`white`,floor:`mosaic`,panel:[`mosaic`,1.6,[1.5,1.6,1.7]],holes:{right:[l]}});for(let[t,r,i,a]of[[-3.6,-2.8,1.15,1.25],[-6.6,-5.4,1.15,1.25]])e.skin(`parquet`,`y`,n+.002,1,[t,i,r,a]);for(let t of[l,u])e.skin(`parquet`,`y`,n+.002,1,[-7.55,t[0],-7.45,t[2]]);let b=(t,r,i,a)=>{let o={solid:!1,occ:!1,tint:y1},s=.07;e.wall(`paint`,t,r-.015,i+.015,[a[0]-s,n,a[0]+.015,a[3]+s],[],o),e.wall(`paint`,t,r-.015,i+.015,[a[2]-.015,n,a[2]+s,a[3]+s],[],o),e.wall(`paint`,t,r-.015,i+.015,[a[0]+.015,a[3]-.015,a[2]-.015,a[3]+s],[],o)};b(`z`,1.15,1.25,s),b(`x`,-7.55,-7.45,l),b(`x`,-7.55,-7.45,u),e.doors.push({hinge:[-7.52,n,.12],axis:`z`,dir:1,width:.66,height:2.02,swing:-1.7,model:`door_room`,tint:[1,1,1],locked:!1,label:`Ванная`}),e.doors.push({hinge:[-7.52,n,2.78],axis:`z`,dir:-1,width:.76,height:2.02,swing:1.6,model:`door_room`,tint:[1,1,1],locked:!1,label:`Комната`});for(let[t,r]of[[-3,-4.36],[-5.65,-4.66],[-9,-10.24]]){e.prop(`radiator`,t,n+.06,5.09,Math.PI,{solid:!1}),e.cyl(`paint`,[r,n,5.12],[r,o,5.12],.016,.016,8,{tint:S1});for(let i of[.19,.68])e.cyl(`paint`,[r,n+i,5.1],[t+(r<t?-.4:.5),n+i,5.1],.012,.012,6,{tint:S1})}for(let[t,r,i,a]of[[-4.44,.9,1.6,0],[-7.44,.9,1.62,0],[-7.44,.3,4.4,0],[-1.61,1,1.1,1]])e.trim(`plastic`,t-.006,n+r,i-.04,t+.008*(a?-1:1)+.006,n+r+.08,i+.04,{tint:x1});let x=Math.PI,S=(t,n,r,i,a=[1,1,1],s=1)=>{r&&(e.lamps.push({pos:[t,o-.43,n],power:s,on:r,kind:`room`}),e.prop(i,t,o,n,0,{solid:!1,tint:a}))};if(e.prop(`bath`,-9.99,n,.74,x/2),e.prop(`toilet`,-9.15,n,.27,0),e.prop(`basin`,-8.45,n,1.36,x),e.cyl(`rust`,[-10.28,n,-.08],[-10.28,o,-.08],.05,.05,10),e.cyl(`paint`,[-10.16,n,-.09],[-10.16,o,-.09],.016,.016,8,{tint:S1}),e.prop(`stove`,-1.9,n,3.35,-x/2),a){S(-3,3.2,t===6,`bulb`,void 0,.7),S(-9,.7,t===2,`bulb`,void 0,.5),e.prop(`mattress`,-9.5,n,3.9,.12,{solid:!1}),e.blocker(-9.95,n,3,-9.05,n+.18,4.8),e.prop(`debris`,-5.4,n,3.6,t,{solid:!1,s:1.25}),e.prop(`debris`,-3.6,n,2.2,t*2,{solid:!1,s:.8}),e.prop(`debris`,-8.1,n,2.4,t*3,{solid:!1,s:.7}),e.prop(`junkbox`,-7.05,n,3.2,.4),e.prop(`ladder`,-4.9,n,1.7,.35,{solid:!1}),e.blocker(-5.2,n,1.3,-4.6,n+1.6,1.9),e.prop(`chair`,-6.2,n+.2,4.3,.8,{roll:1.5,solid:!1,tint:W(8018504)}),e.prop(`stool`,-8.8,n,3.1,.3);for(let[t,r]of[[-8.72,3.14],[-8.95,4.75],[-9,4.83],[-7.2,4.6],[-4.2,1.6],[-4.28,1.7]])e.prop(`bottle`,t,n+(r===3.14?.45:0),r,t,{solid:!1});e.prop(`bags`,-4,n,4.6,1,{s:.75}),e.decals.push({sign:`g_vasya`,pos:[-4.562,n+1.5,3.2],yaw:-x/2});return}let C=[W(0xd98a4a),W(0xc96a4a),W(0xd9a860),W(0xb9785a)],w=()=>C[Math.floor(i()*C.length)];S(-3,3.2,!0,`lampshade`,w()),S(-6,3.2,!0,`lampshade`,w(),.9),S(-9,3.4,!0,`lampshade`,w(),.8),S(-4.5,.5,!0,`bulb`,void 0,.6),S(-9,.7,!0,`bulb`,void 0,.7),e.lamps.push({pos:[-7.8,n+1.02,3.71],power:.16,on:!0,kind:`room`,minor:!0}),e.prop(`coats`,-3.1,n,-.15,0,{solid:!1}),e.blocker(-3.6,n,-.15,-2.6,n+1.6,.12),e.prop(`shoebox`,-4.75,n,-.145,0),T1(e,[-5.6,n+.008,.28,-3.7,.98]),r?(e.prop(`fridge_body`,-1.91,n,1.6,-x/2,{solid:!1}),e.blocker(-2.2,n,1.31,-1.6,n+1.15,1.89)):e.prop(`fridge`,-1.91,n,1.6,-x/2),e.prop(`counter`,-1.89,n,2.5,-x/2),e.prop(`sink`,-1.89,n,3.96,-x/2),e.prop(`cabinet`,-1.755,n+1.45,2.5,-x/2,{solid:!1}),e.prop(`table`,-4.02,n,3.85,0,{tint:W([0xffffff,0xd0dccc,0xe0c8b8][t%3])}),e.prop(`stool`,-3.45,n,3.6,.12),e.prop(`stool`,-3.42,n,4.2,-.2),e.prop(`stool`,-4.05,n,3.02,.4),e.prop(`plant`,-3.4,n+.86,5,1,{solid:!1,s:.9}),e.skin(`mosaic`,`x`,-1.6-f*2,-1,[2,n+.86,4.35,n+1.45],[],{tint:[1.7,1.75,1.8]});let T=W([9067076,7174748,8018546,9401412][Math.floor(i()*4)]);e.prop(`sofa`,-5.02,n,3.2,-x/2,{tint:T});let E=(t,r,i)=>{let a=i-r*1.05,o=i+r*1.05;e.quad(`rug`,[[t,n+1.02,a],[t,n+1.02,o],[t,n+2.3,o],[t,n+2.3,a]],{},[0,0,1,0,1,1,0,1]),e.trim(`rug`,Math.min(t,t+r*.012),n+1.02,i-1.05,Math.max(t,t+r*.012),n+2.3,i+1.05,{skip:r>0?`-x`:`+x`,tint:[.4,.3,.3]})};E(-4.566,1,3.2),T1(e,[-6.85,n+.008,2.1,-5.5,4.2]),e.prop(`tv`,-7.22,n,3.6,x/2),e.prop(`serving`,-4.97,n,1.46,0),e.prop(`plant`,-5.15,n+.86,5,2.5,{solid:!1}),e.prop(`plant`,-5.55,n+.86,5.02,.5,{solid:!1,s:.7}),e.prop(`bed`,-9.84,n,3.4,0,{tint:W([9398876,6715530,8160360][t%3])}),E(-10.338,-1,3.4),e.prop(`wardrobe`,-8.88,n,1.985,0),e.prop(`desk`,-7.86,n,4,-x/2),e.prop(`chair`,-8.36,n,4,x/2+.25,{tint:W(8015936)}),(t===3||t===7)&&e.prop(`junkbox`,-10,n,4.85,.2,{s:.8});let D=W([0x9a835c,8014912,6451290,8685196][Math.floor(i()*4)]),O=(t,r)=>e.prop(`curtain`,t,n+.1,4.9,0,{solid:!1,tint:r});O(-4.1,D),O(-2,D),O(-4.85,T),O(-9.95,D),O(-8.05,D),r||e.prop(`tulle`,-3,n+.1,4.96,0,{solid:!1,s:[.82,1,1]}),r||e.prop(`tulle`,-9,n+.1,4.96,0,{solid:!1,s:[.82,1,1]});for(let[t,r]of[[-4.38,-1.7],[-7.3,-4.6],[-10.25,-7.75]]){e.cyl(`wood`,[t,n+2.42,4.92],[r,n+2.42,4.92],.015,.015,8);for(let i of[t,r])e.cyl(`wood`,[i-.02,n+2.42,4.92],[i+.02,n+2.42,4.92],.026,.026,8)}}function T1(e,[t,n,r,i,a]){let o=i-t>a-r;e.quad(`rug`,[[t,n,a],[i,n,a],[i,n,r],[t,n,r]],{},o?[0,0,1,0,1,1,0,1]:[0,0,0,1,1,1,1,0]),e.trim(`rug`,t,n-.007,r,i,n-.001,a,{tint:[.4,.3,.3]})}var E1=2.8,e0=5.5,t0=5.2,n0=e=>1+(e-1)*E1,G=n0(10),r0=W(0xd9d6cc),i0=W(7029032),a0=W(0xf0f0ee),o0=W(8224899),s0=W(3365212),c0=W(6109730),l0=W(1513498);function u0(e,t,n,r,i,a,o,s,c,l,u=!1){let d=t*(e0-a),f=t*(e0-c);e.trim(n,r,i,Math.min(d,f),o,s,Math.max(d,f),{tint:l,solid:u,occ:u})}function d0(e,t,n,r,i,a,o,s,c,l){let u=t*(e0-s),d=t>0?[[r,i,u],[a,i,u],[a,o,u],[r,o,u]]:[[a,i,u],[r,i,u],[r,o,u],[a,o,u]];e.quad(n,d,{tint:l},c)}function f0(e,t,n,r,i,a,o=!1,s=!1){let[c,l,u,d]=n,f=s?0:i(),p=f>.62,m=p?a0:f>.45?i0:r0,h=p?.075:.06,g=.1,_=.16,v=c+(u-c)*(s?.5:i()>.5?.62:.5),y=(n,r,i,a)=>u0(e,t,`paint`,n,r,g,i,a,_,m);if(y(c,l,c+h,d),y(u-h,l,u,d),y(c+h,l,u-h,l+h),y(c+h,d-h,u-h,d),o||y(v-h/2,l+h,v+h/2,d-h),p||a||o||s||y(v+h/2,d-.42,u-h,d-.42+h*.8),o&&y(c+h,l+h,u-h,l+.75),r)d0(e,t,`glass`,c+h,l+h,s?v:u-h,d-h,.13);else{let n=Math.floor(i()*997)+.002,r=o?.3:0,a=n+.996;d0(e,t,`fakewin`,c+h,l+h,u-h,d-h,.13,[n,r,a,r,a,1,n,1])}if(o||u0(e,t,`paint`,c-.03,l-.025,-.05,u+.03,l,g,o0),a)return;let b=t*e0,x=t*t0;if(e.blocker(c,l,Math.min(b,x),u,d,Math.max(b,x)),!r)return;let S=.006;u0(e,t,`white`,c,l,_,c+S,d,.3),u0(e,t,`white`,u-S,l,_,u,d,.3),u0(e,t,`white`,c,d-S,_,u,d,.3),u0(e,t,`paint`,c-.05,l-.04,_,u+.05,l+.008,.46,r0)}function p0(e,t,n,r,i,a,o,s){let c=m1(Math.round(n*13+r*977+t*31+(e.tr?e.tr.x*7+e.tr.z:0)+5e3)),l=n0(r),u=[],d=[n+.45,l+.12,n+1.2,l+2.25],f=i===`balcony`?[n+1.2,l+.85,n+2.55,l+2.25]:i===`wide`?[n+.6,l+.85,n+2.4,l+2.3]:[n+.85,l+.85,n+2.15,l+2.3];u.push(f),i===`balcony`&&u.push(d);let p=.014,m=.86+c()*.2,h=[m,m*(.985+c()*.02),m*(.96+c()*.03)],g=Math.min(t*e0,t*t0),_=Math.max(t*e0,t*t0),v=c()>.91&&i!==`balcony`&&!s;if(v){let e=W([0x9a8f78,8359046,0x9c8272,9146263,0xa39a84][Math.floor(c()*5)]);h[0]=e[0]*1.5,h[1]=e[1]*1.5,h[2]=e[2]*1.5}e.wall(v?`white`:s?`mosaic`:`gravel`,`z`,g,_,[n+p,l-.1+p,n+3-p,l+2.7-p],u,{tint:h,uo:c(),vo:c(),solid:!o,occ:!o}),o||e.skin(`bitumen`,`z`,t*5.47,t,[n,l-.1,n+3,l+2.7],u);let y=a&&r===5;if(f0(e,t,f,a,c,o,!1,y&&i!==`balcony`),i===`balcony`){if(!y){if(a){let r=t*4.84,i=n+.46,a={tint:r0};e.trim(`paint`,i,l+.12,r-.32,i+.04,l+.85,r+.32,a),e.trim(`paint`,i,l+2.17,r-.32,i+.04,l+2.24,r+.32,a);for(let t of[-.32,.25])e.trim(`paint`,i,l+.85,r+t,i+.04,l+2.17,r+t+.07,a)}else f0(e,t,d,!1,c,o,!0)}m0(e,t,n,r,c,o)}!o&&i!==`balcony`&&r>1&&c()>(r>5?.94:.86)&&e.prop(`ac`,n+2.58,l+.22,t*e0,t>0?0:Math.PI,{solid:!1}),!o&&r>2&&i!==`balcony`&&c()>.9&&e.prop(`dish`,n+.42,l+1.9,t*e0,t>0?0:Math.PI,{solid:!1})}function m0(e,t,n,r,i,a){let o=n0(r),s=n+.08,c=n+3-.08,l=-1.12,u=o+1,d=(n,r,i,o,s,c,l,u,d=!1)=>u0(e,t,n,r,i,o,s,c,l,u,d&&!a);d(`concrete`,s,o-.2,0,c,o-.04,l,void 0,!0);let f=[`asbestos`,`slab`,`rust`,`green`,`asbestos`,`slab`,`plain`],p=f[Math.floor(i()*f.length)],m=.75+i()*.35,h=[m,m,m];if(p===`plain`){let n=a?8:18;for(let e=0;e<=n;e++){let t=s+.02+(c-s-.06)*e/n;d(`paint`,t,o-.04,-1.1,t+.02,u,-1.08,s0)}a||e.blocker(s,o,Math.min(t*6.56,t*6.62),c,u,Math.max(t*6.56,t*6.62))}else d(p,s,o-.16,l,c,u,-1.08,h,!0);for(let e of[s,c-.04])d(p===`plain`?`asbestos`:p,e,o-.04,-1.08,e+.04,u,0,h,!0);d(`paint`,s-.02,u,-1.1400000000000001,c+.02,u+.05,-1.06,p===`plain`?s0:c0),i();let g=!a&&r<=(t>0?4:2),_=i()>.5;if(_){let n=i()>.5?r0:i()>.5?a0:i0,f=o+2.56;for(let e=0;e<=4;e++){let t=s+(c-s-.05)*e/4;d(`paint`,t,u+.05,l,t+.05,f,-1.07,n)}for(let e of[u+.05,f-.05])d(`paint`,s,e,-1.1190000000000002,c,e+.05,-1.0710000000000002,n);d0(e,t,`glass`,s,u+.05,c,f,-1.0950000000000002);for(let e of[s,c-.05])for(let t of[-1.07,-.05])d(`paint`,e,u,t,e+.05,f,t+.05,n);a||e.blocker(s,u,t>0?6.55:-6.65,c,f,t>0?6.65:-6.55),r===9&&d(`asbestos`,s-.1,f,-1.2400000000000002,c+.1,f+.05,0)}else if(g){let r=t>0?0:Math.PI;i()>.5&&e.prop(`laundry`,n+1.5,o+2.1,t*6.1,r,{solid:!1});let a=i();a>.6?e.prop(`balconyjunk`,n+2.1,o-.04,t*5.86,r,{s:.92}):a<.22&&e.prop(`bike`,n+1.9,o-.04,t*6.35,Math.PI/2,{roll:.06})}r===9&&!_&&d(`slab`,s,o+2.6,-1.1700000000000002,c,o+2.7,0)}var h0=[`window`,`balcony`,`window`,`window`,`window`,`balcony`,`window`],g0=[`balcony`,`wide`,`window`,`window`,`window`,`wide`,`balcony`],_0=(e,t)=>[t-.7,n0(e)+2.3,t+.7,n0(e)+3.45];function v0(e,t,n,r){let i=.014,a=t-1.5,o=t+1.5,s=m1(t*7+99),c=(t,n,c)=>{let l=.88+s()*.14;e.wall(`mosaic`,`z`,t0,e0,[a+i,t+i,o-i,n-i],c,{tint:[l,l,l],solid:!r,occ:!r}),r||e.skin(`bitumen`,`z`,5.47,1,[a,t,o,n],c)};c(0,n0(1)+1.3,[[t-.65,.1,t+.65,2.2]]);for(let i=1;i<=9;i++){let a=_0(i,t);c(n0(i)+1.3,n0(i)+4.1,[a]),f0(e,1,a,n,m1(i*3+t),r)}c(n0(9)+4.1,G+2.6,[])}function y0(e,t){let{sections:n,far:r}=t,i=n*21/2,a={solid:!r,occ:!r};for(let o=0;o<n;o++){let n=-i+o*21,s=!r&&o===1;r||(e.zone=`s`+o);for(let i=0;i<7;i++){let c=n+i*3;for(let n=1;n<=9;n++)i!==3&&t.front!==!1&&p0(e,1,c,n,h0[i],s&&i<3,r,!1),t.back!==!1&&p0(e,-1,c,n,g0[i],!1,r,i===3);let l=t=>{let n=t>0?t0:-5.46,s=t>0?5.46:-5.2,l=[c+1.2,.35,c+1.8,.6];e.wall(`plaster`,`z`,n,s,[c,0,c+3,.9],r?[]:[l],{...a,uo:i*.37+o*.2}),r||d0(e,t,`plain`,...l,.2,void 0,l0)};i!==3&&l(1),l(-1)}t.front!==!1&&(v0(e,n+10.5,s,r),x0(e,n+10.5,o+1,s,r))}r||(e.zone=`roof`);for(let t of[-1,1]){let n=t*(i-.3);for(let r=1;r<=9;r++)for(let o=0;o<4;o++){let s=-5.2+o*2.6,c=t*i,l=.014,u=m1(r*41+o*7+t+50),d=.85+u()*.18;e.wall(o===1||o===2?`gravel`:`concrete`,`x`,Math.min(c,n),Math.max(c,n),[s+l,n0(r)-.1+l,s+2.6-l,n0(r)+2.7-l],[],{tint:[d,d,d*.98],uo:u(),vo:u(),...a})}let r=t*(i-.04),o=t*(i-.03);e.wall(`plaster`,`x`,Math.min(r,n),Math.max(r,n),[-5.2,0,t0,.9],[],a),e.trim(`bitumen`,Math.min(o,n),.9,-5.2,Math.max(o,n),G,t0)}b0(e,i,n,r)}function b0(e,t,n,r){let i={solid:!r,occ:!r},a=G+.55,o=1.6;r?e.box(`bitumen`,-t,G-.2,-5.5,t,G,e0,i):(e.box(`bitumen`,-t,G-.12,-5.5,-1.6,G,e0,i),e.box(`bitumen`,o,G-.12,-5.5,t,G,e0,i),e.box(`bitumen`,-1.6,G-.12,-5.5,o,G,-1.7,i));for(let r of[1,-1])for(let o=0;o<n*7;o++){let n=-t+o*3;if(r>0&&o%7==3)continue;let s=r>0?5.28:-5.53,c=r>0?5.53:-5.28;e.box(`slab`,n+.01,G-.1,s,n+3-.01,a,c,{...i,uo:o*.31}),e.trim(`rust`,n,a,s-.03,n+3,a+.03,c+.03,{uo:o*.13})}for(let n of[-1,1]){let r=n*(t+.03),o=n*(t-.22);e.box(`slab`,Math.min(r,o),G-.1,-5.28,Math.max(r,o),a,5.28,i),e.trim(`rust`,Math.min(r,o)-.02,a,-5.3,Math.max(r,o)+.02,a+.03,5.3)}let s=G+2.4;for(let a=0;a<n;a++){let n=-t+a*21+10.5,o=!r&&a===1;e.wall(`concrete`,`x`,n-1.6,n-1.4,[-1.7,G,t0,s],o?[[-.9,G,0,G+2]]:[],i),e.wall(`concrete`,`x`,n+1.4,n+1.6,[-1.7,G,t0,s],[],i),e.box(`concrete`,n-1.6,G,-4.2,n+1.6,s+.3,-1.5,i),e.box(`bitumen`,n-1.75,s,-1.5,n+1.75,s+.16,5.62,i),e.trim(`green`,n-.45,G,-4.24,n+.45,G+2,-4.2);for(let[t,r]of[[-6,-2.5],[6,-2.5],[-8.5,2],[8.5,2]]){e.box(`slab`,n+t-.6,G,r-.35,n+t+.6,G+1.1,r+.35,{...i,uo:t}),e.box(`concrete`,n+t-.75,G+1.25,r-.5,n+t+.75,G+1.33,r+.5,i);for(let i of[-.55,.45])e.trim(`plain`,n+t+i,G+1.1,r-.3,n+t+i+.1,G+1.25,r+.3,{tint:l0})}for(let t of r?[4]:[4,-4,7]){if(!r){e.prop(`antenna`,n+t,G,3-Math.abs(t)*.3,t,{solid:!1});continue}let i=n+t,a=3-Math.abs(t)*.3;e.cyl(`plain`,[i,G,a],[i,G+3,a],.025,.02,4,{tint:o0}),e.cyl(`plain`,[i-.4,G+2.8,a],[i+.45,G+2.8,a],.012,.012,3,{tint:o0})}}}function x0(e,t,n,r,i){let a={solid:!i,occ:!i};if(e.box(`cracked`,t-1.7,0,e0,t+1.7,.1,7.3,a),e.box(`slab`,t-1.75,2.36,e0,t+1.75,2.5,7.2,a),e.trim(`bitumen`,t-1.78,2.5,e0,t+1.78,2.53,7.23),e.box(`slab`,t-1.75,0,e0,t-1.62,2.36,6.7,{...a,uo:.3}),e.cyl(`rust`,[t+1.6,.1,7.05],[t+1.6,2.36,7.05],.05,.05,8,{solid:!i}),i){e.trim(`green`,t-.65,.1,5.3,t+.65,2.2,5.4);return}for(let n of[-.65,.59])e.trim(`green`,t+n,.1,5.28,t+n+.06,2.2,5.44);e.trim(`green`,t-.65,2.14,5.28,t+.65,2.2,5.44),e.box(`green`,t+.31,.1,5.33,t+.6,2.14,5.39,{uo:.4}),e.doors.push({hinge:[t-.59,.1,5.36],axis:`x`,dir:1,width:.9,height:2.04,swing:r?-1.75:0,model:`door_iron`,tint:[1,1,1],locked:!r,label:`Подъезд ${n}`}),e.prop(`intercom`,t+.46,1.22,5.39,0,{solid:!1});let o=n!==3;e.lamps.push({pos:[t,2.2,6.3],power:1.5,on:o,kind:`porch`}),e.trim(`lamp`,t-.12,2.29,6.18,t+.12,2.36,6.42,{tint:o?[1,1,1]:[.05,.05,.05]}),e.decals.push({sign:`entrance${n}`,pos:[t,2.74,5.512],yaw:0}),e.decals.push({sign:`ad_room`,pos:[t-1.02,1.5,5.508],yaw:0,roll:.03}),e.decals.push({sign:`ad_water`,pos:[t+.98,1.58,5.508],yaw:0,roll:-.02}),e.decals.push({sign:`ad_scrap`,pos:[t-1.12,1.24,5.504],yaw:0,roll:-.06}),n!==2&&e.decals.push({sign:`ad_cat`,pos:[t+1.2,1.32,5.506],yaw:0,roll:.05});for(let n of[-1,1])e.prop(`bench`,t+n*2.85,0,7.6,n*.02);e.prop(`urn`,t+2.1,0,6.2,.4),n===1&&e.prop(`bags`,t-2.6,0,6.15,.5,{s:.8})}function S0(e,t,n,r,i,a,o,s,c=`white`){e.box(c,t,a-o,n,r,a,i,{skip:`+y`}),e.skin(s,`y`,a,1,[t,n,r,i])}var C0=[.1,1],w0=[-1.3,-.4],T0=2.05;function E0(e){e.zone=`stairs`;let t=1.4/9,n=.3,r=1.4,i=G+2.4,a=e=>[[C0[0],e,C0[1],e+T0],[w0[0],e,w0[1],e+T0]],o=Array.from({length:9},(e,t)=>a(n0(t+1))).flat();for(let t of[-1.6,1.4])e.wall(`white`,`x`,t,t+.2,[-1.7,0,t0,G],o);e.wall(`white`,`z`,-1.7,-1.5,[-1.4,0,r,G]);let s=(t,n,r,a,o,s)=>{let c=t*1.396,l=e=>Math.min(e,i),u=[c,l(a[0]),n],d=[c,l(a[1]),r],f=[c,l(o[1]),r],p=[c,l(o[0]),n];e.quad(s,t<0?[d,u,p,f]:[u,d,f,p])},c=e=>[e,e];for(let t of[-1,1]){let n=-t;for(let r=1;r<=10;r++){let o=n0(r),l=r>9,u=l?t<0?[[-.9,o,0,o+2]]:[]:a(o);if(e.skin(`blue`,`x`,t*1.396,n,[-1.5,o,1.5,o+1.5],u),e.skin(`white`,`x`,t*1.396,n,[-1.5,o+1.5,1.5,o+(l?2.4:2.6)],u),l)continue;let d=o+1.4,f=r===9;s(t,3.9,t0,c(d),c(d+1.5),`blue`),s(t,3.9,t0,c(d+1.5),c(f?i:d+2.6),`white`);let p=t<0?[o,d]:[o+2.8,d],m=e=>[p[0]+e,p[1]+e];s(t,1.5,3.9,p,m(1.5),`blue`),s(t,1.5,3.9,m(1.5),f?c(i):m(2.8),`white`)}s(t,3.9,t0,c(.1),c(1.6),`blue`),s(t,3.9,t0,c(1.6),c(2.2),`white`)}s(1,1.5,3.9,[.1,.1],[2.5,1.6],`blue`),s(1,1.5,3.9,[2.5,1.6],[3.8,2.4],`white`);let l=Array.from({length:9},(e,t)=>_0(t+1,0)),u=(t,n,i,a)=>e.skin(i,`z`,5.196000000000001,-1,[-1.4,t,r,n],a),d=[[-.65,.1,.65,2.2]];u(.1,1.6,`blue`,d),u(1.6,2.4,`white`,d);for(let e=1;e<=9;e++){let t=n0(e)+1.4;u(t,t+1.5,`blue`,l),u(t+1.5,e===9?i:t+2.8,`white`,l)}for(let t=1;t<=10;t++){let n=n0(t);e.skin(`blue`,`z`,-1.496,1,[-1.4,n,r,n+1.5]),e.skin(`white`,`z`,-1.496,1,[-1.4,n+1.5,r,n+(t>9?2.4:2.6)])}e.skin(`white`,`y`,i-.002,-1,[-1.4,-1.5,r,t0]),e.box(`floor`,-1.4,0,1.5,r,.1,e0);for(let t=1;t<=5;t++)e.box(`floor`,0,.1,n*(10-t),r,.1+.15*t,n*(11-t),{uo:t*.1});S0(e,-1.4,-1.5,r,1.5,n0(1),.9,`floor`),e.trim(`floor`,0,.1,1.49,r,1,1.502),e.prop(`mailbox`,-1.398,1,4.54,Math.PI/2,{solid:!1}),e.lamps.push({pos:[.3,2.02,4.55],power:.6,on:!0}),e.prop(`dome`,.3,2.2,4.55,0,{solid:!1}),e.decals.push({sign:`cellar`,pos:[-.7,1.2,3.906],yaw:0});let f=t*8,p=Math.atan2(f,2.4),m=Math.hypot(f,2.4);for(let i=1;i<=10;i++){let a=n0(i),o=i>9;e.zone=`stair`+i,i>1&&S0(e,-1.4,-1.5,r,1.5,a,.2,`floor`);let s=i===4||i===7;if(e.lamps.push({pos:[0,a+(o?2.22:2.42),0],power:o?.7:s?.35:1,on:!0,flicker:s}),e.prop(`dome`,0,a+(o?2.4:2.6),0,i,{solid:!1}),o)continue;let c=a+1.4;S0(e,-1.4,3.9,r,t0,c,.2,`floor`);for(let o=1;o<=8;o++){let s=a+t*o,l=1.5+n*(o-1),u=c+t*o,d=3.9-n*o;e.box(`floor`,-1.4,i===1?.1:s-.2,l,i===1?0:-.1,s,l+n,{uo:o*.13+i*.3}),e.box(`floor`,.1,u-.2,d,r,u,d+n,{uo:o*.17+i*.2})}i>1&&e.rbox(`white`,[-.75,a+.43,2.7],[1.3,.18,m+.04],0,-p),e.rbox(`white`,[.75,c+.43,2.7],[1.3,.18,m+.04],0,p);for(let[t,n,r]of[[-.06,a,-p],[.06,c,p]]){e.rbox(`wood`,[t,n+1.73,2.7],[.055,.04,m+.1],0,r,{tint:[.75,.7,.68]}),e.rbox(`paint`,[t,n+.93,2.7],[.02,.03,m],0,r,{tint:s0});for(let i=0;i<12;i++){let a=1.6+i*.2,o=(a-1.5)/2.4,s=n+.16+f*(r<0?o:1-o);e.trim(`paint`,t-.008,s+.15,a-.008,t+.008,s+.93,a+.008,{tint:s0})}}e.prop(`chute`,1.1,c,4.9,-2.36,{solid:!1}),e.blocker(.88,c,4.68,r,c+2.6,t0),e.prop(`radiator`,-.3,c+.08,5.1,Math.PI,{solid:!1}),i%3==1&&e.prop(`plant`,-.45,c+.91,5.1,i,{solid:!1,s:.85}),i%4==2&&e.prop(`bottle`,.1,c+.91,5.12,0,{solid:!1}),i===5&&e.prop(`bike`,-1.12,a,-0,0,{roll:-.1,solid:!1}),i===3&&e.prop(`junkbox`,-1.1,c,4.92,.25,{s:.9}),i===8&&(e.prop(`armchair`,-.98,c,4.76,2.5,{solid:!1,s:.95}),e.blocker(-1.4,c,4.5,-.72,c+.9,5.2)),e.prop(`lift`,.28,a,-1.497,0,{solid:!1}),e.prop(`shield`,-.82,a+.8,-1.497,0,{solid:!1}),e.cyl(`steel`,[-1.3,a,-1.44],[-1.3,a+2.6,-1.44],.03,.03,8),e.cyl(`steel`,[-1.22,a,-1.45],[-1.22,a+2.6,-1.45],.016,.016,6);let l=36+(i-1)*4,u=m1(i*19),d=[[`door_flat`,W(8015936)],[`door_wood`,W(0xd9b08c)],[`door_flat`,W(4012602)],[`door_wood`,W(0x9a7256)],[`door_flat`,W(5923926)]],h=[[-1,C0,1],[-1,w0,2],[1,w0,3],[1,C0,4]];for(let[t,n,r]of h){let[i,o]=d[Math.floor(u()*d.length)],s=r===1,c=Math.min(t*1.385,t*1.6),f=Math.max(t*1.385,t*1.6);s||e.occluder(c,a,n[0],f,a+T0,n[1]),e.doors.push({hinge:[t*1.46,a,n[0]+.04],axis:`z`,dir:1,width:n[1]-n[0]-.08,height:2.01,swing:s?-1.6:0,model:i,tint:o,locked:!s,label:`Квартира ${l+r}`});for(let t of[n[0],n[1]-.04])e.trim(`paint`,c,a,t,f,a+T0,t+.04,{tint:c0});e.trim(`paint`,c,a+T0-.04,n[0],f,a+T0,n[1],{tint:c0}),e.decals.push({sign:`n${l+r}`,pos:[t*1.385,a+2.2,(n[0]+n[1])/2],yaw:-t*Math.PI/2}),e.trim(`paint`,t>0?1.38:-1.4,a+1.15,n[1]+.12,t>0?1.4:-1.38,a+1.23,n[1]+.17,{tint:a0})}e.decals.push({sign:`floor${i}`,pos:[-1,a+2.22,-1.493],yaw:0})}e.zone=`stairs`,e.blocker(-1.4,G,1.44,.04,G+1,1.5),e.trim(`paint`,-1.4,G+.95,1.44,.04,G+1,1.5,{tint:c0});for(let t=0;t<11;t++)e.trim(`paint`,-1.4+t*.14,G,1.46,-1.4+t*.14+.016,G+.95,1.48,{tint:s0});e.doors.push({hinge:[-1.5,G,-.88],axis:`z`,dir:1,width:.86,height:1.96,swing:-1.8,model:`door_roof`,tint:[1,1,1],locked:!1,label:`Выход на крышу`}),e.decals.push({sign:`ad_cat`,pos:[1.385,n0(1)+1.45,-.02],yaw:-Math.PI/2,roll:.04}),e.decals.push({sign:`ad_scrap`,pos:[-1.385,1.95,4.2],yaw:Math.PI/2,roll:-.05}),e.decals.push({sign:`ad_water`,pos:[1.385,1.55,3.4],yaw:-Math.PI/2,roll:.02}),e.decals.push({sign:`note_lift`,pos:[.28,n0(1)+1.5,-1.468],yaw:0,roll:.05}),e.decals.push({sign:`note_smoke`,pos:[-.98,n0(2)+2.85,5.19],yaw:Math.PI,roll:-.04}),e.decals.push({sign:`g_tsoy`,pos:[-1.39,n0(3)+2.15,2.75],yaw:Math.PI/2}),e.decals.push({sign:`g_spartak`,pos:[-1.39,n0(6)+2.15,2.7],yaw:Math.PI/2}),e.decals.push({sign:`g_lena`,pos:[1.39,n0(5)+2.85,4.35],yaw:-Math.PI/2})}function ev(e){y0(e,{sections:3,far:!1}),E0(e),e.occluder(-31.2,0,-5.2,-10.52,G,t0),e.occluder(10.5,0,-5.2,31.2,G,t0),e.occluder(1.6,0,-5.2,10.5,G,t0),e.occluder(-10.5,0,-5.2,1.6,G,-1.7),e.occluder(-10.5,0,-5.2,-1.6,G,-.3),e.occluder(-10.5,0,-.3,-1.6,.8,t0);for(let t of[-21,21])e.occluder(t-1.4,G,-1.5,t+1.4,G+2.4,t0);for(let t=1;t<=9;t++)e.zone=`flat`+t,w1(e,t,n0(t));e.zone=`s1`;for(let[t,n]of[[-31.4,-22.8],[-19.2,-1.9],[1.9,19.2],[22.8,31.4]]){e.cyl(`oldpaint`,[t,.74,5.62],[n,.74,5.62],.028,.028,8,{tint:W(0xb8963c)});for(let r=t+.5;r<n;r+=3)e.trim(`steel`,r-.015,.7,5.46,r+.015,.78,5.62,{tint:o0})}for(let t of[30,-30])e.decals.push({sign:`street`,pos:[t,4.05,5.514],yaw:0})}var tv=W(0xd9d6cc),nv=W(8224899);W(2763822),W(6109730);var rv=(e,t)=>[e.at-e.w/2,t+(e.y??0),e.at+e.w/2,t+(e.y??0)+e.h];function iv(e,t,n,r,i,a,o,s,c,l=1){let u=m1(l*131+Math.round(t*7+n*13+a)),d=.004,f=e=>s.filter(t=>t.side===e).map(e=>rv(e,a)),p=(a,o,s,c)=>{let l={tint:c,uo:u(),vo:u()};e.skin(a,`z`,n+d,1,[t,o,r,s],f(`n`),l),e.skin(a,`z`,i-d,-1,[t,o,r,s],f(`s`),l),e.skin(a,`x`,t+d,1,[n,o,i,s],f(`w`),l),e.skin(a,`x`,r-d,-1,[n,o,i,s],f(`e`),l)},m=c.low?a+c.low[1]:a;if(c.low&&p(c.low[0],a,m,c.low[2]),p(c.wall,m,a+o,c.tint),c.floor&&e.skin(c.floor,`y`,a+.002,1,[t,n,r,i],[],{tint:c.floorTint}),c.ceil&&e.skin(c.ceil,`y`,a+o-.002,-1,[t,n,r,i]),c.skirt??!0){let o=.02,s={solid:!1,occ:!1,tint:W(3813416)};e.wall(`paint`,`z`,n,n+o,[t,a,r,a+.08],f(`n`),s),e.wall(`paint`,`z`,i-o,i,[t,a,r,a+.08],f(`s`),s),e.wall(`paint`,`x`,t,t+o,[n,a,i,a+.08],f(`w`),s),e.wall(`paint`,`x`,r-o,r,[n,a,i,a+.08],f(`e`),s)}}function K(e,t,n,r,i,a,o,s,c,l,u){let d=l.map(e=>rv({...e,side:`n`},s));e.wall(t,n,r,i,[a,s,o,s+c],d,{tint:u}),l.forEach((t,a)=>{let[o,s,c,l]=d[a],u={solid:!1,occ:!1,tint:t.kind===`shop`?nv:tv},f=(r+i)/2,p=t.kind===`shop`?.06:.07;if(t.kind===`gap`)return;if(t.kind===`door`){e.wall(`paint`,n,r-.02,i+.02,[o-.07,s,o+.01,l+.07],[],u),e.wall(`paint`,n,r-.02,i+.02,[c-.01,s,c+.07,l+.07],[],u),e.wall(`paint`,n,r-.02,i+.02,[o,l-.01,c,l+.07],[],u);return}let m=f-.035,h=f+.035,g=Math.max(1,Math.round((c-o)/(t.kind===`shop`?2.1:.9)));e.wall(`paint`,n,m,h,[o,s,c,s+p],[],u),e.wall(`paint`,n,m,h,[o,l-p,c,l],[],u);for(let t=0;t<=g;t++){let r=o+(c-o-p)*t/g;e.wall(`paint`,n,m,h,[r,s,r+p,l],[],u)}e.skin(`glass`,n,f,1,[o,s,c,l]),n===`z`?e.blocker(o,s,r,c,l,i):e.blocker(r,s,o,i,l,c),t.kind===`window`&&e.wall(`paint`,n,r-.06,i+.06,[o-.04,s-.04,c+.04,s],[],{...u,tint:tv})})}var av=(e,t,n,r,i,a,o,s=`concrete`)=>e.box(s,t,a-o,n,r,a,i);function ov(e,t,n,r,i,a){let o=e.zone,s=a*21/2,[c,l]=i&1?[5.5,s]:[s,5.5];e.zone=t,e.tr={x:n,z:r,r:i},y0(e,{sections:a,far:!0}),e.tr=null,e.zone=o,e.blocker(n-c,0,r-l,n+c,26,r+l),e.occluder(n-c,0,r-l,n+c,26.5,r+l)}function sv(e,t,n,r,i,a,o,s,c,l,u,d={}){let f=e.zone,p=s*c+.6,m=a/2,h=o/2,[g,_]=d.win??[1.5,1.7],v=d.step??3,y=m1(Math.round(n*3+r*7)+77);e.zone=t,e.tr={x:n,z:r,r:i};let b={solid:!1,occ:!1};e.box(l,-m,0,-h,m,p,h,{...b,tint:u,skip:`-y`}),e.trim(`slab`,-m-.25,p,-h-.25,m+.25,p+.35,h+.25),e.trim(`rust`,-m-.3,p+.35,-h-.3,m+.3,p+.4,h+.3),e.trim(d.base??`plaster`,-m-.06,0,-h-.06,m+.06,.7,h+.06,{skip:`-y`});let x=(t,n,r)=>{let i=Math.floor((t-1)/v),a=-((i-1)*v)/2;for(let t=0;t<s;t++)for(let o=0;o<i;o++){let i=a+o*v,s=1+t*c;if(r&&d.front&&!d.front(i,t))continue;let l=i-g/2,u=i+g/2,f=.07,p=Math.floor(y()*997)+.002,m={...b,tint:y()>.5?tv:W(0xb8b4a8)};e.quad(`paint`,n(l-f,s-f,u+f,s+_+f,.02),m);for(let[t,r]of[[l,i-f/2],[i+f/2,u]])e.quad(`fakewin`,n(t,s,r,s+_,.035),b,t===l?[p,0,p+.49,0,p+.49,1,p,1]:[p+.51,0,p+.996,0,p+.996,1,p+.51,1]);e.quad(`rust`,n(l-.1,s-.16,u+.1,s-.09,.09),{...b,tint:nv})}};x(a,(e,t,n,r,i)=>[[e,t,h+i],[n,t,h+i],[n,r,h+i],[e,r,h+i]],!0),x(a,(e,t,n,r,i)=>[[-e,t,-h-i],[-n,t,-h-i],[-n,r,-h-i],[-e,r,-h-i]],!1),x(o,(e,t,n,r,i)=>[[m+i,t,-e],[m+i,t,-n],[m+i,r,-n],[m+i,r,-e]],!1),x(o,(e,t,n,r,i)=>[[-m-i,t,e],[-m-i,t,n],[-m-i,r,n],[-m-i,r,e]],!1),e.tr=null,e.zone=f;let[S,C]=i&1?[h,m]:[m,h];(d.solid??!0)&&(e.blocker(n-S,0,r-C,n+S,p,r+C),e.occluder(n-S,0,r-C,n+S,p,r+C))}var cv=(e,t)=>Math.sin(e*.9+1.3*Math.sin(t*.7))*.5+Math.sin(t*1.7+e*.6)*.3+Math.sin(e*3.1+t*2.3)*.2;function lv(e,t,n,r,i,a=[],o=.5){e.terrain(`soil`,t,n,r,i,o,(e,o)=>{if(e<t-.01||e>r+.01||o<n-.01||o>i+.01)return null;for(let t of a)if(e>t[0]&&e<t[2]&&o>t[1]&&o<t[3])return null;return Math.max(.02,.06+.032*cv(e,o))})}function uv(e,t,n,r,i){let a=r-t>i-n,o=Math.max(1,Math.round((a?r-t:i-n)/2)),s=m1(Math.round(t*7+n*13)+900);for(let c=0;c<o;c++){if(s()<.05)continue;let l=.7+s()*.35,u={tint:[l,l,l],uo:c*.3,occ:!1},d=.012,f=s()*.03-.015;a?e.box(`concrete`,t+(r-t)*c/o+d,-.1,n,t+(r-t)*(c+1)/o-d,.13+f,i,u):e.box(`concrete`,t,-.1,n+(i-n)*c/o+d,r,.13+f,n+(i-n)*(c+1)/o-d,u)}}function dv(e,t,n,r,i,a=2.3){let o=Math.abs(r-t)>Math.abs(i-n),s=o?r-t:i-n,c=Math.max(1,Math.round(s/2.5)),l=m1(Math.round(t*3+n*5)+400);for(let r=0;r<c;r++){let i=s*r/c+.02,u=s*(r+1)/c-.02,d=.75+l()*.3,f={tint:[d,d,d],uo:l()},p=(l()-.5)*.05;o?e.box(`slab`,t+i,0,n-.07+p,t+u,a,n+.07+p,f):e.box(`slab`,t-.07+p,0,n+i,t+.07+p,a,n+u,f)}}var fv=[8006180,0xb5b0a0,3493994,6975824,0x9a9c9c,9075260,3820100];function pv(e,t,n,r,i){e.prop(`car`,t,0,n,r,{tint:W(fv[i%fv.length])})}function mv(e,t,n,r=0){e.prop(`lamppost`,t,0,n,r,{solid:!1}),e.blocker(t-.14,0,n-.14,t+.14,4,n+.14),e.lamps.push({pos:[t-Math.sin(r)*1.8,8.55,n-Math.cos(r)*1.8],power:60,on:!0,kind:`street`})}var hv=[`tree1`,`birch1`,`tree2`,`cherry`,`tree3`,`birch2`];function gv(e,t,n,r,i=.85){let a=e.zone,o=m1(r*91+5);e.zone=`trees`+(t<0?`W`:`E`);let s=hv[r%6];s===`cherry`&&(i=1.05+o()*.2),e.prop(s,t,0,n,o()*6.28,{s:[i,i*(.94+o()*.16),i],solid:!1}),e.blocker(t-.18,0,n-.18,t+.18,3,n+.18),e.zone=a}function _v(e,t,n,r,i,a,o=1.1,s=!1){let[c,l]=i===`x`?[.62,.07]:[.07,.62];e.trim(`paint`,t-c-.03,n-.05,r-l-.03,t+c+.03,n,r+l+.03,{tint:tv}),e.trim(a?`lamp`:`frosted`,t-c,n-.085,r-l*.55,t+c,n-.05,r+l*.55,{tint:a?[.8,1.15,1.9]:[1,1,1]}),a&&e.lamps.push({pos:[t,n-.2,r],power:o,on:!0,flicker:s})}function vv(e,t,n,r,i,a,o,s,c,l,u=`floor`){for(let d=0;d<c;d++){let f=r+n*l*d,p=r+n*l*(d+1),m=Math.min(f,p),h=Math.max(f,p),g=o+s*(d+1)/c,_=Math.max(o,g-.42);t===`z`?e.box(u,i,_,m,a,g,h,{uo:d*.13}):e.box(u,m,_,i,h,g,a,{uo:d*.13})}}function yv(e,t,n,r,i,a,o=a,s=W(3365212)){let c=Math.hypot(r-t,i-n),l=Math.max(2,Math.round(c/.28));e.cyl(`wood`,[t,a+1,n],[r,o+1,i],.028,.028,8,{tint:[.75,.7,.68]});for(let c=0;c<=l;c++){let u=c/l,d=t+(r-t)*u,f=n+(i-n)*u,p=a+(o-a)*u;e.cyl(`paint`,[d,p,f],[d,p+1,f],.009,.009,5,{tint:s,caps:!1})}a===o&&e.blocker(Math.min(t,r)-.04,a,Math.min(n,i)-.04,Math.max(t,r)+.04,a+1.05,Math.max(n,i)+.04)}function bv(e,t,n,r,i,a,o,s,c={}){e.doors.push({hinge:[t,n,r],axis:i,dir:a,width:o,height:c.height??2.04,swing:c.swing??1.6,model:c.model??`door_room`,tint:c.tint??[1,1,1],locked:c.locked??!1,label:s})}function xv(e,t,n,r,i){e.prop(`desk`,t,n,r,i);let a=Math.cos(i),o=Math.sin(i);e.lamps.push({pos:[t-.29*a-.06*o,n+1.02,r+.29*o-.06*a],power:.16,on:!0,kind:`room`,minor:!0})}var q=Math.PI,Sv={wall:`concrete`,floor:`cracked`,ceil:`concrete`,skirt:!1},Cv={wall:`white`,low:[`green`,1.4],floor:`floor`,ceil:`concrete`,skirt:!1},wv={wall:`white`,tint:[1.1,1.08,1.02],floor:`floor`,floorTint:[1.35,1.3,1.22],ceil:`white`},Tv={wall:`white`,low:[`blue`,1.5],floor:`linoleum`,ceil:`white`},J=Math.PI,Ev=(e,t,n,r,i,a=0)=>e.skin(`asphalt`,`y`,a,1,[t,n,r,i]),ey=(e,t,n,r,i,a=.012)=>e.skin(`cracked`,`y`,a,1,[t,n,r,i]);function ty(e,t,n,r){let i=n+r*1.6;e.box(`concrete`,t-1.7,0,n-1.6,t+1.7,2.6,n+1.6),e.box(`slab`,t-2,2.6,n-1.95,t+2,2.82,n+1.95),e.trim(`green`,t-.55,.06,Math.min(i,i+r*.05),t+.55,2.1,Math.max(i,i+r*.05));for(let n of[-.62,.55])e.trim(`steel`,t+n,.05,Math.min(i,i+r*.08),t+n+.07,2.17,Math.max(i,i+r*.08),{tint:nv});e.trim(`steel`,t+.32,1,Math.min(i,i+r*.12),t+.42,1.12,Math.max(i,i+r*.12),{tint:nv}),e.decals.push({sign:`s_shelter`,pos:[t,2.4,i+r*.09],yaw:r>0?0:J,s:1.15}),e.blocker(t-1.7,0,n-1.7,t+1.7,2.6,n+1.7)}var ny={wall:`white`,low:[`blue`,1.5],floor:`linoleum`,ceil:`white`},ry={wall:`white`,low:[`mosaic`,1.7,[1.5,1.6,1.6]],floor:`linoleum`,ceil:`white`},Y=Math.PI,iy=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},ay={x:-3.2+1.8,z:4.5},oy={x:9.4,z:-4.5},sy=[738,1010],cy=1185,X=e=>45*Math.cos(Y*(e-420)/460),ly=e=>iy(95,40,Math.abs(e-420))+iy(95,40,Math.abs(e-880)),uy=e=>(1.9*Math.sin(e/88)+.7*Math.sin(e/31+2))*(1-Math.min(1,ly(e))),dy=e=>X(e)-52*Math.sin(Y*(e-sy[0])/(sy[1]-sy[0]))**.8,fy=(e,t)=>e>sy[0]&&e<sy[1]?Math.abs(t-dy(e)):99,py=(e,t)=>e>386&&e<454&&t>X(420)+3&&t<X(420)+31;function my(e,t){let n=Math.abs(t-X(e)),r=uy(e),i=fy(e,t);if(n<4.3)return r;if(py(e,t))return 0;let a=-.55*iy(4.6,6.6,n)*(1-iy(7.4,10.5,n)),o=iy(12,55,n),s=r+a+o*(2.2*Math.sin(e/37+t/29)+1.6*Math.sin(t/17-e/61)+.8+iy(50,130,n)*5)+.07*cv(e*.6,t*.6)*iy(6,12,n);i<9&&(s+=(r+.05*cv(e*.5,t*.5)-s)*(1-iy(2.6,9,i)));let c=Math.max(0,Math.abs(e-420)-34,X(420)-t,t-X(420)-31);return c<14&&t>X(420)&&(s*=iy(0,14,c)),s}var hy=(e,t)=>Math.abs(t-X(e))<4.4||py(e,t)?1:fy(e,t)<3?.45:.25;function gy(e){let t=null;for(let n=10;n<cy;n+=44){let r=X(n)-13,i=my(n,r),a=[n,i+7.1,r];if(fy(n,r)<5)t=null;else{e.cyl(`wood`,[n,i-.3,r],[n,i+7.4,r],.13,.1,8,{tint:[.62,.58,.54],solid:!0}),e.box(`wood`,n-.05,i+6.9,r-.85,n+.05,i+7.02,r+.85,{tint:[.55,.5,.46],solid:!1,occ:!1});for(let o of[-.75,.75])if(e.cyl(`ceramic`,[n,i+7.02,r+o],[n,i+7.16,r+o],.035,.03,8,{tint:W(0xd8d4c8)}),t)for(let n=0,r=[t[0],t[1],t[2]+o];n<8;n++){let i=(n+1)/8,s=[t[0]+(a[0]-t[0])*i,t[1]+(a[1]-t[1])*i-2.6*i*(1-i),t[2]+(a[2]-t[2])*i+o];e.cyl(`rubber`,r,s,.013,.013,3,{tint:W(1250325),caps:!1}),r=s}t=a}}}var _y=Math.PI,vy=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},yy=(e,t)=>Math.exp(-((e/t)**2)),by=326,xy=e=>9*Math.sin(e/62)*(1-vy(225,288,e)),Sy=e=>.8*Math.sin(e/47)*(1-vy(215,285,e)),Cy=e=>313+7*Math.sin(e/26)*vy(9,30,Math.abs(e));function wy(e,t){let n=Math.abs(t-xy(e)),r=Sy(e),i=1-vy(6.5,12.5,Math.abs(e-Cy(t))),a=-.4*vy(3.9,5.6,n)*(1-vy(6.6,9.5,n)),o=vy(9,45,n)*(1-vy(385,405,e)),s=n<3.4?r:r+a+o*(1.9*Math.sin(e/31+t/24)+1.3*Math.sin(t/15-e/52)+.9+vy(40,70,n)*3)+.06*cv(e*.6,t*.6)*vy(5,10,n);return i>0&&(s+=(-3.3-.3*Math.sin(t/4)-s)*i),s}var Ty=(e,t)=>Math.abs(t-xy(e))<3.6?.9:.25,Ey=(e,t)=>.05+.4*vy(110,170,e)*(1-vy(250,310,e))+.5*yy(Math.hypot(e-206,t-xy(206)-9),11)+.22*yy(e-Cy(t),8)*vy(6,12,Math.abs(t)),e2={x:-15,z:13.4},t2={x:7.5,z:2.2},n2=[13.2,0,-2.2],r2=(e,t)=>.07+.5*yy(Math.hypot(e-38,t+22),14)+.12*vy(10,46,e),i2=3.6,Z=-3.2,a2={x:33.2,y:5.02,z:6.9,step:.3},o2=[-3.5,0,10.5],s2=[-2.4,Z,7.4],c2=[32.2,4.38,-3],l2=[[-2.4,7.4],[-7,8.5],[-11,8.5],[-13.5,8.5],[-21,8.5],[-28.2,8.5]],u2=(e,t,n)=>t<-.6?.06:e>28.2?.05:e<-20?.04:.1+1.25*yy(Math.hypot(e-7,n+3),7.2),d2={wall:`plaster`,low:[`green`,2.2],floor:`floor`,floorTint:[1.05,1,.95],ceil:null,skirt:!1},f2={wall:`white`,low:[`mosaic`,1.9,[1.5,1.6,1.6]],floor:`floor`,ceil:`white`,skirt:!1},p2={wall:`concrete`,low:[`green`,1.3],floor:`cracked`,ceil:`concrete`,skirt:!1},m2=W(7304054),h2=W(1250325),g2={x0:-46,x1:46,z0:-27,z1:42.6},_2={x0:7.86,x1:26.14,z1:20.34},v2=15.14,y2=35.86;function b2(e,t){return Math.sin(e*.9+1.3*Math.sin(t*.7))*.5+Math.sin(t*1.7+e*.6)*.3+Math.sin(e*3.1+t*2.3)*.2}function x2(e,t){return t>6.95&&t<8.82?Math.abs(e)<32.6&&[-21,0,21].every(t=>Math.abs(e-t)>3.85):t>v2&&t<y2?Math.abs(e)>39.9||Math.abs(e)<1.35&&t<24.1?!1:!(e>_2.x0-.1&&e<_2.x1+.1&&t<_2.z1+.1):t<-6.85&&t>-13.95&&Math.abs(e)<60}function S2(e,t){let n=.05+.028*b2(e,t);return t>v2&&t<y2&&(n-=.05*Math.exp(-(((e+10.5)/3)**2)-((t-25.4)/1.6)**2)),Math.max(.012,n)}function C2(e){e.zone=`ground`;let t=(t,n,r,i,a,o)=>e.skin(t,`y`,o,1,[n,r,i,a]);t(`soil`,-420,-420,420,420,-.06),t(`cracked`,-32.7,5.46,32.7,6.95,.01),t(`cracked`,-32.7,-6.85,32.7,-5.46,.01),t(`cracked`,-32.7,-5.46,-31.46,5.46,.01),t(`cracked`,31.46,-5.46,32.7,5.46,.01);for(let e of[-21,0,21])t(`cracked`,e-3.85,6.95,e+3.85,9,.012);t(`asphalt`,-80,9,80,15,0),t(`asphalt`,-46,15,-40,110,0),t(`asphalt`,40,15,46,110,0),t(`asphalt`,8,15,26,20.2,0),t(`asphalt`,-40,36,40,43.4,0),t(`asphalt`,-80,-19,80,-14,0),t(`cracked`,-1.35,15,1.35,24.1,.005);let n=(t,n,r,i)=>{let a=r-t>i-n,o=Math.max(1,Math.round((a?r-t:i-n)/1.5)),s=m1(Math.round(t*7+n*13)+900);for(let c=0;c<o;c++){if(s()<.05)continue;let l=.7+s()*.35,u={tint:[l,l,l],uo:c*.3},d=.012,f=s()*.03-.015;a?e.box(`concrete`,t+(r-t)*c/o+d,-.1,n+f,t+(r-t)*(c+1)/o-d,.13+f,i+f,u):e.box(`concrete`,t+f,-.1,n+(i-n)*c/o+d,r+f,.13+f,n+(i-n)*(c+1)/o-d,u)}};n(-80,8.86,-24.8,9),n(-17.2,8.86,-3.8,9),n(3.8,8.86,17.2,9),n(24.8,8.86,80,9),n(-40,15,-1.4,15.14),n(1.4,15,8,15.14),n(26,15,40,15.14),n(8,20.2,26,20.34),n(7.86,15,8,20.3),n(26,15,26.14,20.3),n(-40,35.86,40,36);let r=(t,n,r,i,a)=>e.terrain(`soil`,t,n,r,i,a,(e,t)=>x2(e,t)?S2(e,t):null);r(-40,15.15,40,35.85,.36);for(let[e,t]of[[-32.6,-24.9],[-17.1,-3.9],[3.9,17.1],[24.9,32.6]])r(e,6.96,t,8.82,.24);r(-60,-13.94,60,-6.86,.8),e.zone=`yard`;let i=(t,n,r,i)=>e.prop(`car`,t,0,n,r,{tint:W(i)});i(11,17.5,Math.PI+.04,8006180),i(17.2,17.8,.03,0xb5b0a0),i(22.8,17.4,Math.PI-.05,3493994),i(-12.4,13.5,Math.PI/2+.02,6975824),i(31,10.5,-Math.PI/2,0x9a9c9c),e.prop(`swing`,-10.5,0,25.4,0,{solid:!1});for(let t of[-12.5,-8.5])e.blocker(t-.08,0,24.5,t+.08,1.5,26.3);e.prop(`slide`,-4.6,0,26.2,.1,{solid:!1}),e.blocker(-4.95,0,24.5,-4.25,1.9,28.4),e.prop(`mushroom`,4.3,0,27.6,.05,{solid:!1});for(let[t,n,r,i]of[[2.9,26.2,5.7,26.34],[2.9,28.86,5.7,29],[2.9,26.2,3.04,29],[5.56,26.2,5.7,29],[4.2,27.5,4.4,27.7]])e.blocker(t,0,n,r,i-n<.3&&r-t<.3?2:.3,i);e.prop(`climber`,-18.5,0,24.4,.04,{solid:!1});for(let t of[-19.1,-17.9])for(let n of[22.6,26.2])e.blocker(t-.06,0,n-.06,t+.06,2.1,n+.06);e.prop(`rugbar`,29.6,0,22.2,.06,{solid:!1});for(let t of[28.3,30.9])e.blocker(t-.06,0,22.14,t+.06,1.9,22.26);e.prop(`bench`,-6.6,0,29.6,Math.PI+.1),e.prop(`bench`,1.9,0,25.6,-1.3),e.prop(`urn`,-5.2,0,29.8,0),T2(e),E2(e,33,25.5),e4(e,-33.5,18.6);let a=[-52,-27,-2.9,27.8,52];a.forEach(t=>{e.prop(`lamppost`,t,0,16.3,0,{solid:!1}),e.blocker(t-.14,0,16.16,t+.14,4,16.44),e.lamps.push({pos:[t,8.55,14.5],power:60,on:!0,kind:`street`})});for(let[t,n]of[[-14.6,31.8],[17.5,31.2]])e.prop(`lamppost`,t,0,n,0,{s:[.9,.72,.9],solid:!1}),e.blocker(t-.13,0,n-.13,t+.13,4,n+.13),e.lamps.push({pos:[t,6.15,n-1.62],power:34,on:!0,kind:`street`});for(let t=0;t+1<a.length;t++)for(let n of[-.55,0,.55])w2(e,[a[t]+n,7.83,16.3+(n?0:.12)],[a[t+1]+n,7.83,16.3+(n?0:.12)],.6+Math.abs(n)*.2);w2(e,[-8,26.8,5.4],[-27,7.8,16.3],1.4),w2(e,[16,26.8,5.4],[27.8,7.8,16.3],1.2),w2(e,[-20,26.8,5.4],[-36,27,60],2);for(let t of[-21,0,21])for(let n of[-1,1])for(let r=0;r<4;r++){let i=t+n*(4.6+r*1.05);Math.abs(i)>31.5||(e.prop(`tyre`,i,-.05,8.36,r*37%5*.05-.1,{tint:W([0x9c6a5c,0xb09a64,7111318,7638136][(r+ +(n>0))%4]),solid:!1}),e.blocker(i-.32,0,8.28,i+.32,.3,8.46))}for(let t of[-21,0,21])for(let n of[-1,1])for(let r=0;r<4;r++){let i=t+n*(4.6+r*1.05);Math.abs(i)<31.5&&e.prop(`flowerbed`,i,-.02,8.36,r*1.7+t,{solid:!1})}let o=[`tree1`,`birch1`,`tree2`,`tree3`,`birch2`],s=m1(11);[[-28,7.9],[-14,7.9],[-9.3,7.9],[8.6,7.9],[13.2,7.9],[28.6,7.9],[-34,22],[-25,27],[-21.5,19.2],[-6.8,33.4],[6.4,23.4],[12,27.5],[22.5,25.5],[30,33.2],[-32,33],[-18,33.6],[9.5,33.5],[23,33.8],[37,20],[-37,29],[-26,20.5],[-24,-11],[-12,-11],[2,-10.5],[14,-11.5],[27,-11],[-36,3],[36,1],[-45,-9],[45,-10]].forEach(([t,n],r)=>{e.zone=n<5?`treesBack`:`treesFront`;let i=n>5&&n<9,a=(i?.62:.86)+s()*.28,c=i?r%2==1:r===9||r===13;e.prop(c?`cherry`:o[r%5],t,0,n,s()*6.28,{s:c?.95+s()*.25:[a,a*(.94+s()*.16),a],solid:!1}),e.blocker(t-.18,0,n-.18,t+.18,3,n+.18)});for(let[t,n]of[[-30.5,8],[-26,7.8],[-11.6,7.8],[11,7.9],[15.4,7.9],[30.6,7.8],[-38.8,24],[-38.5,18],[35,29.5],[30.4,28],[-29.5,21],[38.6,31]])e.prop(s()>.55?`lilac`:`shrub`,t,0,n,s()*6,{s:.8+s()*.4,solid:!1});for(let[t,n]of[[-36.5,33],[-12,34.6],[26.6,30],[8,22.5],[-29,16.4],[34,22]])e.prop(`lilac`,t,0,n,s()*6,{s:.85+s()*.3,solid:!1});let c=(t,n,r,i,a)=>{e.zone=t,e.tr={x:n,z:r,r:i},y0(e,{sections:a,far:!0,back:!1}),e.tr=null};c(`far0`,4,88,2,3),c(`far1`,-70,46,1,2),c(`far2`,70,50,3,2),c(`far3`,-8,-48,0,3)}function w2(e,t,n,r){let i=t;for(let a=1;a<=14;a++){let o=a/14,s=[t[0]+(n[0]-t[0])*o,t[1]+(n[1]-t[1])*o-r*4*o*(1-o),t[2]+(n[2]-t[2])*o];e.cyl(`rubber`,i,s,.014,.014,3,{tint:h2,caps:!1}),i=s}}function T2(e){let t=m1(77),n=[0xffffff,0xc8b8ac,0x9aa89a,0xa8b0b4,0xd8c8b0];for(let r=0;r<20;r++){let i=-35+r*3.5,a=.8+t()*.35,o=W(n[Math.floor(t()*n.length)]),s=[o[0]*a,o[1]*a,o[2]*a],c=.96+t()*.1;e.box(`rust`,i,0,43.46,i+3.35,2.28*c,49,{tint:s,uo:t(),vo:t()}),e.prop(`garage`,i+1.675,0,43.44,0,{tint:s,s:[1,c,1],solid:!1}),e.trim(t()>.5?`asbestos`:`bitumen`,i-.06,2.3*c,43.1,i+3.41,2.3*c+.06,49.1,{uo:t()})}}function E2(e,t,n){e.box(`plaster`,t-2.5,0,n-2,t+2.5,3.1,n+2),e.box(`slab`,t-2.7,3.1,n-2.2,t+2.7,3.28,n+2.2);for(let r of[-1.45,.45]){e.trim(`green`,t+r,.1,n-2.05,t+r+1,2.15,n-2,{uo:r}),e.trim(`steel`,t+r-.05,.08,n-2.06,t+r+1.05,.14,n-2,{tint:m2}),e.trim(`steel`,t+r-.05,2.15,n-2.06,t+r+1.05,2.21,n-2,{tint:m2});for(let i=0;i<5;i++)e.trim(`green`,t+r+.2,1.5+i*.07,n-2.07,t+r+.8,1.54+i*.07,n-2.04,{tint:[.7,.7,.7]})}e.decals.push({sign:`danger`,pos:[t-.95,1.2,n-2.06],yaw:Math.PI}),e.decals.push({sign:`tp`,pos:[t,2.6,n-2.01],yaw:Math.PI})}function e4(e,t,n){e.box(`cracked`,t-3.2,0,n-1.2,t+3.2,.08,n+1.4),e.box(`slab`,t-3.2,.08,n+1.2,t+3.2,1.6,n+1.35);for(let r of[-3.2,3.05])e.box(`slab`,t+r,.08,n-1,t+r+.15,1.6,n+1.2);let r=[0xffffff,0xb8a898,0xd8e0d8];for(let i=0;i<3;i++)e.prop(`bin`,t-1.9+i*1.75,.08,n+.4+(i===1?-.15:0),[.05,-.12,.2][i],{tint:W(r[i])});e.prop(`bags`,t+2.4,.08,n-.5,1.2),e.prop(`bags`,t-.9,.08,n-.75,3.4,{s:.8}),e.prop(`sofa`,t+4.6,0,n+.5,-.35,{tint:W(7166536)}),e.prop(`tv`,t-4.3,0,n+.6,.5,{s:.9})}var t4={min:[0,-999,0],cell:.1,size:[2,2,2]},n4=-Math.PI/2,r4=Math.PI/2,i4=(e,t,n,r,i,a)=>e>n&&e<i&&t>r&&t<a,a4={home:{title:`Улица Строителей`,build:e=>{ev(e),C2(e)},volumes:[{min:[-33,-.25,-8],cell:.25,size:[264,124,76]},{min:[-48,-.5,6.5],cell:.5,size:[192,24,80]}],open:[-12.75,6.75,26.75],bounds:g2,ground:0,power:0,spawns:{bed:[-9.84,12.2,3.3,0],yard:[.3,0,23.5,.06],road:[42,0,12,r4]},inside:(e,t,n)=>Math.abs(e)<31.5&&Math.abs(n)<5.35&&t<28.6&&(t<26.2||Math.abs(e)<1.5&&n>-1.5),blocks:[[-31.5,31.5,26.5,-5.5,5.5],[-28,36,26.5,82,94],[-76,-64,26.5,25,67],[64,76,26.5,29,71],[-40,24,26.5,-54,-42]]},district:{title:`Жилой район`,build:function(e){e.zone=`ground`,e.skin(`soil`,`y`,-.06,1,[-420,-420,420,420]),Ev(e,-140,-5,140,5),ey(e,-140,-8.6,140,-5.2),ey(e,-140,5.2,140,8.6),ey(e,-36,-15,-10,-8.6),ey(e,-8,-18.4,-2,-8.6),ey(e,53,8.6,59,18.4);for(let t of[-70.5,-49.5,13,34,55])ey(e,t-2,-18.5,t+2,-8.6);for(let t of[-65,-44,-23,19.5,40.5])ey(e,t-2,8.6,t+2,18.5);for(let t of[-5.2,5.05])uv(e,-90,t,90,t+.15);lv(e,-90,-18.4,-36.2,-8.7,[[-72.5,-20,-68.5,-8],[-51.5,-20,-47.5,-8]]),lv(e,-1.9,-18.4,90,-8.7,[[11,-20,15,-8],[32,-20,36,-8],[53,-20,57,-8]]),lv(e,-90,8.7,52.8,18.4,[[-67,8,-63,20],[-46,8,-42,20],[-25,8,-21,20],[17.5,8,21.5,20],[38.5,8,42.5,20]]),lv(e,59.2,8.7,90,18.4),ov(e,`farA`,-60,-24,0,2),ov(e,`farB`,34,-24,0,3),ov(e,`farC`,-44,24,2,3),ov(e,`farD`,30,24,2,2),ov(e,`farE`,118,-30,3,2),ov(e,`farF`,-118,26,1,2),ov(e,`farG`,-10,74,2,3),ov(e,`farH`,-14,-72,0,3);let t=3.3,n=.12,r=-19.5;e.zone=`shop`,e.box(`concrete`,-34.2,0,-27.2,-11.8,n,-14.1);let i={at:-27,w:1.1,h:2.25,kind:`door`},a=[{at:-30.8,w:4.6,h:2.1,y:.5,kind:`shop`},{at:-23,w:5,h:2.1,y:.5,kind:`shop`}],o={at:-15.7,w:1.1,h:2.25,kind:`door`},s=[{at:-13.5,w:2,h:1.9,y:.6,kind:`shop`},{at:-17.9,w:2,h:1.9,y:.6,kind:`shop`}];K(e,`plaster`,`z`,-15.3,-15,-34,-12,n,t,[i,...a,o,...s],[1.1,1.06,.95]),K(e,`plaster`,`z`,-27,-26.7,-34,-12,n,t,[]),K(e,`plaster`,`x`,-34,-33.7,-26.7,-15.3,n,t,[]),K(e,`plaster`,`x`,-12.3,-12,-26.7,-15.3,n,t,[]),K(e,`white`,`x`,r,-19.35,-26.7,-15.3,n,t,[]),av(e,-34.5,-27.4,-11.5,-13.7,3.67,.25,`slab`),e.trim(`bitumen`,-34.52,3.67,-27.42,-11.48,3.42+.3,-13.68);let c=[{side:`s`,...i},...a.map(e=>({side:`s`,...e}))],l=[{side:`s`,...o},...s.map(e=>({side:`s`,...e}))];iv(e,-33.7,-26.7,r,-15.3,n,t,c,ny),iv(e,-19.35,-26.7,-12.3,-15.3,n,t,l,ry,3),bv(e,-27.52,n,-15.15,`x`,1,1.04,`Продукты`,{model:`door_wood`,swing:1.7,height:2.2}),bv(e,-16.22,n,-15.15,`x`,1,1.04,`Аптека`,{model:`door_wood`,swing:1.7,height:2.2,tint:W(0xb8c8b8)}),e.decals.push({sign:`s_food`,pos:[-27,2.94,-14.988],yaw:0},{sign:`s_med`,pos:[-15.7,2.94,-14.988],yaw:0});for(let t=0;t<4;t++)e.prop(`rack`,-32.5+t*1.95,n,-26.45,0);e.prop(`rack2`,-31.2,n,-22.6,J/2),e.prop(`rack2`,-28.6,n,-22.6,J/2),e.prop(`rack2`,-31.2,n,-20.2,J/2),e.prop(`rack2`,-28.3,n,-19.7,J/2+.5,{roll:0}),e.prop(`till`,-22.2,n,-18.6,-J/2),e.prop(`cart`,-24.2,n,-16.8,.8),e.prop(`cart`,-25,n,-21.6,2.2),e.prop(`crate`,-20.4,n,-25.7,.1),e.prop(`crate`,-20.5,.76,-25.7,.4),e.prop(`crate`,-21.4,n,-25.9,-.1),e.prop(`debris`,-26.6,n,-19.2,1,{solid:!1,s:.8}),e.prop(`medcab`,-18.5,n,-26.44,0),e.prop(`medcab`,-17.6,n,-26.44,0),e.prop(`medcab`,-14,n,-26.44,0),e.prop(`medcab`,-13.1,n,-26.44,0),e.prop(`till`,-16.4,n,-22,0),e.prop(`till`,-14.6,n,-22,0),e.prop(`seats`,-18.9,n,-18,J/2),e.prop(`planter`,-12.9,n,-16.2,0,{s:.8});for(let[t,n]of[[-30,-20],[-24,-20],[-30,-24],[-15.7,-19],[-15.7,-24.5]])_v(e,t,3.42,n,`x`,!1);e.zone=`yard`,e.prop(`bus`,6.4,0,.2,.12),e.blocker(4.6,0,-5.4,8.2,3,5.6),dv(e,6.4,-18.5,6.4,-5.2),dv(e,6.4,5.4,6.4,18.5),e.prop(`barrier`,2.6,0,-2.6,J/2),e.prop(`barrier`,2.4,0,-.3,J/2+.1),e.prop(`barrier`,2.7,0,2.2,J/2-.08),e.prop(`barrier`,10.4,0,1.4,J/2),e.decals.push({sign:`s_closed`,pos:[2.34,1,-.3],yaw:-J/2+.1}),ty(e,-5,-16.6,1),ty(e,56,16.6,-1);for(let[t,n]of[[-92,-81],[-39,-34.3],[-11.7,2.5],[65.5,92]])dv(e,t,-18.6,n,-18.6);for(let[t,n]of[[-92,-75.5],[-12.5,9],[51,92]])dv(e,t,18.6,n,18.6);[[-72,-3.2,J/2],[-52,3.3,-J/2],[-38,-3.4,J/2+.06],[-17,3.2,-J/2-.1],[-8,-2.6,J/2+.5],[18,3.2,-J/2],[29,-3.1,J/2],[48,3.4,-J/2+.05],[64,-1,.4],[76,3.3,-J/2]].forEach(([t,n,r],i)=>pv(e,t,n,r,i)),e.prop(`stop`,-52,0,-10.2,0),e.decals.push({sign:`s_stop`,pos:[-52,2.48,-8.94],yaw:0}),e.prop(`kiosk`,-42,0,-11,0),e.prop(`stop`,40,0,10.2,J),e.cyl(`paint`,[80,0,-6.5],[80,2.9,-6.5],.04,.04,8,{tint:nv,solid:!0}),e.decals.push({sign:`s_center`,pos:[79.94,2.5,-6.5],yaw:-J/2,s:1.2});for(let[t,n,r]of[[-68,10,J],[-30,10,J],[12,-10,0],[60,-10,0]])e.prop(`bench`,t,.05,n,r);for(let[t,n,r]of[[-10,2,.3],[-9.4,1.4,1.4],[-20,-10.2,2],[44,-6.6,1],[10.6,-3.4,.5]])e.prop(`bags`,t,0,n,r,{s:.8,solid:!1});e.prop(`bike`,-33,.02,12.2,.6,{roll:.06,solid:!1}),e.prop(`bin`,-37.5,.02,-14.2,.1),e.prop(`bin`,-37.4,.02,-15.8,-.1,{tint:W(0xb8a898)});for(let t of[-80,-55,-28,-1,26,53,80])mv(e,t,7.4);[[-77,-13],[-64,-13.5],[-56,-13],[20,-13],[42,-14],[61,-13],[72,-13.4],[84,-13],[-72,13],[-56,13.6],[-33,13],[-16,13.5],[-4,13],[14,13],[33,13.6],[47,13],[66,13.4],[78,13]].forEach(([t,n],r)=>gv(e,t,n,r,.7+r%4*.07));for(let[t,n]of[[-80,11],[-60,10.4],[-38,11],[2,11],[28,11],[70,10.6],[-86,-11],[24,-10.6],[50,-11],[80,-10.6]])e.prop(Math.round(t)%4==0?`lilac`:`shrub`,t,.05,n,t,{s:.9,solid:!1})},volumes:[{min:[-36,-.25,-28.5],cell:.25,size:[104,20,64]},{min:[-92,-.5,-19],cell:.5,size:[368,14,76]}],open:[-20,5.5,2],bounds:{x0:-90,x1:90,z0:-26.7,z1:18.2},ground:0,power:0,spawns:{west:[-84,0,0,n4],shelter:[-5,0,-13.6,Math.PI],exit:[56,0,13.6,0],east:[83,0,0,r4]},inside:(e,t,n)=>t<3.4&&i4(e,n,-33.8,-26.8,-12.2,-15.2),blocks:[[-81,-39,26.5,-29.5,-18.5],[2.5,65.5,26.5,-29.5,-18.5],[-75.5,-12.5,26.5,18.5,29.5],[9,51,26.5,18.5,29.5]],sees:(e,t,n,r)=>e!==`shop`||Math.hypot(t+23,r+18)<75},cellar:{title:`Убежище`,gain:1.25,build:function(e){let t=2.5,n=6.8,r=9.4;e.zone=`cellar`,e.box(`concrete`,-.3,-.2,-.3,62.3,0,16.3),e.box(`concrete`,-.3,t,-.3,62.3,2.8,16.3),K(e,`concrete`,`z`,-.3,0,-.3,62.3,0,t,[]),K(e,`concrete`,`z`,16,16.3,-.3,62.3,0,t,[]),K(e,`concrete`,`x`,-.3,0,0,16,0,t,[]),K(e,`concrete`,`x`,62,62.3,0,16,0,t,[]);let i=[[0,4,null,Sv],[4.2,17,10,Cv],[17.2,34,25,Cv],[34.2,45,39,Sv],[45.2,62,null,Sv]],a=[[0,4,null,Sv],[4.2,13,8,Sv],[13.2,22,18,Sv],[22.2,45,30,Sv],[45.2,62,null,Sv]];for(let[o,s]of[[i,`n`],[a,`s`]]){K(e,`concrete`,`z`,s===`n`?6.6:r,s===`n`?n:9.6,0,62,0,t,o.filter(e=>e[2]!==null).map(e=>({at:e[2],w:1,h:2.05,kind:`door`})));for(let[n,r,i,a]of o){let o=s===`n`?0:9.6,c=s===`n`?6.6:16;r<62&&K(e,`concrete`,`x`,r,r+.2,o,c,0,t,[]),i!==null&&iv(e,n,o,r,c,0,t,[{side:s===`n`?`s`:`n`,at:i,w:1,h:2.05}],a,n+3)}}iv(e,0,n,62,r,0,t,[...i.filter(e=>e[2]!==null).map(e=>({side:`n`,at:e[2],w:1,h:2.05})),...a.filter(e=>e[2]!==null).map(e=>({side:`s`,at:e[2],w:1,h:2.05}))],Cv,9);for(let[t,r]of[[10,1],[25,1],[39,1]])e.skin(`floor`,`y`,.003,1,[t-.5,6.6,t+.5,n]);for(let t of[8,18,30])e.skin(`floor`,`y`,.003,1,[t-.5,r,t+.5,9.6]);bv(e,9.54,0,6.7,`x`,1,.92,`Спальный отсек`,{model:`door_wood`,swing:1.7}),bv(e,24.54,0,6.7,`x`,1,.92,`Общий зал`,{model:`door_wood`,swing:1.7}),bv(e,38.54,0,6.7,`x`,1,.92,`Щитовая`,{model:`door_roof`,swing:1.7}),bv(e,7.54,0,9.5,`x`,1,.92,`Кладовая`,{model:`door_wood`,swing:-1.7}),bv(e,17.54,0,9.5,`x`,1,.92,`Кладовая 2`,{model:`door_wood`,swing:-1.7}),bv(e,29.54,0,9.5,`x`,1,.92,`Водомерный узел`,{model:`door_wood`,swing:-1.7});for(let[i,a]of[[n,7.35],[8.85,r]])e.box(`concrete`,46,0,i,46.5,t,a,{tint:[.8,.8,.78]});e.box(`concrete`,46,2.12,7.35,46.5,t,8.85,{tint:[.8,.8,.78]}),bv(e,46.25,0,7.37,`z`,1,1.46,`Гермодверь`,{model:`door_iron`,swing:-1.6,height:2.1});for(let[i,a]of[[3.4,-1],[58.6,1]]){vv(e,`x`,a,i,n,r,0,.6,4,.56,`floor`);let o=i+a*2.24;e.trim(`green`,Math.min(o+a*1,o+a*1.08),.6,7.5,Math.max(o+a*1,o+a*1.08),t,8.700000000000001),e.box(`floor`,Math.min(o,o+a*1.2),.2,n,Math.max(o,o+a*1.2),.6,r)}e.decals.push({sign:`s_exit`,pos:[46,2.3,8.1],yaw:-q/2},{sign:`s_power`,pos:[39,2.22,6.81],yaw:0},{sign:`danger`,pos:[39.9,1.6,6.81],yaw:0});for(let[t,n,r]of[[7.05,.09,`rust`],[7.3,.055,`paint`],[9.18,.07,`rust`]])e.cyl(r,[0,2.28,t],[46,2.28,t],n,n,10,{tint:W(0x9a948a)}),e.cyl(r,[46.5,2.28,t],[62,2.28,t],n,n,10,{tint:W(0x9a948a)});for(let n=2;n<62;n+=3.5)Math.abs(n-46)>1&&e.trim(`steel`,n,2.16,6.8999999999999995,n+.04,t,7.42,{tint:nv});for(let t=0;t<5;t++)e.prop(`bunk`,5.6+t*2.25,0,.55,0);e.prop(`bunk`,4.8,0,3.6,q/2),e.prop(`crate`,15.9,0,4.2,.2),e.prop(`crate`,15.8,.64,4.2,.5),e.prop(`gasmask`,15.9,1.28,4.2,-.4,{solid:!1});for(let t=0;t<4;t++)e.prop(`seats`,20+t*3,0,1.2,0),e.prop(`seats`,20+t*3,0,3,0);e.prop(`table`,32.4,0,3.4,.2),e.prop(`stool`,31.6,0,3.4,.4),e.prop(`gasmask`,32.3,.75,3.2,1.2,{solid:!1}),e.prop(`debris`,22.5,0,5.2,1,{solid:!1}),e.box(`steel`,40.4,.2,.02,42.8,2,.42,{tint:W(8161920)});for(let t=0;t<3;t++)e.trim(`steel`,40.5+t*.78,.3,.42,41.2+t*.78,1.9,.45,{tint:W(9083022)}),e.trim(`rubber`,40.8+t*.78,1.35,.45,40.9+t*.78,1.6,.52,{tint:W(0x9a2a20)});e.prop(`crate`,35.2,0,5.4,.3),e.prop(`shield`,37,.8,.02,0,{solid:!1}),e.prop(`valves`,35.8,0,.02,0,{solid:!1}),e.prop(`jars`,5.4,0,15.72,q),e.prop(`jars`,7.2,0,15.72,q),e.prop(`jars`,12.72,0,12.4,-q/2),e.prop(`crate`,10.9,0,15.2,.1),e.prop(`bike`,5,0,12.6,.1,{roll:.08,solid:!1}),e.prop(`jars`,14.6,0,15.72,q),e.prop(`junkbox`,20.8,0,15,.4),e.prop(`tyre`,21.3,0,12,1.2,{solid:!1}),e.prop(`crate`,16.8,0,15.3,0),e.prop(`crate`,16.9,.64,15.3,.2),e.prop(`ladder`,13.45,0,13.4,q/2,{solid:!1});for(let t=0;t<5;t++)e.prop(`valves`,24.6+t*3.6,0,15.98,q,{solid:!1});e.blocker(22.2,0,15.5,45,2,16),e.cyl(`rust`,[23,0,12.4],[23,t,12.4],.22,.22,14,{solid:!0}),e.cyl(`rust`,[37,0,13],[37,t,13],.3,.3,14,{solid:!0}),e.cyl(`steel`,[41,.1,13],[41,1.7,13],.7,.7,20,{tint:W(9080712),solid:!0}),e.prop(`debris`,33.6,0,12,2,{solid:!1});for(let[n,r,i]of[[2.2,8.1,.7],[10,8.1,.9],[18,8.1,.9],[26,8.1,.9],[34,8.1,.9],[42,8.1,.9],[49,8.1,.9],[56,8.1,.9],[10,3.2,.9],[22,3.4,1],[30,3.4,1],[39.6,3.2,1.1],[8.4,12.6,.8],[17.6,12.6,.8],[27,12.6,.9],[40,11.4,.9]])e.prop(`dome`,n,t,r,0,{solid:!1}),e.lamps.push({pos:[n,2.3,r],power:i*2.1,on:!0,flicker:n===26})},volumes:[{min:[-.5,-.25,-.5],cell:.25,size:[252,12,68]},t4],open:null,bounds:{x0:.1,x1:61.9,z0:.1,z1:15.9},ground:0,power:0,spawns:{west:[4.2,0,8.1,n4],east:[57.6,0,8.1,r4]},inside:()=>!0,blocks:[]},center:{title:`Центр города`,build:function(e){e.zone=`ground`,e.skin(`soil`,`y`,-.06,1,[-420,-420,420,420]),Ev(e,-140,13,140,23),ey(e,-62,-21,62,12.8,.01),ey(e,-62,23.2,62,27,.012);for(let t of[12.8,23.05])uv(e,-62,t,62,t+.15);lv(e,-32,-13,-12,7),lv(e,12,-13,32,7),lv(e,-62,27.1,35,36.5),lv(e,51,27.1,62,36.5),sv(e,`mallfront`,0,-32,0,54,22,2,4.6,`concrete`,[1.1,1.06,.98],{win:[2.5,2.6],step:3,front:(e,t)=>Math.abs(e)>(t?11:7)}),e.zone=`mallfront`,e.box(`slab`,-7.5,4,-21,7.5,4.35,-17.6);for(let t of[-6.8,-2.4,2.4,6.8])e.box(`concrete`,t-.22,0,-18.3,t+.22,4,-17.86,{tint:[.9,.88,.84]});e.trim(`carglass`,-6.6,.15,-21,6.6,3.9,-20.94);for(let t=0;t<=8;t++)e.trim(`paint`,-6.6+t*1.61,.1,-21,-6.6+t*1.61+.09,3.95,-20.88,{tint:nv});e.trim(`paint`,-6.6,2.35,-21,6.6,2.45,-20.87,{tint:nv}),e.decals.push({sign:`s_mall`,pos:[0,6.6,-20.95],yaw:0,s:1.6}),e.decals.push({sign:`s_gather`,pos:[0,4.17,-17.58],yaw:0,s:.75}),sv(e,`hospital`,50,-6,3,44,15,5,3.3,`gravel`,[1.1,1.08,1.02],{win:[1.6,1.7],step:2.75,front:(e,t)=>t>0||Math.abs(e)>4}),e.zone=`hospital`;let t=42.5;e.box(`slab`,39.3,3.1,-9.6,t,3.35,-2.4);for(let t of[-9.2,-2.8])e.cyl(`paint`,[39.6,0,t],[39.6,3.1,t],.09,.09,12,{tint:nv,solid:!0});e.box(`cracked`,39.3,0,-9.6,t,.12,-2.4),e.trim(`carglass`,42.44,.15,-8.6,t,2.9,-3.4);for(let n=0;n<=5;n++)e.trim(`paint`,42.38,.12,-8.6+n*1.04,t,3,-8.52+n*1.04,{tint:nv});e.decals.push({sign:`s_hospital`,pos:[42.47,3.95,-6],yaw:-J/2});for(let t of[-1,1])e.trim(`taillight`,42.36,5.2,-6.2+t*0,42.46,6.6,-5.8,{tint:W(0x9a2018)}),e.trim(`taillight`,42.36,5.7,-6.7,42.46,6.1,-5.3,{tint:W(0x9a2018)});sv(e,`dk`,-50,-6,1,40,16,2,5.4,`concrete`,[1.5,1.36,1.02],{win:[1.5,3],step:3.2,front:e=>Math.abs(e)>11}),e.zone=`dk`,e.box(`slab`,-42,0,-17.5,-37.4,.45,5.5),e.box(`slab`,-37.4,0,-16.5,-37,.3,4.5),e.box(`slab`,-37,0,-16.5,-36.6,.15,4.5);for(let t=0;t<6;t++){let n=-15.2+t*3.68;e.cyl(`white`,[-38.4,.45,n],[-38.4,10.2,n],.52,.45,18,{tint:[1.3,1.26,1.15],solid:!0}),e.trim(`white`,-39.05,10.2,n-.65,-37.75,10.5,n+.65,{tint:[1.3,1.26,1.15]})}e.box(`concrete`,-42,10.5,-17.2,-37.5,12,5.2,{tint:[1.5,1.4,1.15]});for(let t of[-9.7,-6,-2.3])e.trim(`wood`,-42,.45,t-.9,-41.92,3.3,t+.9),e.trim(`paint`,-42,3.3,t-1.05,-41.88,3.5,t+1.05,{tint:[.7,.7,.65]});e.decals.push({sign:`s_dk`,pos:[-37.480000000000004,11.25,-6],yaw:J/2}),ov(e,`farA`,-2,42.5,2,3),ov(e,`farB`,-66,43,2,2),ov(e,`farC`,84,44,2,2),ov(e,`farD`,-86,-34,1,2),ov(e,`farE`,90,-40,3,2),ov(e,`farF`,0,-78,0,3);let n=.14,r=3.1;e.zone=`cafe`,e.box(`concrete`,35.8,0,26.5,50.2,n,36.6);let i={at:43,w:1.1,h:2.2,kind:`door`},a=[{at:39.2,w:5,h:2.1,y:.45,kind:`shop`},{at:46.8,w:5,h:2.1,y:.45,kind:`shop`}];K(e,`mosaic`,`z`,27.4,27.7,36,50,n,r,[i,...a]),K(e,`plaster`,`z`,36.1,36.4,36,50,n,r,[]),K(e,`plaster`,`x`,36,36.3,27.7,36.1,n,r,[]),K(e,`plaster`,`x`,49.7,50,27.7,36.1,n,r,[]),av(e,35.5,26.2,50.5,36.8,3.49,.25,`slab`),iv(e,36.3,27.7,49.7,36.1,n,r,[{side:`n`,...i},...a.map(e=>({side:`n`,...e}))],{wall:`wallpaper`,tint:[1.4,1.2,1],low:[`wood`,1.1],floor:`parquet`,ceil:`white`},5),bv(e,42.48,n,27.549999999999997,`x`,1,1.04,`Кафе «Ветерок»`,{model:`door_wood`,swing:-1.7,height:2.15}),e.decals.push({sign:`s_cafe`,pos:[43,2.8600000000000003,27.387999999999998],yaw:J});for(let[t,r,i]of[[38.4,30,.2],[41.2,31.6,1.1],[45.6,29.8,2],[48,31.4,.4]])e.prop(`cafetable`,t,n,r,i),e.prop(`plasticchair`,t+.75,n,r+.1,-J/2+i*.2),e.prop(`plasticchair`,t-.7,n,r-.2,J/2+i*.3);e.prop(`plasticchair`,43.4,n,30.6,.6,{roll:1.5,solid:!1}),e.prop(`till`,43,n,34.4,J),e.prop(`counter`,40.6,n,35.75,J),e.prop(`fridge`,38.6,n,35.75,J),e.prop(`counter`,46,n,35.75,J),e.prop(`planter`,49,n,28.6,0,{s:.85});for(let t of[40,46])_v(e,t,3.24,31.5,`x`,!1);e.zone=`yard`,e.prop(`monument`,0,0,-4,0),e.prop(`fountain`,0,0,7.2,0),e.prop(`bus`,-14,0,18.2,J/2+.05),e.prop(`bus`,26,0,17.2,-J/2+.35),e.prop(`stop`,-26,0,10.6,0),e.prop(`kiosk`,30,0,10.4,0),e.prop(`kiosk`,-39,0,10.2,.1);for(let[t,n,r]of[[-6,-13.5,0],[-3.8,-13.7,.06],[3.8,-13.5,-.04],[6,-13.8,.2],[-8.4,-14.6,1.1],[8.2,-14.8,2],[35,-11,J/2],[35.2,-1,J/2+.1]])e.prop(`barrier`,t,.01,n,r);for(let[t,n,r,i]of[[-5,-16,0,1],[-4.1,-16.2,.4,1],[5.4,-16.3,1.2,1],[37.4,1.2,.3,1]])e.prop(`crate`,t,.01,n,r,{s:i});for(let[t,n,r]of[[-2.2,-15,.4],[2.6,-15.8,2],[8,-10,1],[36.6,-8.5,1.5],[-21,12,3],[14,11.6,.6]])e.prop(`bags`,t,.01,n,r,{s:.75,solid:!1});for(let[t,n,r]of[[1.2,-12,.5],[-1.4,-10.4,2.1],[34,-6,.2]])e.prop(`gasmask`,t,.02,n,r,{solid:!1});e.prop(`wheelchair`,38,.01,-10.8,2.4),e.prop(`gurney`,37.2,.01,-3.6,.5),[[-48,15.4,J/2],[-34,20.6,-J/2],[2,15.5,J/2+.1],[10,20.8,-J/2-.3],[46,20.4,-J/2],[-54,20.5,-J/2],[40,7,.1],[40.2,1.6,0]].forEach(([t,n,r],i)=>pv(e,t,n,r,i+2));for(let[t,n,r]of[[-10,-8,J/2],[10,-8,-J/2],[-10,2,J/2],[10,2,-J/2],[-5,12,J],[5,12,J]])e.prop(`bench`,t,.01,n,r);for(let t of[-9.4,9.4])for(let n of[-4,5])e.prop(`urn`,t,.01,n,0);for(let t of[-50,-25,0,25,50])mv(e,t,24.4);for(let[t,n]of[[-34,-15],[34,9]])mv(e,t,n,J);[[-28,-9],[-18,-10],[-22,2],[-15,4],[28,-9],[17,-10],[23,1],[16,4],[-50,31],[-34,32],[-18,31],[4,32],[20,31],[56,32]].forEach(([t,n],r)=>gv(e,t,n,r+3,.68+r%4*.07)),dv(e,-62,-20.8,-58.2,-20.8),dv(e,-41,-21.4,-27.3,-21.4),dv(e,27.3,-21.4,43,-21.4),dv(e,-62,36.6,-35,36.6),dv(e,31,36.6,35.8,36.6),dv(e,50.2,36.6,62,36.6)},volumes:[{min:[35,-.25,25.5],cell:.25,size:[64,20,48]},{min:[-62,-.5,-21.5],cell:.5,size:[248,24,118]}],open:[-10,9,10],bounds:{x0:-60,x1:60,z0:-20.8,z1:36.1},ground:0,power:0,spawns:{west:[-56,0,18,n4],hospital:[38.2,.12,-6,r4],mall:[0,0,-16.4,Math.PI],east:[56,0,18,r4]},inside:(e,t,n)=>t<3.4&&i4(e,n,36.2,27.5,49.8,36.3),blocks:[[-27,27,9.8,-43,-21],[42.5,57.5,17,-28,16],[-58,-42,12,-26,14],[-33.5,29.5,26.5,37,48],[-87,-45,26.5,37.5,48.5]],sees:(e,t,n,r)=>e!==`cafe`||Math.hypot(t-43,r-30)<60},hospital:{title:`Городская больница`,gain:1.6,build:function(e){let t=3.6,n=3.3,r=1.7;e.zone=`outside`,e.skin(`soil`,`y`,-.3,1,[-200,-200,200,200]),ov(e,`farA`,-10,52,2,3),ov(e,`farB`,14,-58,0,3),e.zone=`hosp`,e.box(`concrete`,-22.35,-.25,-8.35,22.35,0,8.35);let i=(e,t=[])=>Array.from({length:10},(e,t)=>-19.8+t*4.4).filter(e=>!t.some(t=>Math.abs(t-e)<3)).map(t=>({side:e,at:t,w:1.7,h:1.6,y:.95,kind:`window`})),a={side:`s`,at:0,w:2.4,h:2.5,kind:`gap`},o=[a,...i(`s`,[0])],s=i(`s`),c=i(`n`,[18]),l=i(`n`,[18]),u={side:`n`,at:18,w:2.2,h:2.2,y:2.4,kind:`window`};K(e,`gravel`,`z`,8,8.35,-22.35,22.35,0,t,o),K(e,`gravel`,`z`,8,8.35,-22.35,22.35,t,n,s),K(e,`gravel`,`z`,-8.35,-8,-22.35,22.35,0,6.9,[...c,...l.map(e=>({...e,y:e.y+t})),u]);for(let t of[-1,1])K(e,`gravel`,`x`,t>0?22:-22.35,t>0?22.35:-22,-8,8,0,6.9,[]);e.trim(`carglass`,-1.2,.02,8.12,1.2,2.5,8.17),e.blocker(-1.2,0,8,1.2,2.6,8.3);for(let t of[-1.2,-.05,1.1])e.trim(`paint`,t,0,8.06,t+.1,2.5,8.22,{tint:nv});let d=14.2;av(e,-22,-8,d,8,t,.3,`white`),av(e,d,-1.7,22,8,t,.3,`white`),av(e,-22.35,-8.35,22.35,8.35,7.2,.3,`bitumen`);let f=(t,n,i,a,o,s,c,l)=>{for(let[u,d]of[[i,`n`],[a,`s`]]){let i=d===`n`?-1.7-.15:r,a=d===`n`?-1.7:1.8499999999999999;for(let[r,f,p,m=1]of u){let u={at:p,w:m,h:m>1.5?2.6:2.08,kind:m>1.5?`gap`:`door`},h=d===`n`?-8:1.8499999999999999,g=d===`n`?-1.7-.15:8;K(e,`white`,`z`,i,a,r,f,t,n,[u]),f<21.9&&K(e,`white`,`x`,f-.075,f+.075,h,g,t,n,[]);let _=(d===`n`?s:c).filter(e=>e.at>r&&e.at<f);iv(e,r+(r>-22?.075:0),h,f-(f<21.9?.075:0),g,t,n,[{side:d===`n`?`s`:`n`,...u},..._],Tv,l+r),o.push({side:d,...u}),e.skin(`linoleum`,`y`,t+.003,1,[p-m/2,Math.min(i,a),p+m/2,Math.max(i,a)])}}},p=[{side:`s`,at:0,w:9,h:3.3},{side:`n`,at:18,w:7.6,h:3.3}],m=[{side:`n`,at:18,w:7.6,h:3.3}];f(0,3.3000000000000003,[[-22,-13.2,-17.6],[-13.2,-4.4,-8.8],[-4.4,4.8,.2],[4.8,d,9.4]],[[-22,-13.2,-17.6],[-13.2,-4.6,-8.8],[4.6,13.2,8.8],[13.2,22,17.6]],p,c,o,3),f(t,n,[[-22,-13.2,-17.6],[-13.2,-4.4,-8.8],[-4.4,4.8,.2,6.4],[4.8,d,9.4]],[[-22,-13.2,-17.6],[-13.2,-4.4,-8.8],[-4.4,4.4,0],[4.4,13.2,8.8],[13.2,22,17.6]],m,l,s,11),iv(e,-22,-1.7,22,r,0,3.3000000000000003,p,Tv,2),iv(e,-22,-1.7,22,r,t,n,m,Tv,5),iv(e,-4.6,r,4.6,8,0,3.3000000000000003,[a,...o.filter(e=>Math.abs(e.at)<4.6&&e!==a),{side:`n`,at:0,w:9.2,h:3.3}],{...Tv,floor:`floor`},8);for(let t of[-4.6,4.6])K(e,`white`,`x`,t-.075,t+.075,r,8,0,3.3000000000000003,[]);K(e,`white`,`x`,d,14.35,-8,-1.7,0,6.9,[]),iv(e,14.35,-8,22,-1.7,0,6.9,[{side:`s`,at:18,w:7.8,h:6.9},{...u}],{wall:`white`,low:[`blue`,1.5],floor:`floor`,ceil:`white`,skirt:!1},6),vv(e,`z`,-1,-2.4,18.4,21.8,0,t/2,11,.32),e.box(`floor`,14.4,t/2-.25,-8,21.95,t/2,-5.9),vv(e,`z`,1,-5.9,14.5,17.9,t/2,t/2,11,.32),e.box(`floor`,14.35,3.3000000000000003,-2.4,18,t,-1.7),yv(e,18.1,-2.4,18.1,-5.9,0,t/2),yv(e,18.15,-5.9,18.15,-2.4,t/2,t),yv(e,18.15,-1.8,22,-1.8,t),e.decals.push({sign:`s_second`,pos:[14.36,2.6,-2.05],yaw:q/2,s:.5});let h=0;for(let[n,r]of[[0,[[-17.6,-1],[-8.8,-1],[.2,-1],[9.4,-1],[-17.6,1],[-8.8,1],[8.8,1],[17.6,1]]],[t,[[-17.6,-1],[-8.8,-1],[9.4,-1],[-17.6,1],[-8.8,1],[0,1],[8.8,1],[17.6,1]]]])for(let[t,i]of r){let r=n===0?[`Процедурная`,`Кабинет 2`,`Приёмный покой`,`Кабинет 4`,`Кабинет 5`,`Регистратура`,`Аптечный склад`,`Архив`][h%8]:`Палата ${h%8+1}`,a=[`Кабинет 4`,`Архив`,`Палата 4`].includes(r);bv(e,t-.47,n,i*1.775,`x`,1,.94,r,{swing:i>0?-1.6:1.6,locked:a}),h++}e.decals.push({sign:`s_reg`,pos:[-8.8,2.4,1.69],yaw:q,s:.8},{sign:`s_ward`,pos:[-12,6,-1.69],yaw:0},{sign:`s_post`,pos:[.2,6.42,-1.68],yaw:0,s:1.1},{sign:`s_exit`,pos:[0,2.72,7.99],yaw:q}),e.prop(`seats`,-3.9,0,5,q/2),e.prop(`seats`,3.9,0,5,-q/2),e.prop(`planter`,-3.7,0,7.2,0,{s:.8}),e.prop(`wheelchair`,2.6,0,2.6,.7),e.prop(`gurney`,-6.6,0,-.9,q/2+.12),e.prop(`gurney`,11.2,0,1,q/2),e.prop(`bags`,1.6,0,6.6,.6,{s:.7,solid:!1}),e.prop(`gasmask`,-1.4,0,3.6,.4,{solid:!1}),e.prop(`post`,-8.8,0,4.2,q),e.prop(`medcab`,-12.6,0,5.6,q/2),e.prop(`medcab`,-12.6,0,6.6,q/2),xv(e,-5.6,0,5.6,-q/2),e.prop(`gurney`,1.6,0,-5.4,.1),e.prop(`medcab`,-3.6,0,-6,q/2),e.prop(`drip`,2.3,0,-6.2,0),xv(e,-2.2,0,-3,q);for(let t of[-20,-17.6])e.prop(`hospbed`,t,0,-6.8,0);e.prop(`drip`,-18.8,0,-7.3,0),e.prop(`medcab`,-13.8,0,-5,-q/2),xv(e,-8.8,0,-5.4,0),e.prop(`chair`,-8.8,0,-6.2,0),e.prop(`medcab`,-5,0,-4,-q/2),xv(e,-18,0,5.2,q),e.prop(`chair`,-18,0,6,q);for(let t=0;t<4;t++)e.prop(`medcab`,5.4+t*1.1,0,7.55,q);e.prop(`crate`,11.8,0,6.8,.2),e.prop(`crate`,11.7,.64,6.8,0),e.prop(`debris`,14,0,.4,2,{solid:!1,s:.8});for(let[n,r]of[[-17.6,-1],[-8.8,-1],[9.4,-1],[-17.6,1],[0,1],[8.8,1],[17.6,1]])for(let i of[-2.6,.1,2.6])n===9.4&&i>2||(e.prop(`hospbed`,n+i,t,r*6.75,r>0?q:0,{solid:!0}),i<1&&e.prop(`drip`,n+i+.75,t,r*7.2,0,{solid:!1}));e.prop(`seats`,-8.8,t,7,q),xv(e,-11.8,t,5,q/2),e.prop(`tv`,-5.6,t,5,-q/2),e.prop(`post`,.2,t,-3.4,0),e.prop(`chair`,.2,t,-4.4,0),e.prop(`medcab`,-3.7,t,-6.6,q/2),e.prop(`medcab`,-3.7,t,-5.6,q/2),e.prop(`sofa`,1.8,t,-7.2,0,{tint:W(5925468)}),e.prop(`coats`,-1.6,t,-8,0,{solid:!1}),e.prop(`wheelchair`,-12.4,t,.9,1.9),e.prop(`gurney`,6,t,-.9,q/2-.2),e.prop(`debris`,-20,t,.3,.4,{solid:!1,s:.7}),e.decals.push({sign:`note_ward`,pos:[.75,4.92,-3.044],yaw:0,s:1.1});for(let[t,n,r,i,a]of[[-17.6,3.3000000000000003,0,1,1],[-8.8,3.3000000000000003,0,0,1],[0,3.3000000000000003,0,1,1.1],[9,3.3000000000000003,0,1,1],[0,3.3000000000000003,5,0,1],[-8.8,3.3000000000000003,5,1,.9],[.2,3.3000000000000003,-5,1,.9],[-17.6,6.9,0,0,1],[-8,6.9,0,1,1],[.2,6.9,-4.4,1,1.2],[9,6.9,0,1,1],[18,6.9,-4.8,1,1],[8.8,6.9,5,0,1],[-8.8,6.9,5,1,.8]])_v(e,t,n,r,`x`,!!i,a,t===9&&n>5)},volumes:[{min:[-23,-.25,-12],cell:.25,size:[184,34,96]},t4],open:[0,6,11.5],bounds:{x0:-21.9,x1:21.9,z0:-7.9,z1:7.9},ground:0,power:1,spawns:{door:[0,0,6.6,0]},inside:()=>!0,blocks:[[-41.5,21.5,26.5,46.5,57.5],[-17.5,45.5,26.5,-63.5,-52.5]]},mall:{title:`ТЦ «Юбилейный»`,gain:1.75,build:function(e){let t=4.4,n=4.1;e.zone=`mall`,e.box(`concrete`,-28.35,-.2,-17.35,28.35,0,17.35);let r={side:`s`,at:0,w:5,h:2.9,kind:`gap`},i=[-22,-14,14,22].map(e=>({side:`s`,at:e,w:6,h:2.6,y:.5,kind:`shop`})),a=[-21,-14,-7,0,7,14,21].map(e=>({side:`s`,at:e,w:4.5,h:2.4,y:.8,kind:`shop`}));K(e,`concrete`,`z`,17,17.35,-28.35,28.35,0,t,[r,...i]),K(e,`concrete`,`z`,17,17.35,-28.35,28.35,t,n,a),K(e,`concrete`,`z`,-17.35,-17,-28.35,28.35,0,8.5,[]),K(e,`concrete`,`x`,-28.35,-28,-17,17,0,8.5,[]),K(e,`concrete`,`x`,28,28.35,-17,17,0,8.5,[]),e.box(`concrete`,-2.7,-.2,17.35,2.7,0,19.4),e.trim(`carglass`,-2.5,.05,17.1,2.5,2.9,17.16);for(let t=0;t<=4;t++)e.trim(`paint`,-2.5+t*1.22,0,17.04,-2.38+t*1.22,2.9,17.2,{tint:nv});e.blocker(-2.5,0,17,2.5,3,17.3);for(let[n,r,i,a]of[[-28,-17,28,-6],[-28,7,28,17],[-28,-6,-13,7],[13,-6,28,7]])av(e,n,r,i,a,t,.3),e.skin(`floor`,`y`,4.402,1,[n,r,i,a],[],{tint:[1.3,1.25,1.18]}),e.skin(`white`,`y`,4.098000000000001,-1,[n,r,i,a]);for(let[t,n,r,i]of[[-13,-6,13,-6],[-13,7,13,7],[-13,-6,-13,7],[13,-6,13,7]])e.trim(`slab`,Math.min(t,r)-.03,4,Math.min(n,i)-.03,Math.max(t,r)+.03,4.44,Math.max(n,i)+.03);let o=8.5;for(let[t,n,r,i]of[[-28.35,-17.35,28.35,-6],[-28.35,7,28.35,17.35],[-28.35,-6,-13,7],[13,-6,28.35,7]])e.box(`bitumen`,t,o,n,r,8.8,i),e.skin(`white`,`y`,8.498,-1,[Math.max(t,-28),Math.max(n,-17),Math.min(r,28),Math.min(i,17)]);e.skin(`glass`,`y`,9,-1,[-13,-6,13,7]);for(let t=-13;t<=13.01;t+=2.6)e.trim(`steel`,t-.05,8.8,-6,t+.05,9,7,{tint:nv});for(let t of[-6,-1.7,2.6,7])e.trim(`steel`,-13,8.8,t-.05,13,9,t+.05,{tint:nv});iv(e,-28,-17,28,17,0,4.1000000000000005,[r,...i],{...wv,ceil:null}),iv(e,-28,-17,28,17,t,n,a,{...wv,floor:null,ceil:null},7);for(let n of[-13,-4.4,4.4,13])for(let r of[-6.4,7.4])for(let i of[0,t])e.box(`mosaic`,n-.3,i,r-.3,n+.3,i?o:4.1000000000000005,r+.3,{tint:[1.5,1.5,1.5]});for(let n of[-3.2,1.6]){vv(e,`z`,-1,5.2,n,n+1.4,0,t,26,.43,`steel`);for(let r of[n-.12,n+1.4]){e.rbox(`carglass`,[r+.06,2.75,-.39],[.03,.8,12],0,Math.atan2(t,11.18)),e.rbox(`rubber`,[r+.06,3.2,-.39],[.1,.07,12.1],0,Math.atan2(t,11.18));for(let n=0;n<13;n++){let i=5.2-n*.86,a=t*n/13;e.blocker(r,a,i-.86,r+.12,a+1.45,i)}}}yv(e,-13,7,13,7,t),yv(e,-13,-6,-13,7,t),yv(e,13,-6,13,7,t);for(let[n,r]of[[-13,-3.35],[-1.65,1.45],[3.15,13]])yv(e,n,-6,r,-6,t);let s=(t,n,r,i,a,o,s,c)=>{let l=(t+n)/2,u=c?[{at:l,w:1.8,h:2.4,kind:`gap`},{at:(t+l-.9)/2,w:l-.9-t-.6,h:2.2,y:.4,kind:`shop`},{at:(n+l+.9)/2,w:n-l-.9-.6,h:2.2,y:.4,kind:`shop`}]:[];if(K(e,`white`,`z`,r-.08,r+.08,t,n,i,a,u,[1.1,1.08,1.02]),!c){e.trim(`steel`,t+.4,i+.05,r+o*.08-.02,n-.4,i+2.6,r+o*.08+.02,{tint:W(9278096)});for(let a=0;a<16;a++)e.trim(`steel`,t+.4,i+.1+a*.155,r+o*.1-.02,n-.4,i+.14+a*.155,r+o*.1+.02,{tint:W(7764858)})}e.decals.push({sign:s,pos:[l,i+2.98,r+o*.1],yaw:o>0?0:q})},c=(t,n,r,i,a)=>K(e,`white`,`x`,t-.08,t+.08,n,r,i,a,[]),l=4.1000000000000005;for(let[e,r,i]of[[[[-28,-14,`s_wear`,!0],[-14,0,`s_food`,!0],[0,14,`s_toys`,!1],[14,28,`s_radio`,!0]],0,l],[[[-28,-14,`s_books`,!0],[-14,0,`s_shoes`,!1],[0,14,`s_wear`,!1],[14,28,`s_med`,!0]],t,n]])for(let[t,n,a,o]of e)s(t,n,-10,r,i,1,a,o),n<28&&c(n,-17,-10,r,i);s(-28,-6,11,0,l,-1,`s_shoes`,!0),s(6,28,11,0,l,-1,`s_books`,!1),c(-6,11,17,0,l),c(6,11,17,0,l);let u=m1(12);for(let[t,n,r]of[[-25,-14.5,0],[-22,-15.2,.1],[-18.5,-14.6,-.1],[-24,-12.4,.2]])e.prop(`clothes`,t,0,n,r);e.prop(`mannequin`,-26.8,0,-11,.4),e.prop(`mannequin`,-19,0,-11,-.3),e.prop(`mannequin`,-17,0,-13.6,1.9,{pitch:1.5,solid:!1}),e.prop(`till`,-16,0,-15.6,0);for(let t=0;t<6;t++)e.prop(`rack`,-12.8+t*1.95,0,-16.75,0);e.prop(`rack2`,-10.5,0,-13.6,q/2),e.prop(`rack2`,-3.2,0,-13.2,q/2+.3),e.prop(`cart`,-7,0,-11.6,.5),e.prop(`cart`,-5.6,0,-12.8,2.2),e.prop(`till`,-8.4,0,-11.2,q/2);for(let[t,n,r]of[[16,0,-16.2],[18.2,0,-16.2],[20.4,0,-16.2],[22.6,0,-16.2]])e.prop(`tv`,t,n,r,u()*.2-.1);e.prop(`till`,25.6,0,-14.6,-q/2),e.prop(`crate`,24,0,-16.2,.2);for(let t=0;t<4;t++)e.prop(`rack`,-26.4+t*2,0,16.7,q);e.prop(`seats`,-17,0,14,0),e.prop(`crate`,-9,0,15.8,.3),e.prop(`crate`,-9.1,.64,15.8,.1),e.prop(`mannequin`,-8,0,12.2,2.8);for(let n=0;n<4;n++)e.prop(`rack`,-26.6+n*2.1,t,-16.7,0);e.prop(`rack2`,-25,t,-13.5,.1),e.prop(`rack2`,-20,t,-13.2,0),e.prop(`till`,-16,t,-14,-q/2);for(let n=0;n<5;n++)e.prop(`medcab`,16+n*1.1,t,-16.7,0);e.prop(`till`,18,t,-14,0),e.prop(`till`,20,t,-14,0),e.prop(`seats`,25.6,t,-12,-q/2);for(let[t,n,r]of[[-9,-2,0],[-9,0,0],[-9,2,0],[8.6,-2,q],[8.6,0,q],[8.6,2,q]])e.prop(`seats`,t,0,n,r);for(let[t,n,r]of[[-6,8.8,.1],[-3.6,9,0],[4,8.9,-.1],[6.2,9.2,.3],[-11.5,4.6,1.4]])e.prop(`barrier`,t,0,n,r);e.prop(`table`,5.6,0,4.6,q/2+.1),e.prop(`table`,7,0,4.7,q/2);for(let[t,n]of[[10.6,4.8],[11.2,5.4],[10.7,5.6]])e.prop(`crate`,t,0,n,t);e.prop(`crate`,10.9,.64,5.2,.3);for(let[t,n,r]of[[-8,4.4,.4],[-6.4,-4,2],[6.4,-4.2,1],[4.6,6,.2],[-12,-4.6,1]])e.prop(`bags`,t,0,n,r,{s:.7,solid:!1});for(let[t,n,r,i]of[[5.5,.752,4.5,.4],[-4.6,0,3.2,1],[7.8,0,-3,2]])e.prop(`gasmask`,t,n,r,i,{solid:!1});e.box(`wood`,8.9,0,6.2,11.3,2.3,6.28),e.decals.push({sign:`note_bus`,pos:[9.7,1.62,6.19],yaw:q,s:1.5},{sign:`ad_water`,pos:[10.6,1.6,6.19],yaw:q},{sign:`ad_cat`,pos:[10.95,1.5,6.19],yaw:q,roll:.06},{sign:`s_gather`,pos:[10.1,2.62,6.2],yaw:q,s:.7});for(let t of[-11.4,11.4])for(let n of[-8,8.8])e.prop(`planter`,t,0,n,t);for(let[t,n,r]of[[-18,4,q/2],[-18,-2,q/2],[18,3,-q/2],[18,-3,-q/2]])e.prop(`mallbench`,t,0,n,r);for(let[n,r,i]of[[-20,10,.3],[-14,12.6,1.2],[8,12.4,.5],[14,10.4,2],[20,12.4,1]])e.prop(`cafetable`,n,t,r,i),e.prop(`plasticchair`,n+.75,t,r,-q/2),e.prop(`plasticchair`,n-.7,t,r+.3,q/2+.3);e.prop(`till`,0,t,14.6,q),e.prop(`planter`,-24,t,8,0),e.prop(`planter`,24,t,8,0);for(let[t,n,r,i]of[[-21,4.1000000000000005,3,1],[21,4.1000000000000005,-3,1],[-21,4.1000000000000005,-13.5,0],[-7,4.1000000000000005,-13.5,1],[21,4.1000000000000005,-13.5,0],[-17,4.1000000000000005,14,0],[0,4.1000000000000005,12,1],[-21,o,-13.5,1],[21,o,-13.5,0],[-21,o,2,0],[21,o,2,1],[0,o,12,0]])_v(e,t,n,r,`x`,!!i,1.2,t===21&&n>5)},volumes:[{min:[-29,-.25,-18],cell:.25,size:[232,44,152]},t4],open:[0,10.4,0],bounds:{x0:-27.9,x1:27.9,z0:-16.9,z1:16.9},ground:0,power:1,spawns:{door:[0,0,15.4,0]},inside:()=>!0,blocks:[]},garages:{title:`ГСК «Металлист»`,build:function(e){let t=m1(52),n=[0xffffff,0xc8b8ac,0x9aa89a,0xa8b0b4,0xd8c8b0,9083532];e.zone=`ground`,e.skin(`soil`,`y`,-.06,1,[-420,-420,420,420]),e.skin(`cracked`,`y`,0,1,[-46,-4.6,46,4.6]),e.skin(`asphalt`,`y`,.004,1,[-140,-2.6,-46,2.6]),e.skin(`asphalt`,`y`,.004,1,[46,-2.6,140,2.6]),lv(e,-46,-16,-32.3,-4.7),lv(e,-46,4.7,-32.3,16),lv(e,33.1,-16,46,-4.7),lv(e,33.1,4.7,46,16),lv(e,-32,-22,33,-10.9),lv(e,-32,10.9,33,22);for(let r of[-1,1])for(let i=0;i<18;i++){let a=-32+i*3.6,o=a+3.6,s=r*4.5,c=r*10.5,l=r<0?i+1:i+19,u=l===27,d=l===12,f=.8+t()*.35,p=W(n[Math.floor(t()*n.length)]),m=[p[0]*f,p[1]*f,p[2]*f],h=2.45;if(e.zone=`row`+(r<0?`N`:`S`),!u&&!d)e.box(`rust`,a+.04,0,Math.min(s,c),o-.04,h,Math.max(s,c),{tint:m,uo:t(),vo:t()}),e.prop(`garage`,(a+o)/2,0,s-r*.02,r<0?0:Y,{tint:m,s:[1.05,1.04,1],solid:!1});else{let n=Math.min(s,c),i=Math.max(s,c),l={tint:m};e.zone=u?`own`:`shop12`,e.box(`rust`,a,0,n,a+.1,h,i,l),e.box(`rust`,o-.1,0,n,o,h,i,l),e.box(`rust`,a,0,r>0?i-.1:n,o,h,r>0?i:n+.1,l);let f=Math.min(s,s+r*.1),p=Math.max(s,s+r*.1);e.box(`rust`,a,0,f,a+.3,h,p,l),e.box(`rust`,o-.3,0,f,o,h,p,l),e.box(`rust`,a+.3,2.14,f,o-.3,h,p,l),e.skin(`floor`,`y`,.012,1,[a+.1,n+.1,o-.1,i-.1]);let g=(a+o)/2,_=r>0?1.95:-1.95;for(let t of[1,-1])e.doors.push({hinge:[g-t*1.49,.02,s-r*.02],axis:`x`,dir:t,width:1.48,height:2.1,swing:_*t*(d&&t<0?.55:1),model:`gate_leaf`,tint:m,locked:!1,label:u?`Гараж № 27`:`Гараж № 12`});e.prop(`workbench`,g,.012,c-r*.45,r>0?Y:0);for(let t=0;t<3;t++)e.prop(`tyre`,a+.45,.012,c-r*(1.2+t*.75),Y/2,{solid:!1,tint:W(3815994)});e.prop(`junkbox`,o-.5,.012,c-r*1.5,t()*3,{s:.8}),e.prop(`crate`,o-.55,.012,c-r*2.6,.2,{s:.75}),d&&(e.prop(`bike`,a+.6,.012,s+r*1.8,.1,{solid:!1}),e.prop(`stool`,g+.5,.012,c-r*1.6,.4),e.prop(`debris`,g,.012,.6*c+.4*s,1,{solid:!1,s:.7})),e.decals.push({sign:u?`s_g27`:`s_g12`,pos:[g,2.3,s-r*.012],yaw:r<0?0:Y,s:.9})}e.zone=`row`+(r<0?`N`:`S`),e.trim(t()>.5?`asbestos`:`bitumen`,a-.04,h,Math.min(s,c)-.3,o+.04,2.52,Math.max(s,c)+.3,{uo:t()}),e.occluder(a,h,Math.min(s,c)-.3,o,2.5500000000000003,Math.max(s,c)+.3)}e.zone=`yard`;for(let t of[-4.4,4.4])e.cyl(`steel`,[-34,0,t],[-34,4.2,t],.07,.07,10,{solid:!0,tint:nv});e.box(`steel`,-34.06,3.6,-4.5,-33.94,4.2,4.5,{tint:W(4016706),solid:!1});for(let t of[-1,1])e.decals.push({sign:`s_gsk`,pos:[-34+t*.075,3.9,0],yaw:t>0?Y/2:-Y/2,s:1.15});e.prop(`kiosk`,-38.5,0,-6.6,0),e.prop(`bench`,-36.2,0,-6.2,0),e.prop(`bin`,36,0,-6.2,.1),e.prop(`bags`,37.2,0,-6.4,.6,{s:.8,solid:!1}),e.prop(`car`,24.5,0,-3,Y/2+.06,{tint:W(9075260)}),e.prop(`car`,-19,0,3,-Y/2,{tint:W(3820100)}),e.prop(`mattress`,29.4,.01,3.3,.3,{solid:!1}),e.prop(`barrier`,43,0,3,Y/2),e.prop(`debris`,14,.01,3,1.2,{solid:!1}),e.prop(`debris`,-11,.01,-3.4,2.2,{solid:!1,s:.8});for(let t of[-16.2,16.2])e.blocker(-60,0,t-.2,60,3,t+.2);for(let[t,n,r]of[[-38,12,0],[-41,-12,1],[38,-12,2],[40,11,5],[-20,15,4],[2,16,1],[22,15,0],[-12,-16,5],[14,-15,4],[30,-16,1]])gv(e,t,n,r,.8);for(let[t,n]of[[-35,9],[-33.6,-9],[35,7],[36,-10],[-5,12.4],[12,-12]])e.prop(t%2?`shrub`:`lilac`,t,.04,n,t,{solid:!1});ov(e,`farA`,-60,-58,0,3),ov(e,`farB`,40,-64,0,2),ov(e,`farC`,10,70,2,3)},volumes:[{min:[-33,-.25,-11.5],cell:.25,size:[266,16,92]},{min:[-46,-.5,-16],cell:1,size:[92,10,32]}],open:[0,7,0],bounds:{x0:-44.5,x1:44.5,z0:-15.8,z1:15.8},ground:0,power:0,clear:()=>.08,spawns:{west:[-43,0,0,n4],own:[-1.4,0,2,Math.PI]},inside:(e,t,n)=>t<2.4&&(i4(e,n,-3.1,4.6,.3,10.5)||i4(e,n,7.7,-10.5,11.1,-4.6)),blocks:[],sees:(e,t)=>e!==`own`&&e!==`shop12`||Math.abs(t-(e===`own`?-1.4:9.4))<40},road:{title:`Трасса на Синегорск`,build:function(e){e.zone=`ground`,e.skin(`soil`,`y`,-6,1,[-420,-620,1700,620]),e.terrain(`soil`,-60,-190,1260,190,4,(e,t)=>{let n=Math.abs(t-X(e));return n<3.6?uy(e)-.14:n<4.6||py(e,t)?my(e,t)-.1:my(e,t)}),e.lawns[e.lawns.length-1].h=(e,t)=>Math.abs(t-X(e))<5.4||py(e,t)||fy(e,t)<2.2?null:my(e,t);let t=(t,n,r,i,a,o,s,c=X,l=uy)=>e.quad(t,[[n,l(n)+o,c(n)+a],[r,l(r)+o,c(r)+a],[r,l(r)+o,c(r)+i],[n,l(n)+o,c(n)+i]],{tint:s});for(let e=-60;e<1260;e+=6)t(`asphalt`,e,e+6,-3.9,3.9,0);for(let e=-60;e<1260;e+=9)t(`white`,e,e+3.4,-.07,.07,.012,[.95,.94,.88]);for(let e of[-1,1])for(let n=-60;n<1260;n+=6)e>0&&Math.abs(n+3-420)<30||t(`white`,n,n+6,e*3.55-.05,e*3.55+.05,.011,[.75,.74,.68]);let n=X(420),r=m1(87);e.skin(`asphalt`,`y`,.008,1,[387,n+3.6,453,n+30]),e.zone=`azs`;let i=n+12;for(let t of[-6,6])for(let n of[-2.6,2.6])e.cyl(`steel`,[422+t,0,i+n],[422+t,4.4,i+n],.13,.13,12,{solid:!0,tint:W(0xb8b4a8)});e.box(`slab`,414,4.4,i-4.2,430,4.85,i+4.2),e.trim(`rust`,413.95,4.38,i-4.25,430.05,4.9,i+4.25,{tint:W(0xb05a48)}),e.decals.push({sign:`s_azs`,pos:[422,4.64,i-4.27],yaw:Y,s:1});for(let t of[-3,3])e.box(`concrete`,422+t-1.6,0,i-.6,422+t+1.6,.16,i+.6),e.prop(`pump`,422+t,.16,i,0);for(let t of[-4,4])_v(e,422+t,4.4,i,`x`,!1);let a=n+17,o=n+24,s=.12,c=2.9,l={wall:`white`,low:[`blue`,1.3],floor:`linoleum`,ceil:`white`};e.box(`concrete`,433.8,0,a-1,443.2,s,o+.2);let u={at:436.2,w:1.1,h:2.15,kind:`door`},d={at:440,w:3.4,h:1.5,y:.9,kind:`shop`};K(e,`mosaic`,`z`,a,a+.3,434,443,s,c,[u,d]),K(e,`plaster`,`z`,o-.3,o,434,443,s,c,[]),K(e,`plaster`,`x`,434,434.3,a+.3,o-.3,s,c,[]),K(e,`plaster`,`x`,442.7,443,a+.3,o-.3,s,c,[]),av(e,433.5,a-1.1,443.5,o+.4,3.24,.22,`slab`),iv(e,434.3,a+.3,442.7,o-.3,s,c,[{side:`n`,...u},{side:`n`,...d}],l,7),bv(e,435.68,s,a+.15,`x`,1,1.04,`АЗС № 4`,{model:`door_wood`,swing:-1.7,height:2.1}),e.prop(`till`,439.6,s,a+3.2,Y),e.prop(`rack`,436.2,s,o-.55,Y),e.prop(`rack`,438.2,s,o-.55,Y),e.prop(`fridge`,442.3,s,o-.7,Y),e.prop(`chair`,440.4,s,a+4.4,.4),e.prop(`table`,441.8,s,a+2.2,0),e.lamps.push({pos:[438.6,2.3200000000000003,a+3.4],power:.9,on:!0,kind:`room`}),e.prop(`bulb`,438.6,3.02,a+3.4,0,{solid:!1}),e.zone=`yard`,e.prop(`car`,410,0,n+17,.4,{tint:W(0xb5b0a0)}),e.prop(`bus`,398,0,n+22,Y/2+.2),e.prop(`bin`,444.4,0,o-2,.2),e.prop(`bench`,431.6,0,a+2.6,Y/2),e.prop(`crate`,444.2,0,a+1,.3),e.prop(`bags`,444.6,0,o-4,1,{solid:!1});let f=X(880);e.zone=`post`;for(let[t,n,r]of[[-34,-2.4,Y/2],[-34,-5.2,Y/2],[-22,2.4,Y/2],[-22,5.2,Y/2],[-12,-2.6,Y/2],[-12,-5.4,Y/2],[0,-6.4,Y/2],[0,-9,Y/2],[0,7.4,Y/2],[0,10,Y/2],[0,12.6,Y/2],[0,-11.6,Y/2]])e.prop(`fbs`,880+t,my(880+t,f+n),X(880+t)+n,r,{tint:[.9,.9,.86]});e.prop(`boomgate`,880,0,f+4.9,0),e.decals.push({sign:`s_post2`,pos:[879.72,1.75,f+6.2],yaw:-Y/2}),e.cyl(`steel`,[879.8,0,f+5.9],[879.8,2,f+5.9],.03,.03,8,{tint:nv}),e.cyl(`steel`,[879.8,0,f+6.6],[879.8,2,f+6.6],.03,.03,8,{tint:nv}),e.prop(`tent`,889,0,f+13,Y/2+.1,{solid:!1}),e.blocker(886.8,0,f+10.4,891.2,2.4,f+15.6),e.prop(`crate`,885,0,f+7.4,.3),e.prop(`crate`,885.9,0,f+7.6,.1),e.prop(`crate`,885.4,.64,f+7.5,.5),e.prop(`barrier`,834,my(834,X(834)+2.6),X(834)+2.6,Y/2),e.prop(`bus`,906,0,f+7.6,Y/2),e.prop(`car`,896,0,f-7.4,Y/2+.1,{tint:W(4870712)}),e.lamps.push({pos:[883,3.6,f+8],power:5,on:!0,kind:`porch`}),e.trim(`lamp`,882.9,3.6,f+7.9,883.1,3.68,f+8.1),e.cyl(`wood`,[883,0,f+8.3],[883,3.9,f+8.3],.06,.05,8,{solid:!0});let p=(t,n,r=1)=>{let i=X(t)+7.2,a=my(t,i);e.prop(`roadsign`,t,a,i,-Y/2,{solid:!1}),e.blocker(t-.1,a,i-.9,t+.1,a+3,i+.9),e.decals.push({sign:n,pos:[t-.065,a+2.32,i],yaw:-Y/2,s:r})};p(70,`s_sinegorsk`),p(290,`s_azs2`),p(1140,`s_welcome`);for(let t=100;t<cy;t+=120){let n=X(t)+5.4;e.prop(`milepost`,t,my(t,n),n,0,{solid:!1})}for(let[t,n,r,i]of[[96,2.4,.1,0],[150,-6.4,.5,1],[214,1.7,-.9,2],[240,-2.2,.15,3],[286,5.6,.25,4],[340,-2.3,.02,5],[520,2.2,.06,6],[566,-1.9,2.4,1],[574,5.8,.4,2],[655,2.3,0,3],[662,-5.8,.6,0],[716,2.5,-.1,5],[1040,-2.2,.1,4],[1085,5.9,.3,6]]){let a=X(t)+n;e.prop(`car`,t,my(t,a),a,Y/2+r-Math.atan2(X(t+1)-X(t-1),2),{tint:W([8006180,0xb5b0a0,3493994,6975824,0x9a9c9c,9075260,3820100][i])})}for(let[t,n]of[[218,-3.4],[345,1.2],[570,1.4],[660,.4],[290,3.2]])e.prop(`bags`,t,my(t,X(t)+n),X(t)+n,t,{s:.8,solid:!1});{let t=X(610)-8.4;e.prop(`bus`,610,my(610,t)+.1,t,Y/2+.35,{roll:.16,solid:!1}),e.blocker(606,0,t-2.4,614,3,t+2.4)}gy(e);let m=[`birch1`,`tree3`,`birch2`,`tree1`,`birch1`,`tree2`];for(let t=-20;t<1225;t+=8.5)for(let n of[-1,1]){let i=15+r()*26,a=t+r()*6,o=X(a)+n*i,s=.75+r()*.35;if(r()<.2||fy(a,o)<4||n>0&&Math.abs(a-420)<42&&i<38||Math.abs(a-880)<24&&n>0&&i<24)continue;e.zone=`trees`;let c=my(a,o);if(e.prop(m[Math.floor(r()*6)],a,c-.05,o,r()*6.28,{s:[s,s*(.95+r()*.2),s],solid:!1}),e.blocker(a-.2,c,o-.2,a+.2,c+3,o+.2),r()<.4){let t=a+(r()-.5)*8,i=X(t)+n*(9+r()*5);fy(t,i)>4&&!py(t,i)&&e.prop(`shrub`,t,my(t,i),i,r()*6,{s:.8+r()*.6,solid:!1})}}for(let t=sy[0]+14;t<sy[1]-10;t+=7)for(let n of[-1,1]){let i=t+r()*3,a=dy(i)+n*(4.8+r()*5),o=.65+r()*.3;if(Math.abs(a-X(i))<14)continue;e.zone=`trees`;let s=my(i,a);e.prop(m[Math.floor(r()*6)],i,s-.05,a,r()*6.28,{s:o,solid:!1}),e.blocker(i-.2,s,a-.2,i+.2,s+3,a+.2)}},volumes:[{min:[408,-.25,X(420)+5],cell:.25,size:[148,22,84]},{min:[850,-1,X(880)-20],cell:1,size:[60,16,44]}],open:[860,12.5,X(880)-12],bounds:{x0:2,x1:1215,z0:-130,z1:130},sun:{x0:360,x1:480,z0:X(420)-40,z1:X(420)+50},ground:-8,power:1,floor:my,grip:hy,clear:e=>.12+.75*Math.max(0,Math.min(1,(e-150)/1e3)),spawns:{start:[24,0,X(24),n4],east:[1172,0,X(1172),r4],azs:[400,0,X(420)+8,n4],post:[820,0,X(820),n4]},inside:(e,t,n)=>t<3.2&&i4(e,n,434.2,X(420)+17.2,442.8,X(420)+23.8),blocks:[],sees:(e,t)=>e===`azs`?Math.abs(t-420)<230:e!==`post`||Math.abs(t-880)<230},school:{title:`Синегорск, школа № 2`,build:function(e){let t=5.6,n=.15,r=m1(31);e.zone=`ground`,e.skin(`soil`,`y`,-.06,1,[-420,-420,420,420]),e.skin(`cracked`,`y`,.01,1,[-24,9,24,14]),e.skin(`cracked`,`y`,.012,1,[-3,14,3,30]),e.skin(`asphalt`,`y`,0,1,[-140,30,140,37]),lv(e,-30,14.1,-3.1,29.6),lv(e,3.1,14.1,30,29.6),lv(e,-30,37.3,30,46),uv(e,-60,29.8,-3,29.95),uv(e,3,29.8,60,29.95),sv(e,`main`,0,-21,0,56,20,4,3.4,`plaster`,[1.35,1.12,.74],{win:[1.7,1.8],step:3}),e.zone=`hall`;let i={wall:`white`,low:[`green`,1.8],floor:`parquet`,floorTint:[1.25,1.15,1],ceil:`white`},a={at:0,w:2.2,h:2.4,kind:`gap`},o=[-10,-6,6,10].map(e=>({at:e,w:2.4,h:2.6,y:2,kind:`window`})),s=[-5,0,5].map(e=>({at:e,w:2.6,h:2.4,y:2.2,kind:`window`}));e.box(`concrete`,-13.4,0,-9.4,13.4,n,9.5),e.box(`cracked`,-2,0,9.4,2,.13,10.8);let c=[1.35,1.12,.74];K(e,`plaster`,`z`,9,9.35,-13.35,13.35,n,t,[a,...o],c),K(e,`plaster`,`z`,-9.35,-9,-13.35,13.35,n,t,[],c);for(let r of[-1,1])K(e,`plaster`,`x`,r>0?13:-13.35,r>0?13.35:-13,-9,9,n,t,s,c);for(let t of[-13.2,-8,-4,4,8,13.2])e.trim(`white`,t-.25,n,9.35,t+.25,5.75,9.45,{tint:[1.3,1.27,1.18]});e.trim(`white`,-13.4,5.45,9.35,13.4,5.75,9.5,{tint:[1.3,1.27,1.18]}),e.box(`slab`,-2.2,2.77,9.35,2.2,2.9499999999999997,11,{solid:!1});for(let t of[-2,2])e.cyl(`paint`,[t,0,10.85],[t,2.77,10.85],.05,.05,10,{solid:!0,tint:W(4881002)});av(e,-13.7,-9.7,13.7,9.7,6.05,.3,`slab`),e.trim(`bitumen`,-13.72,6.05,-9.72,13.72,6.1,9.72),iv(e,-13,-9,13,9,n,t,[{side:`s`,...a},...o.map(e=>({side:`s`,...e})),...s.flatMap(e=>[{side:`w`,...e},{side:`e`,...e}])],i,9);for(let t of[1,-1])e.doors.push({hinge:[-t*1.08,n,9.2],axis:`x`,dir:t,width:1.07,height:2.36,swing:-1.75*t,model:`door_wood`,tint:[1,1,1],locked:!1,label:`Школа № 2`});e.decals.push({sign:`s_school`,pos:[0,3.15,9.362],yaw:0,s:1.3},{sign:`s_gather`,pos:[0,3.75,-8.988],yaw:0,s:.9});for(let t=-2;t<=2;t++)for(let n of[-4.6,4.6])_v(e,t*5,5.75,n,`x`,t!==1||n>0,2);let l=[W(9067076),W(7174748),W(5923960),W(9401412)];for(let t=0;t<7;t++)for(let i of[-6.8,-3.4])t===3&&i>-4||e.prop(`cot`,-10.4+t*3.4,n,i,i<-5?0:Y,{tint:l[Math.floor(r()*4)]});for(let t=0;t<3;t++)e.prop(`cot`,-11.4,n,.6+t*2.6,Y/2,{tint:l[(t+1)%4]});for(let t of[.2,2.4,4.6])e.prop(`seats`,11.9,n,t,-Y/2);e.prop(`clipboardtable`,3.6,n,3,0),e.prop(`chair`,2.6,n,1.9,.2),e.prop(`clipboardtable`,-3.8,n,5.4,Y/2),e.prop(`crate`,-3.9,n,7.4,.2),e.prop(`crate`,-4.8,n,7.5,0),e.prop(`crate`,-3.9,.79,7.4,.5),e.box(`wood`,5.4,.9,4.2,7.6,2.3,4.26,{tint:[1.5,1.2,.9]});for(let t of[5.5,7.5])e.box(`wood`,t-.03,n,4.2,t+.03,.9500000000000001,4.26,{solid:!1});e.decals.push({sign:`s_lists`,pos:[6.5,2.4699999999999998,4.19],yaw:Y,s:.9},{sign:`lists`,pos:[6,1.5999999999999999,4.188],yaw:Y},{sign:`lists`,pos:[6.95,1.5799999999999998,4.188],yaw:Y,roll:.02});for(let[t,r,i]of[[-8,-1,.4],[1.6,7.6,1],[9.4,-.6,2.2],[-6.6,-5,.8]])e.prop(`bags`,t,n,r,i,{s:.7,solid:!1});e.prop(`gurney`,8.8,n,6.6,Y/2),e.prop(`drip`,7.4,n,7,0,{solid:!1}),e.prop(`wheelchair`,10.6,n,7.4,-2.4),e.prop(`planter`,-12.2,n,8.2,0,{s:.8}),e.zone=`yard`,e.prop(`bus`,-12,0,33,Y/2),e.prop(`bus`,12.5,0,32.6,Y/2+.04),e.prop(`car`,22,0,35,-Y/2,{tint:W(0xb5b0a0)});for(let[t,n,r]of[[-5,16,Y/2],[5,16,-Y/2],[-5,24,Y/2]])e.prop(`bench`,t,.02,n,r);for(let[t,n,r]of[[-9,18,3],[9,18,3],[-16,24,1],[16,24,0],[-25,18,4],[25,19,5],[-8,27,3],[8.5,27,1],[-18,41,2],[4,42,0],[22,41,4]])gv(e,t,n,r,.78);for(let[t,n]of[[-13,14.8],[13,14.8],[-20,28],[20,28],[-26,27]])e.prop(`lilac`,t,.05,n,t,{solid:!1});for(let t of[-1,1])for(let n=0;n<9;n++)e.cyl(`paint`,[t*(3.3+n*3),0,29.6],[t*(3.3+n*3),1.2,29.6],.03,.03,8,{tint:W(4881002),solid:!0});for(let t of[-1,1])for(let n of[.45,1.1])e.cyl(`paint`,[t*3.3,n,29.6],[t*27.3,n,29.6],.022,.022,6,{tint:W(4881002)});for(let t of[-1,1])e.blocker(Math.min(t*3.3,t*30),0,29.5,Math.max(t*3.3,t*30),1.3,29.7);ov(e,`farA`,-52,12,1,2),ov(e,`farB`,54,8,3,2),ov(e,`farC`,0,66,2,3)},volumes:[{min:[-14.5,-.25,-10.5],cell:.25,size:[116,26,90]},{min:[-31,-.5,8],cell:.5,size:[124,20,58]}],open:[-6,7.5,24],bounds:{x0:-29,x1:29,z0:-8.9,z1:36.8},ground:0,power:1,clear:()=>.92,spawns:{gate:[1.2,0,33.4,0],bench:[-2.3,0,21.6,.38]},inside:(e,t,n)=>t<5.8&&i4(e,n,-13.1,-9.1,13.1,9.2),blocks:[[-28,28,14,-31,-11],[-57.5,-46.5,26.5,-9,33],[48.5,59.5,26.5,-13,29]]},forest:{title:`Бетонка к станции`,build:function(e){let t=m1(133);e.zone=`ground`,e.skin(`soil`,`y`,-7,1,[-300,-400,800,400]),e.terrain(`soil`,-40,-100,470,100,3,(e,t)=>{let n=Math.abs(t-xy(e));return wy(e,t)-(n<3.6&&(e<298||e>328)?.12:0)});let n=e=>vy(115,165,e)*(1-vy(300,345,e));e.lawns[e.lawns.length-1].h=(e,t)=>Math.abs(t-xy(e))<4||Math.abs(e-Cy(t))<9||e>383&&t>-2&&t<12||n(e)>.2&&cv(e*.5,t*.5)<n(e)*1.3-.35?null:wy(e,t),e.skin(`carglass`,`y`,-2.62,1,[292,-100,334,100],[],{tint:[.9,1,.9]});for(let n=-40;n<470;n+=3)if(!(n>297&&n<by))for(let r of[-1,1]){let i=n+.03,a=n+2.97,o=.74+t()*.3,s=(t()-.5)*.02,c=r<0?-3.4:.03,l=r<0?-.03:3.4,u=(e,t,n)=>[e,Sy(e)+n,xy(e)+t];e.quad(`slab`,[u(i,l,s),u(a,l,-s),u(a,c,-s*.5),u(i,c,s)],{tint:[o,o,o*.97],uo:t(),vo:t()})}e.zone=`bridge`;let r=(t,n)=>{e.box(`slab`,t,-.5,-3.8,n,0,3.8);for(let r of[-1,1]){e.box(`concrete`,t,0,r*3.65-.15,n,.32,r*3.65+.15);for(let i=t+.8;i<n;i+=1.6)e.cyl(`steel`,[i,.3,r*3.65],[i,1.1,r*3.65],.03,.03,6,{tint:nv});e.cyl(`steel`,[t,1.1,r*3.65],[n,1.1,r*3.65],.035,.035,8,{tint:nv}),e.blocker(t,0,r*3.65-.08,n,1.15,r*3.65+.08)}};r(299,310.4),r(317.6,327);for(let t of[308.6,319.4])for(let n of[-2.6,2.6])e.cyl(`concrete`,[t,-5,n],[t,-.4,n],.5,.5,14,{solid:!0});for(let[t,n,r,i]of[[312.6,-1.2,.5,-3.1],[314.8,1.6,-.4,-3],[313.6,2.9,1.2,-2.8]])e.rbox(`slab`,[t,i,n],[3.4,.4,2.6],r,.3,{tint:[.8,.8,.78],solid:!0});for(let n=0;n<9;n++){let r=n%2?1:-1,i=r>0?310.4:317.6,a=-3+n*.75;e.cyl(`rust`,[i,-.2,a],[i+r*(.4+t()*.7),-.25-t()*.5,a+(t()-.5)*.4],.014,.012,5)}e.prop(`bus`,308.2,-.2,.4,_y/2+.05,{pitch:.075,tint:[1,1,1]}),e.decals.push({sign:`note_bus6`,pos:[303.31,1.92,.9],yaw:-_y/2+.05,s:1.1}),e.prop(`bags`,301,.01,2.6,.5,{s:.8,solid:!1}),e.prop(`wheelchair`,300.4,.01,-2.4,1.9),e.prop(`drip`,301.5,0,-2.9,0,{solid:!1,roll:1.35});for(let t of[-5.35,-4.65])e.cyl(`asbestos`,[294,-.36,t],[332,-.36,t],.3,.3,14,{tint:W(0xb8b4a8)});e.box(`wood`,294.4,-.06,-5.5,331.6,.04,-4.5,{tint:[1.25,1.15,1]});for(let t=295;t<332;t+=2.3)e.trim(`wood`,t,.04,-5.56,t+.12,.07,-4.44),e.cyl(`wood`,[t,0,-5.5],[t,1,-5.5],.03,.03,6,{tint:[.8,.75,.7]});e.cyl(`wood`,[295,1,-5.5],[331.4,1,-5.5],.032,.032,6,{tint:[.85,.8,.72]}),e.blocker(295,0,-5.6,331.4,1.1,-5.5);for(let t of[301,313,325])e.box(`concrete`,t-.3,-5,-5.5,t+.3,-.6,-4.5);for(let[t,n,r]of[[296.4,1.9,_y/2],[296.6,-1.5,_y/2+.2]])e.prop(`fbs`,t,0,n,r,{tint:[.9,.9,.86]});e.prop(`barrier`,295,0,3,_y/2+.3),e.zone=`kpp`,dv(e,400,-96,400,-4.1,2.6),dv(e,400,4.1,400,96,2.6);for(let t of[-1,1]){e.box(`concrete`,399.75,0,t*4.1-.25,400.25,3.1,t*4.1+.25);for(let n=4.6;n<60;n+=2.5)e.cyl(`steel`,[400,2.55,t*n],[399.7,3.1,t*n],.025,.025,6,{tint:nv});for(let n of[.15,.3])e.cyl(`steel`,[400-n,2.55+n*1.8,t*4.2],[400-n,2.55+n*1.8,t*60],.006,.006,3,{tint:nv,caps:!1})}for(let t of[1,-1])e.doors.push({hinge:[400,.03,t*3.82],axis:`z`,dir:t>0?-1:1,width:3.78,height:2.5,swing:t*-1.7,model:`gate_leaf`,tint:W(6058072),locked:!1,label:`Ворота КПП`});e.decals.push({sign:`s_stopzone`,pos:[399.9,1.7,-6.2],yaw:-_y/2,s:1.1});let i=391.5,a=396.5,o=.12,s=2.6,c={wall:`white`,low:[`green`,1.2],floor:`linoleum`,ceil:`white`},l={at:392.7,w:1,h:2.08,kind:`door`},u={at:394.8,w:1.8,h:1.1,y:.95,kind:`shop`},d={at:6.9,w:1.8,h:1.1,y:.95,kind:`shop`};e.box(`concrete`,391.3,0,4.1000000000000005,396.7,o,9.1),K(e,`plaster`,`z`,4.9,5.15,i,a,o,s,[l,u]),K(e,`plaster`,`z`,8.65,8.9,i,a,o,s,[]),K(e,`plaster`,`x`,i,391.75,5.15,8.65,o,s,[]),K(e,`plaster`,`x`,396.25,a,5.15,8.65,o,s,[d]),av(e,391.1,4.1000000000000005,396.9,9.200000000000001,2.72+.2,.2,`slab`),iv(e,391.75,5.15,396.25,8.65,o,s,[{side:`n`,...l},{side:`n`,...u},{side:`e`,...d}],c,5),bv(e,392.23,o,5.0200000000000005,`x`,1,.94,`КПП`,{model:`door_wood`,swing:-1.7}),e.prop(`table`,395.65,o,6.9,_y/2),e.prop(`chair`,394.75,o,6.8,_y/2+.2),e.prop(`mattress`,392.5,o,8,_y/2,{solid:!1}),e.prop(`locker`,392.05,o,6.9,_y/2),e.prop(`shield`,394.9,.97,8.63,_y,{solid:!1}),e.lamps.push({pos:[394.1,2.22,6.9],power:.9,on:!0,kind:`room`}),e.prop(`bulb`,394.1,2.72,6.9,0,{solid:!1}),e.decals.push({sign:`s_kpp`,pos:[394.1,2.54,4.888000000000001],yaw:_y}),e.prop(`barrier`,388,0,-2.4,_y/2),e.prop(`gasmask`,389.4,.02,3.6,.4,{solid:!1}),e.prop(`bags`,406,wy(406,5),5,2,{s:.8,solid:!1}),e.prop(`uaz`,414,wy(414,-6.4),-6.4,_y/2+.2),e.zone=`yard`;{let t=xy(30)+6.6,n=wy(30,t);e.prop(`roadsign`,30,n,t,-_y/2,{solid:!1}),e.blocker(29.9,n,t-.9,30.1,n+3,t+.9),e.decals.push({sign:`s_station`,pos:[29.935,n+2.32,t],yaw:-_y/2})}{let t=xy(206)+8.6;e.prop(`firetruck`,206,wy(206,t)+.12,t,_y/2+.5,{roll:.1,solid:!1}),e.blocker(203,-1,t-2.4,209,3,t+2.4),e.prop(`hose`,199,wy(199,t-3)+.02,t-3,.5,{solid:!1}),e.prop(`gasmask`,202,wy(202,t-4),t-4,1,{solid:!1})}for(let[t,n,r,i]of[[64,2,.05,6975824],[118,-5.6,.5,0x9a9c9c],[168,2.1,-.35,8006180],[248,-2,.1,3493994],[272,5.4,.6,3820100]]){let a=xy(t)+n;e.prop(`car`,t,wy(t,a),a,_y/2+r,{tint:W(i)})}for(let[t,n,r]of[[142,2.9,.3],[188,-2.6,-.5],[232,3.2,.9],[263,-3.4,.2],[99,6.8,1.1],[215,-8.5,.4],[154,-9,2.2],[345,9,.8]]){let i=xy(t)+n;e.prop(`log`,t,wy(t,i)-.04,i,r,{s:[.62,.9,.9],solid:!1});for(let n=-1;n<=1;n++){let a=t+Math.cos(r)*n*1.5,o=i-Math.sin(r)*n*1.5;e.blocker(a-.55,-2,o-.35,a+.55,wy(a,o)+.45,o+.35)}}for(let t=20;t<400;t+=60){let n=xy(t)+5.2;Math.abs(t-313)>18&&e.prop(`milepost`,t,wy(t,n),n,0,{solid:!1})}for(let r=-24;r<462;r+=5.2)for(let i of[-1,1])for(let a=0;a<2;a++){let o=r+t()*4.6,s=7.5+a*11+t()*10,c=xy(o)+i*s,l=.72+t()*.5;if(t()<.16+.1*n(o)||Math.abs(o-Cy(c))<9||o>384&&o<406&&Math.abs(c)<14||Math.abs(o-400)<1.6||Math.hypot(o-206,c-xy(206)-8.6)<7)continue;e.zone=`trees`;let u=wy(o,c),d=t()<n(o)*1.25||o>345&&t()<.45;e.prop(d?t()>.4?`rust1`:`rust2`:t()>.4?`pine1`:`pine2`,o,u-.05,c,t()*6.28,{s:[l,l*(.9+t()*.25),l],solid:!1,roll:d?(t()-.5)*.16:0}),e.blocker(o-.2,u,c-.2,o+.2,u+3,c+.2)}},volumes:[{min:[390,-.5,3.5],cell:.25,size:[32,16,28]},{min:[290,-5,-14],cell:1,size:[136,16,30]}],open:[350.5,8.5,-8.5],bounds:{x0:3,x1:440,z0:-66,z1:66},sun:{x0:270,x1:434,z0:-55,z1:55},ground:-8,power:1,floor:wy,grip:Ty,drive:e=>e<292,clear:()=>.06,rad:(e,t,n)=>Ey(e,n),spawns:{east:[12,0,xy(12),n4],bridge:[286,0,0,n4],kpp:[384,0,0,n4]},inside:(e,t,n)=>t<2.8&&i4(e,n,391.7,5.1,396.3,8.7),blocks:[],sees:(e,t)=>e===`kpp`?t>250:e!==`bridge`||Math.abs(t-313)<210},station:{title:`Первомайская АЭС`,build:function(e){let t=m1(171);e.zone=`ground`,e.skin(`soil`,`y`,-.06,1,[-420,-420,420,420]),e.skin(`asphalt`,`y`,0,1,[-60,-22.9,46.6,25.6]),e.skin(`cracked`,`y`,.012,1,[-40,-22.9,22,-18.6]),e.skin(`cracked`,`y`,.012,1,[41,-2,46.6,10]),uv(e,-40,-18.6,-27,-18.45),uv(e,-21,-18.6,22,-18.45),sv(e,`abk`,-8,-31,0,60,16,4,3.5,`plaster`,[1.2,1.12,.98],{win:[1.7,1.8],step:3}),sv(e,`mz`,62,10,3,52,31,2,7.2,`concrete`,[.95,.95,.92],{win:[2.6,4.6],step:4.4,front:e=>Math.abs(e+6)>3.6&&Math.abs(e-14)>3}),e.zone=`abk`,e.decals.push({sign:`s_abk`,pos:[-8,13.2,-22.94],yaw:0,s:1.1}),e.box(`slab`,-13,0,-23,-3,.3,-20.4),e.trim(`carglass`,-11,.3,-22.96,-5,3.2,-22.9);for(let t=0;t<=5;t++)e.trim(`paint`,-11+t*1.18,.3,-22.98,-10.9+t*1.18,3.2,-22.86,{tint:nv});e.prop(`rubble`,-8,.1,-20.8,.2,{s:[1.15,1.25,.8]}),e.rbox(`slab`,[-8,1.9,-20.6],[9.4,.3,4.4],.06,.62,{tint:[.85,.85,.82]}),e.blocker(-13,0,-22.9,-3,3,-18.8);for(let t of[-12.4,-3.6])e.rbox(`concrete`,[t,1.2,-19.6],[.45,2.6,.45],.1,t>-8?.3:-.1);e.zone=`mz`;let n=46.5;e.box(`slab`,43.9,3,1.6,n,3.2,6.4,{solid:!1});for(let t of[1.9,6.1])e.cyl(`paint`,[44.2,0,t],[44.2,3,t],.06,.06,10,{tint:nv,solid:!0});e.trim(`green`,46.44,.05,3.3,n,2.3,4.7);for(let t of[3.22,4.7])e.trim(`steel`,46.4,0,t,n,2.38,t+.08,{tint:nv});e.trim(`steel`,46.4,2.3,3.22,n,2.38,4.78,{tint:nv}),e.trim(`steel`,46.36,1,3.5,46.46,1.12,3.6,{tint:nv}),e.decals.push({sign:`s_wash`,pos:[46.488,2.68,4],yaw:-_y/2}),e.prop(`dome`,45.2,3,4,0,{solid:!1}),e.lamps.push({pos:[45.2,2.8,4],power:3,on:!0,kind:`porch`});for(let t of[-12,-4,12,20,28])e.cyl(`rust`,[46.15,0,t],[46.15,14,t],.14,.14,10,{tint:W(9077880)});for(let[t,n]of[[4.6,.32],[5.5,.22]])e.cyl(`asbestos`,[45.8,t,-16],[45.8,t,.4],n,n,14,{tint:W(0xa8a498)}),e.cyl(`asbestos`,[45.8,t,7.6],[45.8,t,36],n,n,14,{tint:W(0xa8a498)});e.zone=`yard`,e.box(`concrete`,-25.9,0,-18.4,-22.1,2.6,-14.8),e.box(`slab`,-26.2,2.6,-18.7,-21.8,2.8,-14.4),e.trim(`green`,-24.6,.05,-14.8,-23.4,2.1,-14.74);for(let t of[-24.68,-23.4])e.trim(`steel`,t,0,-14.8,t+.08,2.18,-14.7,{tint:nv});e.decals.push({sign:`s_tunnel`,pos:[-24,2.36,-14.78],yaw:0,s:.8});for(let t of[-1,1])e.box(`concrete`,-38+t*2.2-.12,0,-15.12,-38+t*2.2+.12,2.75,-14.88);e.box(`wood`,-40.1,.75,-15.05,-35.9,2.1,-14.95,{tint:[1,.8,.62]}),e.box(`paint`,-40.4,2.75,-15.2,-35.6,2.85,-14.75,{tint:W(6957602)}),e.decals.push({sign:`portraits`,pos:[-38,1.42,-14.944],yaw:0,s:.86},{sign:`s_honour`,pos:[-38,2.4,-14.98],yaw:0,s:.8}),e.box(`paint`,-40.08,2.15,-15.02,-35.92,2.68,-14.99,{tint:W(6957602)}),e.prop(`firetruck`,16,0,-6.5,-.75),e.prop(`firetruck`,31,0,13,2.5),e.prop(`uaz`,e2.x,0,e2.z,-_y/2),e.prop(`uaz`,-28,0,18.6,_y/2+.3);for(let[t,n,r]of[[24,-1.5,.35],[33,3.2,-.1],[40.5,3.4,.15],[24,-14,1.1],[29.5,-19,.7]])e.prop(`hose`,t,.005,n,r,{solid:!1});e.prop(`tent`,-41,0,13,0,{solid:!1}),e.blocker(-43.6,0,10.8,-38.4,2.4,15.2),e.prop(`cot`,-35,0,16,.1,{tint:W(7174748)}),e.prop(`cot`,-33.4,0,16.2,-.06,{tint:W(9067076)}),e.prop(`gurney`,-18.4,0,9.4,.7),e.prop(`gurney`,1.2,0,-14.4,1.4);for(let[t,n,r,i]of[[-35.8,0,11.4,.2],[-35.1,0,11.6,.5],[-35.5,.64,11.5,.1],[12.4,0,6.8,.4],[13.2,0,7.2,1]])e.prop(`crate`,t,n,r,i);for(let[t,n,r]of[[-50,8,_y/2],[-45,-8,.3],[0,20,.1],[4,20.2,0],[24,-20.6,0],[27,-20.4,.1],[-3,-16.8,.05],[-13,-16.9,-.1]])e.prop(`barrier`,t,0,n,r);for(let[t,n,r]of[[10.6,-1.5,.4],[-30,9,1],[20,5,2],[-10,17,.3]])e.prop(`bags`,t,0,n,r,{s:.7,solid:!1});e.prop(`gasmask`,18.4,.01,2.2,.8,{solid:!1}),e.prop(`wheelchair`,-21,0,12,2.2),e.prop(`drip`,-34.2,0,14.8,0,{solid:!1});for(let[t,n,r]of[[-46,-6,0xb5b0a0],[-30,22,3493994]])e.prop(`car`,t,0,n,_y/2+r%3,{tint:W(r)});e.prop(`debris`,26,0,-17,.6,{solid:!1,s:1.4}),e.prop(`debris`,36,0,-15,2,{solid:!1,s:1.6}),e.prop(`debris`,5,0,-17.4,1,{solid:!1,s:1.3}),e.prop(`rubble`,41,-.5,-19.5,1.2,{s:.8});for(let t of[-44,-18,8,34])mv(e,t,22.6);mv(e,-30,-12,_y),mv(e,24,-18,_y),e.lamps.forEach(e=>{e.kind===`street`&&(e.power=75)}),dv(e,-52,-23,-52,-3.6),dv(e,-52,3.6,-52,26),dv(e,-52,26,46.5,26),dv(e,-52,-23,-38,-23),dv(e,22,-23,46.5,-23);for(let t of[1,-1])e.doors.push({hinge:[-52,.03,t*3.55],axis:`z`,dir:t>0?-1:1,width:3.5,height:2.5,swing:t*-1.7,model:`gate_leaf`,tint:W(6058072),locked:!0,label:`Ворота`});for(let[t,n,r]of[[-47,-18,0],[-44,19,2],[-34,-20.6,4],[16,23.4,1]])gv(e,t,n,r,.7);for(let[n,r]of[[-48,-12],[40,24],[-22,24]]){let i=.7+t()*.2;e.prop(`rust2`,n,-.05,r,t()*6,{s:i,solid:!1}),e.blocker(n-.2,0,r-.2,n+.2,3,r+.2)}},volumes:[{min:[-53,-.5,-24],cell:.5,size:[202,20,102]},{min:[-64,-1,-34],cell:2,size:[60,10,34]}],open:[-10,8.8,2],bounds:{x0:-51.2,x1:45.9,z0:-22.2,z1:25.4},ground:0,power:1,clear:()=>0,rad:(e,t,n)=>r2(e,n),spawns:{gate:[-48.5,0,1.5,n4],door:[44.4,0,4,r4],tunnel:[-24,0,-13.4,Math.PI]},inside:()=>!1,blocks:[[-38,22,14.6,-39,-23],[46.5,77.5,15,-16,36]]},unit:{title:`Машинный зал`,gain:1.35,build:function(e){let t=8.5;e.zone=`hall`,e.box(`concrete`,-30.35,-.4,-11.35,28.35,0,11.35);let n=[-16,-9,-2,5,12,19].map(e=>({at:e,w:4.2,h:2.2,y:5,kind:`shop`})),r={at:0,w:1.8,h:2.4,kind:`gap`},i={at:0,w:1.1,h:2.1,y:i2,kind:`door`};K(e,`concrete`,`z`,-11.35,-11,-20.35,28.35,0,t,n),K(e,`concrete`,`z`,11,11.35,-20.35,28.35,0,t,[]),K(e,`concrete`,`x`,-20.35,-20,-11,11,0,t,[r]),K(e,`concrete`,`x`,28,28.35,-11,11,0,t,[i]),iv(e,-20,-11,28,11,0,t,[...n.map(e=>({side:`n`,...e})),{side:`w`,...r},{side:`e`,...i}],d2,4);let a=[2,-9,12,2.5];for(let[n,r,i,o]of[[-20.35,-11.35,a[0],11.35],[a[2],-11.35,28.35,11.35],[a[0],-11.35,a[2],a[1]],[a[0],a[3],a[2],11.35]])e.box(`bitumen`,n,t,r,i,8.8,o),e.skin(`slab`,`y`,8.498,-1,[Math.max(n,-20),Math.max(r,-11),Math.min(i,28),Math.min(o,11)],[],{tint:[.8,.78,.74]});let o=m1(27);for(let t=0;t<26;t++){let n=t/26*4,r=n%1,[i,s,c,l]=n<1?[a[0]+r*10,a[1],0,1]:n<2?[a[2],a[1]+r*11.5,-1,0]:n<3?[a[2]-r*10,a[3],0,-1]:[a[0],a[3]-r*11.5,1,0];e.rbox(`slab`,[i+c*.3,8.58,s+l*.3],[.9+o()*.7,.24,.7+o()*.6],o()*3,(o()-.5)*.5,{tint:[.75,.73,.7]}),e.cyl(`rust`,[i,8.6,s],[i+c*(.8+o()),8.3-o()*.9,s+l*(.8+o())],.016,.012,5)}for(let t of[-17,-11,-5,1,15,21,27])e.prop(`truss`,t,7.15,0,0,{solid:!1});for(let t of[-10.6,10.6]){e.trim(`rust`,-20,6.5,t-.16,28,6.8,t+.16,{tint:W(0x9a7a4a)});for(let n=-18;n<28;n+=6)e.trim(`concrete`,n-.25,0,t>0?t-.2:t-.4,n+.25,6.5,t>0?t+.4:t+.2)}e.trim(`rust`,-14.6,6.8,-10.5,-13.6,7.5,10.5,{tint:W(0xb08a3a)}),e.trim(`rust`,-13.4,6.8,-10.5,-12.4,7.5,10.5,{tint:W(0xb08a3a)}),e.prop(`turbine`,-9.2,0,-3.6,0),e.prop(`turbine`,16,0,-3.6,0),e.prop(`rubble`,5.4,0,2.6,.5,{s:[1,1,1.1]}),e.prop(`rubble`,9.6,0,4.4,2.3,{s:.85}),e.prop(`rubble`,3.4,0,-6.8,1.4,{s:.75}),e.prop(`debris`,1.4,0,7.8,.3,{solid:!1,s:1.3}),e.prop(`debris`,13,0,8.8,2,{solid:!1,s:1.2});for(let[t,n,r,i]of[[-10.3,.22,2.9,`asbestos`],[-10.3,.13,3.5,`rust`],[-10.4,.09,1,`rust`]])e.cyl(i,[-20,r,t],[28,r,t],n,n,12,{tint:W(0xa09a8c)});for(let[t,n,r]of[[-18.6,8.4,.3],[-18.4,9.3,.1],[-18.9,10.3,.4]])e.prop(`crate`,t,0,n,r);e.prop(`hose`,-14.5,.004,7.2,.06,{solid:!1}),e.prop(`hose`,-5.8,.004,8.2,-.1,{solid:!1}),e.prop(`ladder`,-19.8,0,-7,_y/2,{solid:!1}),e.prop(`gasmask`,-5.2,0,9.4,1,{solid:!1});for(let[t,n,r]of[[-17,5.5,1],[-5,5.5,1],[-11,-8.5,0],[15,6.5,1],[21,-8.5,0],[21,5.8,1]])r?(e.prop(`tap`,t,6.55,n,0,{solid:!1}),e.lamps.push({pos:[t,6.2,n],power:9,on:!0,flicker:t===15})):(e.cyl(`enamel`,[t,6.55,n],[t,6.75,n],.25,.06,20,{tint:W(5927012),caps:!1}),e.cyl(`steel`,[t,6.75,n],[t,7.1,n],.012,.012,6));for(let[t,n,r,i]of[[-16,10.72,3.4,1],[-7.6,10.72,3.4,1],[1.6,10.72,3.2,1],[11,10.72,3.4,1],[23,10.72,0,0],[-15,-10,3,1],[-2.4,-10,3,1],[23.4,-10,3,1]]){let a=n>0?-1:1;i&&(e.box(`steel`,t-.16,2.55,Math.min(n,n-a*.28),t+.16,2.62,Math.max(n,n-a*.28),{solid:!1,occ:!1,tint:nv}),e.prop(`dome`,t,2.55,n,0,{solid:!1}),e.lamps.push({pos:[t,2.32,n+a*.1],power:r,on:!0}))}for(let[t,n,r]of[[7,7.9,-3],[5,6.4,.5],[9.4,6.2,-5.5]])e.lamps.push({pos:[t,n,r],power:10,on:!0,kind:`room`,minor:n<7,flicker:!0});e.decals.push({sign:`s_control`,pos:[27.98,6.050000000000001,0],yaw:-_y/2}),e.box(`rust`,25.4,3.38,-2.4,28,i2,11,{tint:W(9210498)});for(let t of[-2,4,10])e.cyl(`rust`,[25.7,0,t],[25.7,3.4,t],.1,.1,10,{solid:!0});vv(e,`x`,1,17,8.7,10.7,0,i2,20,.42,`rust`),yv(e,25.45,-2.4,25.45,8.6,i2),yv(e,25.45,-2.4,28,-2.4,i2);for(let t of[8.72,10.68]){yv(e,17,t,25.4,t,0,i2);for(let n=0;n<10;n++){let r=17+n*.84,i=i2*n/10;e.blocker(r,i,t-.05,r+.84,i+1.4,t+.05)}}e.zone=`wash`;let s=-20.35,c=3.2,l=[{side:`e`,...r}];for(let t of[-1,1])K(e,`concrete`,`z`,t>0?5:-5.35,t>0?5.35:-5,-30.35,s,0,c,[]);K(e,`concrete`,`x`,-30.35,-30,-5,5,0,c,[]),av(e,-30.35,-5.35,s,5.35,3.5,.3),iv(e,-30,-5,s,5,0,c,l,f2,6),e.trim(`green`,-30,.02,-.7,-29.94,2.25,.7);for(let t of[-.78,.7])e.trim(`steel`,-30,0,t,-29.9,2.33,t+.08,{tint:nv});for(let t=0;t<8;t++)e.prop(`locker`,-28.8+t*.46,0,-4.74,0);for(let t=0;t<6;t++)e.prop(`locker`,-28.8+t*.46,0,4.74,_y);e.prop(`bench`,-26,0,-2.9,0);for(let t of[1.2,2.6,4])e.trim(`mosaic`,-23.2,0,t-.65,-21.6,2.1,t-.58,{tint:[1.4,1.5,1.5]}),e.cyl(`chrome`,[-21.4,2.3,t],[-21.9,2.3,t],.014,.014,6),e.cyl(`chrome`,[-21.9,2.32,t],[-21.9,2.22,t],.02,.07,12);e.solids.push({min:[-23.2,0,.5],max:[-21.6,2.1,.65]}),e.decals.push({sign:`s_hall`,pos:[-20.362000000000002,2.72,0],yaw:-_y/2,s:.8},{sign:`danger`,pos:[-20.362000000000002,1.6,-1.5],yaw:-_y/2});for(let[t,n,r]of[[-27,0,1],[-23,0,1],[-25,-3.4,0]])_v(e,t,c,n,`z`,!!r,1.1,t===-23);e.prop(`bags`,-28.6,0,3,.4,{s:.6,solid:!1}),e.prop(`gasmask`,-24.6,0,-3.8,1.2,{solid:!1}),e.zone=`control`;let u=28.35,d=3.3,f={wall:`white`,tint:[1.05,1.08,1],low:[`green`,1.1],floor:`linoleum`,ceil:`white`},p={at:40,w:1,h:2.08,kind:`door`};e.box(`concrete`,u,3.3000000000000003,-7.35,42.35,i2,7.35),av(e,u,-7.35,42.35,7.35,7.2,.3),K(e,`concrete`,`z`,-7.35,-7,u,42.35,i2,d,[]),K(e,`concrete`,`z`,7,7.35,u,42.35,i2,d,[p]),K(e,`concrete`,`x`,42,42.35,-7,7,i2,d,[]),iv(e,u,-7,42,7,i2,d,[{side:`s`,...p},{side:`w`,at:0,w:1.1,h:2.1}],f,8),bv(e,28.17,i2,-.52,`z`,1,1.04,`Щит управления`,{model:`door_iron`,swing:1.6,height:2.06}),bv(e,39.52,i2,7.17,`x`,1,.96,`Лестница вниз`,{model:`door_roof`,swing:-1.6});for(let t of[-4.7,-1.65,1.4,4.45])e.prop(`wpanel`,41.84,i2,t,-_y/2,{s:[1,1.05,1]});for(let t of[30.4,33.45,36.5,39.55])e.prop(`wpanel`,t,i2,-6.84,0,{s:[1,1.05,1]});for(let[t,n]of[[-4.1,.34],[-2,.14],[.1,0],[2.2,-.14]])e.prop(`bpanel`,37.4-Math.abs(n)*1.3,i2,t,-_y/2-n);e.prop(`desk`,32.2,i2,-3,_y/2),e.lamps.push({pos:[32,4.62,-2.7],power:.16,on:!0,kind:`room`,minor:!0}),e.prop(`chair`,31.2,i2,-2.9,_y/2),e.prop(`chair`,35.2,i2,-1.2,1.2),e.prop(`chair`,35.4,i2,1.4,1.9),e.prop(`stool`,34.2,i2,4.6,0),e.box(`enamel`,a2.x-.28,4.55,a2.z,a2.x+a2.step*3+.28,5.45,7,{tint:[.8,.85,.74],solid:!1}),e.decals.push({sign:`s_pumps`,pos:[a2.x+a2.step*1.5,5.3,a2.z-.008],yaw:_y});for(let t=0;t<4;t++)e.decals.push({sign:`pump${t+1}`,pos:[a2.x+a2.step*(3-t),4.8,a2.z-.008],yaw:_y});e.prop(`debris`,34,i2,2.2,1,{solid:!1,s:.6}),e.prop(`planter`,29.4,i2,6,0,{s:.7});for(let[t,n,r]of[[31.5,0,1],[35,-3.5,1],[35,3.5,1],[39.4,0,0]])_v(e,t,6.9,n,`z`,!!r,1.15,t===31.5);e.zone=`stairs`;let m=7.35,h=14.5,g=11.8,_=10.100000000000001;K(e,`concrete`,`x`,35.75,36,m,14.75,Z,_,[{at:8.3,w:1.3,h:2.1,kind:`gap`}]),K(e,`concrete`,`x`,42,42.35,m,14.75,Z,_,[]),K(e,`concrete`,`z`,h,14.75,35.75,42.35,Z,_,[]),K(e,`concrete`,`z`,7,m,35.75,42.35,Z,6.500000000000001,[]),iv(e,36,m,42,h,Z,_,[{side:`w`,at:8.3,w:1.3,h:2.1},{side:`n`,at:40,w:1,h:2.08,y:6.800000000000001}],{wall:`white`,low:[`blue`,1.4],floor:`floor`,ceil:null,skirt:!1},12),av(e,35.75,m,42.35,14.75,7.2,.3),e.box(`concrete`,35.75,-3.5,7,42.35,Z,14.75);for(let t of[i2,.2])e.box(`floor`,36,t-.22,m,42,t,9);for(let t of[1.9,-1.5])e.box(`floor`,36,t-.22,g,42,t,h);for(let t of[1.9,-1.5])vv(e,`z`,-1,g,39.08,42,t,1.7,10,.28);for(let t of[.2,Z])vv(e,`z`,1,9,36,38.92,t,1.7,10,.28);e.box(`white`,38.92,Z,9,39.08,4.6,g,{tint:[.95,.97,.95]}),yv(e,36,9,38.92,9,i2);for(let[t,n]of[[6.9,8.2],[1.6,13.2],[-1.8,13.2]])e.prop(`dome`,39,t,n,0,{solid:!1}),e.lamps.push({pos:[39,t-.25,n],power:1.9,on:!0});e.zone=`deep`;let v=2.6,y=35.75,b=7.35,x=9.7,S={at:22,w:2.4,h:2.2,kind:`gap`},C={at:8.5,w:1.16,h:2.06,kind:`gap`};e.box(`concrete`,-30.35,-3.5,3.6,y,Z,15.4);for(let[t,n,r,i]of[[3.7,7.05,y,10],[17.7,x,26.3,15.3],[-12.3,3.7,4,13.3],[-30.35,7.05,-12,10]])e.box(`concrete`,t,-.6000000000000001,n,r,-.4800000000000001,i);K(e,`concrete`,`z`,7.05,b,4,y,Z,v,[]),K(e,`concrete`,`z`,x,10,4,y,Z,v,[S]),iv(e,4,b,y,x,Z,v,[{side:`s`,...S},{side:`e`,at:8.3,w:1.3,h:2.1},{side:`w`,...C}],p2,14),e.skin(`cracked`,`y`,-3.197,1,[S.at-1.2,x,S.at+1.2,10]),K(e,`concrete`,`x`,17.7,18,10,15,Z,v,[]),K(e,`concrete`,`x`,26,26.3,10,15,Z,v,[]),K(e,`concrete`,`z`,15,15.3,17.7,26.3,Z,v,[]),iv(e,18,10,26,15,Z,v,[{side:`n`,...S}],p2,15);for(let t of[19.4,22,24.6])e.box(`concrete`,t-.6,Z,12.6,t+.6,-2.85,14.4),e.cyl(`enamel`,[t,-2.35,12.8],[t,-2.35,13.6],.42,.42,22,{tint:W(4876920)}),e.cyl(`enamel`,[t,-2.35,13.7],[t,-2.35,14.3],.3,.3,18,{tint:W(6978140)}),e.cyl(`steel`,[t,-2.35,13.5],[t,-2.35,13.8],.09,.09,12),e.cyl(`rust`,[t,-2.3000000000000003,12.9],[t,-.6000000000000001,12.9],.13,.13,12,{tint:W(9067076)}),e.cyl(`rust`,[t,-2.35,12.8],[t,-2.35,12.2],.16,.16,12,{tint:W(9067076)}),e.cyl(`rust`,[t,-2.35,12.2],[t,Z,12.2],.16,.16,12,{tint:W(9067076)}),e.blocker(t-.6,Z,12,t+.6,-1.8000000000000003,14.4);for(let[t,n,r]of[[7.569999999999999,.1,`rust`],[7.85,.06,`asbestos`],[9.5,.08,`rust`]])e.cyl(r,[4,-.8,t],[y,-.8,t],n,n,10,{tint:W(0x9a948a)});e.prop(`debris`,30,Z,8.4,.4,{solid:!1,s:.8}),e.prop(`crate`,33.6,Z,7.9,.2),e.prop(`debris`,12,Z,8.8,2,{solid:!1,s:.8}),e.prop(`valves`,14,Z,7.369999999999999,0,{solid:!1}),e.prop(`valves`,28.5,Z,9.68,_y,{solid:!1});for(let[t,n,r]of[[33,1.8,0],[26.5,1.6,1],[19.5,1.8,0],[12.5,1.6,0],[6.4,2,0]])e.prop(`dome`,t,-.6000000000000001,8.5,0,{solid:!1}),e.lamps.push({pos:[t,-.8,8.5],power:n,on:!0,flicker:!!r});e.prop(`dome`,22,-.6000000000000001,11.4,0,{solid:!1}),e.lamps.push({pos:[22,-.8,11.4],power:1.8,on:!0}),e.decals.push({sign:`s_medpost`,pos:[4.012,-.9000000000000004,8.5],yaw:_y/2,s:.8}),e.zone=`med`;let w=3.7,T={at:8.5,w:1.1,h:2.05,kind:`door`};K(e,`concrete`,`x`,w,4,3.7,13.3,Z,v,[C]),K(e,`concrete`,`x`,-12.3,-12,3.7,13.3,Z,v,[T]),K(e,`concrete`,`z`,3.7,4,-12,w,Z,v,[]),K(e,`concrete`,`z`,13,13.3,-12,w,Z,v,[]),iv(e,-12,4,w,13,Z,v,[{side:`e`,...C},{side:`w`,...T}],{wall:`white`,low:[`blue`,1.4],floor:`linoleum`,ceil:`white`},16),e.skin(`cracked`,`y`,-3.197,1,[w,7.92,4,9.08]),e.doors.push({hinge:[3.85,Z,7.93],axis:`z`,dir:1,width:1.14,height:2.04,swing:1.65,model:`hatch`,tint:[1,1,1],locked:!1,label:`Медпункт`}),bv(e,-12.15,Z,7.97,`z`,1,1.06,`Старый тоннель`,{model:`door_iron`,swing:1.6,height:2.04});for(let[t,n,r,i]of[[-10.8,11.8,_y,7174748],[-8.2,11.8,_y,9067076],[-5.6,11.8,_y,5923960],[-3,11.8,_y,9401412]])e.prop(`cot`,t,Z,n,r,{tint:W(i)});for(let t of[-10.4,-8])e.prop(`hospbed`,t,Z,5.1,0),e.prop(`drip`,t+.75,Z,4.5,0,{solid:!1});for(let t of[-5.4,-4.4])e.prop(`medcab`,t,Z,4.25,0);e.prop(`clipboardtable`,-1.2,Z,5.2,0),e.prop(`gurney`,1.8,Z,11.4,.1),e.prop(`seats`,1.6,Z,4.5,0),e.prop(`crate`,3.1,Z,12.4,.2),e.prop(`bags`,-6.8,Z,9.9,1,{s:.6,solid:!1}),e.prop(`basin`,-11.9,-2.4000000000000004,10.4,_y/2,{solid:!1});for(let[t,n,r]of[[-9,8.5,1],[-4,8.5,1],[1,8.5,1]])_v(e,t,-.6000000000000001,n,`x`,!!r,1,t===1);e.zone=`tunnel`,K(e,`concrete`,`z`,7.05,b,-30,-12.3,Z,v,[]),K(e,`concrete`,`z`,x,10,-30,-12.3,Z,v,[]),K(e,`concrete`,`x`,-30.35,-30,7.05,10,Z,v,[]),iv(e,-30,b,-12.3,x,Z,v,[{side:`e`,...T}],{...p2,low:void 0},17),e.skin(`cracked`,`y`,-3.197,1,[-12.3,7.95,-12,9.05]),e.trim(`green`,-30,-3.18,7.8,-29.94,-1.0500000000000003,9.2);for(let t of[7.72,9.2])e.trim(`steel`,-30,Z,t,-29.9,-.98,t+.08,{tint:nv});e.decals.push({sign:`s_tunnel`,pos:[-29.98,-.8000000000000003,8.5],yaw:_y/2,s:.7});for(let[t,n]of[[7.6499999999999995,.16],[9.45,.1]])e.cyl(`rust`,[-30,-.8500000000000001,t],[-12.3,-.8500000000000001,t],n,n,12,{tint:W(9077880)});e.prop(`debris`,-19,Z,8.2,1,{solid:!1,s:.8}),e.prop(`junkbox`,-25.4,Z,9.2,.4);for(let t of[-15.5,-22,-27.6])e.prop(`dome`,t,-.6000000000000001,8.5,0,{solid:!1}),e.lamps.push({pos:[t,-.8,8.5],power:1.5,on:!0,flicker:t===-22})},volumes:[{min:[-31,Z-.55,-12],cell:.25,size:[296,54,110]},t4],open:[-10,9.4,0],bounds:{x0:-29.8,x1:41.8,z0:-10.9,z1:14.9},ground:Z,power:1,rad:u2,spawns:{wash:[-28.8,0,0,n4],control:[30,i2,0,n4],med:[2.4,Z,8.5,r4]},inside:()=>!0,blocks:[],sees:(e,t,n,r)=>e===`med`||e===`tunnel`||e===`deep`?n<1.2:e===`wash`?n>-.9&&n<6&&r<11:e===`hall`?n>-.9:e!==`control`||n>.8}};function o4(e){let t=new h1;return a4[e].build(t),t}var s4=1.2,c4=s4.toFixed(2),l4=3 .toFixed(2),u4=`
precision highp sampler3D;
uniform sampler3D uSkyVol, uLampVol, uSkyYard, uLampYard;
uniform vec3 uVolMin, uVolSize, uYardMin, uYardSize, uSkyLight, uLampLight, uStreetLight;
uniform vec4 uOpen;
float shLobe(vec3 m, vec3 n) { return max(0.0, 1.0 + 2.0 * dot(m, n)); }
/** sky и lamp: xyz - направление, w - яркость; street - доля уличного фонаря. */
void sampleLight(vec3 p, out vec4 sky, out vec4 lamp, out float street) {
  sky = uOpen; lamp = vec4(0.0); street = 1.0;
  vec3 hq = (p - uVolMin) / uVolSize, he = min(hq, 1.0 - hq) * uVolSize;
  float hw = clamp(min(min(he.x, he.z), uVolSize.y * (1.0 - hq.y)) / 1.5, 0.0, 1.0);
  vec3 q = (p - uYardMin) / uYardSize, e = min(q, 1.0 - q) * uYardSize;
  float w = clamp(min(min(e.x, e.z), uYardSize.y * (1.0 - q.y)) / 4.0, 0.0, 1.0);
  if (w > 0.0 && hw < 1.0) {
    vec4 s = textureLod(uSkyYard, q, 0.0), l = textureLod(uLampYard, q, 0.0);
    sky = mix(sky, vec4(s.xyz * 2.0 - 1.0, s.a * s.a * ${c4}), w);
    lamp = vec4(l.xyz * 2.0 - 1.0, l.a * l.a * ${l4} * w);
  }
  q = hq; w = hw;
  if (w > 0.0) {
    vec4 s = textureLod(uSkyVol, q, 0.0), l = textureLod(uLampVol, q, 0.0);
    float a = s.a * s.a * ${c4};
    sky = mix(sky, vec4(s.xyz * 2.0 - 1.0, a), w);
    lamp = mix(lamp, vec4(l.xyz * 2.0 - 1.0, l.a * l.a * ${l4}), w);
    street = mix(1.0, smoothstep(0.12, 0.4, a / uOpen.w), w);
  }
}`,d4=`
precision highp sampler2DShadow;
uniform sampler2DShadow uSunMap; uniform mat4 uSunMat; uniform vec3 uSunDir, uSunCol; uniform float uSunTexel, uShade;
float sunAt(vec3 p, float bias) {
  vec3 q = (uSunMat * vec4(p, 1.0)).xyz;
  if (min(q.x, q.y) < 0.0 || max(q.x, q.y) > 1.0) return 1.0;
  return texture(uSunMap, vec3(q.xy, q.z - bias));
}
/** Тени облаков плывут по земле. */
float cloudShade(vec2 p, sampler2D noise, float t) { return mix(0.42, 1.0, smoothstep(0.36, 0.56, textureLod(noise, p * 0.0011 + vec2(t * 0.00045, t * 0.0002), 0.0).r)); }`,f4=`
uniform float uHome;
float turfAt(vec2 p, sampler2D noise) {
  float n = textureLod(noise, p * 1.7 / 32.0, 0.0).r, big = textureLod(noise, p * 0.22 / 32.0, 0.0).r, c = smoothstep(0.30, 0.43, n * 0.42 + big * 0.48);
  if (uHome > 0.5) { // вытоптано: качели, горка, дорожка к лавке
    float w = min(min(length((p - vec2(-10.5, 25.4)) / vec2(2.6, 1.3)), length((p - vec2(-4.6, 24.0)) / vec2(0.9, 1.2))), min(length((p - vec2(-18.5, 24.4)) / vec2(1.5, 2.2)), length((p - vec2(29.6, 22.0)) / vec2(1.8, 0.9))));
    float path = abs(p.y - 25.0 - 0.6 * sin(p.x * 0.35)) + step(1.0, p.x) * 9.0 + step(p.x, -19.0) * 9.0;
    c *= smoothstep(0.55, 1.25, w + n * 0.5) * smoothstep(0.1, 0.55, path + n * 0.3);
  }
  return c;
}`,p4=new H(.2,.275,.42),m4=new H(1,.68,.38).multiplyScalar(.78),h4=new H(1,.52,.2).multiplyScalar(.3),Q={uSkyVol:{value:null},uLampVol:{value:null},uSkyYard:{value:null},uLampYard:{value:null},uVolMin:{value:new B},uVolSize:{value:new B(1,1,1)},uYardMin:{value:new B},uYardSize:{value:new B(1,1,1)},uSkyLight:{value:p4.clone()},uLampLight:{value:m4.clone()},uStreetLight:{value:h4.clone()},uOpen:{value:new sr},uTime:{value:0},uHome:{value:1},uPower:{value:1},uTorch:{value:new sr(0,0,-1,0)},uGlow:{value:new sr},uTurfMap:{value:null},uSunMap:{value:null},uSunMat:{value:new fr},uSunDir:{value:new B(.7,.5,.5)},uSunCol:{value:new H(0,0,0)},uSunTexel:{value:.04},uShade:{value:0},uFogK:{value:4e-5},uNoise:{value:null},uSkyCube:{value:null},uTv:{value:null},uTvMode:{value:2},uTvPos:{value:new sr},uTvGlow:{value:new H(0,0,0)}};function g4(e=5200){let t=new Float32Array(e*3);for(let e=0;e<t.length;e++)t[e]=Math.random();let n=new xo;n.setAttribute(`position`,new ao(t,3));let r=new hc(n,new cl({transparent:!0,depthWrite:!1,uniforms:{...Q,uH:{value:1e3},uAsh:{value:0},uDust:{value:0}},vertexShader:`
      ${u4}
      ${d4}
      uniform float uTime, uH, uHome, uAsh, uDust; varying vec4 vC; varying float vFlake;
      void main() {
        vec3 B = mix(vec3(14.0, 8.0, 14.0), vec3(26.0, 14.0, 26.0), uAsh), s = position; float k = fract(s.x * 91.7 + s.z * 37.3), k2 = fract(s.y * 57.1 + s.x * 13.7);
        float fall = mix(0.03 + 0.05 * k, 0.45 + k * 0.5, max(uAsh, uDust));
        vec3 p = s * B;
        p.y -= uTime * fall;
        float sway = mix(0.5, 0.9, uAsh);
        p.x += uTime * mix(0.10, 0.34, uAsh) + sin(uTime * (0.3 + k) + s.z * 40.0) * sway;
        p.z += uTime * 0.07 + cos(uTime * (0.25 + k * 0.7) + s.x * 40.0) * sway;
        p = mod(p - cameraPosition + B * 0.5, B) - B * 0.5 + cameraPosition;
        vec4 m = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * m;
        vec4 sky, lamp; float st; sampleLight(p, sky, lamp, st);
        bool inside = uHome > 0.5 ? abs(p.x) < 31.6 && abs(p.z) < 6.7 && p.y < 26.3 : sky.w < uOpen.w * 0.55;
        float d = -m.z, sun = sunAt(p, 0.0002);
        float ash = inside ? 0.0 : step(k2, uAsh * 0.9);
        vFlake = ash;
        float size = mix(0.0035 + 0.004 * k, 0.012 + 0.016 * k * k, ash) * uH / d;
        vec3 glow = uSunCol * sun * (inside ? 0.55 : 0.45) + uLampLight * lamp.w * 0.25;
        vC.rgb = mix(glow + uSkyLight * sky.w * 0.12, (uSkyLight * sky.w * 0.55 + uSunCol * sun * 0.2) * mix(0.35, 1.2, k), ash);
        float few = ash > 0.5 ? 1.0 : inside ? (uDust > 0.02 ? uDust : step(k, 0.5) * 0.55 * sun) : step(k, 0.2) * 0.75 * (1.0 - uAsh) * sun;
        if (uDust > 0.02 && inside) { vC.rgb += uSkyLight * sky.w * 0.5 + vec3(0.02); size *= 1.6; }
        float far = mix(6.5, 12.5, uAsh);
        vC.a = d < 0.25 || p.y < 0.0 ? 0.0 : few * min(1.0, size / 1.5) * smoothstep(far, far * 0.6, d) * smoothstep(0.25, 0.9, d);
        gl_PointSize = vC.a > 0.003 ? clamp(size, 1.5, 26.0) : 0.0;
      }`,fragmentShader:`varying vec4 vC; varying float vFlake;
      void main() { vec2 q = gl_PointCoord - 0.5; float r = length(q) * (1.0 + vFlake * 0.35 * sin(atan(q.y, q.x) * 3.0 + vC.r * 40.0)); gl_FragColor = vec4(vC.rgb, vC.a * smoothstep(0.5, mix(0.1, 0.34, vFlake), r)); }`}));return r.frustumCulled=!1,r.renderOrder=9,r}function _4(e){let t=e.filter(e=>e.on&&e.kind!==`room`),n=t.length,r=new cd;r.setAttribute(`position`,new co([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]);let i=new Float32Array(n*4),a=new Float32Array(n*3);t.forEach((e,t)=>{let n=e.kind===`street`;i.set([...e.pos,n?5.5:1.1],t*4);let r=n?h4:m4,o=(n?.5:.13)*Math.min(1,e.power);a.set([r.r*o,r.g*o,r.b*o],t*3)}),r.setAttribute(`aC`,new Ss(i,4)),r.setAttribute(`aCol`,new Ss(a,3)),r.instanceCount=n;let o=new vs(r,new cl({transparent:!0,depthWrite:!1,blending:2,uniforms:{uOn:{value:1}},vertexShader:`uniform float uOn; attribute vec4 aC; attribute vec3 aCol; varying vec2 q; varying vec3 k;
      void main() { q = position.xy; vec4 m = viewMatrix * vec4(aC.xyz, 1.0); float d = length(m.xyz);
        m.xyz += normalize(-m.xyz) * min(0.4, d * 0.3); m.xy += q * aC.w; k = aCol * uOn * smoothstep(0.6, 3.0, d) * exp(-d * 0.008); gl_Position = projectionMatrix * m; }`,fragmentShader:`varying vec2 q; varying vec3 k; void main() { float r = length(q); float a = max(0.0, 1.0 - r); gl_FragColor = vec4(k * (a * a * a + 0.5 * pow(a, 12.0) * 6.0), 1.0); }`}));return o.frustumCulled=!1,o.renderOrder=8,o}var v4=class{room=new id(m4,0,8,2);lamps;now=null;fade=0;map;indoors=!1;constructor(e,t,n){this.map=n,this.lamps=e.filter(e=>e.on&&!e.minor&&e.kind!==`street`);let r=this.room;r.castShadow=!0,r.shadow.mapSize.set(512,512),r.shadow.autoUpdate=!1,r.shadow.radius=3,r.shadow.camera.near=.06,r.shadow.bias=-.004,r.shadow.normalBias=.04,t.add(r)}refresh(){this.room.shadow.needsUpdate=!0}force(e){this.indoors=e,this.room.visible=e}update(e,t,n){let r=this.lamps.length>0&&this.map.inside(t.x,t.y,t.z);r!==this.indoors&&this.fade===0&&this.force(r);let i=null,a=r?7.5:0;for(let e of this.lamps){let n=Math.hypot(e.pos[0]-t.x,(e.pos[1]-t.y-.6)*2.2,e.pos[2]-t.z)*(e===this.now?.82:1);n<a&&(a=n,i=e)}i===this.now?this.fade=Math.min(+!!i,this.fade+e*6):(this.fade=Math.max(0,this.fade-e*9),this.fade===0&&(this.now=i,i&&(this.room.position.set(...i.pos),this.room.shadow.needsUpdate=!0)));let o=this.fade*(this.now?.power??0);this.now?.flicker&&(o*=y4(n)),this.room.intensity=o*3.1*Q.uPower.value}};function y4(e){return Math.sin(e*1.3)+Math.sin(e*2.9+1)+Math.sin(e*.7+2)>.9?.25+.75*Math.abs(Math.sin(e*31)*Math.sin(e*17.3)):1}var b4=new Set([`siren`,`stairs`,`stomp`,`window`,`birds`,`night`,`engine`,`start`,`boom`,`door_iron`,`door_wood`]),x4={birds:3.2,night:6,engine:2.6,start:2.6,door_iron:3.4,door_wood:1.5,boom:1.1},S4=[`birds`,`night`,`engine`,`yard`,`dead`,`flat`,`stairs`,`cellar`,`hall`,`siren`,`panic`,`water`,`breath`,`geiger`,`fire`,`machine`],C4=class{ctx=null;master;echo;hiss;buffers=new Map;layers=new Map;last=-1;volume=.7;start(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new AudioContext;this.master=e.createGain();let t=e.createDynamicsCompressor();t.threshold.value=-9,t.ratio.value=6,t.attack.value=.004,t.release.value=.25,this.master.connect(t).connect(e.destination);let n=e.createBuffer(2,e.sampleRate*1.7,e.sampleRate);for(let e=0;e<2;e++){let t=n.getChannelData(e),r=0;for(let e=0;e<t.length;e++)r+=(Math.random()*2-1-r)*.42,t[e]=r*(1-e/t.length)**3.2}let r=e.createConvolver();r.buffer=n,this.echo=e.createGain(),this.echo.gain.value=0,this.echo.connect(r).connect(this.master);let i=e.createBuffer(1,e.sampleRate*2,e.sampleRate),a=i.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=Math.random()*2-1;let o=e.createBufferSource(),s=e.createBiquadFilter();o.buffer=i,o.loop=!0,s.type=`highpass`,s.frequency.value=2600,this.hiss=e.createGain(),this.hiss.gain.value=0,o.connect(s).connect(this.hiss).connect(this.master),o.start();for(let t of S4){let n=e.createGain(),r=e.createBiquadFilter();n.gain.value=0,r.type=`lowpass`,r.frequency.value=16e3,n.connect(r).connect(this.master),this.layers.set(t,{gain:n,low:r,on:!1,now:0})}this.setVolume(this.volume)}setVolume(e){this.volume=e,this.ctx&&(this.master.gain.value=e)}suspend(){this.ctx?.suspend()}layer(e,t,n=16e3,r=.5,i=0){let a=this.layers.get(e),o=this.ctx;a&&o&&(!a.on&&t>.003&&(a.on=!0,this.sfxBuffer(e).then(e=>{if(!e)return;let t=o.createBufferSource();t.buffer=e,t.loop=!0,t.connect(a.gain),t.start(0,Math.random()*e.duration),a.src=t})),i&&a.src&&a.src.playbackRate.setTargetAtTime(i,o.currentTime,.12),a.gain.gain.setTargetAtTime(t*(x4[e]??1),o.currentTime,r/3),a.low.frequency.setTargetAtTime(n,o.currentTime,r/3),a.now=t)}layerLevel(e){return this.layers.get(e)?.now??0}space(e){this.ctx&&this.echo.gain.setTargetAtTime(e,this.ctx.currentTime,.3)}static_(e){this.ctx&&this.hiss.gain.setTargetAtTime(e*.06,this.ctx.currentTime,.15)}load(e,t){let n=this.buffers.get(e);return n||this.buffers.set(e,n=fetch(t).then(e=>e.arrayBuffer()).then(e=>this.decode(e))),n}sfxBuffer(e){return this.load(`sfx/`+e,`./sfx/${e}.${b4.has(e)?`mp3`:`wav`}`)}clip(e){return this.load(`voice/`+e,`./voice/${e}.mp3`)}async decode(e){try{return await this.ctx?.decodeAudioData(e)??null}catch(e){return console.warn(`Запись не читается`,e),null}}sfx(e,t=1,n={}){let r=this.ctx;r&&this.sfxBuffer(e).then(i=>{if(!i||r.state!==`running`)return;let a=r.createBufferSource(),o=r.createGain(),s=r.createStereoPanner();a.buffer=i,a.playbackRate.value=n.rate??1,o.gain.value=t*(x4[e]??1),s.pan.value=n.pan??0;let c=a;if(n.low){let e=r.createBiquadFilter();e.type=`lowpass`,e.frequency.value=n.low,c=c.connect(e)}c.connect(o).connect(s),s.connect(this.master);let l=r.createGain();l.gain.value=n.wet??1,s.connect(l).connect(this.echo),n.slice?a.start(0,n.slice[0],n.slice[1]):a.start()})}step(e,t){let n=Math.floor(Math.random()*5);n===this.last&&(n=(n+1)%5),this.last=n,this.sfx(`step_`+e,(t?.5:.3)*(.85+Math.random()*.3),{slice:[n*.5,.48],rate:.94+Math.random()*.12,pan:n%2?.12:-.12})}play(e,t,n,r=!1){if(!this.ctx)return null;let i=this.ctx,a=i.createBufferSource(),o=i.createGain();a.buffer=e,a.loop=r,o.gain.value=0;let s=(e,t,n=.7)=>{let r=i.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=n,r},c=t===`near`?[s(`highpass`,130),s(`lowpass`,7200)]:t===`tv`?[s(`highpass`,260),s(`lowpass`,4300),s(`peaking`,1500)]:t===`wall`?[s(`highpass`,110),s(`lowpass`,900),s(`lowpass`,1500)]:[s(`highpass`,500),s(`lowpass`,2600),s(`peaking`,1700,2)],l=a;for(let e of c)l=l.connect(e);if(l.connect(o).connect(this.master),t!==`tv`){let e=i.createGain();e.gain.value=.5,o.connect(e).connect(this.echo)}let u={tv:.9,wall:1.5,intercom:.9,near:1.1}[t],d=!1;return a.onended=()=>{d||(d=!0,n())},a.start(),{volume:e=>o.gain.setTargetAtTime(e*u,i.currentTime,.12),stop:()=>{d||(d=!0,o.gain.setTargetAtTime(0,i.currentTime,.04),a.stop(i.currentTime+.25))}}}sfxLoop(e){return this.sfxBuffer(e)}},w4=new H,T4=new H(.016,.021,.034),E4=new H(.4,.49,.6),e3=new H(.62,.5,.38),t3=new H(.4,.355,.265),n3=new H;w4.copy(E4);var r3=class{mat;tmp=new Si;target=new uf(1024,{type:g,generateMipmaps:!0,minFilter:c});cams=new dd(.1,50,this.target);face=6;drawn=new B(-1,-1,-1);renderer;smoke=new B(0,0,1);constructor(e){this.renderer=e,this.mat=new cl({side:1,depthWrite:!1,toneMapped:!1,uniforms:{fog:{value:w4},day:{value:1},sick:{value:0},gold:{value:0},sun:Q.uSunDir,smoke:{value:this.smoke}},vertexShader:`varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        varying vec3 d; uniform vec3 fog, sun, smoke; uniform float day, sick, gold;
        float h(vec3 p) { p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float n(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
                     mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
        float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 6; i++) { s += a * n(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
        void main() {
          vec3 v = normalize(d); float up = max(v.y, 0.0), near = max(dot(v, sun), 0.0);
          float flatNear = max(dot(normalize(v.xz + 1e-4), normalize(sun.xz)), 0.0);
          vec3 zenith = mix(vec3(0.006, 0.010, 0.022), vec3(0.085, 0.19, 0.43), day), col = mix(zenith, fog, exp(-up * 5.2) * 0.92 + 0.02);
          // У солнца небо теплее и светлее
          vec3 warm = mix(vec3(1.0, 0.93, 0.8), vec3(1.0, 0.62, 0.3), gold);
          col += warm * day * (pow(near, 6.0) * 0.14 + pow(near, 90.0) * 0.5) * (1.0 - 0.6 * sick);
          col += warm * day * gold * pow(flatNear, 3.0) * exp(-up * 6.0) * 0.32;
          // Кучевые облака: освещённый край и серое дно
          vec3 p = vec3(v.x, 0.0, v.z) / (up + 0.16) * 1.15, o = vec3(3.0, 0.0, 11.0);
          float c = fbm(p + o), c2 = fbm(p + o + vec3(sun.x, 0.0, sun.z) * 0.16), edge = mix(0.50, 0.36, sick);
          float cover = smoothstep(edge, edge + 0.13, c) * smoothstep(0.015, 0.16, up), thick = smoothstep(edge, edge + 0.34, c);
          float lit = clamp(0.62 + (c - c2) * 4.6, 0.0, 1.0);
          vec3 bright = mix(vec3(1.02, 0.99, 0.94), vec3(1.15, 0.82, 0.56), gold), dark = mix(vec3(0.40, 0.45, 0.54), vec3(0.42, 0.38, 0.42), gold);
          vec3 cloud = mix(dark, bright, lit * (1.0 - 0.45 * thick)) * mix(0.018, 1.0, day) + warm * day * pow(near, 8.0) * (1.0 - thick) * 0.8;
          col = mix(col, cloud, cover * 0.94);
          if (day < 0.5) col += step(0.9978, h(floor(v * 210.0))) * (1.0 - cover) * (1.0 - day * 2.0) * smoothstep(0.05, 0.3, up) * (1.0 - sick) * 0.35;
          // После выброса: бурая пелена и широкий дымный шлейф со стороны станции
          float l = dot(col, vec3(0.3, 0.59, 0.11));
          col = mix(col, l * vec3(1.04, 0.90, 0.64), sick * 0.82) * (1.0 - 0.18 * sick);
          float along = dot(normalize(v.xz + 1e-4), normalize(smoke.xz)), reach = smoothstep(-0.75, 0.9, along + (fbm(p * 1.7 + 30.0) - 0.5) * 0.9);
          float veil = sick * reach * smoothstep(0.02, 0.2, up) * smoothstep(0.30, 0.62, fbm(p * vec3(0.8, 1.0, 1.5) + 60.0) + 0.22 * reach);
          vec3 soot = mix(vec3(0.012), vec3(0.135, 0.118, 0.092), 0.25 + 0.75 * fbm(p * 2.6 + 90.0)) * mix(0.15, 1.0, day);
          col = mix(col, soot, veil * 0.86);
          col += vec3(0.9, 0.27, 0.05) * sick * exp(-up * 9.0) * pow(max(along, 0.0), 10.0) * mix(0.30, 0.10, day); // зарево над станцией
          float disc = smoothstep(0.99972, 0.99985, dot(v, sun));
          col += mix(vec3(0.55, 0.6, 0.7), warm * 26.0, day) * disc * (1.0 - cover * 0.9) * mix(1.0, 0.1, sick) * (1.0 - veil);
          if (v.y < 0.0) col = mix(fog, fog * 0.45, smoothstep(0.02, 0.3, -v.y));
          gl_FragColor = vec4(col, 1.0);
        }`}),this.tmp.add(new vs(new Ec(10,32,24),this.mat)),Q.uSkyCube.value=this.target.texture,this.jump(1,0,.4)}get texture(){return this.target.texture}set(e,t,n){w4.lerpColors(T4,n3.lerpColors(E4,e3,n*.55),e).lerp(n3.copy(t3).multiplyScalar(.07+.93*e),t*.85);let r=this.mat.uniforms;r.day.value=e,r.sick.value=t,r.gold.value=n,this.drawn.set(e,t,n)}jump(e,t,n){this.set(e,t,n),this.face=6,this.cams.update(this.renderer,this.tmp)}refresh(e,t,n){this.set(e,t,n),this.face=0}update(e,t,n){if(this.face<6){let e=this.renderer,t=this.target,n=this.cams.children[this.face];t.texture.generateMipmaps=this.face===5,e.setRenderTarget(t,this.face),e.render(this.tmp,n),e.setRenderTarget(null),t.texture.generateMipmaps=!0,this.face++;return}let r=this.drawn;(Math.abs(e-r.x)>.02||Math.abs(t-r.y)>.04||Math.abs(n-r.z)>.05)&&(this.set(e,t,n),this.face=0)}},i3=new H(.03,.04,.066),a3=new H(.4,.5,.68),o3=new H(.47,.42,.31),s3=new H(2.35,2.12,1.74),c3=new H(2.5,1.62,.84),l3=new H(.62,.42,.22),u3=new H(.055,.072,.105),d3=new H(7,4.6,2.3),f3=new H(1.6,.62,.16),p3=gn.smoothstep,m3=class e{day=1;sick=0;power=1;flash=0;gold=0;blink=0;tmp=new H;sky;mats;constructor(e,t){this.sky=e,this.mats=t}static at(e){let t=e%1440;return p3(t,290,390)*(1-p3(t,1150,1255))}static golden(e){let t=e%1440;return Math.max(1-p3(t,400,600),p3(t,1e3,1170))}jump(t,n=!1){this.day=e.at(t),this.gold=e.golden(t),n?this.sky.refresh(this.day,this.sick,this.gold):this.sky.jump(this.day,this.sick,this.gold)}flickerFor(e){this.blink=e}update(t,n,r,i,a,o){let s=n%1440,c=Q,l=this.sick;this.day=e.at(n),this.gold=e.golden(n),this.sky.update(this.day,l,this.gold);let u=.003+.0012*(1-this.day)+.0052*l;i.fog.color.copy(w4),i.fog.density=u,c.uFogK.value=u*u,c.uSkyLight.value.lerpColors(i3,a3,this.day).lerp(this.tmp.copy(o3).multiplyScalar(.07+.93*this.day),l*.8);let d=p3(s,330,410)*(1-p3(s,1120,1205)),f=s<325||s>1225?1-this.day:0;c.uSunCol.value.lerpColors(s3,c3,this.gold).lerp(l3,l*.93).multiplyScalar(d).add(this.tmp.copy(u3).multiplyScalar(f*(1-.5*l))),this.flash=Math.max(0,this.flash-t*(.35+this.flash*.9)),this.flash>0&&c.uSkyLight.value.add(this.tmp.copy(f3).multiplyScalar(this.flash*this.flash)),this.blink=Math.max(0,this.blink-t);let p=Math.sin(r*41)*Math.sin(r*17.3+1)>.1?.12:.85,m=this.blink>0?p:this.power;c.uPower.value+=(m-c.uPower.value)*(1-Math.exp(-t*26));let h=c.uPower.value,g=(1-p3(s,335,345)*(1-p3(s,1175,1185)))*h;c.uLampLight.value.copy(m4).multiplyScalar(h),c.uStreetLight.value.copy(h4).multiplyScalar(g),a&&(a.material.uniforms.uOn.value=g),this.mats.lamp.color.copy(d3).multiplyScalar(h*o+.012),this.mats.lampStreet.color.copy(d3).multiplyScalar(g+.012),this.mats.shade.emissiveIntensity=.5*h}exposure(e,t=1){let n=p3(e,.05,.5),r=Q.uPower.value,i=this.day,a=gn.lerp(2.5,2.9,i);return t===1?gn.lerp(a+(1-r)*(2.7+1.3*(1-i)),gn.lerp(3.6,.92+.28*this.sick,i),n):gn.lerp(2.35,2.2,i)*t+(1-r)*1.5}},h3=[`wake`,`sandwich`,`table`,`chair`,`eat`,`sofa`,`remote`,`button`,`news`,`urgent`,`windows`,`lock`,`quiet`,`phone`,`note`,`decay`,`pack`,`mask`,`leave`,`road`],g3=`road.district.shelter.breaker.through.center.hospital.ward.gather.board.end.sleep.garage.parts.fit.start.drive.station.bandage.post.arrive.school.end2.kit.back.west.again.turn.forest.bus6.kpp.gate.open.yard.suit.enter.hall.panel.pumps.down.mom.out.dawn.home.fin`.split(`.`),_3=e=>g3.includes(e),v3=[...h3,...g3.slice(1)],y3=e=>v3.indexOf(e),b3={backpack:{name:`Рюкзак`,about:`Отцовский, походный.`},respirator:{name:`Респиратор`,about:`Задерживает радиоактивную пыль. Работает, только пока надет.`,use:`Надеть или снять`},torch:{name:`Фонарик`,about:`Жестяной, с новыми батарейками. Клавиша F.`,use:`Включить или выключить`},food:{name:`Колбаса и сыр`,about:`Хватит, чтобы нормально поесть.`,use:`Съесть`},choco:{name:`Шоколадный батончик`,about:`Быстро перебить голод.`,use:`Съесть`},water:{name:`Вода, 1 литр`,about:`Несколько больших глотков.`,use:`Выпить`},bandage:{name:`Бинты`,about:`Перевязать раны и восстановить силы.`,use:`Перевязаться`},pass:{name:`Пропуск`,about:`На въезд в Синегорск. Выписан на Семёнова с заправки.`},dosimeter:{name:`Дозиметр`,about:`Из школьного медпункта. Чем чаще треск, тем быстрее надо уходить.`},iodine:{name:`Йод в таблетках`,about:`Три часа облучение действует вдвое слабее.`,use:`Принять`},suit:{name:`Защитный костюм`,about:`Резиновый, с капюшоном. Без него у пролома не простоять и минуты.`,use:`Надеть или снять`}},x3=`Саша.Дима.Миша.Коля.Серёжа.Витя.Лёша.Женя.Костя.Юра.Ваня.Игорь.Олег.Вова.Толя.Гена.Рома.Денис.Максим.Антон.Кирилл.Стас.Вадим.Слава.Федя.Гриша.Петя.Боря.Илья.Артём`.split(`.`),S3=`save`,C3=`guest`,w3=1,T3=()=>({run:Math.random().toString(36).slice(2,10),map:`home`,pos:null,yaw:0,pitch:0,time:480,hp:100,food:55,drink:60,iodine:0,items:{},mask:!1,torch:!1,suit:!1,stage:`wake`,car:null,flags:{},doors:[],taken:[],brothers:{}}),E3=e=>e.startsWith(`said:`),e6=class e{data=T3();share=null;guest=!1;me=0;static exists(){return e.read()!==null}static read(){try{let e=JSON.parse(localStorage.getItem(S3)??`null`);return e?.v===w3?{...T3(),...e.data}:null}catch{return null}}load(){let t=e.read();return t&&(this.data=t),!!t}save(){let{run:e,hp:t,food:n,drink:r,iodine:i,items:a,mask:o,torch:s,suit:c}=this.data;this.guest?localStorage.setItem(C3,JSON.stringify({run:e,hp:t,food:n,drink:r,iodine:i,items:a,mask:o,torch:s,suit:c})):localStorage.setItem(S3,JSON.stringify({v:w3,data:this.data}))}reset(){this.data=T3(),this.guest||localStorage.removeItem(S3)}world(){let{run:e,stage:t,flags:n,doors:r,taken:i,time:a,car:o,map:s,pos:c}=this.data;return{run:e,stage:t,flags:Object.fromEntries(Object.entries(n).filter(([e])=>!E3(e))),doors:r,taken:i,time:a,car:o,map:s,pos:c}}visit(e){let t=y3(e.stage)>y3(`pack`),n={};for(let[r,i]of[[`backpack`,1],[`respirator`,1],[`torch`,1],[`water`,2],[`food`,1],[`choco`,1],[`bandage`,2]])(t||e.flags[`took:`+r])&&(n[r]=i);let r={items:n,mask:y3(e.stage)>=y3(`leave`),...t?{food:80,drink:80}:{}};try{let t=JSON.parse(localStorage.getItem(C3)??`null`);t?.run===e.run&&(r={...t,hp:Math.max(40,t.hp)})}catch{}let i=this.data.run===e.run?Object.fromEntries(Object.entries(this.data.flags).filter(([e])=>E3(e))):{};this.data={...T3(),...r,...e,flags:{...e.flags,...i}},y3(e.stage)>=y3(`back`)&&(this.data.items.dosimeter??=1,this.data.items.iodine??=1),y3(e.stage)>=y3(`enter`)&&!this.data.items.suit&&(this.data.items.suit=1,this.data.suit=!0)}brother(e,t){let n=this.data.brothers,r=Object.hasOwn(n,e)?n[e]:null,i=[1,2,3].filter(e=>!t.includes(e));if(r)return t.includes(r.look)&&(r.look=i[0]??3),r;let a=new Set(Object.values(n).map(e=>e.name)),o=x3.filter(e=>!a.has(e)),s=o.length?o:x3,c=new Set(Object.values(n).map(e=>e.look));return n[e]={name:s[Math.floor(Math.random()*s.length)],look:i.find(e=>!c.has(e))??i[0]??3}}has(e){return(this.data.items[e]??0)>0}give(e,t=1){this.data.items[e]=(this.data.items[e]??0)+t}spend(e){let t=(this.data.items[e]??0)-1;t>0?this.data.items[e]=t:delete this.data.items[e]}flag(e){return this.data.flags[e]??0}set(e,t=1){this.data.flags[e]!==t&&(this.data.flags[e]=t,E3(e)||this.share?.({t:`flag`,k:e,v:t}))}take(e){this.data.taken.includes(e)||(this.data.taken.push(e),this.share?.({t:`taken`,id:e}))}door(e,t){this.data.doors=[...this.data.doors.filter(t=>t!==e),...t?[e]:[]],this.share?.({t:`door`,k:e,o:t})}advance(e){return this.share&&y3(e)<=y3(this.data.stage)?!1:(this.data.stage=e,this.share?.({t:`stage`,s:e}),!0)}clockTo(e){this.data.time=e,this.share?.({t:`time`,v:e})}get clock(){let e=Math.floor(this.data.time)%1440;return`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`}},t6=e=>document.getElementById(e),n6=class{onUse=()=>{};icons={};bag=!1;marks=!0;v=new B;q=new _n;queue=[];left=0;gap=0;task=``;shown={};picked=null;text(e,t){this.shown[e]!==t&&(this.shown[e]=t,t6(e).textContent=t)}say(e,t=``,n=1.6+e.length*.062){this.queue.push({text:e,hold:n,who:t})}cut(e,t=``,n){this.queue=[],this.left=0,this.gap=0,this.say(e,t,n)}hush(){this.queue=[],this.left=0,t6(`sub`).classList.remove(`on`)}get talking(){return this.left>0||this.queue.length>0}quest(e,t=``){let n=e+`|`+t,r=this.task.split(`|`)[0]!==e;if(n===this.task)return!1;this.task=n,this.text(`quest-title`,e),this.text(`quest-step`,t);let i=t6(`quest`);return i.hidden=!e,r&&e&&(i.classList.remove(`new`),i.offsetWidth,i.classList.add(`new`)),r}update(e,t){if(this.left>0)(this.left-=e)<=0&&(t6(`sub`).classList.remove(`on`),this.gap=.35);else if((this.gap-=e)<=0&&this.queue.length){let e=this.queue.shift();t6(`sub`).textContent=e.text,t6(`sub`).classList.toggle(`voice`,!!e.who),t6(`sub`).classList.add(`on`),this.left=e.hold}this.text(`clock`,t.clock);for(let[e,n]of[[`hp`,t.data.hp],[`eat`,t.data.food],[`wet`,t.data.drink]]){let t=Math.round(n),r=e+`v`;if(this.shown[r]===String(t))continue;this.shown[r]=String(t);let i=t6(e);i.style.setProperty(`--v`,String(t/100)),i.classList.toggle(`low`,t<25),i.setAttribute(`aria-valuenow`,String(t))}}mark(e,t){let n=t6(`mark`);if(!e||!this.marks){n.hidden||=!0;return}let r=this.v.copy(e).sub(t.position),i=Math.hypot(r.x,r.z,r.y*.5);r.applyQuaternion(this.q.copy(t.quaternion).invert());let a=Math.tan(t.fov*Math.PI/360),o=r.z>-.05,s=innerWidth,c=innerHeight,l=r.x/(Math.max(.05,-r.z)*a*t.aspect),u=r.y/(Math.max(.05,-r.z)*a);if(o){let e=1/Math.max(.001,Math.abs(r.x));l=r.x*e*2,u=-.2}let d=1-92/s,f=1-184/c,p=o||Math.abs(l)>d||Math.abs(u)>f;l=Math.max(-d,Math.min(d,l)),u=Math.max(-f,Math.min(f,u)),n.hidden=i<1.2,n.classList.toggle(`edge`,p),n.style.transform=`translate(${((l*.5+.5)*s).toFixed(1)}px, ${((.5-u*.5)*c).toFixed(1)}px)`,n.style.opacity=String(Math.min(.9,Math.max(.25,(i-1.2)/2.5))),this.text(`mark-text`,i>950?`${(i/1e3).toFixed(1)} км`:`${Math.round(i)} м`)}speed(e){let t=t6(`speed`);t.hidden=e===null,e!==null&&this.text(`speed-v`,String(Math.round(e)))}prompt(e){if(this.shown.prompt!==e){this.shown.prompt=e;let t=t6(`prompt`);e&&(t.textContent=e),t.classList.toggle(`on`,!!e)}}openBag(e){this.bag=!0,t6(`bag`).hidden=!1,document.body.classList.add(`bagged`),this.fill(e),t6(`slots`).querySelector(`button`)?.focus()}closeBag(){this.bag=!1,t6(`bag`).hidden=!0,document.body.classList.remove(`bagged`)}fill(e){let t=Object.keys(b3).filter(t=>t!==`backpack`&&e.has(t));t6(`slots`).replaceChildren(...Array.from({length:Math.max(8,t.length)},(n,r)=>{let i=t[r];if(!i){let e=document.createElement(`div`);return e.className=`slot`,e}let a=document.createElement(`button`),o=e.data.items[i];a.className=`slot`,a.type=`button`,a.setAttribute(`aria-label`,b3[i].name),(i===`respirator`&&e.data.mask||i===`torch`&&e.data.torch||i===`suit`&&e.data.suit)&&a.classList.add(`worn`);let s=document.createElement(`img`);if(s.alt=``,s.src=this.icons[i]??``,a.append(s),o>1){let e=document.createElement(`span`);e.textContent=`×`+o,a.append(e)}return a.onmouseenter=a.onfocus=()=>this.describe(i),a.onclick=()=>{this.onUse(i),this.fill(e)},a})),this.picked&&t.includes(this.picked)?this.describe(this.picked):(t6(`item-name`).textContent=t.length?`Выберите вещь`:`Пусто`,t6(`item-about`).textContent=``,t6(`item-use`).textContent=``)}describe(e){this.picked=e,t6(`item-name`).textContent=b3[e].name,t6(`item-about`).textContent=b3[e].about,t6(`item-use`).textContent=b3[e].use?`Щелчок: `+b3[e].use.toLowerCase():``}tags=[];crew(e,t){let n=t6(`crew`);for(;this.tags.length<e.length;){let e=document.createElement(`div`);e.append(document.createElement(`b`),document.createElement(`i`)),n.append(e),this.tags.push(e)}this.tags.forEach((n,r)=>{let i=e[r],a=!1;if(i){let e=this.v.copy(i.at),r=e.distanceTo(t.position);if(e.project(t),a=e.z<1&&Math.abs(e.x)<1.05&&Math.abs(e.y)<1.05){n.style.transform=`translate(${((e.x*.5+.5)*innerWidth).toFixed(1)}px, ${((.5-e.y*.5)*innerHeight).toFixed(1)}px)`,n.style.opacity=String(Math.max(.35,Math.min(.95,1.15-r/60)));let t=r>15?`${i.name} · ${Math.round(r)} м`:i.name,a=n.firstChild,o=n.lastChild;a.textContent!==t&&(a.textContent=t),o.style.setProperty(`--v`,String(i.hp/100)),o.hidden=i.hp>95}}n.hidden===a&&(n.hidden=!a)})}chat(e,t){let n=document.createElement(`p`),r=t6(`chatlog`);if(e){let t=document.createElement(`b`);t.textContent=e+`: `,n.append(t)}for(n.append(t),r.append(n);r.children.length>6;)r.firstElementChild.remove();setTimeout(()=>n.remove(),12e3)}rad(e){let t=t6(`rad`);t.hidden=e===null,e!==null&&(this.text(`rad-v`,e<.1?(e*12).toFixed(1):String(Math.round(e*e*190+e*8))),t.classList.toggle(`hot`,e>.3))}loading(e){t6(`loading`).hidden=e===null,e!==null&&(t6(`loading-map`).textContent=e)}fade(e,t=0){let n=t6(`fade`);n.style.transition=t?`opacity ${t}s`:`none`,n.style.opacity=String(e)}place(e){this.notice(e)}notice(e){let t=t6(`notice`);t.textContent=e,t.classList.remove(`on`),t.offsetWidth,t.classList.add(`on`)}chapter(e,t){t6(`chapter-title`).textContent=e,t6(`chapter-text`).textContent=t;let n=t6(`chapter`);n.classList.remove(`on`),n.offsetWidth,n.classList.add(`on`)}set hurt(e){t6(`hurt`).style.opacity=String(e)}},r6={respirator:[.25,.5],torch:[.7,.9],food:[.7,.4],choco:[1,.3],water:[.15,.3],bandage:[.55,.5],dosimeter:[.2,.35],iodine:[.25,.3],suit:[.8,.5]},i6=192;function a6(e,t){let n={},r=new lr(i6,i6,{samples:4,colorSpace:pt}),i=new ed(24,1,.01,10),a=new Uint8Array(147456),o=e.getClearColor(new H),s=e.getClearAlpha();e.setClearColor(0,0);for(let[o,[s,c]]of Object.entries(r6)){let l=new Si,u=[],d=new ua;l.add(new hu(0xdfe8f0,6969924,2.4));let f=new sd(0xffe6c0,2.6);f.position.set(-1,2,1.4),l.add(f);for(let e of t.models.get(o)){let n=t.mats[e.mat],r=new dl({map:n.map,vertexColors:!0,transparent:n.transparent,opacity:e.mat===`clear`?.5:1,side:n.side});u.push(r),l.add(new vs(e.geo,r)),e.geo.computeBoundingBox(),d.union(e.geo.boundingBox)}let p=d.getCenter(new B),m=d.getSize(new B).length()/2/Math.sin(.21)*.94;i.position.set(p.x+Math.sin(c)*Math.cos(s)*m,p.y+Math.sin(s)*m,p.z+Math.cos(c)*Math.cos(s)*m),i.lookAt(p),e.setRenderTarget(r),e.clear(),e.render(l,i),e.readRenderTargetPixels(r,0,0,i6,i6,a);let h=document.createElement(`canvas`),g=h.getContext(`2d`);h.width=h.height=i6;let _=g.createImageData(i6,i6);for(let e=0;e<i6;e++)_.data.set(a.subarray((191-e)*i6*4,(i6-e)*i6*4),e*i6*4);g.putImageData(_,0,0),n[o]=h.toDataURL(),u.forEach(e=>e.dispose())}e.setRenderTarget(null),e.setClearColor(o,s),r.dispose();{let e=s1.pass,r=t.mats.sign.map.image,i=document.createElement(`canvas`),a=i.getContext(`2d`),o=(e.u[2]-e.u[0])*r.width,s=(e.u[3]-e.u[1])*r.height;i.width=i.height=i6,a.translate(i6/2,i6/2),a.rotate(-.12),a.drawImage(r,e.u[0]*r.width,(1-e.u[3])*r.height,o,s,-84.48,-84.48*s/o,i6*.88,i6*.88*s/o),n.pass=i.toDataURL()}return n}function o6(){return JSON.parse(localStorage.getItem(`settings`)??`{}`).server||(location.protocol.startsWith(`http`)?location.origin.replace(/^http/,`ws`):null)}var s6=2,c6=1e5,l6=17e4;function u6(){let e=localStorage.getItem(`whoami`);return e||localStorage.setItem(`whoami`,e=Array.from(crypto.getRandomValues(new Uint8Array(12)),e=>e.toString(16).padStart(2,`0`)).join(``)),e}var d6=e=>new Promise(t=>setTimeout(t,e));async function f6(e,t,n){let r=o6(),i=e===null;if(!r)return{error:`Сервер комнат ещё не размещён. Пока можно играть по локальной сети.`};let a=null,o=0,s=!1,c=!1,l=e??``,u=``,d=()=>new Promise(e=>{let n=!1,d=t=>{n||(n=!0,clearTimeout(m),e(t))},f;try{f=new WebSocket(r)}catch{e(`Неверный адрес сервера.`);return}let m=setTimeout(()=>{f.close(),d(!0)},15e3);f.onopen=()=>f.send(JSON.stringify(i?{hi:s6,do:`create`,room:l,key:u}:{hi:s6,do:`join`,room:l,who:u6()})),f.onclose=()=>{d(!0),c&&a===f&&(c=!1,p())},f.onmessage=e=>{let n;try{n=JSON.parse(String(e.data))}catch{return}if(typeof n.no==`string`)d(n.no===`wait`||o>0&&n.no===`nobody`||String(n.text??`Сервер отказал.`));else if(n.hi===s6){if(a=f,c=!0,o=Number(n.id)||0,l=String(n.room),typeof n.key==`string`&&(u=n.key),d(null),i&&Array.isArray(n.guests))for(let e of n.guests)t({e:`came`,id:e[0],who:e[1]})}else typeof n.f==`number`?t({e:`msg`,from:n.f,d:n.d}):typeof n.came==`number`?t({e:`came`,id:n.came,who:String(n.who??``)}):typeof n.gone==`number`?t({e:`gone`,id:n.gone}):n.away?t({e:`away`}):n.back?t({e:`back`}):n.end&&(s=!0,c=!1,f.close(),t({e:`end`}))}}),f=async(e,t)=>{let r=Date.now();for(let i=0;!s;i++){let a=await d();if(a!==!0)return a;if(Date.now()-r>e)return`Сервер не отвечает. Проверьте интернет и попробуйте ещё раз.`;n(t(Date.now()-r)),await d6(Math.min(5e3,1e3+i*900))}return`Отменено.`};async function p(){if(s)return;t({e:`trouble`,text:`Связь прервалась, переподключаюсь...`});let e=await f(l6,()=>`Связь прервалась, переподключаюсь...`);s||(e===null?t({e:`again`,id:o}):(s=!0,t({e:`lost`})))}n(i?`Создаю комнату...`:`Ищу комнату...`);let m=setTimeout(()=>n(`Сервер просыпается. Это занимает около минуты...`),2500),h=await f(c6,()=>`Сервер просыпается. Это занимает около минуты...`);return clearTimeout(m),h===null?{id:o,link:{get room(){return l},send:(e,t)=>{c&&a.readyState===1&&a.send(JSON.stringify(t==null?{d:e}:{d:e,to:t}))},leave:()=>{s=!0,c=!1,a?.readyState===1&&a.send(`{"bye":1}`),a?.close()}}}:(s=!0,{error:h})}async function p6(e,t){let n=window.desktop.net;n.on(e=>{e.e===`came`?t({e:`came`,id:e.id,who:e.who??``}):e.e===`gone`?t({e:`gone`,id:e.id}):e.e===`msg`?t({e:`msg`,from:e.from??0,d:e.d}):e.e===`lost`&&t({e:`lost`})});let r=e===null?await n.host():await n.join(e,u6());return r.error?{error:r.error}:{id:`id`in r?r.id??0:0,addresses:`addresses`in r?r.addresses:void 0,link:{send:(e,t)=>n.send(e,t??null),leave:()=>void n.leave()}}}var m6={old:{body:`old_body`,head:`old_head`,arm:`old_arm`,neck:[0,1.45,0],hand:[-.2,1.38,0]},guard:{body:`guard_body`,head:`guard_head`,arm:`guard_arm`,neck:[0,1.45,0],hand:[-.2,1.38,0]},nurse:{body:`nurse_body`,head:`nurse_head`,arm:`nurse_arm`,neck:[0,1.43,0],hand:[-.17,1.32,0]},fire:{body:`fire_body`,head:`fire_head`,arm:`fire_arm`,neck:[0,1.45,0],hand:[-.2,1.38,0]},crew:{body:`fire_body`,head:`crew_head`,arm:`fire_arm`,neck:[0,1.45,0],hand:[-.2,1.38,0]},hurt:{body:`fire_sit`,head:`hurt_head`,arm:null,neck:[0,.66,-.17],hand:[0,0,0]},mom:{body:`mom_body`,head:`mom_head`,arm:`mom_arm`,neck:[0,1.41,0],hand:[-.172,1.35,0],legs:!0}},h6=class{legs;arms;phase=0;k=0;constructor(e,t,n,r){this.arms=r,this.legs=[-1,1].map(r=>{let i=e.spawn(n+`_thigh`,r*.095,.9,0),a=e.spawn(n+`_shin`,0,-.42,0);return i.add(a),t.add(i),[i,a]})}update(e,t,n=!1){let r=Math.min(1,t/2.2);this.k+=(r-this.k)*(1-Math.exp(-e*9)),this.phase+=e*(2.2+t*2.1)*(t>.05);let i=(.42+.1*Math.max(0,t-2.4))*this.k;this.legs.forEach(([e,t],r)=>{if(n){e.rotation.set(-1.42,0,(r?1:-1)*.1),t.rotation.x=1.25;return}let a=this.phase+r*Math.PI,o=Math.sin(a);e.rotation.set(-o*i,0,0),t.rotation.x=Math.max(0,Math.cos(a-.35))*i*1.55+.04}),this.arms.forEach((e,t)=>{e.rotation.x=n?-.85:Math.sin(this.phase+t*Math.PI)*i*.75-.04})}get bob(){return Math.abs(Math.sin(this.phase))*.028*this.k}},g6=class{pos;wave=!1;body;head;arm;gait=null;path=[];box;yaw;t=Math.random()*10;turnH=0;nod=0;lift=0;voice=null;said=0;line=null;then=null;v=new B;sound;hud;name;constructor(e,t,n,r,i,a,o,s,c){this.sound=t,this.hud=n,this.name=i,this.yaw=c,this.pos=new B(a,o,s);let l=m6[r];if(this.body=e.spawn(l.body,a,o,s,c),this.head=e.spawn(l.head,...l.neck),this.arm=l.arm?e.spawn(l.arm,...l.hand):null,this.body.add(this.head),this.arm&&this.body.add(this.arm),l.legs&&l.arm){let t=e.spawn(l.arm,-l.hand[0],l.hand[1],l.hand[2]);t.scale.x=-1,this.body.add(t),this.gait=new h6(e,this.body,`mom`,[this.arm,t])}this.box={min:[a-.26,o,s-.26],max:[a+.26,o+(l.neck[1]>1?1.75:.9),s+.26],soft:!0},e.colliders.people.push(this.box)}walk(e,t=()=>!1){this.path=[...e],this.wait=t}wait=()=>!1;get walking(){return this.path.length>0}step(e){let t=0;if(this.path.length&&!this.wait()){let[n,r]=this.path[0],i=n-this.pos.x,a=r-this.pos.z,o=Math.hypot(i,a);if(o<.12)this.path.shift();else{t=1.7;let n=Math.min(o,t*e);this.pos.x+=i/o*n,this.pos.z+=a/o*n;let r=Math.atan2(i,a)-this.yaw;r=Math.atan2(Math.sin(r),Math.cos(r)),this.yaw+=r*(1-Math.exp(-e*6));let s=this.box;s.min[0]=this.pos.x-.2,s.max[0]=this.pos.x+.2,s.min[2]=this.pos.z-.2,s.max[2]=this.pos.z+.2}}this.box.max[0]-this.box.min[0]>0&&(this.box.max[1]=this.path.length?this.box.min[1]:this.pos.y+1.75),this.gait.update(e,t),this.body.position.set(this.pos.x,this.pos.y+this.gait.bob,this.pos.z)}get speaking(){return this.line!==null}async say(e,t=()=>{}){if(this.line)return;this.line=e,this.said=-1,this.t0=-1,this.then=t;let n=e.clip?await this.sound.clip(e.clip):null;this.line===e&&(this.voice=n?this.sound.play(n,`near`,()=>{}):null,this.t0=0)}t0=-1;update(e,t){this.t+=e,this.gait&&this.step(e);let n=this.v.copy(t).sub(this.pos),r=Math.hypot(n.x,n.z),i=Math.atan2(n.x,n.z)-this.yaw;i=Math.atan2(Math.sin(i),Math.cos(i));let a=r<9&&Math.abs(i)<1.9,o=1-Math.exp(-e*4),s=this.t0>=0&&!!this.line;this.turnH+=((a?Math.max(-1.05,Math.min(1.05,i)):Math.sin(this.t*.23)*.35)-this.turnH)*o;let c=s?Math.sin(this.t*7.3)*Math.sin(this.t*2.9+1):0;this.nod+=((a?Math.max(-.35,Math.min(.35,-Math.atan2(t.y-this.pos.y-1.62,Math.max(.6,r)))):.05)+c*.07-this.nod)*(1-Math.exp(-e*9));let l=Math.sin(this.t*1.5);if(this.body.rotation.set(.006*l,this.yaw+Math.sin(this.t*.4)*.03,Math.sin(this.t*.53)*.008),this.body.scale.set(1+l*.003,1+l*.002,1+l*.006),this.head.rotation.set(this.nod,this.turnH,c*.03,`YXZ`),this.arm&&!(this.gait&&this.walking)){let t=this.wave?2.55:s?.45+.35*Math.max(0,c):.02;this.lift+=(t-this.lift)*(1-Math.exp(-e*5)),this.arm.rotation.set(-this.lift,0,this.wave?-.25+.4*Math.sin(this.t*6):-.04-.02*l,`XYZ`)}if(this.t0>=0&&this.line){this.t0+=e,this.voice?.volume(Math.max(0,Math.min(1,1.25-r/22)));let t=this.line.text.findLastIndex(([e])=>e<=this.t0);if(t>this.said&&(this.said=t,this.hud.cut(this.line.text[t][1],this.name,(this.line.text[t+1]?.[0]??this.line.len)-this.line.text[t][0]-.1)),this.t0>this.line.len){let e=this.then;this.line=null,this.t0=-1,this.then=null,e?.()}}}hush(){this.voice?.stop(),this.voice=null,this.line=null}},_6=(e,t=100)=>Math.round(e*t)/t,v6=1,y6=2,b6=4,x6=8,S6=[[.23,.27,.17],[.42,.2,.1],[.12,.22,.34],[.4,.31,.1]],C6=class{group;stage;pos=new B;head;mask;lamp;pack;gait;yaw=0;pitch=0;speed=0;constructor(e,t,n){this.stage=e;let r=S6[t%S6.length];this.group=e.spawn(`pal_body`,0,0,0,0,r),this.head=e.spawn(`pal_head`,0,1.45,0),this.mask=e.spawn(`pal_mask`,0,0,0),this.head.add(this.mask);let i=e.spawn(`pal_arm`,-.2,1.38,0,0,r),a=e.spawn(`pal_arm`,.2,1.38,0,0,r);a.scale.x=-1,this.lamp=e.spawn(`torch`,-.045,-.62,.1),this.lamp.rotation.x=.4,i.add(this.lamp),this.pack=e.spawn(`pal_pack`,0,0,0),this.group.add(this.head,i,a,this.pack),this.gait=new h6(e,this.group,`pal`,[i,a]),this.pos.set(...n.p),this.yaw=n.r[0]+Math.PI}update(e,t,n){let r=1-Math.exp(-e*12),i=this.group,a=t.s>=0&&!!n,o=t.r[0]+Math.PI-this.yaw;if(o=Math.atan2(Math.sin(o),Math.cos(o)),this.yaw+=o*r,this.pitch+=(t.r[1]-this.pitch)*r,this.speed+=(t.v-this.speed)*r,a){let e=t.s===0||t.s===2?.33:-.33,r=t.s>1?-.95:-.32;i.position.set(e,-.46,r).applyEuler(n.group.rotation).add(n.pos),i.rotation.copy(n.group.rotation),this.pos.copy(i.position);let a=this.yaw-n.yaw;a=Math.atan2(Math.sin(a),Math.cos(a)),this.head.rotation.set(-this.pitch*.7,Math.max(-1.3,Math.min(1.3,a)),0,`YXZ`)}else{let e=new B(...t.p);this.pos.distanceTo(e)>6?this.pos.copy(e):this.pos.lerp(e,r);let n=t.f&b6?1:0;i.position.set(this.pos.x,this.pos.y+this.gait.bob+n*.2,this.pos.z),i.rotation.set(n*-1.5,this.yaw,0,`YXZ`),this.head.rotation.set(-this.pitch*.75,0,0)}this.gait.update(e,a?0:this.speed,a),this.mask.visible=!!(t.f&v6),this.lamp.visible=!!(t.f&y6)&&!a,this.pack.visible=!!(t.f&x6)&&!a}drop(){this.group.removeFromParent()}},w6=class{on=!1;peers=new Map;name=`Андрей`;look=0;link=null;fallen=!1;h;sent=0;told=``;timeAt=0;carAt=0;constructor(e){this.h=e}get host(){return this.on&&!this.h.state.guest}send(e,t=null){this.on&&this.link?.send(e,t)}tell(e){this.send(e)}names(){return[[this.h.state.me,this.name,this.look],...[...this.peers.values()].map(e=>[e.id,e.name,e.look])]}begin(e){this.link=e,this.name=`Андрей`,this.look=0,this.start(0,!1);for(let e of this.early.splice(0))this.event(e)}visit(e,t){return this.h.state.save(),this.link=e,this.start(t,!0),this.peers.set(0,{id:0,name:`Андрей`,look:0,here:null,body:null}),new Promise(e=>{this.entered=e;for(let e of this.early.splice(0))this.event(e);setTimeout(()=>{this.entered===e&&(this.entered=null,this.leave(),e(`Хозяин не прислал игру. Пусть он откроет её снова.`))},15e3)})}entered=null;early=[];start(e,t){let n=this.h.state;this.on=!0,this.fallen=!1,this.peers.clear(),n.me=e,n.guest=t,n.share=e=>this.send(e),window.desktop?.awake(!0),this.h.changed()}async leave(e=``){if(!this.on)return;let t=this.h.state,n=t.guest;t.save(),this.link?.leave(),this.link=null;for(let e of this.peers.values())e.body?.drop();this.peers.clear(),this.on=!1,this.fallen=!1,t.guest=!1,t.me=0,t.share=null,this.name=`Андрей`,this.look=0,window.desktop?.awake(!1),this.h.hud.crew([],this.h.camera),n&&(t.load()||t.reset(),await this.h.enter(t.data.map,null)),e&&(this.h.hud.notice(e),this.h.note(e,!0)),this.h.changed()}restart(){this.host&&this.send({t:`world`,w:this.h.state.world(),names:this.names()})}event(e){if(!this.on)(e.e===`came`||e.e===`msg`||e.e===`gone`)&&(this.early.push(e),this.early.length>60&&this.early.shift());else switch(e.e){case`came`:{if(!this.host)break;let t=this.peers.has(e.id),n=this.h.state.brother(e.who,[...this.peers.values()].filter(t=>t.id!==e.id).map(e=>e.look));this.peers.set(e.id,{id:e.id,name:n.name,look:n.look,here:null,body:null}),this.h.state.save(),t||this.h.hud.notice(`${n.name} теперь с тобой`);let r=this.h.state.world(),i=this.h.stage().player.pos;r.pos=[i.x,i.y,i.z],r.map=this.h.stage().id,this.send({t:`world`,w:r,names:this.names()},e.id),this.send({t:`names`,names:this.names()}),this.h.changed();break}case`gone`:{let t=this.peers.get(e.id);t&&this.host&&(this.part(t),this.send({t:`names`,names:this.names()}));break}case`again`:this.h.state.me=e.id,this.h.hud.notice(`Связь восстановлена`),this.h.note(``),this.sent=0;break;case`trouble`:this.h.hud.notice(e.text),this.h.note(e.text,!0);break;case`away`:this.h.hud.notice(`Андрей пропал со связи. Ждём его.`);break;case`back`:this.h.hud.notice(`Андрей снова на связи`);break;case`end`:this.leave(`Андрей закончил общую игру`);break;case`lost`:this.leave(`Связь потеряна. Игра сохранена у хозяина.`);break;case`msg`:if(e.d&&typeof e.d==`object`)try{this.got(e.from,e.d)}catch(e){console.warn(`Сообщение не разобрано`,e)}}}part(e){e.here?.s===0&&this.car()?.halt(),e.body?.drop(),this.peers.delete(e.id),this.h.hud.notice(`${e.name} отстал`),this.h.changed()}city(){let e=this.h.story();return this.h.road()??(e&&`ride`in e?e:null)}car(){let e=this.h.story();return e&&`ride`in e?e.ride:null}got(e,t){let{state:n,hud:r}=this.h,i=n.data,a=this.peers.get(e),o=e=>{if(typeof e!=`number`||!Number.isFinite(e))throw Error(`не число`);return e},s=(e,t=80)=>{if(typeof e!=`string`)throw Error(`не текст`);return e.slice(0,t)},c=e=>{if(typeof e!=`string`||!Object.hasOwn(a4,e))throw Error(`нет карты`);return e};switch(t.t){case`me`:if(a){let e=a.here?.s;a.here={t:`me`,m:c(t.m),p:[o(t.p[0]),o(t.p[1]),o(t.p[2])],r:[o(t.r[0]),o(t.r[1])],v:o(t.v),f:o(t.f),s:o(t.s),h:o(t.h)},e===0&&t.s!==0&&this.car()?.halt()}break;case`world`:e===0&&n.guest&&this.world(t.w,t.names);break;case`names`:e===0&&n.guest&&this.roster(t.names);break;case`stage`:if(y3(s(t.s))>y3(i.stage)){let e=this.h.story();e?e.follow(t.s):i.stage=t.s,this.h.road()&&this.h.road().follow(t.s),this.host&&n.save()}break;case`flag`:i.flags[s(t.k)]=o(t.v),this.h.story()?.flagged(t.k,t.v);break;case`taken`:{let e=s(t.id);i.taken.includes(e)||i.taken.push(e),this.city()?.gone(e);break}case`door`:{let e=s(t.k);i.doors=[...i.doors.filter(t=>t!==e),...t.o?[e]:[]],this.h.door(e,!!t.o);break}case`time`:{let e=o(t.v),n=Math.abs(e-i.time)>30;(n||Math.abs(e-i.time)>1.5)&&(i.time=e),n&&(r.fade(1,.3),setTimeout(()=>r.fade(0,2),900));break}case`gift`:Object.hasOwn(b3,s(t.i))&&(n.give(t.i,Math.min(5,o(t.n))),t.i===`suit`&&(i.suit=!0),r.notice(`Получено: `+b3[t.i].name.toLowerCase()));break;case`say`:c(t.m)===this.h.stage().id&&this.city()?.speak(o(t.i),t.key);break;case`car`:if(i.car={x:o(t.x),z:o(t.z),yaw:o(t.y),on:!!t.o,by:e},c(t.m)===this.h.stage().id){let e=this.car();e&&!e.on&&(e.steerTo(t.x,t.z,t.y,o(t.v),o(t.s)),t.o||e.halt())}break;case`convoy`:{if(c(t.m)!==this.h.stage().id)break;let r=this.car(),i=this.h.stage().player.pos,a=r?.seat||(n.me===0?e:n.me);if(r?.seat||Math.hypot(i.x-o(t.p[0]),i.z-o(t.p[2]))<o(t.near)){let e=c(t.to),n=s(t.at);this.h.enter(e,null,n).then(()=>this.city()?.board(a))}break}case`chat`:a&&r.chat(a.name,s(t.text,160));break;case`fell`:a&&r.chat(``,`${a.name} теряет сознание`)}}async world(e,t){let n=this.h.state,r=e.pos,i=e.map,a=n.data;if(!Object.hasOwn(a4,i)||y3(e.stage)<0)return;if(this.roster(t),!this.entered&&a.run===e.run){y3(a.stage)>y3(e.stage)?this.send({t:`stage`,s:a.stage}):e.stage!==a.stage&&this.got(0,{t:`stage`,s:e.stage});for(let[t,n]of Object.entries(a.flags))!t.startsWith(`said:`)&&e.flags[t]===void 0&&this.send({t:`flag`,k:t,v:n});for(let t of a.taken)e.taken.includes(t)||this.send({t:`taken`,id:t});for(let[t,n]of Object.entries(e.flags))a.flags[t]!==n&&this.got(0,{t:`flag`,k:t,v:n});for(let t of e.taken)a.taken.includes(t)||this.got(0,{t:`taken`,id:t});for(let t of e.doors)a.doors.includes(t)||this.got(0,{t:`door`,k:t,o:!0});a.time=e.time;return}n.visit({...e,pos:null}),await this.h.enter(i,r),i===`home`&&y3(e.stage)<y3(`leave`)&&this.h.wake(this.look),n.save(),this.h.changed();let o=this.entered;this.entered=null,o?.(null)}roster(e){if(!Array.isArray(e))return;let t=new Set(e.map(e=>e[0]));for(let[t,n,r]of e){let e=String(n).slice(0,20),i=Number(r)||0;if(t===this.h.state.me){this.name!==e&&this.h.hud.notice(`Ты ${e}, брат Андрея`),this.name=e,this.look=i;continue}let a=this.peers.get(t);a&&a.look===i?a.name=e:(a?.body?.drop(),this.peers.set(t,{id:t,name:e,look:i,here:a?.here??null,body:null}))}for(let e of[...this.peers.values()])t.has(e.id)||this.part(e);this.h.changed()}say(e){let t=e.trim().slice(0,160);t&&this.on&&(this.send({t:`chat`,text:t}),this.h.hud.chat(this.name,t))}drive(e,t=!1){let n=performance.now();!this.on||!t&&n-this.carAt<110||(this.carAt=n,this.send({t:`car`,m:this.h.stage().id,x:_6(e.pos.x),z:_6(e.pos.z),y:_6(e.yaw,1e3),v:t?0:_6(e.speed),s:_6(e.steer),o:!t}))}convoy(e,t,n,r){this.send({t:`convoy`,m:this.h.stage().id,to:e,at:t,near:n,p:[r.x,r.y,r.z]})}seats(e){return[...this.peers.values()].filter(t=>t.here?.m===e&&t.here.s>=0).map(e=>e.here.s)}nearest(e){let t=this.h.camera.position.distanceTo(e),n=new B;for(let r of this.peers.values())r.here?.m===this.h.stage().id&&(t=Math.min(t,n.set(...r.here.p).distanceTo(e)));return t}mate(e){return e===void 0?[...this.peers.values()].find(e=>e.here):this.peers.get(e)}update(e){if(!this.on)return;let t=performance.now(),{state:n,hud:r,camera:i}=this.h,a=this.h.stage(),o=n.data,s=a.player,c=this.car();if(t-this.sent>120&&!this.h.busy()){let e=s.seat??s.pos,r=c?.inside?Math.abs(c.speed):s.seat?0:s.pace,i={t:`me`,m:a.id,p:[_6(e.x),_6(s.seat?e.y-1.1:e.y),_6(e.z)],r:[_6(s.yaw),_6(s.pitch)],v:_6(r,10),f:(o.mask?v6:0)|(o.torch?y6:0)|(this.fallen?b6:0)|(n.has(`backpack`)?x6:0),s:c?.on?0:c?.seat?c.seat:-1,h:Math.round(o.hp)},l=JSON.stringify(c?.inside?{...i,p:0,v:0}:i);(l!==this.told||t-this.sent>2500)&&(this.told=l,this.sent=t,this.send(i))}this.host&&t-this.timeAt>5e3&&(this.timeAt=t,this.send({t:`time`,v:Math.round(o.time)}));let l=[];for(let t of this.peers.values()){let n=t.here;t.body&&(t.body.stage!==a||n?.m!==a.id||!t.body.group.parent)&&(t.body.drop(),t.body=null),n&&n.m===a.id&&(t.body??=new C6(a,t.look,n),t.body.update(e,n,c),c?.seat!==void 0&&n.s>=0&&c.inside||l.push({name:t.name,at:t.body.pos.clone().setY(t.body.pos.y+(n.f&b6?.7:n.s>=0?1.75:2)),hp:n.h}))}r.crew(l,i)}},T6=[new B(.33,1.14,-.2),new B(-.33,1.14,-.2),new B(.34,1.14,-.92),new B(-.34,1.14,-.92)],E6=new B(.33,.9,.4),eb=2.43,tb=[.19,.3,.36],nb=class{pos=new B;yaw=0;speed=0;on=!1;seat=0;goal=null;steer=0;turn=0;pitch=0;roll=0;dive=0;shakeT=0;hitAt=0;group;wheel;stage;sound;q=new _n;e=new Sr;v=new B;constructor(e,t,n,r,i){this.stage=e,this.sound=t,this.yaw=i,this.group=e.spawn(`mycar`,n,0,r,i,tb),this.wheel=e.spawn(`steer`,0,0,0),this.group.add(this.wheel),this.wheel.position.copy(E6),this.pos.set(n,this.floor(n,r),r),this.settle(1),this.place()}floor(e,t){return this.stage.map.floor?.(e,t)??this.stage.map.ground}settle(e){let t=Math.sin(this.yaw),n=Math.cos(this.yaw),r=(e,r)=>this.floor(this.pos.x+t*e+n*r,this.pos.z+n*e-t*r),i=r(1.2,0),a=r(-1.2,0),o=r(0,.7),s=r(0,-.7);this.pitch+=(Math.atan2(a-i,2.4)-this.pitch)*e,this.roll+=(Math.atan2(o-s,1.4)-this.roll)*e,this.pos.y+=((i+a)/2-this.pos.y)*e}place(){this.group.position.copy(this.pos),this.group.rotation.set(this.pitch+this.dive*.03,this.yaw,this.roll-this.turn*this.speed*.0022,`YXZ`),this.wheel.rotation.set(-.42,0,-this.steer*2.6,`YXZ`),this.group.updateMatrixWorld(!0)}get inside(){return this.on||this.seat>0}steerTo(e,t,n,r,i){Math.hypot(e-this.pos.x,t-this.pos.z)>25&&this.pos.set(e,this.floor(e,t),t),this.goal={x:e,z:t,yaw:n,v:r,s:i}}follow(e,t){let n=this.goal;if(!n)return;n.x+=Math.sin(n.yaw)*n.v*e,n.z+=Math.cos(n.yaw)*n.v*e;let r=1-Math.exp(-e*10),i=n.yaw-this.yaw;i=Math.atan2(Math.sin(i),Math.cos(i))*r,this.yaw+=i,this.pos.x+=(n.x-this.pos.x)*r,this.pos.z+=(n.z-this.pos.z)*r,this.speed=n.v,this.steer+=(n.s-this.steer)*r,t&&this.seat&&(t.yaw+=i),this.settle(1-Math.exp(-e*14)),this.place()}halt(){this.goal&&(this.goal.v=0),this.speed=0}board(e){this.seat=e,this.sound.sfx(`door_wood`,.4,{rate:.8})}enter(){this.on=!0,this.goal=null,this.sound.sfx(`door_wood`,.4,{rate:.8})}exit(e){let t=this.seat===1||this.seat===3;this.on&&(this.speed=0),this.on=!1,this.seat=0,this.sound.layer(`engine`,0,16e3,.3),this.sound.sfx(`door_wood`,.5,{rate:.85});let n=this.box(),r=(e,t)=>e<n.min[0]-.26||e>n.max[0]+.26||t<n.min[2]-.26||t>n.max[2]+.26;for(let n of t?[-1,1]:[1,-1])for(let t=1.35;t<2.6;t+=.15){let i=this.pos.x+Math.cos(this.yaw)*n*t,a=this.pos.z-Math.sin(this.yaw)*n*t,o=this.floor(i,a);if(r(i,a)&&!e.hit(i,o+.2,a,1.4))return[i,o,a]}return[this.pos.x,this.pos.y,this.pos.z]}box(){let e=Math.abs(Math.sin(this.yaw)),t=Math.abs(Math.cos(this.yaw)),n=.85*t+2.1*e,r=.85*e+2.1*t;return{min:[this.pos.x-n,this.pos.y,this.pos.z-r],max:[this.pos.x+n,this.pos.y+1.4,this.pos.z+r],soft:!0}}update(e,t,n,r,i){if(!this.on){this.view(e,0,n,r,i);return}let a=+(t.has(`KeyW`)||t.has(`ArrowUp`))-(t.has(`KeyS`)||t.has(`ArrowDown`)),o=+(t.has(`KeyA`)||t.has(`ArrowLeft`))-(t.has(`KeyD`)||t.has(`ArrowRight`)),s=this.stage.map.grip?.(this.pos.x,this.pos.z)??1,c=5+21*s,l=Math.abs(this.speed),u=t.has(`Space`)||a<0&&this.speed>.5||a>0&&this.speed<-.5,d=0;u?d=-Math.sign(this.speed)*9.5:a>0?d=4.6*Math.max(0,1-(this.speed/c)**2)*(.6+.4*s):a<0&&(d=this.speed>-5?-2.8:0),d-=this.speed*.05+Math.sign(this.speed)*(.25+(1-s)*.9)+(this.speed>c?(this.speed-c)*.9:0);let f=this.speed;this.speed+=d*e,(u||a===0)&&Math.sign(this.speed)!==Math.sign(f)&&f!==0&&(this.speed=0);let p=o*(.58/(1+(l/9)**1.5)+.018);this.steer+=(o/(1+l*.05)-this.steer)*(1-Math.exp(-e*6)),this.turn+=(p-this.turn)*(1-Math.exp(-e*5.5));let m=this.speed/eb*Math.tan(this.turn)*e,h=this.yaw,g=this.pos.x,_=this.pos.z;this.yaw+=m,this.pos.x+=Math.sin(this.yaw)*this.speed*e,this.pos.z+=Math.cos(this.yaw)*this.speed*e;let v=this.stage.map.bounds;this.touches()||this.pos.x<v.x0||this.pos.x>v.x1||this.pos.z<v.z0||this.pos.z>v.z1||this.stage.map.drive&&!this.stage.map.drive(this.pos.x,this.pos.z)&&this.stage.map.drive(g,_)?(this.pos.x=g,this.pos.z=_,this.yaw=h,l>2&&performance.now()-this.hitAt>500&&(this.hitAt=performance.now(),this.sound.sfx(`door_iron`,Math.min(1,l/12),{rate:1.5,slice:[.55,.9]}),n.trauma=Math.min(.9,.2+l/18)),this.speed*=-.22,Math.abs(this.speed)<.4&&(this.speed=0)):n.yaw+=m,this.dive+=(Math.max(-1,Math.min(1,-d/8))-this.dive)*(1-Math.exp(-e*6)),this.settle(1-Math.exp(-e*14)),this.place(),this.view(e,a,n,r,i)}view(e,t,n,r,i){let a=Math.abs(this.speed),o=this.stage.map.grip?.(this.pos.x,this.pos.z)??1;this.shakeT+=e*(3+a*1.6);let s=(.0016+(1-o)*.011)*Math.min(1,a/6),c=Math.sin(this.shakeT*2.3)*Math.sin(this.shakeT*1.31+1),l=(n.yaw-this.yaw-Math.PI+Math.PI*5)%(Math.PI*2)-Math.PI;Math.abs(l)>2.2&&(n.yaw-=l-Math.sign(l)*2.2),n.pitch=Math.max(-.75,Math.min(.6,n.pitch)),r.position.copy(T6[this.seat]).applyEuler(this.group.rotation).add(this.pos),r.position.y+=c*s,n.trauma=Math.max(0,n.trauma-e*.9);let u=n.trauma**2;this.q.setFromEuler(this.group.rotation),r.quaternion.copy(this.q).multiply(new _n().setFromEuler(this.e.set(n.pitch+c*s*.6+u*.05*Math.sin(this.shakeT*9),n.yaw-this.yaw,u*.05*Math.sin(this.shakeT*7),`YXZ`)));let d=.62+a%8.5/8.5*.42+Math.min(.24,a*.012)+Math.max(0,t)*.08;this.sound.layer(`engine`,.2+Math.max(0,t)*.14+a*.004,2600+a*220,.2,d),i.speed(a*3.6)}touches(){let e=Math.sin(this.yaw),t=Math.cos(this.yaw),n=this.stage.colliders;for(let r of[-1.35,0,1.35])if(n.hit(this.pos.x+e*r,this.pos.y+.32,this.pos.z+t*r,.9,.76))return!0;return!1}beam(e){return e.set(0,-.07,1).applyEuler(this.group.rotation).normalize()}near(e){return this.v.copy(this.pos).setY(e.y).distanceTo(e)}door(e,t=1){return e.set(.85*t,1,0).applyEuler(this.group.rotation).add(this.pos)}hood(e){return e.set(0,.95,1.5).applyEuler(this.group.rotation).add(this.pos)}},rb=Math.PI,ib=[3,1,4,2],ab={kit:{clip:`nurse_kit`,len:12.6,text:[[.2,`Обратно, к станции? Туда никого не пускают...`],[4.9,`Подожди. Вот дозиметр и йод.`],[7.7,`Затрещит часто - сразу уходи.`],[10.2,`И маму свою привези. Слышишь?`]]},again:{clip:`man_again`,len:11.1,text:[[.1,`Опять ты? Автобус твой видел, шестой.`],[3.4,`На бетонку свернул, к станции.`],[5.4,`Там мост, машину у моста оставь.`],[7.9,`И не стой нигде. Лес там рыжий стал, понял?`]]},radio:{clip:`fire_radio`,len:11.9,text:[[0,`Третий пост, ответьте! Говорит Громов, пожарная часть.`],[3.9,`Медпункт под станцией завалило.`],[5.9,`Врачи внизу живы, мы слышим стук!`],[8.2,`Воды нет, насосы стоят.`],[10.2,`Кто слышит, помогите!`]]},meet:{clip:`fire_meet`,len:15.5,text:[[.2,`Стой! Ты откуда здесь?`],[2.6,`Мать твоя внизу, с ранеными.`],[4.6,`Лестницу завалило, нижний коридор залило.`],[7.5,`Откачать воду может только насос, а включают его со щита.`],[11.1,`Мои все на крыше. Пройдёшь через машзал, парень?`],[14,`Костюм возьми в машине.`]]},help:{clip:`hurt_help`,len:6.4,text:[[.1,`Эй... Помоги.`],[2.4,`Ногу зацепило, кровь не останавливается.`],[5.4,`Бинт есть?`]]},saved:{clip:`hurt_thanks`,len:7.9,text:[[1.7,`Спасибо, брат.`],[3.2,`Щит наверху, за железной дверью.`],[5.6,`Иди вдоль стены, у пролома не стой.`]]},mom:{clip:`mom_meet`,len:7.7,text:[[.6,`Андрей?.. Андрюша!`],[3.2,`Господи, живой.`],[5.1,`Я же писала: не ходи за мной!`]]},follow:{clip:`mom_go`,len:10.1,text:[[.2,`Вода ушла... Это ты включил насосы?`],[3.8,`Отец бы не поверил.`],[5.6,`Раненых сейчас поднимут.`],[7.4,`Пойдём, старый тоннель выведет нас во двор.`]]},done:{clip:`fire_done`,len:8.9,text:[[.1,`Вода пошла! Теперь собьём.`],[3.1,`Отца вашего я знал. Он бы гордился.`],[6.2,`Всё, увозите мать. Дальше мы сами.`]]},last:{clip:`mom_end`,len:9.9,text:[[.2,`Сирень зацвела. А мы с тобой весну чуть не пропустили.`],[4.5,`Я ведь обещала: вернусь к вечеру.`],[7.1,`Вот и вернулась. Пойдём домой, Андрюша.`]]},mom2:{clip:`mom_meet2`,len:8.3,text:[[.7,`Мальчики?.. Сыночки мои!`],[3.5,`Господи, живые.`],[5.6,`Я же писала: не ходите за мной!`]]},follow2:{clip:`mom_go2`,len:10.1,text:[[.2,`Вода ушла... Это вы включили насосы?`],[3.8,`Отец бы не поверил.`],[5.6,`Раненых сейчас поднимут.`],[7.4,`Пойдёмте, старый тоннель выведет нас во двор.`]]},last2:{clip:`mom_end2`,len:10.5,text:[[.2,`Сирень зацвела. А мы с вами весну чуть не пропустили.`],[4.9,`Я ведь обещала: вернусь к вечеру.`],[7.5,`Вот и вернулась. Пойдёмте домой, мальчики.`]]}};function ob(e,t){switch(t){case`kit`:return[`Вернуться за мамой`,`school`,`Сказать дежурной, что едешь к станции`];case`back`:return[`Вернуться за мамой`,`school`,`Сесть в машину у ворот школы`];case`west`:return[`Добраться до станции`,`road`,`Ехать по трассе назад, на запад`];case`again`:return[`Добраться до станции`,`road`,`Семёныч на заправке машет: остановиться и поговорить`];case`turn`:return[`Добраться до станции`,`road`,`Доехать до поворота на бетонку, в начале трассы`];case`forest`:return[`Добраться до станции`,`forest`,`Ехать по бетонке через лес и нигде не стоять`];case`bus6`:return[`Автобус № 6`,`forest`,`Выйти из машины и осмотреть автобус на мосту`];case`kpp`:return[`Добраться до станции`,`forest`,`Перейти реку по трубам слева от моста, дойти до КПП`];case`gate`:return[`Добраться до станции`,`forest`,`Открыть ворота: щиток на стене в будке`];case`open`:return[`Добраться до станции`,`forest`,`Пройти через ворота`];case`yard`:return[`Спасти маму`,`station`,`Поговорить с командиром пожарных`];case`suit`:return[`Спасти маму`,`station`,`Взять защитный костюм у пожарной машины`];case`enter`:return[`Спасти маму`,`station`,`Войти в машинный зал: дверь с лампой`];case`hall`:return[`Откачать воду`,`unit`,`Пройти машзал вдоль правой стены и подняться к щиту управления`];case`panel`:return[`Откачать воду`,`unit`,`Найти, как пустить насосы: журнал на столе`];case`pumps`:return[`Откачать воду`,`unit`,`Пустить насосы по порядку 3, 1, 4, 2: ${e.pressed.length} из 4`];case`down`:return[`Спасти маму`,`unit`,`Спуститься в нижний коридор, к двери медпункта`];case`mom`:return[`Спасти маму`,`unit`,`Подойти к маме`];case`out`:return[`Вывести маму`,`unit`,`Идти с мамой через старый тоннель`];case`dawn`:return[`Уехать домой`,`station`,`Поговорить с Громовым`];case`home`:return[`Уехать домой`,e.c.stage.id===`school`?`school`:`station`,e.c.stage.id===`school`?`Подойти к маме`:`Сесть в санитарную машину`];case`fin`:return[``,null,``]}return null}function sb(e,t,n){let r=(t,r,i=1.4)=>n.set(t,(e.c.stage.map.floor?.(t,r)??0)+i,r),i=e.c.camera.position;switch(t){case`kit`:return[`school`,n.set(3.6,1.6,2.4)];case`back`:return[`school`,n.set(-3.6,1.2,34.6)];case`west`:case`again`:return[`road`,r(412,X(420)+5.2,1.6)];case`turn`:return[`road`,r(24,X(24))];case`forest`:return[`forest`,r(290,xy(290))];case`bus6`:return[`forest`,n.set(303.2,1.9,.9)];case`kpp`:return[`forest`,i.x<330?i.x>293&&Math.abs(i.z+5)<1.4?n.set(333,1.2,-5):n.set(294.5,1.2,-5):n.set(395.6,1.1,6.9)];case`gate`:return[`forest`,n.set(394.9,1.4,8.6)];case`open`:return[`forest`,n.set(430,1.4,0)];case`yard`:case`dawn`:return[`station`,n.set(t2.x,1.7,t2.z)];case`suit`:return[`station`,n.set(n2[0],.9,n2[2])];case`enter`:return[`station`,n.set(46.2,1.3,4)];case`hall`:return[`unit`,i.x<1&&i.y<3?n.set(3,1.3,9.6):i.y<4.6?i.x<16?n.set(17,.9,9.7):n.set(25.8,i2+1,9.7):n.set(28.2,i2+1.2,0)];case`panel`:return[`unit`,n.set(...c2)];case`pumps`:return[`unit`,n.set(a2.x+a2.step*1.5,a2.y,a2.z)];case`down`:return[`unit`,i.y>4.6?n.set(40,i2+1.2,7.2):i.x>35.6?n.set(36,Z+1.2,8.3):n.set(4,Z+1.2,8.5)];case`mom`:return[`unit`,n.set(s2[0],Z+1.5,s2[2])];case`out`:return[`unit`,n.set(-29.7,Z+1.2,8.5)];case`home`:return e.c.stage.id===`school`?[`school`,n.set(-3.9,1.5,17.7)]:[`station`,n.set(e2.x,1.2,e2.z)]}return null}function cb(e){let t=e.c.stage.id;t===`school`&&lb(e),t===`road`&&ub(e),t===`forest`&&db(e),t===`station`&&fb(e),t===`unit`&&pb(e)}function lb(e){let{stage:t,state:n,sound:r,hud:i}=e.c,a=t.things,o=t.player;a.add(3.6,1.45,2.3,.6,()=>e.step===`kit`&&!e.people[0].speaking?`[E] Сказать про станцию`:null,()=>e.talk(0,`kit`,()=>{e.gift(`dosimeter`,1),e.gift(`iodine`,2),i.notice(`Получены дозиметр и йод`),e.go(`back`),e.say(`Машина у ворот. Держись, мам.`)}),3),a.add(-4,1,33.75,1,()=>e.step===`back`&&!o.frozen?`[E] Сесть за руль`:null,()=>{o.frozen=!0,r.sfx(`door_wood`,.6,{rate:.8}),e.after(.7,()=>i.fade(1,.9)),e.after(.9,()=>r.sfx(`start`,1)),e.after(3.6,()=>{n.data.car={x:1168,z:X(1168)-1.8,yaw:-rb/2,on:!0,by:n.me},e.carGo(`road`,`east`,30)})},2.8),e.past(`home`)&&(e.mom=new g6(t,r,i,`mom`,`Мама`,-3.9,0,17.7,.55),e.people.push(e.mom),a.add(-3.9,1.4,17.7,.6,()=>e.step===`home`&&!e.mom.speaking?`[E] Подойти к маме`:e.past(`fin`)&&!e.mom.speaking?`[E] Побыть рядом`:null,()=>{e.past(`fin`)?e.say([`Просто постоять рядом. Больше ничего не надо.`,`Пахнет сиренью. И хлебом откуда-то.`,`Завтра придёт автобус. Домой ли, не знаю. Но вместе.`][e.calm++%3]):e.talk(e.people.indexOf(e.mom),e.many?`last2`:`last`,()=>{e.go(`fin`)})},2.8))}function ub(e){let{stage:t}=e.c,n=X(420);e.past(`kit`)&&(e.people[0].wave=!e.past(`turn`),t.things.add(412,1.25,n+5.2,.6,()=>e.past(`west`)&&!e.past(`turn`)&&!e.people[0].speaking&&!e.ride.inside?`[E] Поговорить`:null,()=>{e.people[0].wave=!1,e.talk(0,`again`,()=>{e.go(`turn`),e.say(`Бетонка... Это у самого начала трассы.`)})},2.6))}function db(e){let{stage:t,state:n,sound:r,hud:i}=e.c,a=t.things,o=t.player;n.data.car??={x:280,z:1.8,yaw:rb/2,on:!1},a.add(303.2,1.9,.9,.6,()=>o.frozen||e.ride?.inside?null:e.past(`bus6`)||e.step===`forest`?`[E] Прочитать записку`:null,()=>e.read(e.many?`note_bus62`:`note_bus6`,e.many?`«Мальчики! Мост рухнул, идём пешком к станции. Там раненые. Я в медпункте. Не ходите за мной! Мама».`:`«Андрей! Мост рухнул, идём пешком к станции. Там раненые. Я в медпункте. Не ходи за мной! Мама».`,()=>{e.past(`kpp`)||(e.go(`kpp`),e.say(e.many?`Не ходите... Как же.`:`Не ходи... Как же.`),e.say(`Мост провален. Слева трубы с мостками, по ним и перешли.`))}),2.6),e.cover(`note_bus62`,303.302,1.92,.9,-rb/2+.05,1.11);let s=(e,t,n,r,o,s)=>a.add(e,t,n,r,`[E] Осмотреть: ${o}`,()=>i.cut(s),2.6);s(300.4,.6,-2.4,.5,`коляска`,`Везли лежачих. Дальше, видно, несли на руках.`),s(204,t.map.floor(204,xy(206)+5.6)+1.2,xy(206)+5.6,1.2,`пожарная машина`,`Съехала в кювет и встала. От неё дозиметр заходится. Не подходить.`),s(414,t.map.floor(414,-6.4)+1.2,-6.4,1.2,`«буханка»`,`Санитарная. Дверь открыта, носилок нет.`);let c=395.65;t.spawn(`radio`,c,.872,6.9,-rb/2),a.add(c,.992,6.9,.4,()=>e.speaking||!e.past(`bus6`)?null:e.past(`gate`)?`[E] Рация`:`[E] Ответить по рации`,()=>{r.sfx(`click`,.7),r.sfx(`radio`,.8),e.past(`gate`)?i.cut(`Только треск.`):e.talk(-1,`radio`,()=>{e.go(`gate`),e.say(`Живы! Врачи живы. Мам, я уже здесь.`)})});let l=t.spawn(`lever`,394.9,1.42,8.58);l.rotation.set(-rb/2,e.past(`open`)?1.5:0,0,`XYZ`),a.add(394.9,1.42,8.55,.4,()=>e.step===`gate`&&!o.frozen?`[E] Открыть ворота`:null,()=>{o.frozen=!0,l.rotation.y=1.5,r.sfx(`breaker`,.9),e.after(.5,()=>r.sfx(`klaxon`,.5));for(let e of t.doors.list)e.def.label===`Ворота КПП`&&(e.target=1,n.door(t.id+`/`+e.def.hinge.join(),!0));e.after(1.2,()=>r.sfx(`door_iron`,.8,{rate:.7})),e.after(3.4,()=>{e.say(`Ветер несёт дым прямо на дорогу. Пережду в будке, пока не сменится.`)}),e.after(8.2,()=>i.fade(1,1.6)),e.after(10.2,()=>{let t=n.data;n.clockTo(Math.floor(t.time/1440)*1440+Math.max(t.time%1440,1285)),t.food=Math.max(20,t.food-10),t.drink=Math.max(20,t.drink-12),e.c.light.jump(t.time),i.chapter(`Конец третьей главы`,`Она жива`)}),e.after(21,()=>{i.fade(0,2.5),o.frozen=!1,e.go(`open`),e.say(`Стемнело. Зарево в полнеба. Пора.`)})},2.4)}function fb(e){let{stage:t,state:n,sound:r,hud:i}=e.c,a=t.things,o=t.player,s=e.past(`dawn`),c=new g6(t,r,i,`fire`,`Громов`,t2.x,0,t2.z,-rb/2-.2);e.people.push(c,new g6(t,r,i,`crew`,`Пожарный`,18.6,0,-11.4,2.4),new g6(t,r,i,`crew`,`Пожарный`,27.6,0,10.2,-1.2),new g6(t,r,i,`crew`,`Пожарный`,36.5,0,1.2,1.3)),c.wave=e.step===`yard`,a.add(t2.x,1.4,t2.z,.6,()=>c.speaking?null:e.step===`yard`||e.step===`dawn`?`[E] Поговорить`:null,()=>{c.wave=!1,e.step===`yard`?e.talk(0,`meet`,()=>{e.go(`suit`),e.say(`Насосы, щит, машзал. Отец водил меня туда один раз, в третьем классе.`)}):e.talk(0,`done`,()=>{e.go(`home`),e.say(`Вон та машина, с красным крестом. Мам, поехали.`)})},2.8);let[l,,u]=n2;t.spawn(`crate`,l,0,u,.3),t.colliders.extra.push({min:[l-.5,0,u-.45],max:[l+.5,.64,u+.45],soft:!0}),e.past(`enter`)||e.keep(`suit`,t.spawn(`suit`,l,.64,u,.5)),a.add(l,.75,u,.45,()=>e.step===`suit`?`[E] Надеть костюм`:null,()=>{e.gift(`suit`,1),n.data.suit=!0,e.gone(`suit`),r.sfx(`zip`,.7),r.sfx(`pickup`,.5,{rate:.7}),i.notice(`Защитный костюм надет`),e.go(`enter`),e.say(`Тяжёлый. И дышать в нём нечем. Зато живой дойду.`)},2.4);let d=(e,t,n,r,o,s,c=3)=>a.add(e,t,n,r,`[E] Осмотреть: ${o}`,()=>i.cut(s),c);d(-38,1.45,-14.9,1.2,`доска почёта`,`Третий слева. Отец. «Старший инженер Андреев». Двадцать лет без единой аварии.`,3.4),d(-8,1.4,-19.2,2.2,`завал`,`Козырёк и лестница легли прямо на вход. Снизу стучат. Три раза. Пауза. Опять три.`,4);for(let[n,r,i]of[[16,-6.5,-.75],[31,13,2.5]])for(let a of[-.7,.7]){let o=Math.cos(i),s=Math.sin(i),c=t.spawn(`beacon`,n+a*o+1.5*s,2.31,r-a*s+1.5*o),l=new os({color:0,vertexColors:!0,side:2});c.traverse(e=>{e instanceof vs&&e.material instanceof os&&(e.material=l)}),e.beacons.push([l,(n+a)*1.7])}if(!s)return;let f=e.past(`home`)||e.said.has(`walked`),p=new g6(t,r,i,`mom`,`Мама`,f?e2.x+2.2:-24,0,f?e2.z-2:-12.6,f?rb:0);e.mom=p,e.people.push(p),f||p.walk([[-23,-8],[-18,2],[e2.x+2.2,e2.z-2]]),a.add(e2.x,1.2,e2.z-.9,1.5,()=>e.step===`home`&&!o.frozen?`[E] Сесть в машину`:null,()=>{o.frozen=!0,r.sfx(`door_wood`,.7,{rate:.75}),i.fade(1,1.8),e.after(1.2,()=>r.sfx(`start`,.9)),e.after(4.2,()=>i.chapter(`Прошло три дня`,`Синегорск`)),e.after(8,()=>{n.clockTo((Math.floor(n.data.time/1440)+3)*1440+430),n.data.suit=!1,n.data.mask=!1,n.data.torch=!1,n.data.hp=100,e.carGo(`school`,`bench`,999)})},3.2)}function pb(e){let{stage:t,state:n,sound:r,hud:i}=e.c,a=t.things,o=t.player,s=new g6(t,r,i,`hurt`,`Пожарный`,o2[0],o2[1],o2[2],rb),c=new g6(t,r,i,`mom`,`Мама`,s2[0],s2[1],s2[2],.4);e.people.push(s,c),e.mom=c,t.spawn(`sit_man`,-8.2,Z+0,11.6,rb),t.spawn(`sit_woman`,1.6,Z,4.55,0),t.spawn(`fire_sit`,-11.6,Z,9.9,rb/2),a.add(o2[0],.6,o2[2]-.3,.6,()=>s.speaking||n.flag(`saved`)?null:n.flag(`met`)?n.has(`bandage`)?`[E] Перевязать`:`[E] Поговорить`:`[E] Подойти к раненому`,()=>{n.flag(`met`)?n.has(`bandage`)?(n.spend(`bandage`),r.sfx(`paper`,.7),e.after(.9,()=>e.talk(0,`saved`,()=>n.set(`saved`)))):i.cut(`Бинтов нет. Поищу в шкафчиках у входа.`):e.talk(0,`help`,()=>n.set(`met`))},2.6);let l=t.paper(`note_log`);l.position.set(...c2),l.rotation.set(-rb/2,0,rb/2+.15),e.keep(`log`,l),a.add(c2[0],c2[1]+.05,c2[2],.36,()=>o.frozen?null:`[E] Прочитать журнал`,()=>e.read(`note_log`,`«Насосы откачки, ручной пуск. Если автоматика молчит, включать по одному: 3 - 1 - 4 - 2. Андреев».`,()=>{e.past(`pumps`)||(e.go(`pumps`),e.say(`Это папин почерк. Он всё предусмотрел.`),e.say(`Три, один, четыре, два. Ключи на стене у лестницы.`))}));let u=[0,1,2,3].map(n=>{let r=t.spawn(`lever`,a2.x+a2.step*(3-n),a2.y,a2.z);return r.rotation.set(-rb/2,e.past(`down`)?1.3:0,0,`XYZ`),a.add(a2.x+a2.step*(3-n),a2.y,a2.z-.03,.13,()=>e.past(`panel`)&&!e.past(`down`)&&!e.pressed.includes(n+1)?`[E] Насос Н-${n+1}`:null,()=>e.press(n+1),2.2),r});e.turnKeys=()=>u.forEach((t,n)=>{t.userData.to=e.past(`down`)||e.pressed.includes(n+1)?1.3:0}),e.motion.push(e=>{for(let t of u)t.rotation.y+=((t.userData.to??t.rotation.y)-t.rotation.y)*(1-Math.exp(-e*9))});let d=t.shape(e=>{e.skin(`carglass`,`y`,0,1,[4,7.35,35.8,9.7]),e.skin(`carglass`,`y`,0,1,[18,9.7,26,15]),e.skin(`carglass`,`y`,0,1,[35.8,7.35,38.9,11.8])}),f=Z+1.35;for(let e of d.children)e.renderOrder=6,e.castShadow=!1;let p=e.past(`mom`)?0:e.past(`down`)?.35:1,m={min:[35.6,Z-.5,7.4],max:[38.95,-2.05,11.9],soft:!0};p===1&&t.colliders.extra.push(m);let h=()=>{d.position.y=Z+.012+(f-Z)*p,d.visible=p>.002};h(),e.motion.push(n=>{!e.past(`down`)||p<=0||(p=Math.max(0,p-n/9),h(),p<.3&&t.colliders.extra.includes(m)&&(t.colliders.extra=t.colliders.extra.filter(e=>e!==m)))}),a.add(38.2,-2,11.2,1,()=>e.past(`down`)?null:`[E] Осмотреть: вода`,()=>i.cut(`По грудь, и светится маслом. Без насосов не пройти.`),3),a.add(s2[0],Z+1.4,s2[2],.7,()=>e.step===`mom`&&!c.speaking?`[E] Обнять маму`:null,()=>{e.talk(1,e.many?`mom2`:`mom`,()=>e.after(.6,()=>e.talk(1,e.many?`follow2`:`follow`,()=>{e.go(`out`),e.lead()})))},3),e.past(`out`)&&e.lead();let g=(e,t,n,r,o,s)=>a.add(e,t,n,r,`[E] Осмотреть: ${o}`,()=>i.cut(s),2.8);g(-24.6,.4,-3.8,.5,`противогаз`,`Брошен на бегу. Стёкла запотели изнутри.`),g(37,i2+1,.1,.6,`пульт`,`Половина лампочек погасла. Одна стрелка ещё дрожит.`),g(41.6,i2+1.6,1.4,1.1,`мнемосхема`,`Первый блок: сплошной красный. Второй заглушили вовремя.`),g(-8,Z+.9,5.2,.6,`койка`,`Совсем мальчишка. Спит. Пусть спит.`)}var mb={home:[{to:`district`,spawn:`west`,box:[44.6,8.5,47,43],need:`road`,wait:`Сначала собраться.`},{to:`district`,spawn:`west`,box:[-47,8.5,-44.6,43],need:`road`,wait:`Сначала собраться.`}],district:[{to:`home`,spawn:`road`,box:[-91,-9,-87.5,9]},{to:`center`,spawn:`west`,box:[86.5,-9,91,9]},{to:`cellar`,spawn:`west`,at:[-5,1.1,-14.95,`Убежище`]},{to:`cellar`,spawn:`east`,at:[56,1.1,14.95,`Убежище`]}],cellar:[{to:`district`,spawn:`shelter`,at:[.4,1.7,8.1,`Выход на улицу`]},{to:`district`,spawn:`exit`,at:[61.6,1.7,8.1,`Выход на улицу`]}],center:[{to:`district`,spawn:`east`,box:[-61,12,-58.6,24]},{to:`hospital`,spawn:`door`,at:[42.4,1.3,-6,`Больница`]},{to:`mall`,spawn:`door`,at:[0,1.3,-20.8,`ТЦ «Юбилейный»`],need:`gather`,wait:`Закрыто. Сначала в больницу, мама там.`},{to:`garages`,spawn:`west`,box:[58.4,12,61,24],need:`garage`,wait:`Там только гаражи и выезд на трассу.`}],hospital:[{to:`center`,spawn:`hospital`,at:[0,1.3,7.95,`Выход на улицу`]}],mall:[{to:`center`,spawn:`mall`,at:[0,1.3,17,`Выход на площадь`]}],garages:[{to:`center`,spawn:`east`,box:[-47,-4,-44,4]}],road:[],school:[],forest:[{to:`station`,spawn:`gate`,box:[429,-70,442,70],need:`open`,wait:`Сначала ответить по рации в будке.`}],station:[{to:`unit`,spawn:`wash`,at:[46.4,1.2,4,`Машинный зал`],need:`enter`,wait:`Там фонит так, что без костюма нельзя.`}],unit:[{to:`station`,spawn:`door`,at:[-29.8,1.2,0,`Выход во двор`]},{to:`station`,spawn:`tunnel`,at:[-29.8,Z+1.2,8.5,`Выход во двор`],need:`out`,wait:`Не без мамы.`}]},hb={home:`двор`,district:`жилой район`,cellar:`убежище`,center:`центр`,hospital:`больница`,mall:`ТЦ`,garages:`гаражи`,road:`трасса`,school:`школа`,forest:`бетонка в лесу`,station:`двор станции`,unit:`машинный зал`},gb={hello:{clip:`man_hello`,len:9.9,text:[[.1,`Стой, парень. Глуши мотор.`],[3.4,`Живой, надо же. Я уж думал, один тут остался.`],[7.8,`Семёныч я, при заправке.`]]},deal:{clip:`man_deal`,len:11.3,text:[[.5,`На Синегорск? Там пост, без пропуска завернут.`],[5.2,`Рука у меня рассечена... Бинт найдёшь, отдам тебе пропуск.`],[9.8,`Мне он уже ни к чему.`]]},thanks:{clip:`man_thanks`,len:7.5,text:[[.1,`Вот спасибо, сынок. Держи, в бардачок положи.`],[4.4,`Езжай. И окна не открывай, слышишь?`]]},halt:{clip:`post_halt`,len:4.1,text:[[0,`Стоять! Дальше по пропускам. Предъявите пропуск!`]]},pass:{clip:`post_pass`,len:7.1,text:[[0,`Проезжай. В Синегорске сразу в школу номер два, там всех записывают.`],[4.85,`Из машины по дороге не выходить.`]]},lists:{clip:`nurse_lists`,len:12.8,text:[[.1,`Терапия, городская больница... Шестой автобус?`],[5,`Он до нас не доехал.`],[6.8,`Медиков сняли с дороги и повернули обратно, к станции.`],[10.1,`Там пожарные. Там больше некому помогать.`]]},...ab},_b={district:[[`shop_water`,`water`,`water`,-22,1.12,-18.2,3,`вода, 1 литр`],[`shop_food`,`food`,`food`,-21.4,.78,-25.9,1,`колбаса и сыр`],[`shop_choco`,`choco`,`choco`,-22.2,1.11,-19.2,2,`батончики`],[`med_band`,`bandage`,`bandage`,-16.4,1.11,-22,2,`бинты`]],cellar:[[`cel_jar`,`food`,null,7.2,1,15.5,1,`банка солений`],[`cel_water`,`water`,`water`,32.6,.752,3.6,3,`вода, 1 литр`]],center:[[`cafe_choco`,`choco`,`choco`,45.6,.895,29.8,1,`батончик`]],hospital:[[`hos_band`,`bandage`,`bandage`,-8.4,1.14,4,2,`бинты`],[`hos_band2`,`bandage`,`bandage`,-2.2,.755,-2.9,2,`бинты`],[`hos_water`,`water`,`water`,.9,4.375,-3.45,3,`вода, 1 литр`]],garages:[[`gar_water`,`water`,`water`,10.2,.865,-10,1,`вода, 1 литр`]],road:[[`azs_band`,`bandage`,`bandage`,439.45,1.115,X(420)+20,2,`бинты`],[`azs_choco`,`choco`,`choco`,439.1,1.115,X(420)+20.05,2,`батончики`],[`azs_water`,`water`,`water`,441.6,.885,X(420)+19.1,3,`вода, 1 литр`]],school:[[`sch_band`,`bandage`,`bandage`,-3.9,.91,6.1,2,`бинты`],[`sch_food`,`food`,`food`,-3.8,.91,5.2,1,`паёк`],[`sch_water`,`water`,`water`,-3.7,.91,5.7,3,`вода, 1 литр`]],forest:[[`for_band`,`bandage`,`bandage`,301.2,.02,2,2,`бинты`],[`for_water`,`water`,`water`,395.3,.875,6.62,2,`вода, 1 литр`],[`for_iodine`,`iodine`,`iodine`,395.3,.873,7.18,1,`йод`]],station:[[`sta_food`,`food`,`food`,-35.1,.65,11.6,1,`паёк`],[`sta_water`,`water`,`water`,13.2,.65,7.2,3,`вода, 1 литр`],[`sta_band`,`bandage`,`bandage`,12.4,.65,6.8,2,`бинты`]],unit:[[`uni_band`,`bandage`,`bandage`,-28.34,1.52,-4.7,2,`бинты`],[`uni_iodine`,`iodine`,`iodine`,-27.42,1.52,-4.7,1,`йод`],[`uni_water`,`water`,`water`,-1.6,Z+.755,5.2,2,`вода, 1 литр`],[`uni_choco`,`choco`,`choco`,34.2,4.06,4.6,1,`батончик`]],mall:[[`mall_food`,`food`,`food`,-8.4,.99,-11,1,`колбаса и сыр`],[`mall_water`,`water`,`water`,5.7,.752,4.9,3,`вода, 1 литр`],[`mall_choco`,`choco`,`choco`,.3,5.39,14.5,2,`батончики`]]},vb=class{c;t=0;timers=[];held=null;go_;warned=0;said=new Set;spots=new Map;mom=null;beacons=[];motion=[];pressed=[];turnKeys=()=>{};calm=0;air=null;ride=null;people=[];boom=null;lift=0;aim=new B;halted=-99;wheels=null;constructor(e,t){this.c=e,this.go_=t;let{stage:n,light:r,state:i}=e,a=n.things;n.id!==`home`&&(r.power=n.id===`cellar`?i.flag(`breaker`):n.map.power,r.sick=1-(n.map.clear?.(i.data.pos?.[0]??0)??0));for(let e of mb[n.id])e.at&&a.add(e.at[0],e.at[1],e.at[2],.8,()=>`[E] ${e.at[3]}`,()=>this.leave(e),3.6);for(let[t,r,o,s,c,l,u,d]of _b[n.id]??[]){if(i.data.taken.includes(t))continue;let f=o?n.spawn(o,s,c,l,s+l):null,p=a.add(s,c+.08,l,.28,`[E] Взять: ${d}`,()=>{this.gift(r,u),e.sound.sfx(`pickup`,.6),i.take(t),this.gone(t)});this.spots.set(t,()=>{f&&n.scene.remove(f),a.remove(p)})}n.id===`cellar`&&this.cellar(),n.id===`hospital`&&this.ward(),n.id===`mall`&&(this.notices(),this.bench()),this.arrive(),n.id===`garages`&&this.garage(),n.id===`road`&&this.road(),n.id===`school`&&this.school(),cb(this),(n.id===`forest`||n.id===`road`)&&this.wheel()}get step(){return this.c.state.data.stage}past(e){return g3.indexOf(this.step)>=g3.indexOf(e)}go(e){this.c.state.advance(e)&&(this.t=0,this.timers=[],this.entered(),this.c.state.save())}after(e,t){this.timers.push({at:this.t+e,run:t})}say(e){this.c.hud.say(e)}once(e,t){let n=`said:`+e;this.c.state.flag(n)||(this.c.state.set(n),this.say(t))}keep(e,t){this.spots.set(e,()=>this.c.stage.scene.remove(t))}gone(e){this.spots.get(e)?.(),this.spots.delete(e)}gift(e,t){this.c.state.give(e,t),this.c.party.tell({t:`gift`,i:e,n:t})}talk(e,t,n=()=>{}){this.c.party.tell({t:`say`,m:this.c.stage.id,i:e,key:t}),this.speak(e,t,n)}speak(e,t,n=()=>{}){let r=Object.hasOwn(gb,t)?gb[t]:void 0;r&&(e>=0?this.people[e]?.say(r,n):this.air||(this.air={line:r,t:0,said:-1,then:n},r.clip&&this.c.sound.clip(r.clip).then(e=>{e&&this.c.sound.play(e,`intercom`,()=>{})?.volume(1)})))}get speaking(){return this.air!==null}get many(){return this.c.party.on}cover(e,t,n,r,i,a){if(!this.many)return;let o=this.c.stage.paper(e);o.scale.setScalar(a),o.position.set(t,n,r),o.rotation.y=i}follow(e){this.c.state.data.stage=e,this.entered()}entered(){this.task(),this.past(`arrive`)&&this.boom&&!this.lift&&(this.lift=.001,this.open_()),this.past(`bandage`)&&this.c.stage.id===`road`&&!this.past(`west`)&&(this.people[0].wave=!1),this.past(`kpp`)&&this.past(`down`)&&this.turnKeys(),this.step===`kit`&&(this.c.hud.chapter(`Глава третья`,`Обратная дорога`),this.after(7,()=>this.say(`Одному туда нельзя с пустыми руками. У дежурной был дозиметр.`))),this.step===`down`&&this.drained(),this.step===`out`&&this.c.stage.id===`unit`&&this.lead(),this.step===`fin`&&this.after(1.2,()=>{this.c.hud.chapter(`Конец`,`Спасибо, что дошли до конца`)})}flagged(e,t){e===`breaker`&&t&&this.c.stage.id===`cellar`&&(this.c.light.power=1),this.gone(e),this.task()}press(e){let{sound:t,stage:n,hud:r}=this.c;this.past(`down`)||(ib[this.pressed.length]===e?(this.pressed.push(e),t.sfx(`breaker`,.7,{rate:1.2}),this.turnKeys(),this.task(),this.pressed.length===4&&this.go(`down`)):(this.pressed=[],t.sfx(`fuse`,.7),n.player.trauma=.25,this.turnKeys(),this.task(),r.cut(this.past(`pumps`)?`Выбило. Сначала: три, один, четыре, два.`:`Выбило. Где-то должен быть порядок пуска. Журнал на столе?`)))}drained(){let{sound:e,stage:t,light:n}=this.c;t.id===`unit`&&(e.sfx(`pumps`,1),n.flickerFor(1.4),this.after(1.2,()=>{t.player.trauma=Math.max(t.player.trauma,.3)}),this.after(2.6,()=>this.say(`Пошли! Гудят... Вода уходит.`)),this.after(6,()=>this.say(`Вниз. Лестница за железной дверью.`)))}lead(){let{stage:e,sound:t}=this.c,n=this.mom;if(!(!n||n.walking||this.said.has(`led`))){this.said.add(`led`);for(let n of e.doors.list)n.def.label===`Старый тоннель`&&n.target===0&&(n.target=1,t.sfx(`door_iron`,.5));n.walk(l2.slice(1),()=>this.c.party.nearest(n.pos)>7.5)}}arrive(){let e=this.c.stage.id,{state:t}=this.c,n=e=>{t.advance(e)},r={district:[`road`,`district`],cellar:[`shelter`,`breaker`],center:[`through`,`center`],hospital:[`center`,`hospital`],mall:[`gather`,`board`],road:[`start`,`drive`],school:[`arrive`,`school`],forest:[`turn`,`forest`],station:[`open`,`yard`],unit:[`enter`,`hall`]};if(this.step===`end`&&n(`sleep`),this.step===`end2`&&(n(`kit`),this.c.hud.chapter(`Глава третья`,`Обратная дорога`)),e===`road`&&this.step===`back`&&n(`west`),e===`station`&&this.step===`open`&&this.after(.5,()=>this.c.hud.chapter(`Глава четвёртая`,`Станция`)),e===`station`&&this.step===`out`){let e=t.data;n(`dawn`),t.clockTo(Math.floor((e.time+400)/1440)*1440+296),this.c.light.jump(e.time)}let i=r[e];i&&this.step===i[0]&&n(i[1]),e===`cellar`&&this.step===`district`&&n(`breaker`),e===`cellar`&&this.c.state.flag(`breaker`)&&this.step===`breaker`&&n(`through`),this.task();let a={district:[[`d1`,`Ни души. Машины брошены прямо на дороге.`]],cellar:[[`c1`,`Убежище. Нас сюда в школе водили на учения.`],[`c2`,`Темно. Где-то здесь был рубильник.`]],center:[[`e1`,`Площадь пустая. Ограждения, автобусы... Грузили в спешке.`]],hospital:[[`h1`,`Генератор ещё работает. Мама на втором этаже, терапия.`]],mall:[[`m1`,`Вот он, пункт сбора. Мам?..`],[`m2`,`Никого.`]],garages:[[`g1`,`ГСК «Металлист». Из рекламы: сухо, темно, никто не найдёт.`],[`g2`,`Наш двадцать седьмой, в правом ряду.`]],road:[[`r1`,`Завелась, родная. Отец бы гордился.`],[`r2`,`Сорок километров. Главное - доехать.`]],forest:[[`f1`,`Бетонка. Шесть километров до станции.`],[`f2`,`Сосны впереди рыжие. Будто осень. А на дворе апрель.`]],unit:[[`u1`,`Машзал. Лампы горят, а людей нет.`],[`u2`,`У пролома не стоять. Идти вдоль стены.`]],school:[[`s1`,`Синегорск. Здесь даже птицы поют.`],[`s2`,`Школа. Мам, только будь здесь.`]]};if(e===`station`&&this.once(this.past(`dawn`)?`dawn1`:`y1`,this.past(`dawn`)?`Светает. Воздух... Почти можно дышать.`:`Вот она. Горит так, что небо красное.`),e===`school`&&this.past(`home`))this.task();else for(let[t,n]of a[e]??[])this.once(t,n)}task(){let{hud:e,stage:t}=this.c,n=t.id,r=(t,r,i)=>e.quest(t,n===r?i:`Вернуться: `+hb[r]),i=ob(this,this.step);if(i)i[1]===null?e.quest(``):r(i[0],i[1],i[2]);else switch(this.step){case`road`:e.quest(`Добраться до центра`,`Выйти со двора на дорогу`);break;case`district`:r(`Добраться до центра`,`district`,`Идти по улице на восток`);break;case`shelter`:r(`Обойти заслон`,`district`,`Пройти под землёй: убежище слева от автобуса`);break;case`breaker`:r(`Пройти через убежище`,`cellar`,`Найти щитовую и включить рубильник`);break;case`through`:e.quest(`Добраться до центра`,n===`cellar`?`Открыть гермодверь и выйти с другой стороны`:`Идти по улице на восток`);break;case`center`:r(`Найти маму`,`center`,`Дойти до больницы на площади`);break;case`hospital`:r(`Найти маму`,`hospital`,`Подняться на второй этаж, сестринский пост`);break;case`ward`:r(`Найти маму`,`hospital`,`Прочитать записку на посту`);break;case`gather`:e.quest(`Найти маму`,n===`center`?`ТЦ «Юбилейный», пункт сбора`:`Выйти на площадь, к ТЦ «Юбилейный»`);break;case`board`:r(`Найти маму`,`mall`,`Осмотреть доску на пункте сбора`);break;case`end`:e.quest(`Догнать колонну`,`Синегорск, школа № 2`);break;case`sleep`:r(`Пережить ночь`,`mall`,`Прилечь на скамью в зале`);break;case`garage`:r(`Догнать колонну`,`garages`,`Отцовская машина: гараж № 27`);break;case`parts`:r(`Завести машину`,`garages`,[this.c.state.flag(`battery`)?``:`Аккумулятор: мастерская, гараж № 12`,this.c.state.flag(`fuel`)?``:`Бензин: канистра у брошенной машины, в конце ряда`].filter(Boolean).join(`. `));break;case`fit`:r(`Завести машину`,`garages`,`Поставить аккумулятор и залить бензин`);break;case`start`:r(`Завести машину`,`garages`,`Сесть за руль`);break;case`drive`:e.quest(`Добраться до Синегорска`,`Ехать по трассе на восток`);break;case`station`:e.quest(`Человек на заправке`,`Остановиться и поговорить`);break;case`bandage`:e.quest(`Помочь Семёнычу`,this.c.state.has(`bandage`)?`Отдать ему бинт`:`Найти бинт: будка заправки, стойка`);break;case`post`:e.quest(`Добраться до Синегорска`,this.c.state.has(`pass`)?`Показать пропуск на посту`:`Проехать пост: нужен пропуск или объезд лесом`);break;case`arrive`:e.quest(`Добраться до Синегорска`,`Прямо по трассе, до города`);break;case`school`:e.quest(`Найти маму`,`Спросить у дежурной в спортзале`);break;case`end2`:e.quest(`Вернуться за мамой`,`Она на станции`)}}leave(e){let{hud:t,sound:n}=this.c;e.need&&(_3(this.step)?!this.past(e.need):y3(this.step)<y3(`road`))?this.t>this.warned&&(this.warned=this.t+4,t.cut(e.wait??`Не сейчас.`)):(e.at&&n.sfx(`door_iron`,.7),this.go_(e.to,e.spawn))}update(e){let{stage:t,camera:n,light:r,state:i}=this.c,a=t.player;this.t+=e;for(let e of this.timers.filter(e=>e.at<=this.t))this.timers.includes(e)&&(this.timers.splice(this.timers.indexOf(e),1),e.run());t.plant&&(t.plant.smoke=this.past(`dawn`)?.45:1);for(let e of mb[t.id])if(e.box&&a.pos.x>e.box[0]&&a.pos.x<e.box[2]&&a.pos.z>e.box[1]&&a.pos.z<e.box[3]){this.leave(e);return}t.id===`district`&&this.step===`district`&&a.pos.x>-9&&(this.go(`shelter`),this.say(`Автобус поперёк, по бокам плиты. Не перелезть.`),this.say(`Убежище. У него должен быть второй выход, дальше по улице.`)),t.id===`hospital`&&this.step===`hospital`&&a.pos.y>3&&Math.abs(a.pos.x)<4&&(this.go(`ward`),this.say(`Пост пустой. Чай так и остался на столе.`)),t.id===`cellar`&&!i.flag(`breaker`)&&!i.data.torch&&this.t>9&&!this.said.has(`dark`)&&(this.said.add(`dark`),this.say(`Без фонарика тут ничего не найти. Клавиша F.`)),this.trip(e,n.position);let o=1-(t.map.clear?.(n.position.x)??0);r.sick+=(o-r.sick)*(1-Math.exp(-e*.7))}late(e){this.held&&(this.held.quaternion.copy(e.quaternion),this.held.position.set(0,-.01,-.34).applyQuaternion(e.quaternion).add(e.position))}read(e,t,n){let{stage:r,sound:i,hud:a}=this.c,o=r.player,s=r.paper(e);o.frozen=!0,this.held=s,i.sfx(`paper`,.7),a.cut(t,``,6),this.after(6.2,()=>{r.scene.remove(s),this.held=null,o.frozen=!1,n()})}cellar(){let{stage:e,state:t,light:n,sound:r}=this.c;e.things.add(41.6,1.45,.5,.6,()=>t.flag(`breaker`)?null:`[E] Поднять рубильник`,()=>{t.set(`breaker`),r.sfx(`breaker`,1),e.player.trauma=.2,this.after(.5,()=>{n.power=1,n.flickerFor(1.6),r.sfx(`fuse`,.4)}),this.after(2.4,()=>this.say(`Есть ток! Теперь гермодверь откроется.`)),this.past(`through`)||this.after(2.5,()=>this.go(`through`))})}ward(){this.c.stage.things.add(.75,4.92,-3.04,.3,()=>this.c.stage.player.frozen?null:`[E] Прочитать записку`,()=>this.read(this.many?`note_ward2`:`note_ward`,this.many?`«Мальчики! Если придёте: нас всех вывозят в «Юбилейный», там пункт сбора. Я дождусь вас. Мама».`:`«Андрюша! Если придёшь: нас всех вывозят в «Юбилейный», там пункт сбора. Я дождусь тебя. Мама».`,()=>{this.past(`gather`)||(this.go(`gather`),this.say(`«Юбилейный»... Это же напротив, через площадь!`))})),this.cover(`note_ward2`,.75,4.92,-3.041,0,1.11);let e=(e,t,n,r,i)=>this.c.stage.things.add(e,t,n,.5,`[E] Осмотреть: ${r}`,()=>this.c.hud.cut(i),2);e(-1.6,5,-7.8,`вешалка`,`Мамин плащ висит. Торопилась так, что ушла в одном халате.`),e(-8.8,1.3,4.2,`журнал приёма`,`Последняя запись в 10:12: «Поступил пожарный со станции, ожоги». Дальше пусто.`),e(-17.6,4.4,-6.5,`койка`,`Одеяло откинуто, тапки на месте. Увозили прямо так.`)}notices(){this.c.stage.things.add(9.7,1.62,6.15,.5,()=>this.c.stage.player.frozen?null:`[E] Прочитать объявление`,()=>this.read(this.many?`note_bus2`:`note_bus`,this.many?`«Персонал больницы: колонна 2, автобус 6. Синегорск». И маминой рукой: «Сыночки, я в шестом! Синегорск, школа 2».`:`«Персонал больницы: колонна 2, автобус 6. Синегорск». И маминой рукой: «Андрей, я в шестом! Синегорск, школа 2».`,()=>{this.past(`end`)||(this.go(`end`),this.say(`Уже отправили... Я опоздал.`),this.say(`Синегорск. Сорок километров. Я найду тебя, мам.`),this.after(10,()=>this.c.hud.chapter(`Конец первой главы`,`Вторая глава: «Дорога на Синегорск»`)),this.after(20,()=>{this.say(`Пешком сорок километров... Темнеет уже. Надо переждать ночь и придумать, на чём ехать.`),this.go(`sleep`)}))})),this.cover(`note_bus2`,9.7,1.62,6.186,Math.PI,1.51);let e=(e,t,n,r,i,a)=>this.c.stage.things.add(e,t,n,r,`[E] Осмотреть: ${i}`,()=>this.c.hud.cut(a),2);e(-4.6,.2,3.2,.4,`противогаз`,`Детский. Кто-то так и ушёл без него.`),e(18.2,.9,-16,.6,`телевизоры`,`Стоят рядами и молчат.`)}bench(){let{stage:e,hud:t,state:n,sound:r}=this.c;for(let[i,a]of[[-18,4],[-18,-2],[18,3],[18,-3]])e.things.add(i,.5,a,.8,()=>this.step===`sleep`&&!e.player.frozen?`[E] Прилечь до утра`:null,()=>{let i=n.data;e.player.frozen=!0,t.hush(),t.fade(1,2),r.sfx(`sit`,.5),this.after(2.6,()=>{let e=Math.floor(i.time/1440);n.clockTo((i.time%1440<270?e:e+1)*1440+312),i.hp=Math.min(100,i.hp+40),i.food=Math.max(18,i.food-22),i.drink=Math.max(18,i.drink-25),i.torch=!1,this.c.light.jump(i.time),t.chapter(`Глава вторая`,`Дорога на Синегорск`)}),this.after(11,()=>{t.fade(0,3),e.player.frozen=!1,this.say(`Светает... Отцовская машина! Стоит в гараже третий год, но он за ней следил.`),this.say(`Гаражи за площадью, по дороге на восток.`),this.go(`garage`)})},2.6)}garage(){let{stage:e,state:t,sound:n,hud:r}=this.c,i=e.things,a=e.player,o=ay.x,s=7.35;this.wheels=e.spawn(`mycar`,o,.012,s,Math.PI,[.19,.3,.36]);let c=e.spawn(`steer`,.33,.9,.4);c.rotation.set(-.42,0,0),this.wheels.add(c),e.colliders.extra.push({min:[o-.84,0,5.25],max:[o+.84,1.4,9.45],soft:!0});let l=(a,o,s,c,l,u,d,f)=>{if(t.flag(a))return;let p=e.spawn(o,s,c,l,u),m=i.add(s,c+.12,l,.36,()=>this.step===`parts`?`[E] Взять: ${d}`:this.past(`garage`)&&!this.past(`fit`)?`[E] Осмотреть: ${d}`:null,()=>{this.step===`parts`?(t.set(a),this.gone(a),n.sfx(`pickup`,.7,{rate:.8}),r.notice(`Взято: `+d),this.say(f),t.flag(`battery`)&&t.flag(`fuel`)?this.go(`fit`):this.task()):r.cut(`Пригодится. Сначала посмотреть, что с машиной.`)});this.spots.set(a,()=>{e.scene.remove(p),i.remove(m)})};l(`battery`,`battery`,oy.x+.35,.862,-10.02,.2,`аккумулятор`,`Тяжёлый. И заряжен: сосед вчера ставил на зарядку.`),l(`fuel`,`canister`,26.9,.01,-2.2,.5,`канистра с бензином`,`Полная. Хозяину машины она уже не понадобится.`),i.add(o,.95,5.85,.7,()=>a.frozen?null:this.step===`garage`?`[E] Осмотреть машину`:this.step===`fit`?`[E] Поставить аккумулятор, залить бензин`:null,()=>{this.step===`garage`?(this.say(`Ну здравствуй. Бак сухой, аккумулятор отец снял.`),this.say(`Нужны аккумулятор и бензин. У соседа в двенадцатом была мастерская.`),this.go(`parts`)):(a.frozen=!0,n.sfx(`door_iron`,.6,{rate:1.3}),this.after(1.2,()=>n.sfx(`click`,.8)),this.after(1.8,()=>n.sfx(`click`,.8)),this.after(2.3,()=>{n.layer(`water`,.3,1800,.2)}),this.after(5,()=>{n.layer(`water`,0,1800,.2),n.sfx(`door_iron`,.7,{rate:1.5}),a.frozen=!1,this.say(`Готово. Теперь бы завелась.`),this.go(`start`)}))},2.4),i.add(o-.85,1,s,.75,()=>this.step===`start`&&!a.frozen?`[E] Сесть за руль`:null,()=>{e.doors.list.filter(e=>e.def.label===`Гараж № 27`).some(e=>e.open<.8)?r.cut(`Сначала открыть обе створки ворот.`):(a.frozen=!0,n.sfx(`door_wood`,.6,{rate:.8}),a.sit(o-.33,1.14,7.55,this.c.camera.position),a.yaw=0,a.pitch=-.05,this.after(1.6,()=>n.sfx(`start`,1)),this.after(3.4,()=>{a.trauma=.2}),this.after(5.6,()=>r.fade(1,1.2)),this.after(7,()=>{t.data.car={x:24,z:X(24)+1.8,yaw:Math.PI/2,on:!0,by:t.me},this.carGo(`road`,`start`,60)}))},2.6)}road(){let{stage:e,state:t,sound:n,hud:r}=this.c,i=e.things,a=t.data;a.car??={x:24,z:X(24)+1.8,yaw:Math.PI/2,on:!0};let o=X(420),s=new g6(e,n,r,`old`,`Семёныч`,412,.008,o+5.2,-Math.PI/2-.35);this.people.push(s),s.wave=!this.past(`bandage`),i.add(412,1.25,o+5.2,.6,()=>s.speaking||this.ride.inside||this.past(`kit`)?null:this.past(`bandage`)?this.step===`bandage`?t.has(`bandage`)?`[E] Отдать бинт`:`[E] Поговорить`:null:`[E] Поговорить`,()=>{s.wave=!1,this.past(`bandage`)?t.has(`bandage`)?(t.spend(`bandage`),n.sfx(`paper`,.6),this.after(.8,()=>this.talk(0,`thanks`,()=>{this.gift(`pass`,1),r.notice(`Получен пропуск`),this.go(`post`)}))):r.cut(`Бинт. Надо поискать в будке.`):this.talk(0,`hello`,()=>{this.after(.7,()=>this.talk(0,`deal`,()=>this.go(`bandage`)))})},2.6);let c=X(880);this.past(`kit`)||this.people.push(new g6(e,n,r,`guard`,`Постовой`,878.4,0,c+3.9,-Math.PI/2-.2),new g6(e,n,r,`guard`,`Постовой`,884.4,0,c+5.6,-Math.PI/2+.5)),this.boom=e.spawn(`boom`,880,1.02,c+4.9,Math.PI/2),this.lift=+!!this.past(`arrive`);let l={min:[879.8,0,c-5.6],max:[880.2,1.3,c+5.2],soft:!0};this.lift||e.colliders.extra.push(l),this.open_=()=>{e.colliders.extra=e.colliders.extra.filter(e=>e!==l)},i.add(878.4,1.3,c+3.9,.7,()=>this.past(`arrive`)||this.ride.inside||this.people[1].speaking?null:this.passLabel(),()=>this.showPass(),3)}open_=()=>{};passLabel(){return this.c.state.has(`pass`)?`[E] Показать пропуск`:`[E] Поговорить`}showPass(){this.people[1].speaking||(this.c.state.has(`pass`)?(this.c.sound.sfx(`paper`,.7),this.talk(1,`pass`),this.after(1.2,()=>{this.c.sound.sfx(`door_iron`,.6,{rate:.9}),this.past(`arrive`)||this.go(`arrive`)})):this.talk(1,`halt`,()=>this.once(`detour`,`Не пустит. Перед постом слева была просека. Можно обойти лесом.`)))}rideLabel(){let e=this.ride,t=e.pos;return e.on&&this.c.stage.id===`road`&&!this.past(`arrive`)&&Math.abs(t.x-880)<13&&Math.abs(t.z-X(880))<7&&Math.abs(e.speed)<1.5&&!this.people[1].speaking?this.c.state.has(`pass`)?`[E] Показать пропуск`:`[E] Выйти из машины`:Math.abs(e.speed)<1.2?`[E] Выйти из машины`:null}rideUse(){let e=this.rideLabel(),t=this.ride,n=this.c.stage.player;if(!e)return;if(e.includes(`пропуск`)){this.showPass();return}let r=n.yaw,i=t.on,a=t.exit(this.c.stage.colliders);n.place(...a,r,0),this.c.hud.speed(null),i&&(this.remember(),this.c.party.drive(t,!0))}remember(){let e=this.ride;this.c.state.data.car={x:e.pos.x,z:e.pos.z,yaw:e.yaw,on:e.on,by:this.c.state.me}}wheel(){let{stage:e,sound:t,state:n,party:r}=this.c,i=n.data,a=i.car??={x:24,z:X(24)+1.8,yaw:Math.PI/2,on:!0,by:n.me},o=this.ride=new nb(e,t,a.x,a.z,a.yaw),s=e.player;if(a.on&&(a.by??0)===n.me)o.on=!0,s.pos.copy(o.pos),s.yaw=a.yaw+Math.PI,s.pitch=-.03;else if(Math.hypot(s.pos.x-o.pos.x,s.pos.z-o.pos.z)<2.4){let t=o.exit(e.colliders);s.place(...t,s.yaw,0)}let c=()=>[1,2,3].find(t=>!r.seats(e.id).includes(t))??0,l=()=>r.seats(e.id).includes(0),u=()=>!o.inside&&Math.abs(o.speed)<1.5,d=e.things.add(0,0,0,1.1,()=>u()?l()?c()?`[E] Сесть в машину`:null:`[E] Сесть за руль`:null,()=>{l()?this.board(c()):(o.enter(),s.yaw=o.yaw+Math.PI,s.pitch=-.03,t.sfx(`start`,.7,{slice:[2.2,2.6]}))},2.9),f=e.things.add(0,0,0,1,()=>r.on&&u()&&c()?`[E] Сесть рядом`:null,()=>this.board(c()),2.9),p=o.box();this.motion.push(t=>{o.on||o.follow(t,s),o.door(d.pos),o.door(f.pos,-1),Object.assign(p,o.box());let n=!o.inside&&Math.abs(o.speed)<.6,i=e.colliders.extra.includes(p);n&&!i?e.colliders.extra.push(p):!n&&i&&(e.colliders.extra=e.colliders.extra.filter(e=>e!==p)),o.on&&(this.remember(),r.drive(o))})}board(e){let t=this.ride,n=this.c.stage.player;t&&e&&(t.board(e),n.yaw=t.yaw+Math.PI,n.pitch=-.03)}carGo(e,t,n=0){this.c.party.convoy(e,t,n,this.c.stage.player.pos),this.go_(e,t)}trip(e,t){for(let n of this.people)n.update(e,t);for(let t of this.motion)t(e);if(this.air){let t=this.air;t.t+=e;let n=t.line.text.findLastIndex(([e])=>e<=t.t);n>t.said&&(t.said=n,this.c.hud.cut(t.line.text[n][1],`Рация`,(t.line.text[n+1]?.[0]??t.line.len)-t.line.text[n][0]-.1),n%2&&this.c.sound.sfx(`radio`,.3,{slice:[.5+n,1.2]})),t.t>t.line.len&&(this.air=null,t.then())}for(let[e,t]of this.beacons){let n=Math.max(0,Math.sin(performance.now()*.0085+t))**6;e.color.setRGB(.12+1.5*n,.2+3.2*n,.5+12*n)}this.mom&&this.c.stage.id===`station`&&!this.mom.walking&&this.said.add(`walked`);let{stage:n,state:r,hud:i}=this.c,a=this.ride,o=r.data;if(n.id===`mall`&&this.step===`end`&&this.t>24&&this.go(`sleep`),n.id===`forest`&&this.woods(t),n.id===`unit`&&this.inside(t),!a||n.id!==`road`)return;this.boom&&(this.lift>0&&this.lift<1&&(this.lift=Math.min(1,this.lift+e*.35)),this.boom.rotation.set(0,Math.PI/2,this.lift*this.lift*(3-2*this.lift)*1.35,`YXZ`));let s=t.x,c=Math.abs(t.z-X(s)),l=this.people[0],u=this.people[1];this.step===`drive`&&s>305&&(this.go(`station`),this.say(`Там человек! Живой! Машет мне.`)),(this.step===`station`||this.step===`bandage`)&&s>530&&(l.wave=!1,this.once(`passed`,`Проехал мимо... Ладно. Впереди должен быть пост.`),this.go(`post`)),this.past(`back`)?(this.step===`back`&&this.go(`west`),s<940&&s>880&&this.once(`empty`,`Пост пустой. Ушли, а шлагбаум так и остался поднятым.`),this.step===`west`&&s<540&&(this.go(`again`),this.say(`Семёныч! Опять машет.`)),this.step===`again`&&s<340&&!l.speaking&&(l.wave=!1,this.go(`turn`),this.say(`Некогда. Бетонка к станции - в самом начале трассы.`)),s<150&&s>90&&this.once(`near`,`Дым во всё небо. А я еду прямо в него.`),s<27&&a.on&&(this.past(`turn`)||this.go(`turn`),i.speed(null),o.car={x:11,z:xy(11)+1.7,yaw:Math.PI/2,on:!0,by:r.me},this.carGo(`forest`,`east`))):(s>300&&s<420&&this.once(`wrecks`,`Бросали прямо на ходу. Куда они все ушли?`),!this.past(`arrive`)&&s>sy[0]-60&&!r.has(`pass`)&&this.once(`track`,`Слева просека. Если на посту не пустят, можно обойти лесом.`),!this.past(`arrive`)&&s>838&&s<880&&c<14&&this.t-this.halted>45&&!u.speaking&&(this.halted=this.t,this.talk(1,`halt`,()=>{r.has(`pass`)||this.once(`detour`,`Пропуска нет. Перед постом слева была просека. Можно обойти лесом.`)})),!this.past(`arrive`)&&s>920&&(this.say(`Обошёл. Только бы в городе не остановили.`),this.go(`arrive`)),s>640&&this.once(`sky`,`Небо светлеет. Дым остаётся позади.`),s>1185&&this.past(`arrive`)&&(a.on||!a.inside)&&(i.speed(null),o.car=null,this.carGo(`school`,`gate`)))}woods(e){let t=e.x;t>128&&t<280&&this.once(`red`,`Лес рыжий. Весь. За одни сутки.`),t>178&&t<240&&this.once(`hot`,`Трещит без остановки. Не стоять!`),this.step===`forest`&&t>274&&(this.go(`bus6`),this.say(`Мост. И автобус... Шестой!`)),t>334&&this.once(`wall`,`Забор, вышка, будка. Третий пост.`)}inside(e){let{sound:t}=this.c;this.step===`hall`&&e.x>28.4&&e.y>4.5&&(this.go(`panel`),this.say(`Щит управления. Здесь отец и работал.`)),this.step===`down`&&e.x<3.2&&e.y<0&&(this.go(`mom`),this.say(`Мама!`)),e.y>0&&e.x>-19&&e.x<1&&this.once(`moan`,`Гудит всё. Пол тёплый даже через сапоги.`),Math.hypot(e.x-7,e.z+2)<6.5&&e.y<3&&this.once(`gap`,`Дозиметр орёт. Назад, к стене!`),!this.past(`down`)&&e.y>0&&Math.floor(this.t/17)>this.bells&&(this.bells=Math.floor(this.t/17),t.sfx(`klaxon`,.16,{low:1200}))}bells=0;school(){let{stage:e,sound:t,hud:n}=this.c,r=new g6(e,t,n,`nurse`,`Дежурная`,3.6,.162,2.1,0);this.people.push(r),e.spawn(`sit_man`,-7,.2,-3.4,0),e.spawn(`sit_woman`,3.2,.2,-6.8,Math.PI/2),e.spawn(`sit_woman`,11.75,.16,2.2,-Math.PI/2),e.spawn(`sit_man`,11.75,.16,4.3,-Math.PI/2+.2),this.past(`home`)||(e.spawn(`mycar`,-3.6,0,34.6,-Math.PI/2,[.19,.3,.36]).add(e.spawn(`steer`,.33,.9,.4)),e.colliders.extra.push({min:[-5.7,0,33.8],max:[-1.5,1.4,35.4],soft:!0})),e.things.add(3.6,1.45,2.3,.6,()=>r.speaking||this.past(`end2`)?null:`[E] Спросить про маму`,()=>this.talk(0,`lists`,()=>{this.go(`end2`),this.say(`К станции... Она там. Из-за них, из-за пожарных.`),this.say(`Мам, я возвращаюсь.`),this.after(8,()=>this.c.hud.chapter(`Конец второй главы`,`Мама на станции`)),this.after(20,()=>this.go(`kit`))}),3);let i=(t,r,i,a,o,s)=>e.things.add(t,r,i,a,`[E] Осмотреть: ${o}`,()=>n.cut(s),2.4);i(6.5,1.6,4.1,.7,`списки`,`Автобусы с первого по восьмой. Шестого нет ни в одной строке.`),i(-7,1.2,-3.2,.5,`мужчина`,`Смотрит в одну точку. Лучше не трогать.`),i(3,1.2,-6.8,.5,`женщина`,`Держит в руках ключи от квартиры. Которой больше нет.`),i(8.8,1,6.6,.6,`каталка`,`Йод, бинты, дозиметр. Прибор щёлкает редко. Почти чисто.`)}target(){let e=this.c.stage.id,t=this.c.state,n=this.aim,r=X,i=(e,t,r=1.3)=>n.set(e,my(e,t)+r,t),a={road:[`district`,()=>null],district:[`center`,()=>null],shelter:[`district`,()=>n.set(-5,1.3,-14.9)],breaker:[`cellar`,()=>n.set(41.6,1.45,.6)],through:[`center`,()=>null],center:[`hospital`,()=>null],hospital:[`hospital`,()=>this.c.camera.position.y>4?n.set(.75,4.9,-3.04):n.set(18,1.4,-3)],ward:[`hospital`,()=>n.set(.75,4.92,-3.04)],gather:[`mall`,()=>null],board:[`mall`,()=>n.set(9.7,1.62,6.15)],sleep:[`mall`,()=>n.set(18,.7,3)],garage:[`garages`,()=>n.set(ay.x,1.2,5.6)],parts:[`garages`,()=>t.flag(`battery`)?n.set(26.9,.4,-2.2):n.set(oy.x+.35,1.05,-10.02)],fit:[`garages`,()=>n.set(ay.x,1.1,5.8)],start:[`garages`,()=>n.set(ay.x-.85,1.1,7.35)],drive:[`road`,()=>i(412,r(420)+5.2,1.7)],station:[`road`,()=>i(412,r(420)+5.2,1.7)],bandage:[`road`,()=>t.has(`bandage`)?i(412,r(420)+5.2,1.5):n.set(439.45,1.2,r(420)+20)],post:[`road`,()=>i(880,r(880),1.5)],arrive:[`road`,()=>i(cy,r(cy),1.5)],school:[`school`,()=>n.set(3.6,1.6,2.4)]},o=sb(this,this.step,n),s=o?[o[0],()=>o[1]]:a[this.step];if(!s)return null;if(s[0]===e&&this.step!==`through`)return s[1]();if(e===`district`&&this.step===`district`)return this.c.stage.player.pos.x<4?n.set(-5,1.3,-14.9):n.set(88,1.5,0);if(e===`cellar`&&this.step===`through`)return n.set(61.5,1.6,8.1);let c=new Set([e]),l=mb[e].map(e=>[e.to,e]);for(let e=0;e<l.length;e++){let[t,r]=l[e];if(t===s[0])return r.at?n.set(r.at[0],r.at[1],r.at[2]):n.set((r.box[0]+r.box[2])/2,1.5,(r.box[1]+r.box[3])/2);if(!c.has(t)){c.add(t);for(let e of mb[t])c.has(e.to)||l.push([e.to,r])}}return null}shut(e){let t=e.def.label;return t===`Гермодверь`&&!this.c.state.flag(`breaker`)?`Замок электрический, а тока нет. Щитовая рядом, по левой стороне.`:t===`Ворота КПП`&&!this.past(`open`)?this.past(`gate`)?`Привод на засове. Щиток в будке, на стене.`:`Заперто. Надо осмотреть будку.`:t===`Медпункт`&&!this.past(`down`)?`За дверью вода. Не открыть.`:t===`Старый тоннель`&&!this.past(`out`)?`Сначала мама.`:null}doorLabel(e){return this.shut(e)?`[E] ${e.def.label}`:e.def.label===`Медпункт`&&!e.target?`[E] Крутить штурвал`:void 0}door(e){let t=this.shut(e);return t?(this.c.sound.sfx(`door_locked`,.7),this.c.hud.cut(t),!0):(e.def.label===`Медпункт`&&!e.target&&this.c.sound.sfx(`wheel`,.9),!1)}leak(){return 0}get alarm(){return this.c.stage.id!==`school`&&!(this.c.stage.id===`station`&&this.past(`dawn`))}get evacuated(){return!0}get loudTv(){return!1}},yb=12.2,bb=Math.PI,xb=[`respirator`,`torch`,`food`,`choco`,`water`,`bandage`],Sb={respirator:[`респиратор`,`на обувной полке в прихожей`,[-4.95,.75,.03]],torch:[`фонарик`,`в ящике письменного стола`,[-7.62,.5,4.33]],food:[`еда`,`в холодильнике`,[-1.92,.98,1.62]],choco:[`батончик`,`в кармане куртки в прихожей`,[-2.92,1.1,.12]],water:[`вода`,`на кухонной тумбе`,[-1.98,.95,2.86]],bandage:[`бинты`,`на полке над раковиной, в ванной`,[-8.36,1.6,1.5]]},Cb=[[.05,`Срочный выпуск новостей.`],[1.9,`Сегодня в 9:59 утра на Первомайской АЭС произошла крупная радиационная авария.`],[8.45,`По предварительным данным, в первом энергоблоке зафиксирован тепловой взрыв с последующим возгоранием`],[13.6,`и выбросом радиоактивных веществ в атмосферу.`],[16.4,`Штаб гражданской обороны объявляет немедленную эвакуацию жителей Первомайска.`],[20.85,`Просим всех сохранять спокойствие, плотно закрыть окна...`]],wb=class{c;t=0;timers=[];held=null;sashes=[];fridge;fridgeOpen=0;fridgeTarget=0;sandwich=null;stream;remote;tap=0;line=-1;eaten=0;busy=0;pressed=0;watched=0;said=new Set;balcony={min:[-7.05,yb,5.3],max:[-6.3,14.5,5.45]};constructor(e){this.c=e;let{stage:t}=e;this.fridge=t.spawn(`fridge_door`,-2.135,12.389999999999999,1.315,-bb/2),this.stream=t.spawn(`stream`,-2.02,13.299999999999999,3.96),this.stream.visible=!1,this.remote=t.spawn(`remote`,-5.02,12.799999999999999,2.22,bb/2+.25),this.windows(),this.kitchen(),this.room(),this.curios(),this.bag(),this.restore()}get step(){return this.c.state.data.stage}past(e){let t=h3.indexOf(this.step);return t<0||t>=h3.indexOf(e)}go(e){this.c.state.advance(e)&&(this.t=0,this.timers=[],this.enter(e),this.checkpoint())}get lead(){return!this.c.state.guest}follow(e){this.c.state.data.stage=e,this.t=0,this.timers=[],h3.includes(e)&&this.enter(e)}flagged(e,t){if(e.startsWith(`shut:`)){let n=this.sashes.find(t=>`shut:`+t.key===e);n&&(n.target=t?0:n.wide,this.step===`windows`&&this.countWindows())}e.startsWith(`took:`)&&t&&(this.spots.get(e.slice(5))?.(),this.spots.delete(e.slice(5)),this.countBag())}beds=new Set;makeBeds(){let{party:e,stage:t}=this.c;if(e.on)for(let n of[e.look,...[...e.peers.values()].map(e=>e.look)])n<2||this.beds.has(n)||(this.beds.add(n),n===2?t.spawn(`cot`,-8.75,yb,4.28,0,[.16,.2,.12]):t.spawn(`cot`,-6.1,yb,4.55,-bb/2,[.1,.13,.2]))}spots=new Map;clock=0;later=[];after(e,t){this.timers.push({at:e,run:t})}soon(e,t){this.later.push({at:this.clock+e,run:t})}say(e){this.c.hud.say(e)}once(e,t){this.said.has(e)||(this.said.add(e),this.say(t))}checkpoint(){let{state:e,stage:t}=this.c,n=e.data,r=t.player;!r.seat&&!r.frozen&&(n.pos=[r.pos.x,r.pos.y,r.pos.z],n.yaw=r.yaw,n.pitch=r.pitch),n.map=t.id,e.save()}restore(){let{state:e,tv:t,light:n,stage:r}=this.c,i=e.data;for(let t of this.sashes)t.open=t.target=e.flag(`shut:`+t.key)?0:t.wide,this.pose(t);this.lead&&([`table`,`chair`,`eat`].includes(this.step)&&(i.stage=`sandwich`),this.step===`remote`&&(i.stage=`sofa`),this.step===`urgent`&&(i.stage=`news`)),this.past(`table`)||(this.sandwich=r.spawn(`sandwich0`,-1.9,12.889999999999999,1.6,.5)),t.on=this.past(`news`)&&!this.past(`pack`),t.alarm(this.past(`windows`)?`hold`:null),n.power=+!this.past(`pack`),n.sick=this.past(`pack`)?1:this.past(`windows`)?.35:0,this.enter(this.step)}enter(e){let{hud:t,stage:n,state:r,tv:i,sound:a,light:o}=this.c,s=n.player;switch(e){case`wake`:if(!this.lead){t.quest(`Утро дома`,`Андрей ещё спит`);break}s.place(-8.95,yb,3,bb+.35,.85),s.sit(-9.84,12.959999999999999,2.95,new B(-9.84,12.94,2.85)),s.frozen=!0,t.quest(``),t.fade(0),this.after(0,()=>t.fade(1)),this.after(.3,()=>t.fade(0,4)),this.after(2.4,()=>this.say(`Восемь... Выспался, называется.`)),this.after(5.6,()=>{s.stand(-8.95,yb,3),a.sfx(`sit`,.5)}),this.after(6.6,()=>{s.frozen=!1,this.say(`Мама уже на смене. Надо поесть.`),this.go(`sandwich`)});break;case`sandwich`:t.quest(`Позавтракать`,`Взять бутерброд в холодильнике`);break;case`table`:t.quest(`Позавтракать`,`Положить бутерброд на стол`);break;case`chair`:t.quest(`Позавтракать`,`Сесть на табурет`);break;case`eat`:this.countBites();break;case`sofa`:t.quest(`Посмотреть телевизор`,`Сесть на диван`);break;case`remote`:t.quest(`Посмотреть телевизор`,`Взять пульт с подлокотника`);break;case`button`:t.quest(`Посмотреть телевизор`,`Встать и включить кнопкой`);break;case`news`:i.on=!0,t.quest(`Посмотреть новости`);break;case`urgent`:t.quest(`Срочный выпуск`,`Слушать диктора`),this.line=-1,i.onUrgent=()=>{this.step===`urgent`&&this.go(`windows`)},i.alarm(`urgent`);break;case`windows`:this.countWindows(),this.after(.8,()=>this.once(`lie`,`Девять пятьдесят девять? Дым был раньше...`));break;case`lock`:t.quest(`Закрыться в квартире`,`Защёлкнуть входную дверь`);break;case`quiet`:t.quest(`Ждать указаний`,`Осмотреться в квартире`),this.after(5,()=>this.say(`Тихо-то как.`)),this.after(34,()=>this.say(`Ни звука. Будто весь дом вымер.`)),this.after(78,()=>{a.sfx(`stomp`,1,{low:1500,pan:.3}),s.trauma=Math.max(s.trauma,.3)}),this.after(81,()=>{s.trauma=.3,this.say(`Что там, в подъезде? Бегут... Все бегут.`)}),this.after(89,()=>{this.say(`Надо позвонить маме.`),this.go(`phone`)});break;case`phone`:t.quest(`Связаться с мамой`,`Позвонить по домашнему телефону`);break;case`note`:t.quest(`Связаться с мамой`,`Посмотреть на столе в комнате`);break;case`decay`:t.quest(`Найти маму`,`Она в центре города`),this.after(6,()=>a.sfx(`pipe`,.9,{pan:.4})),this.after(9,()=>this.say(`Вода ушла. Напора совсем нет.`)),this.after(14,()=>{o.flickerFor(1.4),a.sfx(`fuse`,.25)}),this.after(18,()=>{o.flickerFor(3.2),a.sfx(`rumble`,.9,{low:900}),s.trauma=.25}),this.after(21,()=>this.say(`Что это гудит? С той стороны, от станции...`)),this.after(28,()=>{n.plant?.explode(),o.flash=1.25}),this.after(30.4,()=>{s.trauma=1,a.sfx(`boom`,1),o.flickerFor(.7),n.dust=1}),this.after(31.1,()=>{o.power=0,i.on=!1,i.hush(),a.sfx(`fuse`,.9)}),this.after(34,()=>this.say(`Второй взрыв. Здесь оставаться нельзя.`)),this.after(37,()=>this.go(`pack`));break;case`pack`:this.countBag(),this.after(1,()=>{r.has(`backpack`)||this.say(`Рюкзак в прихожей. Взять самое нужное и уходить.`)});break;case`mask`:t.quest(`Выйти из дома`,`Надеть респиратор: Tab и щелчок по нему`);break;case`leave`:t.quest(`Выйти из дома`,`Спуститься во двор`);break;case`road`:t.quest(`Добраться до центра`,`Выйти со двора на дорогу`)}}update(e){let{state:t,hud:n,stage:r,tv:i,light:a,camera:o,sound:s}=this.c,c=r.player,l=t.data.time;this.t+=e,this.clock+=e,this.makeBeds();for(let e of this.later.filter(e=>e.at<=this.clock))this.later.splice(this.later.indexOf(e),1),e.run();for(let e of this.timers.filter(e=>e.at<=this.t))this.timers.includes(e)&&(this.timers.splice(this.timers.indexOf(e),1),e.run());r.plant&&(r.plant.smoke=gn.clamp((l-586)/20,0,1));let u=this.past(`pack`)?1:this.past(`windows`)?.35:0;if(a.sick+=(u-a.sick)*(1-Math.exp(-e*.06)),l>591&&!this.past(`urgent`)&&!n.talking&&!this.said.has(`smoke`)){let e=o.getWorldDirection(new B);o.position.z>3.2&&o.position.y>5&&e.z>.6&&e.x<-.15&&this.once(`smoke`,`Что-то горит... Дым? Это же над станцией.`)}if(this.step===`wake`&&this.lead&&this.t>5.2){let t=1-Math.exp(-e*3.2);c.pitch+=(-.04-c.pitch)*t,c.yaw+=(bb*1.28-c.yaw)*t}if(this.step===`sofa`&&c.seat&&this.lead&&this.go(`remote`),this.step===`news`&&i.on&&(this.watched+=e),this.step===`news`&&l>=601&&(i.on?(i.aired>=2||this.watched>75)&&this.go(`urgent`):this.once(`noise`,`На улице шумно. Включить бы новости.`)),this.step===`button`&&l>=605&&this.once(`noise`,`На улице шумно. Включить бы новости.`),this.step===`urgent`&&i.urgentAt>=0){let e=Cb.findLastIndex(([e])=>e<=i.urgentAt);e>this.line&&(this.line=e,n.cut(Cb[e][1],`Диктор`,(Cb[e+1]?.[0]??25)-Cb[e][0]-.1))}this.step===`mask`&&t.data.mask&&this.lead&&this.go(`leave`),this.step===`leave`&&c.pos.y<.6&&c.pos.z>6&&(this.say(`Никого. Все уже уехали.`),this.go(`road`));for(let t of this.sashes)if(t.open!==t.target){let n=t.target-t.open,r=e*1.7;t.open=Math.abs(n)<=r?t.target:t.open+Math.sign(n)*r,this.pose(t)}this.fridgeOpen+=(this.fridgeTarget-this.fridgeOpen)*(1-Math.exp(-e*5)),this.fridge.rotation.y=-bb/2-this.fridgeOpen*1.75,Q.uGlow.value.set(-1.99,13.299999999999999,1.6,this.fridgeOpen*.42*Q.uPower.value),this.tap>0&&(this.tap-=e,this.stream.visible=this.tap>0,s.layer(`water`,this.tap>0?.32:0,9e3,.15))}late(e){if(!this.held)return;let t=this.held;t.group.quaternion.copy(e.quaternion).multiply(t.rot),t.group.position.copy(t.at).applyQuaternion(e.quaternion).add(e.position)}target(){let e=(e,t,n)=>this.aim.set(e,yb+t,n),t=this.c.camera.position;switch(this.step){case`sandwich`:return e(-2.1,.95,1.6);case`table`:return e(-4.05,.85,3.75);case`chair`:return e(-3.45,.5,3.6);case`sofa`:return e(-5.1,.6,3.35);case`button`:return e(-7,.83,3.66);case`windows`:{let n=this.sashes.filter(e=>e.target!==0).sort((e,n)=>e.group.position.distanceTo(t)-n.group.position.distanceTo(t))[0];return n?e(n.group.position.x+n.sign*.3,1.3,5.2):null}case`lock`:return this.exitDoor();case`phone`:return e(-4.51,.8,.02);case`note`:return e(-7.95,.8,4.32);case`pack`:{if(!this.c.state.has(`backpack`))return e(-2.2,.3,0);let t=xb.find(e=>!this.c.state.flag(`took:`+e));return t?e(...Sb[t][2]):null}case`leave`:return t.y>2.6?t.x<-1.6?this.exitDoor():this.aim.set(0,1.2,5.4):this.aim.set(0,1.4,9);case`road`:return this.aim.set(44.8,1.5,12)}return null}aim=new B;exitDoor(){let e=this.c.stage.doors.list.find(e=>e.def.label===`Квартира 53`);return e?e.center(this.aim):null}atHome(){let e=this.c.camera.position;return e.x<-1.6&&e.x>-10.6&&e.z<6.7&&Math.abs(e.y-yb-1.4)<1.4}leak(){if(!this.atHome())return 0;let e=this.c.camera.position;return Math.min(1,this.sashes.reduce((t,n)=>t+n.open/n.wide*Math.max(.12,1-Math.hypot(n.group.position.x-e.x,n.group.position.z-e.z)/6),0))}get alarm(){return this.past(`windows`)}get evacuated(){return this.past(`phone`)}get loudTv(){return this.step===`urgent`&&this.atHome()}hold(e,t=[0,0,0],n=[0,0,0]){this.held&&this.held.group!==e&&this.c.stage.scene.remove(this.held.group),this.held=e&&{group:e,at:new B(...t),rot:new _n().setFromEuler(new Sr(...n))}}drop(){let e=this.held.group;return this.held=null,e}windows(){let e=(e,t,n,r,i,a,o,s)=>{let c=this.c.stage.shape(e=>{let t=a>0?0:-n,r=a>0?n:0,s=.055,c={tint:[.69,.67,.6]},l=o?.72:s;e.trim(`paint`,t,0,-.025,t+s,i,.025,c),e.trim(`paint`,r-s,0,-.025,r,i,.025,c),e.trim(`paint`,t,0,-.025,r,s,.025,c),e.trim(`paint`,t,i-s,-.025,r,i,.025,c),o&&e.trim(`paint`,t+s,s,-.018,r-s,.72,.018,c),e.quad(`glass`,[[t+s,l,.002],[r-s,l,.002],[r-s,i-s,.002],[t+s,i-s,.002]]);let u=a>0?r-s/2:t+s/2,d=o?1:i*.42;e.trim(`steel`,u-.012,d-.06,-.034,u+.012,d+.06,-.024),e.trim(`steel`,u-.009,d-.012,-.06,u+.009,d+.012,-.03),e.trim(`steel`,u-.009,d-.012,-.066,u+.009,d+.1,-.052)});c.position.set(t,r,5.365);let l={group:c,open:s,target:s,wide:s,sign:a,key:e};this.sashes.push(l),this.c.stage.things.add(t+a*n*.5,r+(o?1.1:.62),5.15,.42,()=>l.target===0?this.past(`lock`)?null:`[E] Приоткрыть`:this.c.camera.position.z>5.25?`Сначала зайти в комнату`:o?`[E] Закрыть балкон`:`[E] Закрыть окно`,()=>this.turn(l),2.4)};e(`kitchen`,-2.41,.56,13.11,1.33,-1,!1,.62),e(`bedroom`,-8.41,.56,13.11,1.33,-1,!1,.62),e(`balcony`,-7.045,.74,12.33,2.11,1,!0,1.3)}pose(e){e.group.rotation.y=e.sign*e.open,e.key===`balcony`&&(this.c.stage.colliders.extra=e.open<.15?[this.balcony]:[])}turn(e){let{sound:t,state:n}=this.c;if(e.target!==0){if(this.c.camera.position.z>5.25)return;e.target=0,t.sfx(`window`,.9)}else e.target=e.wide,t.sfx(`window`,.5,{rate:1.12});n.set(`shut:`+e.key,+(e.target===0)),this.step===`windows`&&this.countWindows()}countWindows(){let e=this.sashes.filter(e=>e.target===0).length;e===this.sashes.length?(this.say(`Теперь дверь.`),this.go(`lock`)):(this.c.hud.quest(`Плотно закрыть окна`,`Кухня, комната и балкон: ${e} из ${this.sashes.length}`),e===1&&this.once(`plant`,`Вот она, станция... Горит.`))}kitchen(){let{stage:e,sound:t,state:n,camera:r}=this.c,i=e.things,a=e.player;i.add(-2.2,13.149999999999999,1.6,.42,()=>this.fridgeTarget?null:`[E] Открыть холодильник`,()=>{this.fridgeTarget=1,t.sfx(`fridge`,.6)}),i.add(-2.75,13.149999999999999,1.25,.3,()=>this.fridgeTarget?`[E] Закрыть холодильник`:null,()=>{this.fridgeTarget=0,t.sfx(`fridge`,.6,{rate:.86})}),i.add(-1.95,12.91,1.6,.2,()=>this.fridgeTarget&&this.step===`sandwich`&&this.lead?`[E] Взять бутерброд`:null,()=>{t.sfx(`pickup`,.5),this.hold(this.sandwich,[.13,-.13,-.34],[.35,.4,0]),this.go(`table`)}),i.add(-4.05,12.979999999999999,3.75,.42,()=>this.step===`table`&&this.lead?`[E] Положить на стол`:null,()=>{let e=this.drop();e.position.set(-4.12,12.953999999999999,3.77),e.rotation.set(0,.5,0),t.sfx(`step_tile`,.25,{slice:[0,.3],rate:1.7}),this.go(`chair`)}),i.add(-3.45,12.649999999999999,3.6,.4,()=>this.step===`chair`&&this.lead?`[E] Сесть`:null,()=>{a.sit(-3.44,13.36,3.62,r.position),a.yaw=bb/2,a.pitch=-.55,t.sfx(`sit`,.5),this.go(`eat`)}),i.add(-4.05,12.979999999999999,3.75,.5,()=>this.step===`eat`&&a.seat&&this.eaten<4?`[E] ${this.eaten?`Откусить ещё`:`Взять и откусить`}`:null,()=>this.bite()),i.add(-2,13.2,3.96,.26,()=>this.tap>0?null:`[E] Попить из крана`,()=>{this.c.light.power===0||this.step===`decay`&&this.t>5?(t.sfx(`pipe`,.5),this.say(`Сухо. Воды больше нет.`)):(this.tap=2.8,t.sfx(`drink`,.5),n.data.drink=Math.min(100,n.data.drink+25))})}countBites(){this.c.hud.quest(`Позавтракать`,`Съесть бутерброд: ${this.eaten} из 4`)}bite(){let{stage:e,sound:t,state:n}=this.c,r=e.player;this.t<this.busy||(this.busy=this.t+1.4,this.eaten++,t.sfx(`bite`,.75,{rate:.95+Math.random()*.1}),n.data.food=Math.min(100,n.data.food+10),this.sandwich&&e.scene.remove(this.sandwich),this.countBites(),this.eaten<4?(this.sandwich=e.spawn(`sandwich`+this.eaten,0,0,0),this.hold(this.sandwich,[.07,-.12,-.3],[.55,-.5,.1])):(this.hold(null),this.sandwich=null,this.soon(1.3,()=>{r.stand(-3,yb,3.6),t.sfx(`sit`,.4),this.say(`Вот теперь можно жить. Что там по телевизору?`),this.go(`sofa`)})))}room(){let{stage:e,sound:t,tv:n,camera:r,hud:i}=this.c,a=e.things,o=e.player;a.add(-5.1,12.7,3.35,.62,()=>!o.seat&&this.past(`sofa`)&&(this.lead||this.step!==`sofa`)&&!this.past(`windows`)?`[E] Сесть на диван`:null,()=>{o.sit(-5.16,13.299999999999999,3.45,r.position),o.yaw=bb/2,o.pitch=-.12,t.sfx(`sit`,.7)}),a.add(-5.02,12.819999999999999,2.22,.3,()=>this.step===`remote`&&this.lead&&!this.held?`[E] Взять пульт`:null,()=>{t.sfx(`pickup`,.5),this.hold(this.remote,[.12,-.13,-.33],[.5,.12,0]),o.yaw=bb/2,o.pitch=-.1,this.pressed=0,i.quest(`Посмотреть телевизор`,`Включить пультом`)}),a.add(-7,13.03,3.66,.9,()=>this.step===`remote`&&this.held?`[E] Нажать кнопку на пульте`:null,()=>{t.sfx(`click`,.8),this.pressed++,this.pressed===2&&this.say(`Не включается.`),this.pressed<3||(this.go(`button`),this.hold(this.remote,[.02,-.06,-.27],[bb-.6,.2,0]),i.cut(`Так батареек нет. Придётся вставать.`),this.after(2.8,()=>{if(this.held?.group!==this.remote)return;let e=this.drop();e.position.set(-5.02,12.799999999999999,2.22),e.rotation.set(0,bb/2+.25,0)}))},3),a.add(-7,13.03,3.66,.42,()=>o.seat||!this.past(`button`)||this.past(`urgent`)?null:this.step===`button`?`[E] Включить телевизор кнопкой`:`[E] ${n.on?`Выключить`:`Включить`} телевизор`,()=>{t.sfx(`tv_button`,.7),this.step===`button`?(n.on=!0,this.go(`news`)):n.toggle()},2.3);let s=()=>{o.frozen=!0,t.sfx(`phone_dead`,.8),this.soon(2.1,()=>t.sfx(`phone_busy`,.5)),this.soon(4.6,()=>this.say(`Гудков нет. Сеть перегружена.`)),this.soon(5.2,()=>{o.frozen=!1,this.step===`phone`&&(this.say(`Может, она записку оставила? Посмотрю у себя на столе.`),this.go(`note`))})};for(let[e,t,n]of[[-7.1,.64,3.2],[-4.51,.75,.02]])a.add(e,yb+t,n,.2,()=>o.frozen||o.seat?null:this.past(`phone`)?`[E] Позвонить маме`:`[E] Телефон`,()=>{this.past(`windows`)?this.past(`phone`)?this.step===`decay`?i.cut(`Тишина в трубке.`):s():i.cut(`Сначала закрыться, потом звонить.`):i.cut(`Звонить некому: мама на смене.`)});let c=this.c.party.on?`note_mom2`:`note_mom`,l=e.paper(c);l.position.set(-7.95,12.956,4.32),l.rotation.set(-bb/2,0,-bb/2+.2),a.add(-7.95,12.959999999999999,4.32,.2,()=>o.frozen?null:`[E] Прочитать записку`,()=>{o.frozen=!0,l.visible=!1,t.sfx(`paper`,.7),this.hold(e.paper(c),[0,-.015,-.3],[-.08,0,.03]),i.cut(`«Уехала в центр на смену, вернусь к вечеру».`),this.soon(5,()=>{this.hold(null),l.visible=!0,o.frozen=!1,this.step===`note`&&(this.say(`Ждать нельзя. Больница в самом центре... Я сам за ней пойду.`),this.go(`decay`))})})}curios(){let e=(e,t,n,r,i,a,o=a)=>{this.c.stage.things.add(e,yb+t,n,r,()=>this.c.stage.player.seat?null:`[E] Осмотреть: ${i}`,()=>this.c.hud.cut(this.past(`quiet`)?o:a),1.9)};e(-10.3,1.7,3.4,.45,`ковёр`,`Бабушкин ковёр. В детстве я засыпал и водил пальцем по узору.`,`Пыль сядет на всё. И на бабушкин ковёр тоже.`),e(-8.9,1.6,2.2,.5,`шкаф`,`Мамины платья и отцовский китель. Отец двадцать лет проработал на станции.`,`Отец говорил: реактор не взрывается. Не может.`),e(-5,1.5,1.6,.45,`сервант`,`Хрусталь на праздники. Праздников давно не было.`,`Если уедем, всё это останется здесь.`),e(-9.84,.5,3,.45,`кровать`,`Ещё бы часок поспать.`,`Утром самой большой бедой было, что не выспался.`),e(-3.3,1.35,0,.26,`куртки`,`Отцовская кожанка так и висит.`,`Отцовская кожанка. Он бы знал, что делать.`),e(-9.99,.6,.74,.5,`ванна`,`Горячей нет до двадцать пятого. Объявление же висело.`,`Надо было сразу набрать полную ванну воды.`),e(-5.15,1.05,5,.2,`цветок`,`Мамина герань. Полить бы.`,`Мамина герань. Держись, подруга.`),e(-7.66,1,4.55,.15,`книги`,`Справочник по электротехнике и «Гражданская оборона», девятый класс.`,`«Гражданская оборона»: закрыть окна, запастись водой, ждать указаний.`),e(-4.75,1.45,-.1,.22,`зеркало в прихожей`,`Побриться бы.`,`Бледный какой. Это от страха. Просто от страха.`)}bag(){let{stage:e,state:t,sound:n,hud:r}=this.c,i=(i,a,o,s,c,l,u,d,f=.2)=>{if(t.has(i)&&!t.guest||t.flag(`took:`+i))return;let p=a?e.spawn(a,o,yb+s,c,l):null,m=e.things.add(o,yb+s+.06,c,f,()=>i===`food`&&!this.fridgeTarget?null:this.past(`pack`)?`[E] Взять: ${u}`:d?`[E] Осмотреть: ${u}`:null,()=>{if(!this.past(`pack`)){r.cut(d);return}if(i!==`backpack`&&!t.has(`backpack`)){r.cut(`Сначала рюкзак, он в прихожей.`);return}let e=i===`water`?3:i===`bandage`?2:1;t.give(i,e),this.c.party.tell({t:`gift`,i,n:e}),t.set(`took:`+i),this.spots.get(i)?.(),this.spots.delete(i),n.sfx(i===`backpack`?`zip`:`pickup`,.6),r.notice(i===`backpack`?`Рюкзак открывается на Tab`:`В рюкзаке: `+u),i===`torch`&&this.say(`Работает. Хоть что-то с батарейками.`),this.countBag(),this.checkpoint()});this.spots.set(i,()=>{p&&e.scene.remove(p),e.things.remove(m)})};i(`backpack`,`backpack`,-2.2,0,0,.15,`рюкзак`,`Отцовский рюкзак. Ходили с ним на Синее озеро.`,.34),i(`respirator`,`respirator`,-4.95,.694,.03,.3,`респиратор`,`Отцовский респиратор, ещё со станции. Мама всё хочет выбросить.`),i(`torch`,null,-7.62,.45,4.33,0,`фонарик из ящика стола`,``,.26),i(`food`,`food`,-1.92,.925,1.62,1.2,`колбаса и сыр`,``),i(`choco`,null,-2.92,1.05,.12,0,`батончик из кармана куртки`,``,.26),i(`water`,`water`,-1.98,.865,2.86,0,`вода, 1 литр`,``),i(`bandage`,`bandage`,-8.36,1.566,1.555,bb,`бинты`,`Бинты из аптечки. Хоть что-то лежит на месте.`)}countBag(){if(this.step!==`pack`)return;let{state:e,hud:t}=this.c,n=xb.filter(t=>!e.flag(`took:`+t));if(!e.has(`backpack`)){t.quest(`Собрать рюкзак`,`Взять рюкзак в прихожей`);return}if(!n.length){this.say(`Всё. Теперь респиратор на лицо и вниз.`),this.go(`mask`);return}let[r,i]=Sb[n[0]];t.quest(`Собрать рюкзак`,`${r[0].toUpperCase()+r.slice(1)}: ${i}. Осталось найти: ${n.length}`)}doorLabel(e){if(!(e.def.label!==`Квартира 53`||this.past(`leave`)))return this.step===`lock`?`[E] Защёлкнуть замок`:this.past(`lock`)?`Квартира 53 · Заперто`:`[E] Выйти на площадку`}door(e){if(e.def.label!==`Квартира 53`||this.past(`leave`))return!1;let{sound:t,hud:n}=this.c,r=this.step;return r===`lock`?(t.sfx(`latch`,.9),this.go(`quiet`),!0):(n.cut(r===`mask`?`Без респиратора нельзя.`:r===`pack`||r===`decay`?`Сначала собраться.`:this.past(`lock`)?`Сказали сидеть дома.`:this.past(`windows`)?`Сначала окна!`:`Куда я в тапках.`),t.sfx(`door_locked`,.4),!0)}};function Tb(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function Eb(e,t,n,r,i){let a=e.getImageData(0,0,t,n),o=m1(i);for(let e=0;e<a.data.length;e+=4){let t=(o()-.5)*r;for(let n=0;n<3;n++)a.data[e+n]+=t}e.putImageData(a,0,0)}function e8(){let[e,t]=Tb(512,512),n=m1(17);t.fillStyle=`#cfc6ae`,t.fillRect(0,0,512,512),t.fillStyle=`rgba(118,62,48,.34)`;for(let e=0;e<8;e++)t.fillRect(e*64,0,32,512),t.fillRect(0,e*64,512,32);for(let e=0;e<4;e++)for(let n=0;n<4;n++){let r=80+e*128,i=80+n*128;for(let n=0;n<5;n++){let a=n*1.257+e;t.fillStyle=`#5c6a48`,t.beginPath(),t.ellipse((r+Math.cos(a)*13)%512,(i+Math.sin(a)*13)%512,8,3,a,0,7),t.fill(),t.fillStyle=n%2?`#8c4a3c`:`#a5713c`,t.beginPath(),t.arc((r+Math.cos(a+.6)*9)%512,(i+Math.sin(a+.6)*9)%512,4.5,0,7),t.fill()}}for(let e=0;e<60;e++)t.fillStyle=`rgba(90,70,45,${n()*.09})`,t.beginPath(),t.arc(n()*512,n()*512,6+n()*40,0,7),t.fill();return Eb(t,512,512,16,2),e}function t8(){let[e,t]=Tb(256,256),n=m1(41);t.fillStyle=`#8f734f`,t.fillRect(0,0,256,256);for(let e=0;e<256;e+=3)t.fillStyle=`rgba(60,42,22,${n()*.12})`,t.fillRect(0,e,256,1);for(let e=0;e<24;e++)t.fillStyle=`rgba(52,38,22,${n()*.1})`,t.beginPath(),t.arc(n()*256,n()*256,10+n()*40,0,7),t.fill();return Eb(t,256,256,18,4),e}function n8(){let[e,t]=Tb(512,112),n=m1(6);t.fillStyle=`#d6d5cc`,t.fillRect(0,0,512,112),t.strokeStyle=`#1a1a1a`,t.lineWidth=5,t.strokeRect(6,6,500,100),t.beginPath(),t.moveTo(390,6),t.lineTo(390,106),t.stroke(),t.fillStyle=`#1a1a1a`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`700 84px Bahnschrift, Arial`,t.fillText(`к417мн`,198,60,350),t.font=`700 60px Bahnschrift, Arial`,t.fillText(`59`,448,48);for(let e=0;e<90;e++)t.fillStyle=`rgba(70,58,44,${n()*.2})`,t.beginPath(),t.arc(n()*512,112-n()*n()*112,4+n()*26,0,7),t.fill();return e}function r8(){let[e,t]=Tb(512,512),n=m1(31);t.strokeStyle=`#4b433b`,t.lineCap=`round`,t.beginPath(),t.lineWidth=15,t.moveTo(256,512),t.lineTo(262,256),t.stroke();for(let e=0;e<9;e++){let n=-Math.PI/2+(e-4)*.27;t.lineWidth=5,t.beginPath(),t.moveTo(256,512*(.82-e%3*.1)),t.lineTo(256+Math.cos(n)*190,317.44+Math.sin(n)*210),t.stroke()}for(let e=0;e<5200;e++){let e=n()*6.283,r=Math.sqrt(n()),i=256+Math.cos(e)*r*205*(.86+.14*Math.sin(e*5)),a=204.8+Math.sin(e)*r*200*(.9+.1*Math.cos(e*7)),o=.55+.45*(1-(a-10.24)/399.36)+(n()-.5)*.25;Math.sin(i*.05+2)*Math.sin(a*.06)>.72||a>409.6||(t.fillStyle=`rgb(${108*o|0},${134*o|0},${58*o|0})`,t.beginPath(),t.ellipse(i,a,4+n()*5,3+n()*4,n()*3,0,7),t.fill())}return e}function i8(e){let[t,n]=Tb(512,512),r=m1(e?47:43),[i,a,o]=e?[148,80,36]:[66,88,46];n.strokeStyle=e?`#5a4034`:`#6a4c3c`,n.lineWidth=12,n.beginPath(),n.moveTo(256,512),n.lineTo(259,30),n.stroke();for(let t=0;t<13;t++){let s=34+t*25,c=34+t*15;for(let l of[-1,1])for(let u=0;u<(e?120:190);u++){let e=r(),u=256+l*e*c*(.8+.3*r()),d=.55+.5*(1-t/14)+(r()-.5)*.3,f=s+e*13+(r()-.5)*20*(1.15-e);n.strokeStyle=`rgb(${i*d|0},${a*d|0},${o*d|0})`,n.lineWidth=2.6,n.beginPath(),n.moveTo(u,f),n.lineTo(u+l*(6+r()*12),f+(r()-.35)*13),n.stroke()}}return t}function a8(e,t){let n=[],r=[],i=[];e.forEach((e,t)=>{let a=s1[e.sign];if(!a)throw Error(`Нет надписи `+e.sign);let o=m1(t*31+7),s=(e.s??1)*(a.paper?1.25:1),c=a.w*s,l=a.h*s,u=a.paper?8:1,d=a.paper?10:1,f=n.length/3,p=[o(),o(),o(),o()].map(e=>.004+e*e*.03),m=o()*6,h=Math.cos(e.yaw),g=Math.sin(e.yaw),_=Math.cos(e.roll??0),v=Math.sin(e.roll??0);for(let t=0;t<=d;t++)for(let o=0;o<=u;o++){let s=o/u,y=t/d,b=0;if(a.paper){let e=(e,t,n)=>n*Math.max(0,1-Math.hypot(e,t)/.5)**2;b=.002+e(s,y,p[0])+e(1-s,y,p[1])+.3*e(s,1-y,p[2])+.3*e(1-s,1-y,p[3])+.0016*(1+Math.sin(s*7+m)*Math.sin(y*5+m))}let x=(s-.5)*c,S=(y-.5)*l,C=x*_-S*v,w=x*v+S*_;if(n.push(e.pos[0]+C*h+b*g,e.pos[1]+w,e.pos[2]-C*g+b*h),r.push(a.u[0]+(a.u[2]-a.u[0])*s,a.u[1]+(a.u[3]-a.u[1])*y),o<u&&t<d){let e=f+t*(u+1)+o;i.push(e,e+1,e+u+2,e,e+u+2,e+u+1)}}});let a=new xo;return a.setAttribute(`position`,new co(n,3)),a.setAttribute(`uv`,new co(r,2)),a.setAttribute(`color`,new ao(new Float32Array(n.length).fill(1),3)),a.setIndex(i),a.computeVertexNormals(),new vs(a,t)}var o8=new Uint8Array,s8={min:[0,0,0],cell:1,size:[0,0,0]};function c8(e,n){let r=new Uint8Array(n),i=[],a=0,s=e.volumes.map((e,n)=>{let s=e.size[0]*e.size[1]*e.size[2],c=r.subarray(a,a+s*8);if(c.length!==s*8)throw Error(`Свет не подходит к карте: запустите npm run bake`);i[n]=c,a+=s*8;let l=n=>{let r=new dr(c.subarray(n,n+s*4),e.size[0],e.size[1],e.size[2]);return r.format=w,r.minFilter=r.magFilter=o,r.wrapS=r.wrapT=r.wrapR=t,r.unpackAlignment=1,r.needsUpdate=!0,r};return[l(0),l(s*4)]}),c=new sr(0,.4,0,.9);if(e.open){let t=+(e.volumes[1].size[0]>2),n=e.volumes[t],r=e.open.map((e,t)=>Math.floor((e-n.min[t])/n.cell)),a=((r[2]*n.size[1]+r[1])*n.size[0]+r[0])*4,o=i[t];c.set(o[a]/127.5-1,o[a+1]/127.5-1,o[a+2]/127.5-1,(o[a+3]/255)**2*s4)}return{map:e,raw:i[0],tex:s,open:c}}function l8(e){e.map.volumes.forEach((t,n)=>{let[r,i]=n?[Q.uSkyYard,Q.uLampYard]:[Q.uSkyVol,Q.uLampVol];[r.value,i.value]=e.tex[n],(n?Q.uYardMin:Q.uVolMin).value.set(...t.min),(n?Q.uYardSize:Q.uVolSize).value.set(...t.size).multiplyScalar(t.cell)}),o8=e.raw,s8=e.map.volumes[0],Q.uOpen.value.copy(e.open)}function u8(e){let t=[e.x,e.y,e.z].map((e,t)=>Math.floor((e-s8.min[t])/s8.cell));if(t.some((e,t)=>e<0||e>=s8.size[t]))return 1;let n=((t[2]*s8.size[1]+t[1])*s8.size[0]+t[0])*4;return Math.min(1,(o8[n+3]/255)**2*s4/Q.uOpen.value.w)}var d8=`
#include <common>
varying vec3 vWPos; varying vec3 vWNor;
uniform float uPower; uniform vec4 uTorch, uGlow; uniform float uTime, uMute, uStain, uDry, uDirt; uniform sampler2D uTurfMap, uNoise, uTv; uniform samplerCube uSkyCube; uniform float uTvMode; uniform vec4 uTvPos; uniform vec3 uTvGlow;
${u4}
${d4}
${f4}
vec4 gSky, gLamp; float gStreet, gVis, gTurf = 0.0, gWet = 0.0, gPool = 0.0;
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash21(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
#define vnoise(p) texture2D(uNoise, (p) / 32.0).a
#define fbm(p) texture2D(uNoise, (p) / 32.0).r`;function f8(){let t=m1(5),n=[32,64,128].map(e=>({n:e,v:Float32Array.from({length:e*e},t)})),r=({n:e,v:t},n,r)=>{let i=n/512*e,a=r/512*e,o=Math.floor(i),s=Math.floor(a),c=i-o,l=a-s,u=c*c*(3-2*c),d=l*l*(3-2*l),f=(n,r)=>t[r%e*e+n%e];return(f(o,s)*(1-u)+f(o+1,s)*u)*(1-d)+(f(o,s+1)*(1-u)+f(o+1,s+1)*u)*d},i=new Float32Array(262144),a=new Float32Array(262144),s=new Uint8Array(1048576);for(let e=0;e<512;e++)for(let t=0;t<512;t++){let o=a[e*512+t]=r(n[0],t,e);i[e*512+t]=o*.5+r(n[1],t,e)*.3+r(n[2],t,e)*.2}for(let e=0;e<512;e++)for(let t=0;t<512;t++){let n=(e*512+t)*4,r=(e,t)=>i[(t+512)%512*512+(e+512)%512];s[n]=i[e*512+t]*255,s[n+3]=a[e*512+t]*255,s[n+1]=127.5+(r(t+1,e)-r(t-1,e))*500,s[n+2]=127.5+(r(t,e+1)-r(t,e-1))*500}let l=new xs(s,512,512);return l.wrapS=l.wrapT=e,l.magFilter=o,l.minFilter=c,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}var p8=`
{
  vec3 gn = normalize(vWNor) * (gl_FrontFacing ? 1.0 : -1.0);
  sampleLight(vWPos + gn * 0.25, gSky, gLamp, gStreet);
  gVis = clamp(gSky.w / uOpen.w, 0.0, 1.0);
  GROUND_LOOK
}`,m8=`
if (uStain > 0.5) { float u = vWPos.x + vWPos.z;
  float st = vnoise(vec2(u * 2.3, vWPos.y * 0.13)) * 0.6 + vnoise(vec2(u * 7.0, vWPos.y * 0.35)) * 0.4;
  diffuseColor.rgb *= mix(0.62, 1.06, smoothstep(0.15, 0.72, st));
  diffuseColor.rgb *= mix(vec3(0.5, 0.48, 0.44), vec3(1.0), smoothstep(0.0, 1.3, vWPos.y + st * 0.7)); }`,h8=`
#include <aomap_fragment>
{
  float volAo = texelRoughness.r; // затенение лежит в том же файле, что и шероховатость: одна выборка вместо трёх
  vec3 wn = inverseTransformDirection(normal, viewMatrix);
  vec3 wv = normalize(vWPos - cameraPosition), wr = reflect(wv, wn);
  vec3 lampC = mix(uLampLight, uStreetLight, gStreet);
  vec3 bounced = dot(uSkyLight, vec3(0.3, 0.6, 0.1)) * vec3(1.05, 1.0, 0.92);
  vec3 skyC = mix(bounced, uSkyLight, smoothstep(0.05, 0.6, gVis));
  vec3 amb = skyC * (gSky.w * shLobe(gSky.xyz, wn) + mix(0.034, 0.012, uPower)) + lampC * gLamp.w * shLobe(gLamp.xyz, wn);
  // Отсвет телевизора в пределах его комнаты
  if (uTvPos.w > 0.0 && vWPos.x > -7.5 && vWPos.x < -4.5 && vWPos.z > 1.2 && vWPos.z < 5.3 && abs(vWPos.y - uTvPos.y) < 2.0) {
    vec3 tl = uTvPos.xyz - vWPos; float td = length(tl); tl /= td;
    amb += uTvGlow * uTvPos.w * (0.25 + 0.75 * max(0.0, dot(wn, tl))) * smoothstep(-0.1, 0.5, -tl.x) / (0.5 + td * td);
  }
  if (uGlow.w > 0.0) {
    vec3 gl = uGlow.xyz - vWPos; float gd = length(gl);
    amb += vec3(1.0, 0.93, 0.78) * uGlow.w * smoothstep(1.3, 0.1, gd) * (0.35 + 0.65 * max(0.0, dot(wn, gl / gd))) / (0.25 + gd * gd * 3.0);
  }
  if (uTorch.w > 0.0) { // фонарик: светит из глаз, поэтому теней от него не видно
    vec3 tl = vWPos - cameraPosition; float td = length(tl); tl /= td;
    float c = dot(tl, uTorch.xyz), spot = smoothstep(0.87, 0.965, c) * (0.7 + 0.3 * smoothstep(0.975, 0.99, c)) + 0.06 * smoothstep(0.5, 0.9, c);
    amb += vec3(1.0, 0.87, 0.66) * uTorch.w * spot * (0.25 + 0.75 * max(0.0, dot(wn, -tl))) / (0.7 + td * td * 0.09);
  }
  // Солнце: тень из общей карты, в глубине помещений не считается
  float nl = dot(wn, uSunDir), sunS = 0.0;
  if (nl > 0.0 && gSky.w > 0.012 && uSunCol.g > 0.001) {
    vec3 gn = normalize(vWNor) * (gl_FrontFacing ? 1.0 : -1.0); float tilt = 1.0 - clamp(dot(gn, uSunDir), 0.0, 1.0);
    vec4 q = uSunMat * vec4(vWPos + gn * uSunTexel * (1.2 + 2.6 * tilt), 1.0);
    if (min(q.x, q.y) > 0.0 && max(q.x, q.y) < 1.0) {
      vec2 px = vec2(1.0 / 4096.0); float z = q.z - 0.00012;
      float away = distance(vWPos, cameraPosition);
      if (away > 34.0) sunS = texture(uSunMap, vec3(q.xy, z)); else {
      float a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2832; vec2 e = vec2(cos(a), sin(a)) * px * 1.1, h = vec2(-e.y, e.x);
      sunS = (texture(uSunMap, vec3(q.xy + e, z)) + texture(uSunMap, vec3(q.xy - e, z)) + texture(uSunMap, vec3(q.xy + h, z)) + texture(uSunMap, vec3(q.xy - h, z))) * 0.25; }
    } else sunS = smoothstep(0.2, 0.6, gVis);
    sunS *= cloudShade(vWPos.xz, uNoise, uTime);
    amb += uSunCol * sunS * nl;
  }
  amb += uSunCol * gSky.w * gSky.w * 0.10 * vec3(1.0, 0.95, 0.8); // отскок солнца от земли и стен
  reflectedLight.indirectDiffuse = diffuseColor.rgb * (1.0 - metalnessFactor) * amb * volAo;
  // Блики от запечённого света: тёплая сторона комнаты отражается в лаке, хроме и мокром асфальте
  float gloss = 1.0 - material.roughness, fr = pow(clamp(1.0 - dot(-wv, wn), 0.0, 1.0), 5.0);
  vec3 f0 = mix(vec3(0.04), diffuseColor.rgb, metalnessFactor);
  vec3 F = f0 + (max(vec3(gloss), f0) - f0) * fr;
  float hot = pow(shLobe(gLamp.xyz, wr) / 2.0, 1.0 + gloss * 8.0) * (1.0 + gloss * 3.0);
  vec3 lampS = lampC * gLamp.w * hot * F;
  vec3 skyS = skyC * gSky.w * shLobe(gSky.xyz, wr) * F;
  // Хром и зеркала в комнате отражают её стены - их заменяет средний свет вокруг
  vec3 roomS = amb * F * 0.32 * (1.0 - smoothstep(0.25, 0.75, gVis));
  float outside = smoothstep(0.25, 0.75, gVis);
  if (outside > 0.0) skyS = mix(skyS, textureLod(uSkyCube, wr, 1.0 + material.roughness * 6.0).rgb * F, outside);
  vec3 hv = normalize(uSunDir - wv); float gl2 = exp2(1.0 + gloss * 10.0);
  vec3 sunR = uSunCol * sunS * F * pow(max(0.0, dot(wn, hv)), gl2) * (gl2 + 2.0) * 0.06 * gloss;
  reflectedLight.indirectSpecular = (skyS + lampS + roomS + min(sunR, vec3(9.0))) * volAo;
  AMBIENT_EXTRA
}`,g8=`
#include <emissivemap_fragment>
{
  float id = floor(vMapUv.x); vec2 q = vec2(fract(vMapUv.x), vMapUv.y);
  float h1 = hash11(id + 0.5), h2 = hash11(id * 1.7 + 3.1), h3 = hash11(id * 2.3 + 7.7), h4 = hash11(id * 3.1 + 1.3);
  vec3 n = normalize(vWNor), rt = normalize(cross(vec3(0, 1, 0), n)), d = normalize(vWPos - cameraPosition);
  vec3 r = vec3(dot(d, rt), d.y, -dot(d, n)); r.z = max(r.z, 0.02);
  vec3 o = vec3((q.x - 0.5) * 1.45, 0.85 + q.y * 1.45, 0.0);
  vec3 lo = vec3(-1.4, 0.0, 0.0), hi = vec3(1.4, 2.6, 3.2 + h2 * 1.4);
  vec3 tv = (mix(lo, hi, step(0.0, r)) - o) / r; float t = min(tv.x, min(tv.y, tv.z));
  vec3 p = o + r * t;
  vec3 wall = mix(vec3(0.62, 0.50, 0.33), mix(vec3(0.45, 0.52, 0.42), vec3(0.60, 0.42, 0.36), h3), h4);
  vec3 c = wall * (0.9 + 0.1 * sin(p.x * 22.0 + p.z * 22.0));
  if (t == tv.y) c = r.y > 0.0 ? vec3(0.78, 0.74, 0.66) : vec3(0.30, 0.19, 0.11);
  if (t == tv.z) {
    vec2 k = p.xy - vec2(h3 * 1.2 - 0.6, 1.5);
    if (h2 > 0.45 && abs(k.x) < 0.62 && abs(k.y) < 0.42) c = mix(vec3(0.36, 0.07, 0.06), vec3(0.5, 0.36, 0.2), step(0.5, fract(max(abs(k.x), abs(k.y) * 1.45) * 5.0)) * 0.6);
    float wd = h4 * 2.2 - 1.1;
    if (abs(p.x - wd) < 0.5 && p.y < 1.9 + h1 * 0.3) c = vec3(0.17, 0.09, 0.05) * (0.8 + 0.4 * step(0.03, abs(p.x - wd)));
  }
  vec3 lp = vec3(0.0, 2.15, hi.z * 0.5); float ld = length(p - lp);
  vec3 lc = h1 < 0.1 ? vec3(0.75, 0.9, 1.0) : mix(vec3(1.0, 0.56, 0.2), vec3(1.0, 0.72, 0.4), h3);
  bool lit = h2 * 0.37 + h1 * 0.63 < 0.37, tele = !lit && h4 > 0.93;
  vec3 room = c * lc * (2.1 / (1.0 + ld * ld * 0.75));
  vec3 cl = lp - o; float bd = length(cl - r * dot(cl, r) / dot(r, r));
  room += lc * smoothstep(0.17, 0.1, bd) * 3.2;
  if (tele) { float f = 0.6 + 0.4 * sin(uTime * 7.0 + id) * sin(uTime * 2.3 + id * 2.0); room = c * vec3(0.22, 0.36, 0.62) * f * (1.3 / (1.0 + dot(p.xy, p.xy) * 0.2)); }
  // Шторы, тюль и цветы на подоконнике
  float fold = 0.72 + 0.28 * sin(q.x * (38.0 + h1 * 24.0) + 4.0 * sin(q.x * 7.0 + id) + 0.5 * sin(q.y * 5.0 + id)) * (0.5 + 0.5 * vnoise(vec2(q.x * 12.0 + id, q.y * 2.0)));
  float cw = h3 < 0.22 ? 0.0 : 0.08 + h4 * 0.3, side = min(q.x, 1.0 - q.x);
  float cur = h2 > 0.965 ? 1.0 : 1.0 - smoothstep(cw, cw + 0.012, side + 0.012 * sin(q.y * 7.0 + id));
  vec3 cc = mix(vec3(0.55, 0.36, 0.2), mix(vec3(0.46, 0.17, 0.13), vec3(0.34, 0.42, 0.34), step(0.5, h3)), step(0.35, h4));
  float tul = fract(h1 * 7.0) > 0.45 ? 0.55 : 0.0;
  vec3 back = lit ? lc * 0.5 : vec3(0.0);
  vec3 e = mix(lit || tele ? room : vec3(0.0), vec3(1.1) * back * fold, tul);
  e = mix(e, cc * back * fold * 1.7, cur);
  float pot = smoothstep(0.09 + 0.1 * vnoise(vec2(q.x * 26.0, id)), 0.05, q.y - 0.1 * vnoise(vec2(q.x * 9.0, id * 3.0)));
  if (h4 < 0.4) e *= 1.0 - 0.85 * pot;
  totalEmissiveRadiance = e * 0.95 * uPower * (1.0 - 0.6 * step(0.3, fract(h1 * 13.0)) * smoothstep(0.1, 0.35, uSkyLight.g)); // днём свет горит не у всех
  diffuseColor.rgb = mix(vec3(0.012), vec3(0.4, 0.4, 0.37) * fold, tul * 0.7);
  diffuseColor.rgb = mix(diffuseColor.rgb, cc * fold * mix(0.06, 0.16, q.y), cur);
}`;function _8(e,t=!1){return new cl({uniforms:{...Q,map:{value:e},uFog:{value:w4}},defines:t?{FAR:1}:{},side:2,vertexColors:!t,vertexShader:`
      ${u4}
      ${d4}
      uniform sampler2D uNoise; uniform vec4 uTorch; uniform float uTime, uFogK;
      varying vec2 q; varying vec3 light; varying float fogA;
      void main() {
        q = uv; vec4 w = vec4(position, 1.0); vec3 tint = vec3(1.0), n = normal;
        #ifdef USE_INSTANCING
          w = instanceMatrix * w; n = mat3(instanceMatrix) * n;
        #endif
        #ifndef FAR
          tint = color * color * color;
        #endif
        w = modelMatrix * w;
        float gust = textureLod(uNoise, w.xz * 0.01 + vec2(uTime * 0.016, uTime * 0.009), 0.0).r - 0.4;
        if (uShade < 0.5) w.xz += vec2(0.8, 0.45) * (gust * 0.35 + 0.035 * sin(uTime * 2.1 + w.x * 1.7 + w.z * 1.3)) * smoothstep(1.0, 9.0, w.y) * (0.4 + uv.y);
        vec4 m = viewMatrix * w; gl_Position = projectionMatrix * m;
        if (uShade > 0.5) { light = vec3(0.0); fogA = 1.0; return; }
        vec4 sky, lamp; float st; sampleLight(w.xyz + vec3(0.0, 0.25, 0.0), sky, lamp, st);
        n = normalize(n); vec3 wv = normalize(w.xyz - cameraPosition);
        float d = length(m.xyz), sun = cloudShade(w.xz, uNoise, uTime);
        #ifndef FAR
          sun *= mix(0.25, 1.0, sunAt(w.xyz + uSunDir * 0.45, 0.0));
        #endif
        float lit = 0.22 + 0.6 * max(0.0, dot(n, uSunDir)) + 0.75 * pow(max(0.0, dot(wv, uSunDir)), 4.0); // солнце сквозь листья
        light = tint * vec3(1.0, 0.95, 0.95) * 0.9 * (uSkyLight * sky.w * (0.72 + 0.35 * n.y) + mix(uLampLight, uStreetLight, st) * lamp.w * 1.6 + uSunCol * sun * lit);
        if (uTorch.w > 0.0) light += tint * vec3(1.0, 0.87, 0.66) * uTorch.w * smoothstep(0.87, 0.965, dot(wv, uTorch.xyz)) * 0.7 / (0.7 + d * d * 0.09);
        fogA = exp(-d * d * uFogK);
      }`,fragmentShader:`
      uniform sampler2D map; uniform vec3 uFog; varying vec2 q; varying vec3 light; varying float fogA;
      void main() {
        vec4 t = texture2D(map, q); vec2 s = fwidth(q) * 512.0; float lod = max(0.0, log2(max(s.x, s.y)));
        if (t.a * (1.0 + lod * 0.22) < 0.42) discard; // вдали листва не редеет
        gl_FragColor = vec4(mix(uFog, t.rgb * light, fogA), 1.0);
      }`})}var v8=`
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11))), uMute);
if (uDirt > 0.5) { // пыль и грязь по низу кузова
  float d = fbm(vec2(vWPos.x + vWPos.z, vWPos.y * 2.0) * 5.0), low = smoothstep(0.95, 0.25, vWPos.y + d * 0.35);
  diffuseColor.rgb = mix(diffuseColor.rgb * 0.8, vec3(0.16, 0.145, 0.125), clamp(low * 0.85 + smoothstep(0.55, 0.8, d) * 0.12, 0.0, 1.0));
}`;function y8(e,t){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,Q,{uMute:{value:t.mute??0},uStain:{value:+!!t.stain},uDry:{value:+!!t.dry},uDirt:{value:+!!t.dirt}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWPos; varying vec3 vWNor;`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 wpv = vec4(transformed, 1.0); vec3 wnv = objectNormal;
        #ifdef USE_INSTANCING
          wpv = instanceMatrix * wpv; wnv = mat3(instanceMatrix) * wnv;
        #endif
        vWPos = (modelMatrix * wpv).xyz; vWNor = mat3(modelMatrix) * wnv;`);let n=e.fragmentShader.replace(`#include <common>`,d8).replace(`#include <color_fragment>`,`#include <color_fragment>
`+v8+m8+(t.pre??``)+p8.replace(`GROUND_LOOK`,t.look??``)).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(mix(roughnessFactor, 0.45, gWet), 0.03, gPool);`).replace(`#include <aomap_fragment>`,h8.replace(`AMBIENT_EXTRA`,t.extra??``));n=n.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      if (gPool > 0.0) normal = normalize(mix(normal, (viewMatrix * vec4(normalize(vWNor), 0.0)).xyz, gPool)); // вода ровная`),t.rooms&&(n=n.replace(`#include <map_fragment>`,``).replace(`#include <emissivemap_fragment>`,g8)),e.fragmentShader=n},e.customProgramCacheKey=()=>t.key,e}var b8={key:`std`,stain:!0},x8={gravel:{key:`panel`,stain:!0,pre:`
if (uHome > 0.5 && abs(vWPos.x) < 31.4 && abs(vWPos.z) < 5.6 && abs(vWNor.z) > 0.5) {
  float jx = abs(fract((vWPos.x + 31.5) / 3.0 + 0.5) - 0.5) * 3.0;
  float jy = abs(fract((vWPos.y - 0.9) / 2.8 + 0.5) - 0.5) * 2.8;
  float w = 0.035 + 0.075 * vnoise(vWPos.xy * 2.2) * vnoise(vWPos.xy * 0.6 + 4.0);
  float edge = 0.012 + 0.02 * vnoise(vWPos.xy * 16.0);
  float keep = step(0.3, hash21(floor(vec2((vWPos.x + 31.5) / 3.0 + 0.5, (vWPos.y - 0.9) / 2.8))));
  float m = max(1.0 - smoothstep(w, w + edge, jx), (1.0 - smoothstep(w, w + edge, jy)) * keep);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.045, 0.047, 0.05), m * 0.86);
  gWet = max(gWet, m * 0.45);
  float by = fract((vWPos.y - 0.9) / 2.8) * 2.8, bx = fract((vWPos.x + 31.5) / 3.0) * 3.0;
  float sill = smoothstep(0.1, 0.95, by) * step(by, 0.95) * smoothstep(0.75, 0.95, bx) * smoothstep(2.4, 2.1, bx);
  diffuseColor.rgb *= 1.0 - sill * 0.5 * smoothstep(0.35, 0.8, vnoise(vec2(vWPos.x * 9.0, vWPos.y * 0.5)));
}`},mosaic:b8,concrete:b8,slab:b8,asbestos:b8,plaster:b8,asphalt:{key:`road`,look:`
  float open = smoothstep(0.3, 0.75, gVis), n = fbm(vWPos.xz * 1.7), big = fbm(vWPos.xz * 0.22);
  float low = fbm(vWPos.xz * 0.30 + 20.0);
  gPool = smoothstep(0.60, 0.645, low * 0.8 + n * 0.22) * open * step(0.7, gn.y);
  gWet = max(gPool, 0.55 * smoothstep(0.50, 0.62, low) * open);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.24, 0.21, 0.165), smoothstep(0.52, 0.75, big * 0.7 + n * 0.35) * 0.42);
  diffuseColor.rgb *= 1.0 - 0.55 * gWet;`},cracked:{key:`path`,look:`
  float open = smoothstep(0.3, 0.75, gVis), n = fbm(vWPos.xz * 1.7), big = fbm(vWPos.xz * 0.22), l = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
  float crack = smoothstep(0.17, 0.06, l) * smoothstep(0.38, 0.55, big * 0.6 + n * 0.45) * open;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.085, 0.12, 0.03) * (0.6 + n), crack * 0.9);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.175, 0.13), smoothstep(0.5, 0.72, n * 0.5 + big * 0.5) * 0.4 * open);
  gPool = smoothstep(0.64, 0.68, fbm(vWPos.xz * 0.38 + 7.0) * 0.8 + n * 0.2) * open * step(0.7, gn.y);
  gWet = gPool; diffuseColor.rgb *= 1.0 - 0.5 * gWet;`},soil:{key:`soil`,look:`
  float lush = turfAt(vWPos.xz, uNoise), big = fbm(vWPos.xz * 0.09 + 3.0);
  gTurf = smoothstep(0.12, 0.6, lush + (fbm(vWPos.xz * 4.0) - 0.5) * 0.5) * smoothstep(0.55, 0.85, gn.y) * smoothstep(0.25, 0.55, gVis);
  vec3 turf = texture2D(uTurfMap, vWPos.xz * 0.42).rgb * mix(vec3(1.0, 0.94, 0.78), vec3(0.92, 1.06, 0.9), big);
  diffuseColor.rgb = mix(diffuseColor.rgb, turf * 1.15, gTurf);`}},S8={parquet:.72,linoleum:.62,green:.8,blue:.62,wood:.95,floor:.9},C8={floor:1.2,bitumen:1.2,white:1.05,blue:.8,parquet:.78,linoleum:.62,wood:.82},w8={blue:.3,green:.3,rust:.25,linoleum:.35,parquet:.25,wood:.34,wallpaper:.25};async function T8(t,n){let r=new pu,i=Object.keys(d1),a=[`rug_c.jpg`,`twig.png`,`twigb.png`,`bloom.png`,`lilac.png`,`needle.png`,`needlered.png`,`turf_c.jpg`,`signs.png`,`notebook.jpg`,`newspaper.jpg`],o=new Map,s=i.length*3+a.length,c=0,l=async(n,i,a,l)=>{let u=await r.loadAsync(`./textures/`+n);u.wrapS=u.wrapT=e,u.anisotropy=l,a&&(u.colorSpace=pt),o.set(i,u),t(++c,s)};await Promise.all([...i.flatMap(e=>[`c`,`n`,`r`].map(t=>l(`${e}_${t}.jpg`,e+t,t===`c`,t===`c`?n:Math.min(2,n)))),...a.map(e=>l(e,e,!0,n))]);let u=e=>o.get(e);Q.uTurfMap.value=u(`turf_c.jpg`),Q.uNoise.value=f8();let d=(e,t,n)=>{let r=new xs(new Uint8Array([e,t,n,255]),1,1);return r.needsUpdate=!0,r},f=d(255,255,255),p=d(128,128,255),m=(e,t={key:`std`})=>y8(new ul({vertexColors:!0,metalness:0,map:f,normalMap:p,roughnessMap:f,...e}),t),h=e=>({map:u(e+`c`),normalMap:u(e+`n`),roughnessMap:u(e+`r`)}),g={};for(let e of i){let t=x8[e],n=w8[e];g[e]=m({...h(e),roughness:S8[e]??1,color:new H().setScalar(C8[e]??1)},{key:`std`,...t,mute:n})}g.soil=m({map:u(`soilc`),roughness:.95},x8.soil),g.bitumen.shadowSide=2;let _=(t,r=!1)=>{let i=new vc(t);return i.colorSpace=pt,i.anisotropy=n,r&&(i.wrapS=i.wrapT=e),i},v={normalMap:u(`whiten`),normalScale:new z(.35,.35),roughnessMap:u(`whiter`)},y={key:`std`,dry:!0},b={transparent:!0,depthWrite:!1},x={plain:m({...v,roughness:1.1}),paint:m({...h(`enamel`),roughness:.95}),plank:m({...h(`enamel`),roughness:1.15}),oldpaint:m({...h(`enamel`),roughness:1.05}),plastic:m({...v,roughness:.6}),ceramic:m({roughness:.16}),rubber:m({...v,roughness:1}),steel:m({...v,roughness:.62,metalness:.65}),chrome:m({...v,normalScale:new z(.06,.06),roughness:.28,metalness:1}),mirror:m({roughness:.05,metalness:1,color:0xb9c0c0},y),carpaint:m({...v,normalScale:new z(.05,.05),roughness:.36},{key:`std`,dirt:!0}),carglass:m({color:724496,roughness:.06,transparent:!0,opacity:.78}),headlight:m({color:0xaeb4b4,roughness:.08,metalness:.4}),taillight:m({roughness:.14}),plate:m({map:_(n8()),roughness:.4}),cardboard:m({...v,map:_(t8(),!0),roughness:1}),newspaper:m({map:u(`newspaper.jpg`),roughness:1}),notebook:m({map:u(`notebook.jpg`),roughness:.95},y),sign:m({map:u(`signs.png`),roughness:.88,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2},y),oilcloth:m({map:_(e8(),!0),roughness:.34},y),rug:m({map:u(`rug_c.jpg`),normalMap:u(`fabricn`),normalScale:new z(.8,.8),roughness:1}),curtain:m({...h(`fabric`),roughness:1,side:2},y),tulle:m({map:u(`fabricc`),roughness:1,...b,opacity:.5,side:2},y),shade:m({...h(`fabric`),roughness:1,emissive:0xff8a3a,emissiveIntensity:.5},y),glass:m({color:1054746,roughness:.05,...b,opacity:.34,side:2},y),clear:m({color:0x9fb0ac,roughness:.04,...b,opacity:.24},y),bottle:m({color:1849888,roughness:.06,...b,opacity:.8},y),frosted:m({color:0xa9aca2,roughness:.75,transparent:!0,opacity:.86},y),ice:m({color:0xa9c0cc,roughness:.1,...b,opacity:.55},y),fakewin:m({map:u(`whitec`),roughness:.07},{key:`rooms`,dry:!0,rooms:!0}),twig:_8(u(`twig.png`)),twigb:_8(u(`twigb.png`)),bloom:_8(u(`bloom.png`)),lilac:_8(u(`lilac.png`)),needle:_8(u(`needle.png`)),needlered:_8(u(`needlered.png`)),lime:m({...h(`white`),roughness:1,color:0xd8d4c8}),screen:m({color:658444,roughness:.1},{key:`screen`,dry:!0,extra:`{
        vec2 q = vMapUv; float row = floor(q.y * 300.0), fr = floor(uTime * 24.0);
        float snow = hash21(vec2(floor(q.x * 260.0), row) + fr), bar = smoothstep(0.1, 0.0, abs(fract(q.y - uTime * 0.13) - 0.5) - 0.08);
        q.x += (hash21(vec2(row, fr)) - 0.5) * 0.003;
        vec3 c = vec3(texture2D(uTv, q + vec2(0.003, 0.0)).r, texture2D(uTv, q).g, texture2D(uTv, q - vec2(0.003, 0.0)).b);
        float fine = 1.0 - smoothstep(0.25, 0.7, fwidth(q.y) * 210.0);
        c *= 1.0 - 0.3 * fine * (0.5 + 0.5 * sin(q.y * 210.0 * 6.2832));
        c = c * 1.25 + 0.012 + (snow - 0.5) * 0.03 + bar * 0.02;
        if (uTvMode > 1.5) c = vec3(0.42, 0.52, 0.66) * (snow * 0.9 + 0.15 + bar * 0.2);
        vec2 e = abs(vMapUv - 0.5) * 2.0; c *= 1.0 - 0.45 * pow(max(e.x, e.y), 6.0);
        if (uTvMode < 0.5 || vWPos.z > 6.0) c = vec3(0.0); // на помойке телевизор, конечно, не работает
        totalEmissiveRadiance = c * 0.95; }`}),lamp:new os({color:new H(7,4.6,2.3),vertexColors:!0,side:2})};return{...g,...x,lampStreet:x.lamp.clone(),card:e=>_8(e,!0)}}async function E8(){let e=new Map;return await Promise.all(Object.entries(c1).map(async([t,n])=>{let r=await(await fetch(`./models/${t}.bin`)).arrayBuffer();for(let[t,i]of Object.entries(n))e.set(t,i.parts.map(e=>{let t=new Float32Array(r,e.v,e.vc*7),n=new Int8Array(r,e.v,e.vc*28),i=new Uint8Array(r,e.v,e.vc*28),a=new Float32Array(e.vc*3),o=new Int8Array(e.vc*4),s=new Float32Array(e.vc*2),c=new Float32Array(e.vc*3);for(let r=0;r<e.vc;r++)for(let e=0;e<3;e++)a[r*3+e]=t[r*7+e],o[r*4+e]=n[r*28+12+e],e<2&&(s[r*2+e]=t[r*7+4+e]),c[r*3+e]=(i[r*28+24+e]/255)**2;let l=e.mat.replace(`!`,``),u=ex[l];if(u)for(let e=0;e<s.length;e++)s[e]/=u;let d=new xo;return d.setAttribute(`position`,new ao(a,3)),d.setAttribute(`normal`,new ao(o,4,!0)),d.setAttribute(`uv`,new ao(s,2)),d.setAttribute(`color`,new ao(c,3)),d.setIndex(new ao(new Uint32Array(r.slice(e.i,e.i+e.ic*4)),1)),{geo:d,mat:l,tintable:e.mat.endsWith(`!`)}}))})),e}var ex={wood:.9,fabric:.45,leather:.6,enamel:1.3,plank:1.1,oldpaint:1.1,paint:1.3,bark:.9,birch:1.1,curtain:.6,green:2,rust:2,concrete:4.2,asbestos:1.8,white:2.4,linoleum:2.4,steel:1,chrome:1,plastic:.8,carpaint:1.5,rubber:.5,lime:2.4,soil:2.5,cardboard:.5,newspaper:.42,oilcloth:.5},tx=new Set([`lamp`,`glass`,`clear`,`bottle`,`tulle`,`shade`,`ice`,`frosted`,`carglass`,`screen`]),nx=new Set([`car`,`tree1`,`tree2`,`tree3`,`birch1`,`birch2`,`cherry`,`shrub`,`lilac`,`pine1`,`pine2`,`rust1`,`rust2`,`flowerbed`,`garage`,`lamppost`,`tyre`]),rx=new Set([`twig`,`twigb`,`bloom`,`lilac`,`needle`,`needlered`]),ix=30,ax=e=>/^(flat|stair)/.test(e.zone)?``:`${Math.floor(e.pos[0]/ix)},${Math.floor(e.pos[2]/ix)}`,ox=e=>Number(/^(?:flat|stair)(\d+)/.exec(e)?.[1]??0);function sx(e,t,n,r){let i=new fr,a=new _n,o=new Sr,s=(e,t)=>t.compose(new B(...e.pos),a.setFromEuler(o.set(e.pitch,e.yaw,e.roll,`YXZ`)),new B(...e.scale)),c=(e,t,i)=>{e.name=t,e.userData.leaf=rx.has(i),e.castShadow=!tx.has(i)&&!e.userData.leaf,e.receiveShadow=!0,e.matrixAutoUpdate=!1,e.renderOrder=rx.has(i)?3:n[i].transparent?6:1,e.userData.prop=!0,e.userData.floor=ox(t),r.add(e)},l=new Map,u=new Map;for(let n of e){let e=t.get(n.model);if(!e)throw Error(`Нет модели `+n.model);if(nx.has(n.model)){let e=n.zone+`|`+n.model+`|`+ax(n),t=l.get(e);t?t.push(n):l.set(e,[n])}else for(let t of e){let e=n.zone+`|`+t.mat+`|`+ax(n),r=u.get(e);r?r.list.push([t,n]):u.set(e,{zone:n.zone,mat:t.mat,list:[[t,n]]})}}let d=new H;for(let e of l.values())for(let r of t.get(e[0].model)){let t=new rc(r.geo,r.mat===`lamp`&&e[0].model===`lamppost`?n.lampStreet:n[r.mat],e.length);e.forEach((e,n)=>{t.setMatrixAt(n,s(e,i)),t.setColorAt(n,r.tintable?d.setRGB(...e.tint):d.setRGB(1,1,1))}),t.computeBoundingSphere(),c(t,e[0].zone,r.mat)}let f=new B,p=new V;for(let{zone:e,mat:t,list:r}of u.values()){let a=0,o=0;for(let[e]of r)a+=e.geo.attributes.position.count,o+=e.geo.index.count;let l=new Float32Array(a*3),u=new Int8Array(a*4),d=new Float32Array(a*2),m=new Float32Array(a*3),h=new Uint32Array(o),g=0,_=0;for(let[e,t]of r){let n=e.geo,r=n.attributes.position,a=n.attributes.normal,o=n.attributes.color.array,c=n.index.array,v=e.tintable?t.tint:[1,1,1];s(t,i),p.getNormalMatrix(i);for(let e=0;e<r.count;e++){f.fromBufferAttribute(r,e).applyMatrix4(i).toArray(l,(g+e)*3),f.set(a.getX(e),a.getY(e),a.getZ(e)).applyMatrix3(p).normalize(),u[(g+e)*4]=Math.round(f.x*127),u[(g+e)*4+1]=Math.round(f.y*127),u[(g+e)*4+2]=Math.round(f.z*127);for(let t=0;t<3;t++)m[(g+e)*3+t]=o[e*3+t]*v[t]}d.set(n.attributes.uv.array,g*2);for(let e=0;e<c.length;e++)h[_+e]=c[e]+g;g+=r.count,_+=c.length}let v=new xo;v.setAttribute(`position`,new ao(l,3)),v.setAttribute(`normal`,new ao(u,4,!0)),v.setAttribute(`uv`,new ao(d,2)),v.setAttribute(`color`,new ao(m,3)),v.setIndex(new ao(h,1)),c(cx(v,n[t]),e,t)}}function cx(e,t){e.computeBoundingSphere();let n=e.boundingSphere.center.clone(),r=new vs(e,t);return e.translate(-n.x,-n.y,-n.z),r.position.copy(n),r.updateMatrix(),r.updateMatrixWorld(),r}var lx=new Set,ux=1.78,dx=1.64,fx=.36,px=2,mx=class{grid=new Map;dynamic=[];extra=[];people=[];constructor(e){for(let t of e)this.each(t.min[0],t.min[2],t.max[0],t.max[2],e=>{let n=this.grid.get(e);n?n.push(t):this.grid.set(e,[t])})}each(e,t,n,r,i){for(let a=Math.floor(e/px);a<=Math.floor(n/px);a++)for(let e=Math.floor(t/px);e<=Math.floor(r/px);e++)i((a+500)*1e3+e+500)}blocked(e,t){let n=e.distanceTo(t),r=1-.35/Math.max(n,.36);if(r<=0)return!1;let i=[t.x-e.x,t.y-e.y,t.z-e.z],a=[e.x,e.y,e.z],o=e=>{if(e.soft)return!1;let t=0,n=r;for(let r=0;r<3;r++){if(Math.abs(i[r])<1e-6){if(a[r]<e.min[r]||a[r]>e.max[r])return!1;continue}let o=(e.min[r]-a[r])/i[r],s=(e.max[r]-a[r])/i[r];t=Math.max(t,Math.min(o,s)),n=Math.min(n,Math.max(o,s))}return t<n&&e.max[1]-e.min[1]>1.2},s=!1;return this.each(Math.min(e.x,t.x),Math.min(e.z,t.z),Math.max(e.x,t.x),Math.max(e.z,t.z),e=>{s||=!!this.grid.get(e)?.some(o)}),s||this.dynamic.some(o)}hit(e,t,n,r=ux,i=.24){let a=-1/0,o=1/0,s=s=>{s.min[0]<e+i&&s.max[0]>e-i&&s.min[2]<n+i&&s.max[2]>n-i&&s.min[1]<t+r&&s.max[1]>t+1e-4&&(a=Math.max(a,s.max[1]),o=Math.min(o,s.min[1]))};return this.each(e-i,n-i,e+i,n+i,e=>this.grid.get(e)?.forEach(s)),this.dynamic.forEach(s),this.extra.forEach(s),this.people.forEach(s),a===-1/0?null:{top:a,bottom:o}}},hx=class{avg=0;skip=2;reset(){this.avg=0,this.skip=2}accept(e,t){if(this.skip>0)return this.skip--,!1;let n=Math.hypot(e,t),r=n<140||n<this.avg*5+60;return this.avg+=(Math.min(n,400)-this.avg)*(r?.35:.12),r}},gx=class{pos=new B(.3,0,23.5);yaw=.06;pitch=.2;keys=new Set;walked=0;vel=new B;get pace(){return Math.hypot(this.vel.x,this.vel.z)}grounded=!0;eye=dx;bob=0;seat=null;frozen=!1;trauma=0;strain=0;roll=0;time=0;settle=0;from=new B;world;map;constructor(e,t){this.world=e,this.map=t}place(e,t,n,r,i=0){this.pos.set(e,t,n),this.yaw=r,this.pitch=i,this.vel.set(0,0,0),this.seat=null,this.settle=0,this.eye=dx}sit(e,t,n,r){this.seat=new B(e,t,n),this.from.copy(r),this.settle=1e-4,this.vel.set(0,0,0)}stand(e,t,n){this.seat&&(this.from.copy(this.seat),this.seat=null,this.pos.set(e,t,n),this.vel.set(0,0,0),this.grounded=!0,this.settle=1e-4)}look(e,t,n){this.yaw-=e*.0021*n,this.pitch=Math.max(-1.5,Math.min(1.5,this.pitch-t*.0021*n))}update(e,t){let n=this.seat||this.frozen?lx:this.keys,r=+(n.has(`KeyW`)||n.has(`ArrowUp`))-(n.has(`KeyS`)||n.has(`ArrowDown`)),i=+(n.has(`KeyD`)||n.has(`ArrowRight`))-(n.has(`KeyA`)||n.has(`ArrowLeft`)),a=n.has(`ShiftLeft`)||n.has(`ShiftRight`),o=(a?4.6:2.4)*(r!==0||i!==0)/(Math.hypot(r,i)||1),s=Math.sin(this.yaw),c=Math.cos(this.yaw),l=1-Math.exp(-e*(this.grounded?12:2.5));this.vel.x+=((-s*r+c*i)*o-this.vel.x)*l,this.vel.z+=((-c*r-s*i)*o-this.vel.z)*l,n.has(`Space`)&&this.grounded&&(this.vel.y=4.1,this.grounded=!1),this.vel.y=this.seat?0:Math.max(-22,this.vel.y-12.5*e);let u=Math.max(1,Math.ceil(e/.02));if(!this.seat)for(let t=0;t<u;t++)this.step(e/u);let d=Math.hypot(this.vel.x,this.vel.z);this.grounded?(this.walked+=d*e,this.bob+=(Math.min(1,d/3)-this.bob)*Math.min(1,e*8)):this.bob*=1-Math.min(1,e*6),this.eye+=(dx-this.eye)*Math.min(1,e*13);let f=this.walked*4.2;if(t.position.set(this.pos.x+c*Math.sin(f/2)*.016*this.bob,this.pos.y+this.eye+Math.sin(f)*.022*this.bob,this.pos.z-s*Math.sin(f/2)*.016*this.bob),this.seat&&t.position.copy(this.seat),this.settle>0&&this.settle<1){this.settle=Math.min(1,this.settle+e*1.5);let n=this.settle*this.settle*(3-2*this.settle);t.position.lerpVectors(this.from,this.seat??t.position.clone(),n),t.position.y+=Math.sin(n*Math.PI)*.05}this.time+=e,this.strain+=((a&&d>3?1:0)-this.strain)*(1-Math.exp(-e*(a?.25:.16)));let p=this.time,m=.35+this.strain,h=Math.sin(p*(1.35+this.strain*1.9));this.roll+=(-i*.011*Math.min(1,d/2)-this.roll)*(1-Math.exp(-e*5)),this.trauma=Math.max(0,this.trauma-e*.55);let g=this.trauma*this.trauma,_=(e,t)=>Math.sin(p*e)*Math.sin(p*t+e);t.position.y+=h*.0045*m,t.rotation.set(this.pitch+h*.0022*m+Math.sin(f)*.0028*this.bob+g*.05*_(37,23),this.yaw+Math.sin(p*.41)*.0016+Math.sin(f/2)*.0024*this.bob+g*.05*_(31,19),this.roll+Math.sin(f/2)*.0035*this.bob+g*.045*_(29,17),`YXZ`)}step(e){let t=this.pos,n=this.world;for(let r of[`x`,`z`]){let i=t[r];t[r]+=this.vel[r]*e;let a=n.hit(t.x,t.y,t.z);if(!a)continue;let o=a.top-t.y;this.grounded&&o<=fx&&!n.hit(t.x,a.top,t.z)?(t.y=a.top,this.eye-=o):(t[r]=i,this.vel[r]=0)}let r=this.map.bounds;t.x=Math.max(r.x0,Math.min(r.x1,t.x)),t.z=Math.max(r.z0,Math.min(r.z1,t.z));let i=this.map.floor?.(t.x,t.z)??this.map.ground,a=t.y;t.y+=this.vel.y*e;let o=n.hit(t.x,t.y,t.z);if(o&&this.vel.y<=0&&o.top<=a+.01)t.y=o.top,this.vel.y=0,this.grounded=!0;else if(o)t.y=a,this.vel.y=Math.min(0,this.vel.y);else if(t.y<=i)t.y=i,this.vel.y=0,this.grounded=!0;else if(this.grounded&&this.vel.y<=0){let e=n.hit(t.x,a-fx,t.z),r=e&&e.top<=a+.01?e.top:a-fx<=i?i:null;r===null?this.grounded=!1:(this.eye+=a-r,t.y=r,this.vel.y=0)}}},_x=`varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,vx=(e,t)=>new cl({vertexShader:_x,fragmentShader:`varying vec2 v;
`+e,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:Object.fromEntries(Object.entries(t).map(([e,t])=>[e,{value:t}]))}),yx=class{main;aoA;aoB;bloom=[];scene=new Si;cam=new ad(-1,1,1,-1,0,1);quad=new vs(new Tc(2,2));size=new z;scale=1;mood=0;mask=0;aoM=vx(`
    uniform sampler2D tDepth; uniform float k; uniform vec2 lin, ray; uniform vec2 px; uniform float proj;
    // Положение точки по глубине без умножения на матрицу
    vec3 P(vec2 c) { float d = texture2D(tDepth, clamp(c, 0.0, 1.0) * k).r * 2.0 - 1.0, z = lin.x / (d + lin.y); return vec3((c * 2.0 - 1.0) * ray * -z, z); }
    void main() {
      float z = texture2D(tDepth, v * k).r;
      if (z >= 1.0) { gl_FragColor = vec4(1.0, 500.0, 0.0, 1.0); return; }
      vec3 p = P(v);
      if (p.z < -32.0) { gl_FragColor = vec4(1.0, -p.z, 0.0, 1.0); return; } // вдали контактных теней не видно
      vec3 r = P(v + vec2(px.x, 0.0)) - p, l = p - P(v - vec2(px.x, 0.0)), u = P(v + vec2(0.0, px.y)) - p, d = p - P(v - vec2(0.0, px.y));
      vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(d.z) ? u : d));
      float R = 0.55, sr = clamp(R * proj / -p.z, 4.0 * px.y, 0.22);
      float a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2832, occ = 0.0;
      for (int i = 0; i < 8; i++) {
        float t = (float(i) + 0.5) / 8.0, w = a + float(i) * 2.39996;
        vec3 s = P(v + vec2(cos(w) * px.x / px.y, sin(w)) * t * t * sr + vec2(cos(w) * px.x, sin(w) * px.y)) - p;
        float l2 = dot(s, s);
        occ += max(0.0, dot(n, s) - 0.015 - 0.002 * -p.z) / (l2 + 0.012) * smoothstep(R * R, 0.0, l2) * 0.27;
      }
      gl_FragColor = vec4(max(0.0, 1.0 - occ * 0.42), -p.z, 0.0, 1.0);
    }`,{tDepth:null,k:1,lin:new z,ray:new z,px:new z,proj:1});blurM=vx(`
    uniform sampler2D t; uniform vec2 dir;
    void main() {
      vec2 c = texture2D(t, v).rg; float s = c.r, w = 1.0;
      for (int i = -2; i <= 2; i++) if (i != 0) {
        vec2 q = texture2D(t, v + dir * float(i) * 1.4).rg;
        float k = exp(-abs(q.g - c.g) * 7.0 / (0.3 + c.g * 0.12)) * (1.0 - abs(float(i)) * 0.22);
        s += q.r * k; w += k;
      }
      gl_FragColor = vec4(s / w, c.g, 0.0, 1.0);
    }`,{t:null,dir:new z});downM=vx(`
    uniform sampler2D t; uniform vec2 px; uniform float first, k;
    void main() {
      vec3 c = vec3(0.0);
      for (int x = -1; x <= 1; x += 2) for (int y = -1; y <= 1; y += 2) {
        vec3 q = texture2D(t, min(v * k + vec2(x, y) * px, vec2(k) - px)).rgb;
        q = q.r + q.g + q.b < 1e4 ? clamp(q, 0.0, 14.0) : vec3(0.0); // один битый пиксель не должен расползтись по экрану
        if (first > 0.5) { float l = max(q.r, max(q.g, q.b)); q *= smoothstep(0.35, 1.5, l); q /= 1.0 + l * 0.12; }
        c += q * 0.25;
      }
      gl_FragColor = vec4(c, 1.0);
    }`,{t:null,px:new z,first:0,k:1});upM=vx(`
    uniform sampler2D t; uniform vec2 px; uniform float k;
    void main() {
      vec3 c = texture2D(t, v).rgb * 4.0;
      c += (texture2D(t, v + vec2(px.x, 0)).rgb + texture2D(t, v - vec2(px.x, 0)).rgb + texture2D(t, v + vec2(0, px.y)).rgb + texture2D(t, v - vec2(0, px.y)).rgb) * 2.0;
      c += texture2D(t, v + px).rgb + texture2D(t, v - px).rgb + texture2D(t, v + vec2(px.x, -px.y)).rgb + texture2D(t, v - vec2(px.x, -px.y)).rgb;
      gl_FragColor = vec4(c / 16.0 * k, 1.0);
    }`,{t:null,px:new z,k:1});endM=vx(`
    uniform sampler2D tMain, tAo, tBloom; uniform float exposure, time, aspect, k, fxaa, mood, mask; uniform vec2 px; uniform vec3 sun, ray;
    // Яркие пиксели сжимаются перед смешиванием, иначе края ламп остаются зубчатыми
    vec3 tap(vec2 u) { vec3 c = clamp(texture2D(tMain, clamp(u, px, vec2(k) - px)).rgb, 0.0, 40.0); return c / (1.0 + dot(c, vec3(0.3, 0.59, 0.11)) * 4.0); }
    float lum(vec3 c) { return dot(c, vec3(0.3, 0.59, 0.11)); }
    // Кривая Хейла-Бёрджесса: киноплёнка с мягкими светами
    vec3 film(vec3 x) { x = max(vec3(0.0), x - 0.0008); return (x * (6.2 * x + 0.5)) / (x * (6.2 * x + 1.7) + 0.06); }
    float h(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
    void main() {
      vec2 m = min(v * k, vec2(k) - px);
      vec3 c = texture2D(tMain, m).rgb;
      if (fxaa > 0.5) { // сглаживание по перепаду яркости: вдоль найденного края берутся ещё четыре точки
        vec3 cm = tap(m); float lm = lum(cm), a1 = lum(tap(m - px)), a2 = lum(tap(m + vec2(px.x, -px.y))), a3 = lum(tap(m + vec2(-px.x, px.y))), a4 = lum(tap(m + px));
        float lo = min(lm, min(min(a1, a2), min(a3, a4))), hi = max(lm, max(max(a1, a2), max(a3, a4)));
        if (hi - lo > max(0.006, hi * 0.11)) {
          vec2 d = vec2((a3 + a4) - (a1 + a2), (a1 + a3) - (a2 + a4));
          d = clamp(d / (min(abs(d.x), abs(d.y)) + max((a1 + a2 + a3 + a4) * 0.03, 0.002)), -8.0, 8.0) * px;
          vec3 p = 0.5 * (tap(m - d / 6.0) + tap(m + d / 6.0)), q = p * 0.5 + 0.25 * (tap(m - d * 0.5) + tap(m + d * 0.5));
          float lq = lum(q); if (lq < lo || lq > hi) q = p;
          c = q / max(0.02, 1.0 - 4.0 * lum(q));
        }
      }
      if (k < 0.995) { // при сниженном разрешении возвращаем резкость
        vec3 n = texture2D(tMain, m + vec2(px.x, 0)).rgb + texture2D(tMain, m - vec2(px.x, 0)).rgb + texture2D(tMain, m + vec2(0, px.y)).rgb + texture2D(tMain, m - vec2(0, px.y)).rgb;
        vec3 s = c + (c - n * 0.25) * 0.45; c = clamp(s, c * 0.6, c * 1.6);
      }
      vec2 q = (v - 0.5) * vec2(aspect, 1.0); float rim = smoothstep(0.25, 1.0, length(q));
      // Края кадра: лёгкое расслоение цвета, как у старого объектива; в тревоге сильнее
      vec2 ca = (v - 0.5) * rim * (0.0016 + 0.0028 * mood) * k;
      c.r = mix(c.r, min(texture2D(tMain, clamp(m + ca, px, vec2(k) - px)).r, 40.0), rim); c.b = mix(c.b, min(texture2D(tMain, clamp(m - ca, px, vec2(k) - px)).b, 40.0), rim);
      c = c.r + c.g + c.b < 1e4 ? clamp(c, 0.0, 40.0) : vec3(0.0); vec2 a = texture2D(tAo, v).rg;
      c *= mix(1.0, mix(a.r, 1.0, 0.12), exp(-a.g * 0.02));
      c += texture2D(tBloom, v).rgb * 0.16;
      if (sun.z > 0.01) { // лучи сквозь листву: свечение неба тянется от солнца
        vec2 d = (sun.xy - v) * 0.085; vec3 g = vec3(0.0); float j = h(gl_FragCoord.xy);
        for (int i = 0; i < 9; i++) g += max(vec3(0.0), texture2D(tBloom, v + d * (float(i) + 0.5 + (j - 0.5) * 0.6)).rgb - 0.22) * (1.0 - float(i) * 0.08);
        c += min(g * ray, vec3(6.0)) * sun.z * 0.026;
      }
      c *= exposure * (1.0 - smoothstep(0.35, 1.25, length(q)) * (0.5 + 0.22 * mood)) * (1.0 - mask * 0.5 * smoothstep(0.34, 0.62, length(q * vec2(0.62, 1.0) + vec2(0.0, 0.06)) + 0.16 * smoothstep(0.0, -0.5, q.y)));
      c = film(c);  // гамма уже внутри кривой
      float l = dot(c, vec3(0.3, 0.59, 0.11));
      c = mix(vec3(l), c, 0.94 - 0.34 * mood);                   // приглушённый цвет
      c *= mix(vec3(1.0), vec3(1.02, 1.0, 0.86), mood);
      c += (vec3(-0.012, 0.002, 0.018) * (1.0 - l) + vec3(0.016, 0.006, -0.014) * l);  // холодные тени, тёплые света
      c += (h(gl_FragCoord.xy + fract(time) * 917.0) - 0.5) * mix(0.042, 0.016, l) * (1.0 + 0.9 * mood);
      gl_FragColor = vec4(c, 1.0);
    }`,{tMain:null,tAo:null,tBloom:null,exposure:1,time:0,aspect:1,k:1,fxaa:1,mood:0,mask:0,px:new z,sun:new B,ray:new B});sunDir=new B;sunRay=new H(0,0,0);v=new B;constructor(){let e={type:x,format:C,depthBuffer:!1};this.main=new lr(1,1,{type:x,format:C,samples:0,depthTexture:new yc(1,1,m)}),this.aoA=new lr(1,1,{type:g,format:k,depthBuffer:!1}),this.aoB=this.aoA.clone();for(let t=0;t<4;t++)this.bloom.push(new lr(1,1,e));this.upM.blending=2,this.quad.frustumCulled=!1,this.scene.add(this.quad)}resize(e,t){this.size.set(e,t),this.main.setSize(e,t);let n=Math.max(1,e>>1),r=Math.max(1,t>>1);this.aoA.setSize(n,r),this.aoB.setSize(n,r),this.bloom.forEach((n,r)=>n.setSize(Math.max(1,e>>r+2),Math.max(1,t>>r+2)))}set msaa(e){let t=e?2:0;this.endM.uniforms.fxaa.value=+!e,this.main.samples!==t&&(this.main.samples=t,this.main.dispose())}async compile(e,t,n){e.setRenderTarget(this.main);let r=e.compileAsync(t,n);e.setRenderTarget(null),await r}draw(e,t,n){this.quad.material=t,e.setRenderTarget(n),e.render(this.scene,this.cam)}render(e,t,n,r,i){let a=Math.round(this.size.x*this.scale),o=Math.round(this.size.y*this.scale),s=a/this.size.x;this.main.viewport.set(0,0,a,o),this.main.scissor.set(0,0,a,o),this.main.scissorTest=s<1,e.setRenderTarget(this.main),e.render(t,n);let c=e.info.render.calls,l=e.info.render.triangles,u=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1;let d=this.aoM.uniforms;d.tDepth.value=this.main.depthTexture,d.k.value=s;let f=n.projectionMatrix.elements;d.lin.value.set(-f[14],f[10]),d.ray.value.set(1/f[0],1/f[5]),d.px.value.set(1/this.aoA.width,1/this.aoA.height),d.proj.value=n.projectionMatrix.elements[5]*.5,this.draw(e,this.aoM,this.aoA);let p=this.blurM.uniforms;p.t.value=this.aoA.texture,p.dir.value.set(1/this.aoA.width,0),this.draw(e,this.blurM,this.aoB),p.t.value=this.aoB.texture,p.dir.value.set(0,1/this.aoA.height),this.draw(e,this.blurM,this.aoA);let m=this.downM.uniforms,h=this.upM.uniforms;this.bloom.forEach((t,n)=>{let r=n?this.bloom[n-1]:this.main;m.t.value=r.texture,m.px.value.set(1/r.width,1/r.height),m.first.value=+!n,m.k.value=n?1:s,this.draw(e,this.downM,t)}),e.autoClear=!1;for(let t=this.bloom.length-1;t>0;t--)h.t.value=this.bloom[t].texture,h.px.value.set(1/this.bloom[t].width,1/this.bloom[t].height),h.k.value=.95,this.draw(e,this.upM,this.bloom[t-1]);e.autoClear=!0;let g=this.endM.uniforms;g.tMain.value=this.main.texture,g.tAo.value=this.aoA.texture,g.tBloom.value=this.bloom[0].texture,g.k.value=s,g.px.value.set(1/this.size.x,1/this.size.y);let _=this.v.copy(this.sunDir).multiplyScalar(500).add(n.position).project(n),v=n.getWorldDirection(new B).dot(this.sunDir);return g.sun.value.set(_.x*.5+.5,_.y*.5+.5,v>0?gn.smoothstep(v,.35,.8)*Math.min(1,this.sunRay.g):0),g.ray.value.set(this.sunRay.r,this.sunRay.g,this.sunRay.b),g.mood.value=this.mood,g.mask.value=this.mask,g.exposure.value=r,g.time.value=i,g.aspect.value=this.size.x/this.size.y,this.draw(e,this.endM,null),e.shadowMap.autoUpdate=u,{calls:c,tris:l}}},bx=.045,xx=class{def;open=0;target=0;group=new pi;box={min:[0,0,0],max:[0,0,0]};base;constructor(e,t,n){this.def=e,this.base=e.axis===`x`?e.dir>0?0:Math.PI:e.dir>0?-Math.PI/2:Math.PI/2,this.group.position.set(...e.hinge);let r=u1(e.model).max;this.group.scale.set(e.width/r[0],e.height/r[1],1);for(let r of n.get(e.model)){let n=t[r.mat],i=new vs(r.geo,r.tintable?Cx(n,e):n);i.castShadow=i.receiveShadow=!0,this.group.add(i)}this.place()}place(){let e=this.group.rotation.y=this.base+this.def.swing*this.open,[t,n,r]=this.def.hinge,i=t+Math.cos(e)*this.def.width,a=r-Math.sin(e)*this.def.width;this.box.min=[Math.min(t,i)-bx/2,n,Math.min(r,a)-bx/2],this.box.max=[Math.max(t,i)+bx/2,n+this.def.height,Math.max(r,a)+bx/2],this.group.updateMatrixWorld()}update(e){if(this.open===this.target)return!1;let t=this.target-this.open,n=e*1.5;return this.open=Math.abs(t)<=n?this.target:this.open+Math.sign(t)*n,this.place(),this.open===this.target}reset(){this.open=this.target=0,this.place()}get moving(){return this.open!==this.target}center(e){return e.set((this.box.min[0]+this.box.max[0])/2,this.def.hinge[1]+this.def.height*.55,(this.box.min[2]+this.box.max[2])/2)}},Sx=new Map;function Cx(e,t){let n=e.uuid+t.tint.join(),r=Sx.get(n);return r||(r=e.clone(),r.onBeforeCompile=e.onBeforeCompile,r.customProgramCacheKey=e.customProgramCacheKey,r.color.multiply(new H().fromArray(t.tint)),Sx.set(n,r)),r}var wx=class{list;world;v=new B;constructor(e,t,n,r,i){this.world=i,this.list=e.map(e=>new xx(e,t,n));for(let e of this.list)r.add(e.group),i.dynamic.push(e.box)}pick(e){let t=e.getWorldDirection(new B),n=null,r=.72;for(let i of this.list){let a=e.position.y-i.def.hinge[1];if(a<.3||a>2.6)continue;let o=i.center(this.v);o.y=Math.max(i.def.hinge[1]+.4,Math.min(i.def.hinge[1]+i.def.height,e.position.y+t.y*1.2));let s=o.sub(e.position).length();if(s>2.1)continue;let c=o.divideScalar(s||1).dot(t);c>r&&(r=c,n=i)}return n}update(e,t){let n=!1;this.world.dynamic.length=0;for(let r of this.list){r.update(e)&&(n=!0);let i=r.box;t.x>i.min[0]-.25&&t.x<i.max[0]+.25&&t.z>i.min[2]-.25&&t.z<i.max[2]+.25&&t.y<i.max[1]&&t.y+1.78>i.min[1]?!r.moving&&r.open===0&&this.world.dynamic.push(i):this.world.dynamic.push(i)}return n}},Tx=class{list=[];dir=new B;v=new B;add(e,t,n,r,i,a,o){let s={pos:new B(e,t,n),r,reach:o,label:typeof i==`string`?()=>i:i,use:a};return this.list.push(s),s}remove(e){e&&(this.list=this.list.filter(t=>t!==e))}pick(e,t){e.getWorldDirection(this.dir);let n=null,r=1;for(let i of this.list){let a=this.v.copy(i.pos).sub(e.position),o=a.length();if(o>(i.reach??2.1))continue;let s=a.dot(this.dir);if(s<=0&&o>i.r)continue;let c=Math.sqrt(Math.max(0,o*o-s*s))/i.r;if(c>=r)continue;let l=i.label();l&&!t.blocked(e.position,i.pos)&&(r=c,n={thing:i,label:l})}return n}};function Ex(e){let t=new xo;return t.setAttribute(`position`,new co(e.pos,3)),t.setAttribute(`normal`,new ao(Int8Array.from(e.nor,e=>Math.round(e*127)),3,!0)),t.setAttribute(`uv`,new co(e.uv,2)),t.setAttribute(`color`,new co(e.col,3)),t.setIndex(e.idx),t}function e5(e){let t=e.lawns;if(!t.length)return null;let n=Math.min(...t.map(e=>e.x0)),r=Math.min(...t.map(e=>e.z0)),i=Math.max(...t.map(e=>e.x1)),a=Math.max(...t.map(e=>e.z1)),s=Math.max(.22,(i-n)/1400,(a-r)/1400),c=Math.ceil((i-n)/s),l=Math.ceil((a-r)/s),u=new Float32Array(c*l*2);for(let e of t){let t=Math.max(0,Math.floor((e.x0-n)/s)),i=Math.min(c,Math.ceil((e.x1-n)/s)),a=Math.max(0,Math.floor((e.z0-r)/s)),o=Math.min(l,Math.ceil((e.z1-r)/s));for(let l=a;l<o;l++)for(let a=t;a<i;a++){let t=e.h(n+(a+.5)*s,r+(l+.5)*s);t!==null&&(u[(l*c+a)*2]=t,u[(l*c+a)*2+1]=1)}}for(let e=0;e<2;e++){let e=u.slice();for(let t=1;t<l-1;t++)for(let n=1;n<c-1;n++){let r=(t*c+n)*2;if(!(e[r+1]||e[r])){for(let t of[-2,2,-2*c,2*c])if(e[r+t+1]||e[r+t]){u[r]=e[r+t];break}}}}let d=new Uint16Array(u.length);for(let e=0;e<u.length;e++)d[e]=to.toHalfFloat(u[e]);let f=new xs(d,c,l,k,g);return f.minFilter=f.magFilter=o,f.needsUpdate=!0,{map:f,box:new sr(n,r,c*s,l*s)}}var t5=`
${u4}
${d4}
${f4}
uniform sampler2D uNoise, uLawn; uniform vec4 uLawnBox, uTorch; uniform float uTime, uBox, uFogK; uniform vec2 uFwd, uFade;
attribute vec4 seed; attribute vec3 blade; // blade: сдвиг в пучке, высота 0..1
varying vec3 vC; varying float vFog;
void main() {
  vec2 c = cameraPosition.xz + uFwd * uBox * 0.3;
  vec2 g = mod(seed.xy * uBox - c + uBox * 0.5, uBox) - uBox * 0.5 + c;
  vec2 q = (g - uLawnBox.xy) / uLawnBox.zw;
  vec4 lawn = textureLod(uLawn, q, 0.0);
  float d = distance(g, cameraPosition.xz), k = fract(seed.z * 7.31), here = lawn.g * step(0.0, min(q.x, q.y)) * step(max(q.x, q.y), 1.0);
  float lush = turfAt(g, uNoise), patchy = textureLod(uNoise, g * 0.35 / 32.0 + 0.3, 0.0).r;
  #ifdef FLOWER
    float tall = step(0.47, patchy) * smoothstep(0.4, 0.8, lush) * step(0.9, lawn.g) * (0.75 + 0.5 * k);
  #else
    float tall = smoothstep(0.15, 0.75, lush - seed.w * 0.35) * smoothstep(0.25, 0.95, lawn.g) * (0.45 + 0.65 * k) * (0.55 + 1.1 * smoothstep(0.35, 0.65, patchy));
  #endif
  tall *= here * smoothstep(uFade.y, uFade.y * 0.72, d) * smoothstep(uFade.x * 0.6, uFade.x, d);
  if (tall < 0.06) { gl_Position = vec4(0.0, 0.0, 2.0, 1.0); return; }
  float a = seed.z * 6.2832, ca = cos(a), sa = sin(a);
  vec3 p = position; p.xz = mat2(ca, sa, -sa, ca) * p.xz;
  vec2 root = mat2(ca, sa, -sa, ca) * blade.xy;
  p *= vec3(1.0, tall, 1.0);
  vec3 w = vec3(g.x + root.x, lawn.r, g.y + root.y) + p;
  float wind = textureLod(uNoise, g * 0.012 + vec2(uTime * 0.018, uTime * 0.011), 0.0).r - 0.42;
  w.xz += vec2(0.8, 0.45) * (wind * 0.55 + 0.03 * sin(uTime * 2.6 + a * 3.0)) * blade.z * blade.z * tall * 0.5;
  vec4 m = viewMatrix * vec4(w, 1.0); gl_Position = projectionMatrix * m;
  vec4 sky, lamp; float st; sampleLight(w + vec3(0.0, 0.3, 0.0), sky, lamp, st);
  vec3 wv = normalize(w - cameraPosition);
  float sun = sunAt(w + vec3(0.0, 0.06, 0.0) + uSunDir * 0.12, 0.0004) * cloudShade(g, uNoise, uTime);
  // Травинка просвечивает: против солнца она ярче
  float glow = 0.42 + 0.35 * uSunDir.y + 0.9 * pow(max(0.0, dot(wv, uSunDir)), 5.0) * blade.z;
  vec3 light = uSkyLight * sky.w * 0.95 + uLampLight * lamp.w * (1.0 - st) + uSunCol * sun * glow;
  if (uTorch.w > 0.0) light += vec3(1.0, 0.87, 0.66) * uTorch.w * smoothstep(0.87, 0.965, dot(wv, uTorch.xyz)) * 0.6 / (0.7 + d * d * 0.09);
  float old = textureLod(uNoise, g * 0.6 / 32.0 + 0.7, 0.0).r;
  #ifdef FLOWER
    vec3 col = color;
  #else
    vec3 tip = mix(vec3(0.20, 0.30, 0.055), vec3(0.34, 0.40, 0.085), k);
    tip = mix(tip, vec3(0.42, 0.36, 0.19), smoothstep(0.55, 0.72, old) * 0.55 * step(0.35, seed.w) + step(0.94, seed.w) * 0.6); // прошлогодняя
    vec3 col = mix(vec3(0.035, 0.05, 0.014), tip, 0.12 + 0.88 * blade.z);
  #endif
  vC = col * light; vFog = exp(-dot(m.xyz, m.xyz) * uFogK);
}`,n5=`uniform vec3 uFog; varying vec3 vC; varying float vFog; void main() { gl_FragColor = vec4(mix(uFog, vC, vFog), 1.0); }`;function r5(e,t,n,r,i,a){let o=m1(a),s=[],c=[],l=[];for(let a=0;a<e;a++){let e=o()*6.28,a=Math.cos(e),u=Math.sin(e),d=(o()-.5)*i,f=(o()-.5)*i,p=r*(.65+o()*.6),m=p*(.18+o()*.5),h=n*(.7+o()*.6),g=s.length/3;for(let e=0;e<=t;e++){let n=e/t,r=p*(n-.12*n*n),i=m*n*n,o=h/2*(1-n**1.6);for(let l of e===t?[0]:[-1,1])s.push(a*l*o-u*i,r,u*l*o+a*i),c.push(d,f,n);if(e<t){let n=g+e*2;l.push(n,n+1,e+1===t?n+2:n+3),e+1<t&&l.push(n,n+3,n+2)}}}return{pos:s,blade:c,idx:l,col:null}}function i5(){let e=[],t=[],n=[],r=[],i=.15,a=.021,o=(n,i,a,o,s)=>(e.push(n,i,a),t.push(0,0,o),r.push(...s),e.length/3-1),s=[.13,.22,.05],c=[.95,.62,.02],l=[1,.8,.08],u=o(-.0025,0,0,0,s),d=o(.0025,0,0,0,s),f=o(.0025,i,0,1,s),p=o(-.0025,i,0,1,s);n.push(u,d,f,u,f,p);let m=o(0,.158,0,1,l),h=o(0,.142,0,1,s),g=[];for(let e=0;e<7;e++){let t=e/7*6.283;g.push(o(Math.cos(t)*a,.154,Math.sin(t)*a,1,c))}for(let e=0;e<7;e++)n.push(m,g[(e+1)%7],g[e],h,g[e],g[(e+1)%7]);return{pos:e,blade:t,idx:n,col:r}}var a5=class{group=new pi;fwd=new z;lawn;dir=new B;constructor(e,t=1){this.lawn=e.map;let n=(t,n,r,i,a,o)=>{let s=new cd,c=m1(o),l=new Float32Array(n*4);for(let e=0;e<l.length;e++)l[e]=c();s.setAttribute(`position`,new co(t.pos,3)),s.setAttribute(`blade`,new co(t.blade,3)),t.col&&s.setAttribute(`color`,new co(t.col,3)),s.setAttribute(`seed`,new Ss(l,4)),s.setIndex(t.idx),s.instanceCount=n;let u=new vs(s,new cl({side:2,defines:a?{FLOWER:1}:{},vertexColors:a,uniforms:{...Q,uLawn:{value:e.map},uLawnBox:{value:e.box},uBox:{value:r},uFade:{value:new z(...i)},uFwd:{value:this.fwd},uFog:{value:w4}},vertexShader:t5,fragmentShader:n5}));u.frustumCulled=!1,u.renderOrder=1,u.userData.sunless=!0,this.group.add(u)};n(r5(5,2,.013,.17,.2,3),Math.round(7800*t),17,[0,9.5],!1,41),n(r5(6,1,.032,.17,.5,8),Math.round(11e3*t),46,[4,28],!1,43),n(i5(),Math.round(1500*t),26,[0,15],!0,47)}update(e){e.getWorldDirection(this.dir),this.fwd.set(this.dir.x,this.dir.z).normalize()}dispose(){this.lawn.dispose();for(let e of this.group.children)e.geometry.dispose(),e.material.dispose()}},o5=null;function s5(){if(o5)return o5;let t=new Uint8Array(64**3*2),n=m1(77),r=e=>Array.from({length:e**3},()=>[n(),n(),n()]),i=(e,t,n,r,i)=>{let a=n*t,o=r*t,s=i*t,c=Math.floor(a),l=Math.floor(o),u=Math.floor(s),d=9;for(let n=-1;n<2;n++)for(let r=-1;r<2;r++)for(let i=-1;i<2;i++){let f=e[((u+i+t)%t*t+(l+r+t)%t)*t+(c+n+t)%t];d=Math.min(d,(c+n+f[0]-a)**2+(l+r+f[1]-o)**2+(u+i+f[2]-s)**2)}return 1-Math.min(1,Math.sqrt(d))},a=r(4),s=r(8),c=r(14);for(let e=0;e<64;e++)for(let n=0;n<64;n++)for(let r=0;r<64;r++){let o=r/64,l=n/64,u=e/64,d=((e*64+n)*64+r)*2,f=i(s,8,o,l,u),p=i(c,14,o,l,u);t[d]=(i(a,4,o,l,u)*.62+f*.38)*255,t[d+1]=(f*.55+p*.45)*255}return o5=new dr(t,64,64,64),o5.format=k,o5.minFilter=o5.magFilter=o,o5.wrapS=o5.wrapT=o5.wrapR=e,o5.unpackAlignment=1,o5.needsUpdate=!0,o5}var c5=5,l5=400,u5=440,d5=class{group=new pi;smoke=0;blast=999;body;smokeM;plume;glow;spark;quad;fx=[];whole;ruin;target=new lr(l5,u5,{type:g,depthBuffer:!1});scene=new Si;cam=new ad(-1,1,1,-1,0,1);band=0;clock=0;shared;constructor(e){let t=new H,n=()=>({pos:[],nor:[],col:[],idx:[]}),r=n(),i=n(),a=n(),o=(e,n,i,a,o,s=r)=>{let c=s.pos.length/3,l=e.getAttribute(`position`),u=e.getAttribute(`normal`),d=e.getIndex();for(let e=0;e<l.count;e++)s.pos.push(l.getX(e)+n,l.getY(e)+i,l.getZ(e)+a),s.nor.push(u.getX(e),u.getY(e),u.getZ(e)),t.setHex(typeof o==`number`?o:o(l.getY(e)+i)),s.col.push(t.r,t.g,t.b);for(let e=0;e<d.count;e++)s.idx.push(d.getX(e)+c);e.dispose()},s=(e,t,n,i,a,s,c,l=r)=>o(new Sc(i,a,s),e,t+a/2,n,c,l);for(let e of[-1,1]){s(e*27,0,0,34,20,26,0x9a9890),s(e*27,20,-2,22,13,18,0xa8a59b,e>0?i:r),s(e*27,0,15,40,12,10,9210757);for(let t=0;t<6;t++)s(e*27-14+t*5.6,5,20.1,3,5,.2,4870744);for(let t=0;t<5;t++)s(e*27-13+t*6.5,14,13.1,1.2,5,.3,8289398)}let c=m1(19);for(let e=0;e<34;e++){let t=c()*6.28,n=new Sc(1.5+c()*5,1+c()*8*(c()>.5?1:.35),.8+c()*3);n.rotateZ((c()-.5)*1.3),n.rotateX((c()-.5)*1.1),o(n,27+Math.cos(t)*(6+c()*5),20+c()*4,-2+Math.sin(t)*(5+c()*4),[6051920,4604476,7236192][e%3],a)}s(0,0,4,22,15,20,9407878),s(0,0,22,108,9,12,0x98968c),s(70,0,10,18,6,14,8355960),s(-72,0,14,22,8,10,8815740);let l=e=>e>34&&Math.floor((e-34)/7)%2==0?0xa03a30:0xcfcac0;for(let e=0;e<11;e++)o(new Cc(2.1-e*.07,2.17-e*.07,7,12),0,14+e*7+3.5-7,0,l(14+e*7-3));for(let e of[40,60,78])o(new Cc(2.7,2.7,.5,14),0,e,0,6973024);for(let[e,t]of[[-120,-20],[-172,-46]]){let n=[];for(let e=0;e<=16;e++){let t=e/16,r=t*56;n.push(new z(15+12*(1-Math.min(1,t/.72))**1.7+Math.max(0,t-.72)*8,r))}o(new wc(n,36),e,0,t,0xb4b0a6)}for(let e of[96,112,128])s(e,0,24,.7,26,.7,5593178),s(e,21,24,9,.5,.5,5593178),s(e,17,24,7,.4,.4,5593178);this.shared={uSkyLight:Q.uSkyLight,uSunDir:Q.uSunDir,uSunCol:Q.uSunCol,uTime:Q.uTime,uNoise:Q.uNoise,uFog:{value:w4},uK:{value:0},uBlast:{value:999},uClock:{value:0},uPuff:{value:s5()},uYaw:{value:e.yaw}};let u=this.shared;this.body=new cl({side:2,uniforms:u,vertexShader:`attribute vec3 color; varying vec3 c, n, p; void main() { c = color; n = normalize(mat3(modelMatrix) * normal); p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        varying vec3 c, n, p; uniform vec3 uSkyLight, uSunDir, uSunCol, uFog; uniform float uK, uTime, uBlast; uniform sampler2D uNoise;
        void main() {
          vec3 m = normalize(n); float dirt = texture2D(uNoise, vec2(p.x + p.z, p.y * 0.35) * 0.012).r;
          vec3 k = c * c * (0.75 + 0.5 * dirt) * (uSkyLight * (0.55 + 0.35 * m.y) + uSunCol * 0.62 * max(0.0, dot(m, uSunDir)));
          vec3 hot = vec3(27.0, 24.0, -1.0); float r = length((p - hot) * vec3(1.0, 1.1, 1.0)), soot = uK * smoothstep(34.0, 8.0, r);
          k *= 1.0 - 0.86 * soot * (0.55 + 0.45 * dirt);
          float flick = 0.72 + 0.28 * sin(uTime * 7.0 + 3.0 * sin(uTime * 2.3)), ny = texture2D(uNoise, vec2(p.x + p.z, p.y - uTime * 1.2) * 0.022).r;
          k += vec3(1.0, 0.30, 0.05) * uK * (smoothstep(26.0, 4.0, r) * (0.10 + 1.5 * smoothstep(0.5, 0.68, ny)) + 0.035 * smoothstep(60.0, 8.0, r)) * flick;
          k += vec3(3.0, 1.5, 0.5) * exp(-uBlast * 1.4) * smoothstep(140.0, 0.0, r);
          gl_FragColor = vec4(mix(k, uFog, 0.46 + 0.2 * smoothstep(16.0, 0.0, p.y) - 0.3 * min(1.0, soot)), 1.0);
        }`});let d=e=>{let t=new xo;t.setAttribute(`position`,new co(e.pos,3)),t.setAttribute(`normal`,new co(e.nor,3)),t.setAttribute(`color`,new co(e.col,3)),t.setIndex(e.idx);let n=new vs(t,this.body);return n.renderOrder=4,n.frustumCulled=!1,n.userData.sunless=!0,this.group.add(n),n};d(r),this.whole=d(i),this.ruin=d(a),this.smokeM=new cl({depthTest:!1,depthWrite:!1,uniforms:u,vertexShader:`varying vec2 v; void main() { v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        precision highp sampler3D;
        varying vec2 v; uniform sampler3D uPuff; uniform vec3 uSkyLight, uSunDir, uSunCol, uFog; uniform float uK, uClock, uBlast, uYaw;
        // Местные метры: очаг в нуле, y вверх, ветер вдоль +x
        const float W = 340.0, H = 330.0;
        vec3 axis(float y) { float t = y / H; return vec3(150.0 * pow(t, 1.55), 0.0, 26.0 * t * t); }
        float wide(float y) { float t = y / H; return 15.0 + 78.0 * pow(t, 0.82) + 22.0 * smoothstep(0.6, 0.95, t); }
        float density(vec3 p, bool fine) {
          float y = p.y; if (y < -6.0) return 0.0;
          vec3 c = axis(max(y, 0.0)); float w = wide(max(y, 0.0)), top = H * (0.06 + 0.94 * uK);
          float r = length((p.xz - c.xz)) / w;
          // Клубы поднимаются и выворачиваются наружу, вверху они крупнее
          vec3 q = vec3(p.x - c.x * 0.75, y - uClock * 10.5, p.z) / 78.0; q.y -= r * r * 0.22;
          float a = textureLod(uPuff, q, 0.0).r, d = 1.22 - r * 1.02 - (1.0 - a) * 0.98;
          if (fine && d > -0.2) d -= (1.0 - textureLod(uPuff, q * 2.7 + vec3(0.0, -uClock * 0.035, 0.3), 0.0).g) * 0.34 - 0.10;
          d *= smoothstep(top * 1.05, top * 0.78, y + (a - 0.5) * 60.0);
          // Второй взрыв: растущий шар, который темнеет и вливается в столб
          if (uBlast < 14.0) {
            float R = 62.0 * (1.0 - exp(-uBlast * 0.85)) + 3.0 * uBlast + 1.0; vec3 o = vec3(2.0 + uBlast * 2.0, 8.0 + uBlast * 9.0, 0.0);
            float s = length((p - o) * vec3(1.0, 1.15, 1.0)) / R, n = textureLod(uPuff, (p - o) / (R * 1.9) + vec3(0.0, -uBlast * 0.03, 0.0), 0.0).r;
            d = max(d, (1.15 - s - (1.0 - n) * 0.75) * smoothstep(14.0, 8.0, uBlast));
          }
          return clamp(d * 3.4, 0.0, 1.0);
        }
        void main() {
          vec3 p0 = vec3((v.x - 0.26) * W, v.y * H - 4.0, 0.0);
          float top = H * (0.06 + 0.94 * uK) + 30.0;
          vec3 c = axis(max(p0.y, 0.0)); float w = wide(max(p0.y, 0.0)) * 1.12; if (uBlast < 14.0) w = max(w, 95.0);
          float dx = p0.x - c.x; if (abs(dx) > w || (p0.y > top && uBlast > 14.0)) { gl_FragColor = vec4(0.0); return; }
          float span = sqrt(max(1.0, w * w - dx * dx));
          vec3 sun = vec3(uSunDir.x * cos(uYaw) - uSunDir.z * sin(uYaw), uSunDir.y, uSunDir.x * sin(uYaw) + uSunDir.z * cos(uYaw));
          const int N = 30; float step_ = 2.0 * span / float(N), jit = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(0.0671, 0.00584))));
          vec3 col = vec3(0.0); float T = 1.0;
          for (int i = 0; i < N; i++) {
            vec3 p = vec3(p0.xy, c.z + span - (float(i) + jit) * step_);
            float d = density(p, true); if (d < 0.01) continue;
            float s1 = density(p + sun * 9.0, false), s2 = density(p + sun * 24.0, false), up = density(p + vec3(0.0, 14.0, 0.0), false);
            float shade = exp(-(s1 * 1.5 + s2 * 1.9)), amb = 0.25 + 0.75 * exp(-up * 1.8), age = clamp(p.y / H, 0.0, 1.0);
            vec3 alb = mix(vec3(0.016, 0.014, 0.013), vec3(0.17, 0.155, 0.135), smoothstep(0.02, 0.95, age));
            vec3 l = alb * (uSkyLight * amb * 1.1 + uSunCol * shade * 1.9);
            // Огонь в основании подсвечивает клубы изнутри и снизу
            float fire = exp(-max(p.y, 0.0) / 13.0), under = clamp(0.35 + (density(p + vec3(0.0, 6.0, 0.0), false) - density(p - vec3(0.0, 7.0, 0.0), false)) * 1.3, 0.0, 1.0);
            float core = smoothstep(0.25, 0.75, textureLod(uPuff, vec3(p.x, p.y - uClock * 26.0, p.z) / 34.0, 0.0).g);
            l += vec3(1.9, 0.50, 0.07) * fire * (0.25 + 1.5 * core) * uK + vec3(0.75, 0.19, 0.03) * exp(-max(p.y, 0.0) / 34.0) * under * 0.42 * uK;
            if (uBlast < 9.0) { // раскалённое нутро шара
              float R = 62.0 * (1.0 - exp(-uBlast * 0.85)) + 3.0 * uBlast + 1.0; vec3 o = vec3(2.0 + uBlast * 2.0, 8.0 + uBlast * 9.0, 0.0);
              float heat = exp(-uBlast * 0.62) * smoothstep(1.15, 0.2, length(p - o) / R);
              l += mix(vec3(1.8, 0.42, 0.05), vec3(5.0, 2.8, 1.1), heat) * heat * 2.6;
            }
            float a = 1.0 - exp(-d * step_ * 0.115);
            col += T * a * l; T *= 1.0 - a; if (T < 0.02) break;
          }
          float A = 1.0 - T, haze = 0.10 + 0.30 * smoothstep(40.0, H, p0.y);
          col = mix(col, uFog * A, haze);
          float edge = smoothstep(0.0, 0.05, v.x) * smoothstep(1.0, 0.93, v.x) * smoothstep(1.0, 0.86, v.y);
          gl_FragColor = vec4(col, A) * edge;
        }`});let f=new vs(new Tc(2,2),this.smokeM);f.frustumCulled=!1,this.scene.add(f),this.plume=new cl({transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,uniforms:{t:{value:this.target.texture}},vertexShader:`varying vec2 q; void main() { q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 q; uniform sampler2D t; void main() { gl_FragColor = texture2D(t, q); if (gl_FragColor.a < 0.004) discard; }`});let p=new Tc(340,330);p.translate(81.6,161,0),this.quad=new vs(p,this.plume),this.quad.position.set(27,24,2),this.quad.renderOrder=5,this.glow=new cl({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:u,vertexShader:`varying vec2 q; void main() { q = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        varying vec2 q; uniform float uK, uTime, uBlast; uniform vec3 uSkyLight;
        void main() {
          float r = length(q * vec2(1.0, 1.25)), f = 0.8 + 0.2 * sin(uTime * 6.1 + 2.0 * sin(uTime * 1.7)), dusk = 1.0 + 2.2 * (1.0 - smoothstep(0.1, 0.4, uSkyLight.g));
          vec3 c = vec3(0.60, 0.17, 0.03) * uK * f * dusk * (0.17 * exp(-r * r * 9.0) + 0.45 * exp(-r * r * 110.0)) * smoothstep(1.0, 0.6, r);
          float R = uBlast * 0.42, ring = smoothstep(0.05, 0.0, abs(length(q) - R)) * smoothstep(1.0, 0.5, R) * step(uBlast, 3.0);
          c += vec3(0.6, 0.5, 0.4) * ring * 0.5 + vec3(5.0, 2.6, 1.0) * exp(-uBlast * 1.5) * exp(-r * r * 5.0) * smoothstep(1.0, 0.6, r);
          gl_FragColor = vec4(c, 1.0);
        }`});let m=new vs(new Tc(300,240),this.glow);m.position.set(27,34,6),m.renderOrder=6;let h=new Float32Array(510),g=m1(5);for(let e=0;e<h.length;e++)h[e]=g();let _=new xo;_.setAttribute(`position`,new ao(h,3)),this.spark=new cl({transparent:!0,depthWrite:!1,blending:2,uniforms:u,vertexShader:`
        uniform float uK, uTime, uBlast; varying float a;
        void main() {
          vec3 s = position; bool shard = s.z > 0.62 && uBlast < 9.0;
          float life = fract(uTime * (0.10 + 0.16 * s.x) + s.y); vec3 p;
          if (shard) { // обломки второго взрыва летят по дуге
            float an = s.x * 6.28, v = 22.0 + 34.0 * s.y, t = uBlast;
            p = vec3(cos(an) * v * 0.8 * t, 6.0 + v * t - 6.5 * t * t, sin(an) * v * 0.5 * t); a = step(0.0, p.y + 8.0) * exp(-t * 0.35) * 1.6;
          } else { p = vec3((s.x - 0.5) * 16.0 + life * life * 26.0 + 5.0 * sin(uTime * 1.3 + s.z * 30.0) * life, life * (16.0 + 30.0 * s.z), (s.z - 0.5) * 14.0); a = 0.55 * uK * pow(1.0 - life, 2.0) * smoothstep(0.0, 0.1, life); }
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p + vec3(27.0, 24.0, 4.0), 1.0);
          gl_PointSize = shard ? 3.2 : 1.1 + 1.0 * s.x;
        }`,fragmentShader:`varying float a; void main() { float r = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vec3(3.2, 1.05, 0.2) * a * smoothstep(0.5, 0.1, r), 1.0); }`});let v=new hc(_,this.spark);v.frustumCulled=!1,v.renderOrder=7,this.fx=[this.quad,m,v],this.group.add(...this.fx),this.group.position.set(e.x,-1,e.z),this.group.rotation.y=e.yaw,this.group.scale.setScalar(e.s),this.update(null,0)}explode(){this.blast=0}update(e,t){this.blast=Math.min(999,this.blast+t),this.clock+=t;let n=this.smoke>.01,r=this.shared;r.uK.value=this.smoke,r.uBlast.value=this.blast;for(let e of this.fx)e.visible=n;if(this.whole.visible=!n,this.ruin.visible=n,!e||!n)return;let i=this.blast<5,a=this.target;(this.band===0||i)&&(r.uClock.value=this.clock);let o=Math.ceil(u5/c5),s=e.autoClear;a.scissorTest=!i,a.scissor.set(0,this.band*o,l5,o),a.viewport.set(0,0,l5,u5),e.autoClear=!1,e.setRenderTarget(a),e.render(this.scene,this.cam),e.setRenderTarget(null),e.autoClear=s,this.band=i?0:(this.band+1)%c5}prime(e){for(let t=0;t<c5;t++)this.update(e,0)}dispose(){this.group.traverse(e=>{(e instanceof vs||e instanceof hc)&&e.geometry.dispose()});for(let e of[this.body,this.smokeM,this.plume,this.glow,this.spark])e.dispose();this.target.dispose()}},f5={forest:{x:640,z:-60,s:1.7,yaw:-1.45},station:{x:122,z:-90,s:1.05,yaw:-.95},garages:{x:-330,z:-60,s:1.3,yaw:1.5},road:{x:-330,z:-60,s:1.4,yaw:1.5},home:{x:-152,z:300,s:1.2,yaw:.45},district:{x:-330,z:30,s:1.35,yaw:1.5},center:{x:-300,z:120,s:1.25,yaw:1.2}};function p5(e,t){let n=[],r=[],i=[],a=[];for(let o=0;o<2;o++){let s=o*Math.PI/2,c=Math.cos(s)*e,l=Math.sin(s)*e,u=o*4;n.push(-c,0,-l,c,0,l,c,t,l,-c,t,-l),i.push(0,0,1,0,1,1,0,1);for(let e=0;e<4;e++)r.push(0,1,0);a.push(u,u+1,u+2,u,u+2,u+3)}let o=new xo;return o.setAttribute(`position`,new co(n,3)),o.setAttribute(`normal`,new co(r,3)),o.setAttribute(`uv`,new co(i,2)),o.setIndex(a),o}function m5(e){let t=new vc(e);return t.colorSpace=pt,t}function h5(e,t){let n=e.children.filter(e=>e instanceof vs&&e.name===`far0`),r=new fr().makeRotationY(-Math.PI).multiply(new fr().makeTranslation(-4,0,-88));for(let[t,i,a]of[[14,168,Math.PI],[70,190,2.6],[-90,-125,.5],[60,-130,0]]){let o=new fr().makeRotationY(a).setPosition(t,0,i).multiply(r);for(let t of n){let n=t.clone();n.matrix.copy(o).multiply(t.matrix),n.matrixWorldNeedsUpdate=!0,e.add(n)}}let i=m1(64),a=new fr,o=new _n,s=new B(0,1,0),c=new rc(p5(.5,1),t.card(m5(r8())),420);for(let e=0;e<420;){let t=(i()-.5)*420,n=(i()-.5)*420;if(Math.abs(t)<49&&n>-28&&n<52||Math.abs(t)<46&&n>76&&n<100||Math.abs(t)<85&&n>-56&&n<-13||Math.abs(t)>60&&Math.abs(t)<80&&n>20&&n<76||n>8&&n<16&&Math.abs(t)<82||Math.abs(Math.abs(t)-43)<5&&n>0&&n<112)continue;let r=7+i()*7;a.compose(new B(t,-.1,n),o.setFromAxisAngle(s,i()*3.14),new B(r*.9,r,r*.9)),c.setMatrixAt(e++,a)}c.renderOrder=3,c.userData.sunless=!0,e.add(c)}function g5(e,t){if(e.idx.length<6e3)return[e];let n=new Map;for(let r=0;r<e.idx.length;r+=3){let i=e.idx[r]*3,a=e.idx[r+1]*3,o=e.idx[r+2]*3,s=`${Math.floor((e.pos[i]+e.pos[a]+e.pos[o])/3/t)},${Math.floor((e.pos[i+2]+e.pos[a+2]+e.pos[o+2])/3/t)}`,c=n.get(s);c||n.set(s,c={g:{mat:e.mat,zone:e.zone,pos:[],nor:[],uv:[],col:[],idx:[]},ids:new Map});for(let t=0;t<3;t++){let n=e.idx[r+t],i=c.ids.get(n);i===void 0&&(i=c.ids.size,c.ids.set(n,i),c.g.pos.push(e.pos[n*3],e.pos[n*3+1],e.pos[n*3+2]),c.g.nor.push(e.nor[n*3],e.nor[n*3+1],e.nor[n*3+2]),c.g.uv.push(e.uv[n*2],e.uv[n*2+1]),c.g.col.push(e.col[n*3],e.col[n*3+1],e.col[n*3+2])),c.g.idx.push(i)}}return[...n.values()].map(e=>e.g)}function _5(e,t,n){if(n===`forest`){v5(e,t);return}let r=m1(91),i=m5(r8()),a=new fr,o=new _n,s=new B(0,1,0),c=t.card(i),l=p5(.5,1);for(let t=0;t<14;t++){let n=new rc(l,c,170);for(let e=0;e<170;e++){let i=-60+t*94+r()*94,c=r()>.5?1:-1,l=44+r()**1.4*95,u=c>0&&Math.abs(i-420)<55?14:0,d=X(i)+c*(l+u),f=8+r()*7;a.compose(new B(i,my(i,d)-.3,d),o.setFromAxisAngle(s,r()*3.14),new B(f*.85,f,f*.85)),n.setMatrixAt(e,a)}n.computeBoundingSphere(),n.renderOrder=3,n.userData.sunless=!0,n.name=`forest`,e.add(n)}}function v5(e,t){let n=m1(92),r=new fr,i=new _n,a=new B(0,1,0),o=p5(.5,1),s=[t.card(m5(i8(!1))),t.card(m5(i8(!0)))];for(let t=0;t<6;t++)for(let c of[0,1]){let l=[];for(let e=0;e<260;e++){let e=-60+t*95+n()*95,o=n()>.5?1:-1,s=xy(Math.min(e,440))+o*(27+n()**1.5*110),u=8+n()*7,d=gn.smoothstep(e,100,170)*.85;+(n()<d)!==c||Math.abs(e-313)<15+Math.abs(s)*.12||Math.abs(e-400)<2||l.push(r.clone().compose(new B(e,(Math.abs(s)<98?wy(e,s):4)-.4,s),i.setFromAxisAngle(a,n()*3.14),new B(u*.6,u,u*.6)))}if(!l.length)continue;let u=new rc(o,s[c],l.length);l.forEach((e,t)=>u.setMatrixAt(t,e)),u.computeBoundingSphere(),u.renderOrder=3,u.userData.sunless=!0,u.name=`forest`,e.add(u)}}var y5=class e{id;map;scene=new Si;colliders;player;doors;things=new Tx;keys;halos;motes;grass;dust=0;lawns;lightSet;base;plant;props;kit;static async load(t,n){let r=await(await fetch(`./light/${t}.bin`)).arrayBuffer();return new e(t,n,r)}constructor(e,t,n){this.id=e,this.kit=t,this.map=a4[e];let{mats:r,models:i}=t,a=this.scene;this.lightSet=c8(this.map,n),l8(this.lightSet),Q.uHome.value=+(e===`home`);let o=o4(e);for(let t of o.geos.values())for(let n of g5(t,e===`road`?90:e===`forest`?70:32))this.addMesh(n);if(o.decals.length){let e=a8(o.decals,r.sign);e.renderOrder=4,a.add(e)}sx(o.props,i,r,a),this.keys=new v4(o.lamps,a,this.map),this.halos=_4(o.lamps),this.motes=g4(),a.add(this.halos,this.motes),e===`home`&&h5(a,r),(e===`road`||e===`forest`)&&_5(a,r,e),this.lawns=o.lawns;let s=this.map.open?e5(o):null;this.grass=s?new a5(s):null,this.grass&&a.add(this.grass.group);let c=f5[e];this.plant=c?new d5(c):null,this.plant&&(a.add(this.plant.group),t.sky.smoke.set(c.x,0,c.z)),a.background=t.sky.texture,a.fog=new xi(w4,.003),this.props=a.children.filter(t=>t instanceof vs&&(e===`home`?!!t.userData.floor||b5(t):!!t.name)),this.colliders=new mx(o.solids),this.player=new gx(this.colliders,this.map),this.doors=new wx(o.doors,r,i,a,this.colliders),this.base=new Set(a.children)}activate(){l8(this.lightSet),Q.uHome.value=+(this.id===`home`);let e=f5[this.id];e&&this.kit.sky.smoke.set(e.x,0,e.z)}reset(){this.free(this.scene.children.filter(e=>!this.base.has(e))),this.things.list=[],this.colliders.extra=[],this.colliders.people=[],this.dust=0;for(let e of this.doors.list)e.reset();let e=this.player;e.keys.clear(),e.frozen=!1,e.trauma=e.strain=0,this.plant&&(this.plant.smoke=0,this.plant.blast=999)}free(e){let t=new Set;for(let e of this.kit.models.values())for(let n of e)t.add(n.geo);for(let n of e)n.traverse(e=>{e instanceof rc&&e.dispose(),(e instanceof vs||e instanceof hc)&&!t.has(e.geometry)&&e.geometry.dispose(),(e instanceof id||e instanceof nd)&&e.dispose()}),this.scene.remove(n)}addMesh(e){let t=cx(Ex(e),this.kit.mats[e.mat]),n=e.zone.startsWith(`far`);t.castShadow=!n&&e.mat!==`glass`&&e.mat!==`lamp`&&e.mat!==`carglass`&&e.zone!==`ground`,t.receiveShadow=!n,t.matrixAutoUpdate=!1,t.name=e.zone,t.userData.floor=Number(/^(?:flat|stair)(\d+)/.exec(e.zone)?.[1]??0),t.renderOrder=e.mat===`glass`?5:n?3:e.zone===`ground`?2:+!!/^(flat|stair)/.test(e.zone),this.scene.add(t)}onLawn(e,t){return this.lawns.some(n=>e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1&&n.h(e,t)!==null)}spawn(e,t,n,r,i=0,a){let o=new pi;for(let t of this.kit.models.get(e)){let e=new vs(t.geo,a&&t.tintable?Cx(this.kit.mats[t.mat],{tint:a}):this.kit.mats[t.mat]);e.castShadow=t.mat!==`clear`,e.userData.sunless=!0,e.receiveShadow=!0,e.renderOrder=this.kit.mats[t.mat].transparent?6:1,o.add(e)}return o.position.set(t,n,r),o.rotation.y=i,this.scene.add(o),o}shape(e){let t=new h1,n=new pi;e(t);for(let e of t.geos.values()){let t=new vs(Ex(e),this.kit.mats[e.mat]);t.castShadow=e.mat!==`glass`,t.receiveShadow=!0,t.renderOrder=e.mat===`glass`?5:1,n.add(t)}return this.scene.add(n),n}paper(e){let t=new pi,n=a8([{sign:e,pos:[0,0,0],yaw:0}],this.kit.mats.sign);return n.renderOrder=7,t.add(n),this.scene.add(t),t}light(e){this.scene.updateMatrixWorld(),this.kit.sun.render(this.kit.renderer,this.scene,this.map,e)}cull(e){this.id===`home`?x5(this.props,e):C5(this.map,this.props,e)}dispose(){this.free([...this.scene.children]);for(let e of this.lightSet.tex)for(let t of e)t.dispose();this.plant?.dispose(),this.grass?.dispose(),this.halos.material.dispose(),this.motes.material.dispose(),this.scene.clear()}},b5=e=>/^(s0|s2|roof|treesBack|far3)$/.test(e.name)?e.userData.behind=!0:e.userData.behind=e.name===`far0`&&e.matrix.elements[14]<0;function x5(e,t){let n=Math.abs(t.x)<31.5&&Math.abs(t.z)<5.3,r=Math.floor((t.y-1.6+.4)/2.8)+1,i=n&&Math.abs(t.x)<1.5,a=n&&t.x<=-1.5&&t.x>-10.6,o=(i||a)&&t.y<26;for(let s of e){if(s.userData.behind){s.visible=!o;continue}let e=s.userData.floor,c=s.userData.prop,l=Math.abs(e-r),u=s.userData.order??=s.renderOrder;s.renderOrder=n&&u<5?-1:u,s.visible=s.name[0]===`s`?i?l<=2:a?l<=1:!c||t.distanceTo(S5.set(0,e*2.8,4))<15:i?l<=1:a?l===0||!c&&l<=1:!c||t.distanceTo(S5.set(-6,e*2.8-.4,4))<15}}var S5=new B;function C5(e,t,n){for(let r of t)r.visible=!e.sees||e.sees(r.name,n.x,n.y,n.z),!r.visible||!r.userData.prop||r instanceof rc||(r.geometry.boundingSphere||r.geometry.computeBoundingSphere(),r.visible=n.distanceTo(r.position)<r.geometry.boundingSphere.radius+(r.userData.leaf?200:55))}var w5=4096,T5=4096,E5=class e{target;cam=new ad(-1,1,1,-1,1,2);solid=new os({side:2,colorWrite:!1});clip=new fr().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);constructor(){let e=new yc(w5,T5,m);e.compareFunction=515,e.minFilter=e.magFilter=o,this.target=new lr(w5,T5,{depthTexture:e,generateMipmaps:!1,type:l,format:D}),Q.uSunMap.value=e}static direction(e,t=new B){let n=e%1440,r=n<325||n>1225,i=r?.35:gn.clamp((n-330)/890,0,1),a=gn.lerp(-.25,Math.PI+.2,i),o=r?.75:.13+.78*Math.sin(Math.PI*i)**.85;return t.set(Math.cos(a)*Math.cos(o),Math.sin(o),(Math.sin(a)*.75+.18)*Math.cos(o)).normalize()}render(t,n,r,i){let a=e.direction(i,Q.uSunDir.value),o=r.sun??r.bounds,s=this.cam,c=new B,l=new B((o.x0+o.x1)/2,8,(o.z0+o.z1)/2);s.position.copy(l).addScaledVector(a,300),s.up.set(0,1,0),s.lookAt(l),s.updateMatrixWorld();let u=s.matrixWorld.clone().invert(),d=[1e9,1e9,1e9],f=[-1e9,-1e9,-1e9];for(let e of[o.x0-14,o.x1+14])for(let t of[-1,27])for(let n of[o.z0-14,o.z1+14])c.set(e,t,n).applyMatrix4(u).toArray().forEach((e,t)=>{d[t]=Math.min(d[t],e),f[t]=Math.max(f[t],e)});s.left=d[0],s.right=f[0],s.bottom=d[1],s.top=f[1],s.near=1,s.far=-d[2]+1,s.updateProjectionMatrix(),Q.uSunMat.value.copy(this.clip).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse.copy(u)),Q.uSunTexel.value=Math.max(f[0]-d[0],f[1]-d[1])/w5;let p=[],m=[],h=new Map;n.traverse(e=>{let t=e;if(!t.isMesh&&!e.isPoints&&!e.isLight)return;if(h.set(e,e.visible),e.userData.leaf){m.push(e),e.visible=!1;return}let n=e.name.startsWith(`far`);e.isLight||!(t.castShadow||n)||e.userData.sunless?(p.push(e),e.visible=!1):e.visible=!0});let g=t.getRenderTarget(),_=t.shadowMap.autoUpdate,v=n.background,y=n.fog,b=t.autoClear;t.shadowMap.autoUpdate=!1,n.background=null,n.fog=null,Q.uSunMap.value=null,t.setRenderTarget(this.target),t.clear(),t.autoClear=!1,n.overrideMaterial=this.solid,t.render(n,s),n.overrideMaterial=null;for(let e of h.keys())e.visible=!1;for(let e of m)e.visible=!0;Q.uShade.value=1,t.render(n,s),Q.uShade.value=0;for(let[e,t]of h)e.visible=t;t.autoClear=b,t.setRenderTarget(g),n.background=v,n.fog=y,t.shadowMap.autoUpdate=_,Q.uSunMap.value=this.target.depthTexture}},e7=[{clip:`news_japan`,source:`Интерфакс`,title:`В семи префектурах Японии объявлено предупреждение о возможном мегаземлетрясении`},{clip:`news_transit`,source:`Новости ООН`,title:`В ООН начали работу над упрощением транзита для стран без выхода к морю`,image:`https://global.unitednations.entermediadb.net/assets/mediadb/services/module/asset/downloads/preset/Collections/Embargoed/27-09-2021_UN-News_Panama.jpg/image560x340cropped.jpg`},{clip:`news_geneva`,source:`Новости ООН`,title:`В Женеве открылся центр помощи странам, столкнувшимся с чрезвычайными ситуациями`,image:`https://global.unitednations.entermediadb.net/assets/mediadb/services/module/asset/downloads/preset/Collections/Production%20Library/2026/12/18-12-2026_Geneva_View%20F.jpg/image560x340cropped.jpg`},{clip:`news_ai`,source:`Новости ООН`,title:`Кто заплатит за знания, на которых учится искусственный интеллект?`,image:`https://global.unitednations.entermediadb.net/assets/mediadb/services/module/asset/downloads/preset/Collections/Embargoed/2026/09/08-09-2026_Adobe_Data_Centre.jpg/image560x340cropped.jpg`},{clip:`news_france`,source:`Интерфакс`,title:`Порядок на акциях протеста во Франции будут охранять около 70 тысяч силовиков`,image:`https://www.interfax.ru/ftproot/textphotos/2026/12/19/Protests1200.jpg`},{clip:`news_lebanon`,source:`Новости ООН`,title:`Совбез ООН определил порядок завершения миссии миротворцев в Ливане`},{clip:`news_unicef`,source:`Новости ООН`,title:`ЮНИСЕФ сообщил о помощи миллиону детей в Афганистане`},{clip:`news_reform`,source:`Новости ООН`,title:`Генсек ООН представил заключительный доклад о реформах организации`},{clip:`news_hockey`,source:`РБК`,title:`Суд в Швейцарии отклонил просьбу IIHF приостановить решение о допуске сборных России`,image:`https://s0.rbk.ru/v6_top_pics/media/img/5/14/137976074356145.jpeg`}],t7=[{clip:`ad_rug`,image:`rug`,title:`КОВРЫ «ВОСТОК»`,lines:[`На стену, на пол и на память`,`Заводской рынок, 2-й ряд`],badge:`спросить Раису`,hue:[`#7a1712`,`#e9c46a`]},{clip:`ad_sofa`,image:`sofa`,title:`ДИВАН «УЮТ»`,lines:[`Раскладывается раз и навсегда!`,`ул. Строителей, 3`],badge:`2-я подушка бесплатно`,hue:[`#1c4f3a`,`#ffe08a`]},{clip:`ad_taxi`,image:`taxi`,title:`ТАКСИ «СНЕЖОК»`,lines:[`Приедем, если заведёмся`],phone:`2-22-22`,hue:[`#1b3d7a`,`#ffd23f`]},{clip:`ad_garage`,image:`garage`,title:`ГСК «МЕТАЛЛИСТ»`,lines:[`Сухо. Темно.`,`Никто не найдёт.`],hue:[`#0c0c0e`,`#d8d2c4`],film:!0},{clip:`ad_lift`,image:`lift`,title:`ФИРМА «ПОДЪЁМ»`,lines:[`Любой лифт за 1 день*`,`* кроме вашего`],hue:[`#4a2a6a`,`#f2efe2`]},{clip:`ad_tea`,image:`tea`,title:`ЧАЙ «ПОДЪЕЗДНЫЙ»`,lines:[`Крепкий, как батарея`,`Горячий, когда дадут воду`],hue:[`#5a2c10`,`#ffd9a0`]}],n7=512,r7=416,i7=`#14284a`,a7=`#0a1428`,o7=`#9c1f1c`,s7=`#e9e6da`,c7=class{texture;glow=new H(0,0,0);on=!1;onUrgent=null;aired=0;urgentAt=-1;special=null;g;probe;all=[];program=[];shots=new Map;live=!1;shown=0;cut=!1;blend=0;spare=0;pics=new Map;i=0;t=0;drawn=0;ticker=0;speaking=!1;clip=null;turn=0;line=``;lineWidth=1;sound;constructor(e){this.sound=e;let t=(e,t,n=!1)=>{let r=document.createElement(`canvas`);return r.width=e,r.height=t,r.getContext(`2d`,{willReadFrequently:n})};this.g=t(n7,r7,!0),this.probe=t(4,4,!0),this.texture=new vc(this.g.canvas),this.texture.colorSpace=pt,this.texture.generateMipmaps=!0,this.texture.minFilter=c}get hasNews(){return this.program.length>0}start(){for(let e of[...t7.map(e=>e.image),`weather`,`aes`]){let t=new Image;t.onload=()=>this.shots.set(e,t),t.src=`./ads/${e}.jpg`}let e=async()=>{try{let e=window.desktop?.news??null,t=e?await e():e7.map(({clip:e,source:t,title:n})=>({clip:e,source:t,title:n,about:``}));t.length&&(this.use(t),localStorage.setItem(`news`,JSON.stringify(t.map(({image:e,...t})=>t))))}catch(e){console.warn(`Новости недоступны`,e)}this.all.length||this.use(JSON.parse(localStorage.getItem(`news`)??`[]`))};e(),setInterval(()=>void e(),9e5)}use(e){this.pics.clear();for(let t of e)if(t.image){let e=new Image;e.onload=()=>this.pics.set(t,e),e.src=t.image}this.all=e,this.arrange()}setLive(e){e!==this.live&&(this.live=e,this.arrange())}alarm(e){this.special=e,this.hush(),this.arrange()}arrange(){if(this.hush(),this.special){this.i=0,this.t=0,this.urgentAt=-1,this.program=this.special===`urgent`?[{kind:`urgent`,clip:`news_urgent`},{kind:`hold`}]:[{kind:`hold`}];return}let e=this.all.filter(e=>!e.clip),t=this.all.filter(e=>e.clip);this.line=(e.length?e:this.all).map(e=>e.title).join(`   •   `)+`   •   `,this.i=0,this.t=0,this.compose(this.live&&e.length?e:t)}compose(e){if(!e.length){this.program=[];return}let t=e=>[{kind:`card`,title:`РЕКЛАМА`,sub:`Не переключайтесь`,clip:`ad_jingle`},...Array.from({length:e},()=>{let e=t7[this.shown++%t7.length];return{kind:`ad`,ad:e,clip:e.clip}})];this.program=[{kind:`card`,title:`НОВОСТИ`,sub:`Городской канал`,clip:`news_start`}],e.forEach((e,n)=>{n&&n%3==0&&this.program.push(...t(2)),this.program.push({kind:`story`,story:e,clip:e.clip})}),this.program.push({kind:`weather`,clip:`news_weather`},{kind:`card`,title:`ДО ВСТРЕЧИ`,sub:`Следующий выпуск - сразу после рекламы`,clip:`news_end`},...t(2)),this.news=e}news=[];toggle(){this.on=!this.on,this.on||this.hush()}hush(){this.turn++,this.clip?.stop(),this.clip=null,this.speaking=!1}update(e,t){if(!this.on||t<=0){this.speaking&&(this.hush(),this.cut=!0);return}this.cut&&(this.cut=!1,this.t=0),this.clip?.volume(Math.min(1,t*1.9));let n=this.t===0;this.t+=e,this.ticker+=e*62,this.drawn+=e,this.blend+=e;let r=this.program[this.i];if(r&&(n&&this.say(r),r.kind===`urgent`&&(this.urgentAt=this.t),r.kind!==`hold`&&(!this.speaking&&this.t>.4||this.t>30)&&(r.kind===`ad`&&this.aired++,r.kind===`urgent`&&(this.special=`hold`,this.urgentAt=-1,this.onUrgent?.()),this.hush(),this.t=0,++this.i>=this.program.length&&(this.i=0,this.compose(this.news)))),this.drawn<1/15||(this.drawn=0,this.draw(),this.texture.needsUpdate=!0,this.blend<.3))return;this.blend=0,this.probe.drawImage(this.g.canvas,0,0,4,4);let i=this.probe.getImageData(0,0,4,4).data,a=0,o=0,s=0;for(let e=0;e<i.length;e+=4)a+=i[e],o+=i[e+1],s+=i[e+2];this.glow.setRGB(a/4080,o/4080,s/4080,pt)}say(e){let t=++this.turn,n=window.desktop?.say;if(this.speaking=!0,e.kind===`hold`){this.sound.sfxLoop(`tvtone`).then(e=>{t===this.turn&&(this.clip=e&&this.sound.play(e,`tv`,()=>{},!0))});return}let r=e.clip?this.sound.clip(e.clip):e.kind===`story`&&this.live&&n?n(e.story.title).then(e=>e&&this.sound.decode(e)):Promise.resolve(null),i=()=>setTimeout(()=>{t===this.turn&&(this.speaking=!1)},550);r.catch(()=>null).then(n=>{if(t!==this.turn||(this.clip=n&&this.sound.play(n,`tv`,()=>{t===this.turn&&(this.clip=null,i())}),this.clip))return;let r=this.all.filter(e=>e.clip);if(e.kind===`story`&&!e.clip&&r.length){let e=r[this.spare++%r.length];this.program[this.i]={kind:`story`,story:e,clip:e.clip},this.t=0}this.speaking=!1})}draw(){let e=this.program[this.i];e?e.kind===`card`?(this.card(e.title,e.sub,e.clip===`ad_jingle`),e.clip!==`ad_jingle`&&this.strip()):e.kind===`ad`?this.commercial(e.ad):e.kind===`weather`?(this.weather(),this.strip()):e.kind===`urgent`?this.urgent():e.kind===`hold`?this.hold():this.report(e.story):this.card(`ПРОФИЛАКТИКА`,`Передачи начнутся, когда появится сигнал`)}cover(e,t,n,r=0){let i=Math.max(n7/e.width,t/e.height)*n,a=e.width*i,o=e.height*i;this.g.drawImage(e,(n7-a)/2+r,(t-o)*.45,a,o)}bold(e,t,n,r,i,a,o=476){let s=this.g;s.font=`900 ${r}px "Arial Black", Arial, sans-serif`,s.textAlign=`center`,s.textBaseline=`middle`,s.lineJoin=`round`,s.lineWidth=r*.22,s.strokeStyle=a,s.strokeText(e,t,n,o),s.fillStyle=i,s.fillText(e,t,n,o),s.textAlign=`left`}commercial(e){let t=this.g,n=this.t,r=this.shots.get(e.image),[i,a]=e.hue;if(r?this.cover(r,r7,1.05+n*.012,Math.sin(n*.4)*8):this.studio(),e.film){t.fillStyle=`rgba(0,0,0,.38)`,t.fillRect(0,0,n7,r7),t.fillStyle=`#000`,t.fillRect(0,0,n7,58),t.fillRect(0,358,n7,58),t.font=`400 34px Georgia, serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=a;let r=[`Мужчина.`,`Зима.`,`Гараж.`,e.title,...e.lines],i=Math.min(r.length-1,Math.floor(n/1.2));t.globalAlpha=Math.min(1,(n-i*1.2)*3),t.fillText(r[i],n7/2,r7/2,472),t.globalAlpha=1,t.textAlign=`left`,i>=3&&(t.font=`400 20px Georgia, serif`,t.textAlign=`center`,t.fillText(e.title,n7/2,387),t.textAlign=`left`);return}let o=46*(1+.5*(1-Math.min(1,n*2.4)))*(1+.012*Math.sin(n*5)),s=t.createLinearGradient(0,r7*.58,0,r7);if(s.addColorStop(0,`rgba(0,0,0,0)`),s.addColorStop(.35,i),s.addColorStop(1,i),t.fillStyle=s,t.fillRect(0,r7*.58,n7,r7*.42),this.bold(e.title,n7/2,46,o,a,i),e.lines.forEach((r,i)=>{let a=Math.min(1,Math.max(0,n-1-i*1.3)*2.5);t.globalAlpha=a,t.font=`700 ${e.phone?25:27}px Arial, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#f4f0e2`,t.fillText(r,n7/2+(1-a)*60,340+i*36-(e.phone?18:0),472),t.globalAlpha=1,t.textAlign=`left`}),e.phone&&n>2&&this.bold(e.phone,n7/2,368,50+3*Math.sin(n*7),a,`#101010`),e.badge&&n>2.2){let r=70*Math.min(1,(n-2.2)*4);t.save(),t.translate(420,150),t.rotate(-.16+.05*Math.sin(n*3)),t.beginPath();for(let e=0;e<28;e++){let n=e%2?r:r*.82,i=e/28*Math.PI*2;t.lineTo(Math.cos(i)*n,Math.sin(i)*n)}t.fillStyle=`#c9231b`,t.fill(),t.fillStyle=`#fff4d6`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`700 18px Arial, sans-serif`;let i=this.wrap(e.badge,104);i.forEach((e,n)=>t.fillText(e,0,(n-(i.length-1)/2)*21,r*1.6)),t.restore()}t.font=`400 12px Arial, sans-serif`,t.textBaseline=`middle`,t.fillStyle=`rgba(255,255,255,.55)`,t.fillText(`реклама`,12,406)}weather(){let e=this.g,t=this.t,n=this.shots.get(`weather`);n?this.cover(n,386,1.08,-t*1.5):this.studio(),e.fillStyle=`rgba(10,22,46,.55)`,e.fillRect(0,0,n7,r7),this.bold(`ПОГОДА`,n7/2,44,36,`#eef4ff`,`#14284a`);for(let[n,r,i]of[[0,`Сейчас`,`+17°`],[1,`Ночью`,`+7°`],[2,`Завтра`,`+19°`]]){let a=30+n*156;e.globalAlpha=Math.min(1,Math.max(0,t-.5-n*.5)*2),e.fillStyle=`rgba(20,40,80,.82)`,e.fillRect(a,104,140,176),e.fillStyle=`#cfe0ff`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 20px Arial, sans-serif`,e.fillText(r,a+70,130);let o=n===1;if(e.strokeStyle=e.fillStyle=o?`#dfe8ff`:`#ffd24a`,e.lineWidth=3,e.beginPath(),e.arc(a+70,180,12,0,7),e.fill(),o)e.fillStyle=`#1c2f58`,e.beginPath(),e.arc(a+77,175,11,0,7),e.fill();else for(let n=0;n<8;n++){let r=Math.cos(n*Math.PI/4+t*.3),i=Math.sin(n*Math.PI/4+t*.3);e.beginPath(),e.moveTo(a+70+r*17,180+i*17),e.lineTo(a+70+r*25,180+i*25),e.stroke()}e.fillStyle=`#fff`,e.font=`700 44px Arial, sans-serif`,e.fillText(i,a+70,246),e.textAlign=`left`,e.globalAlpha=1}e.fillStyle=`#eef4ff`,e.font=`600 19px Arial, sans-serif`,e.textAlign=`center`,e.fillText(`Без осадков, ветер южный, слабый`,n7/2,318,472),e.textAlign=`left`}urgent(){let e=this.g,t=this.t,n=this.shots.get(`aes`);n?this.cover(n,r7,1.04+t*.006,Math.sin(t*1.7)*2):this.studio(),e.fillStyle=`rgba(60,0,0,.22)`,e.fillRect(0,0,n7,r7),e.fillStyle=o7,e.fillRect(0,0,n7,62),e.font=`700 36px "Arial Narrow", Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillStyle=`#fff`,Math.sin(t*6)>-.6&&e.fillText(`СРОЧНЫЙ ВЫПУСК`,n7/2,33),e.fillStyle=`rgba(8,8,10,.86)`,e.fillRect(0,308,n7,108),e.fillStyle=o7,e.fillRect(0,308,n7,4),e.fillStyle=`#f4f0e2`,e.font=`700 24px "Arial Narrow", Arial, sans-serif`;let r=t<8.5?[`АВАРИЯ НА ПЕРВОМАЙСКОЙ АЭС`,`Сегодня, 9:59`]:t<16.4?[`ПЕРВЫЙ ЭНЕРГОБЛОК`,`Тепловой взрыв, пожар, выброс в атмосферу`]:t<20.8?[`НЕМЕДЛЕННАЯ ЭВАКУАЦИЯ`,`Штаб гражданской обороны`]:[`ПЛОТНО ЗАКРОЙТЕ ОКНА`,`Сохраняйте спокойствие`];e.fillText(r[0],n7/2,346,482),e.font=`400 20px Arial, sans-serif`,e.fillStyle=`#d8cfb8`,e.fillText(r[1],n7/2,382,482),e.textAlign=`left`}hold(){let e=this.g;e.fillStyle=`#020203`,e.fillRect(0,0,n7,r7),e.fillStyle=`#f2f2ee`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`700 40px "Arial Narrow", Arial, sans-serif`,e.fillText(`ВНИМАНИЕ!`,n7/2,130),e.font=`400 27px "Arial Narrow", Arial, sans-serif`,[`Всем оставаться в укрытиях.`,`Ждите дальнейших указаний.`].forEach((t,n)=>e.fillText(t,n7/2,200+n*40,472)),e.textAlign=`left`}report(e){let t=this.g,n=this.pics.get(e);n?this.cover(n,386,1.04+this.t*.007,-this.t*1.2):this.studio(),t.font=`600 23px "Arial Narrow", Arial, sans-serif`;let r=this.wrap(e.title,456).slice(0,4),i=r.length*27+18,a=380-i,o=1-(1-Math.min(1,this.t*2.2))**3;t.save(),t.translate((o-1)*n7,0);let s=t.createLinearGradient(0,a,0,a+i);s.addColorStop(0,`rgba(26,50,92,.94)`),s.addColorStop(1,`rgba(10,20,42,.96)`),t.fillStyle=s,t.fillRect(0,a,n7,i),t.fillStyle=o7,t.fillRect(0,a,10,i),t.font=`700 14px Arial, sans-serif`;let c=(e.clip?`${e.source} · главное`:e.source).toUpperCase(),l=t.measureText(c).width+20;t.fillStyle=o7,t.fillRect(10,a-22,l,22),t.fillStyle=s7,t.textBaseline=`middle`,t.fillText(c,20,a-10),t.font=`600 23px "Arial Narrow", Arial, sans-serif`,r.forEach((e,n)=>t.fillText(e,26,a+23+n*27)),t.restore(),this.strip()}wrap(e,t){let n=[],r=``;for(let i of e.split(` `)){let e=r?r+` `+i:i;this.g.measureText(e).width>t&&r?(n.push(r),r=i):r=e}return[...n,r]}studio(){let e=this.g,t=e.createRadialGradient(n7*.6,r7*.35,20,n7*.5,r7*.5,n7*.75);t.addColorStop(0,`#2a4f86`),t.addColorStop(.5,i7),t.addColorStop(1,a7),e.fillStyle=t,e.fillRect(0,0,n7,r7),e.strokeStyle=`rgba(130,170,220,.16)`,e.lineWidth=2;for(let t=-3;t<14;t++){let n=t*52+this.ticker*.12%52;e.beginPath(),e.moveTo(n,0),e.lineTo(n-130,r7),e.stroke(),e.beginPath(),e.moveTo(0,t*44),e.lineTo(n7,t*44-60),e.stroke()}for(let t=0;t<60;t++){let n=(t*137.5+this.ticker*.1)%n7,r=t*71.3%(r7*.7);e.fillStyle=`rgba(255,214,150,${.16+.2*Math.sin(t+this.ticker*.02)**2})`,e.fillRect(n,r,3,3)}}card(e,t,n=!1){let r=this.g;if(n){let n=[`#e2a21c`,`#c93a22`];for(let e=0;e<24;e++){r.fillStyle=n[e%2],r.beginPath(),r.moveTo(n7/2,r7/2);let t=e/24*6.2832+this.t*.35;r.arc(n7/2,r7/2,420,t,t+.2619),r.fill()}this.bold(e,n7/2,r7/2-8,62+4*Math.sin(this.t*6),`#fff4d6`,`#5a1208`),this.bold(t,n7/2,264,20,`#fff4d6`,`#5a1208`)}else this.studio(),r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=o7,r.fillRect(0,r7*.36,n7,5),r.fillRect(0,r7*.62,n7,5),r.fillStyle=`rgba(8,16,34,.62)`,r.fillRect(0,154.76,n7,r7*.26-5),r.fillStyle=s7,r.font=`700 58px Arial, sans-serif`,r.fillText(e,n7/2,r7*.475,472),r.font=`400 19px Arial, sans-serif`,r.fillText(t,n7/2,r7*.57),r.textAlign=`left`}strip(){let e=this.g;e.fillStyle=`#d8d3c2`,e.fillRect(0,384,n7,32),e.fillStyle=`#1a1a1c`,e.font=`600 17px Arial, sans-serif`,e.textBaseline=`middle`,(this.lineWidth<=1||this.i===0)&&(this.lineWidth=e.measureText(this.line).width||1);let t=-(this.ticker%this.lineWidth);e.fillText(this.line,t,401),e.fillText(this.line,t+this.lineWidth,401),e.fillStyle=o7,e.fillRect(438,384,74,32),e.fillStyle=s7,e.font=`700 19px Arial, sans-serif`,e.fillText(new Date().toLocaleTimeString(`ru`,{hour:`2-digit`,minute:`2-digit`}),448,401),e.font=`700 15px Arial, sans-serif`,e.fillStyle=`rgba(0,0,0,.4)`,e.fillRect(420,14,74,24),e.fillStyle=`rgba(240,238,228,.85)`,e.fillText(`ГОРОД`,428,27)}},l7=e=>1+(e-1)*2.8+1.5,u7=[{at:[1.6,l7(2),-.85],lines:[`tap1`,`tap2`,`tap3`,`tap4`,`tap5`,`tap6`],gap:.5,rest:22},{at:[1.6,l7(4),.55],lines:[`phone`],gap:0,rest:30},{at:[1.6,l7(8),.55],lines:[`cat`],gap:0,rest:26}],d7={"Квартира 43":`door_pavel`,"Квартира 52":`door_granny`,"Квартира 39":`door_boy`,"Квартира 47":`door_salt`,"Квартира 56":`door_wrong`,"Подъезд 1":`door_entrance`,"Подъезд 3":`door_entrance`},f7=class{state=u7.map(()=>({line:0,wait:1,clip:null,busy:!1}));answer=null;answering=!1;at=[0,0,0];gone=!1;sound;constructor(e){this.sound=e}knock(e,t,n,r){let i=d7[e];!i||this.answering||this.gone||(this.answering=!0,this.at=[t,n,r],setTimeout(()=>void this.sound.clip(i).then(e=>{this.answer=e&&this.sound.play(e,i===`door_entrance`?`intercom`:`wall`,()=>{this.answer=null,this.answering=!1}),this.answer||(this.answering=!1)}),900))}update(e,t){let n=(e,n)=>Math.abs(t.y-e[1])>1.9?0:Math.max(0,1-Math.hypot(t.x-e[0],t.z-e[2])/n)**1.6;this.answer?.volume(n(this.at,7)*1.5),u7.forEach((t,r)=>{let i=this.state[r],a=this.gone?0:n(t.at,6);i.clip?.volume(this.answering?a*.15:a),i.busy||a<.02||(i.wait-=e)>0||(i.busy=!0,this.sound.clip(t.lines[i.line]).then(e=>{let n=()=>{i.clip=null,i.busy=!1,i.line=(i.line+1)%t.lines.length,i.wait=i.line?t.gap:t.rest};i.clip=e&&this.sound.play(e,`wall`,n),i.clip?i.clip.volume(a):n()}))})}},p7=e=>document.getElementById(e),m7={scale:`auto`,smooth:`fast`,sens:1,volume:.7,mark:`on`,maps:`ready`,address:``,...JSON.parse(localStorage.getItem(`settings`)??`{}`)},h7=new e1({canvas:p7(`view`),antialias:!1,powerPreference:`high-performance`});h7.toneMapping=0,h7.shadowMap.enabled=!0,h7.shadowMap.type=1;var g7=new yx,_7=new ed(72,1,.08,900),v7=new C4,y7=new e6,$=new n6;v7.volume=m7.volume;var b7=1;g7.msaa=m7.smooth===`sharp`;var x7=()=>{g7.scale=m7.scale===`auto`?b7:Number(m7.scale)};function S7(){h7.setPixelRatio(Math.min(devicePixelRatio,1.5)),h7.setSize(innerWidth,innerHeight,!1),g7.resize(h7.domElement.width,h7.domElement.height),x7(),_7.aspect=innerWidth/innerHeight,_7.updateProjectionMatrix()}var C7=!1;addEventListener(`resize`,()=>{C7=!0});var w7=1;async function T7(){let e=p7(`bar`),[t,n]=await Promise.all([T8((t,n)=>{e.style.transform=`scaleX(${t/n*.8})`},Math.min(4,h7.capabilities.getMaxAnisotropy())),E8()]);return{renderer:h7,mats:t,models:n,sky:new r3(h7),sun:new E5}}var E7=()=>new Promise(e=>setTimeout(e,0));matchMedia(`(pointer: coarse)`).matches&&!matchMedia(`(any-pointer: fine)`).matches?p7(`phone`).hidden=!1:async function(){S7();let e=await T7(),t=new m3(e.sky,e.mats),n=new c7(v7),r=new f7(v7);Q.uTv.value=n.texture,n.start(),$.icons=a6(h7,e);let i=y7.load(),a,o=null,s=null,c=!1,l=!1,u=2,d=new w6({wake:e=>f(e),note:(e,t)=>et(e,t),state:y7,hud:$,camera:_7,stage:()=>a,story:()=>o,road:()=>s,busy:()=>c||l,changed:()=>at(),door:(e,t)=>{let n=a.doors.list.find(t=>a.id+`/`+t.def.hinge.join()===e);n&&(n.target=+!!t)},enter:async(e,t,n)=>{if(n){for(;c;)await new Promise(e=>setTimeout(e,50));await b(e,n)}else c=!0,$.fade(1),$.loading(a4[e].title),await new Promise(e=>setTimeout(e,60)),t&&(y7.data.pos=t),await m(e,null,!1),t&&p(t),$.loading(null),$.fade(0,1.2),x=performance.now(),c=!1}});function f(e){let[t,n,r]=[[[-5.05,12.95,3.9],[-5.85,12.2,3.5],Math.PI/2],[[-8.75,12.66,4.7],[-8.75,12.2,2.75],0],[[-5.5,12.66,4.55],[-6.2,12.2,2.3],Math.PI/2]][(e||1)-1],i=a.player;i.place(...n,r,.7),i.sit(...t,new B(...t)),i.frozen=!0,$.fade(1),$.fade(0,2.5),setTimeout(()=>{i.seat&&(i.stand(...n),i.pitch=0,v7.sfx(`sit`,.4)),i.frozen=!1},3200)}function p([e,t,n]){let r=a.player,i=a.map.bounds,o=a.colliders,s=new B(e,t+1.5,n);for(let[c,l]of[[1,0],[-1,0],[0,1],[0,-1],[1.5,1],[-1.5,-1],[.6,.6],[-.6,.6]]){let u=e+c,d=n+l,f=a.map.floor?.(u,d)??t;if(!(u<i.x0||u>i.x1||d<i.z0||d>i.z1||o.hit(u,f+.02,d)||o.blocked(s,new B(e+c*1.5,f+1.5,n+l*1.5)))){r.place(u,f,d,Math.atan2(c,l));return}}}async function m(e,t,n){l=!0;try{await y(e,t,n)}finally{l=!1}}let h=new Map,g=()=>m7.maps===`ready`;async function _(e,t){let n=Object.values(e.map.spawns).map(t=>new B(t[0],(e.map.floor?.(t[0],t[2])??t[1])+1.7,t[2]));for(let r of t?[...n,t]:n){_7.position.copy(r),_7.updateMatrixWorld();for(let t=0;t<12;t++)e.keys.update(.1,r,0);e.cull(r),g7.render(h7,e.scene,_7,1,0),await E7()}}async function v(n){let r=Object.keys(a4).filter(e=>e!==a.id&&!h.has(e)),i=r.length;if(!i)return;l=!0;let o=_7.position.clone(),s=_7.quaternion.clone();try{for(let t=0;t<i&&g();t++){n(t,i),await new Promise(e=>setTimeout(e,30));let a=await y5.load(r[t],e);a.light(y7.data.time),a.plant&&(a.plant.smoke=1,a.plant.prime(h7)),await _(a,null),a.reset(),h.set(a.id,a)}}finally{a.activate(),a.light(y7.data.time),t.jump(y7.data.time),a.keys.refresh(),_7.position.copy(o),_7.quaternion.copy(s),_7.updateMatrixWorld(),l=!1,x=performance.now()}}async function y(r,i,c){let l=a?[...a.player.keys]:[],f=a;f&&(g()?(f.reset(),h.set(f.id,f)):f.dispose());let p=h.get(r);if(h.delete(r),p&&p.activate(),a=p??await y5.load(r,e),p)for(let e of l)a.player.keys.add(e);let m=y7.data,v=a.player;if(m.map=r,i||!m.pos){let e=a4[r].spawns[i??Object.keys(a4[r].spawns)[0]];v.place(e[0],e[1],e[2],e[3])}else v.place(...m.pos,m.yaw,m.pitch);r===`home`&&y3(m.stage)<y3(`leave`)&&Math.abs(v.pos.y-12.2)>.4&&v.place(-5.95,12.2,3,Math.PI/2),m.pos=[v.pos.x,v.pos.y,v.pos.z],m.yaw=v.yaw,m.pitch=v.pitch;for(let e of a.doors.list)m.doors.includes(r+`/`+e.def.hinge.join())&&(e.open=.999,e.target=1);let y={party:d,state:y7,hud:$,sound:v7,stage:a,tv:n,light:t,camera:_7};r!==`home`&&(n.hush(),n.on=!1),o=r===`home`?new wb(y):new vb(y,(e,t)=>void b(e,t)),s=r===`home`?new vb(y,(e,t)=>void b(e,t)):null,E5.direction(m.time,Q.uSunDir.value),t.jump(m.time,!!p&&!c);let{keys:x,scene:S}=a;v.update(0,_7),t.update(.1,m.time,0,S,a.halos,1),a.light(m.time),a.plant?.prime(h7),Q.uPower.value=t.power,x.refresh();for(let e=0;e<30;e++)x.update(.1,_7.position,0);if(c)for(let e of[!0,!1])x.force(e),await g7.compile(h7,S,_7);let C=_7.position.clone();p||await _(a,C),a.cull(C),u=t.exposure(u8(C),a4[r].gain)}async function b(e,t){if(c)return;c=!0;let n=g()&&h.has(e);n||(a.player.keys.clear(),$.loading(a4[e].title),await new Promise(e=>setTimeout(e,60))),await m(e,t,!1),y7.save(),$.loading(null),n?$.place(a4[e].title):$.fade(1),$.fade(0,1.2),x=performance.now(),c=!1}let x=performance.now();await m(i?y7.data.map:`home`,null,!0);let S=p7(`maps-state`),C=(e,t)=>{S.textContent=`Готовлю карты: ${e+1} из ${t}`,p7(`bar`).style.transform=`scaleX(${.8+.2*e/t})`};g()&&(await v(C),S.textContent=`Все карты готовы`),p7(`bar`).style.transform=`scaleX(1)`;let w=h7.domElement,T=p7(`menu`),E=p7(`play`),D=p7(`again`),O=!1,k=0,A=0,ee=new hx;document.body.classList.add(`ready`),E.disabled=!1;let j=()=>{E.textContent=y7.data.stage===`wake`&&!i?`Начать`:`Продолжить`,D.hidden=y7.data.stage===`wake`||y7.guest};j();let te=()=>w.requestPointerLock({unadjustedMovement:!0}).catch(()=>w.requestPointerLock()),M=()=>te().catch(()=>new Promise(e=>setTimeout(e,1300)).then(te)).catch(()=>{}),ne=()=>{v7.start(),M()};E.onclick=ne,w.onclick=()=>{!O&&!$.bag&&ne()};let N=!1;D.onclick=async()=>{if(!N){N=!0,D.textContent=`Стереть и начать?`,setTimeout(()=>{N=!1,D.textContent=`Новая игра`},4e3);return}y7.reset(),v7.start();let e=M();$.loading(a4.home.title),await m(`home`,null,!1),d.restart(),$.loading(null),j(),x=performance.now(),await e},document.addEventListener(`pointerlockchange`,()=>{(O=document.pointerLockElement===w)&&(oe.hidden=!0),k=performance.now(),ee.reset(),document.body.classList.toggle(`playing`,O),O?(T.hidden=!0,$.closeBag()):(a.player.keys.clear(),!$.bag&&oe.hidden&&(T.hidden=!1,j(),le(),at(),d.on||v7.suspend()))}),document.addEventListener(`mousemove`,e=>{O&&ee.accept(e.movementX,e.movementY)&&a.player.look(e.movementX,e.movementY,m7.sens)});let re=()=>o instanceof vb&&o.ride?.inside?o.ride:null,ie=()=>{$.bag?($.closeBag(),M()):O&&(y7.has(`backpack`)?(v7.sfx(`zip`,.4),$.openBag(y7),document.exitPointerLock()):$.cut(`Рюкзак ещё не собран.`))},ae=()=>{(re()?.on||y7.has(`torch`))&&(y7.data.torch=!y7.data.torch,v7.sfx(`torch`,.6))};$.onUse=e=>{let t=y7.data,n=(e,n)=>{t[e]=Math.min(100,t[e]+n)};e===`torch`?ae():e===`respirator`?(t.mask=!t.mask,v7.sfx(`pickup`,.6),$.notice(t.mask?`Респиратор надет`:`Респиратор снят`)):e===`suit`?(t.suit=!t.suit,v7.sfx(`zip`,.5),$.notice(t.suit?`Защитный костюм надет`:`Защитный костюм снят`)):e===`pass`||e===`backpack`||e===`dosimeter`||(e===`iodine`?(t.iodine=t.time+180,v7.sfx(`drink`,.4,{slice:[0,.7]}),y7.spend(e),$.notice(`Йод подействует на три часа`)):(e===`food`?(n(`food`,45),v7.sfx(`bite`,.7)):e===`choco`?(n(`food`,20),v7.sfx(`bite`,.7)):e===`water`?(n(`drink`,34),v7.sfx(`drink`,.6)):e===`bandage`&&(n(`hp`,45),v7.sfx(`paper`,.6)),y7.spend(e),$.notice(b3[e].name)))},addEventListener(`keydown`,e=>{if(e.code===`F3`&&(p7(`fps`).hidden=!p7(`fps`).hidden,e.preventDefault()),e.code===`F11`&&!window.desktop&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()),!oe.hidden){e.code===`Enter`||e.code===`NumpadEnter`?(d.say(oe.value),se()):e.code===`Escape`&&se();return}if(e.code===`Tab`&&(O||$.bag)){e.preventDefault(),e.repeat||ie();return}if(!O)return;let t=a.player;t.seat&&!t.frozen&&o instanceof wb&&o.step!==`eat`&&o.step!==`remote`&&/^(Key[WASD]|Arrow\w+|Space)$/.test(e.code)&&t.stand(-5.95,12.2,3),t.keys.add(e.code),e.code===`KeyE`&&!e.repeat&&ce(),e.code===`KeyF`&&!e.repeat&&ae(),e.code===`KeyT`&&!e.repeat&&d.on?(e.preventDefault(),oe.value=``,oe.hidden=!1,a.player.keys.clear(),document.exitPointerLock(),oe.focus()):(e.code===`KeyM`&&!e.repeat&&(he($.marks?`off`:`on`),$.notice($.marks?`Метка цели включена`:`Метка цели скрыта`)),(e.code===`Space`||e.code.startsWith(`Arrow`))&&e.preventDefault())}),addEventListener(`keyup`,e=>a.player.keys.delete(e.code)),addEventListener(`blur`,()=>a.player.keys.clear());let oe=p7(`chat`),se=()=>{oe.hidden=!0,oe.blur(),M()},ce=()=>{if(a.player.frozen||c||d.fallen)return;if(re()){o.rideUse();return}let e=a.things.pick(_7,a.colliders);if(e){e.thing.use();return}let t=a.player.seat?null:a.doors.pick(_7);if(!t||o?.door(t))return;if(t.def.locked){v7.sfx(`door_locked`,.7),A=.9;let[e,n,i]=t.def.hinge;r.knock(t.def.label,e,n+1.5,i);return}v7.sfx(t.def.model===`door_iron`||t.def.model===`door_roof`?`door_iron`:`door_wood`,.6),t.target=+!t.target;let n=a.doors.list.find(e=>e!==t&&e.def.label===t.def.label&&e.def.dir!==t.def.dir&&e.def.axis===t.def.axis&&Math.hypot(e.def.hinge[0]-t.def.hinge[0],e.def.hinge[1]-t.def.hinge[1],e.def.hinge[2]-t.def.hinge[2])<3.2);n&&(n.target=t.target);for(let e of n?[t,n]:[t])y7.door(a.id+`/`+e.def.hinge.join(),e.target>0)},le=()=>{let e=a.player,t=y7.data,n=re();c||t.hp<=0||(n?(e.pos.copy(n.pos),t.yaw=e.yaw,t.pitch=e.pitch,t.pos=[e.pos.x,e.pos.y,e.pos.z],y7.save()):(!e.seat&&!e.frozen&&(t.pos=[e.pos.x,e.pos.y,e.pos.z],t.yaw=e.yaw,t.pitch=e.pitch),t.stage!==`wake`&&y7.save()))};setInterval(()=>{(O||d.on)&&le()},15e3),addEventListener(`beforeunload`,e=>{le(),!window.desktop&&(O||d.on)&&e.preventDefault()});let ue=p7(`scale`),de=p7(`smooth`),fe=p7(`sens`),pe=p7(`volume`),me=p7(`mark-on`);me.value=m7.mark,$.marks=m7.mark===`on`;let he=e=>{m7.mark=me.value=e,$.marks=e===`on`,_e()};me.onchange=()=>he(me.value);let ge=p7(`maps`);ge.value=m7.maps,ge.onchange=async()=>{if(m7.maps=ge.value,_e(),!g()){for(let e of h.values())e.dispose();h.clear(),S.textContent=``}else E.disabled=ge.disabled=!0,await v(C),E.disabled=ge.disabled=!1,S.textContent=`Все карты готовы`},ue.value=m7.scale,de.value=m7.smooth,fe.value=String(m7.sens),pe.value=String(m7.volume);let _e=()=>localStorage.setItem(`settings`,JSON.stringify(m7));ue.onchange=()=>{m7.scale=ue.value,b7=1,x7(),_e()},de.onchange=()=>{m7.smooth=de.value,g7.msaa=de.value===`sharp`,_e()},fe.oninput=()=>{m7.sens=Number(fe.value),_e()},pe.oninput=()=>{m7.volume=Number(pe.value),v7.setVolume(m7.volume),_e()};let ve=p7(`key`),ye=p7(`key-state`),be=window.desktop;p7(`key-row`).hidden=!be;let xe=e=>{n.setLive(e.ready),ve.value=``,ve.placeholder=e.saved?`ключ сохранён`:`не задан`,ye.textContent=e.problem?`Не работает: ${e.problem}. Идёт записанный выпуск.`:e.ready?`Диктор читает свежие новости.`:`Без ключа идёт записанный выпуск.`},Se=()=>void be?.voiceStatus().then(xe);be&&(Se(),p7(`key-save`).onclick=()=>void be.voiceKey(ve.value).then(xe),setInterval(Se,2e4));let Ce=p7(`party-code`),we=p7(`party-address`),Te=p7(`party-state`),Ee=p7(`party-copy`);p7(`lan`).hidden=!be,we.value=m7.address;function et(e,t=!1){Te.textContent=e,Te.classList.toggle(`bad`,t)}let tt=``,nt=0,rt=e=>d.event(e),it=()=>{let e=o6();return d.link?.room?e&&!/localhost|127\.0\.0\.1/.test(e)?`${e.replace(/^ws/,`http`)}/?room=${d.link.room}`:d.link.room:tt};function at(){if(p7(`party-out`).hidden=d.on,p7(`party-in`).hidden=!d.on,!d.on)return;let e=p7(`party-where`),t=document.createElement(`b`);e.textContent=``,Ee.hidden=!d.host,d.host?d.link?.room?(t.className=`code`,t.textContent=d.link.room,e.append(`Код игры`,t,`Продиктуй его друзьям: они войдут в свою игру и введут его здесь.`)):(t.textContent=tt,e.append(`Игра открыта в локальной сети. Адрес: `,t)):e.textContent=`Ты ${d.name}, брат Андрея. Прохождение хранится у хозяина, своё сохранение не меняется.`,p7(`party-list`).replaceChildren(...[...d.peers.values()].map(e=>{let t=document.createElement(`li`),n=document.createElement(`span`),r=document.createElement(`small`),i=document.createElement(`button`);return n.textContent=e.name+` `,r.textContent=e.here?a4[e.here.m].title:`входит...`,n.append(r),i.type=`button`,i.disabled=!e.here,i.textContent=`Перейти к нему`,i.onclick=()=>void ot(e.id),t.append(n,i),t}))}setInterval(()=>{d.on&&!T.hidden&&at()},3e3);async function ot(e){let t=d.peers.get(e)?.here,n=re();if(t&&!c){if(n){let e=a.player.yaw,t=n.on;a.player.place(...n.exit(a.colliders),e,0),$.speed(null),t&&d.drive(n,!0)}ne(),a.id===t.m?p(t.p):(c=!0,$.fade(1),y7.data.pos=t.p,await m(t.m,null,!1),p(t.p),$.fade(0,1.2),x=performance.now(),c=!1)}}let st=e=>{for(let t of p7(`party-out`).querySelectorAll(`button`))t.disabled=e;E.disabled=e};async function ct(e,t){if(d.on)return;le(),st(!0),et(``),v7.start();let n=await e();if(`error`in n)st(!1),et(n.error,!0);else{if(t){et(`Вхожу в игру...`);let e=await d.visit(n.link,n.id);st(!1),et(e??``,!!e),e||M()}else tt=(n.addresses??[]).map(e=>e.address+(e.vpn?` (через VPN)`:``)).join(`, `)||`нет сети`,d.begin(n.link),st(!1),et(``);at(),j()}}let P=()=>{let e=Ce.value.trim().toUpperCase();/^[A-Z2-9]{4}$/.test(e)?ct(()=>f6(e,rt,et),!0):et(`Код - это четыре буквы и цифры, например K7F2.`,!0)};if(p7(`party-host`).onclick=()=>void ct(()=>f6(null,rt,et),!1),p7(`party-join`).onclick=P,Ce.onkeydown=e=>{e.key===`Enter`&&P()},Ee.onclick=()=>void navigator.clipboard.writeText(it()).then(()=>{Ee.textContent=`Скопировано`,setTimeout(()=>{Ee.textContent=`Скопировать приглашение`},2e3)},()=>et(`Не удалось скопировать.`,!0)),p7(`party-leave`).onclick=async()=>{await d.leave(),et(``),j(),at()},be){let e=e=>{m7.address=we.value.trim(),_e(),ct(()=>p6(e,rt),!0)};p7(`lan-host`).onclick=()=>void ct(()=>p6(null,rt),!1),p7(`lan-join`).onclick=()=>e(we.value),we.onkeydown=t=>{t.key===`Enter`&&e(we.value)};let t=async()=>{if(d.on||T.hidden||!p7(`lan`).open||performance.now()-nt<4e3)return;nt=performance.now();let t=await be.net.scan();d.on||p7(`party-found`).replaceChildren(...t.map(t=>{let n=document.createElement(`button`);return n.type=`button`,n.textContent=`Войти: игра на ${t.address}, ${t.players} из ${t.max}`,n.onclick=()=>e(t.address),n}))};setInterval(()=>{document.hidden||t()},5e3)}let lt=new URLSearchParams(location.search).get(`room`)?.toUpperCase()??``;/^[A-Z2-9]{4}$/.test(lt)&&(Ce.value=lt,et(`Друг зовёт в игру ${lt}. Нажми «Войти».`),p7(`party`).scrollIntoView(),p7(`party-join`).focus());let ut=p7(`quit`);ut.hidden=!be,ut.onclick=()=>{le(),(d.on?d.leave():Promise.resolve()).then(()=>be?.quit())};let dt=[1,3,4,5,7,9].map(e=>new B(-7.03,1+(e-1)*2.8+.83,3.73)),F=new B;x=performance.now();let ft=0,pt=0,I=x,mt=0,ht=0,gt=0,_t=0,vt=0,yt=(e,t)=>{let n=y7.data;if(n.stage===`wake`)return;n.food=Math.max(0,n.food-e*.055),n.drink=Math.max(0,n.drink-e*.075);let r=_7.position,i=o&&!o.alarm?0:(a.map.inside(r.x,r.y,r.z)?0:t)*(n.mask?.03:1)*(re()?.04:1)*(1-.8*(a.map.clear?.(r.x)??0)),s=i*.9+(n.food<=0?.35:0)+(n.drink<=0?.5:0),c=a.map.rad?.(r.x,r.y,r.z)??0,l=(n.suit?.2:1)*(re()?.4:1)*(n.time<n.iodine?.5:1);ft+=(c*(re()?.5:1)-ft)*(1-Math.exp(-e*3)),$.rad(y7.has(`dosimeter`)&&ft>.015?ft:null),(s+=Math.max(0,c*l-.09)*1.7)>.02?n.hp=Math.max(0,n.hp-s*e):n.food>30&&n.drink>30&&(n.hp=Math.min(100,n.hp+e*.25)),i>.3&&(_t-=e)<0&&(_t=4+Math.random()*4,v7.sfx(`cough`,.6),a.player.trauma=Math.max(a.player.trauma,.35),$.talking||$.say(`Дышать нечем. Респиратор!`)),n.hp<30&&(vt-=e)<0&&(vt=.75+n.hp/60,v7.sfx(`heart`,.8)),$.hurt=Math.max(0,1-n.hp/45),n.hp<=0&&bt()};async function bt(){if(!(c||d.fallen)){if(d.on){d.fallen=!0;let e=a.player,t=re();if(e.frozen=!0,e.keys.clear(),d.tell({t:`fell`}),$.fade(1,2),t){let n=e.yaw;e.place(...t.exit(a.colliders),n,0),$.speed(null),d.drive(t,!0)}await new Promise(e=>setTimeout(e,4500)),y7.data.hp=55,y7.data.food=Math.max(25,y7.data.food),y7.data.drink=Math.max(25,y7.data.drink);let n=[...d.peers.values()].find(e=>e.here?.m===a.id&&e.here.h>0),r=Object.values(a.map.spawns)[0];n?p(n.here.p):e.place(r[0],a.map.floor?.(r[0],r[2])??r[1],r[2],r[3]),a.player.frozen=!1,d.fallen=!1,$.hurt=0,$.fade(0,1.5),$.say(`Очнулся... Голова гудит. Надо осторожнее.`)}else c=!0,$.fade(1,1.5),$.hush(),await new Promise(e=>setTimeout(e,1900)),y7.load()||y7.reset(),y7.data.hp=Math.max(60,y7.data.hp),await m(y7.data.map,null,!1),$.hurt=0,$.fade(0,1.5),x=performance.now(),c=!1}}let xt=(e,r)=>{let i=_7.position,s=y7.data,c=a.id===`home`,l=a.id,u=a.map.inside(i.x,i.y,i.z),d=c&&u&&Math.abs(i.x)<1.5,f=c&&u&&!d,p=o?.leak()??0,m=!!o?.alarm,h=Math.max(u?0:e,p*.75),g=u?260+3600*p**1.3:16e3;v7.layer(`yard`,(c?.05:0)+.42*h*(c?1:.5),u?g:9e3,.5);let _=c?!o?.evacuated&&!m:l===`school`,v=re()!==null;v7.layer(`birds`,_?(u?.05+.5*p:.42)*t.day:0,g,.8),v7.layer(`night`,!u&&!c?.4*(1-t.day)*(v?.15:1):0,16e3,.8),v7.layer(`siren`,m&&l!==`garages`&&l!==`road`&&l!==`forest`&&l!==`unit`?(l===`cellar`?0:.02)+(c?.62:.3)*h:0,g,.45),v7.layer(`panic`,m&&!o?.evacuated?.02+.6*h:0,g,.45),v7.layer(`flat`,f?t.power?.34:.1:0,16e3,.8),v7.layer(`stairs`,d?.4:0,16e3,.8),v7.layer(`cellar`,l===`cellar`?.5:0,16e3,.8),v7.layer(`hall`,l===`mall`?.5:l===`hospital`?.32:l===`school`&&u?.25:0,16e3,.8);let y=l===`station`?Math.max(.25,1-Math.hypot(i.x-40,i.z+30)/110):l===`unit`?i.y<0?.05:Math.max(.1,.8-Math.hypot(i.x-7,i.z)/40):l===`forest`?Math.max(0,(i.x-250)/900):0;v7.layer(`fire`,y*(s.stage===`fin`?0:.85),l===`station`?9e3:1400,.8),v7.layer(`machine`,l===`unit`?i.y<0?.25:i.x>28.2?.2:.6:0,i.x>28.2?700:9e3,.6),v7.layer(`geiger`,y7.has(`dosimeter`)&&ft>.02?Math.min(.75,.16+ft*.8):0,16e3,.3,.35+Math.min(3.2,ft*4.2)),v7.layer(`dead`,!c&&!u&&l!==`school`?v?.12:.42:0,16e3,.8),v7.layer(`breath`,s.mask?.3:0,5e3,.4),v7.space(l===`unit`?i.y<0?.5:i.x>28.2?.15:.75:d?.5:f?.1:l===`mall`?.7:l===`cellar`?.55:l===`hospital`?.35:l===`school`&&u?.45:.04),v7.static_(n.on&&!n.hasNews?r:0);let b=a.player;if(!v&&b.walked-mt>(b.keys.has(`ShiftLeft`)?1.05:.74)){mt=b.walked;let t=l===`unit`?i.x>28.2&&i.y>4?`tile`:`concrete`:l===`forest`&&!u?a.onLawn(b.pos.x,b.pos.z)||Math.abs(b.pos.z)>12?`grass`:`concrete`:l===`mall`||l===`hospital`?`tile`:l===`cellar`?`concrete`:l===`school`&&u?`wood`:l===`garages`&&u?`concrete`:!c&&u?`tile`:!u&&e>.5?a.onLawn(b.pos.x,b.pos.z)?`grass`:`asphalt`:f&&i.x<-4.5&&!(i.x<-7.5&&i.z<1.65)?`wood`:f?i.x<-7.5?`tile`:`wood`:`concrete`;v7.step(t,b.keys.has(`ShiftLeft`))}},St=new Worker(URL.createObjectURL(new Blob([`setInterval(() => postMessage(0), 200)`])));St.onmessage=()=>{d.on&&performance.now()-x>180&&Ct(performance.now(),!0)},h7.setAnimationLoop(e=>Ct(e));function Ct(e,i=!1){let f=Math.min(i?.5:.1,Math.max(0,e-x)/1e3),p=e/1e3;if(x=e,c||l)return;let{player:m,keys:h,doors:g,scene:_}=a,v=y7.data,y=O||d.on,b=y||$.bag;if(y&&(v.stage!==`wake`&&(v.time+=f/w7),o?.update(f),s&&(v.stage===`leave`||_3(v.stage))&&s.update(f),c))return;let S=re();S?y&&(m.pos.copy(S.pos),S.update(f,m.frozen?new Set:m.keys,m,_7,$)):(y||m.seat)&&m.update(y?f:0,_7),d.update(f),o?.late(_7),g.update(f,m.pos)&&h.refresh();let C=u8(_7.position);b&&$.update(f,y7),y&&yt(f,C);let T=dt.reduce((e,t)=>t.distanceToSquared(_7.position)<e.distanceToSquared(_7.position)?t:e),E=a.id===`home`,D=E&&Math.abs(T.y+.8-_7.position.y)<1.4?Math.max(0,1-T.distanceTo(_7.position)/7)**2*(_7.position.x<-1.5&&_7.position.z<5.3?1:.2):0;o?.loudTv&&(D=Math.max(.42,D)),r.gone=!!o?.evacuated,y&&(n.update(f,D),E&&r.update(f,_7.position),xt(C,D)),Q.uTvMode.value=n.on?n.hasNews?1:2:0,Q.uTvPos.value.set(T.x,T.y,T.z,n.on&&E?1.5:0),n.hasNews?Q.uTvGlow.value.copy(n.glow):Q.uTvGlow.value.setRGB(.2,.26,.34),_7.getWorldDirection(F),S&&S.beam(F);let ee=Q.uTorch.value,j=v.torch?S?5:1.5:0;ee.set(F.x,F.y-.03,F.z,ee.w+(j-ee.w)*(1-Math.exp(-f*30)));let te=Math.floor((_7.position.y-1.2)/2.8)+1;if(t.update(f,v.time,p,_,a.halos,E&&(te===4||te===7)&&Math.abs(_7.position.x)<1.5?.25+.75*y4(p):1),i)return;a.plant?.update(h7,f),a.grass?.update(_7),u+=(t.exposure(C,a.map.gain)-u)*(1-Math.exp(-f*1.6)),Q.uTime.value=p;let M=a.motes.material.uniforms;M.uH.value=w.height*g7.scale*.9,M.uAsh.value=t.sick,M.uDust.value=a.dust=Math.max(0,a.dust-f*.14),h.update(f,_7.position,p),a.cull(_7.position),A=Math.max(0,A-f);let ne=O&&!m.frozen&&!S?a.things.pick(_7,a.colliders):null,N=O&&!ne&&!S&&!m.seat&&!m.frozen?g.pick(_7):null;$.mark(O&&!m.frozen?(s&&_3(v.stage)?s:o)?.target()??null:null,_7),$.prompt(S?o.rideLabel()??``:ne?ne.label:N?o?.doorLabel(N)??(N.def.locked?A?`${N.def.label} · Заперто`:N.def.label:`[E] ${N.target?`Закрыть`:`Открыть`} · ${N.def.label}`):``),C7&&(C7=!1,S7()),g7.mood=t.sick,g7.sunDir.copy(Q.uSunDir.value),g7.sunRay.copy(Q.uSunCol.value).multiplyScalar(1-.75*t.sick),g7.mask=+!!v.mask;let ie=g7.render(h7,_,_7,u,p%100);if(pt++,e-I>1e3){let t=pt*1e3/(e-I);p7(`fps`).textContent=`${t.toFixed(0)} FPS · ${ie.calls} вызовов · ${(ie.tris/1e3).toFixed(0)}k треугольников · ${Math.round(w.width*g7.scale)}×${Math.round(w.height*g7.scale)}`,m7.scale===`auto`&&O&&document.hasFocus()&&e-k>5e3&&(t<46?(ht=0,++gt>1&&b7>.7&&(b7=Math.max(.7,b7-(t<34?.14:.07)),gt=0,x7())):(gt=0,t>57&&b7<1&&++ht>10&&(b7=Math.min(1,b7+.07),ht=0,x7()))),pt=0,I=e}}}().catch(e=>{console.error(e),p7(`error`).textContent=`Не удалось загрузить игру: `+(e instanceof Error?e.message:String(e))});