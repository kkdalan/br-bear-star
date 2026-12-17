var mf=Object.defineProperty;var xf=(i,t,e)=>t in i?mf(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var jt=(i,t,e)=>xf(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=e(r);fetch(r.href,s)}})();const Wh="BrBearCity.preferences",Yr={quality:{label:"畫面品質",choices:["省電","標準","精細"]},speed:{label:"滾輪縮放",choices:["慢速","標準","快速"]}},dr={quality:1,speed:1},Ta=Object.keys(Yr);try{const i=JSON.parse(localStorage.getItem(Wh)||"null");for(const t of Ta){const e=i==null?void 0:i[t];Number.isInteger(e)&&Yr[t].choices[e]!==void 0&&(dr[t]=e)}}catch{}function gf(i,t){dr[i]=t;try{localStorage.setItem(Wh,JSON.stringify(dr))}catch{}}function _f(i){return dr[i]}const vf=()=>[.55,1,1.6][dr.speed];function Mf(i){return[Math.min(1,.8*i),Math.min(1.7,i),Math.min(2,i*1.35)][dr.quality]}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ac="181",yf=0,pl=1,bf=2,Xh=1,qh=2,zn=3,ci=0,Ze=1,dn=2,Hn=0,hr=1,ml=2,xl=3,gl=4,Sf=5,Si=100,Ef=101,wf=102,Tf=103,Af=104,Cf=200,Rf=201,Pf=202,Lf=203,Aa=204,Ca=205,Df=206,If=207,Uf=208,Nf=209,Ff=210,Of=211,zf=212,Bf=213,kf=214,Ra=0,Pa=1,La=2,pr=3,Da=4,Ia=5,Ua=6,Na=7,Cc=0,Vf=1,Gf=2,oi=0,Hf=1,Wf=2,Xf=3,qf=4,Yf=5,$f=6,Zf=7,Yh=300,mr=301,xr=302,Fa=303,Oa=304,To=306,gr=1e3,kn=1001,za=1002,ln=1003,jf=1004,ws=1005,Qe=1006,Oo=1007,ri=1008,Jf=1008,Cn=1009,$h=1010,Zh=1011,ns=1012,Rc=1013,Pi=1014,wn=1015,Sr=1016,Pc=1017,Lc=1018,is=1020,jh=35902,Jh=35899,Kh=1021,Qh=1022,bn=1023,rs=1026,ss=1027,Ao=1028,Dc=1029,Ic=1030,Uc=1031,Nc=1033,eo=33776,no=33777,io=33778,ro=33779,Ba=35840,ka=35841,Va=35842,Ga=35843,Ha=36196,Wa=37492,Xa=37496,qa=37808,Ya=37809,$a=37810,Za=37811,ja=37812,Ja=37813,Ka=37814,Qa=37815,tc=37816,ec=37817,nc=37818,ic=37819,rc=37820,sc=37821,oc=36492,ac=36494,cc=36495,lc=36283,hc=36284,uc=36285,fc=36286,Kf=3200,Qf=3201,Fc=0,t0=1,ni="",$e="srgb",_r="srgb-linear",ho="linear",ue="srgb",Bi=7680,_l=519,e0=512,n0=513,i0=514,tu=515,r0=516,s0=517,o0=518,a0=519,dc=35044,vl="300 es",Tn=2e3,uo=2001;function eu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function c0(){const i=fo("canvas");return i.style.display="block",i}const Ml={};function po(...i){const t="THREE."+i.shift();console.log(t,...i)}function Vt(...i){const t="THREE."+i.shift();console.warn(t,...i)}function ge(...i){const t="THREE."+i.shift();console.error(t,...i)}function os(...i){const t=i.join(" ");t in Ml||(Ml[t]=!0,Vt(...i))}function l0(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}class Er{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yl=1234567;const $r=Math.PI/180,as=180/Math.PI;function An(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Oc(i,t){return(i%t+t)%t}function h0(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function u0(i,t,e){return i!==t?(e-i)/(t-i):0}function Zr(i,t,e){return(1-e)*i+e*t}function f0(i,t,e,n){return Zr(i,t,1-Math.exp(-e*n))}function d0(i,t=1){return t-Math.abs(Oc(i,t*2)-t)}function p0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function m0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function x0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function g0(i,t){return i+Math.random()*(t-i)}function _0(i){return i*(.5-Math.random())}function v0(i){i!==void 0&&(yl=i);let t=yl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function M0(i){return i*$r}function y0(i){return i*as}function b0(i){return(i&i-1)===0&&i!==0}function S0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function E0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function w0(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),x=o((n-t)/2);switch(r){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*f,a*h,a*l);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const qt={DEG2RAD:$r,RAD2DEG:as,generateUUID:An,clamp:Zt,euclideanModulo:Oc,mapLinear:h0,inverseLerp:u0,lerp:Zr,damp:f0,pingpong:d0,smoothstep:p0,smootherstep:m0,randInt:x0,randFloat:g0,randFloatSpread:_0,seededRandom:v0,degToRad:M0,radToDeg:y0,isPowerOfTwo:b0,ceilPowerOfTwo:S0,floorPowerOfTwo:E0,setQuaternionFromProperEuler:w0,normalize:ce,denormalize:yn};class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mn{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],d=s[o+0],f=s[o+1],x=s[o+2],g=s[o+3];if(a<=0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a>=1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=g;return}if(u!==g||c!==d||l!==f||h!==x){let m=c*d+l*f+h*x+u*g;m<0&&(d=-d,f=-f,x=-x,g=-g,m=-m);let p=1-a;if(m<.9995){const y=Math.acos(m),v=Math.sin(y);p=Math.sin(p*y)/v,a=Math.sin(a*y)/v,c=c*p+d*a,l=l*p+f*a,h=h*p+x*a,u=u*p+g*a}else{c=c*p+d*a,l=l*p+f*a,h=h*p+x*a,u=u*p+g*a;const y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],d=s[o+1],f=s[o+2],x=s[o+3];return t[e]=a*x+h*u+c*f-l*d,t[e+1]=c*x+h*d+l*u-a*f,t[e+2]=l*x+h*f+a*d-c*u,t[e+3]=h*x-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),d=c(n/2),f=c(r/2),x=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),h=2*(a*e-s*r),u=2*(s*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zo.copy(this).projectOnVector(t),this.sub(zo)}reflect(t){return this.sub(zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zo=new P,bl=new mn;class Xt{constructor(t,e,n,r,s,o,a,c,l){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],g=r[0],m=r[3],p=r[6],y=r[1],v=r[4],E=r[7],C=r[2],M=r[5],R=r[8];return s[0]=o*g+a*y+c*C,s[3]=o*m+a*v+c*M,s[6]=o*p+a*E+c*R,s[1]=l*g+h*y+u*C,s[4]=l*m+h*v+u*M,s[7]=l*p+h*E+u*R,s[2]=d*g+f*y+x*C,s[5]=d*m+f*v+x*M,s[8]=d*p+f*E+x*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,x=e*u+n*d+r*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return t[0]=u*g,t[1]=(r*l-h*n)*g,t[2]=(a*n-r*o)*g,t[3]=d*g,t[4]=(h*e-r*c)*g,t[5]=(r*s-a*e)*g,t[6]=f*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bo.makeScale(t,e)),this}rotate(t){return this.premultiply(Bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Bo=new Xt,Sl=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),El=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){const i={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ue&&(r.r=Wn(r.r),r.g=Wn(r.g),r.b=Wn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ni?ho:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return os("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return os("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_r]:{primaries:t,whitePoint:n,transfer:ho,toXYZ:Sl,fromXYZ:El,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Sl,fromXYZ:El,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}const ee=T0();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ki;class A0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ki===void 0&&(ki=fo("canvas")),ki.width=t.width,ki.height=t.height;const r=ki.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=fo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Wn(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let C0=0;class zc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=An(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ko(r[o].image)):s.push(ko(r[o]))}else s=ko(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?A0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}let R0=0;const Vo=new P;class He extends Er{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=kn,r=kn,s=Qe,o=ri,a=bn,c=Cn,l=He.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=An(),this.name="",this.source=new zc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gr:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gr:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Yh;He.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,n=0,r=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,E=(f+1)/2,C=(p+1)/2,M=(h+d)/4,R=(u+g)/4,D=(x+m)/4;return v>E&&v>C?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=M/n,s=R/n):E>C?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=M/r,s=D/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=R/s,r=D/s),this.set(n,r,s,e),this}let y=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(u-g)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class P0 extends Er{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new He(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new zc(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends P0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nu extends He{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class L0 extends He{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class li{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(s,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ts.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ts.copy(n.boundingBox)),Ts.applyMatrix4(t.matrixWorld),this.union(Ts)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Pr),As.subVectors(this.max,Pr),Vi.subVectors(t.a,Pr),Gi.subVectors(t.b,Pr),Hi.subVectors(t.c,Pr),Zn.subVectors(Gi,Vi),jn.subVectors(Hi,Gi),pi.subVectors(Vi,Hi);let e=[0,-Zn.z,Zn.y,0,-jn.z,jn.y,0,-pi.z,pi.y,Zn.z,0,-Zn.x,jn.z,0,-jn.x,pi.z,0,-pi.x,-Zn.y,Zn.x,0,-jn.y,jn.x,0,-pi.y,pi.x,0];return!Go(e,Vi,Gi,Hi,As)||(e=[1,0,0,0,1,0,0,0,1],!Go(e,Vi,Gi,Hi,As))?!1:(Cs.crossVectors(Zn,jn),e=[Cs.x,Cs.y,Cs.z],Go(e,Vi,Gi,Hi,As))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Ln=[new P,new P,new P,new P,new P,new P,new P,new P],_n=new P,Ts=new li,Vi=new P,Gi=new P,Hi=new P,Zn=new P,jn=new P,pi=new P,Pr=new P,As=new P,Cs=new P,mi=new P;function Go(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){mi.fromArray(i,s);const a=r.x*Math.abs(mi.x)+r.y*Math.abs(mi.y)+r.z*Math.abs(mi.z),c=t.dot(mi),l=e.dot(mi),h=n.dot(mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const D0=new li,Lr=new P,Ho=new P;class xs{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):D0.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);const e=Lr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Lr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Ho)),this.expandByPoint(Lr.copy(t.center).sub(Ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Dn=new P,Wo=new P,Rs=new P,Jn=new P,Xo=new P,Ps=new P,qo=new P;class Bc{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Wo.copy(t).add(e).multiplyScalar(.5),Rs.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(Wo);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Rs),a=Jn.dot(this.direction),c=-Jn.dot(Rs),l=Jn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,x;if(h>0)if(u=o*c-a,d=o*a-c,x=s*h,u>=0)if(d>=-x)if(d<=x){const g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wo).addScaledVector(Rs,d),f}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);const n=Dn.dot(this.direction),r=Dn.dot(Dn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,r,s){Xo.subVectors(e,t),Ps.subVectors(n,t),qo.crossVectors(Xo,Ps);let o=this.direction.dot(qo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jn.subVectors(this.origin,t);const c=a*this.direction.dot(Ps.crossVectors(Jn,Ps));if(c<0)return null;const l=a*this.direction.dot(Xo.cross(Jn));if(l<0||c+l>o)return null;const h=-a*Jn.dot(qo);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,r,s,o,a,c,l,h,u,d,f,x,g,m){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,h,u,d,f,x,g,m)}set(t,e,n,r,s,o,a,c,l,h,u,d,f,x,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Wi.setFromMatrixColumn(t,0).length(),s=1/Wi.setFromMatrixColumn(t,1).length(),o=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,x=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+x*l,e[5]=d-g*l,e[9]=-a*c,e[2]=g-d*l,e[6]=x+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,x=l*h,g=l*u;e[0]=d+g*a,e[4]=x*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-x,e[6]=g+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,x=l*h,g=l*u;e[0]=d-g*a,e[4]=-o*u,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,x=a*h,g=a*u;e[0]=c*h,e[4]=x*l-f,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=g-d*u,e[8]=x*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+x,e[10]=d-g*u}else if(t.order==="XZY"){const d=o*c,f=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(I0,t,U0)}lookAt(t,e,n){const r=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),Kn.crossVectors(n,sn),Kn.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),Kn.crossVectors(n,sn)),Kn.normalize(),Ls.crossVectors(sn,Kn),r[0]=Kn.x,r[4]=Ls.x,r[8]=sn.x,r[1]=Kn.y,r[5]=Ls.y,r[9]=sn.y,r[2]=Kn.z,r[6]=Ls.z,r[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],g=n[6],m=n[10],p=n[14],y=n[3],v=n[7],E=n[11],C=n[15],M=r[0],R=r[4],D=r[8],w=r[12],b=r[1],L=r[5],O=r[9],z=r[13],X=r[2],V=r[6],q=r[10],Z=r[14],H=r[3],it=r[7],at=r[11],yt=r[15];return s[0]=o*M+a*b+c*X+l*H,s[4]=o*R+a*L+c*V+l*it,s[8]=o*D+a*O+c*q+l*at,s[12]=o*w+a*z+c*Z+l*yt,s[1]=h*M+u*b+d*X+f*H,s[5]=h*R+u*L+d*V+f*it,s[9]=h*D+u*O+d*q+f*at,s[13]=h*w+u*z+d*Z+f*yt,s[2]=x*M+g*b+m*X+p*H,s[6]=x*R+g*L+m*V+p*it,s[10]=x*D+g*O+m*q+p*at,s[14]=x*w+g*z+m*Z+p*yt,s[3]=y*M+v*b+E*X+C*H,s[7]=y*R+v*L+E*V+C*it,s[11]=y*D+v*O+E*q+C*at,s[15]=y*w+v*z+E*Z+C*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],g=t[7],m=t[11],p=t[15];return x*(+s*c*u-r*l*u-s*a*d+n*l*d+r*a*f-n*c*f)+g*(+e*c*f-e*l*d+s*o*d-r*o*f+r*l*h-s*c*h)+m*(+e*l*u-e*a*f-s*o*u+n*o*f+s*a*h-n*l*h)+p*(-r*a*h-e*c*u+e*a*d+r*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],g=t[13],m=t[14],p=t[15],y=u*m*l-g*d*l+g*c*f-a*m*f-u*c*p+a*d*p,v=x*d*l-h*m*l-x*c*f+o*m*f+h*c*p-o*d*p,E=h*g*l-x*u*l+x*a*f-o*g*f-h*a*p+o*u*p,C=x*u*c-h*g*c-x*a*d+o*g*d+h*a*m-o*u*m,M=e*y+n*v+r*E+s*C;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/M;return t[0]=y*R,t[1]=(g*d*s-u*m*s-g*r*f+n*m*f+u*r*p-n*d*p)*R,t[2]=(a*m*s-g*c*s+g*r*l-n*m*l-a*r*p+n*c*p)*R,t[3]=(u*c*s-a*d*s-u*r*l+n*d*l+a*r*f-n*c*f)*R,t[4]=v*R,t[5]=(h*m*s-x*d*s+x*r*f-e*m*f-h*r*p+e*d*p)*R,t[6]=(x*c*s-o*m*s-x*r*l+e*m*l+o*r*p-e*c*p)*R,t[7]=(o*d*s-h*c*s+h*r*l-e*d*l-o*r*f+e*c*f)*R,t[8]=E*R,t[9]=(x*u*s-h*g*s-x*n*f+e*g*f+h*n*p-e*u*p)*R,t[10]=(o*g*s-x*a*s+x*n*l-e*g*l-o*n*p+e*a*p)*R,t[11]=(h*a*s-o*u*s-h*n*l+e*u*l+o*n*f-e*a*f)*R,t[12]=C*R,t[13]=(h*g*r-x*u*r+x*n*d-e*g*d-h*n*m+e*u*m)*R,t[14]=(x*a*r-o*g*r-x*n*c+e*g*c+o*n*m-e*a*m)*R,t[15]=(o*u*r-h*a*r+h*n*c-e*u*c-o*n*d+e*a*d)*R,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,x=s*u,g=o*h,m=o*u,p=a*u,y=c*l,v=c*h,E=c*u,C=n.x,M=n.y,R=n.z;return r[0]=(1-(g+p))*C,r[1]=(f+E)*C,r[2]=(x-v)*C,r[3]=0,r[4]=(f-E)*M,r[5]=(1-(d+p))*M,r[6]=(m+y)*M,r[7]=0,r[8]=(x+v)*R,r[9]=(m-y)*R,r[10]=(1-(d+g))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Wi.set(r[0],r[1],r[2]).length();const o=Wi.set(r[4],r[5],r[6]).length(),a=Wi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],vn.copy(this);const l=1/s,h=1/o,u=1/a;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,e.setFromRotationMatrix(vn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Tn,c=!1){const l=this.elements,h=2*s/(e-t),u=2*s/(n-r),d=(e+t)/(e-t),f=(n+r)/(n-r);let x,g;if(c)x=s/(o-s),g=o*s/(o-s);else if(a===Tn)x=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===uo)x=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Tn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-r),d=-(e+t)/(e-t),f=-(n+r)/(n-r);let x,g;if(c)x=1/(o-s),g=o/(o-s);else if(a===Tn)x=-2/(o-s),g=-(o+s)/(o-s);else if(a===uo)x=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Wi=new P,vn=new re,I0=new P(0,0,0),U0=new P(1,1,1),Kn=new P,Ls=new P,sn=new P,wl=new re,Tl=new mn;class en{constructor(t=0,e=0,n=0,r=en.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tl.setFromEuler(this),this.setFromQuaternion(Tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}en.DEFAULT_ORDER="XYZ";class kc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let N0=0;const Al=new P,Xi=new mn,In=new re,Ds=new P,Dr=new P,F0=new P,O0=new mn,Cl=new P(1,0,0),Rl=new P(0,1,0),Pl=new P(0,0,1),Ll={type:"added"},z0={type:"removed"},qi={type:"childadded",child:null},Yo={type:"childremoved",child:null};class Ce extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new P,e=new en,n=new mn,r=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new re},normalMatrix:{value:new Xt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(Cl,t)}rotateY(t){return this.rotateOnAxis(Rl,t)}rotateZ(t){return this.rotateOnAxis(Pl,t)}translateOnAxis(t,e){return Al.copy(t).applyQuaternion(this.quaternion),this.position.add(Al.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cl,t)}translateY(t){return this.translateOnAxis(Rl,t)}translateZ(t){return this.translateOnAxis(Pl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ds.copy(t):Ds.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Dr,Ds,this.up):In.lookAt(Ds,Dr,this.up),this.quaternion.setFromRotationMatrix(In),r&&(In.extractRotation(r.matrixWorld),Xi.setFromRotationMatrix(In),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ll),qi.child=t,this.dispatchEvent(qi),qi.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(z0),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ll),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,F0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,O0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Ce.DEFAULT_UP=new P(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new P,Un=new P,$o=new P,Nn=new P,Yi=new P,$i=new P,Dl=new P,Zo=new P,jo=new P,Jo=new P,Ko=new we,Qo=new we,ta=new we;class pn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Mn.subVectors(t,e),r.cross(Mn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Mn.subVectors(r,e),Un.subVectors(n,e),$o.subVectors(t,e);const o=Mn.dot(Mn),a=Mn.dot(Un),c=Mn.dot($o),l=Un.dot(Un),h=Un.dot($o),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,x=(o*h-a*c)*d;return s.set(1-f-x,x,f)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Nn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Nn.x),c.addScaledVector(o,Nn.y),c.addScaledVector(a,Nn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Ko.setScalar(0),Qo.setScalar(0),ta.setScalar(0),Ko.fromBufferAttribute(t,e),Qo.fromBufferAttribute(t,n),ta.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ko,s.x),o.addScaledVector(Qo,s.y),o.addScaledVector(ta,s.z),o}static isFrontFacing(t,e,n,r){return Mn.subVectors(n,e),Un.subVectors(t,e),Mn.cross(Un).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),Mn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return pn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;Yi.subVectors(r,n),$i.subVectors(s,n),Zo.subVectors(t,n);const c=Yi.dot(Zo),l=$i.dot(Zo);if(c<=0&&l<=0)return e.copy(n);jo.subVectors(t,r);const h=Yi.dot(jo),u=$i.dot(jo);if(h>=0&&u<=h)return e.copy(r);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Yi,o);Jo.subVectors(t,s);const f=Yi.dot(Jo),x=$i.dot(Jo);if(x>=0&&f<=x)return e.copy(s);const g=f*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector($i,a);const m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Dl.subVectors(s,r),a=(u-h)/(u-h+(f-x)),e.copy(r).addScaledVector(Dl,a);const p=1/(m+g+d);return o=g*p,a=d*p,e.copy(n).addScaledVector(Yi,o).addScaledVector($i,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const iu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Is={h:0,s:0,l:0};function ea(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ee.workingColorSpace){if(t=Oc(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ea(o,s,t+1/3),this.g=ea(o,s,t),this.b=ea(o,s,t-1/3)}return ee.colorSpaceToWorking(this,r),this}setStyle(t,e=$e){function n(s){s!==void 0&&parseFloat(s)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=iu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return ee.workingToColorSpace(Ve.copy(this),t),Math.round(Zt(Ve.r*255,0,255))*65536+Math.round(Zt(Ve.g*255,0,255))*256+Math.round(Zt(Ve.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,r=Ve.g,s=Ve.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=$e){ee.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,r=Ve.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(Is);const n=Zr(Qn.h,Is.h,e),r=Zr(Qn.s,Is.s,e),s=Zr(Qn.l,Is.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Bt;Bt.NAMES=iu;let B0=0;class Ni extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=An(),this.name="",this.type="Material",this.blending=hr,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ca,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ca&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class hi extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new P,Us=new st;let k0=0;class Oe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dc,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Us.fromBufferAttribute(this,e),Us.applyMatrix3(t),this.setXY(e,Us.x,Us.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==dc&&(t.usage=this.usage),t}}class ru extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class su extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Kt extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let V0=0;const un=new re,na=new Ce,Zi=new P,on=new li,Ir=new li,Fe=new P;class Pe extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eu(t)?su:ru)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return na.lookAt(t),na.updateMatrix(),this.applyMatrix4(na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];on.setFromBufferAttribute(s),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(on.min,Ir.min),on.expandByPoint(Fe),Fe.addVectors(on.max,Ir.max),on.expandByPoint(Fe)):(on.expandByPoint(Ir.min),on.expandByPoint(Ir.max))}on.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Fe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Fe));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Fe.fromBufferAttribute(a,l),c&&(Zi.fromBufferAttribute(t,l),Fe.add(Zi)),r=Math.max(r,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new P,c[D]=new P;const l=new P,h=new P,u=new P,d=new st,f=new st,x=new st,g=new P,m=new P;function p(D,w,b){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),d.fromBufferAttribute(s,D),f.fromBufferAttribute(s,w),x.fromBufferAttribute(s,b),h.sub(l),u.sub(l),f.sub(d),x.sub(d);const L=1/(f.x*x.y-x.x*f.y);isFinite(L)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(L),a[D].add(g),a[w].add(g),a[b].add(g),c[D].add(m),c[w].add(m),c[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,w=y.length;D<w;++D){const b=y[D],L=b.start,O=b.count;for(let z=L,X=L+O;z<X;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const v=new P,E=new P,C=new P,M=new P;function R(D){C.fromBufferAttribute(r,D),M.copy(C);const w=a[D];v.copy(w),v.sub(C.multiplyScalar(C.dot(w))).normalize(),E.crossVectors(M,w);const L=E.dot(c[D])<0?-1:1;o.setXYZW(D,v.x,v.y,v.z,L)}for(let D=0,w=y.length;D<w;++D){const b=y[D],L=b.start,O=b.count;for(let z=L,X=L+O;z<X;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const r=new P,s=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*h;for(let p=0;p<h;p++)d[x++]=l[f++]}return new Oe(d,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Pe,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Il=new re,xi=new Bc,Ns=new xs,Ul=new P,Fs=new P,Os=new P,zs=new P,ia=new P,Bs=new P,Nl=new P,ks=new P;class Re extends Ce{constructor(t=new Pe,e=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Bs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(ia.fromBufferAttribute(u,t),o?Bs.addScaledVector(ia,h):Bs.addScaledVector(ia.sub(e),h))}e.add(Bs)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere),Ns.applyMatrix4(s),xi.copy(t.ray).recast(t.near),!(Ns.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Ns,Ul)===null||xi.origin.distanceToSquared(Ul)>(t.far-t.near)**2))&&(Il.copy(s).invert(),xi.copy(t.ray).applyMatrix4(Il),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){const m=d[x],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let E=y,C=v;E<C;E+=3){const M=a.getX(E),R=a.getX(E+1),D=a.getX(E+2);r=Vs(this,p,t,n,l,h,u,M,R,D),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){const y=a.getX(m),v=a.getX(m+1),E=a.getX(m+2);r=Vs(this,o,t,n,l,h,u,y,v,E),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){const m=d[x],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let E=y,C=v;E<C;E+=3){const M=E,R=E+1,D=E+2;r=Vs(this,p,t,n,l,h,u,M,R,D),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const x=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){const y=m,v=m+1,E=m+2;r=Vs(this,o,t,n,l,h,u,y,v,E),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function G0(i,t,e,n,r,s,o,a){let c;if(t.side===Ze?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===ci,a),c===null)return null;ks.copy(a),ks.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ks);return l<e.near||l>e.far?null:{distance:l,point:ks.clone(),object:i}}function Vs(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,Fs),i.getVertexPosition(c,Os),i.getVertexPosition(l,zs);const h=G0(i,t,e,n,Fs,Os,zs,Nl);if(h){const u=new P;pn.getBarycoord(Nl,Fs,Os,zs,u),r&&(h.uv=pn.getInterpolatedAttribute(r,a,c,l,u,new st)),s&&(h.uv1=pn.getInterpolatedAttribute(s,a,c,l,u,new st)),o&&(h.normal=pn.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new P,materialIndex:0};pn.getNormal(Fs,Os,zs,d.normal),h.face=d,h.barycoord=u}return h}class Fi extends Pe{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;x("z","y","x",-1,-1,n,e,t,o,s,0),x("z","y","x",1,-1,n,e,-t,o,s,1),x("x","z","y",1,1,t,n,e,r,o,2),x("x","z","y",1,-1,t,n,-e,r,o,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function x(g,m,p,y,v,E,C,M,R,D,w){const b=E/R,L=C/D,O=E/2,z=C/2,X=M/2,V=R+1,q=D+1;let Z=0,H=0;const it=new P;for(let at=0;at<q;at++){const yt=at*L-z;for(let Gt=0;Gt<V;Gt++){const Yt=Gt*b-O;it[g]=Yt*y,it[m]=yt*v,it[p]=X,l.push(it.x,it.y,it.z),it[g]=0,it[m]=0,it[p]=M>0?1:-1,h.push(it.x,it.y,it.z),u.push(Gt/R),u.push(1-at/D),Z+=1}}for(let at=0;at<D;at++)for(let yt=0;yt<R;yt++){const Gt=d+yt+V*at,Yt=d+yt+V*(at+1),Qt=d+(yt+1)+V*(at+1),ne=d+(yt+1)+V*at;c.push(Gt,Yt,ne),c.push(Yt,Qt,ne),H+=6}a.addGroup(f,H,w),f+=H,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function vr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Ye(i){const t={};for(let e=0;e<i.length;e++){const n=vr(i[e]);for(const r in n)t[r]=n[r]}return t}function H0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ou(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const W0={clone:vr,merge:Ye};var X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=H0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class au extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new P,Fl=new st,Ol=new st;class cn extends au{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=as*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return as*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,Fl,Ol),e.subVectors(Ol,Fl)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($r*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ji=-90,Ji=1;class Y0 extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new cn(ji,Ji,t,e);r.layers=this.layers,this.add(r);const s=new cn(ji,Ji,t,e);s.layers=this.layers,this.add(s);const o=new cn(ji,Ji,t,e);o.layers=this.layers,this.add(o);const a=new cn(ji,Ji,t,e);a.layers=this.layers,this.add(a);const c=new cn(ji,Ji,t,e);c.layers=this.layers,this.add(c);const l=new cn(ji,Ji,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class cu extends He{constructor(t=[],e=mr,n,r,s,o,a,c,l,h){super(t,e,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class $0 extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new cu(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Fi(5,5,5),s=new Rn({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Hn});s.uniforms.tEquirect.value=e;const o=new Re(r,s),a=e.minFilter;return e.minFilter===ri&&(e.minFilter=Qe),new Y0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class wi extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Z0={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new wi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Vc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new Vc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class j0 extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new en,this.environmentIntensity=1,this.environmentRotation=new en,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class J0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dc,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qe=new P;class mo{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new mo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class lu extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ki;const Ur=new P,Qi=new P,tr=new P,er=new st,Nr=new st,hu=new re,Gs=new P,Fr=new P,Hs=new P,zl=new st,sa=new st,Bl=new st;class K0 extends Ce{constructor(t=new lu){if(super(),this.isSprite=!0,this.type="Sprite",Ki===void 0){Ki=new Pe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new J0(e,5);Ki.setIndex([0,1,2,0,2,3]),Ki.setAttribute("position",new mo(n,3,0,!1)),Ki.setAttribute("uv",new mo(n,2,3,!1))}this.geometry=Ki,this.material=t,this.center=new st(.5,.5),this.count=1}raycast(t,e){t.camera===null&&ge('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qi.setFromMatrixScale(this.matrixWorld),hu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),tr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qi.multiplyScalar(-tr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;Ws(Gs.set(-.5,-.5,0),tr,o,Qi,r,s),Ws(Fr.set(.5,-.5,0),tr,o,Qi,r,s),Ws(Hs.set(.5,.5,0),tr,o,Qi,r,s),zl.set(0,0),sa.set(1,0),Bl.set(1,1);let a=t.ray.intersectTriangle(Gs,Fr,Hs,!1,Ur);if(a===null&&(Ws(Fr.set(-.5,.5,0),tr,o,Qi,r,s),sa.set(0,1),a=t.ray.intersectTriangle(Gs,Hs,Fr,!1,Ur),a===null))return;const c=t.ray.origin.distanceTo(Ur);c<t.near||c>t.far||e.push({distance:c,point:Ur.clone(),uv:pn.getInterpolation(Ur,Gs,Fr,Hs,zl,sa,Bl,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ws(i,t,e,n,r,s){er.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Nr.x=s*er.x-r*er.y,Nr.y=r*er.x+s*er.y):Nr.copy(er),i.copy(t),i.x+=Nr.x,i.y+=Nr.y,i.applyMatrix4(hu)}class Co extends He{constructor(t=null,e=1,n=1,r,s,o,a,c,l=ln,h=ln,u,d){super(null,o,a,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kl extends Oe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const nr=new re,Vl=new re,Xs=[],Gl=new li,Q0=new re,Or=new Re,zr=new xs;class Mr extends Re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Q0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),Gl.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(Gl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,nr),zr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),t.ray.intersectsSphere(zr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,nr),Vl.multiplyMatrices(n,nr),Or.matrixWorld=Vl,Or.raycast(t,Xs);for(let o=0,a=Xs.length;o<a;o++){const c=Xs[o];c.instanceId=s,c.object=this,e.push(c)}Xs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new kl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Co(new Float32Array(r*this.count),r,this.count,Ao,wn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const oa=new P,td=new P,ed=new Xt;class bi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=oa.subVectors(n,e).cross(td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(oa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ed.getNormalMatrix(t),r=this.coplanarPoint(oa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gi=new xs,nd=new st(.5,.5),qs=new P;class Gc{constructor(t=new bi,e=new bi,n=new bi,r=new bi,s=new bi,o=new bi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Tn,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],x=s[8],g=s[9],m=s[10],p=s[11],y=s[12],v=s[13],E=s[14],C=s[15];if(r[0].setComponents(l-o,f-h,p-x,C-y).normalize(),r[1].setComponents(l+o,f+h,p+x,C+y).normalize(),r[2].setComponents(l+a,f+u,p+g,C+v).normalize(),r[3].setComponents(l-a,f-u,p-g,C-v).normalize(),n)r[4].setComponents(c,d,m,E).normalize(),r[5].setComponents(l-c,f-d,p-m,C-E).normalize();else if(r[4].setComponents(l-c,f-d,p-m,C-E).normalize(),e===Tn)r[5].setComponents(l+c,f+d,p+m,C+E).normalize();else if(e===uo)r[5].setComponents(c,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(t){gi.center.set(0,0,0);const e=nd.distanceTo(t.center);return gi.radius=.7071067811865476+e,gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(qs.x=r.normal.x>0?t.max.x:t.min.x,qs.y=r.normal.y>0?t.max.y:t.min.y,qs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(qs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wr extends He{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class uu extends He{constructor(t,e,n=Pi,r,s,o,a=ln,c=ln,l,h=rs,u=1){if(h!==rs&&h!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class fu extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class qn extends Pe{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],d=[],f=[];let x=0;const g=[],m=n/2;let p=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function y(){const E=new P,C=new P;let M=0;const R=(e-t)/n;for(let D=0;D<=s;D++){const w=[],b=D/s,L=b*(e-t)+t;for(let O=0;O<=r;O++){const z=O/r,X=z*c+a,V=Math.sin(X),q=Math.cos(X);C.x=L*V,C.y=-b*n+m,C.z=L*q,u.push(C.x,C.y,C.z),E.set(V,R,q).normalize(),d.push(E.x,E.y,E.z),f.push(z,1-b),w.push(x++)}g.push(w)}for(let D=0;D<r;D++)for(let w=0;w<s;w++){const b=g[w][D],L=g[w+1][D],O=g[w+1][D+1],z=g[w][D+1];(t>0||w!==0)&&(h.push(b,L,z),M+=3),(e>0||w!==s-1)&&(h.push(L,O,z),M+=3)}l.addGroup(p,M,0),p+=M}function v(E){const C=x,M=new st,R=new P;let D=0;const w=E===!0?t:e,b=E===!0?1:-1;for(let O=1;O<=r;O++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),x++;const L=x;for(let O=0;O<=r;O++){const X=O/r*c+a,V=Math.cos(X),q=Math.sin(X);R.x=w*q,R.y=m*b,R.z=w*V,u.push(R.x,R.y,R.z),d.push(0,b,0),M.x=V*.5+.5,M.y=q*.5*b+.5,f.push(M.x,M.y),x++}for(let O=0;O<r;O++){const z=C+O,X=L+O;E===!0?h.push(X,X+1,z):h.push(X+1,X,z),D+=3}l.addGroup(p,D,E===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const h=n[r],d=n[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new st:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,r=[],s=[],o=[],a=new P,c=new re;for(let f=0;f<=t;f++){const x=f/t;r[f]=this.getTangentAt(x,new P)}s[0]=new P,o[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(Zt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(r[f],s[f])}if(e===!0){let f=Math.acos(Zt(s[0].dot(s[t]),-1,1));f/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let x=1;x<=t;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],f*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hc extends Pn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new st){const n=e,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class id extends Hc{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wc(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const Ys=new P,aa=new Wc,ca=new Wc,la=new Wc;class Ro extends Pn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new P){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Ys.subVectors(r[0],r[1]).add(r[0]),l=Ys);const u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Ys.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Ys),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),aa.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,g,m),ca.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,g,m),la.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(aa.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ca.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),la.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(aa.calc(c),ca.calc(c),la.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new P().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hl(i,t,e,n,r){const s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function rd(i,t){const e=1-i;return e*e*t}function sd(i,t){return 2*(1-i)*i*t}function od(i,t){return i*i*t}function jr(i,t,e,n){return rd(i,t)+sd(i,e)+od(i,n)}function ad(i,t){const e=1-i;return e*e*e*t}function cd(i,t){const e=1-i;return 3*e*e*i*t}function ld(i,t){return 3*(1-i)*i*i*t}function hd(i,t){return i*i*i*t}function Jr(i,t,e,n,r){return ad(i,t)+cd(i,e)+ld(i,n)+hd(i,r)}class du extends Pn{constructor(t=new st,e=new st,n=new st,r=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new st){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,r.x,s.x,o.x,a.x),Jr(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ud extends Pn{constructor(t=new P,e=new P,n=new P,r=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new P){const n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,r.x,s.x,o.x,a.x),Jr(t,r.y,s.y,o.y,a.y),Jr(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pu extends Pn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fd extends Pn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mu extends Pn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(jr(t,r.x,s.x,o.x),jr(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xu extends Pn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(jr(t,r.x,s.x,o.x),jr(t,r.y,s.y,o.y),jr(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xc extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Hl(a,c.x,l.x,h.x,u.x),Hl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new st().fromArray(r))}return this}}var xo=Object.freeze({__proto__:null,ArcCurve:id,CatmullRomCurve3:Ro,CubicBezierCurve:du,CubicBezierCurve3:ud,EllipseCurve:Hc,LineCurve:pu,LineCurve3:fd,QuadraticBezierCurve:mu,QuadraticBezierCurve3:xu,SplineCurve:Xc});class dd extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const r=t.curves[e];this.curves.push(new xo[r.type]().fromJSON(r))}return this}}class Wl extends dd{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new pu(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){const s=new mu(this.currentPoint.clone(),new st(t,e),new st(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){const a=new du(this.currentPoint.clone(),new st(t,e),new st(n,r),new st(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Xc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){const l=new Hc(t,e,n,r,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class gu extends Wl{constructor(t){super(t),this.uuid=An(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const r=t.holes[e];this.holes.push(new Wl().fromJSON(r))}return this}}function pd(i,t,e=2){const n=t&&t.length,r=n?t[0]*e:i.length;let s=_u(i,0,r,e,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=vd(i,t,s,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let d=e;d<r;d+=e){const f=i[d],x=i[d+1];f<a&&(a=f),x<c&&(c=x),f>h&&(h=f),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return cs(s,o,e,a,c,l,0),o}function _u(i,t,e,n,r){let s;if(r===Pd(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Xl(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Xl(o/n|0,i[o],i[o+1],s);return s&&yr(s,s.next)&&(hs(s),s=s.next),s}function Di(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(yr(e,e.next)||be(e.prev,e,e.next)===0)){if(hs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function cs(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Ed(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?xd(i,n,r,s):md(i)){t.push(c.i,i.i,l.i),hs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=gd(Di(i),t),cs(i,t,e,n,r,s,2)):o===2&&_d(i,t,e,n,r,s):cs(Di(i),t,e,n,r,s,1);break}}}function md(i){const t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;const r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(r,s,o),u=Math.min(a,c,l),d=Math.max(r,s,o),f=Math.max(a,c,l);let x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&Vr(r,a,s,c,o,l,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function xd(i,t,e,n){const r=i.prev,s=i,o=i.next;if(be(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,d=o.y,f=Math.min(a,c,l),x=Math.min(h,u,d),g=Math.max(a,c,l),m=Math.max(h,u,d),p=pc(f,x,t,e,n),y=pc(g,m,t,e,n);let v=i.prevZ,E=i.nextZ;for(;v&&v.z>=p&&E&&E.z<=y;){if(v.x>=f&&v.x<=g&&v.y>=x&&v.y<=m&&v!==r&&v!==o&&Vr(a,h,c,u,l,d,v.x,v.y)&&be(v.prev,v,v.next)>=0||(v=v.prevZ,E.x>=f&&E.x<=g&&E.y>=x&&E.y<=m&&E!==r&&E!==o&&Vr(a,h,c,u,l,d,E.x,E.y)&&be(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=g&&v.y>=x&&v.y<=m&&v!==r&&v!==o&&Vr(a,h,c,u,l,d,v.x,v.y)&&be(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;E&&E.z<=y;){if(E.x>=f&&E.x<=g&&E.y>=x&&E.y<=m&&E!==r&&E!==o&&Vr(a,h,c,u,l,d,E.x,E.y)&&be(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function gd(i,t){let e=i;do{const n=e.prev,r=e.next.next;!yr(n,r)&&Mu(n,e,e.next,r)&&ls(n,r)&&ls(r,n)&&(t.push(n.i,e.i,r.i),hs(e),hs(e.next),e=i=r),e=e.next}while(e!==i);return Di(e)}function _d(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ad(o,a)){let c=yu(o,a);o=Di(o,o.next),c=Di(c,c.next),cs(o,t,e,n,r,s,0),cs(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function vd(i,t,e,n){const r=[];for(let s=0,o=t.length;s<o;s++){const a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=_u(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Td(l))}r.sort(Md);for(let s=0;s<r.length;s++)e=yd(r[s],e);return e}function Md(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function yd(i,t){const e=bd(i,t);if(!e)return t;const n=yu(e,i);return Di(n,n.next),Di(e,e.next)}function bd(i,t){let e=t;const n=i.x,r=i.y;let s=-1/0,o;if(yr(i,e))return e;do{if(yr(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&vu(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){const u=Math.abs(r-e.y)/(n-e.x);ls(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Sd(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Sd(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function Ed(i,t,e,n){let r=i;do r.z===0&&(r.z=pc(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,wd(r)}function wd(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function pc(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Td(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vu(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function Vr(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&vu(i,t,e,n,r,s,o,a)}function Ad(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cd(i,t)&&(ls(i,t)&&ls(t,i)&&Rd(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||yr(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function yr(i,t){return i.x===t.x&&i.y===t.y}function Mu(i,t,e,n){const r=Zs(be(i,t,e)),s=Zs(be(i,t,n)),o=Zs(be(e,n,i)),a=Zs(be(e,n,t));return!!(r!==s&&o!==a||r===0&&$s(i,e,t)||s===0&&$s(i,n,t)||o===0&&$s(e,i,n)||a===0&&$s(e,t,n))}function $s(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Zs(i){return i>0?1:i<0?-1:0}function Cd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ls(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function Rd(i,t){let e=i,n=!1;const r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yu(i,t){const e=mc(i.i,i.x,i.y),n=mc(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Xl(i,t,e,n){const r=mc(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function hs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pd(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Ld{static triangulate(t,e,n=2){return pd(t,e,n)}}class ar{static area(t){const e=t.length;let n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return ar.area(t)<0}static triangulateShape(t,e){const n=[],r=[],s=[];ql(t),Yl(n,t);let o=t.length;e.forEach(ql);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Yl(n,e[c]);const a=Ld.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function ql(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yl(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class qc extends Pe{constructor(t=new gu([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Kt(r,3)),this.setAttribute("uv",new Kt(s,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Dd;let v,E=!1,C,M,R,D;p&&(v=p.getSpacedPoints(h),E=!0,d=!1,C=p.computeFrenetFrames(h,!1),M=new P,R=new P,D=new P),d||(m=0,f=0,x=0,g=0);const w=a.extractPoints(l);let b=w.shape;const L=w.holes;if(!ar.isClockWise(b)){b=b.reverse();for(let K=0,A=L.length;K<A;K++){const Q=L[K];ar.isClockWise(Q)&&(L[K]=Q.reverse())}}function z(K){const Q=10000000000000001e-36;let rt=K[0];for(let et=1;et<=K.length;et++){const $=et%K.length,gt=K[$],lt=gt.x-rt.x,Mt=gt.y-rt.y,T=lt*lt+Mt*Mt,_=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(rt.x),Math.abs(rt.y)),F=Q*_*_;if(T<=F){K.splice($,1),et--;continue}rt=gt}}z(b),L.forEach(z);const X=L.length,V=b;for(let K=0;K<X;K++){const A=L[K];b=b.concat(A)}function q(K,A,Q){return A||ge("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(A,Q)}const Z=b.length;function H(K,A,Q){let rt,et,$;const gt=K.x-A.x,lt=K.y-A.y,Mt=Q.x-K.x,T=Q.y-K.y,_=gt*gt+lt*lt,F=gt*T-lt*Mt;if(Math.abs(F)>Number.EPSILON){const W=Math.sqrt(_),tt=Math.sqrt(Mt*Mt+T*T),G=A.x-lt/W,Ct=A.y+gt/W,dt=Q.x-T/tt,Rt=Q.y+Mt/tt,Tt=((dt-G)*T-(Rt-Ct)*Mt)/(gt*T-lt*Mt);rt=G+gt*Tt-K.x,et=Ct+lt*Tt-K.y;const nt=rt*rt+et*et;if(nt<=2)return new st(rt,et);$=Math.sqrt(nt/2)}else{let W=!1;gt>Number.EPSILON?Mt>Number.EPSILON&&(W=!0):gt<-Number.EPSILON?Mt<-Number.EPSILON&&(W=!0):Math.sign(lt)===Math.sign(T)&&(W=!0),W?(rt=-lt,et=gt,$=Math.sqrt(_)):(rt=gt,et=lt,$=Math.sqrt(_/2))}return new st(rt/$,et/$)}const it=[];for(let K=0,A=V.length,Q=A-1,rt=K+1;K<A;K++,Q++,rt++)Q===A&&(Q=0),rt===A&&(rt=0),it[K]=H(V[K],V[Q],V[rt]);const at=[];let yt,Gt=it.concat();for(let K=0,A=X;K<A;K++){const Q=L[K];yt=[];for(let rt=0,et=Q.length,$=et-1,gt=rt+1;rt<et;rt++,$++,gt++)$===et&&($=0),gt===et&&(gt=0),yt[rt]=H(Q[rt],Q[$],Q[gt]);at.push(yt),Gt=Gt.concat(yt)}let Yt;if(m===0)Yt=ar.triangulateShape(V,L);else{const K=[],A=[];for(let Q=0;Q<m;Q++){const rt=Q/m,et=f*Math.cos(rt*Math.PI/2),$=x*Math.sin(rt*Math.PI/2)+g;for(let gt=0,lt=V.length;gt<lt;gt++){const Mt=q(V[gt],it[gt],$);At(Mt.x,Mt.y,-et),rt===0&&K.push(Mt)}for(let gt=0,lt=X;gt<lt;gt++){const Mt=L[gt];yt=at[gt];const T=[];for(let _=0,F=Mt.length;_<F;_++){const W=q(Mt[_],yt[_],$);At(W.x,W.y,-et),rt===0&&T.push(W)}rt===0&&A.push(T)}}Yt=ar.triangulateShape(K,A)}const Qt=Yt.length,ne=x+g;for(let K=0;K<Z;K++){const A=d?q(b[K],Gt[K],ne):b[K];E?(R.copy(C.normals[0]).multiplyScalar(A.x),M.copy(C.binormals[0]).multiplyScalar(A.y),D.copy(v[0]).add(R).add(M),At(D.x,D.y,D.z)):At(A.x,A.y,0)}for(let K=1;K<=h;K++)for(let A=0;A<Z;A++){const Q=d?q(b[A],Gt[A],ne):b[A];E?(R.copy(C.normals[K]).multiplyScalar(Q.x),M.copy(C.binormals[K]).multiplyScalar(Q.y),D.copy(v[K]).add(R).add(M),At(D.x,D.y,D.z)):At(Q.x,Q.y,u/h*K)}for(let K=m-1;K>=0;K--){const A=K/m,Q=f*Math.cos(A*Math.PI/2),rt=x*Math.sin(A*Math.PI/2)+g;for(let et=0,$=V.length;et<$;et++){const gt=q(V[et],it[et],rt);At(gt.x,gt.y,u+Q)}for(let et=0,$=L.length;et<$;et++){const gt=L[et];yt=at[et];for(let lt=0,Mt=gt.length;lt<Mt;lt++){const T=q(gt[lt],yt[lt],rt);E?At(T.x,T.y+v[h-1].y,v[h-1].x+Q):At(T.x,T.y,u+Q)}}}Y(),J();function Y(){const K=r.length/3;if(d){let A=0,Q=Z*A;for(let rt=0;rt<Qt;rt++){const et=Yt[rt];St(et[2]+Q,et[1]+Q,et[0]+Q)}A=h+m*2,Q=Z*A;for(let rt=0;rt<Qt;rt++){const et=Yt[rt];St(et[0]+Q,et[1]+Q,et[2]+Q)}}else{for(let A=0;A<Qt;A++){const Q=Yt[A];St(Q[2],Q[1],Q[0])}for(let A=0;A<Qt;A++){const Q=Yt[A];St(Q[0]+Z*h,Q[1]+Z*h,Q[2]+Z*h)}}n.addGroup(K,r.length/3-K,0)}function J(){const K=r.length/3;let A=0;xt(V,A),A+=V.length;for(let Q=0,rt=L.length;Q<rt;Q++){const et=L[Q];xt(et,A),A+=et.length}n.addGroup(K,r.length/3-K,1)}function xt(K,A){let Q=K.length;for(;--Q>=0;){const rt=Q;let et=Q-1;et<0&&(et=K.length-1);for(let $=0,gt=h+m*2;$<gt;$++){const lt=Z*$,Mt=Z*($+1),T=A+rt+lt,_=A+et+lt,F=A+et+Mt,W=A+rt+Mt;Wt(T,_,F,W)}}}function At(K,A,Q){c.push(K),c.push(A),c.push(Q)}function St(K,A,Q){se(K),se(A),se(Q);const rt=r.length/3,et=y.generateTopUV(n,r,rt-3,rt-2,rt-1);It(et[0]),It(et[1]),It(et[2])}function Wt(K,A,Q,rt){se(K),se(A),se(rt),se(A),se(Q),se(rt);const et=r.length/3,$=y.generateSideWallUV(n,r,et-6,et-3,et-2,et-1);It($[0]),It($[1]),It($[3]),It($[1]),It($[2]),It($[3])}function se(K){r.push(c[K*3+0]),r.push(c[K*3+1]),r.push(c[K*3+2])}function It(K){s.push(K.x),s.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Id(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const a=e[t.shapes[s]];n.push(a)}const r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new xo[r.type]().fromJSON(r)),new qc(n,t.options)}}const Dd={generateTopUV:function(i,t,e,n,r){const s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],h=t[r*3+1];return[new st(s,o),new st(a,c),new st(l,h)]},generateSideWallUV:function(i,t,e,n,r,s){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[r*3],f=t[r*3+1],x=t[r*3+2],g=t[s*3],m=t[s*3+1],p=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new st(o,1-c),new st(l,1-u),new st(d,1-x),new st(g,1-p)]:[new st(a,1-c),new st(h,1-u),new st(f,1-x),new st(m,1-p)]}};function Id(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class gs extends Pe{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Zt(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],h=1/e,u=new P,d=new st,f=new P,x=new P,g=new P;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),c.push(f.x,f.y,f.z),g.copy(x)}for(let y=0;y<=e;y++){const v=n+y*h*r,E=Math.sin(v),C=Math.cos(v);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*E,u.y=t[M].y,u.z=t[M].x*C,o.push(u.x,u.y,u.z),d.x=y/e,d.y=M/(t.length-1),a.push(d.x,d.y);const R=c[3*M+0]*E,D=c[3*M+1],w=c[3*M+0]*C;l.push(R,D,w)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){const E=v+y*t.length,C=E,M=E+t.length,R=E+t.length+1,D=E+1;s.push(C,M,D),s.push(R,D,M)}this.setIndex(s),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gs(t.points,t.segments,t.phiStart,t.phiLength)}}class Oi extends Pe{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=t/a,d=e/c,f=[],x=[],g=[],m=[];for(let p=0;p<h;p++){const y=p*d-o;for(let v=0;v<l;v++){const E=v*u-s;x.push(E,-y,0),g.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const v=y+l*p,E=y+l*(p+1),C=y+1+l*(p+1),M=y+1+l*p;f.push(v,E,M),f.push(E,C,M)}this.setIndex(f),this.setAttribute("position",new Kt(x,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Tr extends Pe{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/r,f=new P,x=new st;for(let g=0;g<=r;g++){for(let m=0;m<=n;m++){const p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let g=0;g<r;g++){const m=g*(n+1);for(let p=0;p<n;p++){const y=p+m,v=y,E=y+n+1,C=y+n+2,M=y+1;a.push(v,E,M),a.push(E,C,M)}}this.setIndex(a),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Yn extends Pe{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new P,d=new P,f=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){const y=[],v=p/n;let E=0;p===0&&o===0?E=.5/e:p===n&&c===Math.PI&&(E=-.5/e);for(let C=0;C<=e;C++){const M=C/e;u.x=-t*Math.cos(r+M*s)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(r+M*s)*Math.sin(o+v*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(M+E,1-v),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const v=h[p][y+1],E=h[p][y],C=h[p+1][y],M=h[p+1][y+1];(p!==0||o>0)&&f.push(v,E,M),(p!==n-1||c<Math.PI)&&f.push(E,C,M)}this.setIndex(f),this.setAttribute("position",new Kt(x,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _s extends Pe{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let x=0;x<=r;x++){const g=x/r*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/r),l.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=r;x++){const g=(r+1)*f+x-1,m=(r+1)*(f-1)+x-1,p=(r+1)*(f-1)+x,y=(r+1)*f+x;o.push(g,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class vs extends Pe{constructor(t=new xu(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};const o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,c=new P,l=new st;let h=new P;const u=[],d=[],f=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function g(){for(let v=0;v<e;v++)m(v);m(s===!1?e:0),y(),p()}function m(v){h=t.getPointAt(v/e,h);const E=o.normals[v],C=o.binormals[v];for(let M=0;M<=r;M++){const R=M/r*Math.PI*2,D=Math.sin(R),w=-Math.cos(R);c.x=w*E.x+D*C.x,c.y=w*E.y+D*C.y,c.z=w*E.z+D*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let E=1;E<=r;E++){const C=(r+1)*(v-1)+(E-1),M=(r+1)*v+(E-1),R=(r+1)*v+E,D=(r+1)*(v-1)+E;x.push(C,M,D),x.push(M,R,D)}}function y(){for(let v=0;v<=e;v++)for(let E=0;E<=r;E++)l.x=v/e,l.y=E/r,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new vs(new xo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class We extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ud extends We{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Nd extends Ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new en,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fd extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Od extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class bu extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class zd extends bu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ha=new re,$l=new P,Zl=new P;class Bd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gc,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;$l.setFromMatrixPosition(t.matrixWorld),e.position.copy($l),Zl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zl),e.updateMatrixWorld(),ha.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ha,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ha)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Su extends au{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class kd extends Bd{constructor(){super(new Su(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Eu extends bu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new kd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Vd extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const jl=new re;class Gd{constructor(t,e,n=0,r=1/0){this.ray=new Bc(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new kc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ge("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jl),this}intersectObject(t,e=!0,n=[]){return xc(t,this,n,e),n.sort(Jl),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)xc(t[r],this,n,e);return n.sort(Jl),n}}function Jl(i,t){return i.distance-t.distance}function xc(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)xc(s[o],t,e,!0)}}function Kl(i,t,e,n){const r=Hd(n);switch(e){case Kh:return i*t;case Ao:return i*t/r.components*r.byteLength;case Dc:return i*t/r.components*r.byteLength;case Ic:return i*t*2/r.components*r.byteLength;case Uc:return i*t*2/r.components*r.byteLength;case Qh:return i*t*3/r.components*r.byteLength;case bn:return i*t*4/r.components*r.byteLength;case Nc:return i*t*4/r.components*r.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:case Ga:return Math.max(i,16)*Math.max(t,8)/4;case Ba:case Va:return Math.max(i,8)*Math.max(t,8)/2;case Ha:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oc:case ac:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hd(i){switch(i){case Cn:case $h:return{byteLength:1,components:1};case ns:case Zh:case Sr:return{byteLength:2,components:1};case Pc:case Lc:return{byteLength:2,components:4};case Pi:case Rc:case wn:return{byteLength:4,components:1};case jh:case Jh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ac}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ac);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wu(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Wd(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){const x=u[d],g=u[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){const g=u[f];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jd=`#ifdef USE_AOMAP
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
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rp=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,pp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,mp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Op=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Hp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tm=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,im=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Rm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bm=`#ifdef USE_TRANSMISSION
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,Km=`#define DISTANCE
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
}`,Qm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ex=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nx=`uniform float scale;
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
}`,ix=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,sx=`uniform vec3 diffuse;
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
}`,ox=`#define LAMBERT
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
}`,ax=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cx=`#define MATCAP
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
}`,lx=`#define MATCAP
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
}`,hx=`#define NORMAL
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
}`,ux=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fx=`#define PHONG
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
}`,dx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,px=`#define STANDARD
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
}`,mx=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,xx=`#define TOON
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
}`,gx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_x=`uniform float size;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,yx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,bx=`uniform float rotation;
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
}`,Sx=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Xd,alphahash_pars_fragment:qd,alphamap_fragment:Yd,alphamap_pars_fragment:$d,alphatest_fragment:Zd,alphatest_pars_fragment:jd,aomap_fragment:Jd,aomap_pars_fragment:Kd,batching_pars_vertex:Qd,batching_vertex:tp,begin_vertex:ep,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:rp,bumpmap_pars_fragment:sp,clipping_planes_fragment:op,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:cp,clipping_planes_vertex:lp,color_fragment:hp,color_pars_fragment:up,color_pars_vertex:fp,color_vertex:dp,common:pp,cube_uv_reflection_fragment:mp,defaultnormal_vertex:xp,displacementmap_pars_vertex:gp,displacementmap_vertex:_p,emissivemap_fragment:vp,emissivemap_pars_fragment:Mp,colorspace_fragment:yp,colorspace_pars_fragment:bp,envmap_fragment:Sp,envmap_common_pars_fragment:Ep,envmap_pars_fragment:wp,envmap_pars_vertex:Tp,envmap_physical_pars_fragment:Op,envmap_vertex:Ap,fog_vertex:Cp,fog_pars_vertex:Rp,fog_fragment:Pp,fog_pars_fragment:Lp,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Up,lights_lambert_pars_fragment:Np,lights_pars_begin:Fp,lights_toon_fragment:zp,lights_toon_pars_fragment:Bp,lights_phong_fragment:kp,lights_phong_pars_fragment:Vp,lights_physical_fragment:Gp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Wp,lights_fragment_maps:Xp,lights_fragment_end:qp,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:$p,logdepthbuf_pars_vertex:Zp,logdepthbuf_vertex:jp,map_fragment:Jp,map_pars_fragment:Kp,map_particle_fragment:Qp,map_particle_pars_fragment:tm,metalnessmap_fragment:em,metalnessmap_pars_fragment:nm,morphinstance_vertex:im,morphcolor_vertex:rm,morphnormal_vertex:sm,morphtarget_pars_vertex:om,morphtarget_vertex:am,normal_fragment_begin:cm,normal_fragment_maps:lm,normal_pars_fragment:hm,normal_pars_vertex:um,normal_vertex:fm,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:pm,clearcoat_normal_fragment_maps:mm,clearcoat_pars_fragment:xm,iridescence_pars_fragment:gm,opaque_fragment:_m,packing:vm,premultiplied_alpha_fragment:Mm,project_vertex:ym,dithering_fragment:bm,dithering_pars_fragment:Sm,roughnessmap_fragment:Em,roughnessmap_pars_fragment:wm,shadowmap_pars_fragment:Tm,shadowmap_pars_vertex:Am,shadowmap_vertex:Cm,shadowmask_pars_fragment:Rm,skinbase_vertex:Pm,skinning_pars_vertex:Lm,skinning_vertex:Dm,skinnormal_vertex:Im,specularmap_fragment:Um,specularmap_pars_fragment:Nm,tonemapping_fragment:Fm,tonemapping_pars_fragment:Om,transmission_fragment:zm,transmission_pars_fragment:Bm,uv_pars_fragment:km,uv_pars_vertex:Vm,uv_vertex:Gm,worldpos_vertex:Hm,background_vert:Wm,background_frag:Xm,backgroundCube_vert:qm,backgroundCube_frag:Ym,cube_vert:$m,cube_frag:Zm,depth_vert:jm,depth_frag:Jm,distanceRGBA_vert:Km,distanceRGBA_frag:Qm,equirect_vert:tx,equirect_frag:ex,linedashed_vert:nx,linedashed_frag:ix,meshbasic_vert:rx,meshbasic_frag:sx,meshlambert_vert:ox,meshlambert_frag:ax,meshmatcap_vert:cx,meshmatcap_frag:lx,meshnormal_vert:hx,meshnormal_frag:ux,meshphong_vert:fx,meshphong_frag:dx,meshphysical_vert:px,meshphysical_frag:mx,meshtoon_vert:xx,meshtoon_frag:gx,points_vert:_x,points_frag:vx,shadow_vert:Mx,shadow_frag:yx,sprite_vert:bx,sprite_frag:Sx},pt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},En={basic:{uniforms:Ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ye([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ye([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ye([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ye([pt.points,pt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ye([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ye([pt.common,pt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ye([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ye([pt.sprite,pt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ye([pt.common,pt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ye([pt.lights,pt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};En.physical={uniforms:Ye([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const js={r:0,b:0,g:0},_i=new en,Ex=new re;function wx(i,t,e,n,r,s,o){const a=new Bt(0);let c=s===!0?0:1,l,h,u=null,d=0,f=null;function x(v){let E=v.isScene===!0?v.background:null;return E&&E.isTexture&&(E=(v.backgroundBlurriness>0?e:t).get(E)),E}function g(v){let E=!1;const C=x(v);C===null?p(a,c):C&&C.isColor&&(p(C,1),E=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,E){const C=x(E);C&&(C.isCubeTexture||C.mapping===To)?(h===void 0&&(h=new Re(new Fi(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:vr(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),_i.copy(E.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(_i)),h.material.toneMapped=ee.getTransfer(C.colorSpace)!==ue,(u!==C||d!==C.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Re(new Oi(2,2),new Rn({name:"BackgroundMaterial",uniforms:vr(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ee.getTransfer(C.colorSpace)!==ue,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,E){v.getRGB(js,ou(i)),n.buffers.color.setClear(js.r,js.g,js.b,E,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),c=E,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:g,addToRenderList:m,dispose:y}}function Tx(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null);let s=r,o=!1;function a(b,L,O,z,X){let V=!1;const q=u(z,O,L);s!==q&&(s=q,l(s.object)),V=f(b,z,O,X),V&&x(b,z,O,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,E(b,L,O,z),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,L,O){const z=O.wireframe===!0;let X=n[b.id];X===void 0&&(X={},n[b.id]=X);let V=X[L.id];V===void 0&&(V={},X[L.id]=V);let q=V[z];return q===void 0&&(q=d(c()),V[z]=q),q}function d(b){const L=[],O=[],z=[];for(let X=0;X<e;X++)L[X]=0,O[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:z,object:b,attributes:{},index:null}}function f(b,L,O,z){const X=s.attributes,V=L.attributes;let q=0;const Z=O.getAttributes();for(const H in Z)if(Z[H].location>=0){const at=X[H];let yt=V[H];if(yt===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor)),at===void 0||at.attribute!==yt||yt&&at.data!==yt.data)return!0;q++}return s.attributesNum!==q||s.index!==z}function x(b,L,O,z){const X={},V=L.attributes;let q=0;const Z=O.getAttributes();for(const H in Z)if(Z[H].location>=0){let at=V[H];at===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(at=b.instanceColor));const yt={};yt.attribute=at,at&&at.data&&(yt.data=at.data),X[H]=yt,q++}s.attributes=X,s.attributesNum=q,s.index=z}function g(){const b=s.newAttributes;for(let L=0,O=b.length;L<O;L++)b[L]=0}function m(b){p(b,0)}function p(b,L){const O=s.newAttributes,z=s.enabledAttributes,X=s.attributeDivisors;O[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),X[b]!==L&&(i.vertexAttribDivisor(b,L),X[b]=L)}function y(){const b=s.newAttributes,L=s.enabledAttributes;for(let O=0,z=L.length;O<z;O++)L[O]!==b[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function v(b,L,O,z,X,V,q){q===!0?i.vertexAttribIPointer(b,L,O,X,V):i.vertexAttribPointer(b,L,O,z,X,V)}function E(b,L,O,z){g();const X=z.attributes,V=O.getAttributes(),q=L.defaultAttributeValues;for(const Z in V){const H=V[Z];if(H.location>=0){let it=X[Z];if(it===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(it=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(it=b.instanceColor)),it!==void 0){const at=it.normalized,yt=it.itemSize,Gt=t.get(it);if(Gt===void 0)continue;const Yt=Gt.buffer,Qt=Gt.type,ne=Gt.bytesPerElement,Y=Qt===i.INT||Qt===i.UNSIGNED_INT||it.gpuType===Rc;if(it.isInterleavedBufferAttribute){const J=it.data,xt=J.stride,At=it.offset;if(J.isInstancedInterleavedBuffer){for(let St=0;St<H.locationSize;St++)p(H.location+St,J.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let St=0;St<H.locationSize;St++)m(H.location+St);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let St=0;St<H.locationSize;St++)v(H.location+St,yt/H.locationSize,Qt,at,xt*ne,(At+yt/H.locationSize*St)*ne,Y)}else{if(it.isInstancedBufferAttribute){for(let J=0;J<H.locationSize;J++)p(H.location+J,it.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let J=0;J<H.locationSize;J++)m(H.location+J);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let J=0;J<H.locationSize;J++)v(H.location+J,yt/H.locationSize,Qt,at,yt*ne,yt/H.locationSize*J*ne,Y)}}else if(q!==void 0){const at=q[Z];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(H.location,at);break;case 3:i.vertexAttrib3fv(H.location,at);break;case 4:i.vertexAttrib4fv(H.location,at);break;default:i.vertexAttrib1fv(H.location,at)}}}}y()}function C(){D();for(const b in n){const L=n[b];for(const O in L){const z=L[O];for(const X in z)h(z[X].object),delete z[X];delete L[O]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;const L=n[b.id];for(const O in L){const z=L[O];for(const X in z)h(z[X].object),delete z[X];delete L[O]}delete n[b.id]}function R(b){for(const L in n){const O=n[L];if(O[b.id]===void 0)continue;const z=O[b.id];for(const X in z)h(z[X].object),delete z[X];delete O[b.id]}}function D(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function Ax(i,t,e){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];e.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Cx(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const D=R===Sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Cn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==wn&&!D)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Vt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:E,vertexTextures:C,maxSamples:M}}function Rx(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new bi,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||r;return r=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||x===null||x.length===0||s&&!m)s?h(null):l();else{const y=s?0:n,v=y*4;let E=p.clippingState||null;c.value=E,E=h(x,d,v,f);for(let C=0;C!==v;++C)E[C]=e[C];p.clippingState=E,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=c.value,x!==!0||m===null){const p=f+g*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,E=f;v!==g;++v,E+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,E),m[E+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Px(i){let t=new WeakMap;function e(o,a){return a===Fa?o.mapping=mr:a===Oa&&(o.mapping=xr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Fa||a===Oa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new $0(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const si=4,Ql=[.125,.215,.35,.446,.526,.582],Ei=20,Lx=256,Br=new Su,th=new Bt;let ua=null,fa=0,da=0,pa=!1;const Dx=new P;class eh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=Dx}=s;ua=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ua,fa,da),this._renderer.xr.enabled=pa,t.scissorTest=!1,ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===mr||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ua=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:Sr,format:bn,colorSpace:_r,depthBuffer:!1},r=nh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nh(t,e,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ix(s)),this._blurMaterial=Nx(s,t,e),this._ggxMaterial=Ux(s,t,e)}return r}_compileMaterial(t){const e=new Re(new Pe,t);this._renderer.compile(e,Br)}_sceneToCubeUV(t,e,n,r,s){const c=new cn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(th),u.toneMapping=oi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Re(new Fi,new hi({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,m=g.material;let p=!1;const y=t.background;y?y.isColor&&(m.color.copy(y),t.background=null,p=!0):(m.color.copy(th),p=!0);for(let v=0;v<6;v++){const E=v%3;E===0?(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[v],s.y,s.z)):E===1?(c.up.set(0,0,l[v]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[v],s.z)):(c.up.set(0,l[v],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[v]));const C=this._cubeSize;ir(r,E*C,v>2?C:0,C,C),u.setRenderTarget(r),p&&u.render(g,c),u.render(t,c)}u.toneMapping=f,u.autoClear=d,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===mr||t.mapping===xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ih());const s=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;const a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;ir(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Br)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=n}_applyGGXFilter(t,e,n){const r=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const c=o.uniforms,l=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=.05+l*.95,f=u*d,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-si?n-x+si:0),p=4*(this._cubeSize-g);c.envMap.value=t.texture,c.roughness.value=f,c.mipInt.value=x-e,ir(s,m,p,3*g,2*g),r.setRenderTarget(s),r.render(a,Br),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=x-n,ir(t,m,p,3*g,2*g),r.setRenderTarget(t),r.render(a,Br)}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ge("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[r];u.material=l;const d=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ei-1),g=s/x,m=isFinite(s)?1+Math.floor(h*g):Ei;m>Ei&&Vt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);const p=[];let y=0;for(let R=0;R<Ei;++R){const D=R/g,w=Math.exp(-D*D/2);p.push(w),R===0?y+=w:R<m&&(y+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;const E=this._sizeLods[r],C=3*E*(r>v-si?r-v+si:0),M=4*(this._cubeSize-E);ir(e,C,M,3*E,2*E),c.setRenderTarget(e),c.render(u,Br)}}function Ix(i){const t=[],e=[],n=[];let r=i;const s=i-si+1+Ql.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-si?c=Ql[o-i+si-1]:o===0&&(c=0),e.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,p=1,y=new Float32Array(g*x*f),v=new Float32Array(m*x*f),E=new Float32Array(p*x*f);for(let M=0;M<f;M++){const R=M%3*2/3-1,D=M>2?0:-1,w=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];y.set(w,g*x*M),v.set(d,m*x*M);const b=[M,M,M,M,M,M];E.set(b,p*x*M)}const C=new Pe;C.setAttribute("position",new Oe(y,g)),C.setAttribute("uv",new Oe(v,m)),C.setAttribute("faceIndex",new Oe(E,p)),n.push(new Re(C,null)),r>si&&r--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function nh(i,t,e){const n=new Li(i,t,e);return n.texture.mapping=To,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ir(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Ux(i,t,e){return new Rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Lx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Po(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Nx(i,t,e){const n=new Float32Array(Ei),r=new P(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function ih(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function rh(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Po(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Po(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Fx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Fa||c===Oa,h=c===mr||c===xr;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new eh(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&r(f)?(e===null&&(e=new eh(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ox(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&os("WebGLRenderer: "+n+" extension not supported."),r}}}function zx(i,t,e,n){const r={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete r[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,x=u.attributes.position;let g=0;if(f!==null){const y=f.array;g=f.version;for(let v=0,E=y.length;v<E;v+=3){const C=y[v+0],M=y[v+1],R=y[v+2];d.push(C,M,M,R,R,C)}}else if(x!==void 0){const y=x.array;g=x.version;for(let v=0,E=y.length/3-1;v<E;v+=3){const C=v+0,M=v+1,R=v+2;d.push(C,M,M,R,R,C)}}else return;const m=new(eu(d)?su:ru)(d,1);m.version=g;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Bx(i,t,e){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,s,d*o),e.update(f,n,1)}function l(d,f,x){x!==0&&(i.drawElementsInstanced(n,f,s,d*o,x),e.update(f,n,x))}function h(d,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];e.update(m,n,1)}function u(d,f,x,g){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,g,0,x);let p=0;for(let y=0;y<x;y++)p+=f[y]*g[y];e.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function kx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:ge("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Vx(i,t,e){const n=new WeakMap,r=new we;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let b=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var f=b;d!==void 0&&d.texture.dispose();const x=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let E=0;x===!0&&(E=1),g===!0&&(E=2),m===!0&&(E=3);let C=a.attributes.position.count*E,M=1;C>t.maxTextureSize&&(M=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const R=new Float32Array(C*M*4*u),D=new nu(R,C,M,u);D.type=wn,D.needsUpdate=!0;const w=E*4;for(let L=0;L<u;L++){const O=p[L],z=y[L],X=v[L],V=C*M*4*L;for(let q=0;q<O.count;q++){const Z=q*w;x===!0&&(r.fromBufferAttribute(O,q),R[V+Z+0]=r.x,R[V+Z+1]=r.y,R[V+Z+2]=r.z,R[V+Z+3]=0),g===!0&&(r.fromBufferAttribute(z,q),R[V+Z+4]=r.x,R[V+Z+5]=r.y,R[V+Z+6]=r.z,R[V+Z+7]=0),m===!0&&(r.fromBufferAttribute(X,q),R[V+Z+8]=r.x,R[V+Z+9]=r.y,R[V+Z+10]=r.z,R[V+Z+11]=X.itemSize===4?r.w:1)}}d={count:u,texture:D,size:new st(C,M)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let m=0;m<l.length;m++)x+=l[m];const g=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Gx(i,t,e,n){let r=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==l&&(t.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const Tu=new He,sh=new uu(1,1),Au=new nu,Cu=new L0,Ru=new cu,oh=[],ah=[],ch=new Float32Array(16),lh=new Float32Array(9),hh=new Float32Array(4);function Ar(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=oh[r];if(s===void 0&&(s=new Float32Array(r),oh[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lo(i,t){let e=ah[t];e===void 0&&(e=new Int32Array(t),ah[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Hx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Wx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function Xx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function qx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function Yx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),Ne(e,n)}}function $x(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;lh.set(n),i.uniformMatrix3fv(this.addr,!1,lh),Ne(e,n)}}function Zx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;ch.set(n),i.uniformMatrix4fv(this.addr,!1,ch),Ne(e,n)}}function jx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function Kx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function Qx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function tg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function rg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(sh.compareFunction=tu,s=sh):s=Tu,e.setTexture2D(t||s,r)}function sg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Cu,r)}function og(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Ru,r)}function ag(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Au,r)}function cg(i){switch(i){case 5126:return Hx;case 35664:return Wx;case 35665:return Xx;case 35666:return qx;case 35674:return Yx;case 35675:return $x;case 35676:return Zx;case 5124:case 35670:return jx;case 35667:case 35671:return Jx;case 35668:case 35672:return Kx;case 35669:case 35673:return Qx;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return ag}}function lg(i,t){i.uniform1fv(this.addr,t)}function hg(i,t){const e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function ug(i,t){const e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function fg(i,t){const e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function dg(i,t){const e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function pg(i,t){const e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mg(i,t){const e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xg(i,t){i.uniform1iv(this.addr,t)}function gg(i,t){i.uniform2iv(this.addr,t)}function _g(i,t){i.uniform3iv(this.addr,t)}function vg(i,t){i.uniform4iv(this.addr,t)}function Mg(i,t){i.uniform1uiv(this.addr,t)}function yg(i,t){i.uniform2uiv(this.addr,t)}function bg(i,t){i.uniform3uiv(this.addr,t)}function Sg(i,t){i.uniform4uiv(this.addr,t)}function Eg(i,t,e){const n=this.cache,r=t.length,s=Lo(e,r);Ue(n,s)||(i.uniform1iv(this.addr,s),Ne(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||Tu,s[o])}function wg(i,t,e){const n=this.cache,r=t.length,s=Lo(e,r);Ue(n,s)||(i.uniform1iv(this.addr,s),Ne(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||Cu,s[o])}function Tg(i,t,e){const n=this.cache,r=t.length,s=Lo(e,r);Ue(n,s)||(i.uniform1iv(this.addr,s),Ne(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||Ru,s[o])}function Ag(i,t,e){const n=this.cache,r=t.length,s=Lo(e,r);Ue(n,s)||(i.uniform1iv(this.addr,s),Ne(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Au,s[o])}function Cg(i){switch(i){case 5126:return lg;case 35664:return hg;case 35665:return ug;case 35666:return fg;case 35674:return dg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return xg;case 35667:case 35671:return gg;case 35668:case 35672:return _g;case 35669:case 35673:return vg;case 5125:return Mg;case 36294:return yg;case 36295:return bg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Ag}}class Rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cg(e.type)}}class Pg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cg(e.type)}}class Lg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const ma=/(\w+)(\])?(\[|\.)?/g;function uh(i,t){i.seq.push(t),i.map[t.id]=t}function Dg(i,t,e){const n=i.name,r=n.length;for(ma.lastIndex=0;;){const s=ma.exec(n),o=ma.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){uh(e,l===void 0?new Rg(a,i,t):new Pg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Lg(a),uh(e,u)),e=u}}}class so{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Dg(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function fh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ig=37297;let Ug=0;function Ng(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const dh=new Xt;function Fg(i){ee._getMatrix(dh,ee.workingColorSpace,i);const t=`mat3( ${dh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case ho:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ph(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Ng(i.getShaderSource(t),a)}else return s}function Og(i,t){const e=Fg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zg(i,t){let e;switch(t){case Hf:e="Linear";break;case Wf:e="Reinhard";break;case Xf:e="Cineon";break;case qf:e="ACESFilmic";break;case $f:e="AgX";break;case Zf:e="Neutral";break;case Yf:e="Custom";break;default:Vt("WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Js=new P;function Bg(){ee.getLuminanceCoefficients(Js);const i=Js.x.toFixed(4),t=Js.y.toFixed(4),e=Js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function Vg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Gr(i){return i!==""}function mh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(Hg,Xg)}const Wg=new Map;function Xg(i,t){let e=$t[t];if(e===void 0){const n=Wg.get(t);if(n!==void 0)e=$t[n],Vt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return gc(e)}const qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(i){return i.replace(qg,Yg)}function Yg(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _h(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function $g(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function Zg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mr:case xr:t="ENVMAP_TYPE_CUBE";break;case To:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xr:t="ENVMAP_MODE_REFRACTION";break}return t}function Jg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cc:t="ENVMAP_BLENDING_MULTIPLY";break;case Vf:t="ENVMAP_BLENDING_MIX";break;case Gf:t="ENVMAP_BLENDING_ADD";break}return t}function Kg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Qg(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=$g(e),l=Zg(e),h=jg(e),u=Jg(e),d=Kg(e),f=kg(e),x=Vg(s),g=r.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Gr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Gr).join(`
`),p.length>0&&(p+=`
`)):(m=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),p=[_h(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?$t.tonemapping_pars_fragment:"",e.toneMapping!==oi?zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Og("linearToOutputTexel",e.outputColorSpace),Bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),o=gc(o),o=mh(o,e),o=xh(o,e),a=gc(a),a=mh(a,e),a=xh(a,e),o=gh(o),a=gh(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=y+m+o,E=y+p+a,C=fh(r,r.VERTEX_SHADER,v),M=fh(r,r.FRAGMENT_SHADER,E);r.attachShader(g,C),r.attachShader(g,M),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function R(L){if(i.debug.checkShaderErrors){const O=r.getProgramInfoLog(g)||"",z=r.getShaderInfoLog(C)||"",X=r.getShaderInfoLog(M)||"",V=O.trim(),q=z.trim(),Z=X.trim();let H=!0,it=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,C,M);else{const at=ph(r,C,"vertex"),yt=ph(r,M,"fragment");ge("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+at+`
`+yt)}else V!==""?Vt("WebGLProgram: Program Info Log:",V):(q===""||Z==="")&&(it=!1);it&&(L.diagnostics={runnable:H,programLog:V,vertexShader:{log:q,prefix:m},fragmentShader:{log:Z,prefix:p}})}r.deleteShader(C),r.deleteShader(M),D=new so(r,g),w=Gg(r,g)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(g,Ig)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=M,this}let t1=0;class e1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new n1(t),e.set(t,n)),n}}class n1{constructor(t){this.id=t1++,this.code=t,this.usedTimes=0}}function i1(i,t,e,n,r,s,o){const a=new kc,c=new e1,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures;let f=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,b,L,O,z){const X=O.fog,V=z.geometry,q=w.isMeshStandardMaterial?O.environment:null,Z=(w.isMeshStandardMaterial?e:t).get(w.envMap||q),H=Z&&Z.mapping===To?Z.image.height:null,it=x[w.type];w.precision!==null&&(f=r.getMaxPrecision(w.precision),f!==w.precision&&Vt("WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const at=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,yt=at!==void 0?at.length:0;let Gt=0;V.morphAttributes.position!==void 0&&(Gt=1),V.morphAttributes.normal!==void 0&&(Gt=2),V.morphAttributes.color!==void 0&&(Gt=3);let Yt,Qt,ne,Y;if(it){const le=En[it];Yt=le.vertexShader,Qt=le.fragmentShader}else Yt=w.vertexShader,Qt=w.fragmentShader,c.update(w),ne=c.getVertexShaderID(w),Y=c.getFragmentShaderID(w);const J=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),At=z.isInstancedMesh===!0,St=z.isBatchedMesh===!0,Wt=!!w.map,se=!!w.matcap,It=!!Z,K=!!w.aoMap,A=!!w.lightMap,Q=!!w.bumpMap,rt=!!w.normalMap,et=!!w.displacementMap,$=!!w.emissiveMap,gt=!!w.metalnessMap,lt=!!w.roughnessMap,Mt=w.anisotropy>0,T=w.clearcoat>0,_=w.dispersion>0,F=w.iridescence>0,W=w.sheen>0,tt=w.transmission>0,G=Mt&&!!w.anisotropyMap,Ct=T&&!!w.clearcoatMap,dt=T&&!!w.clearcoatNormalMap,Rt=T&&!!w.clearcoatRoughnessMap,Tt=F&&!!w.iridescenceMap,nt=F&&!!w.iridescenceThicknessMap,ht=W&&!!w.sheenColorMap,Nt=W&&!!w.sheenRoughnessMap,Dt=!!w.specularMap,vt=!!w.specularColorMap,zt=!!w.specularIntensityMap,I=tt&&!!w.transmissionMap,mt=tt&&!!w.thicknessMap,ut=!!w.gradientMap,ft=!!w.alphaMap,ot=w.alphaTest>0,j=!!w.alphaHash,Et=!!w.extensions;let kt=oi;w.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(kt=i.toneMapping);const xe={shaderID:it,shaderType:w.type,shaderName:w.name,vertexShader:Yt,fragmentShader:Qt,defines:w.defines,customVertexShaderID:ne,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:St,batchingColor:St&&z._colorsTexture!==null,instancing:At,instancingColor:At&&z.instanceColor!==null,instancingMorph:At&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:_r,alphaToCoverage:!!w.alphaToCoverage,map:Wt,matcap:se,envMap:It,envMapMode:It&&Z.mapping,envMapCubeUVHeight:H,aoMap:K,lightMap:A,bumpMap:Q,normalMap:rt,displacementMap:d&&et,emissiveMap:$,normalMapObjectSpace:rt&&w.normalMapType===t0,normalMapTangentSpace:rt&&w.normalMapType===Fc,metalnessMap:gt,roughnessMap:lt,anisotropy:Mt,anisotropyMap:G,clearcoat:T,clearcoatMap:Ct,clearcoatNormalMap:dt,clearcoatRoughnessMap:Rt,dispersion:_,iridescence:F,iridescenceMap:Tt,iridescenceThicknessMap:nt,sheen:W,sheenColorMap:ht,sheenRoughnessMap:Nt,specularMap:Dt,specularColorMap:vt,specularIntensityMap:zt,transmission:tt,transmissionMap:I,thicknessMap:mt,gradientMap:ut,opaque:w.transparent===!1&&w.blending===hr&&w.alphaToCoverage===!1,alphaMap:ft,alphaTest:ot,alphaHash:j,combine:w.combine,mapUv:Wt&&g(w.map.channel),aoMapUv:K&&g(w.aoMap.channel),lightMapUv:A&&g(w.lightMap.channel),bumpMapUv:Q&&g(w.bumpMap.channel),normalMapUv:rt&&g(w.normalMap.channel),displacementMapUv:et&&g(w.displacementMap.channel),emissiveMapUv:$&&g(w.emissiveMap.channel),metalnessMapUv:gt&&g(w.metalnessMap.channel),roughnessMapUv:lt&&g(w.roughnessMap.channel),anisotropyMapUv:G&&g(w.anisotropyMap.channel),clearcoatMapUv:Ct&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:dt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Nt&&g(w.sheenRoughnessMap.channel),specularMapUv:Dt&&g(w.specularMap.channel),specularColorMapUv:vt&&g(w.specularColorMap.channel),specularIntensityMapUv:zt&&g(w.specularIntensityMap.channel),transmissionMapUv:I&&g(w.transmissionMap.channel),thicknessMapUv:mt&&g(w.thicknessMap.channel),alphaMapUv:ft&&g(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(rt||Mt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&(Wt||ft),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Gt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:Wt&&w.map.isVideoTexture===!0&&ee.getTransfer(w.map.colorSpace)===ue,decodeVideoTextureEmissive:$&&w.emissiveMap.isVideoTexture===!0&&ee.getTransfer(w.emissiveMap.colorSpace)===ue,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===dn,flipSided:w.side===Ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Et&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&w.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return xe.vertexUv1s=l.has(1),xe.vertexUv2s=l.has(2),xe.vertexUv3s=l.has(3),l.clear(),xe}function p(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)b.push(L),b.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(y(b,w),v(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function y(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function v(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function E(w){const b=x[w.type];let L;if(b){const O=En[b];L=W0.clone(O.uniforms)}else L=w.uniforms;return L}function C(w,b){let L;for(let O=0,z=h.length;O<z;O++){const X=h[O];if(X.cacheKey===b){L=X,++L.usedTimes;break}}return L===void 0&&(L=new Qg(i,b,w,s),h.push(L)),L}function M(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:E,acquireProgram:C,releaseProgram:M,releaseShaderCache:R,programs:h,dispose:D}}function r1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function s1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function vh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mh(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(u,d,f,x,g,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,d,f,x,g,m){const p=o(u,d,f,x,g,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):e.push(p)}function c(u,d,f,x,g,m){const p=o(u,d,f,x,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||s1),n.length>1&&n.sort(d||vh),r.length>1&&r.sort(d||vh)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function o1(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new Mh,i.set(n,[o])):r>=s.length?(o=new Mh,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function a1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Bt};break;case"SpotLight":e={position:new P,direction:new P,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function c1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let l1=0;function h1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function u1(i){const t=new a1,e=c1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const r=new P,s=new re,o=new re;function a(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,y=0,v=0,E=0,C=0,M=0,R=0;l.sort(h1);for(let w=0,b=l.length;w<b;w++){const L=l[w],O=L.color,z=L.intensity,X=L.distance,V=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*z,u+=O.g*z,d+=O.b*z;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],z);R++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Z=L.shadow,H=e.get(L);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=L.shadow.matrix,y++}n.directional[f]=q,f++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(O).multiplyScalar(z),q.distance=X,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[g]=q;const Z=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,Z.updateMatrices(L),L.castShadow&&M++),n.spotLightMatrix[g]=Z.matrix,L.castShadow){const H=e.get(L);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[g]=H,n.spotShadowMap[g]=V,E++}g++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(O).multiplyScalar(z),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=q,m++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const Z=L.shadow,H=e.get(L);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[x]=H,n.pointShadowMap[x]=V,n.pointShadowMatrix[x]=L.shadow.matrix,v++}n.point[x]=q,x++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(z),q.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==f||D.pointLength!==x||D.spotLength!==g||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==y||D.numPointShadows!==v||D.numSpotShadows!==E||D.numSpotMaps!==C||D.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=E+C-M,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=R,D.directionalLength=f,D.pointLength=x,D.spotLength=g,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=y,D.numPointShadows=v,D.numSpotShadows=E,D.numSpotMaps=C,D.numLightProbes=R,n.version=l1++)}function c(l,h){let u=0,d=0,f=0,x=0,g=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const v=l[p];if(v.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),u++}else if(v.isSpotLight){const E=n.spot[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(m),f++}else if(v.isRectAreaLight){const E=n.rectArea[x];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){const E=n.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){const E=n.hemi[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function yh(i){const t=new u1(i),e=[],n=[];function r(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function f1(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new yh(i),t.set(r,[a])):s>=o.length?(a=new yh(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const d1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function m1(i,t,e){let n=new Gc;const r=new st,s=new st,o=new we,a=new Fd({depthPacking:Qf}),c=new Od,l={},h=e.maxTextureSize,u={[ci]:Ze,[Ze]:ci,[dn]:dn},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:d1,fragmentShader:p1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const x=new Pe;x.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Re(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let p=this.type;this.render=function(M,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const w=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Hn),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const z=p!==zn&&this.type===zn,X=p===zn&&this.type!==zn;for(let V=0,q=M.length;V<q;V++){const Z=M[V],H=Z.shadow;if(H===void 0){Vt("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const it=H.getFrameExtents();if(r.multiply(it),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/it.x),r.x=s.x*it.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/it.y),r.y=s.y*it.y,H.mapSize.y=s.y)),H.map===null||z===!0||X===!0){const yt=this.type!==zn?{minFilter:ln,magFilter:ln}:{};H.map!==null&&H.map.dispose(),H.map=new Li(r.x,r.y,yt),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const at=H.getViewportCount();for(let yt=0;yt<at;yt++){const Gt=H.getViewport(yt);o.set(s.x*Gt.x,s.y*Gt.y,s.x*Gt.z,s.y*Gt.w),O.viewport(o),H.updateMatrices(Z,yt),n=H.getFrustum(),E(R,D,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===zn&&y(H,D),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,b,L)};function y(M,R){const D=t.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Li(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(R,null,D,d,g,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(R,null,D,f,g,null)}function v(M,R,D,w){let b=null;const L=D.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)b=L;else if(b=D.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const O=b.uuid,z=R.uuid;let X=l[O];X===void 0&&(X={},l[O]=X);let V=X[z];V===void 0&&(V=b.clone(),X[z]=V,R.addEventListener("dispose",C)),b=V}if(b.visible=R.visible,b.wireframe=R.wireframe,w===zn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=i.properties.get(b);O.light=D}return b}function E(M,R,D,w,b){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===zn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,M.matrixWorld);const z=t.update(M),X=M.material;if(Array.isArray(X)){const V=z.groups;for(let q=0,Z=V.length;q<Z;q++){const H=V[q],it=X[H.materialIndex];if(it&&it.visible){const at=v(M,it,w,b);M.onBeforeShadow(i,M,R,D,z,at,H),i.renderBufferDirect(D,null,z,at,M,H),M.onAfterShadow(i,M,R,D,z,at,H)}}}else if(X.visible){const V=v(M,X,w,b);M.onBeforeShadow(i,M,R,D,z,V,null),i.renderBufferDirect(D,null,z,V,M,null),M.onAfterShadow(i,M,R,D,z,V,null)}}const O=M.children;for(let z=0,X=O.length;z<X;z++)E(O[z],R,D,w,b)}function C(M){M.target.removeEventListener("dispose",C);for(const D in l){const w=l[D],b=M.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const x1={[Ra]:Pa,[La]:Ua,[Da]:Na,[pr]:Ia,[Pa]:Ra,[Ua]:La,[Na]:Da,[Ia]:pr};function g1(i,t){function e(){let I=!1;const mt=new we;let ut=null;const ft=new we(0,0,0,0);return{setMask:function(ot){ut!==ot&&!I&&(i.colorMask(ot,ot,ot,ot),ut=ot)},setLocked:function(ot){I=ot},setClear:function(ot,j,Et,kt,xe){xe===!0&&(ot*=kt,j*=kt,Et*=kt),mt.set(ot,j,Et,kt),ft.equals(mt)===!1&&(i.clearColor(ot,j,Et,kt),ft.copy(mt))},reset:function(){I=!1,ut=null,ft.set(-1,0,0,0)}}}function n(){let I=!1,mt=!1,ut=null,ft=null,ot=null;return{setReversed:function(j){if(mt!==j){const Et=t.get("EXT_clip_control");j?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),mt=j;const kt=ot;ot=null,this.setClear(kt)}},getReversed:function(){return mt},setTest:function(j){j?J(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(j){ut!==j&&!I&&(i.depthMask(j),ut=j)},setFunc:function(j){if(mt&&(j=x1[j]),ft!==j){switch(j){case Ra:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Ia:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=j}},setLocked:function(j){I=j},setClear:function(j){ot!==j&&(mt&&(j=1-j),i.clearDepth(j),ot=j)},reset:function(){I=!1,ut=null,ft=null,ot=null,mt=!1}}}function r(){let I=!1,mt=null,ut=null,ft=null,ot=null,j=null,Et=null,kt=null,xe=null;return{setTest:function(le){I||(le?J(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(le){mt!==le&&!I&&(i.stencilMask(le),mt=le)},setFunc:function(le,Sn,gn){(ut!==le||ft!==Sn||ot!==gn)&&(i.stencilFunc(le,Sn,gn),ut=le,ft=Sn,ot=gn)},setOp:function(le,Sn,gn){(j!==le||Et!==Sn||kt!==gn)&&(i.stencilOp(le,Sn,gn),j=le,Et=Sn,kt=gn)},setLocked:function(le){I=le},setClear:function(le){xe!==le&&(i.clearStencil(le),xe=le)},reset:function(){I=!1,mt=null,ut=null,ft=null,ot=null,j=null,Et=null,kt=null,xe=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,y=null,v=null,E=null,C=null,M=null,R=new Bt(0,0,0),D=0,w=!1,b=null,L=null,O=null,z=null,X=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Z=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),q=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),q=Z>=2);let it=null,at={};const yt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),Yt=new we().fromArray(yt),Qt=new we().fromArray(Gt);function ne(I,mt,ut,ft){const ot=new Uint8Array(4),j=i.createTexture();i.bindTexture(I,j),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<ut;Et++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(mt+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return j}const Y={};Y[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(pr),Q(!1),rt(pl),J(i.CULL_FACE),K(Hn);function J(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function xt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function At(I,mt){return u[I]!==mt?(i.bindFramebuffer(I,mt),u[I]=mt,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function St(I,mt){let ut=f,ft=!1;if(I){ut=d.get(mt),ut===void 0&&(ut=[],d.set(mt,ut));const ot=I.textures;if(ut.length!==ot.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Et=ot.length;j<Et;j++)ut[j]=i.COLOR_ATTACHMENT0+j;ut.length=ot.length,ft=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ut)}function Wt(I){return x!==I?(i.useProgram(I),x=I,!0):!1}const se={[Si]:i.FUNC_ADD,[Ef]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};se[Tf]=i.MIN,se[Af]=i.MAX;const It={[Cf]:i.ZERO,[Rf]:i.ONE,[Pf]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[Ff]:i.SRC_ALPHA_SATURATE,[Uf]:i.DST_COLOR,[Df]:i.DST_ALPHA,[Lf]:i.ONE_MINUS_SRC_COLOR,[Ca]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[If]:i.ONE_MINUS_DST_ALPHA,[Of]:i.CONSTANT_COLOR,[zf]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[kf]:i.ONE_MINUS_CONSTANT_ALPHA};function K(I,mt,ut,ft,ot,j,Et,kt,xe,le){if(I===Hn){g===!0&&(xt(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),I!==Sf){if(I!==m||le!==w){if((p!==Si||E!==Si)&&(i.blendEquation(i.FUNC_ADD),p=Si,E=Si),le)switch(I){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ml:i.blendFunc(i.ONE,i.ONE);break;case xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ge("WebGLState: Invalid blending: ",I);break}else switch(I){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ml:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xl:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gl:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",I);break}y=null,v=null,C=null,M=null,R.set(0,0,0),D=0,m=I,w=le}return}ot=ot||mt,j=j||ut,Et=Et||ft,(mt!==p||ot!==E)&&(i.blendEquationSeparate(se[mt],se[ot]),p=mt,E=ot),(ut!==y||ft!==v||j!==C||Et!==M)&&(i.blendFuncSeparate(It[ut],It[ft],It[j],It[Et]),y=ut,v=ft,C=j,M=Et),(kt.equals(R)===!1||xe!==D)&&(i.blendColor(kt.r,kt.g,kt.b,xe),R.copy(kt),D=xe),m=I,w=!1}function A(I,mt){I.side===dn?xt(i.CULL_FACE):J(i.CULL_FACE);let ut=I.side===Ze;mt&&(ut=!ut),Q(ut),I.blending===hr&&I.transparent===!1?K(Hn):K(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);const ft=I.stencilWrite;a.setTest(ft),ft&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),$(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(I){b!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),b=I)}function rt(I){I!==yf?(J(i.CULL_FACE),I!==L&&(I===pl?i.cullFace(i.BACK):I===bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),L=I}function et(I){I!==O&&(q&&i.lineWidth(I),O=I)}function $(I,mt,ut){I?(J(i.POLYGON_OFFSET_FILL),(z!==mt||X!==ut)&&(i.polygonOffset(mt,ut),z=mt,X=ut)):xt(i.POLYGON_OFFSET_FILL)}function gt(I){I?J(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function lt(I){I===void 0&&(I=i.TEXTURE0+V-1),it!==I&&(i.activeTexture(I),it=I)}function Mt(I,mt,ut){ut===void 0&&(it===null?ut=i.TEXTURE0+V-1:ut=it);let ft=at[ut];ft===void 0&&(ft={type:void 0,texture:void 0},at[ut]=ft),(ft.type!==I||ft.texture!==mt)&&(it!==ut&&(i.activeTexture(ut),it=ut),i.bindTexture(I,mt||Y[I]),ft.type=I,ft.texture=mt)}function T(){const I=at[it];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function W(){try{i.texSubImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function tt(){try{i.texSubImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function dt(){try{i.texStorage2D(...arguments)}catch(I){I("WebGLState:",I)}}function Rt(){try{i.texStorage3D(...arguments)}catch(I){I("WebGLState:",I)}}function Tt(){try{i.texImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function nt(){try{i.texImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function ht(I){Yt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Yt.copy(I))}function Nt(I){Qt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Qt.copy(I))}function Dt(I,mt){let ut=l.get(mt);ut===void 0&&(ut=new WeakMap,l.set(mt,ut));let ft=ut.get(I);ft===void 0&&(ft=i.getUniformBlockIndex(mt,I.name),ut.set(I,ft))}function vt(I,mt){const ft=l.get(mt).get(I);c.get(mt)!==ft&&(i.uniformBlockBinding(mt,ft,I.__bindingPointIndex),c.set(mt,ft))}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},it=null,at={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,y=null,v=null,E=null,C=null,M=null,R=new Bt(0,0,0),D=0,w=!1,b=null,L=null,O=null,z=null,X=null,Yt.set(0,0,i.canvas.width,i.canvas.height),Qt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:xt,bindFramebuffer:At,drawBuffers:St,useProgram:Wt,setBlending:K,setMaterial:A,setFlipSided:Q,setCullFace:rt,setLineWidth:et,setPolygonOffset:$,setScissorTest:gt,activeTexture:lt,bindTexture:Mt,unbindTexture:T,compressedTexImage2D:_,compressedTexImage3D:F,texImage2D:Tt,texImage3D:nt,updateUBOMapping:Dt,uniformBlockBinding:vt,texStorage2D:dt,texStorage3D:Rt,texSubImage2D:W,texSubImage3D:tt,compressedTexSubImage2D:G,compressedTexSubImage3D:Ct,scissor:ht,viewport:Nt,reset:zt}}function _1(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,_){return f?new OffscreenCanvas(T,_):fo("canvas")}function g(T,_,F){let W=1;const tt=Mt(T);if((tt.width>F||tt.height>F)&&(W=F/Math.max(tt.width,tt.height)),W<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const G=Math.floor(W*tt.width),Ct=Math.floor(W*tt.height);u===void 0&&(u=x(G,Ct));const dt=_?x(G,Ct):u;return dt.width=G,dt.height=Ct,dt.getContext("2d").drawImage(T,0,0,G,Ct),Vt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+G+"x"+Ct+")."),dt}else return"data"in T&&Vt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(T,_,F,W,tt=!1){if(T!==null){if(i[T]!==void 0)return i[T];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let G=_;if(_===i.RED&&(F===i.FLOAT&&(G=i.R32F),F===i.HALF_FLOAT&&(G=i.R16F),F===i.UNSIGNED_BYTE&&(G=i.R8)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.R8UI),F===i.UNSIGNED_SHORT&&(G=i.R16UI),F===i.UNSIGNED_INT&&(G=i.R32UI),F===i.BYTE&&(G=i.R8I),F===i.SHORT&&(G=i.R16I),F===i.INT&&(G=i.R32I)),_===i.RG&&(F===i.FLOAT&&(G=i.RG32F),F===i.HALF_FLOAT&&(G=i.RG16F),F===i.UNSIGNED_BYTE&&(G=i.RG8)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RG8UI),F===i.UNSIGNED_SHORT&&(G=i.RG16UI),F===i.UNSIGNED_INT&&(G=i.RG32UI),F===i.BYTE&&(G=i.RG8I),F===i.SHORT&&(G=i.RG16I),F===i.INT&&(G=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGB8UI),F===i.UNSIGNED_SHORT&&(G=i.RGB16UI),F===i.UNSIGNED_INT&&(G=i.RGB32UI),F===i.BYTE&&(G=i.RGB8I),F===i.SHORT&&(G=i.RGB16I),F===i.INT&&(G=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),F===i.UNSIGNED_INT&&(G=i.RGBA32UI),F===i.BYTE&&(G=i.RGBA8I),F===i.SHORT&&(G=i.RGBA16I),F===i.INT&&(G=i.RGBA32I)),_===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),_===i.RGBA){const Ct=tt?ho:ee.getTransfer(W);F===i.FLOAT&&(G=i.RGBA32F),F===i.HALF_FLOAT&&(G=i.RGBA16F),F===i.UNSIGNED_BYTE&&(G=Ct===ue?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function E(T,_){let F;return T?_===null||_===Pi||_===is?F=i.DEPTH24_STENCIL8:_===wn?F=i.DEPTH32F_STENCIL8:_===ns&&(F=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Pi||_===is?F=i.DEPTH_COMPONENT24:_===wn?F=i.DEPTH_COMPONENT32F:_===ns&&(F=i.DEPTH_COMPONENT16),F}function C(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==ln&&T.minFilter!==Qe?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function M(T){const _=T.target;_.removeEventListener("dispose",M),D(_),_.isVideoTexture&&h.delete(_)}function R(T){const _=T.target;_.removeEventListener("dispose",R),b(_)}function D(T){const _=n.get(T);if(_.__webglInit===void 0)return;const F=T.source,W=d.get(F);if(W){const tt=W[_.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(T),Object.keys(W).length===0&&d.delete(F)}n.remove(T)}function w(T){const _=n.get(T);i.deleteTexture(_.__webglTexture);const F=T.source,W=d.get(F);delete W[_.__cacheKey],o.memory.textures--}function b(T){const _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let tt=0;tt<_.__webglFramebuffer[W].length;tt++)i.deleteFramebuffer(_.__webglFramebuffer[W][tt]);else i.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)i.deleteFramebuffer(_.__webglFramebuffer[W]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const F=T.textures;for(let W=0,tt=F.length;W<tt;W++){const G=n.get(F[W]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove(F[W])}n.remove(T)}let L=0;function O(){L=0}function z(){const T=L;return T>=r.maxTextures&&Vt("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),L+=1,T}function X(T){const _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function V(T,_){const F=n.get(T);if(T.isVideoTexture&&gt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){const W=T.image;if(W===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,T,_);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function q(T,_){const F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){Y(F,T,_);return}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function Z(T,_){const F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){Y(F,T,_);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function H(T,_){const F=n.get(T);if(T.version>0&&F.__version!==T.version){J(F,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}const it={[gr]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[za]:i.MIRRORED_REPEAT},at={[ln]:i.NEAREST,[jf]:i.NEAREST_MIPMAP_NEAREST,[ws]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[Oo]:i.LINEAR_MIPMAP_NEAREST,[ri]:i.LINEAR_MIPMAP_LINEAR},yt={[e0]:i.NEVER,[a0]:i.ALWAYS,[n0]:i.LESS,[tu]:i.LEQUAL,[i0]:i.EQUAL,[o0]:i.GEQUAL,[r0]:i.GREATER,[s0]:i.NOTEQUAL};function Gt(T,_){if(_.type===wn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Qe||_.magFilter===Oo||_.magFilter===ws||_.magFilter===ri||_.minFilter===Qe||_.minFilter===Oo||_.minFilter===ws||_.minFilter===ri)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,it[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,it[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,it[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,at[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,at[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,yt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ln||_.minFilter!==ws&&_.minFilter!==ri||_.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Yt(T,_){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",M));const W=_.source;let tt=d.get(W);tt===void 0&&(tt={},d.set(W,tt));const G=X(_);if(G!==T.__cacheKey){tt[G]===void 0&&(tt[G]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),tt[G].usedTimes++;const Ct=tt[T.__cacheKey];Ct!==void 0&&(tt[T.__cacheKey].usedTimes--,Ct.usedTimes===0&&w(_)),T.__cacheKey=G,T.__webglTexture=tt[G].texture}return F}function Qt(T,_,F){return Math.floor(Math.floor(T/F)/_)}function ne(T,_,F,W){const G=T.updateRanges;if(G.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,F,W,_.data);else{G.sort((nt,ht)=>nt.start-ht.start);let Ct=0;for(let nt=1;nt<G.length;nt++){const ht=G[Ct],Nt=G[nt],Dt=ht.start+ht.count,vt=Qt(Nt.start,_.width,4),zt=Qt(ht.start,_.width,4);Nt.start<=Dt+1&&vt===zt&&Qt(Nt.start+Nt.count-1,_.width,4)===vt?ht.count=Math.max(ht.count,Nt.start+Nt.count-ht.start):(++Ct,G[Ct]=Nt)}G.length=Ct+1;const dt=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),Tt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let nt=0,ht=G.length;nt<ht;nt++){const Nt=G[nt],Dt=Math.floor(Nt.start/4),vt=Math.ceil(Nt.count/4),zt=Dt%_.width,I=Math.floor(Dt/_.width),mt=vt,ut=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i.TEXTURE_2D,0,zt,I,mt,ut,F,W,_.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,dt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Y(T,_,F){let W=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=i.TEXTURE_3D);const tt=Yt(T,_),G=_.source;e.bindTexture(W,T.__webglTexture,i.TEXTURE0+F);const Ct=n.get(G);if(G.version!==Ct.__version||tt===!0){e.activeTexture(i.TEXTURE0+F);const dt=ee.getPrimaries(ee.workingColorSpace),Rt=_.colorSpace===ni?null:ee.getPrimaries(_.colorSpace),Tt=_.colorSpace===ni||dt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let nt=g(_.image,!1,r.maxTextureSize);nt=lt(_,nt);const ht=s.convert(_.format,_.colorSpace),Nt=s.convert(_.type);let Dt=v(_.internalFormat,ht,Nt,_.colorSpace,_.isVideoTexture);Gt(W,_);let vt;const zt=_.mipmaps,I=_.isVideoTexture!==!0,mt=Ct.__version===void 0||tt===!0,ut=G.dataReady,ft=C(_,nt);if(_.isDepthTexture)Dt=E(_.format===ss,_.type),mt&&(I?e.texStorage2D(i.TEXTURE_2D,1,Dt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,nt.width,nt.height,0,ht,Nt,null));else if(_.isDataTexture)if(zt.length>0){I&&mt&&e.texStorage2D(i.TEXTURE_2D,ft,Dt,zt[0].width,zt[0].height);for(let ot=0,j=zt.length;ot<j;ot++)vt=zt[ot],I?ut&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,vt.width,vt.height,ht,Nt,vt.data):e.texImage2D(i.TEXTURE_2D,ot,Dt,vt.width,vt.height,0,ht,Nt,vt.data);_.generateMipmaps=!1}else I?(mt&&e.texStorage2D(i.TEXTURE_2D,ft,Dt,nt.width,nt.height),ut&&ne(_,nt,ht,Nt)):e.texImage2D(i.TEXTURE_2D,0,Dt,nt.width,nt.height,0,ht,Nt,nt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){I&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Dt,zt[0].width,zt[0].height,nt.depth);for(let ot=0,j=zt.length;ot<j;ot++)if(vt=zt[ot],_.format!==bn)if(ht!==null)if(I){if(ut)if(_.layerUpdates.size>0){const Et=Kl(vt.width,vt.height,_.format,_.type);for(const kt of _.layerUpdates){const xe=vt.data.subarray(kt*Et/vt.data.BYTES_PER_ELEMENT,(kt+1)*Et/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,kt,vt.width,vt.height,1,ht,xe)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,vt.width,vt.height,nt.depth,ht,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,Dt,vt.width,vt.height,nt.depth,0,vt.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,vt.width,vt.height,nt.depth,ht,Nt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,Dt,vt.width,vt.height,nt.depth,0,ht,Nt,vt.data)}else{I&&mt&&e.texStorage2D(i.TEXTURE_2D,ft,Dt,zt[0].width,zt[0].height);for(let ot=0,j=zt.length;ot<j;ot++)vt=zt[ot],_.format!==bn?ht!==null?I?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,vt.width,vt.height,ht,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,Dt,vt.width,vt.height,0,vt.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ut&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,vt.width,vt.height,ht,Nt,vt.data):e.texImage2D(i.TEXTURE_2D,ot,Dt,vt.width,vt.height,0,ht,Nt,vt.data)}else if(_.isDataArrayTexture)if(I){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Dt,nt.width,nt.height,nt.depth),ut)if(_.layerUpdates.size>0){const ot=Kl(nt.width,nt.height,_.format,_.type);for(const j of _.layerUpdates){const Et=nt.data.subarray(j*ot/nt.data.BYTES_PER_ELEMENT,(j+1)*ot/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,ht,Nt,Et)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ht,Nt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,nt.width,nt.height,nt.depth,0,ht,Nt,nt.data);else if(_.isData3DTexture)I?(mt&&e.texStorage3D(i.TEXTURE_3D,ft,Dt,nt.width,nt.height,nt.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ht,Nt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,nt.width,nt.height,nt.depth,0,ht,Nt,nt.data);else if(_.isFramebufferTexture){if(mt)if(I)e.texStorage2D(i.TEXTURE_2D,ft,Dt,nt.width,nt.height);else{let ot=nt.width,j=nt.height;for(let Et=0;Et<ft;Et++)e.texImage2D(i.TEXTURE_2D,Et,Dt,ot,j,0,ht,Nt,null),ot>>=1,j>>=1}}else if(zt.length>0){if(I&&mt){const ot=Mt(zt[0]);e.texStorage2D(i.TEXTURE_2D,ft,Dt,ot.width,ot.height)}for(let ot=0,j=zt.length;ot<j;ot++)vt=zt[ot],I?ut&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,ht,Nt,vt):e.texImage2D(i.TEXTURE_2D,ot,Dt,ht,Nt,vt);_.generateMipmaps=!1}else if(I){if(mt){const ot=Mt(nt);e.texStorage2D(i.TEXTURE_2D,ft,Dt,ot.width,ot.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Nt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,ht,Nt,nt);m(_)&&p(W),Ct.__version=G.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function J(T,_,F){if(_.image.length!==6)return;const W=Yt(T,_),tt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);const G=n.get(tt);if(tt.version!==G.__version||W===!0){e.activeTexture(i.TEXTURE0+F);const Ct=ee.getPrimaries(ee.workingColorSpace),dt=_.colorSpace===ni?null:ee.getPrimaries(_.colorSpace),Rt=_.colorSpace===ni||Ct===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const Tt=_.isCompressedTexture||_.image[0].isCompressedTexture,nt=_.image[0]&&_.image[0].isDataTexture,ht=[];for(let j=0;j<6;j++)!Tt&&!nt?ht[j]=g(_.image[j],!0,r.maxCubemapSize):ht[j]=nt?_.image[j].image:_.image[j],ht[j]=lt(_,ht[j]);const Nt=ht[0],Dt=s.convert(_.format,_.colorSpace),vt=s.convert(_.type),zt=v(_.internalFormat,Dt,vt,_.colorSpace),I=_.isVideoTexture!==!0,mt=G.__version===void 0||W===!0,ut=tt.dataReady;let ft=C(_,Nt);Gt(i.TEXTURE_CUBE_MAP,_);let ot;if(Tt){I&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,zt,Nt.width,Nt.height);for(let j=0;j<6;j++){ot=ht[j].mipmaps;for(let Et=0;Et<ot.length;Et++){const kt=ot[Et];_.format!==bn?Dt!==null?I?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,0,0,kt.width,kt.height,Dt,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,zt,kt.width,kt.height,0,kt.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,0,0,kt.width,kt.height,Dt,vt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,zt,kt.width,kt.height,0,Dt,vt,kt.data)}}}else{if(ot=_.mipmaps,I&&mt){ot.length>0&&ft++;const j=Mt(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,zt,j.width,j.height)}for(let j=0;j<6;j++)if(nt){I?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ht[j].width,ht[j].height,Dt,vt,ht[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,zt,ht[j].width,ht[j].height,0,Dt,vt,ht[j].data);for(let Et=0;Et<ot.length;Et++){const xe=ot[Et].image[j].image;I?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,0,0,xe.width,xe.height,Dt,vt,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,zt,xe.width,xe.height,0,Dt,vt,xe.data)}}else{I?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Dt,vt,ht[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,zt,Dt,vt,ht[j]);for(let Et=0;Et<ot.length;Et++){const kt=ot[Et];I?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,0,0,Dt,vt,kt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,zt,Dt,vt,kt.image[j])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),G.__version=tt.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function xt(T,_,F,W,tt,G){const Ct=s.convert(F.format,F.colorSpace),dt=s.convert(F.type),Rt=v(F.internalFormat,Ct,dt,F.colorSpace),Tt=n.get(_),nt=n.get(F);if(nt.__renderTarget=_,!Tt.__hasExternalTextures){const ht=Math.max(1,_.width>>G),Nt=Math.max(1,_.height>>G);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,G,Rt,ht,Nt,_.depth,0,Ct,dt,null):e.texImage2D(tt,G,Rt,ht,Nt,0,Ct,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),$(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,tt,nt.__webglTexture,0,et(_)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,tt,nt.__webglTexture,G),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(T,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){const W=_.depthTexture,tt=W&&W.isDepthTexture?W.type:null,G=E(_.stencilBuffer,tt),Ct=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=et(_);$(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,G,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,G,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,G,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,T)}else{const W=_.textures;for(let tt=0;tt<W.length;tt++){const G=W[tt],Ct=s.convert(G.format,G.colorSpace),dt=s.convert(G.type),Rt=v(G.internalFormat,Ct,dt,G.colorSpace),Tt=et(_);F&&$(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,Rt,_.width,_.height):$(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,Rt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=n.get(_.depthTexture);W.__renderTarget=_,(!W.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),V(_.depthTexture,0);const tt=W.__webglTexture,G=et(_);if(_.depthTexture.format===rs)$(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(_.depthTexture.format===ss)$(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Wt(T){const _=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){const W=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){const tt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",tt)};W.addEventListener("dispose",tt),_.__depthDisposeCallback=tt}_.__boundDepthTexture=W}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const W=T.texture.mipmaps;W&&W.length>0?St(_.__webglFramebuffer[0],T):St(_.__webglFramebuffer,T)}else if(F){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=i.createRenderbuffer(),At(_.__webglDepthbuffer[W],T,!1);else{const tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=_.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,G)}}else{const W=T.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),At(_.__webglDepthbuffer,T,!1);else{const tt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,G)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function se(T,_,F){const W=n.get(T);_!==void 0&&xt(W.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Wt(T)}function It(T){const _=T.texture,F=n.get(T),W=n.get(_);T.addEventListener("dispose",R);const tt=T.textures,G=T.isWebGLCubeRenderTarget===!0,Ct=tt.length>1;if(Ct||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=_.version,o.memory.textures++),G){F.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[dt]=[];for(let Rt=0;Rt<_.mipmaps.length;Rt++)F.__webglFramebuffer[dt][Rt]=i.createFramebuffer()}else F.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let dt=0;dt<_.mipmaps.length;dt++)F.__webglFramebuffer[dt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let dt=0,Rt=tt.length;dt<Rt;dt++){const Tt=n.get(tt[dt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&$(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let dt=0;dt<tt.length;dt++){const Rt=tt[dt];F.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[dt]);const Tt=s.convert(Rt.format,Rt.colorSpace),nt=s.convert(Rt.type),ht=v(Rt.internalFormat,Tt,nt,Rt.colorSpace,T.isXRRenderTarget===!0),Nt=et(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,ht,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,F.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),At(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,_);for(let dt=0;dt<6;dt++)if(_.mipmaps&&_.mipmaps.length>0)for(let Rt=0;Rt<_.mipmaps.length;Rt++)xt(F.__webglFramebuffer[dt][Rt],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Rt);else xt(F.__webglFramebuffer[dt],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(_)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let dt=0,Rt=tt.length;dt<Rt;dt++){const Tt=tt[dt],nt=n.get(Tt);let ht=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ht=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,nt.__webglTexture),Gt(ht,Tt),xt(F.__webglFramebuffer,T,Tt,i.COLOR_ATTACHMENT0+dt,ht,0),m(Tt)&&p(ht)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(dt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,W.__webglTexture),Gt(dt,_),_.mipmaps&&_.mipmaps.length>0)for(let Rt=0;Rt<_.mipmaps.length;Rt++)xt(F.__webglFramebuffer[Rt],T,_,i.COLOR_ATTACHMENT0,dt,Rt);else xt(F.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,dt,0);m(_)&&p(dt),e.unbindTexture()}T.depthBuffer&&Wt(T)}function K(T){const _=T.textures;for(let F=0,W=_.length;F<W;F++){const tt=_[F];if(m(tt)){const G=y(T),Ct=n.get(tt).__webglTexture;e.bindTexture(G,Ct),p(G),e.unbindTexture()}}}const A=[],Q=[];function rt(T){if(T.samples>0){if($(T)===!1){const _=T.textures,F=T.width,W=T.height;let tt=i.COLOR_BUFFER_BIT;const G=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(T),dt=_.length>1;if(dt)for(let Tt=0;Tt<_.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer);const Rt=T.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Tt=0;Tt<_.length;Tt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);const nt=n.get(_[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,F,W,0,0,F,W,tt,i.NEAREST),c===!0&&(A.length=0,Q.length=0,A.push(i.COLOR_ATTACHMENT0+Tt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(A.push(G),Q.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,A))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Tt=0;Tt<_.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Tt]);const nt=n.get(_[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function et(T){return Math.min(r.maxSamples,T.samples)}function $(T){const _=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function gt(T){const _=o.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function lt(T,_){const F=T.colorSpace,W=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==_r&&F!==ni&&(ee.getTransfer(F)===ue?(W!==bn||tt!==Cn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",F)),_}function Mt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=V,this.setTexture2DArray=q,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=se,this.setupRenderTarget=It,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=$}function v1(i,t){function e(n,r=ni){let s;const o=ee.getTransfer(r);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$h)return i.BYTE;if(n===Zh)return i.SHORT;if(n===ns)return i.UNSIGNED_SHORT;if(n===Rc)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Sr)return i.HALF_FLOAT;if(n===Kh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===bn)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===Ao)return i.RED;if(n===Dc)return i.RED_INTEGER;if(n===Ic)return i.RG;if(n===Uc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===ro)if(o===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===eo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===eo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===ka||n===Va||n===Ga)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ba)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Wa||n===Xa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ha||n===Wa)return o===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Xa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qa||n===Ya||n===$a||n===Za||n===ja||n===Ja||n===Ka||n===Qa||n===tc||n===ec||n===nc||n===ic||n===rc||n===sc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===qa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ja)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ja)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===cc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===oc)return o===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===hc||n===uc||n===fc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===lc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const M1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y1=`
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

}`;class b1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new fu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Rn({vertexShader:M1,fragmentShader:y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S1 extends Er{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null;const g=typeof XRWebGLBinding<"u",m=new b1,p={},y=e.getContextAttributes();let v=null,E=null;const C=[],M=[],R=new st;let D=null;const w=new cn;w.viewport=new we;const b=new cn;b.viewport=new we;const L=[w,b],O=new Vd;let z=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=C[Y];return J===void 0&&(J=new ra,C[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=C[Y];return J===void 0&&(J=new ra,C[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=C[Y];return J===void 0&&(J=new ra,C[Y]=J),J.getHandSpace()};function V(Y){const J=M.indexOf(Y.inputSource);if(J===-1)return;const xt=C[J];xt!==void 0&&(xt.update(Y.inputSource,Y.frame,l||o),xt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<C.length;Y++){const J=M[Y];J!==null&&(M[Y]=null,C[Y].disconnect(J))}z=null,X=null,m.reset();for(const Y in p)delete p[Y];t.setRenderTarget(v),f=null,d=null,u=null,r=null,E=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(v=t.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",q),r.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,At=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?ss:rs,At=y.stencil?is:Pi);const Wt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Wt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new Li(d.textureWidth,d.textureHeight,{format:bn,type:Cn,depthTexture:new uu(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,e,xt),r.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Li(f.framebufferWidth,f.framebufferHeight,{format:bn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(Y){for(let J=0;J<Y.removed.length;J++){const xt=Y.removed[J],At=M.indexOf(xt);At>=0&&(M[At]=null,C[At].disconnect(xt))}for(let J=0;J<Y.added.length;J++){const xt=Y.added[J];let At=M.indexOf(xt);if(At===-1){for(let Wt=0;Wt<C.length;Wt++)if(Wt>=M.length){M.push(xt),At=Wt;break}else if(M[Wt]===null){M[Wt]=xt,At=Wt;break}if(At===-1)break}const St=C[At];St&&St.connect(xt)}}const H=new P,it=new P;function at(Y,J,xt){H.setFromMatrixPosition(J.matrixWorld),it.setFromMatrixPosition(xt.matrixWorld);const At=H.distanceTo(it),St=J.projectionMatrix.elements,Wt=xt.projectionMatrix.elements,se=St[14]/(St[10]-1),It=St[14]/(St[10]+1),K=(St[9]+1)/St[5],A=(St[9]-1)/St[5],Q=(St[8]-1)/St[0],rt=(Wt[8]+1)/Wt[0],et=se*Q,$=se*rt,gt=At/(-Q+rt),lt=gt*-Q;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(lt),Y.translateZ(gt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),St[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Mt=se+gt,T=It+gt,_=et-lt,F=$+(At-lt),W=K*It/T*Mt,tt=A*It/T*Mt;Y.projectionMatrix.makePerspective(_,F,W,tt,Mt,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function yt(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let J=Y.near,xt=Y.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),O.near=b.near=w.near=J,O.far=b.far=w.far=xt,(z!==O.near||X!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,X=O.far),O.layers.mask=Y.layers.mask|6,w.layers.mask=O.layers.mask&3,b.layers.mask=O.layers.mask&5;const At=Y.parent,St=O.cameras;yt(O,At);for(let Wt=0;Wt<St.length;Wt++)yt(St[Wt],At);St.length===2?at(O,w,b):O.projectionMatrix.copy(w.projectionMatrix),Gt(Y,O,At)};function Gt(Y,J,xt){xt===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(xt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=as*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Y){return p[Y]};let Yt=null;function Qt(Y,J){if(h=J.getViewerPose(l||o),x=J,h!==null){const xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let At=!1;xt.length!==O.cameras.length&&(O.cameras.length=0,At=!0);for(let It=0;It<xt.length;It++){const K=xt[It];let A=null;if(f!==null)A=f.getViewport(K);else{const rt=u.getViewSubImage(d,K);A=rt.viewport,It===0&&(t.setRenderTargetTextures(E,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(E))}let Q=L[It];Q===void 0&&(Q=new cn,Q.layers.enable(It),Q.viewport=new we,L[It]=Q),Q.matrix.fromArray(K.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(K.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(A.x,A.y,A.width,A.height),It===0&&(O.matrix.copy(Q.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),At===!0&&O.cameras.push(Q)}const St=r.enabledFeatures;if(St&&St.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const It=u.getDepthInformation(xt[0]);It&&It.isValid&&It.texture&&m.init(It,r.renderState)}if(St&&St.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let It=0;It<xt.length;It++){const K=xt[It].camera;if(K){let A=p[K];A||(A=new fu,p[K]=A);const Q=u.getCameraImage(K);A.sourceTexture=Q}}}}for(let xt=0;xt<C.length;xt++){const At=M[xt],St=C[xt];At!==null&&St!==void 0&&St.update(At,J,l||o)}Yt&&Yt(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),x=null}const ne=new wu;ne.setAnimationLoop(Qt),this.setAnimationLoop=function(Y){Yt=Y},this.dispose=function(){}}}const vi=new en,E1=new re;function w1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ou(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,v,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,E)):p.isMeshMatcapMaterial?(s(m,p),x(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ze&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ze&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),v=y.envMap,E=y.envMapRotation;v&&(m.envMap.value=v,vi.copy(E),vi.x*=-1,vi.y*=-1,vi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),m.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(vi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ze&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function T1(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){const E=v.program;n.uniformBlockBinding(y,E)}function l(y,v){let E=r[y.id];E===void 0&&(x(y),E=h(y),r[y.id]=E,y.addEventListener("dispose",m));const C=v.program;n.updateUBOMapping(y,C);const M=t.render.frame;s[y.id]!==M&&(d(y),s[y.id]=M)}function h(y){const v=u();y.__bindingPointIndex=v;const E=i.createBuffer(),C=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,C,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,E),E}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return ge("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const v=r[y.id],E=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,R=E.length;M<R;M++){const D=Array.isArray(E[M])?E[M]:[E[M]];for(let w=0,b=D.length;w<b;w++){const L=D[w];if(f(L,M,w,C)===!0){const O=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let X=0;for(let V=0;V<z.length;V++){const q=z[V],Z=g(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,O+X,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,X),X+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,v,E,C){const M=y.value,R=v+"_"+E;if(C[R]===void 0)return typeof M=="number"||typeof M=="boolean"?C[R]=M:C[R]=M.clone(),!0;{const D=C[R];if(typeof M=="number"||typeof M=="boolean"){if(D!==M)return C[R]=M,!0}else if(D.equals(M)===!1)return D.copy(M),!0}return!1}function x(y){const v=y.uniforms;let E=0;const C=16;for(let R=0,D=v.length;R<D;R++){const w=Array.isArray(v[R])?v[R]:[v[R]];for(let b=0,L=w.length;b<L;b++){const O=w[b],z=Array.isArray(O.value)?O.value:[O.value];for(let X=0,V=z.length;X<V;X++){const q=z[X],Z=g(q),H=E%C,it=H%Z.boundary,at=H+it;E+=it,at!==0&&C-at<Z.storage&&(E+=C-at),O.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=E,E+=Z.storage}}}const M=E%C;return M>0&&(E+=C-M),y.__size=E,y.__cache={},this}function g(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Vt("WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){const v=y.target;v.removeEventListener("dispose",m);const E=o.indexOf(v.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}const A1=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let Fn=null;function C1(){return Fn===null&&(Fn=new Co(A1,32,32,Ic,Sr),Fn.minFilter=Qe,Fn.magFilter=Qe,Fn.wrapS=kn,Fn.wrapT=kn,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}class R1{constructor(t={}){const{canvas:e=c0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const x=new Set([Nc,Uc,Dc]),g=new Set([Cn,Pi,ns,is,Pc,Lc]),m=new Uint32Array(4),p=new Int32Array(4);let y=null,v=null;const E=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let R=!1;this._outputColorSpace=$e;let D=0,w=0,b=null,L=-1,O=null;const z=new we,X=new we;let V=null;const q=new Bt(0);let Z=0,H=e.width,it=e.height,at=1,yt=null,Gt=null;const Yt=new we(0,0,H,it),Qt=new we(0,0,H,it);let ne=!1;const Y=new Gc;let J=!1,xt=!1;const At=new re,St=new P,Wt=new we,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function K(){return b===null?at:1}let A=n;function Q(S,U){return e.getContext(S,U)}try{const S={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ac}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",j,!1),e.addEventListener("webglcontextcreationerror",Et,!1),A===null){const U="webgl2";if(A=Q(U,S),A===null)throw Q(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw S("WebGLRenderer: "+S.message),S}let rt,et,$,gt,lt,Mt,T,_,F,W,tt,G,Ct,dt,Rt,Tt,nt,ht,Nt,Dt,vt,zt,I,mt;function ut(){rt=new Ox(A),rt.init(),zt=new v1(A,rt),et=new Cx(A,rt,t,zt),$=new g1(A,rt),et.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),gt=new kx(A),lt=new r1,Mt=new _1(A,rt,$,lt,et,zt,gt),T=new Px(M),_=new Fx(M),F=new Wd(A),I=new Tx(A,F),W=new zx(A,F,gt,I),tt=new Gx(A,W,F,gt),Nt=new Vx(A,et,Mt),Tt=new Rx(lt),G=new i1(M,T,_,rt,et,I,Tt),Ct=new w1(M,lt),dt=new o1,Rt=new f1(rt),ht=new wx(M,T,_,$,tt,f,c),nt=new m1(M,tt,et),mt=new T1(A,gt,et,$),Dt=new Ax(A,rt,gt),vt=new Bx(A,rt,gt),gt.programs=G.programs,M.capabilities=et,M.extensions=rt,M.properties=lt,M.renderLists=dt,M.shadowMap=nt,M.state=$,M.info=gt}ut();const ft=new S1(M,A);this.xr=ft,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const S=rt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=rt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(S){S!==void 0&&(at=S,this.setSize(H,it,!1))},this.getSize=function(S){return S.set(H,it)},this.setSize=function(S,U,B=!0){if(ft.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,it=U,e.width=Math.floor(S*at),e.height=Math.floor(U*at),B===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(H*at,it*at).floor()},this.setDrawingBufferSize=function(S,U,B){H=S,it=U,at=B,e.width=Math.floor(S*B),e.height=Math.floor(U*B),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(z)},this.getViewport=function(S){return S.copy(Yt)},this.setViewport=function(S,U,B,k){S.isVector4?Yt.set(S.x,S.y,S.z,S.w):Yt.set(S,U,B,k),$.viewport(z.copy(Yt).multiplyScalar(at).round())},this.getScissor=function(S){return S.copy(Qt)},this.setScissor=function(S,U,B,k){S.isVector4?Qt.set(S.x,S.y,S.z,S.w):Qt.set(S,U,B,k),$.scissor(X.copy(Qt).multiplyScalar(at).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(S){$.setScissorTest(ne=S)},this.setOpaqueSort=function(S){yt=S},this.setTransparentSort=function(S){Gt=S},this.getClearColor=function(S){return S.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,B=!0){let k=0;if(S){let N=!1;if(b!==null){const ct=b.texture.format;N=x.has(ct)}if(N){const ct=b.texture.type,_t=g.has(ct),wt=ht.getClearColor(),bt=ht.getClearAlpha(),Ut=wt.r,Ot=wt.g,Pt=wt.b;_t?(m[0]=Ut,m[1]=Ot,m[2]=Pt,m[3]=bt,A.clearBufferuiv(A.COLOR,0,m)):(p[0]=Ut,p[1]=Ot,p[2]=Pt,p[3]=bt,A.clearBufferiv(A.COLOR,0,p))}else k|=A.COLOR_BUFFER_BIT}U&&(k|=A.DEPTH_BUFFER_BIT),B&&(k|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",j,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ht.dispose(),dt.dispose(),Rt.dispose(),lt.dispose(),T.dispose(),_.dispose(),tt.dispose(),I.dispose(),mt.dispose(),G.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",al),ft.removeEventListener("sessionend",cl),fi.stop()};function ot(S){S.preventDefault(),po("WebGLRenderer: Context Lost."),R=!0}function j(){po("WebGLRenderer: Context Restored."),R=!1;const S=gt.autoReset,U=nt.enabled,B=nt.autoUpdate,k=nt.needsUpdate,N=nt.type;ut(),gt.autoReset=S,nt.enabled=U,nt.autoUpdate=B,nt.needsUpdate=k,nt.type=N}function Et(S){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function kt(S){const U=S.target;U.removeEventListener("dispose",kt),xe(U)}function xe(S){le(S),lt.remove(S)}function le(S){const U=lt.get(S).programs;U!==void 0&&(U.forEach(function(B){G.releaseProgram(B)}),S.isShaderMaterial&&G.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,B,k,N,ct){U===null&&(U=se);const _t=N.isMesh&&N.matrixWorld.determinant()<0,wt=lf(S,U,B,k,N);$.setMaterial(k,_t);let bt=B.index,Ut=1;if(k.wireframe===!0){if(bt=W.getWireframeAttribute(B),bt===void 0)return;Ut=2}const Ot=B.drawRange,Pt=B.attributes.position;let Jt=Ot.start*Ut,he=(Ot.start+Ot.count)*Ut;ct!==null&&(Jt=Math.max(Jt,ct.start*Ut),he=Math.min(he,(ct.start+ct.count)*Ut)),bt!==null?(Jt=Math.max(Jt,0),he=Math.min(he,bt.count)):Pt!=null&&(Jt=Math.max(Jt,0),he=Math.min(he,Pt.count));const Se=he-Jt;if(Se<0||Se===1/0)return;I.setup(N,k,wt,B,bt);let Ee,fe=Dt;if(bt!==null&&(Ee=F.get(bt),fe=vt,fe.setIndex(Ee)),N.isMesh)k.wireframe===!0?($.setLineWidth(k.wireframeLinewidth*K()),fe.setMode(A.LINES)):fe.setMode(A.TRIANGLES);else if(N.isLine){let Lt=k.linewidth;Lt===void 0&&(Lt=1),$.setLineWidth(Lt*K()),N.isLineSegments?fe.setMode(A.LINES):N.isLineLoop?fe.setMode(A.LINE_LOOP):fe.setMode(A.LINE_STRIP)}else N.isPoints?fe.setMode(A.POINTS):N.isSprite&&fe.setMode(A.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)os("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))fe.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Lt=N._multiDrawStarts,ve=N._multiDrawCounts,te=N._multiDrawCount,nn=bt?F.get(bt).bytesPerElement:1,zi=lt.get(k).currentProgram.getUniforms();for(let rn=0;rn<te;rn++)zi.setValue(A,"_gl_DrawID",rn),fe.render(Lt[rn]/nn,ve[rn])}else if(N.isInstancedMesh)fe.renderInstances(Jt,Se,N.count);else if(B.isInstancedBufferGeometry){const Lt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,ve=Math.min(B.instanceCount,Lt);fe.renderInstances(Jt,Se,ve)}else fe.render(Jt,Se)};function Sn(S,U,B){S.transparent===!0&&S.side===dn&&S.forceSinglePass===!1?(S.side=Ze,S.needsUpdate=!0,Es(S,U,B),S.side=ci,S.needsUpdate=!0,Es(S,U,B),S.side=dn):Es(S,U,B)}this.compile=function(S,U,B=null){B===null&&(B=S),v=Rt.get(B),v.init(U),C.push(v),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(v.pushLight(N),N.castShadow&&v.pushShadow(N))}),S!==B&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(v.pushLight(N),N.castShadow&&v.pushShadow(N))}),v.setupLights();const k=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ct=N.material;if(ct)if(Array.isArray(ct))for(let _t=0;_t<ct.length;_t++){const wt=ct[_t];Sn(wt,B,N),k.add(wt)}else Sn(ct,B,N),k.add(ct)}),v=C.pop(),k},this.compileAsync=function(S,U,B=null){const k=this.compile(S,U,B);return new Promise(N=>{function ct(){if(k.forEach(function(_t){lt.get(_t).currentProgram.isReady()&&k.delete(_t)}),k.size===0){N(S);return}setTimeout(ct,10)}rt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let gn=null;function cf(S){gn&&gn(S)}function al(){fi.stop()}function cl(){fi.start()}const fi=new wu;fi.setAnimationLoop(cf),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(S){gn=S,ft.setAnimationLoop(S),S===null?fi.stop():fi.start()},ft.addEventListener("sessionstart",al),ft.addEventListener("sessionend",cl),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(U),U=ft.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,U,b),v=Rt.get(S,C.length),v.init(U),C.push(v),At.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(At,Tn,U.reversedDepth),xt=this.localClippingEnabled,J=Tt.init(this.clippingPlanes,xt),y=dt.get(S,E.length),y.init(),E.push(y),ft.enabled===!0&&ft.isPresenting===!0){const ct=M.xr.getDepthSensingMesh();ct!==null&&No(ct,U,-1/0,M.sortObjects)}No(S,U,0,M.sortObjects),y.finish(),M.sortObjects===!0&&y.sort(yt,Gt),It=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,It&&ht.addToRenderList(y,S),this.info.render.frame++,J===!0&&Tt.beginShadows();const B=v.state.shadowsArray;nt.render(B,S,U),J===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=y.opaque,N=y.transmissive;if(v.setupLights(),U.isArrayCamera){const ct=U.cameras;if(N.length>0)for(let _t=0,wt=ct.length;_t<wt;_t++){const bt=ct[_t];hl(k,N,S,bt)}It&&ht.render(S);for(let _t=0,wt=ct.length;_t<wt;_t++){const bt=ct[_t];ll(y,S,bt,bt.viewport)}}else N.length>0&&hl(k,N,S,U),It&&ht.render(S),ll(y,S,U);b!==null&&w===0&&(Mt.updateMultisampleRenderTarget(b),Mt.updateRenderTargetMipmap(b)),S.isScene===!0&&S.onAfterRender(M,S,U),I.resetDefaultState(),L=-1,O=null,C.pop(),C.length>0?(v=C[C.length-1],J===!0&&Tt.setGlobalState(M.clippingPlanes,v.state.camera)):v=null,E.pop(),E.length>0?y=E[E.length-1]:y=null};function No(S,U,B,k){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)v.pushLight(S),S.castShadow&&v.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){k&&Wt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(At);const _t=tt.update(S),wt=S.material;wt.visible&&y.push(S,_t,wt,B,Wt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){const _t=tt.update(S),wt=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Wt.copy(S.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Wt.copy(_t.boundingSphere.center)),Wt.applyMatrix4(S.matrixWorld).applyMatrix4(At)),Array.isArray(wt)){const bt=_t.groups;for(let Ut=0,Ot=bt.length;Ut<Ot;Ut++){const Pt=bt[Ut],Jt=wt[Pt.materialIndex];Jt&&Jt.visible&&y.push(S,_t,Jt,B,Wt.z,Pt)}}else wt.visible&&y.push(S,_t,wt,B,Wt.z,null)}}const ct=S.children;for(let _t=0,wt=ct.length;_t<wt;_t++)No(ct[_t],U,B,k)}function ll(S,U,B,k){const{opaque:N,transmissive:ct,transparent:_t}=S;v.setupLightsView(B),J===!0&&Tt.setGlobalState(M.clippingPlanes,B),k&&$.viewport(z.copy(k)),N.length>0&&Ss(N,U,B),ct.length>0&&Ss(ct,U,B),_t.length>0&&Ss(_t,U,B),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function hl(S,U,B,k){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[k.id]===void 0&&(v.state.transmissionRenderTarget[k.id]=new Li(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Sr:Cn,minFilter:ri,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const ct=v.state.transmissionRenderTarget[k.id],_t=k.viewport||z;ct.setSize(_t.z*M.transmissionResolutionScale,_t.w*M.transmissionResolutionScale);const wt=M.getRenderTarget(),bt=M.getActiveCubeFace(),Ut=M.getActiveMipmapLevel();M.setRenderTarget(ct),M.getClearColor(q),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),It&&ht.render(B);const Ot=M.toneMapping;M.toneMapping=oi;const Pt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),v.setupLightsView(k),J===!0&&Tt.setGlobalState(M.clippingPlanes,k),Ss(S,B,k),Mt.updateMultisampleRenderTarget(ct),Mt.updateRenderTargetMipmap(ct),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let he=0,Se=U.length;he<Se;he++){const Ee=U[he],{object:fe,geometry:Lt,material:ve,group:te}=Ee;if(ve.side===dn&&fe.layers.test(k.layers)){const nn=ve.side;ve.side=Ze,ve.needsUpdate=!0,ul(fe,B,k,Lt,ve,te),ve.side=nn,ve.needsUpdate=!0,Jt=!0}}Jt===!0&&(Mt.updateMultisampleRenderTarget(ct),Mt.updateRenderTargetMipmap(ct))}M.setRenderTarget(wt,bt,Ut),M.setClearColor(q,Z),Pt!==void 0&&(k.viewport=Pt),M.toneMapping=Ot}function Ss(S,U,B){const k=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ct=S.length;N<ct;N++){const _t=S[N],{object:wt,geometry:bt,group:Ut}=_t;let Ot=_t.material;Ot.allowOverride===!0&&k!==null&&(Ot=k),wt.layers.test(B.layers)&&ul(wt,U,B,bt,Ot,Ut)}}function ul(S,U,B,k,N,ct){S.onBeforeRender(M,U,B,k,N,ct),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(M,U,B,k,S,ct),N.transparent===!0&&N.side===dn&&N.forceSinglePass===!1?(N.side=Ze,N.needsUpdate=!0,M.renderBufferDirect(B,U,k,N,S,ct),N.side=ci,N.needsUpdate=!0,M.renderBufferDirect(B,U,k,N,S,ct),N.side=dn):M.renderBufferDirect(B,U,k,N,S,ct),S.onAfterRender(M,U,B,k,N,ct)}function Es(S,U,B){U.isScene!==!0&&(U=se);const k=lt.get(S),N=v.state.lights,ct=v.state.shadowsArray,_t=N.state.version,wt=G.getParameters(S,N.state,ct,U,B),bt=G.getProgramCacheKey(wt);let Ut=k.programs;k.environment=S.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(S.isMeshStandardMaterial?_:T).get(S.envMap||k.environment),k.envMapRotation=k.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ut===void 0&&(S.addEventListener("dispose",kt),Ut=new Map,k.programs=Ut);let Ot=Ut.get(bt);if(Ot!==void 0){if(k.currentProgram===Ot&&k.lightsStateVersion===_t)return dl(S,wt),Ot}else wt.uniforms=G.getUniforms(S),S.onBeforeCompile(wt,M),Ot=G.acquireProgram(wt,bt),Ut.set(bt,Ot),k.uniforms=wt.uniforms;const Pt=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pt.clippingPlanes=Tt.uniform),dl(S,wt),k.needsLights=uf(S),k.lightsStateVersion=_t,k.needsLights&&(Pt.ambientLightColor.value=N.state.ambient,Pt.lightProbe.value=N.state.probe,Pt.directionalLights.value=N.state.directional,Pt.directionalLightShadows.value=N.state.directionalShadow,Pt.spotLights.value=N.state.spot,Pt.spotLightShadows.value=N.state.spotShadow,Pt.rectAreaLights.value=N.state.rectArea,Pt.ltc_1.value=N.state.rectAreaLTC1,Pt.ltc_2.value=N.state.rectAreaLTC2,Pt.pointLights.value=N.state.point,Pt.pointLightShadows.value=N.state.pointShadow,Pt.hemisphereLights.value=N.state.hemi,Pt.directionalShadowMap.value=N.state.directionalShadowMap,Pt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Pt.spotShadowMap.value=N.state.spotShadowMap,Pt.spotLightMatrix.value=N.state.spotLightMatrix,Pt.spotLightMap.value=N.state.spotLightMap,Pt.pointShadowMap.value=N.state.pointShadowMap,Pt.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=Ot,k.uniformsList=null,Ot}function fl(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=so.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function dl(S,U){const B=lt.get(S);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function lf(S,U,B,k,N){U.isScene!==!0&&(U=se),Mt.resetTextureUnits();const ct=U.fog,_t=k.isMeshStandardMaterial?U.environment:null,wt=b===null?M.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:_r,bt=(k.isMeshStandardMaterial?_:T).get(k.envMap||_t),Ut=k.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ot=!!B.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Pt=!!B.morphAttributes.position,Jt=!!B.morphAttributes.normal,he=!!B.morphAttributes.color;let Se=oi;k.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Se=M.toneMapping);const Ee=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,fe=Ee!==void 0?Ee.length:0,Lt=lt.get(k),ve=v.state.lights;if(J===!0&&(xt===!0||S!==O)){const Xe=S===O&&k.id===L;Tt.setState(k,S,Xe)}let te=!1;k.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==ve.state.version||Lt.outputColorSpace!==wt||N.isBatchedMesh&&Lt.batching===!1||!N.isBatchedMesh&&Lt.batching===!0||N.isBatchedMesh&&Lt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Lt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Lt.instancing===!1||!N.isInstancedMesh&&Lt.instancing===!0||N.isSkinnedMesh&&Lt.skinning===!1||!N.isSkinnedMesh&&Lt.skinning===!0||N.isInstancedMesh&&Lt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Lt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Lt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Lt.instancingMorph===!1&&N.morphTexture!==null||Lt.envMap!==bt||k.fog===!0&&Lt.fog!==ct||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Tt.numPlanes||Lt.numIntersection!==Tt.numIntersection)||Lt.vertexAlphas!==Ut||Lt.vertexTangents!==Ot||Lt.morphTargets!==Pt||Lt.morphNormals!==Jt||Lt.morphColors!==he||Lt.toneMapping!==Se||Lt.morphTargetsCount!==fe)&&(te=!0):(te=!0,Lt.__version=k.version);let nn=Lt.currentProgram;te===!0&&(nn=Es(k,U,N));let zi=!1,rn=!1,Rr=!1;const Me=nn.getUniforms(),je=Lt.uniforms;if($.useProgram(nn.program)&&(zi=!0,rn=!0,Rr=!0),k.id!==L&&(L=k.id,rn=!0),zi||O!==S){$.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Me.setValue(A,"projectionMatrix",S.projectionMatrix),Me.setValue(A,"viewMatrix",S.matrixWorldInverse);const Je=Me.map.cameraPosition;Je!==void 0&&Je.setValue(A,St.setFromMatrixPosition(S.matrixWorld)),et.logarithmicDepthBuffer&&Me.setValue(A,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Me.setValue(A,"isOrthographic",S.isOrthographicCamera===!0),O!==S&&(O=S,rn=!0,Rr=!0)}if(N.isSkinnedMesh){Me.setOptional(A,N,"bindMatrix"),Me.setOptional(A,N,"bindMatrixInverse");const Xe=N.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),Me.setValue(A,"boneTexture",Xe.boneTexture,Mt))}N.isBatchedMesh&&(Me.setOptional(A,N,"batchingTexture"),Me.setValue(A,"batchingTexture",N._matricesTexture,Mt),Me.setOptional(A,N,"batchingIdTexture"),Me.setValue(A,"batchingIdTexture",N._indirectTexture,Mt),Me.setOptional(A,N,"batchingColorTexture"),N._colorsTexture!==null&&Me.setValue(A,"batchingColorTexture",N._colorsTexture,Mt));const hn=B.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&Nt.update(N,B,nn),(rn||Lt.receiveShadow!==N.receiveShadow)&&(Lt.receiveShadow=N.receiveShadow,Me.setValue(A,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(je.envMap.value=bt,je.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(je.envMapIntensity.value=U.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=C1()),rn&&(Me.setValue(A,"toneMappingExposure",M.toneMappingExposure),Lt.needsLights&&hf(je,Rr),ct&&k.fog===!0&&Ct.refreshFogUniforms(je,ct),Ct.refreshMaterialUniforms(je,k,at,it,v.state.transmissionRenderTarget[S.id]),so.upload(A,fl(Lt),je,Mt)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(so.upload(A,fl(Lt),je,Mt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Me.setValue(A,"center",N.center),Me.setValue(A,"modelViewMatrix",N.modelViewMatrix),Me.setValue(A,"normalMatrix",N.normalMatrix),Me.setValue(A,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Xe=k.uniformsGroups;for(let Je=0,Fo=Xe.length;Je<Fo;Je++){const di=Xe[Je];mt.update(di,nn),mt.bind(di,nn)}}return nn}function hf(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function uf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(S,U,B){const k=lt.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),lt.get(S.texture).__webglTexture=U,lt.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:B,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){const B=lt.get(S);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};const ff=A.createFramebuffer();this.setRenderTarget=function(S,U=0,B=0){b=S,D=U,w=B;let k=!0,N=null,ct=!1,_t=!1;if(S){const bt=lt.get(S);if(bt.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(A.FRAMEBUFFER,null),k=!1;else if(bt.__webglFramebuffer===void 0)Mt.setupRenderTarget(S);else if(bt.__hasExternalTextures)Mt.rebindTextures(S,lt.get(S.texture).__webglTexture,lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Pt=S.depthTexture;if(bt.__boundDepthTexture!==Pt){if(Pt!==null&&lt.has(Pt)&&(S.width!==Pt.image.width||S.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(S)}}const Ut=S.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(_t=!0);const Ot=lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?N=Ot[U][B]:N=Ot[U],ct=!0):S.samples>0&&Mt.useMultisampledRTT(S)===!1?N=lt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ot)?N=Ot[B]:N=Ot,z.copy(S.viewport),X.copy(S.scissor),V=S.scissorTest}else z.copy(Yt).multiplyScalar(at).floor(),X.copy(Qt).multiplyScalar(at).floor(),V=ne;if(B!==0&&(N=ff),$.bindFramebuffer(A.FRAMEBUFFER,N)&&k&&$.drawBuffers(S,N),$.viewport(z),$.scissor(X),$.setScissorTest(V),ct){const bt=lt.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+U,bt.__webglTexture,B)}else if(_t){const bt=U;for(let Ut=0;Ut<S.textures.length;Ut++){const Ot=lt.get(S.textures[Ut]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Ut,Ot.__webglTexture,B,bt)}}else if(S!==null&&B!==0){const bt=lt.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,bt.__webglTexture,B)}L=-1},this.readRenderTargetPixels=function(S,U,B,k,N,ct,_t,wt=0){if(!(S&&S.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt){$.bindFramebuffer(A.FRAMEBUFFER,bt);try{const Ut=S.textures[wt],Ot=Ut.format,Pt=Ut.type;if(!et.textureFormatReadable(Ot)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Pt)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-k&&B>=0&&B<=S.height-N&&(S.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+wt),A.readPixels(U,B,k,N,zt.convert(Ot),zt.convert(Pt),ct))}finally{const Ut=b!==null?lt.get(b).__webglFramebuffer:null;$.bindFramebuffer(A.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(S,U,B,k,N,ct,_t,wt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt)if(U>=0&&U<=S.width-k&&B>=0&&B<=S.height-N){$.bindFramebuffer(A.FRAMEBUFFER,bt);const Ut=S.textures[wt],Ot=Ut.format,Pt=Ut.type;if(!et.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Jt),A.bufferData(A.PIXEL_PACK_BUFFER,ct.byteLength,A.STREAM_READ),S.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+wt),A.readPixels(U,B,k,N,zt.convert(Ot),zt.convert(Pt),0);const he=b!==null?lt.get(b).__webglFramebuffer:null;$.bindFramebuffer(A.FRAMEBUFFER,he);const Se=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await l0(A,Se,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Jt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ct),A.deleteBuffer(Jt),A.deleteSync(Se),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,B=0){const k=Math.pow(2,-B),N=Math.floor(S.image.width*k),ct=Math.floor(S.image.height*k),_t=U!==null?U.x:0,wt=U!==null?U.y:0;Mt.setTexture2D(S,0),A.copyTexSubImage2D(A.TEXTURE_2D,B,0,0,_t,wt,N,ct),$.unbindTexture()};const df=A.createFramebuffer(),pf=A.createFramebuffer();this.copyTextureToTexture=function(S,U,B=null,k=null,N=0,ct=null){ct===null&&(N!==0?(os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=N,N=0):ct=0);let _t,wt,bt,Ut,Ot,Pt,Jt,he,Se;const Ee=S.isCompressedTexture?S.mipmaps[ct]:S.image;if(B!==null)_t=B.max.x-B.min.x,wt=B.max.y-B.min.y,bt=B.isBox3?B.max.z-B.min.z:1,Ut=B.min.x,Ot=B.min.y,Pt=B.isBox3?B.min.z:0;else{const hn=Math.pow(2,-N);_t=Math.floor(Ee.width*hn),wt=Math.floor(Ee.height*hn),S.isDataArrayTexture?bt=Ee.depth:S.isData3DTexture?bt=Math.floor(Ee.depth*hn):bt=1,Ut=0,Ot=0,Pt=0}k!==null?(Jt=k.x,he=k.y,Se=k.z):(Jt=0,he=0,Se=0);const fe=zt.convert(U.format),Lt=zt.convert(U.type);let ve;U.isData3DTexture?(Mt.setTexture3D(U,0),ve=A.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Mt.setTexture2DArray(U,0),ve=A.TEXTURE_2D_ARRAY):(Mt.setTexture2D(U,0),ve=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,U.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,U.unpackAlignment);const te=A.getParameter(A.UNPACK_ROW_LENGTH),nn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),zi=A.getParameter(A.UNPACK_SKIP_PIXELS),rn=A.getParameter(A.UNPACK_SKIP_ROWS),Rr=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ee.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ee.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ut),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ot),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Pt);const Me=S.isDataArrayTexture||S.isData3DTexture,je=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){const hn=lt.get(S),Xe=lt.get(U),Je=lt.get(hn.__renderTarget),Fo=lt.get(Xe.__renderTarget);$.bindFramebuffer(A.READ_FRAMEBUFFER,Je.__webglFramebuffer),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,Fo.__webglFramebuffer);for(let di=0;di<bt;di++)Me&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,lt.get(S).__webglTexture,N,Pt+di),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,lt.get(U).__webglTexture,ct,Se+di)),A.blitFramebuffer(Ut,Ot,_t,wt,Jt,he,_t,wt,A.DEPTH_BUFFER_BIT,A.NEAREST);$.bindFramebuffer(A.READ_FRAMEBUFFER,null),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||lt.has(S)){const hn=lt.get(S),Xe=lt.get(U);$.bindFramebuffer(A.READ_FRAMEBUFFER,df),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,pf);for(let Je=0;Je<bt;Je++)Me?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,hn.__webglTexture,N,Pt+Je):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,hn.__webglTexture,N),je?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Xe.__webglTexture,ct,Se+Je):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Xe.__webglTexture,ct),N!==0?A.blitFramebuffer(Ut,Ot,_t,wt,Jt,he,_t,wt,A.COLOR_BUFFER_BIT,A.NEAREST):je?A.copyTexSubImage3D(ve,ct,Jt,he,Se+Je,Ut,Ot,_t,wt):A.copyTexSubImage2D(ve,ct,Jt,he,Ut,Ot,_t,wt);$.bindFramebuffer(A.READ_FRAMEBUFFER,null),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else je?S.isDataTexture||S.isData3DTexture?A.texSubImage3D(ve,ct,Jt,he,Se,_t,wt,bt,fe,Lt,Ee.data):U.isCompressedArrayTexture?A.compressedTexSubImage3D(ve,ct,Jt,he,Se,_t,wt,bt,fe,Ee.data):A.texSubImage3D(ve,ct,Jt,he,Se,_t,wt,bt,fe,Lt,Ee):S.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ct,Jt,he,_t,wt,fe,Lt,Ee.data):S.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ct,Jt,he,Ee.width,Ee.height,fe,Ee.data):A.texSubImage2D(A.TEXTURE_2D,ct,Jt,he,_t,wt,fe,Lt,Ee);A.pixelStorei(A.UNPACK_ROW_LENGTH,te),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,nn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,zi),A.pixelStorei(A.UNPACK_SKIP_ROWS,rn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Rr),ct===0&&U.generateMipmaps&&A.generateMipmap(ve),$.unbindTexture()},this.initRenderTarget=function(S){lt.get(S).__webglFramebuffer===void 0&&Mt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Mt.setTextureCube(S,0):S.isData3DTexture?Mt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Mt.setTexture2DArray(S,0):Mt.setTexture2D(S,0),$.unbindTexture()},this.resetState=function(){D=0,w=0,b=null,$.reset(),I.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const Kr=[{id:"wasd",move:"WASD",jump:"Space",sit:"KeyE",wave:"KeyQ"},{id:"asd",move:"方向鍵",jump:"KeyA",sit:"KeyS",wave:"KeyD"},{id:"jsw",move:"方向鍵",jump:"KeyJ",sit:"KeyS",wave:"KeyW"}],Pu="BrBearCity.keyboard";function P1(){try{const i=localStorage.getItem(Pu);return Kr.find(t=>t.id===i)??Kr[0]}catch{return Kr[0]}}let Xn=P1();function L1(i){Xn=i;try{localStorage.setItem(Pu,i.id)}catch{}}const Qr=i=>i.replace(/^Key/,"");function D1(i){return i===Xn.jump||i==="Space"||i==="KeyJ"?"jump":i===Xn.sit||i==="KeyE"?"sit":i===Xn.wave||i==="KeyQ"?"wave":i}const Te=28,fr=Te-.65,Vn={x:-13,z:8,radius:10,height:3.35},us={x:9,z:13},go=[{name:"貝殼海灘",x:-4.6,z:-20.8,view:{yaw:.06,pitch:.066,zoom:.75}},{name:"風車山丘",x:Vn.x,z:Vn.z,view:{yaw:.49,pitch:.16,zoom:.73}},{name:"蜜糖小城",...us,view:{yaw:-1.21,pitch:.065,zoom:.34}},{name:"花朵草地",x:0,z:0,view:{yaw:0,pitch:.131,zoom:1}}],Ii=[[6,-7],[-5.45,-4.85],[11,3],[-8,13],[-16,-10],[16,-8],[-20,0],[-3,18],[-11,19],[18,0],[22,8],[7,22],[-19,12],[-10,-13],[11,-14],[1,23],[-21,-5]];function Lu(i,t){return i===6||i===-8||t===0||i===-16||t===22||i===-19}const Ms=[{x:3.6,z:8.6,style:"florist",name:"花 日 和",floors:1},{x:10.3,z:8.6,style:"bakery",name:"海 風 堂",floors:2},{x:17,z:8.6,style:"books",name:"小 島 書 店",floors:1},{x:2.2,z:17.4,style:"honey",name:"蜂 蜜 屋",floors:2},{x:8.9,z:17.4,style:"cafe",name:"喫 茶 室",floors:1},{x:15.6,z:17.4,style:"gifts",name:"空 色 雜 貨",floors:2}],Yc=[{x:-9,z:-21.5,color:15759718},{x:6,z:-22,color:6405052},{x:14,z:-18.5,color:16755264}],_o={x:-15.6,z:7},$c=[...Ii.map(([i,t])=>({x:i,z:t,r:.47})),...Ms.flatMap(({x:i,z:t})=>{const e=t<us.z?1:-1;return[{x:i,z:t,r:2.55},...[-1,1].flatMap(n=>[{x:i+n*1.72,z:t-e*1.36,r:.99},{x:i+n*1.72,z:t+e*1.56,r:1.035}]),{x:i-e*.75,z:t+e*2.05,r:1.015}]}),...Yc.map(({x:i,z:t})=>({x:i,z:t,r:.21})),{..._o,r:1.26}],_c="M0 -21 C4 -15 -4 -11 -2 -5 Q-1 -3 0 0 C-2 4 -8 3 -13 8 M0 0 C4 4 -3 8 0 13 L19 13 M-13 8 Q-10 17 0 13",vc="M0 13 H19";function I1(i){return 26.2-qt.smoothstep(-Math.sin(i),.29,.97)*8.4+Math.sin(5*i)*.37+Math.cos(9*i)*.29}const Du=Array.from({length:256},(i,t)=>{const e=t*Math.PI/128,n=I1(e);return[n*Math.cos(e),n*Math.sin(e)]});function Ae(i,t){const e=Math.hypot(i-Vn.x,t-Vn.z),n=1-qt.smoothstep(e,2.4,Vn.radius),r=qt.smoothstep(Math.hypot(i,t),25.4,Te);return n*Vn.height-r*.72}function Mc(i,t){return new P(Ae(i-.12,t)-Ae(i+.12,t),2*.12,Ae(i,t-.12)-Ae(i,t+.12)).normalize()}const fs=.46,cr=1.73;function vo(i,t,e){return Math.hypot(i,t)<=fr+1e-7&&$c.every(n=>Math.hypot(i-n.x,t-n.z)>=n.r+fs-1e-7)&&e.every(n=>Math.hypot(i-n.x,t-n.z)>=cr-1e-7)}function Zc(i,t,e=[]){const n=i.x,r=i.z;i.add(t),i.y=0,i.lengthSq()>fr*fr&&i.setLength(fr);function s(h,u,d){const f=i.x-h,x=i.z-u,g=Math.hypot(f,x);g>=d||(i.x=h+(g?f/g:1)*d,i.z=u+(g?x/g:0)*d)}for(const h of $c)s(h.x,h.z,h.r+fs);for(const h of e)s(h.x,h.z,cr);if(vo(i.x,i.z,e))return;let o=1/0,a=n,c=r;const l=t.lengthSq()>0;for(const h of e){if(Math.hypot(i.x-h.x,i.z-h.z)>cr*2)continue;const u=Math.atan2(i.z-h.z,i.x-h.x);for(let d=0;d<180;d++){const f=u+Math.PI*d/90,x=h.x+Math.cos(f)*cr,g=h.z+Math.sin(f)*cr,m=(i.x-x)**2+(i.z-g)**2;m>=o||l&&Math.hypot(n-x,r-g)>t.length()+.07||vo(x,g,e)&&(o=m,a=x,c=g)}}i.set(a,0,c)}const Iu="BrBearCity.island.v2",U1="BrBearCity.island.v1";function yc(i){return Array.isArray(i)&&i.length===3&&i.every(Number.isFinite)&&Math.hypot(i[0],i[1])<=fr+.01}function jc(){try{const i=JSON.parse(localStorage.getItem(Iu)||"null");if(i!=null&&i.points&&typeof i.points=="object"&&!Array.isArray(i.points))return i;const t=JSON.parse(localStorage.getItem(U1)||"null");if(Array.isArray(t==null?void 0:t.points))return{active:t.active===1?"cat":"bear",points:{bear:t.points[0],cat:t.points[1]}}}catch{}}function N1(i){const t=jc();return i.some(({model:e})=>yc(t==null?void 0:t.points[e.spec.id]))}function F1(i,t){var e;try{const n={...(e=jc())==null?void 0:e.points};for(const{pos:r,model:s}of i)n[s.spec.id]=[r.x,r.z,s.root.rotation.y];localStorage.setItem(Iu,JSON.stringify({active:i[t].model.spec.id,points:n}))}catch{}}function O1(i){const t=jc(),e=[];for(const n of[!0,!1])for(const{model:r,pos:s}of i){const o=t==null?void 0:t.points[r.spec.id];if(yc(o)===n){if(yc(o)&&(s.set(o[0],0,o[1]),r.root.rotation.y=o[2]),!n)for(const a of e){const c=s.x-a.x,l=s.z-a.z,h=Math.hypot(c,l);h<2.04&&s.set(a.x+(h?c/h:1)*2.08,0,a.z+(h?l/h:0)*2.08)}if(Zc(s,new P,e),!vo(s.x,s.z,e))for(let a=1;a<24e3;a++){const c=.36*Math.sqrt(a),l=a*2.39996,h=s.x+c*Math.cos(l),u=s.z+c*Math.sin(l);if(vo(h,u,e)){s.set(h,0,u);break}}s.y=Ae(s.x,s.z),e.push(s)}}return Math.max(0,i.findIndex(n=>n.model.spec.id===(t==null?void 0:t.active)))}function z1(i,t,e,n){const r=document.querySelector("#welcome"),s=r.querySelector("#play"),o=r.querySelector("#guide-button"),a=r.querySelector("#system-settings"),c=r.querySelector("#guide"),l=[s,o,a],h=new cn(31,1,.05,210),u=matchMedia("(prefers-reduced-motion: reduce)"),d=t.filter(M=>M.visible&&(M.name==="building"||M.name==="parasol"));for(const M of d)M.visible=!1;const f=t.find(M=>M.name==="lighthouse"&&M.position.z<0),x=f==null?void 0:f.scale.clone(),g=f==null?void 0:f.position.x,m={bear:[0,.47,-.055],cat:[-2.03,0,.26],dog:[2.08,-.02,-.14]},p=i.filter(M=>m[M.model.spec.id]);for(const M of i){const R=m[M.model.spec.id];M.model.root.visible=!!R,R&&(M.pos.set(R[0],0,R[1]),M.model.root.rotation.y=R[2])}o.onclick=()=>{const M=Xn;r.querySelector("#move-keys").textContent=M.id==="wasd"?" WASD 或方向鍵":"方向鍵",r.querySelector("#action-keys").textContent=[Qr(M.jump)+" 跳躍",Qr(M.sit)+" 坐下",Qr(M.wave)+" 揮手"].join("　"),c.showModal()},c.querySelector("button").onclick=()=>c.close(),c.onclick=M=>{M.target===c&&c.close()},a.onclick=e;function y(M){if(M.altKey||M.metaKey||M.ctrlKey||document.querySelector("dialog[open]")||(M.stopImmediatePropagation(),s.disabled))return;const R=l.findIndex(w=>w===document.activeElement),D=Math.max(0,R);if(["ArrowLeft","ArrowUp","ArrowRight","ArrowDown"].includes(M.code)){M.preventDefault();const w=M.code==="ArrowLeft"||M.code==="ArrowUp"?-1:1;l[(D+w+l.length)%l.length].focus()}else(M.key==="Enter"||M.code==="Space")&&(M.preventDefault(),M.repeat||l[D].click())}window.addEventListener("keydown",y,!0),c.onkeydown=M=>M.stopPropagation(),s.onclick=()=>{window.removeEventListener("keydown",y,!0);for(const M of d)M.visible=!0;f&&x&&g!==void 0&&(f.scale.copy(x),f.position.x=g);for(const M of i){const[R,D]=M.model.spec.spawn;M.pos.set(R,0,D),M.model.root.visible=!0,M.model.root.rotation.y=0,M.wave=M.pose.wave=0}r.remove(),document.body.classList.remove("opening"),n()};let v=!1,E=0,C=0;return{camera:h,get open(){return r.isConnected},resize(M){v=M>1.2;const R=v?Math.max(.25,.525/M):Math.max(.355,.325/M);h.fov=qt.radToDeg(2*Math.atan(R)),h.setViewOffset(M,1,v?-.202*M:0,v?-.038:.096,M,1),f&&x&&(f.scale.copy(x).multiplyScalar(v?.95:.58),f.position.x=v?-9.1:-8.3)},animate(M,R){const D=u.matches?0:Math.sin(M*.23)*.21;h.position.set(D,v?3.57:2.78,11.75),h.lookAt(0,1.63,0),!u.matches&&M>=E&&p.length&&(p[C++%p.length].wave=1.65,E=M+5.5),p.forEach((w,b)=>w.tick(M+.45+b*.56,R))},ready(){if(s.disabled){document.body.classList.remove("loading"),s.querySelector("span").textContent=N1(i)?"繼續遊戲":"開始遊戲";for(const M of l)M.disabled=!1}}}}const kr=new P;function fn(i,t,e,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;kr.copy(t),kr[n]=0,kr.normalize();const l=.5*o/(o+a),h=1-kr.angleTo(i)/c;return Math.sign(kr[e])===1?h*l:a/(o+a)+l+l*(1-h)}class Cr extends Fi{constructor(t=1,e=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new P,l=new P,h=new P(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,x=u.length/6,g=new P,m=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/x)){case 0:g.set(1,0,0),f[y+0]=fn(g,l,"z","y",s,n),f[y+1]=1-fn(g,l,"y","z",s,e);break;case 1:g.set(-1,0,0),f[y+0]=1-fn(g,l,"z","y",s,n),f[y+1]=1-fn(g,l,"y","z",s,e);break;case 2:g.set(0,1,0),f[y+0]=1-fn(g,l,"x","z",s,t),f[y+1]=fn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[y+0]=1-fn(g,l,"x","z",s,t),f[y+1]=1-fn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[y+0]=1-fn(g,l,"x","y",s,t),f[y+1]=1-fn(g,l,"y","x",s,e);break;case 5:g.set(0,0,-1),f[y+0]=fn(g,l,"x","y",s,t),f[y+1]=1-fn(g,l,"y","x",s,e);break}}static fromJSON(t){return new Cr(t.width,t.height,t.depth,t.segments,t.radius)}}const xa=new Map;function B1(i){return typeof i!="number"?i:(xa.has(i)||xa.set(i,new We({color:i,roughness:.8})),xa.get(i))}function ie(i,t=0,e=0,n=0){const r=new wi;return r.position.set(t,e,n),i.add(r),r}function ze(i,t,e,n=0,r=0,s=0){const o=new Re(t,B1(e));return o.position.set(n,r,s),o.castShadow=o.receiveShadow=!0,i.add(o),o}const k1=new Yn(1,48,32);function Ft(i,t,e,n,r,s,o=s,a=s){const c=ze(i,k1,t,e,n,r);return c.scale.set(s,o,a),c}function V1(i,t,e,n,r,s,o,a,c){return ze(i,new Cr(s,o,a,5,c),t,e,n,r)}function ai(i,t,e,...n){return ze(i,new vs(new Ro(n.map(r=>new P(...r))),24,e,10),t)}function ds(i,t,e){return ze(i,new gs(new Xc(e.map(([n,r])=>new st(n,r))).getPoints(45),64),t)}const Uu=16775153,G1=`
float hashFur(vec3 p) {
  p = fract(p * .1031);
  p += dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float nap(vec3 p) {
  vec3 i=floor(p), u=fract(p);
  u=u*u*(3.-2.*u);
  return mix(
    mix(mix(hashFur(i),hashFur(i+vec3(1.,0.,0.)),u.x),
        mix(hashFur(i+vec3(0.,1.,0.)),hashFur(i+vec3(1.,1.,0.)),u.x),u.y),
    mix(mix(hashFur(i+vec3(0.,0.,1.)),hashFur(i+vec3(1.,0.,1.)),u.x),
        mix(hashFur(i+vec3(0.,1.,1.)),hashFur(i+1.),u.x),u.y),u.z);
}
`,bh={puppy:`
    float socket=length(vec2(abs(p.x)-.41,p.y-.04));
    float muzzle=length((p.xy-vec2(0.,-.33))*vec2(1.96,2.24));
    float seam=1.-smoothstep(.001,.024,abs(p.x));
    float shade=.48*(1.-smoothstep(.03,.2,socket))+.27*(1.-smoothstep(.83,1.18,muzzle));
    diffuseColor.rgb*=1.-shade*smoothstep(.38,.72,p.z)-.11*seam;
  `,bearFace:`
    float d=distance(vec2(abs(p.x),p.y),vec2(.388,.10));
    float muzzle=length((p.xy-vec2(0.,-.32))*vec2(1.86,2.54));
    float seam=1.-smoothstep(.002,.028,abs(p.x));
    float occlusion=.52*(1.-smoothstep(.035,.191,d))+.32*(1.-smoothstep(.89,1.16,muzzle));
    diffuseColor.rgb*=1.-occlusion*smoothstep(.3,.75,p.z)-.13*seam;
  `,teddy:`
    float curls = nap(p*24. + 3.*nap(p*11.));
    float tufts = nap(p*51.+curls*3.);
    diffuseColor.rgb *= .51+.63*curls+.28*tufts;
  `,cream:"",tail:`
    float band = smoothstep(.2,.8,cos(vUvCoat.x*21. + nap(p*50.)*.6));
    diffuseColor.rgb *= 1.-.44*band;
  `,kitten:`
    float fuzz = (nap(p*vec3(77.,23.,50.))-.5)*.052;
    float x = abs(p.x)+fuzz, y=p.y+fuzz;
    float face = smoothstep(.08,.58,p.z);
    float blaze = 1.-smoothstep(.02,.17, x+.52*y-.252);
    float chin = 1.-smoothstep(-.34,-.08,y+.085*x*x);
    float white = max(chin,blaze)*smoothstep(-.32,.42,p.z);
    float stripe = 1.-smoothstep(.008,.106,abs(x-.36+.15*y));
    stripe = max(stripe,1.-smoothstep(.01,.094,abs(x-.06-.05*y)));
    stripe *= smoothstep(.27,.77,y);
    float cheeks = smoothstep(.63,.91,x)*smoothstep(-.15,.35,p.z)*(1.-smoothstep(.02,.11,abs(y+.24-.14*x)));
    float back = smoothstep(.36,.85,-p.z) * smoothstep(.43,.94,cos(x*17.+y*1.6));
    vec3 gray = diffuseColor.rgb*(1.-.47*max(max(stripe,cheeks),back));
    diffuseColor.rgb = mix(gray,vec3(1.,.979,.963),white);
    float socket=distance(vec2(x,y),vec2(.371,-.14));
    diffuseColor.rgb*=1.-.44*face*(1.-smoothstep(.125,.262,socket));
    float pink = length((vec2(x,y)-vec2(.56,-.335))*vec2(4.1,8.3));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.315,.37),face*.68*(1.-smoothstep(.05,1.,pink)));
  `};function Ge(i,t="cream"){const e=new We({color:i,roughness:1});return e.customProgramCacheKey=()=>t,e.onBeforeCompile=n=>{const r=`varying vec3 vCoat; varying vec2 vUvCoat;
`;n.vertexShader=r+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCoat=position; vUvCoat=uv;`),n.fragmentShader=r+G1+n.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 p=vCoat;
 ${t==="bearFace"||t==="puppy"?bh.teddy:""}
 ${bh[t]}
 float fluff=nap(p*vec3(240.,141.,180.));
 diffuseColor.rgb*=.89+.22*fluff;
 `).replace("#include <opaque_fragment>",`
 float sheen=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.45);
 outgoingLight+=vec3(.32,.25,.20)*sheen*(.5+fluff);
 outgoingLight*=.93+.12*fluff;
 #include <opaque_fragment>`)},e}function tn(i,t,e,n,r=!1){const s=i.geometry,o=s.index,{position:a,normal:c,uv:l}=s.attributes,h=new P,u=new P,d=new P,f=new Float32Array(o.count/3);let x=0,g=781;function m(){return g=g*16807%2147483647,g/2147483647}for(let it=0;it<f.length;it++)h.fromBufferAttribute(a,o.getX(3*it)),u.fromBufferAttribute(a,o.getX(3*it+1)),d.fromBufferAttribute(a,o.getX(3*it+2)),x+=u.sub(h).cross(d.sub(h)).length(),f[it]=x;const p=n?3:2,y=p*2+1,v=new Float32Array(t*y*3),E=new Float32Array(v.length),C=new Float32Array(t*y*2),M=new Uint32Array(t*(y-2)*3),R=new P,D=new P,w=new P,b=new P,L=new P,O=new P,z=new P,X=new P;let V=0,q=0;for(let it=0;it<t;it++){const at=m()*x;let yt=0,Gt=f.length-1;for(;yt<Gt;){const et=yt+Gt>>1;f[et]<at?yt=et+1:Gt=et}const Yt=Math.sqrt(m()),Qt=m(),ne=[1-Yt,Yt*(1-Qt),Yt*Qt];R.setScalar(0),D.setScalar(0);let Y=0,J=0;for(let et=0;et<3;et++){const $=o.getX(yt*3+et),gt=ne[et];R.addScaledVector(h.fromBufferAttribute(a,$),gt),D.addScaledVector(h.fromBufferAttribute(c,$),gt),Y+=l.getX($)*gt,J+=l.getY($)*gt}D.normalize();const{x:xt,y:At,z:St}=R;w.set(D.z,0,-D.x).normalize(),b.crossVectors(D,w);const Wt=Math.sin(24*xt+7*Math.sin(9*At))+Math.cos(21*St+15*At),se=n?Wt*2.7+m()*.82:Math.atan2(xt*1.8,-.9-At)+.16*Wt+.32*(m()-.5);L.copy(w).multiplyScalar(Math.sin(se)).addScaledVector(b,Math.cos(se)),O.crossVectors(L,D);const It=r&&St>.55&&(Math.hypot(Math.abs(xt)-.38,At-(n?.1:-.14))<(n?.144:.31)||(n?Math.hypot(xt*1.69,(At+.3)*2.16)<1.02:Math.abs(xt)<.27&&At<-.1)),K=e*(.61+.68*m())*(It?.23:1),A=e*(n?.15:.086)*(.65+.62*m()),Q=(m()-.5)*.6,rt=V;for(let et=0;et<=p;et++){const $=et/p,gt=n?Math.sin($*2.33):$;z.copy(R).addScaledVector(D,K*((n?.65:.45)*Math.sin($*1.9)-.1)).addScaledVector(L,K*gt).addScaledVector(O,K*(Q*$*$+(n?.49*$*$:0))),X.copy(D).addScaledVector(L,n?.32*($-.36):.07).addScaledVector(O,Q*.41).normalize();for(let lt=-1;lt<=1&&(h.copy(z).addScaledVector(O,lt*A*(1-$)).toArray(v,V*3),X.toArray(E,V*3),C[V*2]=Y,C[V*2+1]=J,V++,et!==p);lt+=2);}for(let et=rt;et<V-2;et++){const $=(et-rt)%2;M[q++]=et+$,M[q++]=et+1-$,M[q++]=et+2}}const Z=new Pe;Z.setAttribute("position",new Oe(v,3)),Z.setAttribute("normal",new Oe(E,3)),Z.setAttribute("uv",new Oe(C,2)),Z.setIndex(new Oe(M,1));const H=new Re(Z,i.material);H.name="plush-pile",H.receiveShadow=!0,i.add(H)}function H1(){const t=new Uint8Array(262144);for(let n=0;n<256*256;n++){const r=n%256*Math.PI/8,s=Math.floor(n/256)*Math.PI/8,o=Math.cos(r+.73*Math.sin(s)*Math.sin(r*.5)),a=Math.cos(s*2+Math.sin(r*1.5)),c=184+40*o+18*a+11*Math.sin(r*5+s*3);t.set([c,c,c,255],n*4)}const e=new Co(t,256,256);return e.wrapS=e.wrapT=gr,e.generateMipmaps=!0,e.minFilter=Jf,e.magFilter=Qe,e.needsUpdate=!0,e}const W1=H1();function Ai(i,t,e,n=!1){const r=W1.clone();return r.repeat.set(t/16,e/16),r.needsUpdate=!0,new Ud({color:new Bt(i).multiplyScalar(1.31),map:r,bumpMap:r,bumpScale:n?8e-4:.0028,roughness:n?.45:.88,sheen:n?.65:.4,sheenColor:16772066,sheenRoughness:.68})}function Mo(i,t,e,n,r){const s=new Mr(new Yn(1,8,5),new We({color:r}),n),o=new Ce;for(let a=0;a<n;a++){const c=Math.PI*2*a/n;o.position.set(Math.sin(c)*e,t,.89*e*Math.cos(c)),o.rotation.y=Math.atan2(.89*Math.sin(c),Math.cos(c)),o.scale.set(e*2.05/n,.0045,.0055),o.updateMatrix(),s.setMatrixAt(a,o.matrix)}i.add(s)}function Do(i){const t=new We({color:i,roughness:.26});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 reflected=reflect(-normalize(vViewPosition),normal);
 float lightbox=pow(max(0.,dot(reflected,normalize(vec3(-.47,.67,.62)))),14.);
 float horizon=smoothstep(-.35,.66,reflected.y);
 outgoingLight+=vec3(.13,.15,.19)*horizon*.29+vec3(.28,.25,.22)*lightbox;
 #include <opaque_fragment>`)},t}const X1=Ai(16745630,48,24,!0);function Nu(i,t,e,n,r){const s=ie(i,t,e,n);s.scale.setScalar(r);for(const o of[-1,1]){const a=Ft(s,X1,o*.121,0,0,.119,.12,.063),c=a.geometry=a.geometry.clone(),l=c.attributes.position;for(let h=0;h<l.count;h++){const u=l.getX(h)*o,d=l.getY(h);l.setY(h,d*(.85+.57*u)),l.setZ(h,l.getZ(h)-.33*Math.exp(-d*d*24)*(1-u))}c.computeVertexNormals()}return Ft(s,16753333,0,0,.026,.052,.061,.054),s}function yo(i,t,e,n,r){const s=ze(i,new _s(e,n,10,64),r,0,t,0);return s.rotation.x=Math.PI/2,s.scale.y=.89,s}function Fu(i,t){const e=t?16755640:8372986,n=Ai(e,144,56),r=t?15632283:5283033,s=ds(i,Ai(e,160,78),[[0,.363],[.494,.362],[.557,.409],[.561,.525],[.55,.805],[.501,1.027],[.398,1.185],[0,1.215]]);s.scale.z=.89;const o=s.geometry,a=o.attributes.position,c=[];for(let h=0;h<a.count;h++){const u=a.getY(h),d=Math.atan2(a.getX(h),a.getZ(h)),f=Math.sin(10*d+5*u)+.42*Math.cos(16*d-4*u),x=1+.019*f*Math.exp(-Math.pow((u-.62)*5,2));a.setX(h,a.getX(h)*x),a.setZ(h,a.getZ(h)*x);const g=1-.42*qt.smoothstep(u,.78,1.07)-.23*Math.pow(Math.abs(Math.sin(d)),8)+.038*f;c.push(g,g,g)}o.setAttribute("color",new Kt(c,3)),o.computeVertexNormals(),s.material.vertexColors=!0,Mo(i,.403,.56,70,t?16768741:12378879),yo(i,.425,.55,.012,r),yo(i,.377,.536,.016,n);const l=Ft(i,n,0,1.01,-.386,.552,.319,.258);l.rotation.x=.37,ai(i,n,.095,[-.222,1.095,-.504],[-.449,1.157,-.263],[-.473,1.139,.071],[-.292,1.074,.365],[0,1,.468],[.292,1.074,.365],[.473,1.139,.071],[.449,1.157,-.263],[.222,1.095,-.504]);for(const h of[-1,1])ai(i,r,.011,[0,.922,.502],[h*.263,.983,.421],[h*.47,1.057,.191]);if(t){Nu(i,0,.965,.546,.83),Ft(i,16775149,0,.687,.494,.139,.102,.024);for(const h of[-1,1])Ft(i,16775149,h*.088,.78,.493,.033,.067,.018).rotation.z=-h*.42,Ft(i,10772569,h*.054,.691,.517,.012);Ft(i,16746901,0,.67,.52,.014,.01,.006)}else for(const h of[-1,1])ai(i,12444156,.016,[h*.12,.986,.532],[h*.14,.88,.511],[h*.151,.762,.505]),Ft(i,3701688,h*.151,.747,.508,.021,.038,.021);return{cloth:Ai(e,64,36),trim:r}}function Ou(i,t,e,n,r){Ft(i,t,0,-.146,0,.208,.254,.217),yo(i,-.307,.158,.035,t),yo(i,-.284,.175,.009,e);const s=ie(i,0,-.438,.03);if(Mo(i,-.311,.193,30,r?16768741:12378879),tn(Ft(s,n,0,0,0,.175,.192,.182),2550,.135,!r),r){Ft(s,16752040,0,-.021,-.175,.073,.056,.018);for(const o of[-1,0,1])Ft(s,16756154,o*.083,-.084+.042*Math.abs(o),-.147,.031,.035,.024)}return s}function Jc(i,t,e,n,r,s,o){const a=Ft(i,t,0,0,0,e,n,r),c=a.geometry=a.geometry.clone(),l=c.attributes.position;for(let h=0;h<l.count;h++){const u=l.getY(h),d=1-s*u,f=Math.max(0,-u),x=u*(1.055-.055*u*u)+f**4*o;l.setXYZ(h,l.getX(h)*d,x,l.getZ(h)*d)}return c.computeVertexNormals(),a}const Hr=new hi({color:16776698}),q1=Do(1510931);function zu(i,t,e,n){const r=ie(i);return r.position.copy(t.position),r.rotation.copy(t.rotation),ai(r,3350304,.019,[-e,-.018,n*.68],[0,.032,n],[e,-.018,n*.68]),r}function Bu(i,t,e,n,r,s=1){const o=ie(i,e*t,n,r);o.rotation.y=t*.31,Ft(o,q1,0,0,0,.072*s,.074*s,.061*s),Ft(o,Hr,-.023*s,.026*s,.054*s,.009*s);const a=zu(i,o,.095*s,.054*s);return{eye:o,lid:a}}function Y1(i,t){const e=ie(i,t.spawn[0],0,t.spawn[1]);e.name=t.id,e.scale.setScalar(t.scale);const n=ie(e),r=ie(n,0,t.headHeight,.02),s=t.fur(),o=t.dress(n,s),a=t.tail(n,s);t.face(r,s);const c=[],l=[],h=[],u=[],d=[],f=[];for(const g of[-1,1]){const m=ie(n,g*.246,.482,0);c.push(m),tn(Ft(m,s,0,-.216,.027,.219,.269,.246),3050,.114,t.curly),t.foot(m);const p=ie(n,g*.456,1.03,0);l.push(p),h.push(o(p)),u.push(t.ear(r,g,s));const{eye:y,lid:v}=t.eye(r,g);d.push(y),f.push(v)}const x=[];return e.traverse(g=>{g.name==="plush-pile"&&x.push(g)}),{spec:t,root:e,body:n,head:r,legs:c,arms:l,ears:u,eyes:d,lids:f,paws:h,tail:a,pile:x}}const Sh=12879440,$1={id:"bear",name:"小熊",portrait:`<g fill="#bd7d43"><circle cx="7.8" cy="10" r="6.6"/><circle cx="32.2" cy="10" r="6.6"/></g>
  <g fill="#854727"><circle cx="8" cy="10" r="4"/><circle cx="32" cy="10" r="4"/></g>
  <ellipse cx="20" cy="21" rx="17.6" ry="15.7" fill="#c98a51"/>
  <ellipse cx="20" cy="26" rx="9.6" ry="6.5" fill="#fff5ee"/>
  <g fill="#311e1b"><circle cx="13" cy="20" r="1.8"/><circle cx="27" cy="20" r="1.8"/><ellipse cx="20" cy="23.5" rx="2.7" ry="1.9"/></g>
  <path stroke="#42251f" stroke-width=".9" d="M20 24v5"/>`,spawn:[-2.06,0],scale:1,headHeight:1.856,look:.072,earAngle:.05,curly:!0,fur:()=>Ge(Sh,"teddy"),face(i){tn(Jc(i,Ge(Sh,"bearFace"),.927,.79,.77,.071,.158),42500,.071,!0,!0),tn(Ft(i,Ge(Uu),0,-.235,.7,.518,.34,.198),5600,.034,!1),Ft(i,Do(4596769),0,-.069,.875,.127,.078,.061),ai(i,5321001,.006,[0,-.114,.887],[0,-.195,.898],[0,-.26,.898],[0,-.318,.894])},eye:(i,t)=>Bu(i,t,.359,.078,.708),ear(i,t,e){const n=ie(i,t*.746,.405,-.042);return tn(Ft(n,e,0,.062,0,.293,.282,.16),4100,.116,!0),Ft(n,Ge(9327662,"teddy"),0,.069,.067,.195,.19,.108),n},tail(i,t){const e=ie(i,0,.552,-.404);return Ft(e,t,0,0,-.092,.159),e},dress(i,t){const{cloth:e,trim:n}=Fu(i,!1);return r=>Ou(r,e,n,t,!1)},foot(i){Ft(i,9656623,0,-.46,.027,.125,.038,.134)}},Z1=Do(1510931),ga=11904686;function ku(i,t){return .032-.48*i*i-.56*t*t-.02*t}function _a(i,t,e,n){const r=new Ro(e.map(([u,d])=>new P(t*u,d,ku(u,d)+.009))),s=18,o=8,a=new vs(r,s,n,o),c=a.attributes.position,l=new P,h=new P;for(let u=0;u<=s;u++){const d=u/s;r.getPointAt(d,l);for(let f=0;f<=o;f++){const x=u*(o+1)+f;h.fromBufferAttribute(c,x).lerp(l,d*d),c.setXYZ(x,h.x,h.y,h.z)}}a.computeVertexNormals(),ze(i,a,3217697)}const j1={id:"cat",name:"小貓",portrait:`<path fill="#afa0ab" d="M3 20Q-1 -4 13 10Q20 8 27 10Q41 -4 37 20Q41 37 20 37Q-1 37 3 20"/>
  <path fill="#fc9ba8" d="M5 16L4 8L11 12ZM35 16L36 8L29 12Z"/>
  <path fill="#fff8ef" d="M4 28Q15 25 20 14Q25 25 36 28Q33 36 20 36Q7 36 4 28"/>
  <path stroke="#877783" stroke-width="2" d="M15 10l1 5m4-6v3m5-2-1 5"/>
  <g fill="#2d2025"><circle cx="12.5" cy="22" r="3.5"/><circle cx="27.5" cy="22" r="3.5"/></g>
  <g fill="white"><circle cx="11.5" cy="21" r="1"/><circle cx="26.5" cy="21" r="1"/></g>
  <path stroke="#923844" fill="none" d="M17 28q1 1 3-1q2 2 3 1"/>
  <path fill="#fa738b" d="M18 25Q20 23 22 25L20 27Z M29 10Q19 0 21 11Q21 14 29 10Q36 19 36 10Q36 7 29 10"/>
  <circle cx="29" cy="10" r="2" fill="#ffa5b4"/>`,spawn:[0,0],scale:.94,headHeight:1.863,look:-.072,earAngle:-.52,sitOffset:.255,blinkThreshold:.32,curly:!1,fur:()=>Ge(16775669,"cream"),face(i,t){tn(Jc(i,Ge(ga,"kitten"),.927,.754,.77,.165,.058),32500,.066,!1,!0),Nu(i,.604,.579,.453,1.22).rotation.set(-.28,.42,-.46),Ft(i,9903662,0,-.331,.726,.107,.087,.041),Ft(i,16743302,0,-.381,.749,.064,.039,.014);for(const o of[-1,1]){const a=Ft(i,t,o*.116,-.234,.683,.157,.094,.121);a.rotation.z=o*.11,ai(i,10109001,.0065,[0,-.269,.787],[o*.061,-.31,.757],[o*.12,-.32,.738],[o*.178,-.303,.732])}const n=Ft(i,16408951,0,-.211,.801,.064,.035,.034),r=n.geometry=n.geometry.clone(),s=r.attributes.position;for(let o=0;o<s.count;o++)s.setX(o,s.getX(o)*(1+.3*s.getY(o)));r.computeVertexNormals(),Ft(i,Hr,-.017,-.2,.831,.012,.006,.004),ai(i,12341856,.006,[0,-.225,.801],[0,-.245,.792],[0,-.271,.785])},eye(i,t){const e=ie(i,t*.345,-.103,.701);e.rotation.y=.31*t,Ft(e,3217697,0,0,0,.185,.171,.068),Ft(e,16775924,0,-.018,.009,.178,.159,.067),Ft(e,15638558,-t*.017,-.007,.037,.144,.154,.067),Ft(e,Z1,-t*.017,.012,.056,.137,.14,.058),Ft(e,Hr,-.051,.081,.111,.027),Ft(e,Hr,.047,.036,.115,.014);for(const r of e.children){const s=r,o=s.geometry=s.geometry.clone(),a=o.attributes.position;for(let c=0;c<a.count;c++){const l=a.getY(c);s.material!==Hr&&l<-.48&&a.setY(c,l+.49*(l+.48)**2)}o.computeVertexNormals();for(let c=0;c<a.count;c++){const l=s.position.x+a.getX(c)*s.scale.x,h=s.position.y+a.getY(c)*s.scale.y,u=s.position.z+a.getZ(c)*s.scale.z;a.setZ(c,(ku(l,h)+u*.135-s.position.z)/s.scale.z)}}_a(e,t,[[.099,.126],[.157,.095],[.203,.103],[.247,.149]],.014),_a(e,t,[[.144,.097],[.18,.12],[.198,.146]],.009);const n=zu(i,e,.156,.033);return _a(n,t,[[.104,.005],[.155,-.013],[.193,-.009],[.217,.016]],.012),{eye:e,lid:n}},ear(i,t){const e=ie(i,t*.675,.39,-.042),n=ds(e,Ge(ga),[[0,-.22],[.295,-.144],[.333,.065],[.243,.302],[.077,.525],[.032,.566],[0,.57]]);n.scale.z=.602,tn(n,3e3,.031,!1);const r=ds(e,Ge(16748956),[[0,-.073],[.224,.008],[.213,.176],[.128,.335],[.036,.46],[0,.466]]);return r.position.z=.109,r.scale.z=.537,r.rotation.x=-.067,e.rotation.y=t*.29,e.scale.x=1.07,e},tail(i){const t=ie(i,0,.552,-.404),e=new Ro([new P,new P(.27,.056,-.332),new P(.685,.231,-.512),new P(.887,.493,-.453)]),n=new vs(e,48,.145,20);return tn(ze(t,n,Ge(ga,"tail")),4200,.046,!1),Ft(t,Ge(9666956),.887,.493,-.453,.146),t},dress(i,t){const{cloth:e,trim:n}=Fu(i,!0);return r=>Ou(r,e,n,t,!0)},foot(i){Ft(i,16754355,0,-.46,.027,.082,.038,.079);for(const t of[-1,0,1])Ft(i,16757179,t*.084,-.433,.146-.03*Math.abs(t),.035,.03,.04)},animate({tail:i,ears:t},{time:e,step:n,pet:r,air:s}){i.rotation.y=-.25+.36*Math.sin(e*2.4)+.09*n,i.rotation.z=.25*r+.1*Math.cos(e*3.2)+.19*s,t.forEach((o,a)=>o.rotation.z+=.026*Math.sin(e*3+a))}},Eh=11696709,wh=16768822,J1=10249013,Th=16771979;function K1(i,t){const e=ie(i,.53*t,.433,.038),n=Ft(e,Ge(J1,"teddy"),0,0,0,.182,.494,.342),r=n.geometry=n.geometry.clone(),s=r.attributes.position;for(let a=0;a<s.count;a++){const c=s.getX(a),l=s.getY(a),h=s.getZ(a),u=(1-l)*.5,d=.08+.31*Math.sin(2.29*u)+.012*h;s.setXYZ(a,c*(.82+.34*u)+t*d/.182,l-.935,h*(.83+.27*u)+.14*u)}r.computeVertexNormals(),tn(n,6700,.137,!0);const o=Ft(e,Ge(14724196),t*.219,-.483,.265,.087,.412,.105);return o.rotation.z=t*.315,o.rotation.x=-.1,tn(o,1300,.045,!1),e.rotation.y=-t*.18,e}function va(i,t,e,n,r,s=.89){const o=ze(i,new _s(e,n,10,64),r,0,t,0);o.rotation.x=Math.PI/2,o.scale.y=s}const Q1={id:"dog",name:"小狗",spawn:[2.1,0],scale:.98,portrait:`<path fill="#ffda36" d="M7 39Q7 27 20 27Q33 27 33 39Z"/>
  <path fill="#8f542d" d="M12 8C3 4-3 26 4 29Q9 32 11 22ZM28 8C37 4 43 26 36 29Q31 32 29 22Z"/>
  <path fill="#e8b567" d="M10 12Q0 35 8 28ZM30 12Q40 35 32 28Z"/>
  <ellipse cx="20" cy="19.6" rx="14.35" ry="14.75" fill="#b77941"/>
  <ellipse cx="20" cy="25" rx="7.9" ry="7.4" fill="#fff5ee"/>
  <g fill="#261d1e"><circle cx="14" cy="19" r="1.85"/><circle cx="26" cy="19" r="1.85"/><ellipse cx="20" cy="22.5" rx="2.8" ry="1.85"/></g>
  <path stroke="#492e21" d="M20 24v6"/><g fill="white"><circle cx="13.5" cy="18.3" r=".55"/><circle cx="25.5" cy="18.3" r=".55"/></g>`,headHeight:1.84,look:-.096,earAngle:.032,curly:!0,blinkThreshold:.19,fur:()=>Ge(Eh,"teddy"),face(i){const t=Jc(i,Ge(Eh,"puppy"),.827,.763,.733,.058,.087);tn(t,40300,.096,!0,!0);const e=Ft(i,Ge(Uu),0,-.25,.657,.423,.362,.244),n=e.geometry=e.geometry.clone(),r=n.attributes.position;for(let c=0;c<r.count;c++){const l=r.getX(c),h=r.getY(c),u=r.getZ(c),d=Math.exp(-l*l*175)*Math.max(0,-h);r.setXYZ(c,l*(1-.1*h),h+.09*d,u-.035*d)}n.computeVertexNormals(),tn(e,8600,.048,!1);const s=Ft(i,Do(1643802),0,-.092,.89,.129,.083,.067),o=s.geometry=s.geometry.clone(),a=o.attributes.position;for(let c=0;c<a.count;c++)a.setX(c,a.getX(c)*(1+.26*a.getY(c)));o.computeVertexNormals(),ai(i,4795169,.01,[0,-.147,.895],[0,-.248,.914],[0,-.37,.896],[0,-.47,.856],[0,-.516,.818])},eye:(i,t)=>Bu(i,t,.337,.029,.681,1.058),ear:K1,tail(i,t){const e=ie(i,0,.463,-.405),n=Ft(e,t,0,.099,-.21,.144,.162,.252);return n.rotation.x=.53,tn(n,2300,.157,!0),e},foot(i){Ft(i,Ge(9724477),0,-.46,.027,.118,.038,.127)},dress(i,t){const e=Ai(wh,164,86),n=Ai(16763683,126,22),r=ds(i,e,[[0,.327],[.5,.321],[.591,.338],[.603,.393],[.569,.54],[.547,.8],[.531,1.018],[.434,1.153],[.351,1.213],[0,1.223]]);r.scale.z=.89;const s=r.geometry.attributes.position;for(let a=0;a<s.count;a++){const c=s.getY(a),l=s.getX(a),h=s.getZ(a),u=Math.atan2(l,h),d=(Math.cos(11*u+c*4)+.35*Math.cos(18*u-c*6))*.021*Math.sin((c-.32)*3.48);s.setXYZ(a,l*(1+d),c,h*(1+d))}r.geometry.computeVertexNormals(),va(i,.362,.588,.016,n),va(i,1.09,.443,.062,n,.98),Mo(i,.393,.606,78,Th);const o=Ai(wh,62,42);return a=>{const c=ds(a,o,[[0,.104],[.139,.066],[.21,-.05],[.226,-.161],[.225,-.225],[.211,-.257],[.17,-.264],[.095,-.26],[0,-.26]].reverse());c.scale.z=.99,va(a,-.244,.216,.012,n,1),Mo(a,-.202,.231,32,Th);const l=ie(a,0,-.416,.032);return tn(Ft(l,t,0,0,0,.183,.229,.188),3200,.126,!0),l}},animate({ears:i,tail:t,head:e},{time:n,phase:r,stride:s,pet:o,air:a,wave:c,step:l,pressure:h}){const u=Math.sin(r*2-.9)*s*.061+h*.63+a*.19;i.forEach((d,f)=>{const x=f*2-1;d.rotation.z=x*(.04+u+.047*o+.025*Math.cos(n*2.6+f))+.037*l,d.rotation.x+=.093*s*Math.cos(r-.55)+.035*Math.sin(n*2.7)}),e.rotation.z+=.079*Math.sin(n*1.25)*Math.max(0,1-s),t.rotation.y=(.44+.23*Math.cos(n*1.3)+.3*o+.22*c)*Math.sin(n*6+r),t.rotation.x=.122*l+.24*o}},Ui=[$1,j1,Q1],Ma=Ui.map(i=>i.id);if(Ma.some(i=>!i)||new Set(Ma).size!==Ma.length)throw new Error("角色 ID 必須唯一且不可空白");const Vu={florist:{wall:10278333,light:12379598,joint:6589824,trim:2457208,sash:2249549,stripe:15367576,roof:4491394,ridge:2841952,motif:"flower",roofline:"greenhouse"},bakery:{wall:14850648,light:15970674,joint:11297596,trim:2643063,sash:2703447,stripe:3369110,roof:3232889,ridge:2309984,motif:"bread",roofline:"tower"},books:{wall:16042350,light:16309140,joint:12881222,trim:9518391,sash:6371882,stripe:13456711,roof:11356472,ridge:7813938,motif:"book",roofline:"gable"},honey:{wall:16768139,light:16771250,joint:13739106,trim:9192753,sash:7683116,stripe:16167462,roof:13198914,ridge:8930613,motif:"bee",roofline:"crown"},cafe:{wall:10795912,light:12373665,joint:7965035,trim:2119757,sash:2243637,stripe:4561529,roof:3362129,ridge:2242620,motif:"coffee",roofline:"mansard"},gifts:{wall:9090767,light:11063008,joint:6719904,trim:4348288,sash:2900837,stripe:14113621,roof:5404821,ridge:3689833,motif:"gift",roofline:"terrace"}},Ke=8.3,Kc="#327d6552",oo=i=>"#"+i.toString(16).padStart(6,"0");function ys(i,t,e,n=1){return`<g transform="translate(${i*Ke} ${t*Ke}) scale(${n})">${e}</g>`}function t_(i,t){const e=Lu(i,t),n=e?"#d58387":"#408b69",r=e?"#ffb5ba":"#68bc73",s=e?"#ffe0c9":"#a5da77";return ys(i,t,`<ellipse cy="4" rx="15" ry="6" fill="${Kc}"/>
    <path stroke="#96623b" stroke-width="5" stroke-linecap="round" d="M0 2v-14"/>
    <path fill="${n}" d="M-6-5q-13 0-9-13q1-5 5-6q1-10 12-9q11 0 10 12q6 1 4 10q-2 8-14 6Z"/>
    <path fill="${r}" d="M-6-9q-12-1-9-11q2-5 6-6q2-10 12-9q10 1 9 11q6 3 2 10q-6 7-20 5Z"/>
    <path fill="${s}" d="M-11-22q3-2 4-6q5-9 12-3q1 4-5 4q-3 0-5 5t-6 0"/>
    <circle cx="7" cy="-16" r="2" fill="${s}"/>`,.93+.16*Math.sin(i))}function e_(i){const t=Vu[i.style],e=i.floors===2?8:0;return ys(i.x,i.z,`<ellipse cy="6" rx="24" ry="7" fill="${Kc}"/>
    <rect x="-19" y="${-20-e}" width="38" height="${28+e}" rx="3" fill="#bb9261"/>
    <rect x="-19" y="${-21-e}" width="38" height="${26+e}" rx="3" fill="${oo(t.light)}"/>
    <path fill="#b97151" d="M9 ${-23-e}v-10h6v12"/>
    <g transform="translate(0 ${-e})"><path fill="#965f46" d="M-23-14l7-14h32l7 14v3h-46Z"/>
    <path fill="${oo(t.roof)}" d="M-23-15l7-14h32l7 14Z"/>
    <path stroke="#ffffff66" stroke-width="2" d="M-15-28h30M-13-26l-3 10M-5-26l-1 10M4-26l1 10M13-26l3 10"/></g>
    ${e?'<path stroke="#7eb5b4" stroke-width="5" stroke-dasharray="6 3" d="M-13-14h28"/>':""}
    <path fill="#955839" d="M7 5V-5Q11-10 15-5V5Z"/><path fill="#69b0b2" d="M-15-5h7v7h-7ZM-6-5h7v7h-7Z"/>
    <path stroke="#ffeac5" stroke-width="5" d="M-16-7h19"/><path stroke="${oo(t.stripe)}" stroke-dasharray="4 3" stroke-width="5" d="M-16-7h19"/>`)}function n_(i){return ys(i.x,i.z,`<ellipse cx="3" cy="3" rx="17" ry="5" fill="#ce975c63"/>
  <path stroke="#a8744d" d="M0 3v-20" stroke-width="3"/>
  <path fill="#fffdf0" d="M-23-11Q0-42 23-11Q18-5 12-10Q7-5 0-10Q-6-5-12-10Q-18-5-23-11"/>
  <path fill="${oo(i.color)}" d="M-23-11Q-11-26 0-27Q-8-24-12-10Q-18-5-23-11M-6-9Q-4-23 0-27Q6-23 7-8Q0-7-6-9M0-27Q11-26 23-11Q18-5 12-10Q8-24 0-27"/>
  <circle cy="-27" r="2.5" fill="#dc8348"/>`)}function i_(){return ys(_o.x,_o.z,`<ellipse cy="6" rx="26" ry="7" fill="${Kc}"/>
  <path fill="#fff4d9" stroke="#cf8b57" stroke-width="2" d="M-17 4l5-36h24l5 36Z"/>
  <path fill="#ff8159" d="M-20-31Q-11-47 0-51Q11-47 20-31Z"/>
  <path fill="#9c5942" d="M-6 4V-6a6 6 0 0 1 12 0V4"/>
  <g transform="translate(0 -28) rotate(32)" stroke="#8e593d" stroke-width="2" stroke-linejoin="round" fill="#fff5cd">
  ${[0,90,180,270].map(i=>`<path transform="rotate(${i})" d="M0 0V-35H9L7-11H0M0-28H8M0-20H8"/>`).join("")}
  <circle r="5" fill="#ffc755"/></g>`)}function r_(){let i="";for(let t=0;t<185;t++){const e=t*2.39996,n=Math.sqrt((t+.5)/185)*23,r=Math.cos(e)*n,s=Math.sin(e)*n;s<-15||s>5&&r>0&&s<20||Math.hypot(r+13,s-8)<6||(i+=ys(r,s,t%4?'<path fill="none" d="M-3 0l-2-3m5 3v-5m3 5 2-3" stroke="#6ea85e" stroke-linecap="round" stroke-width="1.8" opacity=".57"/>':`<path fill="${t%3?"#ffffea":"#ffb8a7"}" d="M0-2C-4-9-9 0-3 0C-9 5 0 8 0 3C5 9 9 0 3 0C9-6 0-8 0-2"/><circle r="2.2" fill="#ffb93c"/>`,.7+.27*Math.cos(t)))}return i}function s_(){return`<g fill="none" stroke-linecap="round" stroke="#ecfffb" stroke-width="3" opacity=".86">
    <path d="M-280-115q8-10 16 0q8-10 16 0M-316-86q7-9 14 0q7-9 14 0M229-140q7-9 14 0q7-9 14 0"/>
    <path d="M-246 175h30m-45-11h16M257 136h29m-7 8h18M-170-199h36M170-205h27"/>
  </g>
  <g transform="translate(-307 40)">
    <ellipse rx="55" ry="13" fill="#d6fff3"/><ellipse rx="49" ry="11" fill="#eed49a"/>
    <path fill="#7fbe74" d="M-46 0C-40-26 35-37 46 0Q0 13-46 0"/>
    <path fill="#fff7dd" d="M-16-10l7-53h18l7 53Z"/><path fill="#ed7556" d="M-12-42l2-15h20l2 15Z"/>
    <rect x="-11" y="-78" width="22" height="18" fill="#ffdf6e" stroke="#497574" stroke-width="4"/>
    <path fill="#ec7057" d="M-17-78L0-94l17 16Z"/><path stroke="#497574" stroke-width="5" d="M-16-60h32m-16 40v-10"/>
    <path stroke="#f7ffff" fill="none" stroke-linecap="round" stroke-width="3" d="M-32 21h24m16-1h15"/>
  </g>
  <g transform="translate(300 21) rotate(6)">
    <ellipse rx="48" ry="9" fill="#c8f5e8"/>
    <path stroke="#855e4b" stroke-width="4" d="M-3-5v-65"/>
    <path fill="#fff9e8" d="M-8-62Q-21-44-35-18h27ZM1-55Q25-34 30-17H1Z"/>
    <path fill="#ef7e59" d="M-2-71l22 6-22 7ZM-37-12h75L24 2h-47Z"/>
    <path stroke="white" stroke-width="3" d="M-30-7h59"/>
  </g>`}function o_(){const i=Te*Ke,t=Vn.x*Ke,e=Vn.z*Ke;return`<defs>
    <linearGradient id="lawn" x2="0" y2="1"><stop stop-color="#bde486"/><stop offset="1" stop-color="#9ed574"/></linearGradient>
    <linearGradient id="sandy" x2=".1" y2=".9"><stop stop-color="#ffeab3"/><stop offset="1" stop-color="#ffce83"/></linearGradient>
  </defs>
  <g class="offshore">${s_()}</g>
  <circle r="${i+21}" fill="#89e5d1" opacity=".88"/>
  <circle r="${i+12}" fill="#b4f5df"/>
  <circle r="${i+7}" fill="#f2fff2"/>
  <circle r="${i+2}" cy="4" fill="#dfa462"/>
  <circle r="${i}" fill="url(#sandy)"/>
  <polygon points="${Du.map(([n,r])=>(n*Ke).toFixed(1)+","+(r*Ke).toFixed(1)).join(" ")}" fill="url(#lawn)" stroke="#8bc16d" stroke-width="3"/>
  ${[0,1,2].map(n=>`<circle cx="${t}" cy="${e}" r="${(Vn.radius-2.3*n)*Ke}" fill="${["#8dc96f","#78b866","#a7d873"][n]}" stroke="#e3ed945c" stroke-width="3"/>`).join("")}
  ${r_()}
  <g transform="scale(${Ke})" fill="none" stroke-linecap="round">
   <path d="${_c}" stroke="#debc7d" stroke-width="1.92"/>
   <path d="${_c}" stroke="#ffdfa3" stroke-width="1.52"/>
   <path d="${vc}" stroke="#ffde9d" stroke-width="5.7"/>
   <path d="${vc}" stroke="#fff0c8" stroke-width=".48" stroke-dasharray=".48 1.08"/>
  </g>
  ${Yc.map(n_).join("")}
  ${Ii.map(([n,r])=>t_(n,r)).join("")}
  ${i_()}
  ${Ms.map(e_).join("")}
  <g fill="#f8975d" stroke-linejoin="round" stroke="#f8975d" stroke-width="2">
    <path id="starfish" d="M0-8 2-2 8-2 3 2 5 8 0 4 -5 8 -3 2 -8-2 -2-2Z" transform="translate(-117 -167) rotate(-20)"/>
    <use href="#starfish" transform="translate(206 -14)"/>
    <use href="#starfish" transform="translate(-55 21) scale(.86)"/>
  </g>`}const Gu=[[0,-146],[-132,101],[95,99],[1,28]],Ah='<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M2 5.5 8.5 3 15.5 5.5 22 3v15.5L15.5 21l-7-2.5L2 21ZM8.5 3v15.5m7 2.5V5.5"/></svg>';function a_(i){const[t,e]=Gu[i];return`<g role="button" aria-label="走到${go[i].name}" data-place="${i}" tabindex="0" transform="translate(${t} ${e})">
    <rect x="-60" y="-14" width="120" height="35" rx="17.5" fill="#85582f47"/>
    <rect class="tag" x="-60" y="-18" width="120" height="35" rx="17.5" fill="#fffbea"/>
    <text x="-7" y="6" font-size="18" font-weight="900" text-anchor="middle" fill="#603e2b">${go[i].name}</text>
    <path d="m40-5 5 5-5 5" stroke="#be8552" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </g>`}function c_(i,t,e){const n=[];return i.map(([r,s],o)=>{let a=r,c=s-35,l=1/0;for(const d of[36,56,78])for(const f of[0,-.64,.64,-1.28,1.28,-1.95,1.95,-2.5,2.5,Math.PI]){const x=r+Math.sin(f)*d,g=s-Math.cos(f)*d,m=t.some(([y,v])=>Math.abs(y-x)<84&&Math.abs(v-g)<42)||n.some(([y,v])=>Math.hypot(y-x,v-g)<49)||i.some(([y,v])=>Math.hypot(y-x,v-g)<29),p=d+Math.abs(f)*6+(m?200:0)+(Math.max(Math.abs(x),Math.abs(g))>234?350:0);p<l&&(l=p,a=x,c=g)}n.push([a,c]);const h=o===e,u=h?"#f7a12e":"#62898a";return`<g data-pin="${o}" aria-label="${Ui[o].name}${h?"（操控中）":""}" pointer-events="none">
      <path stroke="#fffaf2" stroke-width="8" d="M${r} ${s}L${a} ${c}"/>
      <path stroke="${u}" stroke-width="4" d="M${r} ${s}L${a} ${c}"/>
      <circle cx="${r}" cy="${s}" r="5.3" fill="${u}" stroke="white" stroke-width="2"/>
      <g transform="translate(${a} ${c})">
        <circle cy="3" r="23.5" fill="#6442214d"/>
        <circle r="22" fill="${u}" stroke="#fffdf0" stroke-width="3"/>
        <circle r="18.5" fill="${h?"#ffe3a2":"#fff8ec"}"/>
        <g transform="translate(-17 -17) scale(.85)">${Ui[o].portrait}</g>
      </g></g>`}).join("")}function l_(i,t){const e=document.querySelector("#map-button");e.innerHTML=Ah+"<span>地圖</span><kbd>Esc</kbd>",e.onclick=i;const n=document.createElement("dialog");n.id="island-map",n.setAttribute("aria-labelledby","map-title"),n.innerHTML=`
    <section class="chart">
      <div class="map-heading">${Ah}<div><h1 id="map-title">蜜灣島</h1><small>HONEY BAY</small></div></div>
      <button type="button" aria-label="關閉地圖" title="關閉地圖 (Esc)" id="map-close" autofocus>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/></svg>
      </button>
      <svg class="compass" viewBox="-40 -55 80 96" aria-hidden="true">
        <text y="-34" text-anchor="middle" fill="#306e70" font-size="16" font-weight="900">N</text>
        <circle r="27" fill="#f9fff570" stroke="#fffce8" stroke-width="2"/>
        <path d="M-36 0 -6-6 0-30 6-6 36 0 6 6 0 30 -6 6Z" fill="#fff9d8"/>
        <path d="M-9 1 0-31 9 1Z" fill="#e46b50"/><path d="M-9 1 0 31 9 1Z" fill="#46828a"/>
        <circle r="4" fill="#fff6db"/>
      </svg>
      <svg class="island-drawing" viewBox="-260 -260 520 520" aria-label="蜜灣島散步地圖" role="group">
        <g aria-hidden="true">${o_()}</g>
        <circle id="map-land" r="${Te*Ke}" fill="transparent"/>
        ${go.map((o,a)=>a_(a)).join("")}
        <g id="map-pins"></g>
      </svg>
    </section>
    <div class="map-hint"><svg viewBox="0 0 40 40" aria-hidden="true"></svg><span></span></div>`,document.body.append(n);const r=n.querySelector(".island-drawing");n.querySelector("#map-close").onclick=i,n.oncancel=o=>{o.preventDefault(),i()},n.onclick=o=>{o.target===n&&i()};function s(o,a){i(),t(o,a)}return r.querySelectorAll("[data-place]").forEach((o,a)=>{const{x:c,z:l,view:h}=go[a],u=()=>s(new P(c,0,l),h);o.onclick=u,o.onkeydown=d=>{(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),d.stopPropagation(),u())}}),r.querySelector("#map-land").onclick=o=>{const a=new DOMPoint(o.clientX,o.clientY).matrixTransform(r.getScreenCTM().inverse());s(new P(a.x/Ke,0,a.y/Ke))},{get open(){return n.open},close(){n.close()},show(o,a){const c=o.map(h=>[h.x*Ke,h.z*Ke]),l=Gu.map(([h,u],d)=>{const f=[0,30,-30,56,-56].find(g=>!c.some(([m,p])=>Math.abs(m-h)<68&&Math.abs(p-u-g)<26))??0,x=u+f;return r.querySelector('[data-place="'+d+'"]').setAttribute("transform","translate("+h+" "+x+")"),[h,x]});n.querySelector("#map-pins").innerHTML=c_(c,l,a),n.querySelector(".map-hint svg").innerHTML=Ui[a].portrait,n.querySelector(".map-hint span").textContent="點選地名或島上位置，讓"+Ui[a].name+"走過去",n.showModal()}}}function h_(i,t,e,n,r,s,o){const a=new Gd,c=new st,l=e.map(g=>{const m=[];return g.model.root.traverse(p=>{p instanceof Re&&p!==g.shadow&&!g.contacts.some(y=>y===p)&&!(p.parent instanceof Re)&&m.push(p)}),m});let h=-1,u=0,d,f;function x(){window.clearTimeout(u),f&&(e[f.index].pose.stuffing.held=!1),h=-1,f=void 0,d=void 0}return i.addEventListener("pointerdown",g=>{if(x(),!g.isPrimary||g.button!==0)return;c.set(g.clientX,g.clientY);const m=i.getBoundingClientRect();a.setFromCamera(new st(2*(g.clientX-m.x)/m.width-1,1-2*(g.clientY-m.y)/m.height),t);const p=a.intersectObjects(l.flat(),!1)[0],y=a.intersectObject(n,!1)[0];if(!p&&!y)return;const v=a.intersectObjects(r.filter(C=>C.visible),!0)[0];if(v&&v.distance<(p??y).distance||p&&y&&y.distance<p.distance)return;if(h=g.pointerId,!p){d=y.point;return}const E=l.findIndex(C=>C.includes(p.object));f={index:E,x:e[E].model.head.worldToLocal(p.point).x},u=window.setTimeout(()=>{if(!f)return;s(E);const C=e[E].pose.stuffing;C.held=!0,C.press(f.x)},320)}),i.addEventListener("pointermove",g=>{h===g.pointerId&&Math.hypot(g.clientX-c.x,g.clientY-c.y)>6&&x()}),i.addEventListener("pointerup",g=>{h===g.pointerId&&(d&&o(d),f&&!e[f.index].pose.stuffing.held&&s(f.index),x())}),i.addEventListener("lostpointercapture",x),i.addEventListener("pointercancel",x),window.addEventListener("blur",x),x}function Ch(i,t,e){const n=t.x-i.x,r=t.z-i.z,s=n*n+r*r;return s?e.every(({x:o,z:a,r:c})=>{const l=qt.clamp(((o-i.x)*n+(a-i.z)*r)/s,0,1);return(i.x+l*n-o)**2+(i.z+l*r-a)**2>=(c+fs)**2-1e-7}):!0}function Rh(i,t){const e=i.clone();return Zc(e,new P,t),e}function u_(i,t,e){const n=[...$c,...e.map(({x:u,z:d})=>({x:u,z:d,r:cr-fs}))],r=Rh(i,e),s=Rh(t,e);if(Ch(r,s,n))return[s];const o=[r,s];for(const{x:u,z:d,r:f}of n)for(let x=0;x<12;x++){const g=x*Math.PI/6,m=f+fs+.2,p=new P(u+m*Math.cos(g),0,d+m*Math.sin(g));p.length()<=fr&&o.push(p)}const a=o.map(()=>1/0),c=[...a],l=new Map,h=new Set([0]);for(a[0]=c[0]=0;h.size;){let u=-1;for(const f of h)(u<0||c[f]<c[u])&&(u=f);if(u===1){const f=[];for(;u!==0;)f.push(o[u]),u=l.get(u);return f.reverse()}h.delete(u);const d=o[u];for(let f=1;f<o.length;f++){const x=o[f],g=a[u]+d.distanceTo(x);g>=a[f]||!Ch(d,x,n)||(a[f]=g,c[f]=g+x.distanceTo(s),l.set(f,u),h.add(f))}}return[]}function f_(i){const t=new wi;t.visible=!1,i.add(t);const e=new Re(new Tr(.33,.39,48),new hi({color:16775391,transparent:!0,opacity:.96,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.y=.025,t.add(e);const n=document.createElement("canvas");n.width=n.height=128;const r=n.getContext("2d");r.shadowColor="#613e2a75",r.shadowBlur=7,r.shadowOffsetY=4,r.fillStyle="#fff8e6",r.beginPath(),r.moveTo(64,116),r.bezierCurveTo(57,116,17,77,17,53),r.arc(64,53,47,Math.PI,2*Math.PI),r.bezierCurveTo(111,77,71,116,64,116),r.fill(),r.shadowColor="transparent",r.fillStyle="#f6b345",r.beginPath(),r.arc(64,53,39,0,2*Math.PI),r.fill(),r.fillStyle="#663e27";for(const a of[-1,1])r.beginPath(),r.ellipse(64+a*21,48,5.5,8,a*.42,0,2*Math.PI),r.ellipse(64+a*8,37,6,8.5,a*.14,0,2*Math.PI),r.fill();r.fill(new Path2D("M46 66Q64 34 82 66C87 81 71 74 64 74S41 81 46 66"));const s=new wr(n);s.colorSpace=$e;const o=new K0(new lu({map:s,depthWrite:!1}));return o.center.set(.5,.09),t.add(o),{show(a){t.position.set(a.x,Ae(a.x,a.z),a.z),e.quaternion.setFromUnitVectors(new P(0,0,1),Mc(a.x,a.z)),t.visible=!0},hide(){t.visible=!1},update(a,c){const l=qt.clamp(c.position.distanceTo(t.position)*.037,.29,.95);o.scale.setScalar(l),o.position.y=.13+.05*Math.sin(a*5),e.scale.setScalar(.93+.085*Math.sin(a*5))}}}class d_{constructor(t){jt(this,"route",[]);jt(this,"marker");this.marker=f_(t)}get target(){return this.route.at(-1)}start(t,e,n){this.route=u_(t.pos,e,n),this.target?this.marker.show(this.target):this.cancel()}cancel(){this.route.length=0,this.marker.hide()}steer(t,e,n,r){if(this.target){if(e.lengthSq()>.001){this.cancel();return}for(this.marker.update(n,r);this.route.length;){const s=this.route[0];e.set(s.x-t.pos.x,0,s.z-t.pos.z);const o=e.length(),a=this.route.length===1;if(o>(a?.035:.16)){e.setLength(Math.min(3,o*(a?4:8)));return}if(a){t.pos.x=s.x,t.pos.z=s.z,t.velocity.setScalar(0),e.setScalar(0),this.cancel();return}this.route.shift()}}}}function p_(i){const t=new wi,e=[[.69,.73,16775920],[.73,.79,16757556],[.79,.81,16775920]];for(const[n,r,s]of e){const o=new Re(new Tr(n,r,64),new hi({color:s,transparent:!0,opacity:.92,depthWrite:!1}));o.rotation.x=-Math.PI/2,t.add(o)}return t.visible=!1,i.add(t),(n,r)=>{if(t.visible&&t.position.x===n&&t.position.z===r)return;t.visible=!0;const s=Ae(n,r);t.position.set(n,s+.022,r);for(const o of t.children){const a=o.geometry.attributes.position;for(let c=0;c<a.count;c++)a.setZ(c,Ae(n+a.getX(c),r-a.getY(c))-s);a.needsUpdate=!0}}}function Io(i){return()=>(i=i*16807%2147483647)/2147483647}const m_=Io(407),Ks=Float32Array.from({length:256*256},()=>m_()-.5);function ts(i,t){const e=Math.floor(i),n=Math.floor(t),r=i-e,s=t-n,o=r*r*(3-2*r),a=s*s*(3-2*s),c=(n&255)<<8,l=(n+1&255)<<8,h=e&255,u=e+1&255;return(Ks[c+h]*(1-o)+Ks[c+u]*o)*(1-a)+(Ks[l+h]*(1-o)+Ks[l+u]*o)*a}function Hu(i,t){return ts(i*.31,t*.31)+.57*ts(i*.94+17,t*.94)+.34*ts(i*2.3,t*2.3)}function x_(i,t){const e=document.createElement("canvas"),n=e.width=e.height=1024,r=e.getContext("2d"),s=r.createImageData(n,n),o=Io(713),a=Te*2;let c=0;for(let l=0;l<n;l++){const h=(l/n-.5)*a;for(let u=0;u<n;u++){const d=(u/n-.5)*a,f=Hu(d,h),x=(o()-.5)*13+ts(d*8,h*8)*11;s.data[c++]=107+62*f+x,s.data[c++]=161+41*f+x,s.data[c++]=83-15*f+x*.68,s.data[c++]=255}}r.putImageData(s,0,0),i.save(),i.clip(t),i.drawImage(e,-Te,-Te,a,a);for(const[l,h]of Ii){const u=i.createRadialGradient(l,h,.28,l,h,3.6);u.addColorStop(0,"#163f32b0"),u.addColorStop(.36,"#22564072"),u.addColorStop(.72,"#20614e26"),u.addColorStop(1,"#26644500"),i.fillStyle=u,i.fillRect(l-3.6,h-3.6,7.2,7.2)}i.restore()}function g_(){const i=new Pe,t=[],e=[],n=[];for(let r=0;r<6;r++){const s=r*2.4,o=Math.sin(s),a=Math.cos(s),c=.31*o,l=.31*a,h=.74+.24*Math.cos(3.9*r),u=.085;t.push(c-a*u,-.075,l+o*u,c+a*u,-.075,l-o*u,c+.39*o+.21,h,l+.48*a),e.push(o*.35,.94,a*.35,o*.35,.94,a*.35,o*.52,.85,a*.52),n.push(.44,.58,.48,.53,.65,.5,1.44,1.32,.95)}return i.setAttribute("position",new Kt(t,3)),i.setAttribute("normal",new Kt(e,3)),i.setAttribute("color",new Kt(n,3)),i}function __(i,t){const e=new Nd({side:dn,vertexColors:!0});e.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal *= faceDirection;`)};const n=Io(1741),r=46500,s=new Mr(g_(),e,r),o=new Ce,a=new Bt(5474637),c=new Bt(11388509),l=new Bt;let h=0;for(let u=0;u<r;u++){const d=(n()-.5)*52,f=(n()-.5)*52;if(!t(d,f))continue;const x=ts(d*1.61,f*1.61),g=(.06+.116*n())*(1+.76*x)*(.48+.52*qt.smoothstep(Math.hypot(d*.61,f),1.32,2.5));o.position.set(d,Ae(d,f),f),o.rotation.y=n()*Math.PI*2,o.scale.set(g*1.23,g,g*1.23),o.updateMatrix(),s.setMatrixAt(h,o.matrix);const m=qt.clamp(.32+.47*Hu(d,f)+(n()-.5)*.54,0,1);s.setColorAt(h++,l.copy(a).lerp(c,m))}s.count=h,e.depthWrite=!1,s.renderOrder=1,s.receiveShadow=!0,s.name="meadow-grass",i.add(s)}function v_(i){const t=document.createElement("canvas"),e=t.width=t.height=512,n=t.getContext("2d");n.fillStyle="#808080",n.fillRect(0,0,e,e);const r=Io(196);for(let a=0;a<32e3;a++){const c=r()*e,l=r()*e,h=r()*Math.PI+Math.sin(4*Math.PI*c/e)*.52,u=2+r()*8,d=Math.cos(h)*u,f=Math.sin(h)*u;n.strokeStyle=a%2?"#f9f9f959":"#15151552",n.lineWidth=.8+r()*1.32;const x=c<12?e:c>e-12?-e:0,g=l<12?e:l>e-12?-e:0,m=(p,y)=>{n.moveTo(p,y),n.lineTo(p+d,y+f)};n.beginPath(),m(c,l),x&&m(c+x,l),g&&m(c,l+g),x&&g&&m(c+x,l+g),n.stroke()}const s=new wr(t);s.wrapS=s.wrapT=gr,s.anisotropy=4;const o=new We({map:i,roughness:.94});return o.onBeforeCompile=a=>{a.uniforms.grassFibre={value:s},a.fragmentShader=`uniform sampler2D grassFibre;
`+a.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float grassAmount = smoothstep(.012,.085,diffuseColor.g - diffuseColor.r);
      float grain = texture2D(grassFibre,vMapUv*16.).r - .51;
      diffuseColor.rgb *= 1. + grassAmount*grain*.90;`)},o}const M_=`
#include <lights_physical_pars_fragment>
void lightPetal(const in IncidentLight light, const in vec3 p, const in vec3 n,
  const in vec3 view, const in vec3 coatN, const in PhysicalMaterial surface,
  inout ReflectedLight reflected) {
  RE_Direct_Physical(light, p, n, view, coatN, surface, reflected);
  float behind = max(0., -dot(light.direction, n));
  float towardEye = max(0., -dot(light.direction, view));
  vec3 filtered = mix(surface.diffuseColor, sqrt(surface.diffuseColor), .23);
  float through = behind * (.31 + .40 * towardEye * towardEye);
  reflected.directDiffuse += light.color * BRDF_Lambert(filtered) * through;
}
#undef RE_Direct
#define RE_Direct lightPetal
`,y_=`
  float along = vPart.z;
  float across = abs(vPart.x);
  float vein = 1. - smoothstep(.003, .022, across);
  float rib = abs(fract((along - .56 * across) * 7.) - .5);
  float detail = 1. - smoothstep(.012, .064, fwidth(along));
  float fine = (1. - smoothstep(.01, .095, rib)) * (1. - smoothstep(.10, .40, across));
  diffuseColor.rgb *= 1. + detail * (.14 * vein + .085 * fine);
`,b_=`
  float r = length(vPart.xz);
  float fibres = sin(atan(vPart.x + .0001, vPart.z) * 35. + 2. * r);
  float edge = smoothstep(.25, .97, r);
  diffuseColor.rgb *= mix(vec3(.82,.58,.51),vec3(1.08,1.05,1.04),edge);
  diffuseColor.rgb *= 1. + .047 * fibres * edge * (1. - smoothstep(.02,.11,fwidth(r)));
`;function ya(i){const t=new We({roughness:i==="leaf"?.62:.78,vertexColors:i!=="blossom"});return t.customProgramCacheKey=()=>"garden-"+i,t.onBeforeCompile=e=>{const n=`varying vec3 vPart;
`;e.vertexShader=n+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPart = position;`),e.fragmentShader=n+e.fragmentShader.replace("#include <lights_physical_pars_fragment>",M_).replace("#include <color_fragment>",`#include <color_fragment>
`+(i==="leaf"?y_:i==="blossom"?b_:""))},t}function S_(){const t=new Uint8Array(65536);for(let r=0;r<256;r++){const s=r*Math.PI*2/256;for(let o=0;o<256;o++){const a=o*Math.PI*2/256,c=a+.022*Math.sin(s+5*a)+.012*Math.sin(2*s-9*a),l=Math.sin(31*c+2.7*Math.sin(7*a+s)+.29*Math.cos(4*s)),h=Math.sin(83*c-3*Math.sin(7*s+a));t[r*256+o]=211+14*Math.sin(9*c+s)+13*h-51*Math.pow(Math.max(0,l),4)}}const e=new Co(t,256,256,Ao);e.generateMipmaps=!0,e.wrapS=e.wrapT=gr,e.magFilter=Qe,e.minFilter=ri,e.needsUpdate=!0;const n=new We({roughness:.94,bumpMap:e,bumpScale:.011});return n.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= .27 + .91 * texture2D(bumpMap, vBumpMapUv).r;`)},n}const ba=new We({roughness:.76}),E_={leaf:ya("leaf"),petal:ya("petal"),blossom:ya("blossom"),limb:S_(),brick:ba,joint:ba,stem:ba,stud:new We({roughness:.62,vertexColors:!0}),vessel:new We({roughness:.36})},w_=Math.PI*2,T_=new P(0,1,0),ye=(i=0,t=0,e=0)=>new P(i,t,e);function pe(i,t,e,n){return ye(i.x+Math.sin(t)*e,i.y+n,i.z+Math.cos(t)*e)}function bc(i,t=12){return new gs(i.map(([e,n])=>new st(e,n)),t)}function A_(){const i=bc([[.96,0],[1,.13],[1,.86],[.9,1],[.57,1],[.5,.9],[.48,.25],[0,.25]],10),t=[];for(let e=0;e<i.attributes.position.count;e++){const n=[.76,.88,1,1,1,.56,.25,.19][e%8];t.push(n,n,n)}return i.setAttribute("color",new Kt(t,3)),i}function Ph(i=!1){const t=new Pe,e=[],n=[],r=i?[.19,.36,.48,.51,.39,.09]:[.12,.35,.5,.43,.26,.024],s=r.length;for(let c=0;c<s;c++){const l=c/(s-1),h=r[c],u=i?.32*l*l:.17*Math.sin(l*Math.PI)-.1*l*l,d=i?.09:.065;if(e.push(-h,u,l,0,u+(i?-.05:.066),l,h,u,l,0,u-d,l),c!==0)for(let f=0;f<4;f++){const x=(c-1)*4+f,g=(c-1)*4+(f+1)%4;n.push(x,x+4,g,g,x+4,g+4)}}const o=(s-1)*4;n.push(0,1,2,0,2,3,o,o+2,o+1,o,o+3,o+2),t.setAttribute("position",new Kt(e,3));const a=[];for(let c=0;c<s;c++){const l=c/(s-1);for(let h=0;h<4;h++){const u=(.54+.59*Math.sqrt(l))*(h===3?.84:1);a.push(u*(.88+.34*l),u,u*(1.11-.27*l))}}return t.setAttribute("color",new Kt(a,3)),t.setIndex(n),t.computeVertexNormals(),t}function C_(){const i=new Pe,t=[],e=[],n=30;for(let r=0;r<n;r++){const s=r*w_/n,o=(1+Math.cos(s*5))/2,a=1-.4*Math.pow(1-o,2),c=.1+.15*o;for(const[l,h]of[[.01,-.21],[a*.86,c-.23],[a,c-.09],[a*.94,c],[.36,0],[0,0]])t.push(l*Math.sin(s),h,l*Math.cos(s));for(let l=0;l<5;l++){const h=r*6+l,u=(r+1)%n*6+l;e.push(h,u,h+1,u,u+1,h+1)}}return i.setAttribute("position",new Kt(t,3)),i.setIndex(e),i.computeVertexNormals(),i}const R_={stud:A_(),stem:new qn(1,1,1,8),joint:bc([[0,-.5],[.88,-.5],[1,-.39],[1,.39],[.88,.5],[0,.5]],12),limb:new qn(.73,1,1,8,1,!1,Math.PI/8),brick:new Cr(1,1,1,1,.068),leaf:Ph(),petal:Ph(!0),blossom:C_(),vessel:bc([[0,0],[.71,0],[.79,.065],[.91,.77],[1,.8],[1,.966],[.953,1],[.83,1],[.8,.85],[0,.85]],20)};class Uo{constructor(){jt(this,"groups",new Map)}add(t,e,n,r,s=r,o=r,a=new mn){let c=this.groups.get(t);c||(c=[],this.groups.set(t,c)),c.push({matrix:new re().compose(n,a,ye(r,s,o)),color:new Bt(e)})}rod(t,e,n,r,s="stem"){const o=e.clone().sub(t);this.add(s,r,t.clone().lerp(e,.5),n,o.length()+n*.16,n,new mn().setFromUnitVectors(T_,o.normalize()))}leaf(t,e,n,r,s,o,a=0,c=!1){const l=new mn().setFromEuler(new en(-n,e,a,"YXZ"));this.add(c?"petal":"leaf",o,t,s,r,r,l)}flower(t,e,n,r,s,o=16757545){const a=new mn().setFromEuler(new en(s,r,r*1.27,"YXZ"));this.add("blossom",n,t,e,e,e,a);const c=ye(0,-e*.02,0).applyQuaternion(a).add(t);this.add("stud",o,c,e*.352,e*.34,e*.352,a)}finish(t,{shadowStuds:e=!0}={}){for(const[n,r]of this.groups){const s=new Mr(R_[n],E_[n],r.length);s.name="botany-"+n,r.forEach(({matrix:o,color:a},c)=>{s.setMatrixAt(c,o),s.setColorAt(c,a)}),s.castShadow=e||n!=="stud",s.receiveShadow=!0,t.add(s)}this.groups.clear()}}const Lh=[6439989,7885635,8609096,5585713],P_=[1856323,2911568,3966542,5807178,8303438,10799454],Dh=[15241897,16625346,16765144,16772841,14842003,16236498],Sa=Math.PI*2;function On(i,t,e,n,r){i.rod(t,e,n,Lh[r%4],"limb");const s=t.clone().lerp(e,.91);i.rod(s,e,n*.82,Lh[(r+1)%4],"joint")}function Ih(i,t,e,n,r,s){const o=r?7819586:3563069,a=t.clone(),c=pe(a,e,.78*n,.21*n),l=.063*n;i.rod(a,c,l,o);for(let h=0;h<3;h++){const u=a.clone().lerp(c,.24+h*.38),d=(h===2?.33:.39)*n,f=qt.clamp((t.y-2.45)/2.5,0,1),x=()=>P_[Math.min(5,Math.floor(s()*3.45+f*1.55+h*.48))];for(const g of[-1,1]){const m=e+g*(.87+(2-h)*.23),p=pe(u,m,d,.067*n),y=x();if(r)i.rod(u,p,.032*n,o),i.leaf(u,m+.29,.32,.44*n,.18*n,s()<.5?12084338:15505583),i.flower(p,(.148+.078*s())*n,Dh[Math.floor(s()*Dh.length)],m,.24+s()*1.43,s()<.48?13128301:15702848),h===1&&i.flower(pe(p,m+.91,.16*n,.16*n),.158*n,16771047,m,.53,15297167);else{i.leaf(u,m,.12+.29*s(),d*1.6,.33*n,y,(s()-.5)*.42);const v=pe(u,m,.25*n,.115*n);i.add("joint",y,v,.142*n,.073*n,.142*n),i.add("stud",y,pe(v,0,0,.035*n),.084*n,.077*n,.084*n),i.leaf(u,m-.4*g,-.29+s()*.17,d*1.37,.33*n,x())}}}r?i.flower(c,.213*n,16763866,e,1.36,15882371):i.leaf(c,e,.24,.5*n,.35*n,9350724),i.add("stud",r?16754882:5144639,t,.097*n,.094*n,.097*n)}function L_(i){for(const[t,e]of Ii){const n=Lu(t,e),r=ie(i,t,Ae(t,e),e);r.name=n?"flowering-cherry":"jade-pine",r.userData.occluder={radius:2.93,base:1.95,trunk:.82,top:6.15},Wu(r,n,Math.abs(23+t*1993+e*883),(s,o)=>Ae(t+s,e+o)-r.position.y)}}function Wu(i,t,e,n){const r=()=>(e=e*16807%2147483647)/2147483647,s=new Uo,o=r()*Sa,a=.91+r()*.18,c=.92+.14*r(),l=ye(0,-.25,0),h=pe(l,o,.185,.99),u=pe(h,o+2.79,.39,1.04),d=pe(u,o+.3,.52,.86),f=pe(d,o+3.52,.45,1.22);On(s,l,h,.489,0),On(s,h,u,.385,2),On(s,u,d,.296,1),On(s,d,f,.223,0);const x=new mn().setFromAxisAngle(ye(0,1,0),o);for(const[m,p]of[[h,.705],[u,.59],[d,.465]]){s.add("brick",6768181,m,p,.26,p,x);const y=ye(Math.sin(o),0,Math.cos(o));for(const v of[-1,1]){const E=m.clone().addScaledVector(y,v*p*.5);s.add("stud",9069131,E,.109,.067,.109,new mn().setFromUnitVectors(ye(0,1,0),y.clone().multiplyScalar(v)))}}for(let m=0;m<7;m++){const p=o+Sa*m/7,y=pe(ye(),p,.61+r()*.3,.03);y.y=n(y.x,y.z);const v=pe(l,p,.419,.62);On(s,h,v,.208,m),On(s,v,y,.17,m+1),s.add("joint",5258288,y,.155,.142,.155),s.add("stud",7163964,y.clone().add(ye(0,.064,0)),.094,.052,.094)}const g=[{count:5,r:1.96,y:2.63},{count:4,r:1.38,y:3.56},{count:3,r:.65,y:4.39}];for(const[m,p]of g.entries()){const y=[u,d,f][m];for(let v=0;v<p.count;v++){const E=o+m*1.57+Sa*(v+r()*.23)/p.count,C=.8+.23*r(),M=pe(y,E,p.r*.48,.24+r()*.32),R=pe(ye(),E,p.r*a*(.82+.19*r()),p.y*c+r()*.415);On(s,y,M,.17-.023*m,v),On(s,M,R,.117-.012*m,v+2);const D=R.clone().add(ye(0,.026,0));s.add("brick",t?9787468:4351797,D,.465,.118,.376,new mn().setFromAxisAngle(ye(0,1,0),E));for(let w=0;w<4;w++){const b=E+w*1.58+(r()-.5)*.6,L=pe(D,b,.156,.073+w*.042);s.rod(D,L,.082,t?7944998:3698231),Ih(s,L,b,C*(.72+r()*.34),t,r)}if(m===0){const w=pe(M,E+.86,.33,.56);On(s,M,w,.089,2),Ih(s,w,E+.65,.73,t,r)}}}s.finish(i)}function D_(i,t){const e=ie(i,-.736,0,2.27);e.name=t?"cherry-bonsai":"pine-bonsai";const n=new Uo,r=8732193,s=3753031;for(const a of[-1,1])n.add("brick",r,ye(a*.677,.152,0),.153,.304,.688),n.add("brick",5582110,ye(a*.677,.061,0),.24,.116,.738),n.add("brick",s,ye(a*.486,.401,0),.21,.158,.472);for(let a=-5;a<=5;a++)n.add("brick",a%2?10967345:12151100,ye(a*.177,.305,0),.167,.107,.765);n.add("brick",2370864,ye(0,.49,0),1.4,.16,.6),n.add("brick",s,ye(0,.604,0),1.52,.115,.68),n.add("brick",5190439,ye(0,.663,0),1.354,.036,.576);for(let a=0;a<24;a++){const c=a*2.39996;n.add("joint",[13206343,9924681,6436131,7573571][a%4],ye(Math.cos(c)*(.36+a*.011),.692,.202*Math.sin(c)),.057,.047,.068)}n.finish(e);const o=ie(e,0,.7,0);o.scale.set(.269,.249,.151),Wu(o,t,t?651:938,()=>0)}const ps=2*Math.PI,ms=[3499595,5341509,7379001,9809478,4683835],ao=[16774361,16775930,16298537,15296379,15893085,16164798,16768097],I_=4814653;function Xu(i,t,e,n,r){const s=r?[3697761,6527357,9879456]:[3170113,5735489,9876553];for(let o=0;o<3;o++){const a=8-2*o;for(let c=0;c<a;c++){const l=n+o*1.13+ps*c/a;i.leaf(t,l,.22+o*.49,e*(1-o*.148),e*.45,s[o],.035,!0)}}i.add("stud",s[2],pe(t,0,0,e*.62),e*.116,e*.109,e*.116)}function bo(i,t,e,n,r,s,o){const a=pe(t,r,e*.22,e);i.rod(t,a,.019*e+.011,I_);for(let c=0;c<2;c++){const l=r+(c===1?1.33:-1.33),h=t.clone().lerp(a,.28+c*.19);i.leaf(h,l,.56,.69*e,o*.74,ms[c+1])}i.flower(a,o,n,r,s,n===ao[2]?11228190:15243809)}function qu(i,t,e,n,r,s,o){const a=pe(t,n,.1*e,e),c=pe(t,n+.97,e*.094,e*.46);i.rod(t,c,e*.047,3299388),i.rod(c,a,e*.035,3432256);for(let l=0;l<3;l++){const h=t.clone().lerp(a,.24+.18*l),u=n+2.38*l;i.leaf(h,u,.36,r*1.46,r*.53,ms[(l+2)%ms.length]),i.add("joint",4752446,h,r*.16,e*.09,r*.16)}for(let l=0;l<2;l++){const h=l?8:12;for(let u=0;u<h;u++){const d=ps*u/h+l*.29+n;i.leaf(a,d,.125+l*.59,r*(1.09-.24*l),r*(l?.343:.4),l?o:s,.06,!0)}}i.add("stud",16758053,pe(a,0,0,r*.26),r*.28,r*.372,r*.28)}function U_(i,t){if(t===0||t===5)return D_(i,t===0);const e=new Uo;for(let n=0;n<3;n++){const r=(n+t)%3,s=ye(-1.44+.67*n,.023,2.247),o=[12150334,13398080,4558469][r],a=[.475,.539,.439][r],c=s.clone().add(ye(0,a,0));e.add("vessel",o,s,.281,a,.281),e.add("joint",7880234,pe(s,0,0,.008),.202,.058,.202),e.add("joint",r===2?16762719:15242073,pe(s,0,0,a*.75),.266,.045,.266),e.add("stem",6109225,pe(c,0,0,-.03),.229,.034,.229);for(let l=0;l<7;l++)e.add("stud",7684141,pe(c,l*ps/7,.16,-.023),.042,.047,.042);if(r===0)Xu(e,c,.342,t*.4,!0);else if(r===1)qu(e,c,.63,t,.281,16743468,16760096),bo(e,pe(c,.58,.13,0),.32,16746055,.15,.85,.121);else for(let l=0;l<5;l++){const h=l*2.4;bo(e,pe(c,h,.102,0),.48-l*.036,[16748965,16773837,16737162][l%3],h,.9,.142)}}e.finish(i)}function N_(i,t,e){const n=qt.seededRandom;n(90);const r=new Map;function s(l,h){const u=Math.floor(l/12)*8+Math.floor(h/12);let d=r.get(u);return d||(d=new Uo,r.set(u,d)),d}function o(l,h){return ye(l,Ae(l,h),h)}function a(l,h){return t(l,h)&&!(Math.abs(l)<3.3&&Math.abs(h)<1.32)&&!Ms.some(u=>Math.abs(l-u.x)<2.41&&Math.abs(h-u.z)<2.13)}for(let l=0;l<4800;l++){const h=n()*ps,u=Math.sqrt(n())*26.5,d=u*Math.sin(h),f=u*Math.cos(h);if(!a(d,f))continue;const x=s(d,f),g=o(d,f),m=.127+n()*.172;e(d,f,m*1.11);for(let p=0;p<3;p++)x.leaf(g,h+p*2.21,.41+.78*n(),m*(.7+n()*.43),m*.38,ms[Math.floor(n()*ms.length)]);l%4===0&&x.add("stud",5404213,g,.062,.062,.062)}for(let l=0;l<430;l++){const h=n()*ps,u=Math.sqrt(n())*25.5,d=u*Math.sin(h),f=u*Math.cos(h);if(!a(d,f))continue;const x=ao[Math.floor(n()*ao.length)],g=.27+n()*.2;for(let m=0;m<3+n()*3;m++){const p=h+m*2.39996,y=d+Math.sin(p)*.37*Math.sqrt(m),v=f+Math.cos(p)*.37*Math.sqrt(m);!a(y,v)||Math.abs(y)<3.2&&Math.abs(v)<1.82||(e(y,v,.23),bo(s(y,v),o(y,v),g*(.68+n()*.47),m===2?16775921:x,p,.3+n()*1.04,.098+n()*.087))}}const c=[...Ii,[-3.88,.12],[3.91,.45],[-3.49,-1.94],[3.38,-2.25],[-2.55,-3.8],[2.94,-4.83]];for(const[l,[h,u]]of c.entries()){const d=s(h,u),f=l>=Ii.length;e(h,u,f?.74:1.89);for(let x=0;x<(f?5:10);x++){const g=2.4*x+l,m=f?.38:.89+n()*.46,p=h+Math.sin(g)*m,y=u+Math.cos(g)*m;if(!a(p,y))continue;const v=o(p,y);if(e(p,y,.47),Xu(d,v,(.29+n()*.31)*(f?.8:1),g,x%4===0),x%3===0){const E=(l+x)%2===0;qu(d,v,.49+n()*.24,g,f?.201:.247,E?15293239:14773649,E?16756265:16758476)}else bo(d,v,.45+n()*.19,ao[(x+l)%7],g,.6,.158)}}for(const l of r.values())l.finish(i,{shadowStuds:!1})}function F_(i){const t=qt.seededRandom,e=document.createElement("canvas");e.width=e.height=2048;const n=e.getContext("2d"),r=e.width/(2*Te);n.scale(r,r),n.translate(Te,Te),n.fillStyle="#ffe2a5",n.fillRect(-Te,-Te,Te*2,Te*2);const s=new Path2D;for(const[m,p]of Du)s.lineTo(m,p);s.closePath(),n.strokeStyle="#edc989",n.lineWidth=.36,n.stroke(s),x_(n,s),n.lineJoin=n.lineCap="round";const o=new Path2D(_c),a=new Path2D(vc);for(const[m,p]of[[1.87,"#aaad64"],[1.61,"#e9cb94"]]){n.lineWidth=m;const y=n.createRadialGradient(0,0,2.8,0,0,5.3);y.addColorStop(0,p+"00"),y.addColorStop(1,p),n.strokeStyle=y,n.stroke(o)}const c=n.createLinearGradient(0,-21,0,-17.5);c.addColorStop(0,"#ffe2a5"),c.addColorStop(1,"#ffe2a500"),n.fillStyle=c,n.fillRect(-2,-23,7,5.5),n.lineWidth=5.7,n.strokeStyle="#efcd9b",n.stroke(a),n.save();const l=new Path2D;l.roundRect(-2.78,10.22,24.56,5.56,2.78),n.clip(l);for(let m=0;m<14;m++)for(let p=-5;p<30;p++)n.fillStyle=["#ffe5bb","#f9dcb1","#ffe3b6","#f6d7a8"][Math.floor(t()*4)],n.beginPath(),n.roundRect(p*.8+.4*(m%2),10.2+m*.4,.77,.37,.05),n.fill();n.restore(),n.beginPath(),n.arc(0,0,27.5,0,Math.PI*2),n.strokeStyle="#f4cd93",n.lineWidth=.77,n.stroke();for(let m=0;m<82e3;m++)n.fillStyle=m<3e3?"#44682e0b":m%2?"#523c1f16":"#fffdd028",n.beginPath(),n.ellipse((t()-.5)*Te*2,(t()-.5)*Te*2,m<3e3?.62:.04,m<3e3?.4:.022,t()*3,0,7),n.fill();const h=new wr(e);h.colorSpace=$e,h.anisotropy=8;const u=new Tr(0,Te,224,112),d=u.attributes.position;for(let m=0;m<d.count;m++)d.setZ(m,Ae(d.getX(m),-d.getY(m)));u.computeVertexNormals();const f=ze(i,u,v_(h),0,.002,0);f.rotation.x=-Math.PI/2,n.resetTransform();function x(m,p){return n.isPointInPath(s,m,p)?Math.hypot(m,p)<3.8?!0:(n.lineWidth=1.88,n.isPointInStroke(o,m,p)?!1:(n.lineWidth=5.95,!n.isPointInStroke(a,m,p))):!1}function g(m,p,y){const v=(m+Te)*r,E=(p+Te)*r,C=y*r,M=n.createRadialGradient(v,E,0,v,E,C);M.addColorStop(0,"#142f2b85"),M.addColorStop(.49,"#1c402c3c"),M.addColorStop(1,"#31533900"),n.fillStyle=M,n.fillRect(v-C,E-C,2*C,2*C)}return{grass:f,isMeadow:x,shade:g}}const Uh=new Cr(1,1,1,1,.042),Nh=new gs([[0,-.5],[.92,-.5],[1,-.36],[1,.35],[.89,.5],[0,.5]].map(([i,t])=>new st(i,t)),12),O_=new Yn(1,12,8),z_=new qn(.28,1,1,8,1,!1,Math.PI/8),B_=new _s(.78,.22,6,20),Qc=new gu;Qc.absarc(0,0,1,0,Math.PI,!1);Qc.closePath();const Yu=new qc(Qc,{depth:1,bevelEnabled:!1,curveSegments:10});Yu.translate(0,0,-.5);const $u=new We({roughness:.32,metalness:.025});$u.onBeforeCompile=i=>{i.vertexShader=`varying float vContact;
`+i.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec3 local = (instanceMatrix * vec4(position,1.)).xyz;
    float ledge = 1.-smoothstep(0.,.50,max(0.,3.53-local.y));
    float shade = (1.-smoothstep(3.5,3.58,local.y))*ledge;
    vContact = (.71+.29*smoothstep(0.,.84,local.y)) * (1.-.23*shade);
    vContact *= .92 + .08*smoothstep(-.51,.26,position.y);
  `),i.fragmentShader=`varying float vContact;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 direction = normalize(vViewPosition);
    vec3 reflected = inverseTransformDirection(reflect(-direction,normal),viewMatrix);
    float rim = pow(1.-saturate(dot(normal,direction)),3.);
    outgoingLight *= vContact * .935;
    outgoingLight += vec3(.12,.17,.22) * rim * smoothstep(-.42,.7,reflected.y);
    #include <opaque_fragment>
  `)};const Zu=new We({roughness:.17,metalness:.12,vertexColors:!0});Zu.onBeforeCompile=i=>{i.vertexShader=`varying vec2 vPane;
`+i.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vPane = position.xy;
  `),i.fragmentShader=`varying vec2 vPane;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 reflected = inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float u=vPane.x-.57*vPane.y+.19*(reflected.x+reflected.z);
    float stripe=1.-smoothstep(.045,.061,abs(u+.165));
    stripe+=.7*(1.-smoothstep(.01,.023,abs(u+.045)));
    float edge=smoothstep(.0,.095,.5-max(abs(vPane.x),abs(vPane.y)));
    outgoingLight = outgoingLight*(.69+.24*edge) + vec3(.09,.185,.22)*(.33+.67*edge)*
      (.45*stripe+.52*smoothstep(-.49,.012,reflected.y));
    #include <opaque_fragment>
  `)};const Ti=new Fi(1,1,1,1,4,1),ju=[];for(let i=0;i<Ti.attributes.position.count;i++){const t=Ti.attributes.position.getY(i)+.5,e=.29+.71*t;ju.push(e*.82,e,e*(1.18-.18*t))}Ti.setAttribute("color",new Kt(ju,3));const ae=[-1,1],Ht=16773848,Be=16775657,de=15313474,me=2504772,tl=5780781,$n=14203795,_e=Math.PI;class el{constructor(t=new Map,e=new re){this.batches=t,this.base=e}at(t,e,n,r=0,s=0,o=0){const a=new re().makeRotationFromEuler(new en(o,r,s,"YXZ")).setPosition(t,e,n);return new el(this.batches,a.premultiply(this.base))}part(t,e,n,r,s,o,a,c){const l=new re().makeScale(o,a,c).setPosition(n,r,s).premultiply(this.base);this.batches.has(t)||this.batches.set(t,[]),this.batches.get(t).push({matrix:l,color:e})}box(t,e,n,r,s,o,a){this.part(Uh,t,e,n,r,s,o,a)}post(t,e,n,r,s,o,a=s){this.part(Nh,t,e,n,r,s,o,a)}stud(t,e,n,r,s=.084,o=.066){this.post(t,e,n+o*.36,r,s,o)}disc(t,e,n,r,s,o){this.at(e,n,r,0,0,_e/2).post(t,0,0,0,s,o)}dome(t,e,n,r,s,o=s,a=s){this.part(O_,t,e,n,r,s,o,a)}spire(t,e,n,r,s,o){this.part(z_,t,e,n,r,s,o,s)}hoop(t,e,n,r,s){this.part(B_,t,e,n,r,s,s,s)}fan(t,e,n,r,s,o){this.part(Yu,t,e,n,r,s,s,o)}glass(t,e,n,r,s,o,a=.04){this.part(Ti,t,e,n,r,s,o,a)}finish(t){const e=new Bt;for(const[n,r]of this.batches){const s=new Mr(n,n===Ti?Zu:$u,r.length);s.name=n===Ti?"glazing":n===Uh?"bricks":n===Nh?"round-bricks":"ornaments",r.forEach(({matrix:o,color:a},c)=>{s.setMatrixAt(c,o),s.setColorAt(c,e.setHex(a))}),s.castShadow=n!==Ti,s.receiveShadow=!0,t.add(s)}this.batches.clear()}}function k_(i,t,e){i.fan(t.sash,0,0,.103,e,.14),i.fan(4949141,0,0,.18,e-.054,.04);for(let n=-4;n<=4;n++){const r=i.at(0,0,0,0,n*_e/9),s=n===0?Ht:n%2===0?16772044:Be;r.box(s,0,e+.042,.17,2*(e+.048)*Math.tan(_e/18)-.008,n===0?.207:.142,n===0?.29:.21),n%2===0&&Math.abs(n)<4&&r.box(Ht,0,e*.47,.207,.032,e*.91,.04)}i.disc(de,0,.015,.24,.078,.055)}function V_(i,t){i.box(me,0,0,.24,1.11,.105,.31),i.box(t,0,.089,.29,1.04,.16,.26),i.box(4273961,0,.18,.29,.98,.035,.205);for(let e=-2;e<=2;e++){const n=e*.196,r=.33+.042*Math.cos(e*2);i.post(3502141,n,.245,.29,.025,.18);for(const o of ae)i.at(n,.26,.29,0,o*.95).dome(e%2?7579708:4425036,0,.065,0,.054,.131,.057);const s=i.at(n,r,.37,0,e*.5);for(let o=0;o<5;o++)s.at(0,0,0,0,o*2*_e/5).dome(e%2?16773606:16011625,0,.054,0,.044,.052,.04);s.disc(16762167,0,0,.028,.043,.067)}}function So(i,t,e,n,r=!1){const s=e?1.1:1.43;i.box(t.sash,0,s/2+.11,.067,1.05,s+.12,.13),i.glass(5609646,0,s/2+.13,.146,.96,s-.03);for(const o of ae)if(i.box(Be,o*.519,s*.5+.12,.16,.125,s+.14,.2),i.box($n,o*.52,s+.1,.17,.189,.095,.22),r){i.box(t.trim,o*.755,.82,.1,.265,1.38,.107);for(let a=0;a<9;a++)i.at(o*.755,.24+a*.138,.171,0,0,-.18).box(t.roof,0,0,0,.235,.102,.05)}i.box(Ht,0,.11+s/2,.19,.055,s,.062),i.box(Ht,0,.11+s*.64,.193,.96,.057,.067),i.box(Be,0,s+.115,.18,1.08,.082,.159),i.box($n,0,.039,.145,1.18,.08,.28),i.box(Be,0,.126,.164,1.29,.114,.353),e?k_(i.at(0,s+.133,0),t,.49):(i.box(Ht,0,1.649,.148,1.29,.163,.29),i.box(t.trim,0,1.754,.194,1.37,.075,.314),i.disc(de,0,1.641,.31,.057,.04)),n&&V_(i.at(0,.185,.045),t.trim)}function Fh(i,t){i.box($n,0,0,.356,t-.08,.111,.685),i.box(Be,0,.075,.367,t,.099,.724);for(const n of ae){const r=n*(t/2-.08);i.box(Ht,r,-.12,.26,.17,.25,.37),i.post(me,r,.45,.657,.052,.69),i.dome(de,r,.823,.657,.067);for(const s of[.24,.707])i.box(me,r,s,.37,.061,.069,.589)}for(const n of[.216,.69])i.box(me,0,n,.659,t-.08,.066,.074);const e=Math.floor(t/.17);for(let n=1;n<e;n++){const r=(n/e-.5)*(t-.16);i.post(me,r,.447,.66,.023,.487),n%2&&i.dome(me,r,.46,.659,.048)}i.box(9461828,0,.741,.66,t-.075,.055,.093)}function Eo(i,t,e,n,r){const s=Math.round(n/.29),o=n/s,a=e/r;i.box(t.joint,0,n/2,-.095,e,n,.16);for(let c=0;c<s;c++){const l=c%2*.5;for(let h=0;h<r+l;h++){const u=Math.max(0,h-l),d=Math.min(r,h+1-l);i.box((h+3*c)%5===1?t.light:t.wall,((u+d)/2-r/2)*a,(c+.5)*o,-.039,(d-u)*a-.014,o-.014,.127+(h+c)%3*.006)}}}function Oh(i,t,e,n=!0){i.box(t.sash,0,e-.17,0,4.59,.123,3.77),i.box(Ht,0,e,0,4.72,.15,3.97),i.box(Be,0,e+.156,0,4.89,.112,4.078);for(const r of ae){for(let s=-6;s<=6;s++){const o=s*.354;i.box(Ht,o,e-.116,r*1.902,.182,.22,.215),n&&i.stud(Ht,o,e+.212,r*1.87,.098,.083)}for(let s=-4;s<=4;s++)i.box(Ht,r*2.314,e-.116,s*.359,.203,.204,.18),n&&i.stud(Ht,r*2.281,e+.212,s*.359,.099,.083)}}const zh=[14243397,15904576,6919030,4359587,11297140,16029810];function Ju(i,t){i.post(Be,0,0,0,.168,.03),i.post(t,0,.114,0,.118,.191),i.post(tl,0,.21,0,.096,.016),i.hoop(t,.136,.12,0,.084)}function Ku(i,t){i.box(t,0,.112,0,.263,.228,.22),i.box(t,0,.23,0,.291,.057,.24),i.box(Ht,0,.13,.007,.053,.268,.239);for(const e of ae)i.at(e*.047,.294,0,0,e*-.49).hoop(de,0,0,0,.059)}function G_(i){i.dome(13070633,0,.074,0,.19,.109,.131);for(let t=-1;t<=1;t++)i.at(t*.09,.145,.046,-.28).dome(16762725,0,0,0,.019,.024,.074)}function H_(i){i.post(15241507,0,.125,0,.112,.244),i.post(16767841,0,.247,0,.092,.057),i.post(13394755,0,.286,0,.118,.05),i.box(Ht,0,.12,.105,.14,.107,.024),i.disc(de,0,.12,.125,.04,.016)}function W_(i,t){i.post(13134920,0,.079,0,.11,.16);for(let e=-1;e<=1;e++){const n=i.at(0,.14,0,0,e*.53);n.post(5083203,0,.09,0,.016,.189),n.dome(e===0?16761677:t,0,.186,0,.078,.085,.068),n.disc(16770939,0,.184,.061,.029,.032)}}function X_(i,t,e){i.box(t,0,e/2,0,.114,e,.222);for(const n of[e*.21,e*.82])i.box(de,0,n,.115,.109,.019,.013)}function q_(i,t){for(let e=0;e<2;e++){const n=.713+e*.59;i.box(tl,0,n-.055,.02,2.32,.105,.38),i.box(de,0,n-.05,.207,2.32,.025,.025);for(let r=-2;r<=2;r++){const s=i.at(r*.443,n,.021),o=zh[r+2+e];if(t==="book")for(let a=-1;a<=1;a++)X_(s.at(a*.135,0,0),zh[(r+3+a+e)%6],.26+(r+e+3+a)%3*.056);else t==="flower"?W_(s,o):t==="bread"?G_(s):t==="coffee"?Ju(s,e?Be:o):t==="bee"?H_(s):Ku(s,o)}}for(const e of ae){const n=.599*e;i.post(me,n,2.205,.023,.016,.304),i.dome(16768379,n,2.003,.023,.097,.12,.095),i.spire(de,n,2.104,.023,.151,.122)}}function Qu(i,t){if(t==="flower"){for(let e=0;e<7;e++)i.at(0,0,0,0,e*2*_e/7).dome(16748972,0,.165,0,.094,.148,.068);i.disc(16761398,0,0,.058,.126,.098)}else if(t==="bread"){for(const e of ae)i.at(e*.114,.048,0,0,e*.53).hoop(16361019,0,0,0,.169),i.at(0,-.074,.023,0,e*.512).box(16759632,0,0,0,.438,.079,.056);i.dome(de,0,-.159,0,.242,.061,.055)}else if(t==="book"){for(const e of ae){const n=i.at(e*.131,0,0,0,e*.21);n.box(15838518,0,-.029,0,.276,.357,.042),n.box(Be,0,.001,.03,.234,.309,.032);for(const r of[0,.055,.11])n.box(9924696,0,r-.022,.049,.144,.015,.012)}i.box(14635060,.081,-.131,.072,.044,.158,.014)}else if(t==="bee"){for(const e of ae)i.dome(Be,e*.073,.129,0,.087,.125,.054);i.dome(16760618,0,-.065,.044,.222,.14,.086);for(const e of[-.075,.02])i.dome(3680041,e,-.063,.083,.033,.132,.071);i.disc(3549475,.138,-.034,.119,.027,.033)}else if(t==="coffee"){Ju(i.at(-.027,-.132,0),Ht);for(const e of[-.095,.024])i.at(e,.159,0,0,-.3).box(Ht,0,0,0,.035,.125,.04)}else Ku(i.at(0,-.18,0),15162705)}function Y_(i,t,e){const n=document.createElement("canvas");n.width=768,n.height=128;const r=n.getContext("2d"),s="#"+t.sash.toString(16).padStart(6,"0");r.fillStyle="#fff2d5",r.fillRect(0,0,768,128),r.strokeStyle="#ce9652",r.lineWidth=4,r.strokeRect(8,8,752,112),r.textAlign="center",r.textBaseline="middle",r.font='900 82px "PingFang TC",sans-serif',r.fillStyle=s,r.fillText(e,384,68);for(const c of[66,702])r.save(),r.translate(c,64),r.rotate(Math.PI/4),r.fillStyle="#d89842",r.fillRect(-10,-10,20,20),r.restore();const o=new wr(n);o.colorSpace=$e,o.anisotropy=8;const a=ze(i,new Oi(2.73,.461),new hi({map:o}),0,3.111,2.008);a.name="shop-name",a.castShadow=!1}function $_(i){i.disc(me,0,0,0,.135,.124),i.box(me,0,0,.177,.054,.059,.389),i.post(me,0,-.033,.368,.073,.184),i.spire(me,0,-.147,.368,.182,.14),i.post(16765555,0,-.342,.368,.123,.271),i.post(de,0,-.469,.368,.153,.052),i.dome(me,0,-.518,.368,.061);for(const t of ae)for(const e of ae)i.post(me,t*.094,-.338,.368+e*.087,.014,.264)}function Z_(i,t){i.box(me,0,.323,.554,.066,.075,1.38),i.box(me,0,.242,0,.133,.46,.154),i.at(0,.204,.249,0,0,-_e/6).box(me,0,0,0,.051,.057,.621),i.dome(de,0,.323,1.249,.071);for(const e of[.556,1.009])i.post(de,0,.189,e,.022,.267);for(const e of ae){const n=i.at(0,-.241,.787,e*_e/2);n.disc(de,0,0,.027,.405,.079),n.disc(t.sash,0,0,.079,.359,.048),Qu(n.at(0,0,.107),t.motif)}}function j_(i,t){const e=t.roofline==="tower"?9:11,n=3.75/e;for(let r=0;r<e;r++){const s=i.at((r-(e-1)/2)*n,2.824,1.891),o=r%2?Be:t.stripe;s.at(0,-.092,.263,0,0,.323).box(o,0,0,0,n-.007,.102,.637),s.at(0,-.252,.627,0,0,.73).box(o,0,0,0,n-.007,.102,.301),s.box(o,0,-.443,.726,n-.007,.231,.123),s.at(0,-.535,.726,0,_e).fan(o,0,0,0,n*.487,.124),s.stud(o,0,-.032,.182,.059,.048)}for(const r of ae)i.at(r*1.75,2.309,2.154,0,0,-.58).box(me,0,0,0,.047,.052,.786),i.disc(de,r*1.76,2.582,2.495,.059,.1)}function J_(i,t,e,n){i.box(e.sash,0,1.496,1.49,4.225,2.995,.129),i.glass(5477024,-.71,1.547,1.578,2.419,1.91),i.box(e.trim,-.718,.394,1.751,2.579,.514,.374),q_(i.at(-.706,0,1.767),e.motif);for(let s=-1;s<=1;s++){const o=-.708+s*.797;i.box(e.sash,o,.394,1.947,.7,.354,.064),i.box(e.trim,o,.394,1.994,.612,.27,.045),i.disc(de,o,.394,2.025,.04,.03)}for(let s=0;s<=3;s++)i.box(s===0||s===3?e.sash:Ht,-1.897+s*.794,1.584,1.97,.075,1.917,.093);i.box(Ht,-.714,1.862,1.97,2.396,.062,.115),i.box($n,-.714,.609,1.987,2.61,.116,.294),i.box(Be,-.714,.681,1.993,2.68,.07,.343);const r=i.at(1.242,0,1.783);r.box(e.sash,0,1.389,0,1.325,2.641,.197),r.box(e.trim,0,1.345,.121,1.127,2.465,.082),r.box(e.sash,0,1.62,.171,.965,1.583,.039),r.glass(6594225,0,1.62,.201,.826,1.451),r.box(Ht,0,1.952,.231,.874,.049,.052),r.box(Ht,0,1.627,.227,.043,1.461,.051);for(const s of ae)r.box(e.sash,s*.228,.471,.183,.391,.405,.048),r.box(e.trim,s*.228,.477,.216,.315,.321,.058);r.box(de,0,.745,.233,.4,.081,.095),r.box(tl,0,.753,.289,.31,.023,.017),r.box(de,-.459,1.104,.232,.097,.339,.082),r.dome(de,-.46,1.093,.305,.079),r.box($n,0,.085,.265,1.532,.131,.735),r.box(Ht,0,.148,.252,1.47,.06,.593);for(const s of[-2.058,.577,2.044]){i.box(e.trim,s,1.412,1.836,.237,2.636,.309),i.box(e.sash,s,1.458,1.987,.123,2.166,.074);for(const o of[.26,2.558])i.box(Ht,s,o,1.87,.33,.264,.364),i.box(de,s,o+.08,1.896,.345,.042,.392)}i.box(e.trim,0,2.963,1.798,4.53,.821,.262),i.box(e.sash,0,3.1,1.908,3.127,.579,.176);for(const s of ae)i.disc(de,s*1.446,3.108,2,.052,.051),$_(i.at(s*2.049,2.225,2.02));Y_(t,e,n),j_(i,e),Z_(i.at(-2.056,3.076,1.901),e)}function Sc(i){i.box(8406581,0,.407,0,.568,.833,.543);for(let t=0;t<4;t++){const e=t%2?12083009:13465169;i.box(e,0,.12+t*.214,0,.609,.206,.584);const n=t%2?1:-1;i.box(14520416,n*.152,.12+t*.214,.301,.286,.203,.033)}i.box(Ht,0,.912,0,.737,.14,.744);for(const t of[-.161,.161])i.post(11622711,t,1.079,0,.128,.224),i.post(7551528,t,1.2,0,.149,.083),i.post(me,t,1.243,0,.093,.017)}function Bh(i,t){i.disc(t.ridge,0,0,0,.439,.232),i.disc(de,0,0,.133,.389,.096),i.disc(Ht,0,0,.201,.342,.059);for(let e=0;e<12;e++)i.at(0,0,0,0,e*_e/6).box(me,0,.283,.237,.023,.058,.026);i.at(0,0,0,0,-.86).box(me,0,.118,.262,.033,.249,.048),i.at(0,0,0,0,1.24).box(me,0,.075,.263,.046,.167,.048),i.disc(12010798,0,0,.302,.049,.06)}function K_(i,t){i.post(Ht,0,.085,0,.948,.187),i.post(t.wall,0,.718,0,.858,1.234);for(let e=0;e<8;e++){const n=i.at(0,0,0,e*_e/4);n.post(Be,.347,.692,.792,.078,1.131),n.box(t.sash,0,.699,.838,.514,.873,.095),n.glass(5737122,0,.708,.925,.38,.762),n.box(Ht,0,.704,.949,.039,.813,.046),n.box(Ht,0,.815,.95,.4,.049,.056)}Bh(i.at(0,.729,1.012),t),Bh(i.at(-1.012,.729,0,-_e/2),t),i.post($n,0,1.319,0,.941,.125),i.post(Ht,0,1.411,0,1.01,.12),i.post(t.ridge,0,1.507,0,1.034,.133),i.spire(t.roof,0,2.326,0,1.115,1.643);for(let e=1;e<5;e++){const n=1.174-e*.164;i.post(t.ridge,0,1.49+e*.337,0,n,.062)}i.post(de,0,3.157,0,.313,.083),i.spire(t.roof,0,3.365,0,.319,.381),i.post(me,0,3.671,0,.044,.391),i.dome(de,0,3.877,0,.104),i.box(13323320,.212,3.709,0,.38,.172,.06)}function or(i,t){i.box(me,0,.088,0,t,.075,.102),i.box(me,0,.473,0,t,.072,.092);const e=Math.ceil(t/.57);for(let n=0;n<e;n++){const r=i.at(t*((n+.5)/e-.5),.272,0);for(const s of ae)r.at(0,0,0,0,s*.694).box(me,0,0,0,t/e*1.17,.043,.058);r.post(me,-t/(2*e),0,0,.038,.39)}for(const n of ae)i.box(Ht,n*t/2,.262,0,.228,.534,.226),i.box(Be,n*t/2,.557,0,.282,.1,.28),i.stud(de,n*t/2,.619,0,.087)}function Q_(i,t,e){const n=e?1.424:1.057,r=e?2.06:.847,s=Math.atan2(n,r),o=Math.hypot(r,n),a=e?0:2.039-r;e||i.box(t.ridge,0,n*.5,0,4.54,n,a*2);for(const c of ae){const l=i.at(0,n,c*a,c<0?_e:0,0,s);l.box(t.ridge,0,.006,o/2,4.728,.127,o);const h=e?6:4;for(let d=0;d<h;d++){const f=(d+.5)*o/h;for(let x=-5;x<=5;x++){const g=l.at(x*.434,.102,f,0,0,-.076);g.box((x+d)%7?t.roof:t.ridge,0,0,0,.431,.106,o/h+.043),(d===0||d===h-1)&&g.stud(t.roof,0,.06,0,.076,.048)}}for(const d of ae)l.box(Ht,d*2.366,.01,o*.5,.126,.21,o+.08);const u=i.at(c*2.271,0,0,c*_e/2);for(let d=0;d<6;d++)u.box(d%2?t.light:t.wall,0,(d+.425)*n/6,0,2*(a+r*(1-d/6)),n/6-.011,.154);u.disc(t.trim,0,.471,.097,.367,.136),u.disc(4620435,0,.471,.177,.278,.062),u.box(Ht,0,.471,.218,.555,.045,.058),u.box(Ht,0,.471,.218,.045,.555,.058)}if(i.box(t.ridge,0,n+.112,0,4.89,.162,Math.max(.264,a*2+.174)),!e)for(let c=-6;c<=6;c++){i.box(t.roof,c*.353,n+.208,0,.343,.055,2.142);for(const l of[-.783,.783])i.stud(t.roof,c*.353,n+.236,l,.085,.065)}if(e)for(let c=-6;c<=6;c++)i.stud(t.roof,c*.371,n+.184,0,.095);else{for(const c of ae)or(i.at(0,n+.184,c*1.016),4.32);i.box(t.ridge,-.474,n+.27,0,1.742,.097,.99);for(let c=-1;c<=1;c++)i.glass(8039863,-.474+c*.527,n+.348,0,.481,.088,.824)}Sc(i.at(1.464,e?.953:.823,-.55))}function tv(i,t){i.box(Ht,0,.318,0,1.038,.72,.69),i.fan(Ht,0,.63,0,.526,.689),i.disc(t.trim,0,.52,.344,.393,.111),i.disc(5736603,0,.52,.411,.318,.071),i.box(Ht,0,.52,.46,.047,.66,.056),i.box(Ht,0,.52,.46,.652,.045,.056),i.box(Be,0,.04,.222,1.167,.105,.57);for(let e=-4;e<=4;e++)i.at(0,.63,0,0,e*_e/9).box(t.ridge,0,.528,0,.19,.113,.822)}function ev(i,t){if(i.box(t.ridge,0,.03,0,4.51,.147,3.592),t.roofline==="gable"||t.roofline==="mansard"){Q_(i,t,t.roofline==="gable");for(const e of[-1.1,1.1])tv(i.at(e,.016,1.723),t);return}for(let e=-4;e<=4;e++){i.box(t.roof,0,.115,e*.364,4.398,.115,.359);for(let n=-5;n<=5;n++)(Math.abs(e)===4||Math.abs(n)===5)&&i.stud(t.roof,n*.392,.182,e*.364,.117,.072)}if(t.roofline==="greenhouse"){for(let e=-4;e<=4;e++){const n=i.at(0,.124,0,0,0,e*_e/9);n.glass(9297879,0,1.129,0,3.604,.083,.401);for(let r=-3;r<=3;r++)n.box(t.ridge,r*.6,1.193,0,.071,.072,.419)}for(const e of ae){const n=i.at(1.8*e,.122,0,e*_e/2);n.fan(6397610,0,0,0,1.131,.085);for(let r=-2;r<=2;r++)n.at(0,0,.058,0,r*_e/5).box(t.ridge,0,.565,0,.062,1.121,.053);n.fan(t.ridge,0,0,.098,.243,.061)}}else if(t.roofline==="tower")K_(i.at(-1.227,0,.898),t),or(i.at(1.007,.189,1.574),2.24),Sc(i.at(1.359,.181,-.79)),or(i.at(0,.203,-1.482),4.017);else{or(i.at(0,.17,-1.529),4.134);for(const e of ae)or(i.at(e*2.07,.17,0,_e/2),3.018);if(Sc(i.at(-1.393,.186,-.756)),t.roofline==="crown")for(const e of[.18,1.16]){const n=i.at(e,.191,-.493);for(let r=0;r<4;r++)n.post(r%2?16103490:14785064,0,.065+.119*r,0,.353-r*.019,.123);n.disc(4533020,0,.175,.327,.062,.029),n.post(Ht,0,.501,0,.373,.093),n.stud(de,0,.566,0,.137,.113)}if(t.roofline==="terrace"){or(i.at(0,.181,1.531),4.132),i.box(t.ridge,.5,.467,-.47,1.44,.543,1.07);for(const e of ae)i.at(.5,.776,-.47,0,0,e*.253).glass(8959682,0,0,e*.331,1.587,.087,.695);return}}if(t.roofline==="greenhouse"||t.roofline==="crown"){const e=i.at(0,0,1.769);e.box(Ht,0,.18,0,4.4,.36,.207),e.box(Ht,0,.401,0,2.289,.242,.211),e.box($n,0,.548,0,2.378,.099,.292),e.fan(Ht,0,.414,0,.796,.333),e.disc(t.trim,0,.615,.18,.492,.131),e.disc(de,0,.615,.25,.422,.052),e.disc(t.sash,0,.615,.28,.368,.042),Qu(e.at(0,.614,.316),t.motif);for(const n of ae)e.box(Be,n*1.739,.415,0,.49,.127,.323),e.post(t.trim,n*1.739,.56,0,.124,.235),e.dome(de,n*1.739,.745,0,.136)}}function nv(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.translate(128,128),t.scale(35,35),t.fillStyle="#37212010";for(let n=0;n<9;n++){const r=.064*n;t.beginPath(),t.roundRect(-2.31-r,-1.98-r,4.62+r*2,3.96+r*2,.13+r),t.fill()}for(let n=0;n<8;n++)t.beginPath(),t.ellipse(-.74,2.29,.96+n*.046,.21+n*.062,0,0,Math.PI*2),t.fill();const e=new Re(new Oi(256/35,256/35),new hi({map:new wr(i),transparent:!0,depthWrite:!1}));return e.rotation.x=-_e/2,e.position.y=.005,e.name="shop-shadow",e}const iv=nv();function rv(i,t){i.box(8614500,0,.009,0,4.785,.024,3.996);for(let n=-5;n<=5;n++)i.box(n%2?$n:15191982,n*.432,.013,2.217,.422,.021,.735),i.box(n%3?13609349:12621170,n*.432,.018,2.639,.422,.029,.113);i.box(t.sash,0,.234,0,4.569,.374,3.628),i.box($n,0,.104,0,4.683,.141,3.771),i.box(Ht,0,.455,0,4.596,.133,3.741);for(const n of ae){const r=i.at(2.231*n,.411,0,n*_e/2);Eo(r,t,3.516,2.927,5),So(r.at(0,.328,0),t,!0,!0,!0)}const e=i.at(0,.411,-1.77,_e);Eo(e,t,4.438,2.927,6);for(const n of ae)So(e.at(n*.978,.332,0),t,!1,n<0,!0);i.box(t.joint,0,1.788,-.122,4.319,3.188,3.245);for(const n of ae)for(const r of ae)for(let s=0;s<9;s++)i.box(s%2?Ht:Be,n*2.14,.679+s*.303,r*1.628,s%2?.291:.384,.295,s%2?.401:.314)}function sv(i,t){i.box(t.joint,0,1.025,0,4.278,2.049,3.39);for(const e of ae){const n=i.at(0,0,1.763*e,e<0?_e:0);Eo(n,t,4.443,2.104,6);const r=i.at(2.231*e,0,0,e*_e/2);Eo(r,t,3.524,2.104,5);for(const s of ae){const o=t.roofline!=="tower"||e<0,a=n.at(.96*s,.068,0);if(So(a,t,o,e<0||s<0,t.roofline==="terrace"&&e>0),e>0&&!o){const c=a.at(0,1.764,.443,0,0,.59);for(let l=-1;l<=1;l++)c.box(l?12403508:13324608,l*.399,0,0,.395,.097,.654)}So(r.at(s*.769,.036,0),t,!1,s===e);for(let c=0;c<7;c++)i.box(c%2?Be:Ht,e*2.121,.145+c*.302,s*1.655,c%2?.311:.422,.292,c%2?.439:.307)}e>0&&(t.roofline==="crown"?Fh(n.at(0,.021,0),3.526):Fh(n.at(.96,.017,0),1.508))}}function ov(i,t){const e=ie(i,t.x,0,t.z);e.rotation.y=t.z<us.z?0:_e,e.name="building",e.userData.shop=t.style;const n=new el,r=Vu[t.style],s=iv.clone();s.raycast=()=>{},e.add(s),rv(n,r),J_(n,e,r,t.name),Oh(n,r,3.528);const o=t.floors===2;o&&(sv(n.at(0,3.739,0),r),Oh(n,r,5.881));const a=o?6.092:3.739;ev(n.at(0,a,0),r),n.finish(e),U_(e,Ms.indexOf(t)),e.updateMatrix();function c(h,u,d,f,x,g){return new li(new P(h-d,x,u-f),new P(h+d,g,u+f)).applyMatrix4(e.matrix)}const l=[c(0,0,2.46,2.04,0,a),c(0,2.31,2.16,.42,2.05,2.88),c(0,0,2.31,1.8,a,a+(r.roofline==="gable"?1.55:r.roofline==="tower"?.65:1.25))];r.roofline==="tower"&&l.push(c(-1.227,.898,1,1,a,a+3.6)),e.userData.occluder={volumes:l}}function av(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new Pe;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in s){const u=kh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][d]);const x=kh(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function kh(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),a=new Oe(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<e;x++){const g=h.getComponent(d,x);a.setComponent(d+u,x,g)}}else o.set(h.array,c);c+=h.count*e}return r!==void 0&&(a.gpuType=r),a}const Ec=16773587,Wr=10051653;function Bn(i,t,e,n,r,s,o,a,c=.035){return ze(i,new Cr(s,o,a,1,c),t,e,n,r)}function ii(i,t,e,n,r,s,o,a){return ze(i,new qn(s,o,a,20),t,e,n,r)}function es(i){const t=[];for(const e of[...i.children]){if(!(e instanceof Re)||e.material.map)continue;e.updateMatrix();const n=e.geometry.index?e.geometry.toNonIndexed():e.geometry;n.applyMatrix4(e.matrix);const r=new Float32Array(n.attributes.position.count*3);for(let s=0;s<r.length;s+=3)e.material.color.toArray(r,s);n.setAttribute("color",new Oe(r,3)),t.push(n),i.remove(e)}ze(i,av(t),new We({vertexColors:!0,roughness:.83}))}function cv(i){const{x:t,z:e}=_o,n=ie(i,t,Ae(t,e),e);n.name="building",n.rotation.y=1.15,n.userData.occluder={radius:1.84,top:6.98},ii(n,16773070,0,1.89,0,.88,1.34,4.35),ii(n,13271129,0,.27,0,1.32,1.44,.82),ii(n,14248273,0,4.67,0,.11,1.23,1.47),ii(n,Wr,0,4,0,1.25,1.25,.18),Bn(n,Wr,0,.85,1.23,.94,1.74,.24,.12),Bn(n,6658469,0,2.37,1.09,.55,.68,.08,.04);const r=ie(n,0,3.7,1.56);for(let s=0;s<4;s++){const o=ie(r);o.rotation.z=s*Math.PI/2,Bn(o,Wr,0,1.42,0,.105,2.84,.095),Bn(o,Ec,.27,1.86,0,.49,1.88,.07),Bn(o,16164686,.27,2.64,0,.49,.2,.11);for(let a=0;a<5;a++)Bn(o,Wr,.27,1+a*.41,.04,.52,.04,.05);es(o)}return ii(r,15166788,0,0,.09,.24,.24,.31).rotation.x=Math.PI/2,es(n),r}function lv(i){for(const{x:r,z:s,color:o}of Yc){const a=ie(i,r,Ae(r,s),s);a.rotation.y=Math.atan2(-r,-s),a.name="parasol",a.userData.occluder={radius:2.05,base:2.64,trunk:.5,top:4},ii(a,Wr,0,1.68,0,.052,.073,3.38);for(let c=0;c<12;c++){const l=c*Math.PI/6,h=c%2?o:Ec;ze(a,new qn(.09,1.85,.86,4,1,!0,l,Math.PI/6),new We({color:h,side:dn}),0,3.41,0),ze(a,new qn(1.85,1.87,.17,4,1,!0,l,Math.PI/6),h,0,2.9,0)}ii(a,16757572,0,3.9,0,.11,.14,.19),Bn(a,Ec,1.1,.018,.51,1.42,.035,2.67);for(let c=-2;c<=2;c++)Bn(a,o,1.1,.043,.51+c*.53,1.4,.011,.23);es(a);for(const c of a.children)c instanceof Re&&(c.material.side=dn)}const t=ie(i),e=qt.seededRandom;for(let r=0;r<79;r++){const s=e()*1.62-.81,o=21.5+e()*5.2,a=Math.sin(s)*o,c=-Math.cos(s)*o,l=Ae(a,c);if(r%5===0)for(let h=0;h<5;h++){const u=h*Math.PI*.4+r;Bn(t,16418389,a+Math.sin(u)*.115,l+.035,c+Math.cos(u)*.115,.12,.085,.28).rotation.y=u}else{const h=ii(t,r%2?16775644:16760729,a,l+.018,c,.04,.135,.081);h.scale.z=.8}}es(t);const n=ie(i,0,-.648,0);for(let r=0;r<96;r++){const s=r*Math.PI/48;ze(n,new Tr(Te-.26,Te+.28+e()*.47,8,1,s,.052+e()*.023),13893624).rotation.x=-Math.PI/2}return es(n),n}function hv(i){Ms.forEach(n=>ov(i,n));const t=cv(i),e=lv(i);return n=>{t.rotation.z=-n*.46,e.scale.setScalar(1+.009*Math.sin(n*1.4)),e.rotation.y=Math.sin(n*.21)*.03}}const uv=new Yn(1,20,14),fv=new Yn(1,8,4),an=qt.seededRandom;function Mi(i,t,e,n,r,s,o,a){return ze(i,new qn(s,o,a,48),t,e,n,r)}function dv(i){an(18);const t=Mi(i,6015699,0,-1.08,0,165,165,.8);t.receiveShadow=!1;const{grass:e,isMeadow:n,shade:r}=F_(i);an(18);const s=ze(i,new Yn(145,40,30),new Rn({side:Ze,depthWrite:!1,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;void main(){float h=normalize(v).y;gl_FragColor=vec4(mix(vec3(.99,.91,.69),vec3(.23,.71,1.),smoothstep(-.09,.24,h)),1.);
 #include <colorspace_fragment>
 }`}));s.castShadow=!1;const o=ie(i);for(let f=0;f<26;f++){const x=f*2.4,g=ie(o,89*Math.sin(x),6+an()*19,89*Math.cos(x));g.rotation.y=x;for(let m=-2;m<=2;m++)Ft(g,16776690,m*3,0,0,4,1+an()*3,3).castShadow=!1}for(let f=0;f<22;f++){const x=f*.87,g=58+an()*36;Ft(i,f%2?7781031:7581104,Math.sin(x)*g,-3,Math.cos(x)*g,9+an()*13,4+an()*9,11)}const a=ie(i);for(let f=0;f<500;f++){const x=an()*6.28,g=29+an()*46;Ft(a,12188142,Math.sin(x)*g,-.673,Math.cos(x)*g,.3+an()*1.5,.012,.09).rotation.y=x}for(const[f,x]of[[-10,-42],[33,15],[-37,5]]){const g=ie(i,f,0,x);g.name="lighthouse",g.scale.setScalar(.855),Ft(g,9223798,0,-1,0,5,2,4),Mi(g,16774875,0,4,0,1,1.6,7),Mi(g,15163724,0,5,0,1.18,1.31,1.36),Mi(g,4348257,0,7.5,0,1.44,1.44,.26),Mi(g,16768129,0,8.23,0,.88,.88,1.3);for(let m=0;m<8;m++)Mi(g,4543843,Math.sin(m*.785)*.9,8.23,Math.cos(m*.785)*.9,.055,.055,1.3);Mi(g,14636092,0,9.34,0,.13,1.33,1),Ft(g,16100150,0,9.94,0,.2);for(let m=0;m<3;m++)V1(g,4613492,0,2.1+m*2,1.49-m*.175,.41,.73,.13,.06)}L_(i),N_(i,n,r),__(i,n);const c=new Ce;i.traverse(f=>{f instanceof Re&&f.geometry.type==="SphereGeometry"&&f!==s&&!(f instanceof Mr)&&(f.geometry=f.parent===a?fv:uv,(f.parent===a||f.position.length()>35)&&(f.castShadow=!1))});const l=new Mr(new Yn(1,5,3),new We({color:16760267,roughness:.8}),130);l.receiveShadow=!0,i.add(l);const h=Array.from({length:130},()=>[an()*28-14,an()*9,an()*28-14]),u=hv(i);return{animateWorld:f=>{u(f),o.rotation.y=f*.002,a.rotation.y=f*.006,h.forEach(([x,g,m],p)=>{c.position.set(x+Math.sin(p+f)*.8,(g+9-f*.45%9)%9,m+Math.cos(f+p)),c.rotation.set(f+p,f*2,p),c.scale.set(.068,.034,.012),c.updateMatrix(),l.setMatrixAt(p,c.matrix)}),l.instanceMatrix.needsUpdate=!0},grass:e}}const rr={distance:9,minZoom:.32,maxZoom:2.1,wideStart:.72,wideLift:.39},wo={gravity:9.81,takeoffSpeed:4,fallGravityScale:2.25,airSteering:3.5,airDrag:.45};class Ea{constructor(){jt(this,"value",0);jt(this,"speed",0)}step(t,e,n,r){const s=Math.ceil(e*120);for(let o=0;o<s;o++){const a=e/s;this.speed+=((t-this.value)*n*n-2*r*n*this.speed)*a,this.value+=this.speed*a}return this.value}}class pv{constructor(){jt(this,"compression",new Ea);jt(this,"nod",new Ea);jt(this,"tilt",new Ea);jt(this,"previousSpeed",0);jt(this,"stroke",0);jt(this,"side",0);jt(this,"held",!1);jt(this,"affection",0)}press(t){this.side=qt.clamp(t*1.8,-1,1),this.stroke=.81,this.compression.speed=Math.min(2,this.compression.speed+1.24),this.nod.speed+=1.1}land(t){const e=Math.min(t/Math.sqrt(wo.fallGravityScale),5.3);this.compression.speed=e*.97,this.nod.speed=e*.57}update(t,e,n){this.nod.speed+=(this.previousSpeed-e)*.39,this.previousSpeed=e,this.stroke=this.held?.38:Math.max(0,this.stroke-t),this.affection=qt.damp(this.affection,Math.min(1,this.stroke*4),13,t);const r=this.compression.step((this.held?.128:.045)*this.affection+.019*Math.abs(n),t,18,.47),s=this.nod.step(-.1*this.affection+.045*Math.abs(n),t,13,.53),o=this.tilt.step(-this.side*.22*this.affection-.075*n,t,12,.59);return{pressure:r,pitch:s,roll:o,pet:this.affection}}}class mv{constructor(){jt(this,"stuffing",new pv);jt(this,"phase",0);jt(this,"stride",0);jt(this,"sit",0);jt(this,"wave",0);jt(this,"air",0)}update(t,e,n,r,s,o,a,c){var M,R;const l=(D,w)=>qt.damp(D,w,12,n);this.phase+=n*(6+r*1.37),this.stride=l(this.stride,Math.min(r/3,1.34)),this.sit=l(this.sit,+s),this.air=qt.smoothstep(a,0,.32),this.wave=l(this.wave,+o);const{phase:h,sit:u,wave:d,air:f}=this,x=f*qt.smoothstep(c,-3.2,-.45),g=this.stride*(1-f),m=Math.sin(e*2.6),p=Math.sin(h)*g,{pressure:y,pitch:v,roll:E,pet:C}=this.stuffing.update(n,r,p);t.body.scale.set(1+y*.43,1-y,1+y*.43),t.head.position.y=t.spec.headHeight-y*.18,t.body.position.y=.005+.006*m+.032*g*Math.cos(h*2)-u*.285,t.body.rotation.z=.059*p+.012*Math.sin(e*1.7),t.body.rotation.x=.072*g-.07*u,t.head.rotation.set(v-.035+.018*m-.12*x+.1*(f-x),t.spec.look*(1-Math.min(1,g))-.042*Math.sin(e*1.6),E+.037*Math.sin(e*1.9)+d*.08);for(let D=0;D<2;D++){const w=D*2-1,b=D===0?d:0;t.legs[D].position.z=u*(t.spec.sitOffset??.23);const L=w*.71*p,O=.122*g*Math.max(0,-w*Math.cos(h));t.legs[D].position.y=.482+.07*x+(1-u)*(1-f)*(O-.216*(1-Math.cos(L))-.032*g*Math.cos(h*2)),t.legs[D].rotation.x=L-u*1.49-x*(.34+.3*w),t.arms[D].position.z=.17*b,t.paws[D].rotation.x=b*(.76+.3*u),t.paws[D].rotation.y=w*Math.PI*(.5+.5*b),t.arms[D].rotation.set(-w*.65*p-.3*u-.76*b-.45*C,0,w*(.29+.035*m+.53*f+.27*x+b*(1.91+.31*Math.sin(e*14))),"ZXY"),t.ears[D].rotation.z=w*t.spec.earAngle+E*.23+w*y*.78+p*.088,t.ears[D].rotation.x=-v*.7-.15*g+.08*p;const z=(1-.76*C)*(1-.96*Math.pow(Math.max(0,Math.cos(e*1.7)),180)),X=C>=.58||z<(t.spec.blinkThreshold??0);t.eyes[D].visible=!X,t.lids[D].visible=X,t.eyes[D].scale.y=z}(R=(M=t.spec).animate)==null||R.call(M,t,{time:e,phase:h,stride:g,step:p,pet:C,air:f,wave:d,pressure:y})}}const{gravity:Qs,takeoffSpeed:xv,fallGravityScale:gv}=wo;class _v{constructor(){jt(this,"height",0);jt(this,"speed",0)}get airborne(){return this.height>0||this.speed>0}launch(t){this.airborne||(this.speed=Math.hypot(xv,Math.max(0,t)))}step(t,e,n){if(!this.airborne||t<=0)return 0;const r=(n-(e-this.height))/t,s=this.speed/Qs;if(s>0&&s<t){const a=this.advance(s,r,Qs);if(!this.airborne)return a;this.speed=0,t-=s}const o=this.speed>0?Qs:Qs*gv;return this.advance(t,r,o)}advance(t,e,n){const r=this.speed-e,s=this.height+(r-.5*n*t)*t;if(s>0)return this.height=s,this.speed-=n*t,0;const o=Math.sqrt(r**2+2*n*this.height);return this.height=this.speed=0,o}}class vv{constructor(t){jt(this,"pose",new mv);jt(this,"velocity",new P);jt(this,"flight",new _v);jt(this,"wave",0);jt(this,"sitting",!1);jt(this,"shadow");jt(this,"contacts");this.model=t;const e=document.createElement("canvas");e.width=e.height=128;const n=e.getContext("2d"),r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#462c12aa"),r.addColorStop(.52,"#50341765"),r.addColorStop(1,"#593a1100"),n.fillStyle=r,n.fillRect(0,0,128,128),this.shadow=new Re(new Oi(1.71,1.08),new hi({map:new wr(e),transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,t.root.add(this.shadow),this.contacts=t.legs.map(()=>{const s=this.shadow.clone();return s.material=this.shadow.material.clone(),s.scale.set(.46,.65,1),t.root.add(s),s})}get pos(){return this.model.root.position}get h(){return this.flight.height}get up(){return this.flight.speed}jump(){const t=Mc(this.pos.x,this.pos.z);this.flight.launch(-t.dot(this.velocity)/t.y)}tick(t,e,n,r){if(n){const d=this.flight.airborne?n.lengthSq()>0?wo.airSteering:wo.airDrag:11;this.velocity.lerp(n,1-Math.exp(-e*d))}const s=this.velocity.length(),o=this.model.root;if(s>.14){const d=Math.atan2(this.velocity.x,this.velocity.z)-o.rotation.y;o.rotation.y+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-e*14))}const a=this.pos.y;n&&Zc(this.pos,this.velocity.clone().multiplyScalar(e),r);const c=Ae(this.pos.x,this.pos.z),l=this.flight.step(e,a,c);this.pos.y=c+this.h,l>0&&this.pose.stuffing.land(l);const h=Mc(this.pos.x,this.pos.z).applyAxisAngle(new P(0,1,0),-o.rotation.y);this.shadow.quaternion.setFromUnitVectors(new P(0,0,1),h);const u=this.h/o.scale.y;this.shadow.position.y=.009-u,this.shadow.material.opacity=.85/(1+1.35*this.h),this.wave-=e,this.pose.update(this.model,t,e,s,this.sitting&&!this.flight.airborne,this.wave>0,this.h,this.up),this.model.body.updateMatrix(),this.model.legs.forEach((d,f)=>{const x=this.contacts[f];d.updateMatrix(),x.position.set(0,-.216,.027).applyMatrix4(d.matrix).applyMatrix4(this.model.body.matrix),x.material.opacity=Math.max(0,.75-(Math.max(0,x.position.y-.26)+this.h)*3),x.quaternion.copy(this.shadow.quaternion);const{x:g,z:m}=x.position;x.position.y=.012-u-(h.x*g+h.z*m)/h.y})}}const sr=new Bc,Vh=new P;function Mv(i,t,e){sr.origin.copy(t);for(const n of[.38,1.94]){sr.direction.copy(e).sub(t),sr.direction.y+=n;const r=sr.direction.lengthSq();if(sr.direction.normalize(),sr.intersectBox(i,Vh)&&Vh.distanceToSquared(t)<r)return!0}return i.containsPoint(t)}function yv(i,t,e,n){const r=e.clone().sub(t);r.y=0;for(const s of i){const{radius:o,top:a,base:c,trunk:l,volumes:h}=s.userData.occluder;if(h){s.visible=!h.some(g=>Mv(g,t,n));continue}const u=s.position.clone().sub(t);u.y=0;const d=qt.clamp(u.dot(r)/r.lengthSq(),0,1),f=t.y*(1-d)+e.y*d-s.position.y,x=u.distanceTo(r.clone().multiplyScalar(d));s.visible=d===1||f>a||x>(f<c?l:o)}}class bv{constructor(t){jt(this,"camera",new cn(31,1,.05,210));jt(this,"center",new P(0,1.47,0));jt(this,"yaw",0);jt(this,"pitch",.131);jt(this,"zoom",1);jt(this,"distance",9);jt(this,"groupWidth",4.8);jt(this,"lift",0);jt(this,"vista");jt(this,"cancelDrag");const e=new Map;this.cancelDrag=()=>{for(const n of e.keys())t.hasPointerCapture(n)&&t.releasePointerCapture(n);e.clear()},t.onpointerdown=n=>{t.setPointerCapture(n.pointerId),e.set(n.pointerId,[n.clientX,n.clientY])},t.onlostpointercapture=n=>e.delete(n.pointerId),t.onpointermove=n=>{const r=e.get(n.pointerId);if(r){if(this.vista=void 0,e.size===1)this.yaw-=(n.clientX-r[0])*.006,this.pitch=qt.clamp(this.pitch+(n.clientY-r[1])*.004,-.035-this.lift,1.14-this.lift);else{const s=[...e.values()].find(o=>o!==r);this.scale(Math.hypot(n.clientX-s[0],n.clientY-s[1])/Math.max(1,Math.hypot(r[0]-s[0],r[1]-s[1])))}e.set(n.pointerId,[n.clientX,n.clientY])}},t.onwheel=n=>{n.preventDefault();const r=n.deltaMode===1?16:n.deltaMode===2?t.clientHeight:1;this.scale(Math.exp(-n.deltaY*r*vf()*.001))}}framePlace(t){this.vista=t}approach(t,e){if(!this.vista||t>7)return;const{yaw:n,pitch:r,zoom:s}=this.vista,o=n-this.yaw;this.yaw+=Math.atan2(Math.sin(o),Math.cos(o))*(1-Math.exp(-e*2.15)),this.pitch=qt.damp(this.pitch,r,2.3,e),this.zoom=qt.damp(this.zoom,s,2.3,e),t===0&&(this.vista=void 0)}scale(t){this.vista=void 0,this.zoom=qt.clamp(this.zoom*t,rr.minZoom,rr.maxZoom)}update(t,e,n,r){const s=this.camera,o=1-qt.smoothstep(this.zoom,rr.minZoom,rr.wideStart),a=o*(1-qt.smoothstep(Math.hypot(t.x-us.x,t.z-us.z),6,12))*2.28,c=.55*(1-qt.smoothstep(this.zoom,1,1.6)),l=Math.max(0,r-c),h=Ae(t.x,t.z)+(n&&!r?1.17:1.49)+a+l;this.center.lerp(new P(t.x,h,t.z),1-Math.exp(-e*6)),r>0&&this.center.y>h&&(this.center.y=qt.damp(this.center.y,h,6,e)),this.center.y=Math.max(this.center.y,Ae(this.center.x,this.center.z)+.92),this.lift=qt.damp(this.lift,o*rr.wideLift,9,e);const u=qt.clamp(this.pitch+this.lift,-.035,1.14);this.pitch=Math.max(this.pitch,-.035-this.lift);const d=new P().setFromSphericalCoords(1,Math.PI/2-u,this.yaw),f=this.groupWidth/(2*s.aspect*Math.tan(qt.degToRad(s.fov/2))),x=Math.max(rr.distance,f)/this.zoom;let g=x;for(const[p,y]of Ii){const v=new P(p,0,y).sub(this.center);v.y=0;const E=v.dot(d);E>0&&E<g+1&&v.lengthSq()-E*E<1.1&&(g=Math.min(g,Math.max(6.6,f/this.zoom,E-1)))}g=qt.lerp(g,x,o),this.distance=qt.damp(this.distance,g,9,e),s.position.copy(this.center).addScaledVector(d,this.distance);const m=s.position;for(let p=1;p<=16;p++){const y=p/16,v=qt.lerp(this.center.x,m.x,y),E=qt.lerp(this.center.z,m.z,y),C=Ae(v,E)+.45;m.y=Math.max(m.y,this.center.y+(C-this.center.y)/y)}s.lookAt(this.center)}}const Ci=new Set,lr=new P,Sv=new P(0,1,0),wc=[["ArrowUp","KeyW","前進"],["ArrowLeft","KeyA","向左"],["ArrowDown","KeyS","後退"],["ArrowRight","KeyD","向右"]],co=new Map,ei=new Map,Xr=new Map;function Ev(i,t){return Ci.has(i)||(Xr.get(i)??0)>t||ei.size>0&&Array.from(ei.values()).includes(i)}function wv(i,t){window.onkeydown=c=>{if(c.key==="Escape"){c.preventDefault(),c.repeat||i("Escape");return}if(t()||c.metaKey||c.ctrlKey||c.altKey||((c.code==="Space"||c.code==="Tab"||co.has(c.code))&&c.preventDefault(),c.repeat))return;const l=D1(c.code);if(l!==c.code){i(l);return}Ci.add(c.code);const h=wc.find(([u,d])=>c.code===u||Xn.id==="wasd"&&c.code===d);h&&Xr.set(h[0],performance.now()+60),i(c.code)},window.onkeyup=c=>Ci.delete(c.code);const e=()=>{Ci.clear(),Xr.clear(),a(),co.forEach(c=>c.classList.remove("down")),document.querySelectorAll("button, #pad").forEach(c=>{for(const l of ei.keys())c.hasPointerCapture(l)&&c.releasePointerCapture(l)}),ei.clear()};window.onblur=e;const n=document.querySelector("#arrows");for(const[c,,l]of wc){const h=document.createElement("button");h.id=c,h.title=l,h.setAttribute("aria-label",l),h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',h.onpointerdown=u=>{u.button===0&&(h.setPointerCapture(u.pointerId),ei.set(u.pointerId,c),Xr.set(c,performance.now()+110))},h.onlostpointercapture=u=>ei.delete(u.pointerId),h.onclick=u=>{u.detail===0&&Xr.set(c,performance.now()+110)},n.append(h),co.set(c,h)}const r=document.querySelector("#pad"),s=r.firstElementChild;r.onpointerdown=c=>{ei.set(c.pointerId,"pad"),r.setPointerCapture(c.pointerId),o(c)};function o(c){if(!r.hasPointerCapture(c.pointerId))return;const l=r.getBoundingClientRect();lr.set(c.clientX-l.x-l.width/2,0,c.clientY-l.y-l.height/2).multiplyScalar(1/36).clampLength(0,1),s.style.transform="translate("+lr.x*31+"px,"+lr.z*31+"px)"}function a(){lr.setScalar(0),s.style.transform=""}return r.onpointermove=o,r.onlostpointercapture=c=>{ei.delete(c.pointerId),a()},e}function Tv(i){const t=performance.now(),[e,n,r,s]=wc.map(([c,l])=>{const h=Ev(c,t)||Xn.id==="wasd"&&Ci.has(l),u=co.get(c);return u.classList.contains("down")!==h&&u.classList.toggle("down",h),Number(h)}),o=new P(s-n,0,r-e).add(lr).clampLength(0,1),a=Ci.has("ShiftLeft")||Ci.has("ShiftRight")||lr.length()>.9;return o.applyAxisAngle(Sv,i).multiplyScalar(a?6:3)}function wa(i){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+i+"</svg>"}function Av(i){const t=document.querySelector("#views");t.innerHTML=Ui.map(({name:o,portrait:a},c)=>`<button aria-label="操控${o}" title="操控${o} (${c<9?c+1:"Tab"})"><svg viewBox="0 0 40 40">${a}</svg></button>`).join(""),t.addEventListener("wheel",o=>{t.scrollWidth<=t.clientWidth||Math.abs(o.deltaX)>Math.abs(o.deltaY)||(o.preventDefault(),t.scrollLeft+=o.deltaY)},{passive:!1});const e=o=>{[...t.children].forEach((c,l)=>c.setAttribute("aria-pressed",String(o===l)));const a=t.children[o];(a.offsetLeft<t.scrollLeft||a.offsetLeft+a.offsetWidth>t.clientWidth+t.scrollLeft)&&(t.scrollLeft=a.offsetLeft-(t.clientWidth-a.offsetWidth)/2)};e(0),[...t.children].forEach((o,a)=>o.addEventListener("click",()=>i("Digit"+(a+1))));const n=document.querySelector("#spin"),r=document.querySelector("#full");n.innerHTML=wa('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/><circle cx="12" cy="12" r="2"/>'),n.onclick=()=>i("KeyC"),r.innerHTML=wa('<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>'),r.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{document.body.classList.toggle("clean")}};const s=document.querySelector("#actions");for(const[o,a,c]of[["jump","跳躍","M12 16V3m-6 6 6-6 6 6M6 17q-8 4 6 4t6-4"],["sit","坐下","M5 6h14v6H5zM3 15h18v2H3zM6 17v4m12-4v4M8 6V4m8 2V4M8 12v3m8-3v3"],["wave","揮手","M6 13 4 9a1.4 1.4 0 0 1 2.5-1.3l2.3 4.1-3-7a1.4 1.4 0 0 1 2.6-1l3.2 6.8L9.4 4a1.4 1.4 0 0 1 2.7-.9l2.4 6.8-1-4a1.4 1.4 0 1 1 2.7-.7l2.4 8 1-2a1.6 1.6 0 0 1 2.8 1.5L20 18q-6 9-14-5M2 16q1 4 5 6M19 2l2 3"]]){const l=document.createElement("button");l.dataset.action=o,l.setAttribute("aria-label",a),l.innerHTML=wa('<path d="'+c+'"/>')+a+"<kbd></kbd>",l.onclick=()=>i(o),s.append(l)}return e}const to=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
  <rect x="1.5" y="4.5" width="21" height="15" rx="3.5"/>
  <path d="M5.5 9h.2m4.1 0h.2m4 0h.2m4.1 0h.2M5.5 12.2h.2m4.1 0h.2m4 0h.2m4.1 0h.2M8 15.5h8"/>
</svg>`;function Cv(i,t){const e=document.querySelector("#keyboard");e.innerHTML=to;const n=document.createElement("dialog");n.id="shortcuts",n.setAttribute("aria-labelledby","shortcuts-title"),n.innerHTML=`<section>
    <div class="shortcut-title"><h2 id="shortcuts-title">${to}鍵盤配置</h2>
    <button type="button" aria-label="關閉鍵盤配置">
      <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
    </button></div>
    <div class="system-options">
      ${Ta.map(c=>`<div class="preference" role="group" aria-label="${Yr[c].label}">
        <span>${Yr[c].label}</span>
        ${Yr[c].choices.map((l,h)=>`<label>
        <input type="radio" name="${c}" value="${h}" ${h===_f(c)?"checked":""}>
        <span>${l}</span></label>`).join("")}
      </div>`).join("")}
      <h3>${to}鍵盤配置</h3>
    </div>
    <div class="shortcut-row" aria-hidden="true"><span></span><span>移動</span><span>跳躍</span><span>坐下</span><span>揮手</span></div>
    ${Kr.map(({id:c,move:l,jump:h,sit:u,wave:d})=>{const[f,x,g]=[h,u,d].map(Qr);return`<button type="button" class="shortcut-row" data-layout="${c}"
        aria-label="${l}移動，${f} 跳躍，${x} 坐下，${g} 揮手">
        <span class="choice-mark"></span><span>${l}</span>
        <kbd>${f}</kbd><kbd>${x}</kbd><kbd>${g}</kbd></button>`}).join("")}
    <button class="settings-done" type="button">完成</button>
  </section>`,document.body.append(n);for(const c of Ta)n.querySelectorAll(`input[name="${c}"]`).forEach((h,u)=>{h.onchange=()=>{gf(c,u),c==="quality"&&t()}});const r=n.querySelectorAll("[data-layout]");function s(){r.forEach(c=>c.setAttribute("aria-pressed",String(c.dataset.layout===Xn.id)));for(const c of["jump","sit","wave"]){const l=document.querySelector(`#actions [data-action="${c}"]`),h=Qr(Xn[c]);l.querySelector("kbd").textContent=h,l.setAttribute("aria-keyshortcuts",h)}}s(),r.forEach((c,l)=>{c.onclick=()=>{L1(Kr[l]),s(),n.classList.contains("system")||n.close()}});const o=n.querySelector(".shortcut-title button"),a=c=>{i(),n.classList.toggle("system",c);const l=n.querySelector("h2");if(l.innerHTML=c?"系統設定":to+"鍵盤配置",o.setAttribute("aria-label",c?"關閉系統設定":"關閉鍵盤配置"),n.showModal(),c){n.scrollTop=0,o.focus({preventScroll:!0});return}n.querySelector('[aria-pressed="true"]').focus({preventScroll:!0})};return o.onclick=()=>n.close(),n.querySelector(".settings-done").onclick=()=>n.close(),n.onclick=c=>{c.target===n&&n.close()},n.onkeydown=c=>c.stopPropagation(),e.onclick=()=>a(!1),{showSystem:()=>a(!0),get open(){return n.open}}}const nl=document.querySelector("#stage"),Ri=new R1({canvas:nl,antialias:!0});Ri.shadowMap.enabled=!0;Ri.shadowMap.type=qh;const xn=new j0,oe=new bv(nl);xn.fog=new Vc(16774879,.013);const ui=new Eu(16772821,3.03);ui.position.set(-11,12,6.5);ui.castShadow=!0;ui.shadow.mapSize.set(2048,2048);Object.assign(ui.shadow.camera,{left:-28,right:28,top:28,bottom:-28,far:68});ui.shadow.normalBias=.012;ui.shadow.bias=-12e-5;ui.position.multiplyScalar(2);xn.add(ui,new zd(14019071,16771798,1.46));const tf=new Eu(16773081,.69);tf.position.set(2,3,-5);xn.add(tf);const{animateWorld:Gh,grass:Rv}=dv(xn),br=new d_(xn),ef=xn.children.filter(i=>i.userData.occluder),De=Ui.map(i=>new vv(Y1(xn,i)));let Ie=0,yi=0,Hh=performance.now();function il(){return De.filter((i,t)=>t!==Ie).map(i=>i.pos)}let bs=il();function nf(){const i=De[Ie].pos,t=i.clone();let e=1,n=0;const r=1-qt.smoothstep(oe.zoom,1,1.62);for(const s of bs){const o=i.x-s.x,a=i.z-s.z,c=o*Math.sin(oe.yaw)+a*Math.cos(oe.yaw),l=Math.hypot(o,a,Math.max(0,c)*1.25),h=r*(1-qt.smoothstep(l,4.25,6.25));t.addScaledVector(s,h),e+=h,n+=h}return oe.groupWidth=4.8+2.28*qt.smoothstep(n,1,2),t.multiplyScalar(1/e)}const Pv=p_(xn);window.addEventListener("pagehide",()=>{Gn.open||F1(De,Ie)});function Tc(i){if(br.cancel(),i!==Ie){const t=De[Ie];t.velocity.setScalar(0),t.wave=0,t.pose.stuffing.held=!1,Ie=i,bs=il()}of(Ie)}function rf(i,t){oe.framePlace(t),br.start(De[Ie],i,bs)}const qr=l_(()=>rl("Escape"),rf);function sf(){Dv(),oe.cancelDrag(),Lv(),De[Ie].velocity.setScalar(0)}function rl(i){if(!Gn.open){if(i==="Escape"){qr.open?qr.close():(br.cancel(),sf(),qr.show(De.map(t=>t.pos),Ie));return}if(!qr.open){if(i==="Tab"&&Tc((Ie+1)%De.length),i.startsWith("Digit")){const t=Number(i.slice(5))-1;Number.isInteger(t)&&t>=0&&t<De.length&&Tc(t)}i==="sit"&&(br.cancel(),De[Ie].sitting=!De[Ie].sitting),i==="wave"&&(De[Ie].wave=1.85),i==="jump"&&(De[Ie].sitting=!1,De[Ie].jump()),i==="KeyC"&&(oe.framePlace(),oe.yaw=0,oe.pitch=.131,oe.zoom=1)}}}const of=Av(rl),af=Cv(sf,ol),Gn=z1(De,xn.children,af.showSystem,()=>{Ie=O1(De),bs=il(),of(Ie),oe.center.copy(nf()),oe.center.y=Ae(oe.center.x,oe.center.z)+1.49}),sl=()=>Gn.open||qr.open||af.open,Lv=wv(rl,sl),Dv=h_(nl,oe.camera,De,Rv,ef,Tc,rf);function ol(){Ri.setPixelRatio(Mf(devicePixelRatio)),Ri.setSize(innerWidth,innerHeight),oe.camera.aspect=innerWidth/innerHeight,oe.camera.fov=qt.clamp(qt.radToDeg(2*Math.atan(.367/oe.camera.aspect)),31,81),oe.camera.updateProjectionMatrix(),Gn.open?Gn.resize(oe.camera.aspect):sl()&&Ri.render(xn,oe.camera)}window.addEventListener("resize",ol);ol();function lo(i){const t=qt.clamp((i-Hh)/1e3,0,.05);if(Hh=i,Gn.open){yi+=t,Gn.animate(yi,t),Gh(yi),Ri.render(xn,Gn.camera),Gn.ready(),requestAnimationFrame(lo);return}if(sl()){requestAnimationFrame(lo);return}yi+=t;const e=De[Ie],n=Tv(oe.yaw);br.steer(e,n,yi,oe.camera);const r=br.target;if(r?oe.approach(Math.hypot(e.pos.x-r.x,e.pos.z-r.z),t):oe.framePlace(),n.lengthSq()>.001&&(e.sitting=!1),De.forEach((o,a)=>{const c=yi+a*.56;a===Ie?o.tick(c,t,n,bs):o.tick(c,t)}),(e.sitting||e.wave>0)&&n.lengthSq()===0){const o=e.model.root,a=oe.yaw-o.rotation.y;o.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-t*9))}Pv(e.pos.x,e.pos.z),oe.update(nf(),t,e.sitting,e.h),Gh(yi);const s=oe.camera.position;for(const o of De){const a=s.distanceToSquared(o.pos)<361;for(const c of o.model.pile)c.visible=a}yv(ef,s,oe.center,e.pos),Ri.render(xn,oe.camera),requestAnimationFrame(lo)}requestAnimationFrame(lo);
