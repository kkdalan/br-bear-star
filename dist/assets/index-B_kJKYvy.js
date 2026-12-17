(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const fu="BrBearCity.preferences",js={quality:{label:"畫面品質",choices:["省電","標準","精細"]},speed:{label:"滾輪縮放",choices:["慢速","標準","快速"]}},gs={quality:1,speed:1},Oa=Object.keys(js);try{const i=JSON.parse(localStorage.getItem(fu)||"null");for(const t of Oa){const e=i?.[t];Number.isInteger(e)&&js[t].choices[e]!==void 0&&(gs[t]=e)}}catch{}function k0(i,t){gs[i]=t;try{localStorage.setItem(fu,JSON.stringify(gs))}catch{}}function V0(i){return gs[i]}const G0=()=>[.55,1,1.6][gs.speed];function H0(i){return[Math.min(1,.8*i),Math.min(1.7,i),Math.min(2,i*1.35)][gs.quality]}const go=document.getElementById("boot"),sr=go.querySelectorAll(".paw-trail svg");let Il=1,za=Vc(sr[0]);async function Vc(i){await Promise.allSettled(i.getAnimations().map(t=>t.finished))}function du(i){for(;Il<i;){const t=Il++;za=za.then(()=>(sr[t].classList.add("landed"),go.setAttribute("aria-valuenow",String(t+1)),Vc(sr[t])))}}function Rr(i){return du(i),new Promise(t=>requestAnimationFrame(()=>setTimeout(t,0)))}const vr={modulesReady:()=>Rr(2),rendererReady:()=>Rr(3),islandReady:()=>Rr(4),friendsReady:(i,t)=>Rr(4+Math.floor((sr.length-5)*i/t)),async firstFrameReady(i){du(sr.length),await za,i(),await Vc(go),go.remove()}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gc="181",W0=0,Ul=1,X0=2,pu=1,mu=2,kn=3,fi=0,$e=1,pn=2,Wn=0,ps=1,Nl=2,Fl=3,Ol=4,q0=5,Ri=100,Y0=101,$0=102,Z0=103,j0=104,J0=200,K0=201,Q0=202,tf=203,Ba=204,ka=205,ef=206,nf=207,sf=208,rf=209,of=210,af=211,cf=212,lf=213,hf=214,Va=0,Ga=1,Ha=2,_s=3,Wa=4,Xa=5,qa=6,Ya=7,Hc=0,uf=1,ff=2,hi=0,df=1,pf=2,mf=3,xf=4,gf=5,_f=6,vf=7,xu=300,vs=301,Ms=302,$a=303,Za=304,Uo=306,ys=1e3,Gn=1001,ja=1002,hn=1003,Mf=1004,Pr=1005,Ke=1006,Yo=1007,ai=1008,yf=1008,Pn=1009,gu=1010,_u=1011,rr=1012,Wc=1013,Ui=1014,Tn=1015,Es=1016,Xc=1017,qc=1018,or=1020,vu=35902,Mu=35899,yu=1021,bu=1022,bn=1023,ar=1026,cr=1027,No=1028,Yc=1029,$c=1030,Zc=1031,jc=1033,ao=33776,co=33777,lo=33778,ho=33779,Ja=35840,Ka=35841,Qa=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,cc=37812,lc=37813,hc=37814,uc=37815,fc=37816,dc=37817,pc=37818,mc=37819,xc=37820,gc=37821,_c=36492,vc=36494,Mc=36495,yc=36283,bc=36284,Sc=36285,wc=36286,bf=3200,Sf=3201,Jc=0,wf=1,ri="",Ge="srgb",bs="srgb-linear",_o="linear",ue="srgb",Gi=7680,zl=519,Ef=512,Tf=513,Af=514,Su=515,Cf=516,Rf=517,Pf=518,Lf=519,Ec=35044,Bl="300 es",An=2e3,vo=2001;function wu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Df(){const i=Mo("canvas");return i.style.display="block",i}const kl={};function yo(...i){const t="THREE."+i.shift();console.log(t,...i)}function Gt(...i){const t="THREE."+i.shift();console.warn(t,...i)}function ve(...i){const t="THREE."+i.shift();console.error(t,...i)}function lr(...i){const t=i.join(" ");t in kl||(kl[t]=!0,Gt(...i))}function If(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}class Ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vl=1234567;const Js=Math.PI/180,hr=180/Math.PI;function Rn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Kc(i,t){return(i%t+t)%t}function Uf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Nf(i,t,e){return i!==t?(e-i)/(t-i):0}function Ks(i,t,e){return(1-e)*i+e*t}function Ff(i,t,e,n){return Ks(i,t,1-Math.exp(-e*n))}function Of(i,t=1){return t-Math.abs(Kc(i,t*2)-t)}function zf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function kf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vf(i,t){return i+Math.random()*(t-i)}function Gf(i){return i*(.5-Math.random())}function Hf(i){i!==void 0&&(Vl=i);let t=Vl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wf(i){return i*Js}function Xf(i){return i*hr}function qf(i){return(i&i-1)===0&&i!==0}function Yf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $f(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*f,a*h,a*l);break;default:Gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Vt={DEG2RAD:Js,RAD2DEG:hr,generateUUID:Rn,clamp:Zt,euclideanModulo:Kc,mapLinear:Uf,inverseLerp:Nf,lerp:Ks,damp:Ff,pingpong:Of,smoothstep:zf,smootherstep:Bf,randInt:kf,randFloat:Vf,randFloatSpread:Gf,seededRandom:Hf,degToRad:Wf,radToDeg:Xf,isPowerOfTwo:qf,ceilPowerOfTwo:Yf,floorPowerOfTwo:$f,setQuaternionFromProperEuler:Zf,normalize:ae,denormalize:yn};class nt{constructor(t=0,e=0){nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class cn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],x=r[o+2],g=r[o+3];if(a<=0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a>=1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=g;return}if(u!==g||c!==d||l!==f||h!==x){let m=c*d+l*f+h*x+u*g;m<0&&(d=-d,f=-f,x=-x,g=-g,m=-m);let p=1-a;if(m<.9995){const v=Math.acos(m),_=Math.sin(v);p=Math.sin(p*v)/_,a=Math.sin(a*v)/_,c=c*p+d*a,l=l*p+f*a,h=h*p+x*a,u=u*p+g*a}else{c=c*p+d*a,l=l*p+f*a,h=h*p+x*a,u=u*p+g*a;const v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+h*u+c*f-l*d,t[e+1]=c*x+h*d+l*u-a*f,t[e+2]=l*x+h*f+a*d-c*u,t[e+3]=h*x-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:Gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e<=0)return this;if(e>=1)return this.copy(t);let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){const l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $o.copy(this).projectOnVector(t),this.sub($o)}reflect(t){return this.sub($o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $o=new P,Gl=new cn;class qt{constructor(t,e,n,s,r,o,a,c,l){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],g=s[0],m=s[3],p=s[6],v=s[1],_=s[4],S=s[7],C=s[2],M=s[5],R=s[8];return r[0]=o*g+a*v+c*C,r[3]=o*m+a*_+c*M,r[6]=o*p+a*S+c*R,r[1]=l*g+h*v+u*C,r[4]=l*m+h*_+u*M,r[7]=l*p+h*S+u*R,r[2]=d*g+f*v+x*C,r[5]=d*m+f*_+x*M,r[8]=d*p+f*S+x*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,x=e*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/x;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=d*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=f*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zo.makeScale(t,e)),this}rotate(t){return this.premultiply(Zo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Zo=new qt,Hl=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wl=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jf(){const i={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=Xn(s.r),s.g=Xn(s.g),s.b=Xn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ri?_o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return lr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return lr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bs]:{primaries:t,whitePoint:n,transfer:_o,toXYZ:Hl,fromXYZ:Wl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Hl,fromXYZ:Wl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}const ee=jf();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hi;class Jf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hi===void 0&&(Hi=Mo("canvas")),Hi.width=t.width,Hi.height=t.height;const s=Hi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Mo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return Gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kf=0;class Qc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Rn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jo(s[o].image)):r.push(jo(s[o]))}else r=jo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function jo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Gt("Texture: Unable to serialize Texture."),{})}let Qf=0;const Jo=new P;class We extends Ts{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=Gn,s=Gn,r=Ke,o=ai,a=bn,c=Pn,l=We.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Rn(),this.name="",this.source=new Qc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jo).x}get height(){return this.source.getSize(Jo).y}get depth(){return this.source.getSize(Jo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Gt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Gt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ys:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ys:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=xu;We.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,n=0,s=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,S=(f+1)/2,C=(p+1)/2,M=(h+d)/4,R=(u+g)/4,D=(x+m)/4;return _>S&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=R/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=D/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=R/r,s=D/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class td extends Ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new We(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends td{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Eu extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ed extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jn{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lr.copy(n.boundingBox)),Lr.applyMatrix4(t.matrixWorld),this.union(Lr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),Dr.subVectors(this.max,Ds),Wi.subVectors(t.a,Ds),Xi.subVectors(t.b,Ds),qi.subVectors(t.c,Ds),Jn.subVectors(Xi,Wi),Kn.subVectors(qi,Xi),Mi.subVectors(Wi,qi);let e=[0,-Jn.z,Jn.y,0,-Kn.z,Kn.y,0,-Mi.z,Mi.y,Jn.z,0,-Jn.x,Kn.z,0,-Kn.x,Mi.z,0,-Mi.x,-Jn.y,Jn.x,0,-Kn.y,Kn.x,0,-Mi.y,Mi.x,0];return!Ko(e,Wi,Xi,qi,Dr)||(e=[1,0,0,0,1,0,0,0,1],!Ko(e,Wi,Xi,qi,Dr))?!1:(Ir.crossVectors(Jn,Kn),e=[Ir.x,Ir.y,Ir.z],Ko(e,Wi,Xi,qi,Dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const In=[new P,new P,new P,new P,new P,new P,new P,new P],_n=new P,Lr=new jn,Wi=new P,Xi=new P,qi=new P,Jn=new P,Kn=new P,Mi=new P,Ds=new P,Dr=new P,Ir=new P,yi=new P;function Ko(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){yi.fromArray(i,r);const a=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),c=t.dot(yi),l=e.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const nd=new jn,Is=new P,Qo=new P;class Mr{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):nd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);const e=Is.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(Qo)),this.expandByPoint(Is.copy(t.center).sub(Qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Un=new P,ta=new P,Ur=new P,Qn=new P,ea=new P,Nr=new P,na=new P;class tl{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ta.copy(t).add(e).multiplyScalar(.5),Ur.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(ta);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ur),a=Qn.dot(this.direction),c=-Qn.dot(Ur),l=Qn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){const g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ta).addScaledVector(Ur,d),f}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){ea.subVectors(e,t),Nr.subVectors(n,t),na.crossVectors(ea,Nr);let o=this.direction.dot(na),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qn.subVectors(this.origin,t);const c=a*this.direction.dot(Nr.crossVectors(Qn,Nr));if(c<0)return null;const l=a*this.direction.dot(ea.cross(Qn));if(l<0||c+l>o)return null;const h=-a*Qn.dot(na);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class se{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,x,g,m){se.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,x,g,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,x,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new se().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),o=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,x=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+x*l,e[5]=d-g*l,e[9]=-a*c,e[2]=g-d*l,e[6]=x+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,x=l*h,g=l*u;e[0]=d+g*a,e[4]=x*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-x,e[6]=g+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,x=l*h,g=l*u;e[0]=d-g*a,e[4]=-o*u,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,x=a*h,g=a*u;e[0]=c*h,e[4]=x*l-f,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=g-d*u,e[8]=x*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+x,e[10]=d-g*u}else if(t.order==="XZY"){const d=o*c,f=o*l,x=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=o*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(id,t,sd)}lookAt(t,e,n){const s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ti.crossVectors(n,sn),ti.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ti.crossVectors(n,sn)),ti.normalize(),Fr.crossVectors(sn,ti),s[0]=ti.x,s[4]=Fr.x,s[8]=sn.x,s[1]=ti.y,s[5]=Fr.y,s[9]=sn.y,s[2]=ti.z,s[6]=Fr.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],g=n[6],m=n[10],p=n[14],v=n[3],_=n[7],S=n[11],C=n[15],M=s[0],R=s[4],D=s[8],w=s[12],b=s[1],L=s[5],U=s[9],z=s[13],V=s[2],G=s[6],X=s[10],it=s[14],W=s[3],st=s[7],at=s[11],bt=s[15];return r[0]=o*M+a*b+c*V+l*W,r[4]=o*R+a*L+c*G+l*st,r[8]=o*D+a*U+c*X+l*at,r[12]=o*w+a*z+c*it+l*bt,r[1]=h*M+u*b+d*V+f*W,r[5]=h*R+u*L+d*G+f*st,r[9]=h*D+u*U+d*X+f*at,r[13]=h*w+u*z+d*it+f*bt,r[2]=x*M+g*b+m*V+p*W,r[6]=x*R+g*L+m*G+p*st,r[10]=x*D+g*U+m*X+p*at,r[14]=x*w+g*z+m*it+p*bt,r[3]=v*M+_*b+S*V+C*W,r[7]=v*R+_*L+S*G+C*st,r[11]=v*D+_*U+S*X+C*at,r[15]=v*w+_*z+S*it+C*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],g=t[7],m=t[11],p=t[15];return x*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+g*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],g=t[13],m=t[14],p=t[15],v=u*m*l-g*d*l+g*c*f-a*m*f-u*c*p+a*d*p,_=x*d*l-h*m*l-x*c*f+o*m*f+h*c*p-o*d*p,S=h*g*l-x*u*l+x*a*f-o*g*f-h*a*p+o*u*p,C=x*u*c-h*g*c-x*a*d+o*g*d+h*a*m-o*u*m,M=e*v+n*_+s*S+r*C;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/M;return t[0]=v*R,t[1]=(g*d*r-u*m*r-g*s*f+n*m*f+u*s*p-n*d*p)*R,t[2]=(a*m*r-g*c*r+g*s*l-n*m*l-a*s*p+n*c*p)*R,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*R,t[4]=_*R,t[5]=(h*m*r-x*d*r+x*s*f-e*m*f-h*s*p+e*d*p)*R,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*p-e*c*p)*R,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*R,t[8]=S*R,t[9]=(x*u*r-h*g*r-x*n*f+e*g*f+h*n*p-e*u*p)*R,t[10]=(o*g*r-x*a*r+x*n*l-e*g*l-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*R,t[12]=C*R,t[13]=(h*g*s-x*u*s+x*n*d-e*g*d-h*n*m+e*u*m)*R,t[14]=(x*a*s-o*g*s-x*n*c+e*g*c+o*n*m-e*a*m)*R,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,x=r*u,g=o*h,m=o*u,p=a*u,v=c*l,_=c*h,S=c*u,C=n.x,M=n.y,R=n.z;return s[0]=(1-(g+p))*C,s[1]=(f+S)*C,s[2]=(x-_)*C,s[3]=0,s[4]=(f-S)*M,s[5]=(1-(d+p))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(x+_)*R,s[9]=(m-v)*R,s[10]=(1-(d+g))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Yi.set(s[0],s[1],s[2]).length();const o=Yi.set(s[4],s[5],s[6]).length(),a=Yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);const l=1/r,h=1/o,u=1/a;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,e.setFromRotationMatrix(vn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=An,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===An)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===vo)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=An,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===An)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===vo)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Yi=new P,vn=new se,id=new P(0,0,0),sd=new P(1,1,1),ti=new P,Fr=new P,sn=new P,Xl=new se,ql=new cn;class tn{constructor(t=0,e=0,n=0,s=tn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ql.setFromEuler(this),this.setFromQuaternion(ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}tn.DEFAULT_ORDER="XYZ";class el{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let rd=0;const Yl=new P,$i=new cn,Nn=new se,Or=new P,Us=new P,od=new P,ad=new cn,$l=new P(1,0,0),Zl=new P(0,1,0),jl=new P(0,0,1),Jl={type:"added"},cd={type:"removed"},Zi={type:"childadded",child:null},ia={type:"childremoved",child:null};class Ce extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new P,e=new tn,n=new cn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new qt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new el,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis($l,t)}rotateY(t){return this.rotateOnAxis(Zl,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return Yl.copy(t).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($l,t)}translateY(t){return this.translateOnAxis(Zl,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Or.copy(t):Or.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Us,Or,this.up):Nn.lookAt(Or,Us,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Nn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jl),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cd),ia.child=t,this.dispatchEvent(ia),ia.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jl),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,od),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,ad,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ce.DEFAULT_UP=new P(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new P,Fn=new P,sa=new P,On=new P,ji=new P,Ji=new P,Kl=new P,ra=new P,oa=new P,aa=new P,ca=new Ae,la=new Ae,ha=new Ae;class mn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mn.subVectors(s,e),Fn.subVectors(n,e),sa.subVectors(t,e);const o=Mn.dot(Mn),a=Mn.dot(Fn),c=Mn.dot(sa),l=Fn.dot(Fn),h=Fn.dot(sa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,On)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,On.x),c.addScaledVector(o,On.y),c.addScaledVector(a,On.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ca.setScalar(0),la.setScalar(0),ha.setScalar(0),ca.fromBufferAttribute(t,e),la.fromBufferAttribute(t,n),ha.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ca,r.x),o.addScaledVector(la,r.y),o.addScaledVector(ha,r.z),o}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),Fn.subVectors(t,e),Mn.cross(Fn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),Mn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return mn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ji.subVectors(s,n),Ji.subVectors(r,n),ra.subVectors(t,n);const c=ji.dot(ra),l=Ji.dot(ra);if(c<=0&&l<=0)return e.copy(n);oa.subVectors(t,s);const h=ji.dot(oa),u=Ji.dot(oa);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ji,o);aa.subVectors(t,r);const f=ji.dot(aa),x=Ji.dot(aa);if(x>=0&&f<=x)return e.copy(r);const g=f*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Ji,a);const m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Kl.subVectors(r,s),a=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(Kl,a);const p=1/(m+g+d);return o=g*p,a=d*p,e.copy(n).addScaledVector(ji,o).addScaledVector(Ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},zr={h:0,s:0,l:0};function ua(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Kc(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ua(o,r,t+1/3),this.g=ua(o,r,t),this.b=ua(o,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&Gt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Gt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Gt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=Tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Gt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ee.workingToColorSpace(Ve.copy(this),t),Math.round(Zt(Ve.r*255,0,255))*65536+Math.round(Zt(Ve.g*255,0,255))*256+Math.round(Zt(Ve.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Ve.copy(this),e);const n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Ge){ee.workingToColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,s=Ve.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(zr);const n=Ks(ei.h,zr.h,e),s=Ks(ei.s,zr.s,e),r=Ks(ei.l,zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new zt;zt.NAMES=Tu;let ld=0;class zi extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=ps,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=ka,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Gt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Gt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ba&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class xi extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new P,Br=new nt;let hd=0;class ze{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ec,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ec&&(t.usage=this.usage),t}}class Au extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Cu extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Jt extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ud=0;const fn=new se,fa=new Ce,Ki=new P,rn=new jn,Ns=new jn,Oe=new P;class Re extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wu(t)?Cu:Au)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return fa.lookAt(t),fa.updateMatrix(),this.applyMatrix4(fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(rn.min,Ns.min),rn.expandByPoint(Oe),Oe.addVectors(rn.max,Ns.max),rn.expandByPoint(Oe)):(rn.expandByPoint(Ns.min),rn.expandByPoint(Ns.max))}rn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Oe.fromBufferAttribute(a,l),c&&(Ki.fromBufferAttribute(t,l),Oe.add(Ki)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ze(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new P,c[D]=new P;const l=new P,h=new P,u=new P,d=new nt,f=new nt,x=new nt,g=new P,m=new P;function p(D,w,b){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,w),x.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),x.sub(d);const L=1/(f.x*x.y-x.x*f.y);isFinite(L)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(L),a[D].add(g),a[w].add(g),a[b].add(g),c[D].add(m),c[w].add(m),c[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,w=v.length;D<w;++D){const b=v[D],L=b.start,U=b.count;for(let z=L,V=L+U;z<V;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const _=new P,S=new P,C=new P,M=new P;function R(D){C.fromBufferAttribute(s,D),M.copy(C);const w=a[D];_.copy(w),_.sub(C.multiplyScalar(C.dot(w))).normalize(),S.crossVectors(M,w);const L=S.dot(c[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,L)}for(let D=0,w=v.length;D<w;++D){const b=v[D],L=b.start,U=b.count;for(let z=L,V=L+U;z<V;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,x=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*h;for(let p=0;p<h;p++)d[x++]=l[f++]}return new ze(d,h,u)}if(this.index===null)return Gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ql=new se,bi=new tl,kr=new Mr,th=new P,Vr=new P,Gr=new P,Hr=new P,da=new P,Wr=new P,eh=new P,Xr=new P;class De extends Ce{constructor(t=new Re,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Wr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(da.fromBufferAttribute(u,t),o?Wr.addScaledVector(da,h):Wr.addScaledVector(da.sub(e),h))}e.add(Wr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(kr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(kr,th)===null||bi.origin.distanceToSquared(th)>(t.far-t.near)**2))&&(Ql.copy(r).invert(),bi.copy(t.ray).applyMatrix4(Ql),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){const m=d[x],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,C=_;S<C;S+=3){const M=a.getX(S),R=a.getX(S+1),D=a.getX(S+2);s=qr(this,p,t,n,l,h,u,M,R,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){const v=a.getX(m),_=a.getX(m+1),S=a.getX(m+2);s=qr(this,o,t,n,l,h,u,v,_,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){const m=d[x],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,C=_;S<C;S+=3){const M=S,R=S+1,D=S+2;s=qr(this,p,t,n,l,h,u,M,R,D),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let m=x,p=g;m<p;m+=3){const v=m,_=m+1,S=m+2;s=qr(this,o,t,n,l,h,u,v,_,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function fd(i,t,e,n,s,r,o,a){let c;if(t.side===$e?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===fi,a),c===null)return null;Xr.copy(a),Xr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Xr);return l<e.near||l>e.far?null:{distance:l,point:Xr.clone(),object:i}}function qr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Vr),i.getVertexPosition(c,Gr),i.getVertexPosition(l,Hr);const h=fd(i,t,e,n,Vr,Gr,Hr,eh);if(h){const u=new P;mn.getBarycoord(eh,Vr,Gr,Hr,u),s&&(h.uv=mn.getInterpolatedAttribute(s,a,c,l,u,new nt)),r&&(h.uv1=mn.getInterpolatedAttribute(r,a,c,l,u,new nt)),o&&(h.normal=mn.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new P,materialIndex:0};mn.getNormal(Vr,Gr,Hr,d.normal),h.face=d,h.barycoord=u}return h}class Bi extends Re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(u,2));function x(g,m,p,v,_,S,C,M,R,D,w){const b=S/R,L=C/D,U=S/2,z=C/2,V=M/2,G=R+1,X=D+1;let it=0,W=0;const st=new P;for(let at=0;at<X;at++){const bt=at*L-z;for(let Ht=0;Ht<G;Ht++){const Yt=Ht*b-U;st[g]=Yt*v,st[m]=bt*_,st[p]=V,l.push(st.x,st.y,st.z),st[g]=0,st[m]=0,st[p]=M>0?1:-1,h.push(st.x,st.y,st.z),u.push(Ht/R),u.push(1-at/D),it+=1}}for(let at=0;at<D;at++)for(let bt=0;bt<R;bt++){const Ht=d+bt+G*at,Yt=d+bt+G*(at+1),Qt=d+(bt+1)+G*(at+1),ne=d+(bt+1)+G*at;c.push(Ht,Yt,ne),c.push(Yt,Qt,ne),W+=6}a.addGroup(f,W,w),f+=W,d+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ss(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(Gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){const t={};for(let e=0;e<i.length;e++){const n=Ss(i[e]);for(const s in n)t[s]=n[s]}return t}function dd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ru(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const pd={clone:Ss,merge:Ye};var md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ln extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Pu extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=An,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new P,nh=new nt,ih=new nt;class an extends Pu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,nh,ih),e.subVectors(ih,nh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Qi=-90,ts=1;class gd extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(Qi,ts,t,e);s.layers=this.layers,this.add(s);const r=new an(Qi,ts,t,e);r.layers=this.layers,this.add(r);const o=new an(Qi,ts,t,e);o.layers=this.layers,this.add(o);const a=new an(Qi,ts,t,e);a.layers=this.layers,this.add(a);const c=new an(Qi,ts,t,e);c.layers=this.layers,this.add(c);const l=new an(Qi,ts,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Lu extends We{constructor(t=[],e=vs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _d extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lu(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bi(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Wn});r.uniforms.tEquirect.value=e;const o=new De(s,r),a=e.minFilter;return e.minFilter===ai&&(e.minFilter=Ke),new gd(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ci extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const vd={type:"move"};class pa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class nl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new nl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Du extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Md{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ec,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qe=new P;class bo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){yo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ze(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new bo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){yo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Iu extends zi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let es;const Fs=new P,ns=new P,is=new P,ss=new nt,Os=new nt,Uu=new se,Yr=new P,zs=new P,$r=new P,sh=new nt,ma=new nt,rh=new nt;class yd extends Ce{constructor(t=new Iu){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Md(e,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new bo(n,3,0,!1)),es.setAttribute("uv",new bo(n,2,3,!1))}this.geometry=es,this.material=t,this.center=new nt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),Uu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-is.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Zr(Yr.set(-.5,-.5,0),is,o,ns,s,r),Zr(zs.set(.5,-.5,0),is,o,ns,s,r),Zr($r.set(.5,.5,0),is,o,ns,s,r),sh.set(0,0),ma.set(1,0),rh.set(1,1);let a=t.ray.intersectTriangle(Yr,zs,$r,!1,Fs);if(a===null&&(Zr(zs.set(-.5,.5,0),is,o,ns,s,r),ma.set(0,1),a=t.ray.intersectTriangle(Yr,$r,zs,!1,Fs),a===null))return;const c=t.ray.origin.distanceTo(Fs);c<t.near||c>t.far||e.push({distance:c,point:Fs.clone(),uv:mn.getInterpolation(Fs,Yr,zs,$r,sh,ma,rh,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Zr(i,t,e,n,s,r){ss.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Os.x=r*ss.x-s*ss.y,Os.y=s*ss.x+r*ss.y):Os.copy(ss),i.copy(t),i.x+=Os.x,i.y+=Os.y,i.applyMatrix4(Uu)}class Fo extends We{constructor(t=null,e=1,n=1,s,r,o,a,c,l=hn,h=hn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oh extends ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const rs=new se,ah=new se,jr=[],ch=new jn,bd=new se,Bs=new De,ks=new Mr;class pi extends De{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),ch.copy(t.boundingBox).applyMatrix4(rs),this.boundingBox.union(ch)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),ks.copy(t.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ks.copy(this.boundingSphere),ks.applyMatrix4(n),t.ray.intersectsSphere(ks)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rs),ah.multiplyMatrices(n,rs),Bs.matrixWorld=ah,Bs.raycast(t,jr);for(let o=0,a=jr.length;o<a;o++){const c=jr[o];c.instanceId=r,c.object=this,e.push(c)}jr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fo(new Float32Array(s*this.count),s,this.count,No,Tn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const xa=new P,Sd=new P,wd=new qt;class Ci{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=xa.subVectors(n,e).cross(Sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(xa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||wd.getNormalMatrix(t),s=this.coplanarPoint(xa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Si=new Mr,Ed=new nt(.5,.5),Jr=new P;class il{constructor(t=new Ci,e=new Ci,n=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],x=r[8],g=r[9],m=r[10],p=r[11],v=r[12],_=r[13],S=r[14],C=r[15];if(s[0].setComponents(l-o,f-h,p-x,C-v).normalize(),s[1].setComponents(l+o,f+h,p+x,C+v).normalize(),s[2].setComponents(l+a,f+u,p+g,C+_).normalize(),s[3].setComponents(l-a,f-u,p-g,C-_).normalize(),n)s[4].setComponents(c,d,m,S).normalize(),s[5].setComponents(l-c,f-d,p-m,C-S).normalize();else if(s[4].setComponents(l-c,f-d,p-m,C-S).normalize(),e===An)s[5].setComponents(l+c,f+d,p+m,C+S).normalize();else if(e===vo)s[5].setComponents(c,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){Si.center.set(0,0,0);const e=Ed.distanceTo(t.center);return Si.radius=.7071067811865476+e,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Jr.x=s.normal.x>0?t.max.x:t.min.x,Jr.y=s.normal.y>0?t.max.y:t.min.y,Jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class As extends We{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nu extends We{constructor(t,e,n=Ui,s,r,o,a=hn,c=hn,l,h=ar,u=1){if(h!==ar&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Fu extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ln extends Re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let x=0;const g=[],m=n/2;let p=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function v(){const S=new P,C=new P;let M=0;const R=(e-t)/n;for(let D=0;D<=r;D++){const w=[],b=D/r,L=b*(e-t)+t;for(let U=0;U<=s;U++){const z=U/s,V=z*c+a,G=Math.sin(V),X=Math.cos(V);C.x=L*G,C.y=-b*n+m,C.z=L*X,u.push(C.x,C.y,C.z),S.set(G,R,X).normalize(),d.push(S.x,S.y,S.z),f.push(z,1-b),w.push(x++)}g.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){const b=g[w][D],L=g[w+1][D],U=g[w+1][D+1],z=g[w][D+1];(t>0||w!==0)&&(h.push(b,L,z),M+=3),(e>0||w!==r-1)&&(h.push(L,U,z),M+=3)}l.addGroup(p,M,0),p+=M}function _(S){const C=x,M=new nt,R=new P;let D=0;const w=S===!0?t:e,b=S===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),x++;const L=x;for(let U=0;U<=s;U++){const V=U/s*c+a,G=Math.cos(V),X=Math.sin(V);R.x=w*X,R.y=m*b,R.z=w*G,u.push(R.x,R.y,R.z),d.push(0,b,0),M.x=G*.5+.5,M.y=X*.5*b+.5,f.push(M.x,M.y),x++}for(let U=0;U<s;U++){const z=C+U,V=L+U;S===!0?h.push(V,V+1,z):h.push(V+1,V,z),D+=3}l.addGroup(p,D,S===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Oo extends Re{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const _=new P,S=new P,C=new P;for(let M=0;M<e.length;M+=3)f(e[M+0],_),f(e[M+1],S),f(e[M+2],C),c(_,S,C,v)}function c(v,_,S,C){const M=C+1,R=[];for(let D=0;D<=M;D++){R[D]=[];const w=v.clone().lerp(S,D/M),b=_.clone().lerp(S,D/M),L=M-D;for(let U=0;U<=L;U++)U===0&&D===M?R[D][U]=w:R[D][U]=w.clone().lerp(b,U/L)}for(let D=0;D<M;D++)for(let w=0;w<2*(M-D)-1;w++){const b=Math.floor(w/2);w%2===0?(d(R[D][b+1]),d(R[D+1][b]),d(R[D][b])):(d(R[D][b+1]),d(R[D+1][b+1]),d(R[D+1][b]))}}function l(v){const _=new P;for(let S=0;S<r.length;S+=3)_.x=r[S+0],_.y=r[S+1],_.z=r[S+2],_.normalize().multiplyScalar(v),r[S+0]=_.x,r[S+1]=_.y,r[S+2]=_.z}function h(){const v=new P;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];const S=m(v)/2/Math.PI+.5,C=p(v)/Math.PI+.5;o.push(S,1-C)}x(),u()}function u(){for(let v=0;v<o.length;v+=6){const _=o[v+0],S=o[v+2],C=o[v+4],M=Math.max(_,S,C),R=Math.min(_,S,C);M>.9&&R<.1&&(_<.2&&(o[v+0]+=1),S<.2&&(o[v+2]+=1),C<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){const S=v*3;_.x=t[S+0],_.y=t[S+1],_.z=t[S+2]}function x(){const v=new P,_=new P,S=new P,C=new P,M=new nt,R=new nt,D=new nt;for(let w=0,b=0;w<r.length;w+=9,b+=6){v.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),S.set(r[w+6],r[w+7],r[w+8]),M.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),D.set(o[b+4],o[b+5]),C.copy(v).add(_).add(S).divideScalar(3);const L=m(C);g(M,b+0,v,L),g(R,b+2,_,L),g(D,b+4,S,L)}}function g(v,_,S,C){C<0&&v.x===1&&(o[_]=v.x-1),S.x===0&&S.z===0&&(o[_]=C/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oo(t.vertices,t.indices,t.radius,t.details)}}class sl extends Oo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sl(t.radius,t.detail)}}class Dn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Gt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new nt:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,s=[],r=[],o=[],a=new P,c=new se;for(let f=0;f<=t;f++){const x=f/t;s[f]=this.getTangentAt(x,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(Zt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Zt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class rl extends Dn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new nt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Td extends rl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ol(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Kr=new P,ga=new ol,_a=new ol,va=new ol;class zo extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Kr.subVectors(s[0],s[1]).add(s[0]),l=Kr);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Kr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),ga.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,g,m),_a.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,g,m),va.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(ga.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),_a.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),va.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(ga.calc(c),_a.calc(c),va.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function lh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Ad(i,t){const e=1-i;return e*e*t}function Cd(i,t){return 2*(1-i)*i*t}function Rd(i,t){return i*i*t}function Qs(i,t,e,n){return Ad(i,t)+Cd(i,e)+Rd(i,n)}function Pd(i,t){const e=1-i;return e*e*e*t}function Ld(i,t){const e=1-i;return 3*e*e*i*t}function Dd(i,t){return 3*(1-i)*i*i*t}function Id(i,t){return i*i*i*t}function tr(i,t,e,n,s){return Pd(i,t)+Ld(i,e)+Dd(i,n)+Id(i,s)}class Ou extends Dn{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ud extends Dn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y),tr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zu extends Dn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nd extends Dn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bu extends Dn{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ku extends Dn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y),Qs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class al extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(lh(a,c.x,l.x,h.x,u.x),lh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new nt().fromArray(s))}return this}}var So=Object.freeze({__proto__:null,ArcCurve:Td,CatmullRomCurve3:zo,CubicBezierCurve:Ou,CubicBezierCurve3:Ud,EllipseCurve:rl,LineCurve:zu,LineCurve3:Nd,QuadraticBezierCurve:Bu,QuadraticBezierCurve3:ku,SplineCurve:al});class Fd extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new So[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new So[s.type]().fromJSON(s))}return this}}class hh extends Fd{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new zu(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Bu(this.currentPoint.clone(),new nt(t,e),new nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Ou(this.currentPoint.clone(),new nt(t,e),new nt(n,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new al(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new rl(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Bo extends hh{constructor(t){super(t),this.uuid=Rn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new hh().fromJSON(s))}return this}}function Od(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Vu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Gd(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let d=e;d<s;d+=e){const f=i[d],x=i[d+1];f<a&&(a=f),x<c&&(c=x),f>h&&(h=f),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ur(r,o,e,a,c,l,0),o}function Vu(i,t,e,n,s){let r;if(s===Qd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=uh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=uh(o/n|0,i[o],i[o+1],r);return r&&ws(r,r.next)&&(dr(r),r=r.next),r}function Ni(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ws(e,e.next)||we(e.prev,e,e.next)===0)){if(dr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ur(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Yd(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Bd(i,n,s,r):zd(i)){t.push(c.i,i.i,l.i),dr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=kd(Ni(i),t),ur(i,t,e,n,s,r,2)):o===2&&Vd(i,t,e,n,s,r):ur(Ni(i),t,e,n,s,r,1);break}}}function zd(i){const t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l);let x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=f&&Hs(s,a,r,c,o,l,x.x,x.y)&&we(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Bd(i,t,e,n){const s=i.prev,r=i,o=i.next;if(we(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,c,l),x=Math.min(h,u,d),g=Math.max(a,c,l),m=Math.max(h,u,d),p=Tc(f,x,t,e,n),v=Tc(g,m,t,e,n);let _=i.prevZ,S=i.nextZ;for(;_&&_.z>=p&&S&&S.z<=v;){if(_.x>=f&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Hs(a,h,c,u,l,d,_.x,_.y)&&we(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=f&&S.x<=g&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&Hs(a,h,c,u,l,d,S.x,S.y)&&we(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Hs(a,h,c,u,l,d,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=g&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&Hs(a,h,c,u,l,d,S.x,S.y)&&we(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function kd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ws(n,s)&&Hu(n,e,e.next,s)&&fr(n,s)&&fr(s,n)&&(t.push(n.i,e.i,s.i),dr(e),dr(e.next),e=i=s),e=e.next}while(e!==i);return Ni(e)}function Vd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jd(o,a)){let c=Wu(o,a);o=Ni(o,o.next),c=Ni(c,c.next),ur(o,t,e,n,s,r,0),ur(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Gd(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Vu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Zd(l))}s.sort(Hd);for(let r=0;r<s.length;r++)e=Wd(s[r],e);return e}function Hd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Wd(i,t){const e=Xd(i,t);if(!e)return t;const n=Wu(e,i);return Ni(n,n.next),Ni(e,e.next)}function Xd(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(ws(i,e))return e;do{if(ws(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Gu(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);fr(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&qd(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function qd(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function Yd(i,t,e,n){let s=i;do s.z===0&&(s.z=Tc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$d(s)}function $d(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Tc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Gu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Hs(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Gu(i,t,e,n,s,r,o,a)}function jd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Jd(i,t)&&(fr(i,t)&&fr(t,i)&&Kd(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||ws(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ws(i,t){return i.x===t.x&&i.y===t.y}function Hu(i,t,e,n){const s=to(we(i,t,e)),r=to(we(i,t,n)),o=to(we(e,n,i)),a=to(we(e,n,t));return!!(s!==r&&o!==a||s===0&&Qr(i,e,t)||r===0&&Qr(i,n,t)||o===0&&Qr(e,i,n)||a===0&&Qr(e,t,n))}function Qr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function to(i){return i>0?1:i<0?-1:0}function Jd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Hu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fr(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function Kd(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Wu(i,t){const e=Ac(i.i,i.x,i.y),n=Ac(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function uh(i,t,e,n){const s=Ac(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function dr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ac(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class tp{static triangulate(t,e,n=2){return Od(t,e,n)}}class hs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return hs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];fh(t),dh(n,t);let o=t.length;e.forEach(fh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,dh(n,e[c]);const a=tp.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function fh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class yr extends Re{constructor(t=new Bo([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:ep;let _,S=!1,C,M,R,D;p&&(_=p.getSpacedPoints(h),S=!0,d=!1,C=p.computeFrenetFrames(h,!1),M=new P,R=new P,D=new P),d||(m=0,f=0,x=0,g=0);const w=a.extractPoints(l);let b=w.shape;const L=w.holes;if(!hs.isClockWise(b)){b=b.reverse();for(let J=0,A=L.length;J<A;J++){const K=L[J];hs.isClockWise(K)&&(L[J]=K.reverse())}}function z(J){const K=10000000000000001e-36;let rt=J[0];for(let tt=1;tt<=J.length;tt++){const $=tt%J.length,_t=J[$],lt=_t.x-rt.x,yt=_t.y-rt.y,T=lt*lt+yt*yt,y=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(rt.x),Math.abs(rt.y)),O=K*y*y;if(T<=O){J.splice($,1),tt--;continue}rt=_t}}z(b),L.forEach(z);const V=L.length,G=b;for(let J=0;J<V;J++){const A=L[J];b=b.concat(A)}function X(J,A,K){return A||ve("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(A,K)}const it=b.length;function W(J,A,K){let rt,tt,$;const _t=J.x-A.x,lt=J.y-A.y,yt=K.x-J.x,T=K.y-J.y,y=_t*_t+lt*lt,O=_t*T-lt*yt;if(Math.abs(O)>Number.EPSILON){const q=Math.sqrt(y),Q=Math.sqrt(yt*yt+T*T),H=A.x-lt/q,Rt=A.y+_t/q,dt=K.x-T/Q,Pt=K.y+yt/Q,At=((dt-H)*T-(Pt-Rt)*yt)/(_t*T-lt*yt);rt=H+_t*At-J.x,tt=Rt+lt*At-J.y;const et=rt*rt+tt*tt;if(et<=2)return new nt(rt,tt);$=Math.sqrt(et/2)}else{let q=!1;_t>Number.EPSILON?yt>Number.EPSILON&&(q=!0):_t<-Number.EPSILON?yt<-Number.EPSILON&&(q=!0):Math.sign(lt)===Math.sign(T)&&(q=!0),q?(rt=-lt,tt=_t,$=Math.sqrt(y)):(rt=_t,tt=lt,$=Math.sqrt(y/2))}return new nt(rt/$,tt/$)}const st=[];for(let J=0,A=G.length,K=A-1,rt=J+1;J<A;J++,K++,rt++)K===A&&(K=0),rt===A&&(rt=0),st[J]=W(G[J],G[K],G[rt]);const at=[];let bt,Ht=st.concat();for(let J=0,A=V;J<A;J++){const K=L[J];bt=[];for(let rt=0,tt=K.length,$=tt-1,_t=rt+1;rt<tt;rt++,$++,_t++)$===tt&&($=0),_t===tt&&(_t=0),bt[rt]=W(K[rt],K[$],K[_t]);at.push(bt),Ht=Ht.concat(bt)}let Yt;if(m===0)Yt=hs.triangulateShape(G,L);else{const J=[],A=[];for(let K=0;K<m;K++){const rt=K/m,tt=f*Math.cos(rt*Math.PI/2),$=x*Math.sin(rt*Math.PI/2)+g;for(let _t=0,lt=G.length;_t<lt;_t++){const yt=X(G[_t],st[_t],$);Ct(yt.x,yt.y,-tt),rt===0&&J.push(yt)}for(let _t=0,lt=V;_t<lt;_t++){const yt=L[_t];bt=at[_t];const T=[];for(let y=0,O=yt.length;y<O;y++){const q=X(yt[y],bt[y],$);Ct(q.x,q.y,-tt),rt===0&&T.push(q)}rt===0&&A.push(T)}}Yt=hs.triangulateShape(J,A)}const Qt=Yt.length,ne=x+g;for(let J=0;J<it;J++){const A=d?X(b[J],Ht[J],ne):b[J];S?(R.copy(C.normals[0]).multiplyScalar(A.x),M.copy(C.binormals[0]).multiplyScalar(A.y),D.copy(_[0]).add(R).add(M),Ct(D.x,D.y,D.z)):Ct(A.x,A.y,0)}for(let J=1;J<=h;J++)for(let A=0;A<it;A++){const K=d?X(b[A],Ht[A],ne):b[A];S?(R.copy(C.normals[J]).multiplyScalar(K.x),M.copy(C.binormals[J]).multiplyScalar(K.y),D.copy(_[J]).add(R).add(M),Ct(D.x,D.y,D.z)):Ct(K.x,K.y,u/h*J)}for(let J=m-1;J>=0;J--){const A=J/m,K=f*Math.cos(A*Math.PI/2),rt=x*Math.sin(A*Math.PI/2)+g;for(let tt=0,$=G.length;tt<$;tt++){const _t=X(G[tt],st[tt],rt);Ct(_t.x,_t.y,u+K)}for(let tt=0,$=L.length;tt<$;tt++){const _t=L[tt];bt=at[tt];for(let lt=0,yt=_t.length;lt<yt;lt++){const T=X(_t[lt],bt[lt],rt);S?Ct(T.x,T.y+_[h-1].y,_[h-1].x+K):Ct(T.x,T.y,u+K)}}}Y(),j();function Y(){const J=s.length/3;if(d){let A=0,K=it*A;for(let rt=0;rt<Qt;rt++){const tt=Yt[rt];wt(tt[2]+K,tt[1]+K,tt[0]+K)}A=h+m*2,K=it*A;for(let rt=0;rt<Qt;rt++){const tt=Yt[rt];wt(tt[0]+K,tt[1]+K,tt[2]+K)}}else{for(let A=0;A<Qt;A++){const K=Yt[A];wt(K[2],K[1],K[0])}for(let A=0;A<Qt;A++){const K=Yt[A];wt(K[0]+it*h,K[1]+it*h,K[2]+it*h)}}n.addGroup(J,s.length/3-J,0)}function j(){const J=s.length/3;let A=0;gt(G,A),A+=G.length;for(let K=0,rt=L.length;K<rt;K++){const tt=L[K];gt(tt,A),A+=tt.length}n.addGroup(J,s.length/3-J,1)}function gt(J,A){let K=J.length;for(;--K>=0;){const rt=K;let tt=K-1;tt<0&&(tt=J.length-1);for(let $=0,_t=h+m*2;$<_t;$++){const lt=it*$,yt=it*($+1),T=A+rt+lt,y=A+tt+lt,O=A+tt+yt,q=A+rt+yt;Xt(T,y,O,q)}}}function Ct(J,A,K){c.push(J),c.push(A),c.push(K)}function wt(J,A,K){re(J),re(A),re(K);const rt=s.length/3,tt=v.generateTopUV(n,s,rt-3,rt-2,rt-1);Ut(tt[0]),Ut(tt[1]),Ut(tt[2])}function Xt(J,A,K,rt){re(J),re(A),re(rt),re(A),re(K),re(rt);const tt=s.length/3,$=v.generateSideWallUV(n,s,tt-6,tt-3,tt-2,tt-1);Ut($[0]),Ut($[1]),Ut($[3]),Ut($[1]),Ut($[2]),Ut($[3])}function re(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function Ut(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return np(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new So[s.type]().fromJSON(s)),new yr(n,t.options)}}const ep={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,c),new nt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],x=t[s*3+2],g=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new nt(o,1-c),new nt(l,1-u),new nt(d,1-x),new nt(g,1-p)]:[new nt(a,1-c),new nt(h,1-u),new nt(f,1-x),new nt(m,1-p)]}};function np(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class cl extends Oo{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new cl(t.radius,t.detail)}}class br extends Re{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Zt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new P,d=new nt,f=new P,x=new P,g=new P;let m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),c.push(f.x,f.y,f.z),g.copy(x)}for(let v=0;v<=e;v++){const _=n+v*h*s,S=Math.sin(_),C=Math.cos(_);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*S,u.y=t[M].y,u.z=t[M].x*C,o.push(u.x,u.y,u.z),d.x=v/e,d.y=M/(t.length-1),a.push(d.x,d.y);const R=c[3*M+0]*S,D=c[3*M+1],w=c[3*M+0]*C;l.push(R,D,w)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){const S=_+v*t.length,C=S,M=S+t.length,R=S+t.length+1,D=S+1;r.push(C,M,D),r.push(R,D,M)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new br(t.points,t.segments,t.phiStart,t.phiLength)}}class ki extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],x=[],g=[],m=[];for(let p=0;p<h;p++){const v=p*d-o;for(let _=0;_<l;_++){const S=_*u-r;x.push(S,-v,0),g.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const _=v+l*p,S=v+l*(p+1),C=v+1+l*(p+1),M=v+1+l*p;f.push(_,S,M),f.push(S,C,M)}this.setIndex(f),this.setAttribute("position",new Jt(x,3)),this.setAttribute("normal",new Jt(g,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ki(t.width,t.height,t.widthSegments,t.heightSegments)}}class Cs extends Re{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/s,f=new P,x=new nt;for(let g=0;g<=s;g++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let g=0;g<s;g++){const m=g*(n+1);for(let p=0;p<n;p++){const v=p+m,_=v,S=v+n+1,C=v+n+2,M=v+1;a.push(_,S,M),a.push(S,C,M)}}this.setIndex(a),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Yn extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new P,d=new P,f=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){const v=[],_=p/n;let S=0;p===0&&o===0?S=.5/e:p===n&&c===Math.PI&&(S=-.5/e);for(let C=0;C<=e;C++){const M=C/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+_*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(M+S,1-_),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const _=h[p][v+1],S=h[p][v],C=h[p+1][v],M=h[p+1][v+1];(p!==0||o>0)&&f.push(_,S,M),(p!==n-1||c<Math.PI)&&f.push(S,C,M)}this.setIndex(f),this.setAttribute("position",new Jt(x,3)),this.setAttribute("normal",new Jt(g,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class $n extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){const g=x/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){const g=(s+1)*f+x-1,m=(s+1)*(f-1)+x-1,p=(s+1)*(f-1)+x,v=(s+1)*f+x;o.push(g,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Jt(a,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Sr extends Re{constructor(t=new ku(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,c=new P,l=new nt;let h=new P;const u=[],d=[],f=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new Jt(u,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(f,2));function g(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),v(),p()}function m(_){h=t.getPointAt(_/e,h);const S=o.normals[_],C=o.binormals[_];for(let M=0;M<=s;M++){const R=M/s*Math.PI*2,D=Math.sin(R),w=-Math.cos(R);c.x=w*S.x+D*C.x,c.y=w*S.y+D*C.y,c.z=w*S.z+D*C.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let S=1;S<=s;S++){const C=(s+1)*(_-1)+(S-1),M=(s+1)*_+(S-1),R=(s+1)*_+S,D=(s+1)*(_-1)+S;x.push(C,M,D),x.push(M,R,D)}}function v(){for(let _=0;_<=e;_++)for(let S=0;S<=s;S++)l.x=_/e,l.y=S/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Sr(new So[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ue extends zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ip extends Ue{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class sp extends zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class rp extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class op extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Xu extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class qu extends Xu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ma=new se,ph=new P,mh=new P;class ap{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(ph),mh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mh),e.updateMatrixWorld(),Ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ma,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ma)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ll extends Pu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class cp extends ap{constructor(){super(new ll(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hl extends Xu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new cp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lp extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const xh=new se;class hp{constructor(t,e,n=0,s=1/0){this.ray=new tl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new el,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ve("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xh),this}intersectObject(t,e=!0,n=[]){return Cc(t,this,n,e),n.sort(gh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Cc(t[s],this,n,e);return n.sort(gh),n}}function gh(i,t){return i.distance-t.distance}function Cc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Cc(r[o],t,e,!0)}}function _h(i,t,e,n){const s=up(n);switch(e){case yu:return i*t;case No:return i*t/s.components*s.byteLength;case Yc:return i*t/s.components*s.byteLength;case $c:return i*t*2/s.components*s.byteLength;case Zc:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case jc:return i*t*4/s.components*s.byteLength;case ao:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lo:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:case tc:return Math.max(i,16)*Math.max(t,8)/4;case Ja:case Qa:return Math.max(i,8)*Math.max(t,8)/2;case ec:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _c:case vc:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yc:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Sc:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function up(i){switch(i){case Pn:case gu:return{byteLength:1,components:1};case rr:case _u:case Es:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case Ui:case Wc:case Tn:return{byteLength:4,components:1};case vu:case Mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?Gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fp(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){const x=u[d],g=u[f];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){const g=u[f];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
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
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yp=`#ifdef USE_BATCHING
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
#endif`,bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fp=`#define PI 3.141592653589793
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
} // validated`,Op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zp=`vec3 transformedNormal = objectNormal;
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
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tm=`#ifdef USE_GRADIENTMAP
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
}`,em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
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
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,um=`uniform sampler2D dfgLUT;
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
}`,fm=`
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bm=`#if defined( USE_POINTS_UV )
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
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`#ifdef USE_MORPHTARGETS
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
#endif`,Rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,Fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jm=`float getShadowMask() {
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
}`,Km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,nx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dx=`uniform sampler2D t2D;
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
}`,Mx=`#define DISTANCE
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
}`,yx=`#define DISTANCE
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`uniform float scale;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Cx=`#define LAMBERT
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
}`,Rx=`#define LAMBERT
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
}`,Px=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Ix=`#define NORMAL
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
}`,Ux=`#define PHONG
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
}`,Nx=`#define PHONG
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
}`,Fx=`#define STANDARD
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
}`,Ox=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,Bx=`#define TOON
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
}`,kx=`uniform float size;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Hx=`uniform vec3 color;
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
}`,Wx=`uniform float rotation;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:dp,alphahash_pars_fragment:pp,alphamap_fragment:mp,alphamap_pars_fragment:xp,alphatest_fragment:gp,alphatest_pars_fragment:_p,aomap_fragment:vp,aomap_pars_fragment:Mp,batching_pars_vertex:yp,batching_vertex:bp,begin_vertex:Sp,beginnormal_vertex:wp,bsdfs:Ep,iridescence_fragment:Tp,bumpmap_pars_fragment:Ap,clipping_planes_fragment:Cp,clipping_planes_pars_fragment:Rp,clipping_planes_pars_vertex:Pp,clipping_planes_vertex:Lp,color_fragment:Dp,color_pars_fragment:Ip,color_pars_vertex:Up,color_vertex:Np,common:Fp,cube_uv_reflection_fragment:Op,defaultnormal_vertex:zp,displacementmap_pars_vertex:Bp,displacementmap_vertex:kp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Gp,colorspace_fragment:Hp,colorspace_pars_fragment:Wp,envmap_fragment:Xp,envmap_common_pars_fragment:qp,envmap_pars_fragment:Yp,envmap_pars_vertex:$p,envmap_physical_pars_fragment:rm,envmap_vertex:Zp,fog_vertex:jp,fog_pars_vertex:Jp,fog_fragment:Kp,fog_pars_fragment:Qp,gradientmap_pars_fragment:tm,lightmap_pars_fragment:em,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:om,lights_toon_pars_fragment:am,lights_phong_fragment:cm,lights_phong_pars_fragment:lm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:fm,lights_fragment_maps:dm,lights_fragment_end:pm,logdepthbuf_fragment:mm,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:gm,logdepthbuf_vertex:_m,map_fragment:vm,map_pars_fragment:Mm,map_particle_fragment:ym,map_particle_pars_fragment:bm,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Em,morphcolor_vertex:Tm,morphnormal_vertex:Am,morphtarget_pars_vertex:Cm,morphtarget_vertex:Rm,normal_fragment_begin:Pm,normal_fragment_maps:Lm,normal_pars_fragment:Dm,normal_pars_vertex:Im,normal_vertex:Um,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:Fm,clearcoat_normal_fragment_maps:Om,clearcoat_pars_fragment:zm,iridescence_pars_fragment:Bm,opaque_fragment:km,packing:Vm,premultiplied_alpha_fragment:Gm,project_vertex:Hm,dithering_fragment:Wm,dithering_pars_fragment:Xm,roughnessmap_fragment:qm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Zm,shadowmap_vertex:jm,shadowmask_pars_fragment:Jm,skinbase_vertex:Km,skinning_pars_vertex:Qm,skinning_vertex:tx,skinnormal_vertex:ex,specularmap_fragment:nx,specularmap_pars_fragment:ix,tonemapping_fragment:sx,tonemapping_pars_fragment:rx,transmission_fragment:ox,transmission_pars_fragment:ax,uv_pars_fragment:cx,uv_pars_vertex:lx,uv_vertex:hx,worldpos_vertex:ux,background_vert:fx,background_frag:dx,backgroundCube_vert:px,backgroundCube_frag:mx,cube_vert:xx,cube_frag:gx,depth_vert:_x,depth_frag:vx,distanceRGBA_vert:Mx,distanceRGBA_frag:yx,equirect_vert:bx,equirect_frag:Sx,linedashed_vert:wx,linedashed_frag:Ex,meshbasic_vert:Tx,meshbasic_frag:Ax,meshlambert_vert:Cx,meshlambert_frag:Rx,meshmatcap_vert:Px,meshmatcap_frag:Lx,meshnormal_vert:Dx,meshnormal_frag:Ix,meshphong_vert:Ux,meshphong_frag:Nx,meshphysical_vert:Fx,meshphysical_frag:Ox,meshtoon_vert:zx,meshtoon_frag:Bx,points_vert:kx,points_frag:Vx,shadow_vert:Gx,shadow_frag:Hx,sprite_vert:Wx,sprite_frag:Xx},pt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},En={basic:{uniforms:Ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ye([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ye([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ye([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new zt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ye([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ye([pt.points,pt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ye([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ye([pt.common,pt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ye([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ye([pt.sprite,pt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ye([pt.common,pt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ye([pt.lights,pt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};En.physical={uniforms:Ye([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const eo={r:0,b:0,g:0},wi=new tn,qx=new se;function Yx(i,t,e,n,s,r,o){const a=new zt(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function x(_){let S=_.isScene===!0?_.background:null;return S&&S.isTexture&&(S=(_.backgroundBlurriness>0?e:t).get(S)),S}function g(_){let S=!1;const C=x(_);C===null?p(a,c):C&&C.isColor&&(p(C,1),S=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,S){const C=x(S);C&&(C.isCubeTexture||C.mapping===Uo)?(h===void 0&&(h=new De(new Bi(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Ss(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),wi.copy(S.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qx.makeRotationFromEuler(wi)),h.material.toneMapped=ee.getTransfer(C.colorSpace)!==ue,(u!==C||d!==C.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new De(new ki(2,2),new Ln({name:"BackgroundMaterial",uniforms:Ss(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ee.getTransfer(C.colorSpace)!==ue,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,S){_.getRGB(eo,Ru(i)),n.buffers.color.setClear(eo.r,eo.g,eo.b,S,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:g,addToRenderList:m,dispose:v}}function $x(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(b,L,U,z,V){let G=!1;const X=u(z,U,L);r!==X&&(r=X,l(r.object)),G=f(b,z,U,V),G&&x(b,z,U,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,S(b,L,U,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,L,U){const z=U.wireframe===!0;let V=n[b.id];V===void 0&&(V={},n[b.id]=V);let G=V[L.id];G===void 0&&(G={},V[L.id]=G);let X=G[z];return X===void 0&&(X=d(c()),G[z]=X),X}function d(b){const L=[],U=[],z=[];for(let V=0;V<e;V++)L[V]=0,U[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:z,object:b,attributes:{},index:null}}function f(b,L,U,z){const V=r.attributes,G=L.attributes;let X=0;const it=U.getAttributes();for(const W in it)if(it[W].location>=0){const at=V[W];let bt=G[W];if(bt===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(bt=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(bt=b.instanceColor)),at===void 0||at.attribute!==bt||bt&&at.data!==bt.data)return!0;X++}return r.attributesNum!==X||r.index!==z}function x(b,L,U,z){const V={},G=L.attributes;let X=0;const it=U.getAttributes();for(const W in it)if(it[W].location>=0){let at=G[W];at===void 0&&(W==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),W==="instanceColor"&&b.instanceColor&&(at=b.instanceColor));const bt={};bt.attribute=at,at&&at.data&&(bt.data=at.data),V[W]=bt,X++}r.attributes=V,r.attributesNum=X,r.index=z}function g(){const b=r.newAttributes;for(let L=0,U=b.length;L<U;L++)b[L]=0}function m(b){p(b,0)}function p(b,L){const U=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;U[b]=1,z[b]===0&&(i.enableVertexAttribArray(b),z[b]=1),V[b]!==L&&(i.vertexAttribDivisor(b,L),V[b]=L)}function v(){const b=r.newAttributes,L=r.enabledAttributes;for(let U=0,z=L.length;U<z;U++)L[U]!==b[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function _(b,L,U,z,V,G,X){X===!0?i.vertexAttribIPointer(b,L,U,V,G):i.vertexAttribPointer(b,L,U,z,V,G)}function S(b,L,U,z){g();const V=z.attributes,G=U.getAttributes(),X=L.defaultAttributeValues;for(const it in G){const W=G[it];if(W.location>=0){let st=V[it];if(st===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(st=b.instanceColor)),st!==void 0){const at=st.normalized,bt=st.itemSize,Ht=t.get(st);if(Ht===void 0)continue;const Yt=Ht.buffer,Qt=Ht.type,ne=Ht.bytesPerElement,Y=Qt===i.INT||Qt===i.UNSIGNED_INT||st.gpuType===Wc;if(st.isInterleavedBufferAttribute){const j=st.data,gt=j.stride,Ct=st.offset;if(j.isInstancedInterleavedBuffer){for(let wt=0;wt<W.locationSize;wt++)p(W.location+wt,j.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let wt=0;wt<W.locationSize;wt++)m(W.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let wt=0;wt<W.locationSize;wt++)_(W.location+wt,bt/W.locationSize,Qt,at,gt*ne,(Ct+bt/W.locationSize*wt)*ne,Y)}else{if(st.isInstancedBufferAttribute){for(let j=0;j<W.locationSize;j++)p(W.location+j,st.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let j=0;j<W.locationSize;j++)m(W.location+j);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let j=0;j<W.locationSize;j++)_(W.location+j,bt/W.locationSize,Qt,at,bt*ne,bt/W.locationSize*j*ne,Y)}}else if(X!==void 0){const at=X[it];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(W.location,at);break;case 3:i.vertexAttrib3fv(W.location,at);break;case 4:i.vertexAttrib4fv(W.location,at);break;default:i.vertexAttrib1fv(W.location,at)}}}}v()}function C(){D();for(const b in n){const L=n[b];for(const U in L){const z=L[U];for(const V in z)h(z[V].object),delete z[V];delete L[U]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;const L=n[b.id];for(const U in L){const z=L[U];for(const V in z)h(z[V].object),delete z[V];delete L[U]}delete n[b.id]}function R(b){for(const L in n){const U=n[L];if(U[b.id]===void 0)continue;const z=U[b.id];for(const V in z)h(z[V].object),delete z[V];delete U[b.id]}}function D(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function Zx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function jx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==bn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const D=R===Es&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Pn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Tn&&!D)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(Gt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:S,vertexTextures:C,maxSamples:M}}function Jx(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ci,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{const v=r?0:n,_=v*4;let S=p.clippingState||null;c.value=S,S=h(x,d,_,f);for(let C=0;C!==_;++C)S[C]=e[C];p.clippingState=S,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=c.value,x!==!0||m===null){const p=f+g*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,S=f;_!==g;++_,S+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Kx(i){let t=new WeakMap;function e(o,a){return a===$a?o.mapping=vs:a===Za&&(o.mapping=Ms),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===$a||a===Za)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new _d(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const li=4,vh=[.125,.215,.35,.446,.526,.582],Pi=20,Qx=256,Vs=new ll,Mh=new zt;let ya=null,ba=0,Sa=0,wa=!1;const tg=new P;class yh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=tg}=r;ya=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(ya,ba,Sa),this._renderer.xr.enabled=wa,t.scissorTest=!1,os(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ya=this._renderer.getRenderTarget(),ba=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ke,minFilter:Ke,generateMipmaps:!1,type:Es,format:bn,colorSpace:bs,depthBuffer:!1},s=bh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bh(t,e,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=eg(r)),this._blurMaterial=ig(r,t,e),this._ggxMaterial=ng(r,t,e)}return s}_compileMaterial(t){const e=new De(new Re,t);this._renderer.compile(e,Vs)}_sceneToCubeUV(t,e,n,s,r){const c=new an(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Mh),u.toneMapping=hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new De(new Bi,new xi({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1})));const g=this._backgroundBox,m=g.material;let p=!1;const v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,p=!0):(m.color.copy(Mh),p=!0);for(let _=0;_<6;_++){const S=_%3;S===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):S===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));const C=this._cubeSize;os(s,S*C,_>2?C:0,C,C),u.setRenderTarget(s),p&&u.render(g,c),u.render(t,c)}u.toneMapping=f,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===vs||t.mapping===Ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;const a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;os(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Vs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;const c=o.uniforms,l=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),u=Math.sqrt(l*l-h*h),d=.05+l*.95,f=u*d,{_lodMax:x}=this,g=this._sizeLods[n],m=3*g*(n>x-li?n-x+li:0),p=4*(this._cubeSize-g);c.envMap.value=t.texture,c.roughness.value=f,c.mipInt.value=x-e,os(r,m,p,3*g,2*g),s.setRenderTarget(r),s.render(a,Vs),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,os(t,m,p,3*g,2*g),s.setRenderTarget(t),s.render(a,Vs)}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ve("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[s];u.material=l;const d=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Pi-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):Pi;m>Pi&&Gt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);const p=[];let v=0;for(let R=0;R<Pi;++R){const D=R/g,w=Math.exp(-D*D/2);p.push(w),R===0?v+=w:R<m&&(v+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=x,d.mipInt.value=_-n;const S=this._sizeLods[s],C=3*S*(s>_-li?s-_+li:0),M=4*(this._cubeSize-S);os(e,C,M,3*S,2*S),c.setRenderTarget(e),c.render(u,Vs)}}function eg(i){const t=[],e=[],n=[];let s=i;const r=i-li+1+vh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-li?c=vh[o-i+li-1]:o===0&&(c=0),e.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,g=3,m=2,p=1,v=new Float32Array(g*x*f),_=new Float32Array(m*x*f),S=new Float32Array(p*x*f);for(let M=0;M<f;M++){const R=M%3*2/3-1,D=M>2?0:-1,w=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];v.set(w,g*x*M),_.set(d,m*x*M);const b=[M,M,M,M,M,M];S.set(b,p*x*M)}const C=new Re;C.setAttribute("position",new ze(v,g)),C.setAttribute("uv",new ze(_,m)),C.setAttribute("faceIndex",new ze(S,p)),n.push(new De(C,null)),s>li&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function bh(i,t,e){const n=new di(i,t,e);return n.texture.mapping=Uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function os(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ng(i,t,e){return new Ln({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Qx,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ko(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function ig(i,t,e){const n=new Float32Array(Pi),s=new P(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ko(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Sh(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ko(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function wh(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function ko(){return`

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
	`}function sg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===$a||c===Za,h=c===vs||c===Ms;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new yh(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new yh(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&lr("WebGLRenderer: "+n+" extension not supported."),s}}}function og(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,x=u.attributes.position;let g=0;if(f!==null){const v=f.array;g=f.version;for(let _=0,S=v.length;_<S;_+=3){const C=v[_+0],M=v[_+1],R=v[_+2];d.push(C,M,M,R,R,C)}}else if(x!==void 0){const v=x.array;g=x.version;for(let _=0,S=v.length/3-1;_<S;_+=3){const C=_+0,M=_+1,R=_+2;d.push(C,M,M,R,R,C)}}else return;const m=new(wu(d)?Cu:Au)(d,1);m.version=g;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function ag(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,d*o,x),e.update(f,n,x))}function h(d,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];e.update(m,n,1)}function u(d,f,x,g){if(x===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,x);let p=0;for(let v=0;v<x;v++)p+=f[v]*g[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ve("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lg(i,t,e){const n=new WeakMap,s=new Ae;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let _=0;f===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let S=a.attributes.position.count*_,C=1;S>t.maxTextureSize&&(C=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const M=new Float32Array(S*C*4*u),R=new Eu(M,S,C,u);R.type=Tn,R.needsUpdate=!0;const D=_*4;for(let b=0;b<u;b++){const L=m[b],U=p[b],z=v[b],V=S*C*4*b;for(let G=0;G<L.count;G++){const X=G*D;f===!0&&(s.fromBufferAttribute(L,G),M[V+X+0]=s.x,M[V+X+1]=s.y,M[V+X+2]=s.z,M[V+X+3]=0),x===!0&&(s.fromBufferAttribute(U,G),M[V+X+4]=s.x,M[V+X+5]=s.y,M[V+X+6]=s.z,M[V+X+7]=0),g===!0&&(s.fromBufferAttribute(z,G),M[V+X+8]=s.x,M[V+X+9]=s.y,M[V+X+10]=s.z,M[V+X+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new nt(S,C)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];const x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function hg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const $u=new We,Eh=new Nu(1,1),Zu=new Eu,ju=new ed,Ju=new Lu,Th=[],Ah=[],Ch=new Float32Array(16),Rh=new Float32Array(9),Ph=new Float32Array(4);function Rs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Th[s];if(r===void 0&&(r=new Float32Array(s),Th[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Vo(i,t){let e=Ah[t];e===void 0&&(e=new Int32Array(t),Ah[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ug(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Ph.set(n),i.uniformMatrix2fv(this.addr,!1,Ph),Fe(e,n)}}function xg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Rh.set(n),i.uniformMatrix3fv(this.addr,!1,Rh),Fe(e,n)}}function gg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;Ch.set(n),i.uniformMatrix4fv(this.addr,!1,Ch),Fe(e,n)}}function _g(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function bg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function Tg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Eh.compareFunction=Su,r=Eh):r=$u,e.setTexture2D(t||r,s)}function Ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ju,s)}function Cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ju,s)}function Rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zu,s)}function Pg(i){switch(i){case 5126:return ug;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return xg;case 35676:return gg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return Mg;case 35669:case 35673:return yg;case 5125:return bg;case 36294:return Sg;case 36295:return wg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}function Lg(i,t){i.uniform1fv(this.addr,t)}function Dg(i,t){const e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Ig(i,t){const e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function Ug(i,t){const e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function Ng(i,t){const e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fg(i,t){const e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Og(i,t){const e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zg(i,t){i.uniform1iv(this.addr,t)}function Bg(i,t){i.uniform2iv(this.addr,t)}function kg(i,t){i.uniform3iv(this.addr,t)}function Vg(i,t){i.uniform4iv(this.addr,t)}function Gg(i,t){i.uniform1uiv(this.addr,t)}function Hg(i,t){i.uniform2uiv(this.addr,t)}function Wg(i,t){i.uniform3uiv(this.addr,t)}function Xg(i,t){i.uniform4uiv(this.addr,t)}function qg(i,t,e){const n=this.cache,s=t.length,r=Vo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||$u,r[o])}function Yg(i,t,e){const n=this.cache,s=t.length,r=Vo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ju,r[o])}function $g(i,t,e){const n=this.cache,s=t.length,r=Vo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ju,r[o])}function Zg(i,t,e){const n=this.cache,s=t.length,r=Vo(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Zu,r[o])}function jg(i){switch(i){case 5126:return Lg;case 35664:return Dg;case 35665:return Ig;case 35666:return Ug;case 35674:return Ng;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return zg;case 35667:case 35671:return Bg;case 35668:case 35672:return kg;case 35669:case 35673:return Vg;case 5125:return Gg;case 36294:return Hg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Zg}}class Jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}}class Kg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jg(e.type)}}class Qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ea=/(\w+)(\])?(\[|\.)?/g;function Lh(i,t){i.seq.push(t),i.map[t.id]=t}function t1(i,t,e){const n=i.name,s=n.length;for(Ea.lastIndex=0;;){const r=Ea.exec(n),o=Ea.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Lh(e,l===void 0?new Jg(a,i,t):new Kg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Qg(a),Lh(e,u)),e=u}}}class uo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);t1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Dh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const e1=37297;let n1=0;function i1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ih=new qt;function s1(i){ee._getMatrix(Ih,ee.workingColorSpace,i);const t=`mat3( ${Ih.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case _o:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Gt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+i1(i.getShaderSource(t),a)}else return r}function r1(i,t){const e=s1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o1(i,t){let e;switch(t){case df:e="Linear";break;case pf:e="Reinhard";break;case mf:e="Cineon";break;case xf:e="ACESFilmic";break;case _f:e="AgX";break;case vf:e="Neutral";break;case gf:e="Custom";break;default:Gt("WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const no=new P;function a1(){ee.getLuminanceCoefficients(no);const i=no.x.toFixed(4),t=no.y.toFixed(4),e=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function c1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function l1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ws(i){return i!==""}function Nh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(i){return i.replace(u1,d1)}const f1=new Map;function d1(i,t){let e=$t[t];if(e===void 0){const n=f1.get(t);if(n!==void 0)e=$t[n],Gt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rc(e)}const p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oh(i){return i.replace(p1,m1)}function m1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function x1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===mu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function g1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vs:case Ms:t="ENVMAP_TYPE_CUBE";break;case Uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ms:t="ENVMAP_MODE_REFRACTION";break}return t}function v1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hc:t="ENVMAP_BLENDING_MULTIPLY";break;case uf:t="ENVMAP_BLENDING_MIX";break;case ff:t="ENVMAP_BLENDING_ADD";break}return t}function M1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function y1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=x1(e),l=g1(e),h=_1(e),u=v1(e),d=M1(e),f=c1(e),x=l1(r),g=s.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ws).join(`
`),p.length>0&&(p+=`
`)):(m=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),p=[zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?$t.tonemapping_pars_fragment:"",e.toneMapping!==hi?o1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,r1("linearToOutputTexel",e.outputColorSpace),a1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),o=Rc(o),o=Nh(o,e),o=Fh(o,e),a=Rc(a),a=Nh(a,e),a=Fh(a,e),o=Oh(o),a=Oh(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=v+m+o,S=v+p+a,C=Dh(s,s.VERTEX_SHADER,_),M=Dh(s,s.FRAGMENT_SHADER,S);s.attachShader(g,C),s.attachShader(g,M),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(L){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(C)||"",V=s.getShaderInfoLog(M)||"",G=U.trim(),X=z.trim(),it=V.trim();let W=!0,st=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,C,M);else{const at=Uh(s,C,"vertex"),bt=Uh(s,M,"fragment");ve("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+at+`
`+bt)}else G!==""?Gt("WebGLProgram: Program Info Log:",G):(X===""||it==="")&&(st=!1);st&&(L.diagnostics={runnable:W,programLog:G,vertexShader:{log:X,prefix:m},fragmentShader:{log:it,prefix:p}})}s.deleteShader(C),s.deleteShader(M),D=new uo(s,g),w=h1(s,g)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,e1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=M,this}let b1=0;class S1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new w1(t),e.set(t,n)),n}}class w1{constructor(t){this.id=b1++,this.code=t,this.usedTimes=0}}function E1(i,t,e,n,s,r,o){const a=new el,c=new S1,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,b,L,U,z){const V=U.fog,G=z.geometry,X=w.isMeshStandardMaterial?U.environment:null,it=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),W=it&&it.mapping===Uo?it.image.height:null,st=x[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&Gt("WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const at=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,bt=at!==void 0?at.length:0;let Ht=0;G.morphAttributes.position!==void 0&&(Ht=1),G.morphAttributes.normal!==void 0&&(Ht=2),G.morphAttributes.color!==void 0&&(Ht=3);let Yt,Qt,ne,Y;if(st){const le=En[st];Yt=le.vertexShader,Qt=le.fragmentShader}else Yt=w.vertexShader,Qt=w.fragmentShader,c.update(w),ne=c.getVertexShaderID(w),Y=c.getFragmentShaderID(w);const j=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Ct=z.isInstancedMesh===!0,wt=z.isBatchedMesh===!0,Xt=!!w.map,re=!!w.matcap,Ut=!!it,J=!!w.aoMap,A=!!w.lightMap,K=!!w.bumpMap,rt=!!w.normalMap,tt=!!w.displacementMap,$=!!w.emissiveMap,_t=!!w.metalnessMap,lt=!!w.roughnessMap,yt=w.anisotropy>0,T=w.clearcoat>0,y=w.dispersion>0,O=w.iridescence>0,q=w.sheen>0,Q=w.transmission>0,H=yt&&!!w.anisotropyMap,Rt=T&&!!w.clearcoatMap,dt=T&&!!w.clearcoatNormalMap,Pt=T&&!!w.clearcoatRoughnessMap,At=O&&!!w.iridescenceMap,et=O&&!!w.iridescenceThicknessMap,ht=q&&!!w.sheenColorMap,Ft=q&&!!w.sheenRoughnessMap,It=!!w.specularMap,Mt=!!w.specularColorMap,Bt=!!w.specularIntensityMap,I=Q&&!!w.transmissionMap,mt=Q&&!!w.thicknessMap,ut=!!w.gradientMap,ft=!!w.alphaMap,ot=w.alphaTest>0,Z=!!w.alphaHash,Et=!!w.extensions;let kt=hi;w.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(kt=i.toneMapping);const ge={shaderID:st,shaderType:w.type,shaderName:w.name,vertexShader:Yt,fragmentShader:Qt,defines:w.defines,customVertexShaderID:ne,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:wt,batchingColor:wt&&z._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&z.instanceColor!==null,instancingMorph:Ct&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bs,alphaToCoverage:!!w.alphaToCoverage,map:Xt,matcap:re,envMap:Ut,envMapMode:Ut&&it.mapping,envMapCubeUVHeight:W,aoMap:J,lightMap:A,bumpMap:K,normalMap:rt,displacementMap:d&&tt,emissiveMap:$,normalMapObjectSpace:rt&&w.normalMapType===wf,normalMapTangentSpace:rt&&w.normalMapType===Jc,metalnessMap:_t,roughnessMap:lt,anisotropy:yt,anisotropyMap:H,clearcoat:T,clearcoatMap:Rt,clearcoatNormalMap:dt,clearcoatRoughnessMap:Pt,dispersion:y,iridescence:O,iridescenceMap:At,iridescenceThicknessMap:et,sheen:q,sheenColorMap:ht,sheenRoughnessMap:Ft,specularMap:It,specularColorMap:Mt,specularIntensityMap:Bt,transmission:Q,transmissionMap:I,thicknessMap:mt,gradientMap:ut,opaque:w.transparent===!1&&w.blending===ps&&w.alphaToCoverage===!1,alphaMap:ft,alphaTest:ot,alphaHash:Z,combine:w.combine,mapUv:Xt&&g(w.map.channel),aoMapUv:J&&g(w.aoMap.channel),lightMapUv:A&&g(w.lightMap.channel),bumpMapUv:K&&g(w.bumpMap.channel),normalMapUv:rt&&g(w.normalMap.channel),displacementMapUv:tt&&g(w.displacementMap.channel),emissiveMapUv:$&&g(w.emissiveMap.channel),metalnessMapUv:_t&&g(w.metalnessMap.channel),roughnessMapUv:lt&&g(w.roughnessMap.channel),anisotropyMapUv:H&&g(w.anisotropyMap.channel),clearcoatMapUv:Rt&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:dt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:et&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&g(w.sheenRoughnessMap.channel),specularMapUv:It&&g(w.specularMap.channel),specularColorMapUv:Mt&&g(w.specularColorMap.channel),specularIntensityMapUv:Bt&&g(w.specularIntensityMap.channel),transmissionMapUv:I&&g(w.transmissionMap.channel),thicknessMapUv:mt&&g(w.thicknessMap.channel),alphaMapUv:ft&&g(w.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(rt||yt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(Xt||ft),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Ht,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:Xt&&w.map.isVideoTexture===!0&&ee.getTransfer(w.map.colorSpace)===ue,decodeVideoTextureEmissive:$&&w.emissiveMap.isVideoTexture===!0&&ee.getTransfer(w.emissiveMap.colorSpace)===ue,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===pn,flipSided:w.side===$e,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Et&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&w.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function p(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)b.push(L),b.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(v(b,w),_(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function v(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function _(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function S(w){const b=x[w.type];let L;if(b){const U=En[b];L=pd.clone(U.uniforms)}else L=w.uniforms;return L}function C(w,b){let L;for(let U=0,z=h.length;U<z;U++){const V=h[U];if(V.cacheKey===b){L=V,++L.usedTimes;break}}return L===void 0&&(L=new y1(i,b,w,r),h.push(L)),L}function M(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:C,releaseProgram:M,releaseShaderCache:R,programs:h,dispose:D}}function T1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function A1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,x,g,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,d,f,x,g,m){const p=o(u,d,f,x,g,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,x,g,m){const p=o(u,d,f,x,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||A1),n.length>1&&n.sort(d||Bh),s.length>1&&s.sort(d||Bh)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function C1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new kh,i.set(n,[o])):s>=r.length?(o=new kh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function R1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new zt};break;case"SpotLight":e={position:new P,direction:new P,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function P1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let L1=0;function D1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I1(i){const t=new R1,e=P1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const s=new P,r=new se,o=new se;function a(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,x=0,g=0,m=0,p=0,v=0,_=0,S=0,C=0,M=0,R=0;l.sort(D1);for(let w=0,b=l.length;w<b;w++){const L=l[w],U=L.color,z=L.intensity,V=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*z,u+=U.g*z,d+=U.b*z;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],z);R++}else if(L.isDirectionalLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const it=L.shadow,W=e.get(L);W.shadowIntensity=it.intensity,W.shadowBias=it.bias,W.shadowNormalBias=it.normalBias,W.shadowRadius=it.radius,W.shadowMapSize=it.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=L.shadow.matrix,v++}n.directional[f]=X,f++}else if(L.isSpotLight){const X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(U).multiplyScalar(z),X.distance=V,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[g]=X;const it=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,it.updateMatrices(L),L.castShadow&&M++),n.spotLightMatrix[g]=it.matrix,L.castShadow){const W=e.get(L);W.shadowIntensity=it.intensity,W.shadowBias=it.bias,W.shadowNormalBias=it.normalBias,W.shadowRadius=it.radius,W.shadowMapSize=it.mapSize,n.spotShadow[g]=W,n.spotShadowMap[g]=G,S++}g++}else if(L.isRectAreaLight){const X=t.get(L);X.color.copy(U).multiplyScalar(z),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=X,m++}else if(L.isPointLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const it=L.shadow,W=e.get(L);W.shadowIntensity=it.intensity,W.shadowBias=it.bias,W.shadowNormalBias=it.normalBias,W.shadowRadius=it.radius,W.shadowMapSize=it.mapSize,W.shadowCameraNear=it.camera.near,W.shadowCameraFar=it.camera.far,n.pointShadow[x]=W,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=L.shadow.matrix,_++}n.point[x]=X,x++}else if(L.isHemisphereLight){const X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(z),X.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==f||D.pointLength!==x||D.spotLength!==g||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==v||D.numPointShadows!==_||D.numSpotShadows!==S||D.numSpotMaps!==C||D.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=S+C-M,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=R,D.directionalLength=f,D.pointLength=x,D.spotLength=g,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=v,D.numPointShadows=_,D.numSpotShadows=S,D.numSpotMaps=C,D.numLightProbes=R,n.version=L1++)}function c(l,h){let u=0,d=0,f=0,x=0,g=0;const m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const _=l[p];if(_.isDirectionalLight){const S=n.directional[u];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(_.isSpotLight){const S=n.spot[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(_.isRectAreaLight){const S=n.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){const S=n.point[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const S=n.hemi[g];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function Vh(i){const t=new I1(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function U1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Vh(i),t.set(s,[a])):r>=o.length?(a=new Vh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const N1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F1=`uniform sampler2D shadow_pass;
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
}`;function O1(i,t,e){let n=new il;const s=new nt,r=new nt,o=new Ae,a=new rp({depthPacking:Sf}),c=new op,l={},h=e.maxTextureSize,u={[fi]:$e,[$e]:fi,[pn]:pn},d=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:N1,fragmentShader:F1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const x=new Re;x.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new De(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pu;let p=this.type;this.render=function(M,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const w=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Wn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=p!==kn&&this.type===kn,V=p===kn&&this.type!==kn;for(let G=0,X=M.length;G<X;G++){const it=M[G],W=it.shadow;if(W===void 0){Gt("WebGLShadowMap:",it,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const st=W.getFrameExtents();if(s.multiply(st),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,W.mapSize.y=r.y)),W.map===null||z===!0||V===!0){const bt=this.type!==kn?{minFilter:hn,magFilter:hn}:{};W.map!==null&&W.map.dispose(),W.map=new di(s.x,s.y,bt),W.map.texture.name=it.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const at=W.getViewportCount();for(let bt=0;bt<at;bt++){const Ht=W.getViewport(bt);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),U.viewport(o),W.updateMatrices(it,bt),n=W.getFrustum(),S(R,D,W.camera,it,this.type)}W.isPointLightShadow!==!0&&this.type===kn&&v(W,D),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,b,L)};function v(M,R){const D=t.update(g);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new di(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(R,null,D,d,g,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(R,null,D,f,g,null)}function _(M,R,D,w){let b=null;const L=D.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)b=L;else if(b=D.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const U=b.uuid,z=R.uuid;let V=l[U];V===void 0&&(V={},l[U]=V);let G=V[z];G===void 0&&(G=b.clone(),V[z]=G,R.addEventListener("dispose",C)),b=G}if(b.visible=R.visible,b.wireframe=R.wireframe,w===kn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:u[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,D.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const U=i.properties.get(b);U.light=D}return b}function S(M,R,D,w,b){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===kn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,M.matrixWorld);const z=t.update(M),V=M.material;if(Array.isArray(V)){const G=z.groups;for(let X=0,it=G.length;X<it;X++){const W=G[X],st=V[W.materialIndex];if(st&&st.visible){const at=_(M,st,w,b);M.onBeforeShadow(i,M,R,D,z,at,W),i.renderBufferDirect(D,null,z,at,M,W),M.onAfterShadow(i,M,R,D,z,at,W)}}}else if(V.visible){const G=_(M,V,w,b);M.onBeforeShadow(i,M,R,D,z,G,null),i.renderBufferDirect(D,null,z,G,M,null),M.onAfterShadow(i,M,R,D,z,G,null)}}const U=M.children;for(let z=0,V=U.length;z<V;z++)S(U[z],R,D,w,b)}function C(M){M.target.removeEventListener("dispose",C);for(const D in l){const w=l[D],b=M.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const z1={[Va]:Ga,[Ha]:qa,[Wa]:Ya,[_s]:Xa,[Ga]:Va,[qa]:Ha,[Ya]:Wa,[Xa]:_s};function B1(i,t){function e(){let I=!1;const mt=new Ae;let ut=null;const ft=new Ae(0,0,0,0);return{setMask:function(ot){ut!==ot&&!I&&(i.colorMask(ot,ot,ot,ot),ut=ot)},setLocked:function(ot){I=ot},setClear:function(ot,Z,Et,kt,ge){ge===!0&&(ot*=kt,Z*=kt,Et*=kt),mt.set(ot,Z,Et,kt),ft.equals(mt)===!1&&(i.clearColor(ot,Z,Et,kt),ft.copy(mt))},reset:function(){I=!1,ut=null,ft.set(-1,0,0,0)}}}function n(){let I=!1,mt=!1,ut=null,ft=null,ot=null;return{setReversed:function(Z){if(mt!==Z){const Et=t.get("EXT_clip_control");Z?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),mt=Z;const kt=ot;ot=null,this.setClear(kt)}},getReversed:function(){return mt},setTest:function(Z){Z?j(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(Z){ut!==Z&&!I&&(i.depthMask(Z),ut=Z)},setFunc:function(Z){if(mt&&(Z=z1[Z]),ft!==Z){switch(Z){case Va:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case qa:i.depthFunc(i.GREATER);break;case Ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=Z}},setLocked:function(Z){I=Z},setClear:function(Z){ot!==Z&&(mt&&(Z=1-Z),i.clearDepth(Z),ot=Z)},reset:function(){I=!1,ut=null,ft=null,ot=null,mt=!1}}}function s(){let I=!1,mt=null,ut=null,ft=null,ot=null,Z=null,Et=null,kt=null,ge=null;return{setTest:function(le){I||(le?j(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(le){mt!==le&&!I&&(i.stencilMask(le),mt=le)},setFunc:function(le,wn,gn){(ut!==le||ft!==wn||ot!==gn)&&(i.stencilFunc(le,wn,gn),ut=le,ft=wn,ot=gn)},setOp:function(le,wn,gn){(Z!==le||Et!==wn||kt!==gn)&&(i.stencilOp(le,wn,gn),Z=le,Et=wn,kt=gn)},setLocked:function(le){I=le},setClear:function(le){ge!==le&&(i.clearStencil(le),ge=le)},reset:function(){I=!1,mt=null,ut=null,ft=null,ot=null,Z=null,Et=null,kt=null,ge=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,v=null,_=null,S=null,C=null,M=null,R=new zt(0,0,0),D=0,w=!1,b=null,L=null,U=null,z=null,V=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,it=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=it>=1):W.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=it>=2);let st=null,at={};const bt=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),Yt=new Ae().fromArray(bt),Qt=new Ae().fromArray(Ht);function ne(I,mt,ut,ft){const ot=new Uint8Array(4),Z=i.createTexture();i.bindTexture(I,Z),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<ut;Et++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(mt+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return Z}const Y={};Y[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(_s),K(!1),rt(Ul),j(i.CULL_FACE),J(Wn);function j(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function gt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Ct(I,mt){return u[I]!==mt?(i.bindFramebuffer(I,mt),u[I]=mt,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function wt(I,mt){let ut=f,ft=!1;if(I){ut=d.get(mt),ut===void 0&&(ut=[],d.set(mt,ut));const ot=I.textures;if(ut.length!==ot.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,Et=ot.length;Z<Et;Z++)ut[Z]=i.COLOR_ATTACHMENT0+Z;ut.length=ot.length,ft=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ut)}function Xt(I){return x!==I?(i.useProgram(I),x=I,!0):!1}const re={[Ri]:i.FUNC_ADD,[Y0]:i.FUNC_SUBTRACT,[$0]:i.FUNC_REVERSE_SUBTRACT};re[Z0]=i.MIN,re[j0]=i.MAX;const Ut={[J0]:i.ZERO,[K0]:i.ONE,[Q0]:i.SRC_COLOR,[Ba]:i.SRC_ALPHA,[of]:i.SRC_ALPHA_SATURATE,[sf]:i.DST_COLOR,[ef]:i.DST_ALPHA,[tf]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[rf]:i.ONE_MINUS_DST_COLOR,[nf]:i.ONE_MINUS_DST_ALPHA,[af]:i.CONSTANT_COLOR,[cf]:i.ONE_MINUS_CONSTANT_COLOR,[lf]:i.CONSTANT_ALPHA,[hf]:i.ONE_MINUS_CONSTANT_ALPHA};function J(I,mt,ut,ft,ot,Z,Et,kt,ge,le){if(I===Wn){g===!0&&(gt(i.BLEND),g=!1);return}if(g===!1&&(j(i.BLEND),g=!0),I!==q0){if(I!==m||le!==w){if((p!==Ri||S!==Ri)&&(i.blendEquation(i.FUNC_ADD),p=Ri,S=Ri),le)switch(I){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",I);break}else switch(I){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",I);break}v=null,_=null,C=null,M=null,R.set(0,0,0),D=0,m=I,w=le}return}ot=ot||mt,Z=Z||ut,Et=Et||ft,(mt!==p||ot!==S)&&(i.blendEquationSeparate(re[mt],re[ot]),p=mt,S=ot),(ut!==v||ft!==_||Z!==C||Et!==M)&&(i.blendFuncSeparate(Ut[ut],Ut[ft],Ut[Z],Ut[Et]),v=ut,_=ft,C=Z,M=Et),(kt.equals(R)===!1||ge!==D)&&(i.blendColor(kt.r,kt.g,kt.b,ge),R.copy(kt),D=ge),m=I,w=!1}function A(I,mt){I.side===pn?gt(i.CULL_FACE):j(i.CULL_FACE);let ut=I.side===$e;mt&&(ut=!ut),K(ut),I.blending===ps&&I.transparent===!1?J(Wn):J(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const ft=I.stencilWrite;a.setTest(ft),ft&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),$(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(I){b!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),b=I)}function rt(I){I!==W0?(j(i.CULL_FACE),I!==L&&(I===Ul?i.cullFace(i.BACK):I===X0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),L=I}function tt(I){I!==U&&(X&&i.lineWidth(I),U=I)}function $(I,mt,ut){I?(j(i.POLYGON_OFFSET_FILL),(z!==mt||V!==ut)&&(i.polygonOffset(mt,ut),z=mt,V=ut)):gt(i.POLYGON_OFFSET_FILL)}function _t(I){I?j(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function lt(I){I===void 0&&(I=i.TEXTURE0+G-1),st!==I&&(i.activeTexture(I),st=I)}function yt(I,mt,ut){ut===void 0&&(st===null?ut=i.TEXTURE0+G-1:ut=st);let ft=at[ut];ft===void 0&&(ft={type:void 0,texture:void 0},at[ut]=ft),(ft.type!==I||ft.texture!==mt)&&(st!==ut&&(i.activeTexture(ut),st=ut),i.bindTexture(I,mt||Y[I]),ft.type=I,ft.texture=mt)}function T(){const I=at[st];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function q(){try{i.texSubImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function Q(){try{i.texSubImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function dt(){try{i.texStorage2D(...arguments)}catch(I){I("WebGLState:",I)}}function Pt(){try{i.texStorage3D(...arguments)}catch(I){I("WebGLState:",I)}}function At(){try{i.texImage2D(...arguments)}catch(I){I("WebGLState:",I)}}function et(){try{i.texImage3D(...arguments)}catch(I){I("WebGLState:",I)}}function ht(I){Yt.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Yt.copy(I))}function Ft(I){Qt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Qt.copy(I))}function It(I,mt){let ut=l.get(mt);ut===void 0&&(ut=new WeakMap,l.set(mt,ut));let ft=ut.get(I);ft===void 0&&(ft=i.getUniformBlockIndex(mt,I.name),ut.set(I,ft))}function Mt(I,mt){const ft=l.get(mt).get(I);c.get(mt)!==ft&&(i.uniformBlockBinding(mt,ft,I.__bindingPointIndex),c.set(mt,ft))}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,at={},u={},d=new WeakMap,f=[],x=null,g=!1,m=null,p=null,v=null,_=null,S=null,C=null,M=null,R=new zt(0,0,0),D=0,w=!1,b=null,L=null,U=null,z=null,V=null,Yt.set(0,0,i.canvas.width,i.canvas.height),Qt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:gt,bindFramebuffer:Ct,drawBuffers:wt,useProgram:Xt,setBlending:J,setMaterial:A,setFlipSided:K,setCullFace:rt,setLineWidth:tt,setPolygonOffset:$,setScissorTest:_t,activeTexture:lt,bindTexture:yt,unbindTexture:T,compressedTexImage2D:y,compressedTexImage3D:O,texImage2D:At,texImage3D:et,updateUBOMapping:It,uniformBlockBinding:Mt,texStorage2D:dt,texStorage3D:Pt,texSubImage2D:q,texSubImage3D:Q,compressedTexSubImage2D:H,compressedTexSubImage3D:Rt,scissor:ht,viewport:Ft,reset:Bt}}function k1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,y){return f?new OffscreenCanvas(T,y):Mo("canvas")}function g(T,y,O){let q=1;const Q=yt(T);if((Q.width>O||Q.height>O)&&(q=O/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const H=Math.floor(q*Q.width),Rt=Math.floor(q*Q.height);u===void 0&&(u=x(H,Rt));const dt=y?x(H,Rt):u;return dt.width=H,dt.height=Rt,dt.getContext("2d").drawImage(T,0,0,H,Rt),Gt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+H+"x"+Rt+")."),dt}else return"data"in T&&Gt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function v(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(T,y,O,q,Q=!1){if(T!==null){if(i[T]!==void 0)return i[T];Gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let H=y;if(y===i.RED&&(O===i.FLOAT&&(H=i.R32F),O===i.HALF_FLOAT&&(H=i.R16F),O===i.UNSIGNED_BYTE&&(H=i.R8)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(H=i.R8UI),O===i.UNSIGNED_SHORT&&(H=i.R16UI),O===i.UNSIGNED_INT&&(H=i.R32UI),O===i.BYTE&&(H=i.R8I),O===i.SHORT&&(H=i.R16I),O===i.INT&&(H=i.R32I)),y===i.RG&&(O===i.FLOAT&&(H=i.RG32F),O===i.HALF_FLOAT&&(H=i.RG16F),O===i.UNSIGNED_BYTE&&(H=i.RG8)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(H=i.RG8UI),O===i.UNSIGNED_SHORT&&(H=i.RG16UI),O===i.UNSIGNED_INT&&(H=i.RG32UI),O===i.BYTE&&(H=i.RG8I),O===i.SHORT&&(H=i.RG16I),O===i.INT&&(H=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(H=i.RGB8UI),O===i.UNSIGNED_SHORT&&(H=i.RGB16UI),O===i.UNSIGNED_INT&&(H=i.RGB32UI),O===i.BYTE&&(H=i.RGB8I),O===i.SHORT&&(H=i.RGB16I),O===i.INT&&(H=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),O===i.UNSIGNED_INT&&(H=i.RGBA32UI),O===i.BYTE&&(H=i.RGBA8I),O===i.SHORT&&(H=i.RGBA16I),O===i.INT&&(H=i.RGBA32I)),y===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),y===i.RGBA){const Rt=Q?_o:ee.getTransfer(q);O===i.FLOAT&&(H=i.RGBA32F),O===i.HALF_FLOAT&&(H=i.RGBA16F),O===i.UNSIGNED_BYTE&&(H=Rt===ue?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function S(T,y){let O;return T?y===null||y===Ui||y===or?O=i.DEPTH24_STENCIL8:y===Tn?O=i.DEPTH32F_STENCIL8:y===rr&&(O=i.DEPTH24_STENCIL8,Gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ui||y===or?O=i.DEPTH_COMPONENT24:y===Tn?O=i.DEPTH_COMPONENT32F:y===rr&&(O=i.DEPTH_COMPONENT16),O}function C(T,y){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==hn&&T.minFilter!==Ke?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function M(T){const y=T.target;y.removeEventListener("dispose",M),D(y),y.isVideoTexture&&h.delete(y)}function R(T){const y=T.target;y.removeEventListener("dispose",R),b(y)}function D(T){const y=n.get(T);if(y.__webglInit===void 0)return;const O=T.source,q=d.get(O);if(q){const Q=q[y.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(T),Object.keys(q).length===0&&d.delete(O)}n.remove(T)}function w(T){const y=n.get(T);i.deleteTexture(y.__webglTexture);const O=T.source,q=d.get(O);delete q[y.__cacheKey],o.memory.textures--}function b(T){const y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let Q=0;Q<y.__webglFramebuffer[q].length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[q][Q]);else i.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)i.deleteFramebuffer(y.__webglFramebuffer[q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=T.textures;for(let q=0,Q=O.length;q<Q;q++){const H=n.get(O[q]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(O[q])}n.remove(T)}let L=0;function U(){L=0}function z(){const T=L;return T>=s.maxTextures&&Gt("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function V(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function G(T,y){const O=n.get(T);if(T.isVideoTexture&&_t(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){const q=T.image;if(q===null)Gt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Gt("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,T,y);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function X(T,y){const O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){Y(O,T,y);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function it(T,y){const O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){Y(O,T,y);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function W(T,y){const O=n.get(T);if(T.version>0&&O.__version!==T.version){j(O,T,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}const st={[ys]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},at={[hn]:i.NEAREST,[Mf]:i.NEAREST_MIPMAP_NEAREST,[Pr]:i.NEAREST_MIPMAP_LINEAR,[Ke]:i.LINEAR,[Yo]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},bt={[Ef]:i.NEVER,[Lf]:i.ALWAYS,[Tf]:i.LESS,[Su]:i.LEQUAL,[Af]:i.EQUAL,[Pf]:i.GEQUAL,[Cf]:i.GREATER,[Rf]:i.NOTEQUAL};function Ht(T,y){if(y.type===Tn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Ke||y.magFilter===Yo||y.magFilter===Pr||y.magFilter===ai||y.minFilter===Ke||y.minFilter===Yo||y.minFilter===Pr||y.minFilter===ai)&&Gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,st[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,st[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,st[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,at[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,at[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,bt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===hn||y.minFilter!==Pr&&y.minFilter!==ai||y.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Yt(T,y){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",M));const q=y.source;let Q=d.get(q);Q===void 0&&(Q={},d.set(q,Q));const H=V(y);if(H!==T.__cacheKey){Q[H]===void 0&&(Q[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Q[H].usedTimes++;const Rt=Q[T.__cacheKey];Rt!==void 0&&(Q[T.__cacheKey].usedTimes--,Rt.usedTimes===0&&w(y)),T.__cacheKey=H,T.__webglTexture=Q[H].texture}return O}function Qt(T,y,O){return Math.floor(Math.floor(T/O)/y)}function ne(T,y,O,q){const H=T.updateRanges;if(H.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,O,q,y.data);else{H.sort((et,ht)=>et.start-ht.start);let Rt=0;for(let et=1;et<H.length;et++){const ht=H[Rt],Ft=H[et],It=ht.start+ht.count,Mt=Qt(Ft.start,y.width,4),Bt=Qt(ht.start,y.width,4);Ft.start<=It+1&&Mt===Bt&&Qt(Ft.start+Ft.count-1,y.width,4)===Mt?ht.count=Math.max(ht.count,Ft.start+Ft.count-ht.start):(++Rt,H[Rt]=Ft)}H.length=Rt+1;const dt=i.getParameter(i.UNPACK_ROW_LENGTH),Pt=i.getParameter(i.UNPACK_SKIP_PIXELS),At=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let et=0,ht=H.length;et<ht;et++){const Ft=H[et],It=Math.floor(Ft.start/4),Mt=Math.ceil(Ft.count/4),Bt=It%y.width,I=Math.floor(It/y.width),mt=Mt,ut=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i.TEXTURE_2D,0,Bt,I,mt,ut,O,q,y.data)}T.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,dt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function Y(T,y,O){let q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=i.TEXTURE_3D);const Q=Yt(T,y),H=y.source;e.bindTexture(q,T.__webglTexture,i.TEXTURE0+O);const Rt=n.get(H);if(H.version!==Rt.__version||Q===!0){e.activeTexture(i.TEXTURE0+O);const dt=ee.getPrimaries(ee.workingColorSpace),Pt=y.colorSpace===ri?null:ee.getPrimaries(y.colorSpace),At=y.colorSpace===ri||dt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let et=g(y.image,!1,s.maxTextureSize);et=lt(y,et);const ht=r.convert(y.format,y.colorSpace),Ft=r.convert(y.type);let It=_(y.internalFormat,ht,Ft,y.colorSpace,y.isVideoTexture);Ht(q,y);let Mt;const Bt=y.mipmaps,I=y.isVideoTexture!==!0,mt=Rt.__version===void 0||Q===!0,ut=H.dataReady,ft=C(y,et);if(y.isDepthTexture)It=S(y.format===cr,y.type),mt&&(I?e.texStorage2D(i.TEXTURE_2D,1,It,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,It,et.width,et.height,0,ht,Ft,null));else if(y.isDataTexture)if(Bt.length>0){I&&mt&&e.texStorage2D(i.TEXTURE_2D,ft,It,Bt[0].width,Bt[0].height);for(let ot=0,Z=Bt.length;ot<Z;ot++)Mt=Bt[ot],I?ut&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Mt.width,Mt.height,ht,Ft,Mt.data):e.texImage2D(i.TEXTURE_2D,ot,It,Mt.width,Mt.height,0,ht,Ft,Mt.data);y.generateMipmaps=!1}else I?(mt&&e.texStorage2D(i.TEXTURE_2D,ft,It,et.width,et.height),ut&&ne(y,et,ht,Ft)):e.texImage2D(i.TEXTURE_2D,0,It,et.width,et.height,0,ht,Ft,et.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){I&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,It,Bt[0].width,Bt[0].height,et.depth);for(let ot=0,Z=Bt.length;ot<Z;ot++)if(Mt=Bt[ot],y.format!==bn)if(ht!==null)if(I){if(ut)if(y.layerUpdates.size>0){const Et=_h(Mt.width,Mt.height,y.format,y.type);for(const kt of y.layerUpdates){const ge=Mt.data.subarray(kt*Et/Mt.data.BYTES_PER_ELEMENT,(kt+1)*Et/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,kt,Mt.width,Mt.height,1,ht,ge)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Mt.width,Mt.height,et.depth,ht,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,It,Mt.width,Mt.height,et.depth,0,Mt.data,0,0);else Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Mt.width,Mt.height,et.depth,ht,Ft,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,It,Mt.width,Mt.height,et.depth,0,ht,Ft,Mt.data)}else{I&&mt&&e.texStorage2D(i.TEXTURE_2D,ft,It,Bt[0].width,Bt[0].height);for(let ot=0,Z=Bt.length;ot<Z;ot++)Mt=Bt[ot],y.format!==bn?ht!==null?I?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Mt.width,Mt.height,ht,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,It,Mt.width,Mt.height,0,Mt.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ut&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Mt.width,Mt.height,ht,Ft,Mt.data):e.texImage2D(i.TEXTURE_2D,ot,It,Mt.width,Mt.height,0,ht,Ft,Mt.data)}else if(y.isDataArrayTexture)if(I){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,It,et.width,et.height,et.depth),ut)if(y.layerUpdates.size>0){const ot=_h(et.width,et.height,y.format,y.type);for(const Z of y.layerUpdates){const Et=et.data.subarray(Z*ot/et.data.BYTES_PER_ELEMENT,(Z+1)*ot/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,et.width,et.height,1,ht,Ft,Et)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ht,Ft,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,It,et.width,et.height,et.depth,0,ht,Ft,et.data);else if(y.isData3DTexture)I?(mt&&e.texStorage3D(i.TEXTURE_3D,ft,It,et.width,et.height,et.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ht,Ft,et.data)):e.texImage3D(i.TEXTURE_3D,0,It,et.width,et.height,et.depth,0,ht,Ft,et.data);else if(y.isFramebufferTexture){if(mt)if(I)e.texStorage2D(i.TEXTURE_2D,ft,It,et.width,et.height);else{let ot=et.width,Z=et.height;for(let Et=0;Et<ft;Et++)e.texImage2D(i.TEXTURE_2D,Et,It,ot,Z,0,ht,Ft,null),ot>>=1,Z>>=1}}else if(Bt.length>0){if(I&&mt){const ot=yt(Bt[0]);e.texStorage2D(i.TEXTURE_2D,ft,It,ot.width,ot.height)}for(let ot=0,Z=Bt.length;ot<Z;ot++)Mt=Bt[ot],I?ut&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,ht,Ft,Mt):e.texImage2D(i.TEXTURE_2D,ot,It,ht,Ft,Mt);y.generateMipmaps=!1}else if(I){if(mt){const ot=yt(et);e.texStorage2D(i.TEXTURE_2D,ft,It,ot.width,ot.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Ft,et)}else e.texImage2D(i.TEXTURE_2D,0,It,ht,Ft,et);m(y)&&p(q),Rt.__version=H.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function j(T,y,O){if(y.image.length!==6)return;const q=Yt(T,y),Q=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);const H=n.get(Q);if(Q.version!==H.__version||q===!0){e.activeTexture(i.TEXTURE0+O);const Rt=ee.getPrimaries(ee.workingColorSpace),dt=y.colorSpace===ri?null:ee.getPrimaries(y.colorSpace),Pt=y.colorSpace===ri||Rt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const At=y.isCompressedTexture||y.image[0].isCompressedTexture,et=y.image[0]&&y.image[0].isDataTexture,ht=[];for(let Z=0;Z<6;Z++)!At&&!et?ht[Z]=g(y.image[Z],!0,s.maxCubemapSize):ht[Z]=et?y.image[Z].image:y.image[Z],ht[Z]=lt(y,ht[Z]);const Ft=ht[0],It=r.convert(y.format,y.colorSpace),Mt=r.convert(y.type),Bt=_(y.internalFormat,It,Mt,y.colorSpace),I=y.isVideoTexture!==!0,mt=H.__version===void 0||q===!0,ut=Q.dataReady;let ft=C(y,Ft);Ht(i.TEXTURE_CUBE_MAP,y);let ot;if(At){I&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Bt,Ft.width,Ft.height);for(let Z=0;Z<6;Z++){ot=ht[Z].mipmaps;for(let Et=0;Et<ot.length;Et++){const kt=ot[Et];y.format!==bn?It!==null?I?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et,0,0,kt.width,kt.height,It,kt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et,Bt,kt.width,kt.height,0,kt.data):Gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et,0,0,kt.width,kt.height,It,Mt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et,Bt,kt.width,kt.height,0,It,Mt,kt.data)}}}else{if(ot=y.mipmaps,I&&mt){ot.length>0&&ft++;const Z=yt(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,Bt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(et){I?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ht[Z].width,ht[Z].height,It,Mt,ht[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Bt,ht[Z].width,ht[Z].height,0,It,Mt,ht[Z].data);for(let Et=0;Et<ot.length;Et++){const ge=ot[Et].image[Z].image;I?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et+1,0,0,ge.width,ge.height,It,Mt,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et+1,Bt,ge.width,ge.height,0,It,Mt,ge.data)}}else{I?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,It,Mt,ht[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Bt,It,Mt,ht[Z]);for(let Et=0;Et<ot.length;Et++){const kt=ot[Et];I?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et+1,0,0,It,Mt,kt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Et+1,Bt,It,Mt,kt.image[Z])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),H.__version=Q.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function gt(T,y,O,q,Q,H){const Rt=r.convert(O.format,O.colorSpace),dt=r.convert(O.type),Pt=_(O.internalFormat,Rt,dt,O.colorSpace),At=n.get(y),et=n.get(O);if(et.__renderTarget=y,!At.__hasExternalTextures){const ht=Math.max(1,y.width>>H),Ft=Math.max(1,y.height>>H);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,H,Pt,ht,Ft,y.depth,0,Rt,dt,null):e.texImage2D(Q,H,Pt,ht,Ft,0,Rt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),$(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,Q,et.__webglTexture,0,tt(y)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,Q,et.__webglTexture,H),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(T,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){const q=y.depthTexture,Q=q&&q.isDepthTexture?q.type:null,H=S(y.stencilBuffer,Q),Rt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=tt(y);$(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,H,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,H,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,H,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,T)}else{const q=y.textures;for(let Q=0;Q<q.length;Q++){const H=q[Q],Rt=r.convert(H.format,H.colorSpace),dt=r.convert(H.type),Pt=_(H.internalFormat,Rt,dt,H.colorSpace),At=tt(y);O&&$(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,Pt,y.width,y.height):$(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,Pt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),G(y.depthTexture,0);const Q=q.__webglTexture,H=tt(y);if(y.depthTexture.format===ar)$(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(y.depthTexture.format===cr)$(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Xt(T){const y=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){const q=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){const Q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),y.__depthDisposeCallback=Q}y.__boundDepthTexture=q}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const q=T.texture.mipmaps;q&&q.length>0?wt(y.__webglFramebuffer[0],T):wt(y.__webglFramebuffer,T)}else if(O){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=i.createRenderbuffer(),Ct(y.__webglDepthbuffer[q],T,!1);else{const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=y.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,H)}}else{const q=T.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Ct(y.__webglDepthbuffer,T,!1);else{const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,H)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(T,y,O){const q=n.get(T);y!==void 0&&gt(q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Xt(T)}function Ut(T){const y=T.texture,O=n.get(T),q=n.get(y);T.addEventListener("dispose",R);const Q=T.textures,H=T.isWebGLCubeRenderTarget===!0,Rt=Q.length>1;if(Rt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=y.version,o.memory.textures++),H){O.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[dt]=[];for(let Pt=0;Pt<y.mipmaps.length;Pt++)O.__webglFramebuffer[dt][Pt]=i.createFramebuffer()}else O.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let dt=0;dt<y.mipmaps.length;dt++)O.__webglFramebuffer[dt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let dt=0,Pt=Q.length;dt<Pt;dt++){const At=n.get(Q[dt]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&$(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let dt=0;dt<Q.length;dt++){const Pt=Q[dt];O.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[dt]);const At=r.convert(Pt.format,Pt.colorSpace),et=r.convert(Pt.type),ht=_(Pt.internalFormat,At,et,Pt.colorSpace,T.isXRRenderTarget===!0),Ft=tt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,ht,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,O.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,y);for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Pt=0;Pt<y.mipmaps.length;Pt++)gt(O.__webglFramebuffer[dt][Pt],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Pt);else gt(O.__webglFramebuffer[dt],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let dt=0,Pt=Q.length;dt<Pt;dt++){const At=Q[dt],et=n.get(At);let ht=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ht=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,et.__webglTexture),Ht(ht,At),gt(O.__webglFramebuffer,T,At,i.COLOR_ATTACHMENT0+dt,ht,0),m(At)&&p(ht)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(dt=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,q.__webglTexture),Ht(dt,y),y.mipmaps&&y.mipmaps.length>0)for(let Pt=0;Pt<y.mipmaps.length;Pt++)gt(O.__webglFramebuffer[Pt],T,y,i.COLOR_ATTACHMENT0,dt,Pt);else gt(O.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,dt,0);m(y)&&p(dt),e.unbindTexture()}T.depthBuffer&&Xt(T)}function J(T){const y=T.textures;for(let O=0,q=y.length;O<q;O++){const Q=y[O];if(m(Q)){const H=v(T),Rt=n.get(Q).__webglTexture;e.bindTexture(H,Rt),p(H),e.unbindTexture()}}}const A=[],K=[];function rt(T){if(T.samples>0){if($(T)===!1){const y=T.textures,O=T.width,q=T.height;let Q=i.COLOR_BUFFER_BIT;const H=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(T),dt=y.length>1;if(dt)for(let At=0;At<y.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);const Pt=T.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let At=0;At<y.length;At++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);const et=n.get(y[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,O,q,0,0,O,q,Q,i.NEAREST),c===!0&&(A.length=0,K.length=0,A.push(i.COLOR_ATTACHMENT0+At),T.depthBuffer&&T.resolveDepthBuffer===!1&&(A.push(H),K.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,A))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let At=0;At<y.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[At]);const et=n.get(y[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function tt(T){return Math.min(s.maxSamples,T.samples)}function $(T){const y=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function _t(T){const y=o.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function lt(T,y){const O=T.colorSpace,q=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==bs&&O!==ri&&(ee.getTransfer(O)===ue?(q!==bn||Q!==Pn)&&Gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",O)),y}function yt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=G,this.setTexture2DArray=X,this.setTexture3D=it,this.setTextureCube=W,this.rebindTextures=re,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=$}function V1(i,t){function e(n,s=ri){let r;const o=ee.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gu)return i.BYTE;if(n===_u)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===Wc)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===Es)return i.HALF_FLOAT;if(n===yu)return i.ALPHA;if(n===bu)return i.RGB;if(n===bn)return i.RGBA;if(n===ar)return i.DEPTH_COMPONENT;if(n===cr)return i.DEPTH_STENCIL;if(n===No)return i.RED;if(n===Yc)return i.RED_INTEGER;if(n===$c)return i.RG;if(n===Zc)return i.RG_INTEGER;if(n===jc)return i.RGBA_INTEGER;if(n===ao||n===co||n===lo||n===ho)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===Ka||n===Qa||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===xc||n===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_c||n===vc||n===Mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_c)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===bc||n===Sc||n===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const G1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H1=`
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

}`;class W1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Fu(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ln({vertexShader:G1,fragmentShader:H1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X1 extends Ts{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null;const g=typeof XRWebGLBinding<"u",m=new W1,p={},v=e.getContextAttributes();let _=null,S=null;const C=[],M=[],R=new nt;let D=null;const w=new an;w.viewport=new Ae;const b=new an;b.viewport=new Ae;const L=[w,b],U=new lp;let z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=C[Y];return j===void 0&&(j=new pa,C[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=C[Y];return j===void 0&&(j=new pa,C[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=C[Y];return j===void 0&&(j=new pa,C[Y]=j),j.getHandSpace()};function G(Y){const j=M.indexOf(Y.inputSource);if(j===-1)return;const gt=C[j];gt!==void 0&&(gt.update(Y.inputSource,Y.frame,l||o),gt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",it);for(let Y=0;Y<C.length;Y++){const j=M[Y];j!==null&&(M[Y]=null,C[Y].disconnect(j))}z=null,V=null,m.reset();for(const Y in p)delete p[Y];t.setRenderTarget(_),f=null,d=null,u=null,s=null,S=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&Gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",X),s.addEventListener("inputsourceschange",it),v.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Ct=null,wt=null;v.depth&&(wt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=v.stencil?cr:ar,Ct=v.stencil?or:Ui);const Xt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new di(d.textureWidth,d.textureHeight,{format:bn,type:Pn,depthTexture:new Nu(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const gt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new di(f.framebufferWidth,f.framebufferHeight,{format:bn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(Y){for(let j=0;j<Y.removed.length;j++){const gt=Y.removed[j],Ct=M.indexOf(gt);Ct>=0&&(M[Ct]=null,C[Ct].disconnect(gt))}for(let j=0;j<Y.added.length;j++){const gt=Y.added[j];let Ct=M.indexOf(gt);if(Ct===-1){for(let Xt=0;Xt<C.length;Xt++)if(Xt>=M.length){M.push(gt),Ct=Xt;break}else if(M[Xt]===null){M[Xt]=gt,Ct=Xt;break}if(Ct===-1)break}const wt=C[Ct];wt&&wt.connect(gt)}}const W=new P,st=new P;function at(Y,j,gt){W.setFromMatrixPosition(j.matrixWorld),st.setFromMatrixPosition(gt.matrixWorld);const Ct=W.distanceTo(st),wt=j.projectionMatrix.elements,Xt=gt.projectionMatrix.elements,re=wt[14]/(wt[10]-1),Ut=wt[14]/(wt[10]+1),J=(wt[9]+1)/wt[5],A=(wt[9]-1)/wt[5],K=(wt[8]-1)/wt[0],rt=(Xt[8]+1)/Xt[0],tt=re*K,$=re*rt,_t=Ct/(-K+rt),lt=_t*-K;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(lt),Y.translateZ(_t),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),wt[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const yt=re+_t,T=Ut+_t,y=tt-lt,O=$+(Ct-lt),q=J*Ut/T*yt,Q=A*Ut/T*yt;Y.projectionMatrix.makePerspective(y,O,q,Q,yt,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function bt(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let j=Y.near,gt=Y.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),U.near=b.near=w.near=j,U.far=b.far=w.far=gt,(z!==U.near||V!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,V=U.far),U.layers.mask=Y.layers.mask|6,w.layers.mask=U.layers.mask&3,b.layers.mask=U.layers.mask&5;const Ct=Y.parent,wt=U.cameras;bt(U,Ct);for(let Xt=0;Xt<wt.length;Xt++)bt(wt[Xt],Ct);wt.length===2?at(U,w,b):U.projectionMatrix.copy(w.projectionMatrix),Ht(Y,U,Ct)};function Ht(Y,j,gt){gt===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(gt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=hr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Y){return p[Y]};let Yt=null;function Qt(Y,j){if(h=j.getViewerPose(l||o),x=j,h!==null){const gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Ct=!1;gt.length!==U.cameras.length&&(U.cameras.length=0,Ct=!0);for(let Ut=0;Ut<gt.length;Ut++){const J=gt[Ut];let A=null;if(f!==null)A=f.getViewport(J);else{const rt=u.getViewSubImage(d,J);A=rt.viewport,Ut===0&&(t.setRenderTargetTextures(S,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(S))}let K=L[Ut];K===void 0&&(K=new an,K.layers.enable(Ut),K.viewport=new Ae,L[Ut]=K),K.matrix.fromArray(J.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(J.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(A.x,A.y,A.width,A.height),Ut===0&&(U.matrix.copy(K.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ct===!0&&U.cameras.push(K)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();const Ut=u.getDepthInformation(gt[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,s.renderState)}if(wt&&wt.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let Ut=0;Ut<gt.length;Ut++){const J=gt[Ut].camera;if(J){let A=p[J];A||(A=new Fu,p[J]=A);const K=u.getCameraImage(J);A.sourceTexture=K}}}}for(let gt=0;gt<C.length;gt++){const Ct=M[gt],wt=C[gt];Ct!==null&&wt!==void 0&&wt.update(Ct,j,l||o)}Yt&&Yt(Y,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),x=null}const ne=new Yu;ne.setAnimationLoop(Qt),this.setAnimationLoop=function(Y){Yt=Y},this.dispose=function(){}}}const Ei=new tn,q1=new se;function Y1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ru(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),_=v.envMap,S=v.envMapRotation;_&&(m.envMap.value=_,Ei.copy(S),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),m.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(Ei)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){const S=_.program;n.uniformBlockBinding(v,S)}function l(v,_){let S=s[v.id];S===void 0&&(x(v),S=h(v),s[v.id]=S,v.addEventListener("dispose",m));const C=_.program;n.updateUBOMapping(v,C);const M=t.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function h(v){const _=u();v.__bindingPointIndex=_;const S=i.createBuffer(),C=v.__size,M=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,C,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,S),S}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return ve("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const _=s[v.id],S=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,R=S.length;M<R;M++){const D=Array.isArray(S[M])?S[M]:[S[M]];for(let w=0,b=D.length;w<b;w++){const L=D[w];if(f(L,M,w,C)===!0){const U=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let V=0;for(let G=0;G<z.length;G++){const X=z[G],it=g(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,U+V,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,V),V+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,_,S,C){const M=v.value,R=_+"_"+S;if(C[R]===void 0)return typeof M=="number"||typeof M=="boolean"?C[R]=M:C[R]=M.clone(),!0;{const D=C[R];if(typeof M=="number"||typeof M=="boolean"){if(D!==M)return C[R]=M,!0}else if(D.equals(M)===!1)return D.copy(M),!0}return!1}function x(v){const _=v.uniforms;let S=0;const C=16;for(let R=0,D=_.length;R<D;R++){const w=Array.isArray(_[R])?_[R]:[_[R]];for(let b=0,L=w.length;b<L;b++){const U=w[b],z=Array.isArray(U.value)?U.value:[U.value];for(let V=0,G=z.length;V<G;V++){const X=z[V],it=g(X),W=S%C,st=W%it.boundary,at=W+st;S+=st,at!==0&&C-at<it.storage&&(S+=C-at),U.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=S,S+=it.storage}}}const M=S%C;return M>0&&(S+=C-M),v.__size=S,v.__cache={},this}function g(v){const _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?Gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Gt("WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){const _=v.target;_.removeEventListener("dispose",m);const S=o.indexOf(_.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}const Z1=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]);let zn=null;function j1(){return zn===null&&(zn=new Fo(Z1,32,32,$c,Es),zn.minFilter=Ke,zn.magFilter=Ke,zn.wrapS=Gn,zn.wrapT=Gn,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}class J1{constructor(t={}){const{canvas:e=Df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const x=new Set([jc,Zc,Yc]),g=new Set([Pn,Ui,rr,or,Xc,qc]),m=new Uint32Array(4),p=new Int32Array(4);let v=null,_=null;const S=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let R=!1;this._outputColorSpace=Ge;let D=0,w=0,b=null,L=-1,U=null;const z=new Ae,V=new Ae;let G=null;const X=new zt(0);let it=0,W=e.width,st=e.height,at=1,bt=null,Ht=null;const Yt=new Ae(0,0,W,st),Qt=new Ae(0,0,W,st);let ne=!1;const Y=new il;let j=!1,gt=!1;const Ct=new se,wt=new P,Xt=new Ae,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function J(){return b===null?at:1}let A=n;function K(E,N){return e.getContext(E,N)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Gc}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Z,!1),e.addEventListener("webglcontextcreationerror",Et,!1),A===null){const N="webgl2";if(A=K(N,E),A===null)throw K(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw E("WebGLRenderer: "+E.message),E}let rt,tt,$,_t,lt,yt,T,y,O,q,Q,H,Rt,dt,Pt,At,et,ht,Ft,It,Mt,Bt,I,mt;function ut(){rt=new rg(A),rt.init(),Bt=new V1(A,rt),tt=new jx(A,rt,t,Bt),$=new B1(A,rt),tt.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),_t=new cg(A),lt=new T1,yt=new k1(A,rt,$,lt,tt,Bt,_t),T=new Kx(M),y=new sg(M),O=new fp(A),I=new $x(A,O),q=new og(A,O,_t,I),Q=new hg(A,q,O,_t),Ft=new lg(A,tt,yt),At=new Jx(lt),H=new E1(M,T,y,rt,tt,I,At),Rt=new Y1(M,lt),dt=new C1,Pt=new U1(rt),ht=new Yx(M,T,y,$,Q,f,c),et=new O1(M,Q,tt),mt=new $1(A,_t,tt,$),It=new Zx(A,rt,_t),Mt=new ag(A,rt,_t),_t.programs=H.programs,M.capabilities=tt,M.extensions=rt,M.properties=lt,M.renderLists=dt,M.shadowMap=et,M.state=$,M.info=_t}ut();const ft=new X1(M,A);this.xr=ft,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const E=rt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=rt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(E){E!==void 0&&(at=E,this.setSize(W,st,!1))},this.getSize=function(E){return E.set(W,st)},this.setSize=function(E,N,B=!0){if(ft.isPresenting){Gt("WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,st=N,e.width=Math.floor(E*at),e.height=Math.floor(N*at),B===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(W*at,st*at).floor()},this.setDrawingBufferSize=function(E,N,B){W=E,st=N,at=B,e.width=Math.floor(E*B),e.height=Math.floor(N*B),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(z)},this.getViewport=function(E){return E.copy(Yt)},this.setViewport=function(E,N,B,k){E.isVector4?Yt.set(E.x,E.y,E.z,E.w):Yt.set(E,N,B,k),$.viewport(z.copy(Yt).multiplyScalar(at).round())},this.getScissor=function(E){return E.copy(Qt)},this.setScissor=function(E,N,B,k){E.isVector4?Qt.set(E.x,E.y,E.z,E.w):Qt.set(E,N,B,k),$.scissor(V.copy(Qt).multiplyScalar(at).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(E){$.setScissorTest(ne=E)},this.setOpaqueSort=function(E){bt=E},this.setTransparentSort=function(E){Ht=E},this.getClearColor=function(E){return E.copy(ht.getClearColor())},this.setClearColor=function(){ht.setClearColor(...arguments)},this.getClearAlpha=function(){return ht.getClearAlpha()},this.setClearAlpha=function(){ht.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,B=!0){let k=0;if(E){let F=!1;if(b!==null){const ct=b.texture.format;F=x.has(ct)}if(F){const ct=b.texture.type,vt=g.has(ct),Tt=ht.getClearColor(),St=ht.getClearAlpha(),Nt=Tt.r,Ot=Tt.g,Lt=Tt.b;vt?(m[0]=Nt,m[1]=Ot,m[2]=Lt,m[3]=St,A.clearBufferuiv(A.COLOR,0,m)):(p[0]=Nt,p[1]=Ot,p[2]=Lt,p[3]=St,A.clearBufferiv(A.COLOR,0,p))}else k|=A.COLOR_BUFFER_BIT}N&&(k|=A.DEPTH_BUFFER_BIT),B&&(k|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Z,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ht.dispose(),dt.dispose(),Pt.dispose(),lt.dispose(),T.dispose(),y.dispose(),Q.dispose(),I.dispose(),mt.dispose(),H.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Tl),ft.removeEventListener("sessionend",Al),_i.stop()};function ot(E){E.preventDefault(),yo("WebGLRenderer: Context Lost."),R=!0}function Z(){yo("WebGLRenderer: Context Restored."),R=!1;const E=_t.autoReset,N=et.enabled,B=et.autoUpdate,k=et.needsUpdate,F=et.type;ut(),_t.autoReset=E,et.enabled=N,et.autoUpdate=B,et.needsUpdate=k,et.type=F}function Et(E){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function kt(E){const N=E.target;N.removeEventListener("dispose",kt),ge(N)}function ge(E){le(E),lt.remove(E)}function le(E){const N=lt.get(E).programs;N!==void 0&&(N.forEach(function(B){H.releaseProgram(B)}),E.isShaderMaterial&&H.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,B,k,F,ct){N===null&&(N=re);const vt=F.isMesh&&F.matrixWorld.determinant()<0,Tt=U0(E,N,B,k,F);$.setMaterial(k,vt);let St=B.index,Nt=1;if(k.wireframe===!0){if(St=q.getWireframeAttribute(B),St===void 0)return;Nt=2}const Ot=B.drawRange,Lt=B.attributes.position;let Kt=Ot.start*Nt,he=(Ot.start+Ot.count)*Nt;ct!==null&&(Kt=Math.max(Kt,ct.start*Nt),he=Math.min(he,(ct.start+ct.count)*Nt)),St!==null?(Kt=Math.max(Kt,0),he=Math.min(he,St.count)):Lt!=null&&(Kt=Math.max(Kt,0),he=Math.min(he,Lt.count));const Ee=he-Kt;if(Ee<0||Ee===1/0)return;I.setup(F,k,Tt,B,St);let Te,fe=It;if(St!==null&&(Te=O.get(St),fe=Mt,fe.setIndex(Te)),F.isMesh)k.wireframe===!0?($.setLineWidth(k.wireframeLinewidth*J()),fe.setMode(A.LINES)):fe.setMode(A.TRIANGLES);else if(F.isLine){let Dt=k.linewidth;Dt===void 0&&(Dt=1),$.setLineWidth(Dt*J()),F.isLineSegments?fe.setMode(A.LINES):F.isLineLoop?fe.setMode(A.LINE_LOOP):fe.setMode(A.LINE_STRIP)}else F.isPoints?fe.setMode(A.POINTS):F.isSprite&&fe.setMode(A.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)lr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))fe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Dt=F._multiDrawStarts,ye=F._multiDrawCounts,te=F._multiDrawCount,en=St?O.get(St).bytesPerElement:1,Vi=lt.get(k).currentProgram.getUniforms();for(let nn=0;nn<te;nn++)Vi.setValue(A,"_gl_DrawID",nn),fe.render(Dt[nn]/en,ye[nn])}else if(F.isInstancedMesh)fe.renderInstances(Kt,Ee,F.count);else if(B.isInstancedBufferGeometry){const Dt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,ye=Math.min(B.instanceCount,Dt);fe.renderInstances(Kt,Ee,ye)}else fe.render(Kt,Ee)};function wn(E,N,B){E.transparent===!0&&E.side===pn&&E.forceSinglePass===!1?(E.side=$e,E.needsUpdate=!0,Cr(E,N,B),E.side=fi,E.needsUpdate=!0,Cr(E,N,B),E.side=pn):Cr(E,N,B)}this.compile=function(E,N,B=null){B===null&&(B=E),_=Pt.get(B),_.init(N),C.push(_),B.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(_.pushLight(F),F.castShadow&&_.pushShadow(F))}),E!==B&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(_.pushLight(F),F.castShadow&&_.pushShadow(F))}),_.setupLights();const k=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const ct=F.material;if(ct)if(Array.isArray(ct))for(let vt=0;vt<ct.length;vt++){const Tt=ct[vt];wn(Tt,B,F),k.add(Tt)}else wn(ct,B,F),k.add(ct)}),_=C.pop(),k},this.compileAsync=function(E,N,B=null){const k=this.compile(E,N,B);return new Promise(F=>{function ct(){if(k.forEach(function(vt){lt.get(vt).currentProgram.isReady()&&k.delete(vt)}),k.size===0){F(E);return}setTimeout(ct,10)}rt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let gn=null;function I0(E){gn&&gn(E)}function Tl(){_i.stop()}function Al(){_i.start()}const _i=new Yu;_i.setAnimationLoop(I0),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(E){gn=E,ft.setAnimationLoop(E),E===null?_i.stop():_i.start()},ft.addEventListener("sessionstart",Tl),ft.addEventListener("sessionend",Al),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(N),N=ft.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,N,b),_=Pt.get(E,C.length),_.init(N),C.push(_),Ct.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Ct,An,N.reversedDepth),gt=this.localClippingEnabled,j=At.init(this.clippingPlanes,gt),v=dt.get(E,S.length),v.init(),S.push(v),ft.enabled===!0&&ft.isPresenting===!0){const ct=M.xr.getDepthSensingMesh();ct!==null&&Xo(ct,N,-1/0,M.sortObjects)}Xo(E,N,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(bt,Ht),Ut=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Ut&&ht.addToRenderList(v,E),this.info.render.frame++,j===!0&&At.beginShadows();const B=_.state.shadowsArray;et.render(B,E,N),j===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=v.opaque,F=v.transmissive;if(_.setupLights(),N.isArrayCamera){const ct=N.cameras;if(F.length>0)for(let vt=0,Tt=ct.length;vt<Tt;vt++){const St=ct[vt];Rl(k,F,E,St)}Ut&&ht.render(E);for(let vt=0,Tt=ct.length;vt<Tt;vt++){const St=ct[vt];Cl(v,E,St,St.viewport)}}else F.length>0&&Rl(k,F,E,N),Ut&&ht.render(E),Cl(v,E,N);b!==null&&w===0&&(yt.updateMultisampleRenderTarget(b),yt.updateRenderTargetMipmap(b)),E.isScene===!0&&E.onAfterRender(M,E,N),I.resetDefaultState(),L=-1,U=null,C.pop(),C.length>0?(_=C[C.length-1],j===!0&&At.setGlobalState(M.clippingPlanes,_.state.camera)):_=null,S.pop(),S.length>0?v=S[S.length-1]:v=null};function Xo(E,N,B,k){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)B=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)_.pushLight(E),E.castShadow&&_.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){k&&Xt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ct);const vt=Q.update(E),Tt=E.material;Tt.visible&&v.push(E,vt,Tt,B,Xt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){const vt=Q.update(E),Tt=E.material;if(k&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Xt.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Xt.copy(vt.boundingSphere.center)),Xt.applyMatrix4(E.matrixWorld).applyMatrix4(Ct)),Array.isArray(Tt)){const St=vt.groups;for(let Nt=0,Ot=St.length;Nt<Ot;Nt++){const Lt=St[Nt],Kt=Tt[Lt.materialIndex];Kt&&Kt.visible&&v.push(E,vt,Kt,B,Xt.z,Lt)}}else Tt.visible&&v.push(E,vt,Tt,B,Xt.z,null)}}const ct=E.children;for(let vt=0,Tt=ct.length;vt<Tt;vt++)Xo(ct[vt],N,B,k)}function Cl(E,N,B,k){const{opaque:F,transmissive:ct,transparent:vt}=E;_.setupLightsView(B),j===!0&&At.setGlobalState(M.clippingPlanes,B),k&&$.viewport(z.copy(k)),F.length>0&&Ar(F,N,B),ct.length>0&&Ar(ct,N,B),vt.length>0&&Ar(vt,N,B),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Rl(E,N,B,k){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[k.id]===void 0&&(_.state.transmissionRenderTarget[k.id]=new di(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Es:Pn,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const ct=_.state.transmissionRenderTarget[k.id],vt=k.viewport||z;ct.setSize(vt.z*M.transmissionResolutionScale,vt.w*M.transmissionResolutionScale);const Tt=M.getRenderTarget(),St=M.getActiveCubeFace(),Nt=M.getActiveMipmapLevel();M.setRenderTarget(ct),M.getClearColor(X),it=M.getClearAlpha(),it<1&&M.setClearColor(16777215,.5),M.clear(),Ut&&ht.render(B);const Ot=M.toneMapping;M.toneMapping=hi;const Lt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),_.setupLightsView(k),j===!0&&At.setGlobalState(M.clippingPlanes,k),Ar(E,B,k),yt.updateMultisampleRenderTarget(ct),yt.updateRenderTargetMipmap(ct),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let he=0,Ee=N.length;he<Ee;he++){const Te=N[he],{object:fe,geometry:Dt,material:ye,group:te}=Te;if(ye.side===pn&&fe.layers.test(k.layers)){const en=ye.side;ye.side=$e,ye.needsUpdate=!0,Pl(fe,B,k,Dt,ye,te),ye.side=en,ye.needsUpdate=!0,Kt=!0}}Kt===!0&&(yt.updateMultisampleRenderTarget(ct),yt.updateRenderTargetMipmap(ct))}M.setRenderTarget(Tt,St,Nt),M.setClearColor(X,it),Lt!==void 0&&(k.viewport=Lt),M.toneMapping=Ot}function Ar(E,N,B){const k=N.isScene===!0?N.overrideMaterial:null;for(let F=0,ct=E.length;F<ct;F++){const vt=E[F],{object:Tt,geometry:St,group:Nt}=vt;let Ot=vt.material;Ot.allowOverride===!0&&k!==null&&(Ot=k),Tt.layers.test(B.layers)&&Pl(Tt,N,B,St,Ot,Nt)}}function Pl(E,N,B,k,F,ct){E.onBeforeRender(M,N,B,k,F,ct),E.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(M,N,B,k,E,ct),F.transparent===!0&&F.side===pn&&F.forceSinglePass===!1?(F.side=$e,F.needsUpdate=!0,M.renderBufferDirect(B,N,k,F,E,ct),F.side=fi,F.needsUpdate=!0,M.renderBufferDirect(B,N,k,F,E,ct),F.side=pn):M.renderBufferDirect(B,N,k,F,E,ct),E.onAfterRender(M,N,B,k,F,ct)}function Cr(E,N,B){N.isScene!==!0&&(N=re);const k=lt.get(E),F=_.state.lights,ct=_.state.shadowsArray,vt=F.state.version,Tt=H.getParameters(E,F.state,ct,N,B),St=H.getProgramCacheKey(Tt);let Nt=k.programs;k.environment=E.isMeshStandardMaterial?N.environment:null,k.fog=N.fog,k.envMap=(E.isMeshStandardMaterial?y:T).get(E.envMap||k.environment),k.envMapRotation=k.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",kt),Nt=new Map,k.programs=Nt);let Ot=Nt.get(St);if(Ot!==void 0){if(k.currentProgram===Ot&&k.lightsStateVersion===vt)return Dl(E,Tt),Ot}else Tt.uniforms=H.getUniforms(E),E.onBeforeCompile(Tt,M),Ot=H.acquireProgram(Tt,St),Nt.set(St,Ot),k.uniforms=Tt.uniforms;const Lt=k.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=At.uniform),Dl(E,Tt),k.needsLights=F0(E),k.lightsStateVersion=vt,k.needsLights&&(Lt.ambientLightColor.value=F.state.ambient,Lt.lightProbe.value=F.state.probe,Lt.directionalLights.value=F.state.directional,Lt.directionalLightShadows.value=F.state.directionalShadow,Lt.spotLights.value=F.state.spot,Lt.spotLightShadows.value=F.state.spotShadow,Lt.rectAreaLights.value=F.state.rectArea,Lt.ltc_1.value=F.state.rectAreaLTC1,Lt.ltc_2.value=F.state.rectAreaLTC2,Lt.pointLights.value=F.state.point,Lt.pointLightShadows.value=F.state.pointShadow,Lt.hemisphereLights.value=F.state.hemi,Lt.directionalShadowMap.value=F.state.directionalShadowMap,Lt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Lt.spotShadowMap.value=F.state.spotShadowMap,Lt.spotLightMatrix.value=F.state.spotLightMatrix,Lt.spotLightMap.value=F.state.spotLightMap,Lt.pointShadowMap.value=F.state.pointShadowMap,Lt.pointShadowMatrix.value=F.state.pointShadowMatrix),k.currentProgram=Ot,k.uniformsList=null,Ot}function Ll(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=uo.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Dl(E,N){const B=lt.get(E);B.outputColorSpace=N.outputColorSpace,B.batching=N.batching,B.batchingColor=N.batchingColor,B.instancing=N.instancing,B.instancingColor=N.instancingColor,B.instancingMorph=N.instancingMorph,B.skinning=N.skinning,B.morphTargets=N.morphTargets,B.morphNormals=N.morphNormals,B.morphColors=N.morphColors,B.morphTargetsCount=N.morphTargetsCount,B.numClippingPlanes=N.numClippingPlanes,B.numIntersection=N.numClipIntersection,B.vertexAlphas=N.vertexAlphas,B.vertexTangents=N.vertexTangents,B.toneMapping=N.toneMapping}function U0(E,N,B,k,F){N.isScene!==!0&&(N=re),yt.resetTextureUnits();const ct=N.fog,vt=k.isMeshStandardMaterial?N.environment:null,Tt=b===null?M.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:bs,St=(k.isMeshStandardMaterial?y:T).get(k.envMap||vt),Nt=k.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ot=!!B.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Lt=!!B.morphAttributes.position,Kt=!!B.morphAttributes.normal,he=!!B.morphAttributes.color;let Ee=hi;k.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Ee=M.toneMapping);const Te=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,fe=Te!==void 0?Te.length:0,Dt=lt.get(k),ye=_.state.lights;if(j===!0&&(gt===!0||E!==U)){const Xe=E===U&&k.id===L;At.setState(k,E,Xe)}let te=!1;k.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==ye.state.version||Dt.outputColorSpace!==Tt||F.isBatchedMesh&&Dt.batching===!1||!F.isBatchedMesh&&Dt.batching===!0||F.isBatchedMesh&&Dt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Dt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Dt.instancing===!1||!F.isInstancedMesh&&Dt.instancing===!0||F.isSkinnedMesh&&Dt.skinning===!1||!F.isSkinnedMesh&&Dt.skinning===!0||F.isInstancedMesh&&Dt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Dt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Dt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Dt.instancingMorph===!1&&F.morphTexture!==null||Dt.envMap!==St||k.fog===!0&&Dt.fog!==ct||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==At.numPlanes||Dt.numIntersection!==At.numIntersection)||Dt.vertexAlphas!==Nt||Dt.vertexTangents!==Ot||Dt.morphTargets!==Lt||Dt.morphNormals!==Kt||Dt.morphColors!==he||Dt.toneMapping!==Ee||Dt.morphTargetsCount!==fe)&&(te=!0):(te=!0,Dt.__version=k.version);let en=Dt.currentProgram;te===!0&&(en=Cr(k,N,F));let Vi=!1,nn=!1,Ls=!1;const be=en.getUniforms(),Ze=Dt.uniforms;if($.useProgram(en.program)&&(Vi=!0,nn=!0,Ls=!0),k.id!==L&&(L=k.id,nn=!0),Vi||U!==E){$.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),be.setValue(A,"projectionMatrix",E.projectionMatrix),be.setValue(A,"viewMatrix",E.matrixWorldInverse);const je=be.map.cameraPosition;je!==void 0&&je.setValue(A,wt.setFromMatrixPosition(E.matrixWorld)),tt.logarithmicDepthBuffer&&be.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&be.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),U!==E&&(U=E,nn=!0,Ls=!0)}if(F.isSkinnedMesh){be.setOptional(A,F,"bindMatrix"),be.setOptional(A,F,"bindMatrixInverse");const Xe=F.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),be.setValue(A,"boneTexture",Xe.boneTexture,yt))}F.isBatchedMesh&&(be.setOptional(A,F,"batchingTexture"),be.setValue(A,"batchingTexture",F._matricesTexture,yt),be.setOptional(A,F,"batchingIdTexture"),be.setValue(A,"batchingIdTexture",F._indirectTexture,yt),be.setOptional(A,F,"batchingColorTexture"),F._colorsTexture!==null&&be.setValue(A,"batchingColorTexture",F._colorsTexture,yt));const un=B.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Ft.update(F,B,en),(nn||Dt.receiveShadow!==F.receiveShadow)&&(Dt.receiveShadow=F.receiveShadow,be.setValue(A,"receiveShadow",F.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Ze.envMap.value=St,Ze.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&N.environment!==null&&(Ze.envMapIntensity.value=N.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=j1()),nn&&(be.setValue(A,"toneMappingExposure",M.toneMappingExposure),Dt.needsLights&&N0(Ze,Ls),ct&&k.fog===!0&&Rt.refreshFogUniforms(Ze,ct),Rt.refreshMaterialUniforms(Ze,k,at,st,_.state.transmissionRenderTarget[E.id]),uo.upload(A,Ll(Dt),Ze,yt)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(uo.upload(A,Ll(Dt),Ze,yt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&be.setValue(A,"center",F.center),be.setValue(A,"modelViewMatrix",F.modelViewMatrix),be.setValue(A,"normalMatrix",F.normalMatrix),be.setValue(A,"modelMatrix",F.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Xe=k.uniformsGroups;for(let je=0,qo=Xe.length;je<qo;je++){const vi=Xe[je];mt.update(vi,en),mt.bind(vi,en)}}return en}function N0(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function F0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(E,N,B){const k=lt.get(E);k.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),lt.get(E.texture).__webglTexture=N,lt.get(E.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:B,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){const B=lt.get(E);B.__webglFramebuffer=N,B.__useDefaultFramebuffer=N===void 0};const O0=A.createFramebuffer();this.setRenderTarget=function(E,N=0,B=0){b=E,D=N,w=B;let k=!0,F=null,ct=!1,vt=!1;if(E){const St=lt.get(E);if(St.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(A.FRAMEBUFFER,null),k=!1;else if(St.__webglFramebuffer===void 0)yt.setupRenderTarget(E);else if(St.__hasExternalTextures)yt.rebindTextures(E,lt.get(E.texture).__webglTexture,lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Lt=E.depthTexture;if(St.__boundDepthTexture!==Lt){if(Lt!==null&&lt.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(E)}}const Nt=E.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(vt=!0);const Ot=lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ot[N])?F=Ot[N][B]:F=Ot[N],ct=!0):E.samples>0&&yt.useMultisampledRTT(E)===!1?F=lt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ot)?F=Ot[B]:F=Ot,z.copy(E.viewport),V.copy(E.scissor),G=E.scissorTest}else z.copy(Yt).multiplyScalar(at).floor(),V.copy(Qt).multiplyScalar(at).floor(),G=ne;if(B!==0&&(F=O0),$.bindFramebuffer(A.FRAMEBUFFER,F)&&k&&$.drawBuffers(E,F),$.viewport(z),$.scissor(V),$.setScissorTest(G),ct){const St=lt.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+N,St.__webglTexture,B)}else if(vt){const St=N;for(let Nt=0;Nt<E.textures.length;Nt++){const Ot=lt.get(E.textures[Nt]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Nt,Ot.__webglTexture,B,St)}}else if(E!==null&&B!==0){const St=lt.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,St.__webglTexture,B)}L=-1},this.readRenderTargetPixels=function(E,N,B,k,F,ct,vt,Tt=0){if(!(E&&E.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St){$.bindFramebuffer(A.FRAMEBUFFER,St);try{const Nt=E.textures[Tt],Ot=Nt.format,Lt=Nt.type;if(!tt.textureFormatReadable(Ot)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Lt)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-k&&B>=0&&B<=E.height-F&&(E.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Tt),A.readPixels(N,B,k,F,Bt.convert(Ot),Bt.convert(Lt),ct))}finally{const Nt=b!==null?lt.get(b).__webglFramebuffer:null;$.bindFramebuffer(A.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,N,B,k,F,ct,vt,Tt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St)if(N>=0&&N<=E.width-k&&B>=0&&B<=E.height-F){$.bindFramebuffer(A.FRAMEBUFFER,St);const Nt=E.textures[Tt],Ot=Nt.format,Lt=Nt.type;if(!tt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Kt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Kt),A.bufferData(A.PIXEL_PACK_BUFFER,ct.byteLength,A.STREAM_READ),E.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Tt),A.readPixels(N,B,k,F,Bt.convert(Ot),Bt.convert(Lt),0);const he=b!==null?lt.get(b).__webglFramebuffer:null;$.bindFramebuffer(A.FRAMEBUFFER,he);const Ee=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await If(A,Ee,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Kt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ct),A.deleteBuffer(Kt),A.deleteSync(Ee),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,B=0){const k=Math.pow(2,-B),F=Math.floor(E.image.width*k),ct=Math.floor(E.image.height*k),vt=N!==null?N.x:0,Tt=N!==null?N.y:0;yt.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,B,0,0,vt,Tt,F,ct),$.unbindTexture()};const z0=A.createFramebuffer(),B0=A.createFramebuffer();this.copyTextureToTexture=function(E,N,B=null,k=null,F=0,ct=null){ct===null&&(F!==0?(lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=F,F=0):ct=0);let vt,Tt,St,Nt,Ot,Lt,Kt,he,Ee;const Te=E.isCompressedTexture?E.mipmaps[ct]:E.image;if(B!==null)vt=B.max.x-B.min.x,Tt=B.max.y-B.min.y,St=B.isBox3?B.max.z-B.min.z:1,Nt=B.min.x,Ot=B.min.y,Lt=B.isBox3?B.min.z:0;else{const un=Math.pow(2,-F);vt=Math.floor(Te.width*un),Tt=Math.floor(Te.height*un),E.isDataArrayTexture?St=Te.depth:E.isData3DTexture?St=Math.floor(Te.depth*un):St=1,Nt=0,Ot=0,Lt=0}k!==null?(Kt=k.x,he=k.y,Ee=k.z):(Kt=0,he=0,Ee=0);const fe=Bt.convert(N.format),Dt=Bt.convert(N.type);let ye;N.isData3DTexture?(yt.setTexture3D(N,0),ye=A.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(yt.setTexture2DArray(N,0),ye=A.TEXTURE_2D_ARRAY):(yt.setTexture2D(N,0),ye=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,N.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,N.unpackAlignment);const te=A.getParameter(A.UNPACK_ROW_LENGTH),en=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Vi=A.getParameter(A.UNPACK_SKIP_PIXELS),nn=A.getParameter(A.UNPACK_SKIP_ROWS),Ls=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Te.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Te.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Nt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ot),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Lt);const be=E.isDataArrayTexture||E.isData3DTexture,Ze=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){const un=lt.get(E),Xe=lt.get(N),je=lt.get(un.__renderTarget),qo=lt.get(Xe.__renderTarget);$.bindFramebuffer(A.READ_FRAMEBUFFER,je.__webglFramebuffer),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,qo.__webglFramebuffer);for(let vi=0;vi<St;vi++)be&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,lt.get(E).__webglTexture,F,Lt+vi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,lt.get(N).__webglTexture,ct,Ee+vi)),A.blitFramebuffer(Nt,Ot,vt,Tt,Kt,he,vt,Tt,A.DEPTH_BUFFER_BIT,A.NEAREST);$.bindFramebuffer(A.READ_FRAMEBUFFER,null),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||lt.has(E)){const un=lt.get(E),Xe=lt.get(N);$.bindFramebuffer(A.READ_FRAMEBUFFER,z0),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,B0);for(let je=0;je<St;je++)be?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,un.__webglTexture,F,Lt+je):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,un.__webglTexture,F),Ze?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Xe.__webglTexture,ct,Ee+je):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Xe.__webglTexture,ct),F!==0?A.blitFramebuffer(Nt,Ot,vt,Tt,Kt,he,vt,Tt,A.COLOR_BUFFER_BIT,A.NEAREST):Ze?A.copyTexSubImage3D(ye,ct,Kt,he,Ee+je,Nt,Ot,vt,Tt):A.copyTexSubImage2D(ye,ct,Kt,he,Nt,Ot,vt,Tt);$.bindFramebuffer(A.READ_FRAMEBUFFER,null),$.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Ze?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(ye,ct,Kt,he,Ee,vt,Tt,St,fe,Dt,Te.data):N.isCompressedArrayTexture?A.compressedTexSubImage3D(ye,ct,Kt,he,Ee,vt,Tt,St,fe,Te.data):A.texSubImage3D(ye,ct,Kt,he,Ee,vt,Tt,St,fe,Dt,Te):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ct,Kt,he,vt,Tt,fe,Dt,Te.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ct,Kt,he,Te.width,Te.height,fe,Te.data):A.texSubImage2D(A.TEXTURE_2D,ct,Kt,he,vt,Tt,fe,Dt,Te);A.pixelStorei(A.UNPACK_ROW_LENGTH,te),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,en),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Vi),A.pixelStorei(A.UNPACK_SKIP_ROWS,nn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ls),ct===0&&N.generateMipmaps&&A.generateMipmap(ye),$.unbindTexture()},this.initRenderTarget=function(E){lt.get(E).__webglFramebuffer===void 0&&yt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?yt.setTextureCube(E,0):E.isData3DTexture?yt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?yt.setTexture2DArray(E,0):yt.setTexture2D(E,0),$.unbindTexture()},this.resetState=function(){D=0,w=0,b=null,$.reset(),I.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const er=[{id:"wasd",move:"WASD",jump:"Space",sit:"KeyE",wave:"KeyQ",eat:"KeyB"},{id:"asd",move:"方向鍵",jump:"KeyA",sit:"KeyS",wave:"KeyD",eat:"KeyB"},{id:"jsw",move:"方向鍵",jump:"KeyJ",sit:"KeyS",wave:"KeyW",eat:"KeyB"}],Ku="BrBearCity.keyboard";function K1(){try{const i=localStorage.getItem(Ku);return er.find(t=>t.id===i)??er[0]}catch{return er[0]}}let Cn=K1();function Q1(i){Cn=i;try{localStorage.setItem(Ku,i.id)}catch{}}const us=i=>i.replace(/^Key/,"");function t_(i){return i===Cn.jump||i==="Space"||i==="KeyJ"?"jump":i===Cn.sit||i==="KeyE"?"sit":i===Cn.wave||i==="KeyQ"?"wave":i===Cn.eat?"eat":i}const Pe=28,xs=Pe-.65,Hn={x:-13,z:8,radius:10,height:3.35},pr={x:9,z:13},wo=[{name:"貝殼海灘",x:-4.6,z:-20.8,view:{yaw:.06,pitch:.066,zoom:.75}},{name:"風車山丘",x:Hn.x,z:Hn.z,view:{yaw:.49,pitch:.16,zoom:.73}},{name:"蜜糖小城",...pr,view:{yaw:-1.21,pitch:.065,zoom:.34}},{name:"花朵草地",x:0,z:0,view:{yaw:0,pitch:.131,zoom:1}}],Fi=[[6,-7],[-5.45,-4.85],[11,3],[-8,13],[-16,-10],[16,-8],[-20,0],[-3,18],[-11,19],[18,0],[22,8],[7,22],[-19,12],[-10,-13],[11,-14],[1,23],[-21,-5]];function Qu(i,t){return i===6||i===-8||t===0||i===-16||t===22||i===-19}const wr=[{x:3.6,z:8.6,style:"florist",name:"花 日 和",floors:1},{x:10.3,z:8.6,style:"bakery",name:"海 風 堂",floors:2},{x:17,z:8.6,style:"books",name:"小 島 書 店",floors:1},{x:2.2,z:17.4,style:"honey",name:"蜂 蜜 屋",floors:2},{x:8.9,z:17.4,style:"cafe",name:"喫 茶 室",floors:1},{x:15.6,z:17.4,style:"gifts",name:"空 色 雜 貨",floors:2}],ul=[{x:-9,z:-21.5,color:15759718},{x:6,z:-22,color:6405052},{x:14,z:-18.5,color:16755264}],Eo={x:-15.6,z:7},fl=[...Fi.map(([i,t])=>({x:i,z:t,r:.47})),...wr.flatMap(({x:i,z:t})=>{const e=t<pr.z?1:-1;return[{x:i,z:t,r:2.55},...[-1,1].flatMap(n=>[{x:i+n*1.72,z:t-e*1.36,r:.99},{x:i+n*1.72,z:t+e*1.56,r:1.035}]),{x:i-e*.75,z:t+e*2.05,r:1.015}]}),...ul.map(({x:i,z:t})=>({x:i,z:t,r:.21})),{...Eo,r:1.26}],Pc="M0 -21 C4 -15 -4 -11 -2 -5 Q-1 -3 0 0 C-2 4 -8 3 -13 8 M0 0 C4 4 -3 8 0 13 L19 13 M-13 8 Q-10 17 0 13",Lc="M0 13 H19";function e_(i){return 26.2-Vt.smoothstep(-Math.sin(i),.29,.97)*8.4+Math.sin(5*i)*.37+Math.cos(9*i)*.29}const t0=Array.from({length:256},(i,t)=>{const e=t*Math.PI/128,n=e_(e);return[n*Math.cos(e),n*Math.sin(e)]});function Le(i,t){const e=Math.hypot(i-Hn.x,t-Hn.z),n=1-Vt.smoothstep(e,2.4,Hn.radius),s=Vt.smoothstep(Math.hypot(i,t),25.4,Pe);return n*Hn.height-s*.72}function Dc(i,t){return new P(Le(i-.12,t)-Le(i+.12,t),2*.12,Le(i,t-.12)-Le(i,t+.12)).normalize()}const mr=.46,fs=1.73;function To(i,t,e){return Math.hypot(i,t)<=xs+1e-7&&fl.every(n=>Math.hypot(i-n.x,t-n.z)>=n.r+mr-1e-7)&&e.every(n=>Math.hypot(i-n.x,t-n.z)>=fs-1e-7)}function dl(i,t,e=[]){const n=i.x,s=i.z;i.add(t),i.y=0,i.lengthSq()>xs*xs&&i.setLength(xs);function r(h,u,d){const f=i.x-h,x=i.z-u,g=Math.hypot(f,x);g>=d||(i.x=h+(g?f/g:1)*d,i.z=u+(g?x/g:0)*d)}for(const h of fl)r(h.x,h.z,h.r+mr);for(const h of e)r(h.x,h.z,fs);if(To(i.x,i.z,e))return;let o=1/0,a=n,c=s;const l=t.lengthSq()>0;for(const h of e){if(Math.hypot(i.x-h.x,i.z-h.z)>fs*2)continue;const u=Math.atan2(i.z-h.z,i.x-h.x);for(let d=0;d<180;d++){const f=u+Math.PI*d/90,x=h.x+Math.cos(f)*fs,g=h.z+Math.sin(f)*fs,m=(i.x-x)**2+(i.z-g)**2;m>=o||l&&Math.hypot(n-x,s-g)>t.length()+.07||To(x,g,e)&&(o=m,a=x,c=g)}}i.set(a,0,c)}const e0="BrBearCity.island.v2",n_="BrBearCity.island.v1";function Ic(i){return Array.isArray(i)&&i.length===3&&i.every(Number.isFinite)&&Math.hypot(i[0],i[1])<=xs+.01}function pl(){try{const i=JSON.parse(localStorage.getItem(e0)||"null");if(i?.points&&typeof i.points=="object"&&!Array.isArray(i.points))return i;const t=JSON.parse(localStorage.getItem(n_)||"null");if(Array.isArray(t?.points))return{active:t.active===1?"cat":"bear",points:{bear:t.points[0],cat:t.points[1]}}}catch{}}function i_(i){const t=pl();return i.some(({model:e})=>Ic(t?.points[e.spec.id]))}function s_(i,t){try{const e={...pl()?.points};for(const{pos:n,model:s}of i)e[s.spec.id]=[n.x,n.z,s.root.rotation.y];localStorage.setItem(e0,JSON.stringify({active:i[t].model.spec.id,points:e}))}catch{}}function r_(i){const t=pl(),e=[];for(const n of[!0,!1])for(const{model:s,pos:r}of i){const o=t?.points[s.spec.id];if(Ic(o)===n){if(Ic(o)&&(r.set(o[0],0,o[1]),s.root.rotation.y=o[2]),!n)for(const a of e){const c=r.x-a.x,l=r.z-a.z,h=Math.hypot(c,l);h<2.04&&r.set(a.x+(h?c/h:1)*2.08,0,a.z+(h?l/h:0)*2.08)}if(dl(r,new P,e),!To(r.x,r.z,e))for(let a=1;a<24e3;a++){const c=.36*Math.sqrt(a),l=a*2.39996,h=r.x+c*Math.cos(l),u=r.z+c*Math.sin(l);if(To(h,u,e)){r.set(h,0,u);break}}r.y=Le(r.x,r.z),e.push(r)}}return Math.max(0,i.findIndex(n=>n.model.spec.id===t?.active))}function o_(i,t,e,n){const s=document.querySelector("#welcome"),r=s.querySelector("#play"),o=s.querySelector("#guide-button"),a=s.querySelector("#system-settings"),c=s.querySelector("#guide"),l=[r,o,a],h=new an(31,1,.05,210),u=matchMedia("(prefers-reduced-motion: reduce)"),d=t.filter(M=>M.visible&&(M.name==="building"||M.name==="parasol"));for(const M of d)M.visible=!1;const f=t.find(M=>M.name==="lighthouse"&&M.position.z<0),x=f?.scale.clone(),g=f?.position.x,m={bear:[0,.47,-.055],cat:[-2.03,0,.26],dog:[2.08,-.02,-.14]},p=i.filter(M=>m[M.model.spec.id]);for(const M of i){const R=m[M.model.spec.id];M.model.root.visible=!!R,R&&(M.pos.set(R[0],0,R[1]),M.model.root.rotation.y=R[2])}o.onclick=()=>{const M=Cn;s.querySelector("#move-keys").textContent=M.id==="wasd"?" WASD 或方向鍵":"方向鍵",s.querySelector("#action-keys").textContent=[us(M.jump)+" 跳躍",us(M.sit)+" 坐下",us(M.wave)+" 揮手",us(M.eat)+" 吃東西"].join("　"),c.showModal()},c.querySelector("button").onclick=()=>c.close(),c.onclick=M=>{M.target===c&&c.close()},a.onclick=e;function v(M){if(M.altKey||M.metaKey||M.ctrlKey||document.querySelector("dialog[open]")||(M.stopImmediatePropagation(),r.disabled))return;const R=l.findIndex(w=>w===document.activeElement),D=Math.max(0,R);if(["ArrowLeft","ArrowUp","ArrowRight","ArrowDown"].includes(M.code)){M.preventDefault();const w=M.code==="ArrowLeft"||M.code==="ArrowUp"?-1:1;l[(D+w+l.length)%l.length].focus()}else(M.key==="Enter"||M.code==="Space")&&(M.preventDefault(),M.repeat||l[D].click())}window.addEventListener("keydown",v,!0),c.onkeydown=M=>M.stopPropagation(),r.onclick=()=>{window.removeEventListener("keydown",v,!0);for(const M of d)M.visible=!0;f&&x&&g!==void 0&&(f.scale.copy(x),f.position.x=g);for(const M of i){const[R,D]=M.model.spec.spawn;M.pos.set(R,0,D),M.model.root.visible=!0,M.model.root.rotation.y=0,M.wave=M.pose.wave=0}s.remove(),document.body.classList.remove("opening"),n()};let _=!1,S=0,C=0;return{camera:h,get open(){return s.isConnected},resize(M){_=M>1.2;const R=_?Math.max(.25,.525/M):Math.max(.355,.325/M);h.fov=Vt.radToDeg(2*Math.atan(R)),h.setViewOffset(M,1,_?-.202*M:0,_?-.038:.096,M,1),f&&x&&(f.scale.copy(x).multiplyScalar(_?.95:.58),f.position.x=_?-9.1:-8.3)},animate(M,R){const D=u.matches?0:Math.sin(M*.23)*.21;h.position.set(D,_?3.57:2.78,11.75),h.lookAt(0,1.63,0),!u.matches&&M>=S&&p.length&&(p[C++%p.length].wave=1.65,S=M+5.5),p.forEach((w,b)=>w.tick(M+.45+b*.56,R))},ready(){if(r.disabled){document.body.classList.remove("loading"),r.querySelector("span").textContent=i_(i)?"繼續遊戲":"開始遊戲";for(const M of l)M.disabled=!1}}}}const Gs=new P;function dn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Gs.copy(t),Gs[n]=0,Gs.normalize();const l=.5*o/(o+a),h=1-Gs.angleTo(i)/c;return Math.sign(Gs[e])===1?h*l:a/(o+a)+l+l*(1-h)}class Ps extends Bi{constructor(t=1,e=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new P,l=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,x=u.length/6,g=new P,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/x)){case 0:g.set(1,0,0),f[v+0]=dn(g,l,"z","y",r,n),f[v+1]=1-dn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[v+0]=1-dn(g,l,"z","y",r,n),f[v+1]=1-dn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[v+0]=1-dn(g,l,"x","z",r,t),f[v+1]=dn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[v+0]=1-dn(g,l,"x","z",r,t),f[v+1]=1-dn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[v+0]=1-dn(g,l,"x","y",r,t),f[v+1]=1-dn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[v+0]=dn(g,l,"x","y",r,t),f[v+1]=1-dn(g,l,"y","x",r,e);break}}static fromJSON(t){return new Ps(t.width,t.height,t.depth,t.segments,t.radius)}}const Ta=new Map;function a_(i){return typeof i!="number"?i:(Ta.has(i)||Ta.set(i,new Ue({color:i,roughness:.8})),Ta.get(i))}function jt(i,t=0,e=0,n=0){const s=new ci;return s.position.set(t,e,n),i.add(s),s}function ce(i,t,e,n=0,s=0,r=0){const o=new De(t,a_(e));return o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,i.add(o),o}const c_=new Yn(1,48,32);function xt(i,t,e,n,s,r,o=r,a=r){const c=ce(i,c_,t,e,n,s);return c.scale.set(r,o,a),c}function l_(i,t,e,n,s,r,o,a,c){return ce(i,new Ps(r,o,a,5,c),t,e,n,s)}function Sn(i,t,e,...n){return ce(i,new Sr(new zo(n.map(s=>new P(...s))),24,e,10),t)}function xr(i,t,e){return ce(i,new br(new al(e.map(([n,s])=>new nt(n,s))).getPoints(45),64),t)}const n0=16775153,h_=`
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
`,Gh={puppy:`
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
  `};function He(i,t="cream"){const e=new Ue({color:i,roughness:1});return e.customProgramCacheKey=()=>t,e.onBeforeCompile=n=>{const s=`varying vec3 vCoat; varying vec2 vUvCoat;
`;n.vertexShader=s+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vCoat=position; vUvCoat=uv;`),n.fragmentShader=s+h_+n.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec3 p=vCoat;
 ${t==="bearFace"||t==="puppy"?Gh.teddy:""}
 ${Gh[t]}
 float fluff=nap(p*vec3(240.,141.,180.));
 diffuseColor.rgb*=.89+.22*fluff;
 `).replace("#include <opaque_fragment>",`
 float sheen=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.45);
 outgoingLight+=vec3(.32,.25,.20)*sheen*(.5+fluff);
 outgoingLight*=.93+.12*fluff;
 #include <opaque_fragment>`)},e}function Qe(i,t,e,n,s=!1){const r=i.geometry,o=r.index,{position:a,normal:c,uv:l}=r.attributes,h=new P,u=new P,d=new P,f=new Float32Array(o.count/3);let x=0,g=781;function m(){return g=g*16807%2147483647,g/2147483647}for(let st=0;st<f.length;st++)h.fromBufferAttribute(a,o.getX(3*st)),u.fromBufferAttribute(a,o.getX(3*st+1)),d.fromBufferAttribute(a,o.getX(3*st+2)),x+=u.sub(h).cross(d.sub(h)).length(),f[st]=x;const p=n?3:2,v=p*2+1,_=new Float32Array(t*v*3),S=new Float32Array(_.length),C=new Float32Array(t*v*2),M=new Uint32Array(t*(v-2)*3),R=new P,D=new P,w=new P,b=new P,L=new P,U=new P,z=new P,V=new P;let G=0,X=0;for(let st=0;st<t;st++){const at=m()*x;let bt=0,Ht=f.length-1;for(;bt<Ht;){const tt=bt+Ht>>1;f[tt]<at?bt=tt+1:Ht=tt}const Yt=Math.sqrt(m()),Qt=m(),ne=[1-Yt,Yt*(1-Qt),Yt*Qt];R.setScalar(0),D.setScalar(0);let Y=0,j=0;for(let tt=0;tt<3;tt++){const $=o.getX(bt*3+tt),_t=ne[tt];R.addScaledVector(h.fromBufferAttribute(a,$),_t),D.addScaledVector(h.fromBufferAttribute(c,$),_t),Y+=l.getX($)*_t,j+=l.getY($)*_t}D.normalize();const{x:gt,y:Ct,z:wt}=R;w.set(D.z,0,-D.x).normalize(),b.crossVectors(D,w);const Xt=Math.sin(24*gt+7*Math.sin(9*Ct))+Math.cos(21*wt+15*Ct),re=n?Xt*2.7+m()*.82:Math.atan2(gt*1.8,-.9-Ct)+.16*Xt+.32*(m()-.5);L.copy(w).multiplyScalar(Math.sin(re)).addScaledVector(b,Math.cos(re)),U.crossVectors(L,D);const Ut=s&&wt>.55&&(Math.hypot(Math.abs(gt)-.38,Ct-(n?.1:-.14))<(n?.144:.31)||(n?Math.hypot(gt*1.69,(Ct+.3)*2.16)<1.02:Math.abs(gt)<.27&&Ct<-.1)),J=e*(.61+.68*m())*(Ut?.23:1),A=e*(n?.15:.086)*(.65+.62*m()),K=(m()-.5)*.6,rt=G;for(let tt=0;tt<=p;tt++){const $=tt/p,_t=n?Math.sin($*2.33):$;z.copy(R).addScaledVector(D,J*((n?.65:.45)*Math.sin($*1.9)-.1)).addScaledVector(L,J*_t).addScaledVector(U,J*(K*$*$+(n?.49*$*$:0))),V.copy(D).addScaledVector(L,n?.32*($-.36):.07).addScaledVector(U,K*.41).normalize();for(let lt=-1;lt<=1&&(h.copy(z).addScaledVector(U,lt*A*(1-$)).toArray(_,G*3),V.toArray(S,G*3),C[G*2]=Y,C[G*2+1]=j,G++,tt!==p);lt+=2);}for(let tt=rt;tt<G-2;tt++){const $=(tt-rt)%2;M[X++]=tt+$,M[X++]=tt+1-$,M[X++]=tt+2}}const it=new Re;it.setAttribute("position",new ze(_,3)),it.setAttribute("normal",new ze(S,3)),it.setAttribute("uv",new ze(C,2)),it.setIndex(new ze(M,1));const W=new De(it,i.material);W.name="plush-pile",W.receiveShadow=!0,i.add(W)}function u_(){const t=new Uint8Array(262144);for(let n=0;n<256*256;n++){const s=n%256*Math.PI/8,r=Math.floor(n/256)*Math.PI/8,o=Math.cos(s+.73*Math.sin(r)*Math.sin(s*.5)),a=Math.cos(r*2+Math.sin(s*1.5)),c=184+40*o+18*a+11*Math.sin(s*5+r*3);t.set([c,c,c,255],n*4)}const e=new Fo(t,256,256);return e.wrapS=e.wrapT=ys,e.generateMipmaps=!0,e.minFilter=yf,e.magFilter=Ke,e.needsUpdate=!0,e}const f_=u_();function Di(i,t,e,n=!1){const s=f_.clone();return s.repeat.set(t/16,e/16),s.needsUpdate=!0,new ip({color:new zt(i).multiplyScalar(1.31),map:s,bumpMap:s,bumpScale:n?8e-4:.0028,roughness:n?.45:.88,sheen:n?.65:.4,sheenColor:16772066,sheenRoughness:.68})}function Ao(i,t,e,n,s){const r=new pi(new Yn(1,8,5),new Ue({color:s}),n),o=new Ce;for(let a=0;a<n;a++){const c=Math.PI*2*a/n;o.position.set(Math.sin(c)*e,t,.89*e*Math.cos(c)),o.rotation.y=Math.atan2(.89*Math.sin(c),Math.cos(c)),o.scale.set(e*2.05/n,.0045,.0055),o.updateMatrix(),r.setMatrixAt(a,o.matrix)}i.add(r)}function Go(i){const t=new Ue({color:i,roughness:.26});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
 vec3 reflected=reflect(-normalize(vViewPosition),normal);
 float lightbox=pow(max(0.,dot(reflected,normalize(vec3(-.47,.67,.62)))),14.);
 float horizon=smoothstep(-.35,.66,reflected.y);
 outgoingLight+=vec3(.13,.15,.19)*horizon*.29+vec3(.28,.25,.22)*lightbox;
 #include <opaque_fragment>`)},t}const d_=Di(16745630,48,24,!0);function i0(i,t,e,n,s){const r=jt(i,t,e,n);r.scale.setScalar(s);for(const o of[-1,1]){const a=xt(r,d_,o*.121,0,0,.119,.12,.063),c=a.geometry=a.geometry.clone(),l=c.attributes.position;for(let h=0;h<l.count;h++){const u=l.getX(h)*o,d=l.getY(h);l.setY(h,d*(.85+.57*u)),l.setZ(h,l.getZ(h)-.33*Math.exp(-d*d*24)*(1-u))}c.computeVertexNormals()}return xt(r,16753333,0,0,.026,.052,.061,.054),r}function Co(i,t,e,n,s){const r=ce(i,new $n(e,n,10,64),s,0,t,0);return r.rotation.x=Math.PI/2,r.scale.y=.89,r}function s0(i,t){const e=t?16755640:8372986,n=Di(e,144,56),s=t?15632283:5283033,r=xr(i,Di(e,160,78),[[0,.363],[.494,.362],[.557,.409],[.561,.525],[.55,.805],[.501,1.027],[.398,1.185],[0,1.215]]);r.scale.z=.89;const o=r.geometry,a=o.attributes.position,c=[];for(let h=0;h<a.count;h++){const u=a.getY(h),d=Math.atan2(a.getX(h),a.getZ(h)),f=Math.sin(10*d+5*u)+.42*Math.cos(16*d-4*u),x=1+.019*f*Math.exp(-Math.pow((u-.62)*5,2));a.setX(h,a.getX(h)*x),a.setZ(h,a.getZ(h)*x);const g=1-.42*Vt.smoothstep(u,.78,1.07)-.23*Math.pow(Math.abs(Math.sin(d)),8)+.038*f;c.push(g,g,g)}o.setAttribute("color",new Jt(c,3)),o.computeVertexNormals(),r.material.vertexColors=!0,Ao(i,.403,.56,70,t?16768741:12378879),Co(i,.425,.55,.012,s),Co(i,.377,.536,.016,n);const l=xt(i,n,0,1.01,-.386,.552,.319,.258);l.rotation.x=.37,Sn(i,n,.095,[-.222,1.095,-.504],[-.449,1.157,-.263],[-.473,1.139,.071],[-.292,1.074,.365],[0,1,.468],[.292,1.074,.365],[.473,1.139,.071],[.449,1.157,-.263],[.222,1.095,-.504]);for(const h of[-1,1])Sn(i,s,.011,[0,.922,.502],[h*.263,.983,.421],[h*.47,1.057,.191]);if(t){i0(i,0,.965,.546,.83),xt(i,16775149,0,.687,.494,.139,.102,.024);for(const h of[-1,1])xt(i,16775149,h*.088,.78,.493,.033,.067,.018).rotation.z=-h*.42,xt(i,10772569,h*.054,.691,.517,.012);xt(i,16746901,0,.67,.52,.014,.01,.006)}else for(const h of[-1,1])Sn(i,12444156,.016,[h*.12,.986,.532],[h*.14,.88,.511],[h*.151,.762,.505]),xt(i,3701688,h*.151,.747,.508,.021,.038,.021);return{cloth:Di(e,64,36),trim:s}}function r0(i,t,e,n,s){xt(i,t,0,-.146,0,.208,.254,.217),Co(i,-.307,.158,.035,t),Co(i,-.284,.175,.009,e);const r=jt(i,0,-.438,.03);if(Ao(i,-.311,.193,30,s?16768741:12378879),Qe(xt(r,n,0,0,0,.175,.192,.182),2550,.135,!s),s){xt(r,16752040,0,-.021,-.175,.073,.056,.018);for(const o of[-1,0,1])xt(r,16756154,o*.083,-.084+.042*Math.abs(o),-.147,.031,.035,.024)}return r}function ml(i,t,e,n,s,r,o){const a=xt(i,t,0,0,0,e,n,s),c=a.geometry=a.geometry.clone(),l=c.attributes.position;for(let h=0;h<l.count;h++){const u=l.getY(h),d=1-r*u,f=Math.max(0,-u),x=u*(1.055-.055*u*u)+f**4*o;l.setXYZ(h,l.getX(h)*d,x,l.getZ(h)*d)}return c.computeVertexNormals(),a}const Xs=new xi({color:16776698}),p_=Go(1510931);function o0(i,t,e,n){const s=jt(i);return s.position.copy(t.position),s.rotation.copy(t.rotation),Sn(s,3350304,.019,[-e,-.018,n*.68],[0,.032,n],[e,-.018,n*.68]),s}function a0(i,t,e,n,s,r=1){const o=jt(i,e*t,n,s);o.rotation.y=t*.31,xt(o,p_,0,0,0,.072*r,.074*r,.061*r),xt(o,Xs,-.023*r,.026*r,.054*r,.009*r);const a=o0(i,o,.095*r,.054*r);return{eye:o,lid:a}}function m_(i,t){const e=jt(i,t.spawn[0],0,t.spawn[1]);e.name=t.id,e.scale.setScalar(t.scale);const n=jt(e),s=jt(n,0,t.headHeight,.02),r=t.fur(),o=t.dress(n,r),a=t.tail(n,r),c=t.face(s,r),l=[],h=[],u=[],d=[],f=[],x=[];for(const m of[-1,1]){const p=jt(n,m*.246,.482,0);l.push(p),Qe(xt(p,r,0,-.216,.027,.219,.269,.246),3050,.114,t.curly),t.foot(p);const v=jt(n,m*.456,1.03,0);h.push(v),u.push(o(v)),d.push(t.ear(s,m,r));const{eye:_,lid:S}=t.eye(s,m);f.push(_),x.push(S)}const g=[];return e.traverse(m=>{m.name==="plush-pile"&&g.push(m)}),{spec:t,restingMouth:c,root:e,body:n,head:s,legs:l,arms:h,ears:d,eyes:f,lids:x,paws:u,tail:a,pile:g}}const Hh=12879440,x_={id:"bear",name:"小熊",portrait:`<g fill="#bd7d43"><circle cx="7.8" cy="10" r="6.6"/><circle cx="32.2" cy="10" r="6.6"/></g>
  <g fill="#854727"><circle cx="8" cy="10" r="4"/><circle cx="32" cy="10" r="4"/></g>
  <ellipse cx="20" cy="21" rx="17.6" ry="15.7" fill="#c98a51"/>
  <ellipse cx="20" cy="26" rx="9.6" ry="6.5" fill="#fff5ee"/>
  <g fill="#311e1b"><circle cx="13" cy="20" r="1.8"/><circle cx="27" cy="20" r="1.8"/><ellipse cx="20" cy="23.5" rx="2.7" ry="1.9"/></g>
  <path stroke="#42251f" stroke-width=".9" d="M20 24v5"/>`,spawn:[-2.06,0],scale:1,snack:{favorite:"donut",mouth:[-.33,.895]},headHeight:1.856,look:.072,earAngle:.05,curly:!0,fur:()=>He(Hh,"teddy"),face(i){Qe(ml(i,He(Hh,"bearFace"),.927,.79,.77,.071,.158),42500,.071,!0,!0),Qe(xt(i,He(n0),0,-.235,.7,.518,.34,.198),5600,.034,!1),xt(i,Go(4596769),0,-.069,.875,.127,.078,.061),Sn(i,5321001,.006,[0,-.114,.887],[0,-.195,.898],[0,-.26,.898],[0,-.318,.894])},eye:(i,t)=>a0(i,t,.359,.078,.708),ear(i,t,e){const n=jt(i,t*.746,.405,-.042);return Qe(xt(n,e,0,.062,0,.293,.282,.16),4100,.116,!0),xt(n,He(9327662,"teddy"),0,.069,.067,.195,.19,.108),n},tail(i,t){const e=jt(i,0,.552,-.404);return xt(e,t,0,0,-.092,.159),e},dress(i,t){const{cloth:e,trim:n}=s0(i,!1);return s=>r0(s,e,n,t,!1)},foot(i){xt(i,9656623,0,-.46,.027,.125,.038,.134)}},g_=Go(1510931),Aa=11904686;function c0(i,t){return .032-.48*i*i-.56*t*t-.02*t}function Ca(i,t,e,n){const s=new zo(e.map(([u,d])=>new P(t*u,d,c0(u,d)+.009))),r=18,o=8,a=new Sr(s,r,n,o),c=a.attributes.position,l=new P,h=new P;for(let u=0;u<=r;u++){const d=u/r;s.getPointAt(d,l);for(let f=0;f<=o;f++){const x=u*(o+1)+f;h.fromBufferAttribute(c,x).lerp(l,d*d),c.setXYZ(x,h.x,h.y,h.z)}}a.computeVertexNormals(),ce(i,a,3217697)}const __={id:"cat",name:"小貓",portrait:`<path fill="#afa0ab" d="M3 20Q-1 -4 13 10Q20 8 27 10Q41 -4 37 20Q41 37 20 37Q-1 37 3 20"/>
  <path fill="#fc9ba8" d="M5 16L4 8L11 12ZM35 16L36 8L29 12Z"/>
  <path fill="#fff8ef" d="M4 28Q15 25 20 14Q25 25 36 28Q33 36 20 36Q7 36 4 28"/>
  <path stroke="#877783" stroke-width="2" d="M15 10l1 5m4-6v3m5-2-1 5"/>
  <g fill="#2d2025"><circle cx="12.5" cy="22" r="3.5"/><circle cx="27.5" cy="22" r="3.5"/></g>
  <g fill="white"><circle cx="11.5" cy="21" r="1"/><circle cx="26.5" cy="21" r="1"/></g>
  <path stroke="#923844" fill="none" d="M17 28q1 1 3-1q2 2 3 1"/>
  <path fill="#fa738b" d="M18 25Q20 23 22 25L20 27Z M29 10Q19 0 21 11Q21 14 29 10Q36 19 36 10Q36 7 29 10"/>
  <circle cx="29" cy="10" r="2" fill="#ffa5b4"/>`,spawn:[0,0],scale:.94,snack:{favorite:"taiyaki",mouth:[-.34,.769]},headHeight:1.863,look:-.072,earAngle:-.52,sitOffset:.255,blinkThreshold:.32,curly:!1,fur:()=>He(16775669,"cream"),face(i,t){Qe(ml(i,He(Aa,"kitten"),.927,.754,.77,.165,.058),32500,.066,!1,!0),i0(i,.604,.579,.453,1.22).rotation.set(-.28,.42,-.46);const n=jt(i);xt(n,9903662,0,-.331,.726,.107,.087,.041),xt(n,16743302,0,-.381,.749,.064,.039,.014);for(const a of[-1,1]){const c=xt(i,t,a*.116,-.234,.683,.157,.094,.121);c.rotation.z=a*.11,Sn(i,10109001,.0065,[0,-.269,.787],[a*.061,-.31,.757],[a*.12,-.32,.738],[a*.178,-.303,.732])}const s=xt(i,16408951,0,-.211,.801,.064,.035,.034),r=s.geometry=s.geometry.clone(),o=r.attributes.position;for(let a=0;a<o.count;a++)o.setX(a,o.getX(a)*(1+.3*o.getY(a)));return r.computeVertexNormals(),xt(i,Xs,-.017,-.2,.831,.012,.006,.004),Sn(i,12341856,.006,[0,-.225,.801],[0,-.245,.792],[0,-.271,.785]),n},eye(i,t){const e=jt(i,t*.345,-.103,.701);e.rotation.y=.31*t,xt(e,3217697,0,0,0,.185,.171,.068),xt(e,16775924,0,-.018,.009,.178,.159,.067),xt(e,15638558,-t*.017,-.007,.037,.144,.154,.067),xt(e,g_,-t*.017,.012,.056,.137,.14,.058),xt(e,Xs,-.051,.081,.111,.027),xt(e,Xs,.047,.036,.115,.014);for(const s of e.children){const r=s,o=r.geometry=r.geometry.clone(),a=o.attributes.position;for(let c=0;c<a.count;c++){const l=a.getY(c);r.material!==Xs&&l<-.48&&a.setY(c,l+.49*(l+.48)**2)}o.computeVertexNormals();for(let c=0;c<a.count;c++){const l=r.position.x+a.getX(c)*r.scale.x,h=r.position.y+a.getY(c)*r.scale.y,u=r.position.z+a.getZ(c)*r.scale.z;a.setZ(c,(c0(l,h)+u*.135-r.position.z)/r.scale.z)}}Ca(e,t,[[.099,.126],[.157,.095],[.203,.103],[.247,.149]],.014),Ca(e,t,[[.144,.097],[.18,.12],[.198,.146]],.009);const n=o0(i,e,.156,.033);return Ca(n,t,[[.104,.005],[.155,-.013],[.193,-.009],[.217,.016]],.012),{eye:e,lid:n}},ear(i,t){const e=jt(i,t*.675,.39,-.042),n=xr(e,He(Aa),[[0,-.22],[.295,-.144],[.333,.065],[.243,.302],[.077,.525],[.032,.566],[0,.57]]);n.scale.z=.602,Qe(n,3e3,.031,!1);const s=xr(e,He(16748956),[[0,-.073],[.224,.008],[.213,.176],[.128,.335],[.036,.46],[0,.466]]);return s.position.z=.109,s.scale.z=.537,s.rotation.x=-.067,e.rotation.y=t*.29,e.scale.x=1.07,e},tail(i){const t=jt(i,0,.552,-.404),e=new zo([new P,new P(.27,.056,-.332),new P(.685,.231,-.512),new P(.887,.493,-.453)]),n=new Sr(e,48,.145,20);return Qe(ce(t,n,He(Aa,"tail")),4200,.046,!1),xt(t,He(9666956),.887,.493,-.453,.146),t},dress(i,t){const{cloth:e,trim:n}=s0(i,!0);return s=>r0(s,e,n,t,!0)},foot(i){xt(i,16754355,0,-.46,.027,.082,.038,.079);for(const t of[-1,0,1])xt(i,16757179,t*.084,-.433,.146-.03*Math.abs(t),.035,.03,.04)},animate({tail:i,ears:t},{time:e,step:n,pet:s,air:r}){i.rotation.y=-.25+.36*Math.sin(e*2.4)+.09*n,i.rotation.z=.25*s+.1*Math.cos(e*3.2)+.19*r,t.forEach((o,a)=>o.rotation.z+=.026*Math.sin(e*3+a))}},Wh=11696709,Xh=16768822,v_=10249013,qh=16771979;function M_(i,t){const e=jt(i,.53*t,.433,.038),n=xt(e,He(v_,"teddy"),0,0,0,.182,.494,.342),s=n.geometry=n.geometry.clone(),r=s.attributes.position;for(let a=0;a<r.count;a++){const c=r.getX(a),l=r.getY(a),h=r.getZ(a),u=(1-l)*.5,d=.08+.31*Math.sin(2.29*u)+.012*h;r.setXYZ(a,c*(.82+.34*u)+t*d/.182,l-.935,h*(.83+.27*u)+.14*u)}s.computeVertexNormals(),Qe(n,6700,.137,!0);const o=xt(e,He(14724196),t*.219,-.483,.265,.087,.412,.105);return o.rotation.z=t*.315,o.rotation.x=-.1,Qe(o,1300,.045,!1),e.rotation.y=-t*.18,e}function Ra(i,t,e,n,s,r=.89){const o=ce(i,new $n(e,n,10,64),s,0,t,0);o.rotation.x=Math.PI/2,o.scale.y=r}const y_={id:"dog",name:"小狗",spawn:[2.1,0],scale:.98,portrait:`<path fill="#ffda36" d="M7 39Q7 27 20 27Q33 27 33 39Z"/>
  <path fill="#8f542d" d="M12 8C3 4-3 26 4 29Q9 32 11 22ZM28 8C37 4 43 26 36 29Q31 32 29 22Z"/>
  <path fill="#e8b567" d="M10 12Q0 35 8 28ZM30 12Q40 35 32 28Z"/>
  <ellipse cx="20" cy="19.6" rx="14.35" ry="14.75" fill="#b77941"/>
  <ellipse cx="20" cy="25" rx="7.9" ry="7.4" fill="#fff5ee"/>
  <g fill="#261d1e"><circle cx="14" cy="19" r="1.85"/><circle cx="26" cy="19" r="1.85"/><ellipse cx="20" cy="22.5" rx="2.8" ry="1.85"/></g>
  <path stroke="#492e21" d="M20 24v6"/><g fill="white"><circle cx="13.5" cy="18.3" r=".55"/><circle cx="25.5" cy="18.3" r=".55"/></g>`,snack:{favorite:"biscuit",mouth:[-.477,.856]},headHeight:1.84,look:-.096,earAngle:.032,curly:!0,blinkThreshold:.19,fur:()=>He(Wh,"teddy"),face(i){const t=ml(i,He(Wh,"puppy"),.827,.763,.733,.058,.087);Qe(t,40300,.096,!0,!0);const e=xt(i,He(n0),0,-.25,.657,.423,.362,.244),n=e.geometry=e.geometry.clone(),s=n.attributes.position;for(let c=0;c<s.count;c++){const l=s.getX(c),h=s.getY(c),u=s.getZ(c),d=Math.exp(-l*l*175)*Math.max(0,-h);s.setXYZ(c,l*(1-.1*h),h+.09*d,u-.035*d)}n.computeVertexNormals(),Qe(e,8600,.048,!1);const r=xt(i,Go(1643802),0,-.092,.89,.129,.083,.067),o=r.geometry=r.geometry.clone(),a=o.attributes.position;for(let c=0;c<a.count;c++)a.setX(c,a.getX(c)*(1+.26*a.getY(c)));o.computeVertexNormals(),Sn(i,4795169,.01,[0,-.147,.895],[0,-.248,.914],[0,-.37,.896],[0,-.47,.856],[0,-.516,.818])},eye:(i,t)=>a0(i,t,.337,.029,.681,1.058),ear:M_,tail(i,t){const e=jt(i,0,.463,-.405),n=xt(e,t,0,.099,-.21,.144,.162,.252);return n.rotation.x=.53,Qe(n,2300,.157,!0),e},foot(i){xt(i,He(9724477),0,-.46,.027,.118,.038,.127)},dress(i,t){const e=Di(Xh,164,86),n=Di(16763683,126,22),s=xr(i,e,[[0,.327],[.5,.321],[.591,.338],[.603,.393],[.569,.54],[.547,.8],[.531,1.018],[.434,1.153],[.351,1.213],[0,1.223]]);s.scale.z=.89;const r=s.geometry.attributes.position;for(let a=0;a<r.count;a++){const c=r.getY(a),l=r.getX(a),h=r.getZ(a),u=Math.atan2(l,h),d=(Math.cos(11*u+c*4)+.35*Math.cos(18*u-c*6))*.021*Math.sin((c-.32)*3.48);r.setXYZ(a,l*(1+d),c,h*(1+d))}s.geometry.computeVertexNormals(),Ra(i,.362,.588,.016,n),Ra(i,1.09,.443,.062,n,.98),Ao(i,.393,.606,78,qh);const o=Di(Xh,62,42);return a=>{const c=xr(a,o,[[0,.104],[.139,.066],[.21,-.05],[.226,-.161],[.225,-.225],[.211,-.257],[.17,-.264],[.095,-.26],[0,-.26]].reverse());c.scale.z=.99,Ra(a,-.244,.216,.012,n,1),Ao(a,-.202,.231,32,qh);const l=jt(a,0,-.416,.032);return Qe(xt(l,t,0,0,0,.183,.229,.188),3200,.126,!0),l}},animate({ears:i,tail:t,head:e},{time:n,phase:s,stride:r,pet:o,air:a,wave:c,step:l,pressure:h}){const u=Math.sin(s*2-.9)*r*.061+h*.63+a*.19;i.forEach((d,f)=>{const x=f*2-1;d.rotation.z=x*(.04+u+.047*o+.025*Math.cos(n*2.6+f))+.037*l,d.rotation.x+=.093*r*Math.cos(s-.55)+.035*Math.sin(n*2.7)}),e.rotation.z+=.079*Math.sin(n*1.25)*Math.max(0,1-r),t.rotation.y=(.44+.23*Math.cos(n*1.3)+.3*o+.22*c)*Math.sin(n*6+s),t.rotation.x=.122*l+.24*o}},mi=[x_,__,y_],Pa=mi.map(i=>i.id);if(Pa.some(i=>!i)||new Set(Pa).size!==Pa.length)throw new Error("角色 ID 必須唯一且不可空白");const l0={florist:{wall:10278333,light:12379598,joint:6589824,trim:2457208,sash:2249549,stripe:15367576,roof:4491394,ridge:2841952,motif:"flower",roofline:"greenhouse"},bakery:{wall:14850648,light:15970674,joint:11297596,trim:2643063,sash:2703447,stripe:3369110,roof:3232889,ridge:2309984,motif:"bread",roofline:"tower"},books:{wall:16042350,light:16309140,joint:12881222,trim:9518391,sash:6371882,stripe:13456711,roof:11356472,ridge:7813938,motif:"book",roofline:"gable"},honey:{wall:16768139,light:16771250,joint:13739106,trim:9192753,sash:7683116,stripe:16167462,roof:13198914,ridge:8930613,motif:"bee",roofline:"crown"},cafe:{wall:10795912,light:12373665,joint:7965035,trim:2119757,sash:2243637,stripe:4561529,roof:3362129,ridge:2242620,motif:"coffee",roofline:"mansard"},gifts:{wall:9090767,light:11063008,joint:6719904,trim:4348288,sash:2900837,stripe:14113621,roof:5404821,ridge:3689833,motif:"gift",roofline:"terrace"}},Je=8.3,xl="#327d6552",fo=i=>"#"+i.toString(16).padStart(6,"0");function Er(i,t,e,n=1){return`<g transform="translate(${i*Je} ${t*Je}) scale(${n})">${e}</g>`}function b_(i,t){const e=Qu(i,t),n=e?"#d58387":"#408b69",s=e?"#ffb5ba":"#68bc73",r=e?"#ffe0c9":"#a5da77";return Er(i,t,`<ellipse cy="4" rx="15" ry="6" fill="${xl}"/>
    <path stroke="#96623b" stroke-width="5" stroke-linecap="round" d="M0 2v-14"/>
    <path fill="${n}" d="M-6-5q-13 0-9-13q1-5 5-6q1-10 12-9q11 0 10 12q6 1 4 10q-2 8-14 6Z"/>
    <path fill="${s}" d="M-6-9q-12-1-9-11q2-5 6-6q2-10 12-9q10 1 9 11q6 3 2 10q-6 7-20 5Z"/>
    <path fill="${r}" d="M-11-22q3-2 4-6q5-9 12-3q1 4-5 4q-3 0-5 5t-6 0"/>
    <circle cx="7" cy="-16" r="2" fill="${r}"/>`,.93+.16*Math.sin(i))}function S_(i){const t=l0[i.style],e=i.floors===2?8:0;return Er(i.x,i.z,`<ellipse cy="6" rx="24" ry="7" fill="${xl}"/>
    <rect x="-19" y="${-20-e}" width="38" height="${28+e}" rx="3" fill="#bb9261"/>
    <rect x="-19" y="${-21-e}" width="38" height="${26+e}" rx="3" fill="${fo(t.light)}"/>
    <path fill="#b97151" d="M9 ${-23-e}v-10h6v12"/>
    <g transform="translate(0 ${-e})"><path fill="#965f46" d="M-23-14l7-14h32l7 14v3h-46Z"/>
    <path fill="${fo(t.roof)}" d="M-23-15l7-14h32l7 14Z"/>
    <path stroke="#ffffff66" stroke-width="2" d="M-15-28h30M-13-26l-3 10M-5-26l-1 10M4-26l1 10M13-26l3 10"/></g>
    ${e?'<path stroke="#7eb5b4" stroke-width="5" stroke-dasharray="6 3" d="M-13-14h28"/>':""}
    <path fill="#955839" d="M7 5V-5Q11-10 15-5V5Z"/><path fill="#69b0b2" d="M-15-5h7v7h-7ZM-6-5h7v7h-7Z"/>
    <path stroke="#ffeac5" stroke-width="5" d="M-16-7h19"/><path stroke="${fo(t.stripe)}" stroke-dasharray="4 3" stroke-width="5" d="M-16-7h19"/>`)}function w_(i){return Er(i.x,i.z,`<ellipse cx="3" cy="3" rx="17" ry="5" fill="#ce975c63"/>
  <path stroke="#a8744d" d="M0 3v-20" stroke-width="3"/>
  <path fill="#fffdf0" d="M-23-11Q0-42 23-11Q18-5 12-10Q7-5 0-10Q-6-5-12-10Q-18-5-23-11"/>
  <path fill="${fo(i.color)}" d="M-23-11Q-11-26 0-27Q-8-24-12-10Q-18-5-23-11M-6-9Q-4-23 0-27Q6-23 7-8Q0-7-6-9M0-27Q11-26 23-11Q18-5 12-10Q8-24 0-27"/>
  <circle cy="-27" r="2.5" fill="#dc8348"/>`)}function E_(){return Er(Eo.x,Eo.z,`<ellipse cy="6" rx="26" ry="7" fill="${xl}"/>
  <path fill="#fff4d9" stroke="#cf8b57" stroke-width="2" d="M-17 4l5-36h24l5 36Z"/>
  <path fill="#ff8159" d="M-20-31Q-11-47 0-51Q11-47 20-31Z"/>
  <path fill="#9c5942" d="M-6 4V-6a6 6 0 0 1 12 0V4"/>
  <g transform="translate(0 -28) rotate(32)" stroke="#8e593d" stroke-width="2" stroke-linejoin="round" fill="#fff5cd">
  ${[0,90,180,270].map(i=>`<path transform="rotate(${i})" d="M0 0V-35H9L7-11H0M0-28H8M0-20H8"/>`).join("")}
  <circle r="5" fill="#ffc755"/></g>`)}function T_(){let i="";for(let t=0;t<185;t++){const e=t*2.39996,n=Math.sqrt((t+.5)/185)*23,s=Math.cos(e)*n,r=Math.sin(e)*n;r<-15||r>5&&s>0&&r<20||Math.hypot(s+13,r-8)<6||(i+=Er(s,r,t%4?'<path fill="none" d="M-3 0l-2-3m5 3v-5m3 5 2-3" stroke="#6ea85e" stroke-linecap="round" stroke-width="1.8" opacity=".57"/>':`<path fill="${t%3?"#ffffea":"#ffb8a7"}" d="M0-2C-4-9-9 0-3 0C-9 5 0 8 0 3C5 9 9 0 3 0C9-6 0-8 0-2"/><circle r="2.2" fill="#ffb93c"/>`,.7+.27*Math.cos(t)))}return i}function A_(){return`<g fill="none" stroke-linecap="round" stroke="#ecfffb" stroke-width="3" opacity=".86">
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
  </g>`}function C_(){const i=Pe*Je,t=Hn.x*Je,e=Hn.z*Je;return`<defs>
    <linearGradient id="lawn" x2="0" y2="1"><stop stop-color="#bde486"/><stop offset="1" stop-color="#9ed574"/></linearGradient>
    <linearGradient id="sandy" x2=".1" y2=".9"><stop stop-color="#ffeab3"/><stop offset="1" stop-color="#ffce83"/></linearGradient>
  </defs>
  <g class="offshore">${A_()}</g>
  <circle r="${i+21}" fill="#89e5d1" opacity=".88"/>
  <circle r="${i+12}" fill="#b4f5df"/>
  <circle r="${i+7}" fill="#f2fff2"/>
  <circle r="${i+2}" cy="4" fill="#dfa462"/>
  <circle r="${i}" fill="url(#sandy)"/>
  <polygon points="${t0.map(([n,s])=>(n*Je).toFixed(1)+","+(s*Je).toFixed(1)).join(" ")}" fill="url(#lawn)" stroke="#8bc16d" stroke-width="3"/>
  ${[0,1,2].map(n=>`<circle cx="${t}" cy="${e}" r="${(Hn.radius-2.3*n)*Je}" fill="${["#8dc96f","#78b866","#a7d873"][n]}" stroke="#e3ed945c" stroke-width="3"/>`).join("")}
  ${T_()}
  <g transform="scale(${Je})" fill="none" stroke-linecap="round">
   <path d="${Pc}" stroke="#debc7d" stroke-width="1.92"/>
   <path d="${Pc}" stroke="#ffdfa3" stroke-width="1.52"/>
   <path d="${Lc}" stroke="#ffde9d" stroke-width="5.7"/>
   <path d="${Lc}" stroke="#fff0c8" stroke-width=".48" stroke-dasharray=".48 1.08"/>
  </g>
  ${ul.map(w_).join("")}
  ${Fi.map(([n,s])=>b_(n,s)).join("")}
  ${E_()}
  ${wr.map(S_).join("")}
  <g fill="#f8975d" stroke-linejoin="round" stroke="#f8975d" stroke-width="2">
    <path id="starfish" d="M0-8 2-2 8-2 3 2 5 8 0 4 -5 8 -3 2 -8-2 -2-2Z" transform="translate(-117 -167) rotate(-20)"/>
    <use href="#starfish" transform="translate(206 -14)"/>
    <use href="#starfish" transform="translate(-55 21) scale(.86)"/>
  </g>`}const h0=[[0,-146],[-132,101],[95,99],[1,28]],Yh='<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M2 5.5 8.5 3 15.5 5.5 22 3v15.5L15.5 21l-7-2.5L2 21ZM8.5 3v15.5m7 2.5V5.5"/></svg>';function R_(i){const[t,e]=h0[i];return`<g role="button" aria-label="走到${wo[i].name}" data-place="${i}" tabindex="0" transform="translate(${t} ${e})">
    <rect x="-60" y="-14" width="120" height="35" rx="17.5" fill="#85582f47"/>
    <rect class="tag" x="-60" y="-18" width="120" height="35" rx="17.5" fill="#fffbea"/>
    <text x="-7" y="6" font-size="18" font-weight="900" text-anchor="middle" fill="#603e2b">${wo[i].name}</text>
    <path d="m40-5 5 5-5 5" stroke="#be8552" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  </g>`}function P_(i,t,e){const n=[];return i.map(([s,r],o)=>{let a=s,c=r-35,l=1/0;for(const d of[36,56,78])for(const f of[0,-.64,.64,-1.28,1.28,-1.95,1.95,-2.5,2.5,Math.PI]){const x=s+Math.sin(f)*d,g=r-Math.cos(f)*d,m=t.some(([v,_])=>Math.abs(v-x)<84&&Math.abs(_-g)<42)||n.some(([v,_])=>Math.hypot(v-x,_-g)<49)||i.some(([v,_])=>Math.hypot(v-x,_-g)<29),p=d+Math.abs(f)*6+(m?200:0)+(Math.max(Math.abs(x),Math.abs(g))>234?350:0);p<l&&(l=p,a=x,c=g)}n.push([a,c]);const h=o===e,u=h?"#f7a12e":"#62898a";return`<g data-pin="${o}" aria-label="${mi[o].name}${h?"（操控中）":""}" pointer-events="none">
      <path stroke="#fffaf2" stroke-width="8" d="M${s} ${r}L${a} ${c}"/>
      <path stroke="${u}" stroke-width="4" d="M${s} ${r}L${a} ${c}"/>
      <circle cx="${s}" cy="${r}" r="5.3" fill="${u}" stroke="white" stroke-width="2"/>
      <g transform="translate(${a} ${c})">
        <circle cy="3" r="23.5" fill="#6442214d"/>
        <circle r="22" fill="${u}" stroke="#fffdf0" stroke-width="3"/>
        <circle r="18.5" fill="${h?"#ffe3a2":"#fff8ec"}"/>
        <g transform="translate(-17 -17) scale(.85)">${mi[o].portrait}</g>
      </g></g>`}).join("")}function L_(i,t){const e=document.querySelector("#map-button");e.innerHTML=Yh+"<span>地圖</span><kbd>Esc</kbd>",e.onclick=i;const n=document.createElement("dialog");n.id="island-map",n.setAttribute("aria-labelledby","map-title"),n.innerHTML=`
    <section class="chart">
      <div class="map-heading">${Yh}<div><h1 id="map-title">蜜灣島</h1><small>HONEY BAY</small></div></div>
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
        <g aria-hidden="true">${C_()}</g>
        <circle id="map-land" r="${Pe*Je}" fill="transparent"/>
        ${wo.map((o,a)=>R_(a)).join("")}
        <g id="map-pins"></g>
      </svg>
    </section>
    <div class="map-hint"><svg viewBox="0 0 40 40" aria-hidden="true"></svg><span></span></div>`,document.body.append(n);const s=n.querySelector(".island-drawing");n.querySelector("#map-close").onclick=i,n.oncancel=o=>{o.preventDefault(),i()},n.onclick=o=>{o.target===n&&i()};function r(o,a){i(),t(o,a)}return s.querySelectorAll("[data-place]").forEach((o,a)=>{const{x:c,z:l,view:h}=wo[a],u=()=>r(new P(c,0,l),h);o.onclick=u,o.onkeydown=d=>{(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),d.stopPropagation(),u())}}),s.querySelector("#map-land").onclick=o=>{const a=new DOMPoint(o.clientX,o.clientY).matrixTransform(s.getScreenCTM().inverse());r(new P(a.x/Je,0,a.y/Je))},{get open(){return n.open},close(){n.close()},show(o,a){const c=o.map(h=>[h.x*Je,h.z*Je]),l=h0.map(([h,u],d)=>{const f=[0,30,-30,56,-56].find(g=>!c.some(([m,p])=>Math.abs(m-h)<68&&Math.abs(p-u-g)<26))??0,x=u+f;return s.querySelector('[data-place="'+d+'"]').setAttribute("transform","translate("+h+" "+x+")"),[h,x]});n.querySelector("#map-pins").innerHTML=P_(c,l,a),n.querySelector(".map-hint svg").innerHTML=mi[a].portrait,n.querySelector(".map-hint span").textContent="點選地名或島上位置，讓"+mi[a].name+"走過去",n.showModal()}}}function D_(i,t,e,n,s,r,o){const a=new hp,c=new nt,l=e.map(g=>{const m=[];return g.model.root.traverse(p=>{p instanceof De&&p!==g.shadow&&!g.contacts.some(v=>v===p)&&!(p.parent instanceof De)&&m.push(p)}),m});let h=-1,u=0,d,f;function x(){window.clearTimeout(u),f&&(e[f.index].pose.stuffing.held=!1),h=-1,f=void 0,d=void 0}return i.addEventListener("pointerdown",g=>{if(x(),!g.isPrimary||g.button!==0)return;c.set(g.clientX,g.clientY);const m=i.getBoundingClientRect();a.setFromCamera(new nt(2*(g.clientX-m.x)/m.width-1,1-2*(g.clientY-m.y)/m.height),t);const p=a.intersectObjects(l.flat(),!1)[0],v=a.intersectObject(n,!1)[0];if(!p&&!v)return;const _=a.intersectObjects(s.filter(C=>C.visible),!0)[0];if(_&&_.distance<(p??v).distance||p&&v&&v.distance<p.distance)return;if(h=g.pointerId,!p){d=v.point;return}const S=l.findIndex(C=>C.includes(p.object));f={index:S,x:e[S].model.head.worldToLocal(p.point).x},u=window.setTimeout(()=>{if(!f)return;r(S);const C=e[S].pose.stuffing;C.held=!0,C.press(f.x)},320)}),i.addEventListener("pointermove",g=>{h===g.pointerId&&Math.hypot(g.clientX-c.x,g.clientY-c.y)>6&&x()}),i.addEventListener("pointerup",g=>{h===g.pointerId&&(d&&o(d),f&&!e[f.index].pose.stuffing.held&&r(f.index),x())}),i.addEventListener("lostpointercapture",x),i.addEventListener("pointercancel",x),window.addEventListener("blur",x),x}function $h(i,t,e){const n=t.x-i.x,s=t.z-i.z,r=n*n+s*s;return r?e.every(({x:o,z:a,r:c})=>{const l=Vt.clamp(((o-i.x)*n+(a-i.z)*s)/r,0,1);return(i.x+l*n-o)**2+(i.z+l*s-a)**2>=(c+mr)**2-1e-7}):!0}function Zh(i,t){const e=i.clone();return dl(e,new P,t),e}function I_(i,t,e){const n=[...fl,...e.map(({x:u,z:d})=>({x:u,z:d,r:fs-mr}))],s=Zh(i,e),r=Zh(t,e);if($h(s,r,n))return[r];const o=[s,r];for(const{x:u,z:d,r:f}of n)for(let x=0;x<12;x++){const g=x*Math.PI/6,m=f+mr+.2,p=new P(u+m*Math.cos(g),0,d+m*Math.sin(g));p.length()<=xs&&o.push(p)}const a=o.map(()=>1/0),c=[...a],l=new Map,h=new Set([0]);for(a[0]=c[0]=0;h.size;){let u=-1;for(const f of h)(u<0||c[f]<c[u])&&(u=f);if(u===1){const f=[];for(;u!==0;)f.push(o[u]),u=l.get(u);return f.reverse()}h.delete(u);const d=o[u];for(let f=1;f<o.length;f++){const x=o[f],g=a[u]+d.distanceTo(x);g>=a[f]||!$h(d,x,n)||(a[f]=g,c[f]=g+x.distanceTo(r),l.set(f,u),h.add(f))}}return[]}function U_(i){const t=new ci;t.visible=!1,i.add(t);const e=new De(new Cs(.33,.39,48),new xi({color:16775391,transparent:!0,opacity:.96,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.y=.025,t.add(e);const n=document.createElement("canvas");n.width=n.height=128;const s=n.getContext("2d");s.shadowColor="#613e2a75",s.shadowBlur=7,s.shadowOffsetY=4,s.fillStyle="#fff8e6",s.beginPath(),s.moveTo(64,116),s.bezierCurveTo(57,116,17,77,17,53),s.arc(64,53,47,Math.PI,2*Math.PI),s.bezierCurveTo(111,77,71,116,64,116),s.fill(),s.shadowColor="transparent",s.fillStyle="#f6b345",s.beginPath(),s.arc(64,53,39,0,2*Math.PI),s.fill(),s.fillStyle="#663e27";for(const a of[-1,1])s.beginPath(),s.ellipse(64+a*21,48,5.5,8,a*.42,0,2*Math.PI),s.ellipse(64+a*8,37,6,8.5,a*.14,0,2*Math.PI),s.fill();s.fill(new Path2D("M46 66Q64 34 82 66C87 81 71 74 64 74S41 81 46 66"));const r=new As(n);r.colorSpace=Ge;const o=new yd(new Iu({map:r,depthWrite:!1}));return o.center.set(.5,.09),t.add(o),{show(a){t.position.set(a.x,Le(a.x,a.z),a.z),e.quaternion.setFromUnitVectors(new P(0,0,1),Dc(a.x,a.z)),t.visible=!0},hide(){t.visible=!1},update(a,c){const l=Vt.clamp(c.position.distanceTo(t.position)*.037,.29,.95);o.scale.setScalar(l),o.position.y=.13+.05*Math.sin(a*5),e.scale.setScalar(.93+.085*Math.sin(a*5))}}}class N_{route=[];marker;constructor(t){this.marker=U_(t)}get target(){return this.route.at(-1)}start(t,e,n){this.route=I_(t.pos,e,n),this.target?this.marker.show(this.target):this.cancel()}cancel(){this.route.length=0,this.marker.hide()}steer(t,e,n,s){if(this.target){if(e.lengthSq()>.001){this.cancel();return}for(this.marker.update(n,s);this.route.length;){const r=this.route[0];e.set(r.x-t.pos.x,0,r.z-t.pos.z);const o=e.length(),a=this.route.length===1;if(o>(a?.035:.16)){e.setLength(Math.min(3,o*(a?4:8)));return}if(a){t.pos.x=r.x,t.pos.z=r.z,t.velocity.setScalar(0),e.setScalar(0),this.cancel();return}this.route.shift()}}}}function F_(i){const t=new ci,e=[[.69,.73,16775920],[.73,.79,16757556],[.79,.81,16775920]];for(const[n,s,r]of e){const o=new De(new Cs(n,s,64),new xi({color:r,transparent:!0,opacity:.92,depthWrite:!1}));o.rotation.x=-Math.PI/2,t.add(o)}return t.visible=!1,i.add(t),(n,s)=>{if(t.visible&&t.position.x===n&&t.position.z===s)return;t.visible=!0;const r=Le(n,s);t.position.set(n,r+.022,s);for(const o of t.children){const a=o.geometry.attributes.position;for(let c=0;c<a.count;c++)a.setZ(c,Le(n+a.getX(c),s-a.getY(c))-r);a.needsUpdate=!0}}}function Ho(i){return()=>(i=i*16807%2147483647)/2147483647}const O_=Ho(407),io=Float32Array.from({length:256*256},()=>O_()-.5);function nr(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r),c=(n&255)<<8,l=(n+1&255)<<8,h=e&255,u=e+1&255;return(io[c+h]*(1-o)+io[c+u]*o)*(1-a)+(io[l+h]*(1-o)+io[l+u]*o)*a}function u0(i,t){return nr(i*.31,t*.31)+.57*nr(i*.94+17,t*.94)+.34*nr(i*2.3,t*2.3)}function z_(i,t){const e=document.createElement("canvas"),n=e.width=e.height=1024,s=e.getContext("2d"),r=s.createImageData(n,n),o=Ho(713),a=Pe*2;let c=0;for(let l=0;l<n;l++){const h=(l/n-.5)*a;for(let u=0;u<n;u++){const d=(u/n-.5)*a,f=u0(d,h),x=(o()-.5)*13+nr(d*8,h*8)*11;r.data[c++]=107+62*f+x,r.data[c++]=161+41*f+x,r.data[c++]=83-15*f+x*.68,r.data[c++]=255}}s.putImageData(r,0,0),i.save(),i.clip(t),i.drawImage(e,-Pe,-Pe,a,a);for(const[l,h]of Fi){const u=i.createRadialGradient(l,h,.28,l,h,3.6);u.addColorStop(0,"#163f32b0"),u.addColorStop(.36,"#22564072"),u.addColorStop(.72,"#20614e26"),u.addColorStop(1,"#26644500"),i.fillStyle=u,i.fillRect(l-3.6,h-3.6,7.2,7.2)}i.restore()}function B_(){const i=new Re,t=[],e=[],n=[];for(let s=0;s<6;s++){const r=s*2.4,o=Math.sin(r),a=Math.cos(r),c=.31*o,l=.31*a,h=.74+.24*Math.cos(3.9*s),u=.085;t.push(c-a*u,-.075,l+o*u,c+a*u,-.075,l-o*u,c+.39*o+.21,h,l+.48*a),e.push(o*.35,.94,a*.35,o*.35,.94,a*.35,o*.52,.85,a*.52),n.push(.44,.58,.48,.53,.65,.5,1.44,1.32,.95)}return i.setAttribute("position",new Jt(t,3)),i.setAttribute("normal",new Jt(e,3)),i.setAttribute("color",new Jt(n,3)),i}function k_(i,t){const e=new sp({side:pn,vertexColors:!0});e.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal *= faceDirection;`)};const n=Ho(1741),s=46500,r=new pi(B_(),e,s),o=new Ce,a=new zt(5474637),c=new zt(11388509),l=new zt;let h=0;for(let u=0;u<s;u++){const d=(n()-.5)*52,f=(n()-.5)*52;if(!t(d,f))continue;const x=nr(d*1.61,f*1.61),g=(.06+.116*n())*(1+.76*x)*(.48+.52*Vt.smoothstep(Math.hypot(d*.61,f),1.32,2.5));o.position.set(d,Le(d,f),f),o.rotation.y=n()*Math.PI*2,o.scale.set(g*1.23,g,g*1.23),o.updateMatrix(),r.setMatrixAt(h,o.matrix);const m=Vt.clamp(.32+.47*u0(d,f)+(n()-.5)*.54,0,1);r.setColorAt(h++,l.copy(a).lerp(c,m))}r.count=h,e.depthWrite=!1,r.renderOrder=1,r.receiveShadow=!0,r.name="meadow-grass",i.add(r)}function V_(i){const t=document.createElement("canvas"),e=t.width=t.height=512,n=t.getContext("2d");n.fillStyle="#808080",n.fillRect(0,0,e,e);const s=Ho(196);for(let a=0;a<32e3;a++){const c=s()*e,l=s()*e,h=s()*Math.PI+Math.sin(4*Math.PI*c/e)*.52,u=2+s()*8,d=Math.cos(h)*u,f=Math.sin(h)*u;n.strokeStyle=a%2?"#f9f9f959":"#15151552",n.lineWidth=.8+s()*1.32;const x=c<12?e:c>e-12?-e:0,g=l<12?e:l>e-12?-e:0,m=(p,v)=>{n.moveTo(p,v),n.lineTo(p+d,v+f)};n.beginPath(),m(c,l),x&&m(c+x,l),g&&m(c,l+g),x&&g&&m(c+x,l+g),n.stroke()}const r=new As(t);r.wrapS=r.wrapT=ys,r.anisotropy=4;const o=new Ue({map:i,roughness:.94});return o.onBeforeCompile=a=>{a.uniforms.grassFibre={value:r},a.fragmentShader=`uniform sampler2D grassFibre;
`+a.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      float grassAmount = smoothstep(.012,.085,diffuseColor.g - diffuseColor.r);
      float grain = texture2D(grassFibre,vMapUv*16.).r - .51;
      diffuseColor.rgb *= 1. + grassAmount*grain*.90;`)},o}const G_=`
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
`,H_=`
  float along = vPart.z;
  float across = abs(vPart.x);
  float vein = 1. - smoothstep(.003, .022, across);
  float rib = abs(fract((along - .56 * across) * 7.) - .5);
  float detail = 1. - smoothstep(.012, .064, fwidth(along));
  float fine = (1. - smoothstep(.01, .095, rib)) * (1. - smoothstep(.10, .40, across));
  diffuseColor.rgb *= 1. + detail * (.14 * vein + .085 * fine);
`,W_=`
  float r = length(vPart.xz);
  float fibres = sin(atan(vPart.x + .0001, vPart.z) * 35. + 2. * r);
  float edge = smoothstep(.25, .97, r);
  diffuseColor.rgb *= mix(vec3(.82,.58,.51),vec3(1.08,1.05,1.04),edge);
  diffuseColor.rgb *= 1. + .047 * fibres * edge * (1. - smoothstep(.02,.11,fwidth(r)));
`;function La(i){const t=new Ue({roughness:i==="leaf"?.62:.78,vertexColors:i!=="blossom"});return t.customProgramCacheKey=()=>"garden-"+i,t.onBeforeCompile=e=>{const n=`varying vec3 vPart;
`;e.vertexShader=n+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPart = position;`),e.fragmentShader=n+e.fragmentShader.replace("#include <lights_physical_pars_fragment>",G_).replace("#include <color_fragment>",`#include <color_fragment>
`+(i==="leaf"?H_:i==="blossom"?W_:""))},t}function X_(){const t=new Uint8Array(65536);for(let s=0;s<256;s++){const r=s*Math.PI*2/256;for(let o=0;o<256;o++){const a=o*Math.PI*2/256,c=a+.022*Math.sin(r+5*a)+.012*Math.sin(2*r-9*a),l=Math.sin(31*c+2.7*Math.sin(7*a+r)+.29*Math.cos(4*r)),h=Math.sin(83*c-3*Math.sin(7*r+a));t[s*256+o]=211+14*Math.sin(9*c+r)+13*h-51*Math.pow(Math.max(0,l),4)}}const e=new Fo(t,256,256,No);e.generateMipmaps=!0,e.wrapS=e.wrapT=ys,e.magFilter=Ke,e.minFilter=ai,e.needsUpdate=!0;const n=new Ue({roughness:.94,bumpMap:e,bumpScale:.011});return n.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= .27 + .91 * texture2D(bumpMap, vBumpMapUv).r;`)},n}const Da=new Ue({roughness:.76}),q_={leaf:La("leaf"),petal:La("petal"),blossom:La("blossom"),limb:X_(),brick:Da,joint:Da,stem:Da,stud:new Ue({roughness:.62,vertexColors:!0}),vessel:new Ue({roughness:.36})},Y_=Math.PI*2,$_=new P(0,1,0),Se=(i=0,t=0,e=0)=>new P(i,t,e);function me(i,t,e,n){return Se(i.x+Math.sin(t)*e,i.y+n,i.z+Math.cos(t)*e)}function Uc(i,t=12){return new br(i.map(([e,n])=>new nt(e,n)),t)}function Z_(){const i=Uc([[.96,0],[1,.13],[1,.86],[.9,1],[.57,1],[.5,.9],[.48,.25],[0,.25]],10),t=[];for(let e=0;e<i.attributes.position.count;e++){const n=[.76,.88,1,1,1,.56,.25,.19][e%8];t.push(n,n,n)}return i.setAttribute("color",new Jt(t,3)),i}function jh(i=!1){const t=new Re,e=[],n=[],s=i?[.19,.36,.48,.51,.39,.09]:[.12,.35,.5,.43,.26,.024],r=s.length;for(let c=0;c<r;c++){const l=c/(r-1),h=s[c],u=i?.32*l*l:.17*Math.sin(l*Math.PI)-.1*l*l,d=i?.09:.065;if(e.push(-h,u,l,0,u+(i?-.05:.066),l,h,u,l,0,u-d,l),c!==0)for(let f=0;f<4;f++){const x=(c-1)*4+f,g=(c-1)*4+(f+1)%4;n.push(x,x+4,g,g,x+4,g+4)}}const o=(r-1)*4;n.push(0,1,2,0,2,3,o,o+2,o+1,o,o+3,o+2),t.setAttribute("position",new Jt(e,3));const a=[];for(let c=0;c<r;c++){const l=c/(r-1);for(let h=0;h<4;h++){const u=(.54+.59*Math.sqrt(l))*(h===3?.84:1);a.push(u*(.88+.34*l),u,u*(1.11-.27*l))}}return t.setAttribute("color",new Jt(a,3)),t.setIndex(n),t.computeVertexNormals(),t}function j_(){const i=new Re,t=[],e=[],n=30;for(let s=0;s<n;s++){const r=s*Y_/n,o=(1+Math.cos(r*5))/2,a=1-.4*Math.pow(1-o,2),c=.1+.15*o;for(const[l,h]of[[.01,-.21],[a*.86,c-.23],[a,c-.09],[a*.94,c],[.36,0],[0,0]])t.push(l*Math.sin(r),h,l*Math.cos(r));for(let l=0;l<5;l++){const h=s*6+l,u=(s+1)%n*6+l;e.push(h,u,h+1,u,u+1,h+1)}}return i.setAttribute("position",new Jt(t,3)),i.setIndex(e),i.computeVertexNormals(),i}const J_={stud:Z_(),stem:new ln(1,1,1,8),joint:Uc([[0,-.5],[.88,-.5],[1,-.39],[1,.39],[.88,.5],[0,.5]],12),limb:new ln(.73,1,1,8,1,!1,Math.PI/8),brick:new Ps(1,1,1,1,.068),leaf:jh(),petal:jh(!0),blossom:j_(),vessel:Uc([[0,0],[.71,0],[.79,.065],[.91,.77],[1,.8],[1,.966],[.953,1],[.83,1],[.8,.85],[0,.85]],20)};class Wo{groups=new Map;add(t,e,n,s,r=s,o=s,a=new cn){let c=this.groups.get(t);c||(c=[],this.groups.set(t,c)),c.push({matrix:new se().compose(n,a,Se(s,r,o)),color:new zt(e)})}rod(t,e,n,s,r="stem"){const o=e.clone().sub(t);this.add(r,s,t.clone().lerp(e,.5),n,o.length()+n*.16,n,new cn().setFromUnitVectors($_,o.normalize()))}leaf(t,e,n,s,r,o,a=0,c=!1){const l=new cn().setFromEuler(new tn(-n,e,a,"YXZ"));this.add(c?"petal":"leaf",o,t,r,s,s,l)}flower(t,e,n,s,r,o=16757545){const a=new cn().setFromEuler(new tn(r,s,s*1.27,"YXZ"));this.add("blossom",n,t,e,e,e,a);const c=Se(0,-e*.02,0).applyQuaternion(a).add(t);this.add("stud",o,c,e*.352,e*.34,e*.352,a)}finish(t,{shadowStuds:e=!0}={}){for(const[n,s]of this.groups){const r=new pi(J_[n],q_[n],s.length);r.name="botany-"+n,s.forEach(({matrix:o,color:a},c)=>{r.setMatrixAt(c,o),r.setColorAt(c,a)}),r.castShadow=e||n!=="stud",r.receiveShadow=!0,t.add(r)}this.groups.clear()}}const Jh=[6439989,7885635,8609096,5585713],K_=[1856323,2911568,3966542,5807178,8303438,10799454],Kh=[15241897,16625346,16765144,16772841,14842003,16236498],Ia=Math.PI*2;function Bn(i,t,e,n,s){i.rod(t,e,n,Jh[s%4],"limb");const r=t.clone().lerp(e,.91);i.rod(r,e,n*.82,Jh[(s+1)%4],"joint")}function Qh(i,t,e,n,s,r){const o=s?7819586:3563069,a=t.clone(),c=me(a,e,.78*n,.21*n),l=.063*n;i.rod(a,c,l,o);for(let h=0;h<3;h++){const u=a.clone().lerp(c,.24+h*.38),d=(h===2?.33:.39)*n,f=Vt.clamp((t.y-2.45)/2.5,0,1),x=()=>K_[Math.min(5,Math.floor(r()*3.45+f*1.55+h*.48))];for(const g of[-1,1]){const m=e+g*(.87+(2-h)*.23),p=me(u,m,d,.067*n),v=x();if(s)i.rod(u,p,.032*n,o),i.leaf(u,m+.29,.32,.44*n,.18*n,r()<.5?12084338:15505583),i.flower(p,(.148+.078*r())*n,Kh[Math.floor(r()*Kh.length)],m,.24+r()*1.43,r()<.48?13128301:15702848),h===1&&i.flower(me(p,m+.91,.16*n,.16*n),.158*n,16771047,m,.53,15297167);else{i.leaf(u,m,.12+.29*r(),d*1.6,.33*n,v,(r()-.5)*.42);const _=me(u,m,.25*n,.115*n);i.add("joint",v,_,.142*n,.073*n,.142*n),i.add("stud",v,me(_,0,0,.035*n),.084*n,.077*n,.084*n),i.leaf(u,m-.4*g,-.29+r()*.17,d*1.37,.33*n,x())}}}s?i.flower(c,.213*n,16763866,e,1.36,15882371):i.leaf(c,e,.24,.5*n,.35*n,9350724),i.add("stud",s?16754882:5144639,t,.097*n,.094*n,.097*n)}function Q_(i){for(const[t,e]of Fi){const n=Qu(t,e),s=jt(i,t,Le(t,e),e);s.name=n?"flowering-cherry":"jade-pine",s.userData.occluder={radius:2.93,base:1.95,trunk:.82,top:6.15},f0(s,n,Math.abs(23+t*1993+e*883),(r,o)=>Le(t+r,e+o)-s.position.y)}}function f0(i,t,e,n){const s=()=>(e=e*16807%2147483647)/2147483647,r=new Wo,o=s()*Ia,a=.91+s()*.18,c=.92+.14*s(),l=Se(0,-.25,0),h=me(l,o,.185,.99),u=me(h,o+2.79,.39,1.04),d=me(u,o+.3,.52,.86),f=me(d,o+3.52,.45,1.22);Bn(r,l,h,.489,0),Bn(r,h,u,.385,2),Bn(r,u,d,.296,1),Bn(r,d,f,.223,0);const x=new cn().setFromAxisAngle(Se(0,1,0),o);for(const[m,p]of[[h,.705],[u,.59],[d,.465]]){r.add("brick",6768181,m,p,.26,p,x);const v=Se(Math.sin(o),0,Math.cos(o));for(const _ of[-1,1]){const S=m.clone().addScaledVector(v,_*p*.5);r.add("stud",9069131,S,.109,.067,.109,new cn().setFromUnitVectors(Se(0,1,0),v.clone().multiplyScalar(_)))}}for(let m=0;m<7;m++){const p=o+Ia*m/7,v=me(Se(),p,.61+s()*.3,.03);v.y=n(v.x,v.z);const _=me(l,p,.419,.62);Bn(r,h,_,.208,m),Bn(r,_,v,.17,m+1),r.add("joint",5258288,v,.155,.142,.155),r.add("stud",7163964,v.clone().add(Se(0,.064,0)),.094,.052,.094)}const g=[{count:5,r:1.96,y:2.63},{count:4,r:1.38,y:3.56},{count:3,r:.65,y:4.39}];for(const[m,p]of g.entries()){const v=[u,d,f][m];for(let _=0;_<p.count;_++){const S=o+m*1.57+Ia*(_+s()*.23)/p.count,C=.8+.23*s(),M=me(v,S,p.r*.48,.24+s()*.32),R=me(Se(),S,p.r*a*(.82+.19*s()),p.y*c+s()*.415);Bn(r,v,M,.17-.023*m,_),Bn(r,M,R,.117-.012*m,_+2);const D=R.clone().add(Se(0,.026,0));r.add("brick",t?9787468:4351797,D,.465,.118,.376,new cn().setFromAxisAngle(Se(0,1,0),S));for(let w=0;w<4;w++){const b=S+w*1.58+(s()-.5)*.6,L=me(D,b,.156,.073+w*.042);r.rod(D,L,.082,t?7944998:3698231),Qh(r,L,b,C*(.72+s()*.34),t,s)}if(m===0){const w=me(M,S+.86,.33,.56);Bn(r,M,w,.089,2),Qh(r,w,S+.65,.73,t,s)}}}r.finish(i)}function tv(i,t){const e=jt(i,-.736,0,2.27);e.name=t?"cherry-bonsai":"pine-bonsai";const n=new Wo,s=8732193,r=3753031;for(const a of[-1,1])n.add("brick",s,Se(a*.677,.152,0),.153,.304,.688),n.add("brick",5582110,Se(a*.677,.061,0),.24,.116,.738),n.add("brick",r,Se(a*.486,.401,0),.21,.158,.472);for(let a=-5;a<=5;a++)n.add("brick",a%2?10967345:12151100,Se(a*.177,.305,0),.167,.107,.765);n.add("brick",2370864,Se(0,.49,0),1.4,.16,.6),n.add("brick",r,Se(0,.604,0),1.52,.115,.68),n.add("brick",5190439,Se(0,.663,0),1.354,.036,.576);for(let a=0;a<24;a++){const c=a*2.39996;n.add("joint",[13206343,9924681,6436131,7573571][a%4],Se(Math.cos(c)*(.36+a*.011),.692,.202*Math.sin(c)),.057,.047,.068)}n.finish(e);const o=jt(e,0,.7,0);o.scale.set(.269,.249,.151),f0(o,t,t?651:938,()=>0)}const gr=2*Math.PI,_r=[3499595,5341509,7379001,9809478,4683835],po=[16774361,16775930,16298537,15296379,15893085,16164798,16768097],ev=4814653;function d0(i,t,e,n,s){const r=s?[3697761,6527357,9879456]:[3170113,5735489,9876553];for(let o=0;o<3;o++){const a=8-2*o;for(let c=0;c<a;c++){const l=n+o*1.13+gr*c/a;i.leaf(t,l,.22+o*.49,e*(1-o*.148),e*.45,r[o],.035,!0)}}i.add("stud",r[2],me(t,0,0,e*.62),e*.116,e*.109,e*.116)}function Ro(i,t,e,n,s,r,o){const a=me(t,s,e*.22,e);i.rod(t,a,.019*e+.011,ev);for(let c=0;c<2;c++){const l=s+(c===1?1.33:-1.33),h=t.clone().lerp(a,.28+c*.19);i.leaf(h,l,.56,.69*e,o*.74,_r[c+1])}i.flower(a,o,n,s,r,n===po[2]?11228190:15243809)}function p0(i,t,e,n,s,r,o){const a=me(t,n,.1*e,e),c=me(t,n+.97,e*.094,e*.46);i.rod(t,c,e*.047,3299388),i.rod(c,a,e*.035,3432256);for(let l=0;l<3;l++){const h=t.clone().lerp(a,.24+.18*l),u=n+2.38*l;i.leaf(h,u,.36,s*1.46,s*.53,_r[(l+2)%_r.length]),i.add("joint",4752446,h,s*.16,e*.09,s*.16)}for(let l=0;l<2;l++){const h=l?8:12;for(let u=0;u<h;u++){const d=gr*u/h+l*.29+n;i.leaf(a,d,.125+l*.59,s*(1.09-.24*l),s*(l?.343:.4),l?o:r,.06,!0)}}i.add("stud",16758053,me(a,0,0,s*.26),s*.28,s*.372,s*.28)}function nv(i,t){if(t===0||t===5)return tv(i,t===0);const e=new Wo;for(let n=0;n<3;n++){const s=(n+t)%3,r=Se(-1.44+.67*n,.023,2.247),o=[12150334,13398080,4558469][s],a=[.475,.539,.439][s],c=r.clone().add(Se(0,a,0));e.add("vessel",o,r,.281,a,.281),e.add("joint",7880234,me(r,0,0,.008),.202,.058,.202),e.add("joint",s===2?16762719:15242073,me(r,0,0,a*.75),.266,.045,.266),e.add("stem",6109225,me(c,0,0,-.03),.229,.034,.229);for(let l=0;l<7;l++)e.add("stud",7684141,me(c,l*gr/7,.16,-.023),.042,.047,.042);if(s===0)d0(e,c,.342,t*.4,!0);else if(s===1)p0(e,c,.63,t,.281,16743468,16760096),Ro(e,me(c,.58,.13,0),.32,16746055,.15,.85,.121);else for(let l=0;l<5;l++){const h=l*2.4;Ro(e,me(c,h,.102,0),.48-l*.036,[16748965,16773837,16737162][l%3],h,.9,.142)}}e.finish(i)}function iv(i,t,e){const n=Vt.seededRandom;n(90);const s=new Map;function r(l,h){const u=Math.floor(l/12)*8+Math.floor(h/12);let d=s.get(u);return d||(d=new Wo,s.set(u,d)),d}function o(l,h){return Se(l,Le(l,h),h)}function a(l,h){return t(l,h)&&!(Math.abs(l)<3.3&&Math.abs(h)<1.32)&&!wr.some(u=>Math.abs(l-u.x)<2.41&&Math.abs(h-u.z)<2.13)}for(let l=0;l<4800;l++){const h=n()*gr,u=Math.sqrt(n())*26.5,d=u*Math.sin(h),f=u*Math.cos(h);if(!a(d,f))continue;const x=r(d,f),g=o(d,f),m=.127+n()*.172;e(d,f,m*1.11);for(let p=0;p<3;p++)x.leaf(g,h+p*2.21,.41+.78*n(),m*(.7+n()*.43),m*.38,_r[Math.floor(n()*_r.length)]);l%4===0&&x.add("stud",5404213,g,.062,.062,.062)}for(let l=0;l<430;l++){const h=n()*gr,u=Math.sqrt(n())*25.5,d=u*Math.sin(h),f=u*Math.cos(h);if(!a(d,f))continue;const x=po[Math.floor(n()*po.length)],g=.27+n()*.2;for(let m=0;m<3+n()*3;m++){const p=h+m*2.39996,v=d+Math.sin(p)*.37*Math.sqrt(m),_=f+Math.cos(p)*.37*Math.sqrt(m);!a(v,_)||Math.abs(v)<3.2&&Math.abs(_)<1.82||(e(v,_,.23),Ro(r(v,_),o(v,_),g*(.68+n()*.47),m===2?16775921:x,p,.3+n()*1.04,.098+n()*.087))}}const c=[...Fi,[-3.88,.12],[3.91,.45],[-3.49,-1.94],[3.38,-2.25],[-2.55,-3.8],[2.94,-4.83]];for(const[l,[h,u]]of c.entries()){const d=r(h,u),f=l>=Fi.length;e(h,u,f?.74:1.89);for(let x=0;x<(f?5:10);x++){const g=2.4*x+l,m=f?.38:.89+n()*.46,p=h+Math.sin(g)*m,v=u+Math.cos(g)*m;if(!a(p,v))continue;const _=o(p,v);if(e(p,v,.47),d0(d,_,(.29+n()*.31)*(f?.8:1),g,x%4===0),x%3===0){const S=(l+x)%2===0;p0(d,_,.49+n()*.24,g,f?.201:.247,S?15293239:14773649,S?16756265:16758476)}else Ro(d,_,.45+n()*.19,po[(x+l)%7],g,.6,.158)}}for(const l of s.values())l.finish(i,{shadowStuds:!1})}function sv(i){const t=Vt.seededRandom,e=document.createElement("canvas");e.width=e.height=2048;const n=e.getContext("2d"),s=e.width/(2*Pe);n.scale(s,s),n.translate(Pe,Pe),n.fillStyle="#ffe2a5",n.fillRect(-Pe,-Pe,Pe*2,Pe*2);const r=new Path2D;for(const[m,p]of t0)r.lineTo(m,p);r.closePath(),n.strokeStyle="#edc989",n.lineWidth=.36,n.stroke(r),z_(n,r),n.lineJoin=n.lineCap="round";const o=new Path2D(Pc),a=new Path2D(Lc);for(const[m,p]of[[1.87,"#aaad64"],[1.61,"#e9cb94"]]){n.lineWidth=m;const v=n.createRadialGradient(0,0,2.8,0,0,5.3);v.addColorStop(0,p+"00"),v.addColorStop(1,p),n.strokeStyle=v,n.stroke(o)}const c=n.createLinearGradient(0,-21,0,-17.5);c.addColorStop(0,"#ffe2a5"),c.addColorStop(1,"#ffe2a500"),n.fillStyle=c,n.fillRect(-2,-23,7,5.5),n.lineWidth=5.7,n.strokeStyle="#efcd9b",n.stroke(a),n.save();const l=new Path2D;l.roundRect(-2.78,10.22,24.56,5.56,2.78),n.clip(l);for(let m=0;m<14;m++)for(let p=-5;p<30;p++)n.fillStyle=["#ffe5bb","#f9dcb1","#ffe3b6","#f6d7a8"][Math.floor(t()*4)],n.beginPath(),n.roundRect(p*.8+.4*(m%2),10.2+m*.4,.77,.37,.05),n.fill();n.restore(),n.beginPath(),n.arc(0,0,27.5,0,Math.PI*2),n.strokeStyle="#f4cd93",n.lineWidth=.77,n.stroke();for(let m=0;m<82e3;m++)n.fillStyle=m<3e3?"#44682e0b":m%2?"#523c1f16":"#fffdd028",n.beginPath(),n.ellipse((t()-.5)*Pe*2,(t()-.5)*Pe*2,m<3e3?.62:.04,m<3e3?.4:.022,t()*3,0,7),n.fill();const h=new As(e);h.colorSpace=Ge,h.anisotropy=8;const u=new Cs(0,Pe,224,112),d=u.attributes.position;for(let m=0;m<d.count;m++)d.setZ(m,Le(d.getX(m),-d.getY(m)));u.computeVertexNormals();const f=ce(i,u,V_(h),0,.002,0);f.rotation.x=-Math.PI/2,n.resetTransform();function x(m,p){return n.isPointInPath(r,m,p)?Math.hypot(m,p)<3.8?!0:(n.lineWidth=1.88,n.isPointInStroke(o,m,p)?!1:(n.lineWidth=5.95,!n.isPointInStroke(a,m,p))):!1}function g(m,p,v){const _=(m+Pe)*s,S=(p+Pe)*s,C=v*s,M=n.createRadialGradient(_,S,0,_,S,C);M.addColorStop(0,"#142f2b85"),M.addColorStop(.49,"#1c402c3c"),M.addColorStop(1,"#31533900"),n.fillStyle=M,n.fillRect(_-C,S-C,2*C,2*C)}return{grass:f,isMeadow:x,shade:g}}const tu=new Ps(1,1,1,1,.042),eu=new br([[0,-.5],[.92,-.5],[1,-.36],[1,.35],[.89,.5],[0,.5]].map(([i,t])=>new nt(i,t)),12),rv=new Yn(1,12,8),ov=new ln(.28,1,1,8,1,!1,Math.PI/8),av=new $n(.78,.22,6,20),gl=new Bo;gl.absarc(0,0,1,0,Math.PI,!1);gl.closePath();const m0=new yr(gl,{depth:1,bevelEnabled:!1,curveSegments:10});m0.translate(0,0,-.5);const x0=new Ue({roughness:.32,metalness:.025});x0.onBeforeCompile=i=>{i.vertexShader=`varying float vContact;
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
  `)};const g0=new Ue({roughness:.17,metalness:.12,vertexColors:!0});g0.onBeforeCompile=i=>{i.vertexShader=`varying vec2 vPane;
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
  `)};const Li=new Bi(1,1,1,1,4,1),_0=[];for(let i=0;i<Li.attributes.position.count;i++){const t=Li.attributes.position.getY(i)+.5,e=.29+.71*t;_0.push(e*.82,e,e*(1.18-.18*t))}Li.setAttribute("color",new Jt(_0,3));const oe=[-1,1],Wt=16773848,Be=16775657,de=15313474,xe=2504772,_l=5780781,Zn=14203795,Me=Math.PI;class vl{constructor(t=new Map,e=new se){this.batches=t,this.base=e}at(t,e,n,s=0,r=0,o=0){const a=new se().makeRotationFromEuler(new tn(o,s,r,"YXZ")).setPosition(t,e,n);return new vl(this.batches,a.premultiply(this.base))}part(t,e,n,s,r,o,a,c){const l=new se().makeScale(o,a,c).setPosition(n,s,r).premultiply(this.base);this.batches.has(t)||this.batches.set(t,[]),this.batches.get(t).push({matrix:l,color:e})}box(t,e,n,s,r,o,a){this.part(tu,t,e,n,s,r,o,a)}post(t,e,n,s,r,o,a=r){this.part(eu,t,e,n,s,r,o,a)}stud(t,e,n,s,r=.084,o=.066){this.post(t,e,n+o*.36,s,r,o)}disc(t,e,n,s,r,o){this.at(e,n,s,0,0,Me/2).post(t,0,0,0,r,o)}dome(t,e,n,s,r,o=r,a=r){this.part(rv,t,e,n,s,r,o,a)}spire(t,e,n,s,r,o){this.part(ov,t,e,n,s,r,o,r)}hoop(t,e,n,s,r){this.part(av,t,e,n,s,r,r,r)}fan(t,e,n,s,r,o){this.part(m0,t,e,n,s,r,r,o)}glass(t,e,n,s,r,o,a=.04){this.part(Li,t,e,n,s,r,o,a)}finish(t){const e=new zt;for(const[n,s]of this.batches){const r=new pi(n,n===Li?g0:x0,s.length);r.name=n===Li?"glazing":n===tu?"bricks":n===eu?"round-bricks":"ornaments",s.forEach(({matrix:o,color:a},c)=>{r.setMatrixAt(c,o),r.setColorAt(c,e.setHex(a))}),r.castShadow=n!==Li,r.receiveShadow=!0,t.add(r)}this.batches.clear()}}function cv(i,t,e){i.fan(t.sash,0,0,.103,e,.14),i.fan(4949141,0,0,.18,e-.054,.04);for(let n=-4;n<=4;n++){const s=i.at(0,0,0,0,n*Me/9),r=n===0?Wt:n%2===0?16772044:Be;s.box(r,0,e+.042,.17,2*(e+.048)*Math.tan(Me/18)-.008,n===0?.207:.142,n===0?.29:.21),n%2===0&&Math.abs(n)<4&&s.box(Wt,0,e*.47,.207,.032,e*.91,.04)}i.disc(de,0,.015,.24,.078,.055)}function lv(i,t){i.box(xe,0,0,.24,1.11,.105,.31),i.box(t,0,.089,.29,1.04,.16,.26),i.box(4273961,0,.18,.29,.98,.035,.205);for(let e=-2;e<=2;e++){const n=e*.196,s=.33+.042*Math.cos(e*2);i.post(3502141,n,.245,.29,.025,.18);for(const o of oe)i.at(n,.26,.29,0,o*.95).dome(e%2?7579708:4425036,0,.065,0,.054,.131,.057);const r=i.at(n,s,.37,0,e*.5);for(let o=0;o<5;o++)r.at(0,0,0,0,o*2*Me/5).dome(e%2?16773606:16011625,0,.054,0,.044,.052,.04);r.disc(16762167,0,0,.028,.043,.067)}}function Po(i,t,e,n,s=!1){const r=e?1.1:1.43;i.box(t.sash,0,r/2+.11,.067,1.05,r+.12,.13),i.glass(5609646,0,r/2+.13,.146,.96,r-.03);for(const o of oe)if(i.box(Be,o*.519,r*.5+.12,.16,.125,r+.14,.2),i.box(Zn,o*.52,r+.1,.17,.189,.095,.22),s){i.box(t.trim,o*.755,.82,.1,.265,1.38,.107);for(let a=0;a<9;a++)i.at(o*.755,.24+a*.138,.171,0,0,-.18).box(t.roof,0,0,0,.235,.102,.05)}i.box(Wt,0,.11+r/2,.19,.055,r,.062),i.box(Wt,0,.11+r*.64,.193,.96,.057,.067),i.box(Be,0,r+.115,.18,1.08,.082,.159),i.box(Zn,0,.039,.145,1.18,.08,.28),i.box(Be,0,.126,.164,1.29,.114,.353),e?cv(i.at(0,r+.133,0),t,.49):(i.box(Wt,0,1.649,.148,1.29,.163,.29),i.box(t.trim,0,1.754,.194,1.37,.075,.314),i.disc(de,0,1.641,.31,.057,.04)),n&&lv(i.at(0,.185,.045),t.trim)}function nu(i,t){i.box(Zn,0,0,.356,t-.08,.111,.685),i.box(Be,0,.075,.367,t,.099,.724);for(const n of oe){const s=n*(t/2-.08);i.box(Wt,s,-.12,.26,.17,.25,.37),i.post(xe,s,.45,.657,.052,.69),i.dome(de,s,.823,.657,.067);for(const r of[.24,.707])i.box(xe,s,r,.37,.061,.069,.589)}for(const n of[.216,.69])i.box(xe,0,n,.659,t-.08,.066,.074);const e=Math.floor(t/.17);for(let n=1;n<e;n++){const s=(n/e-.5)*(t-.16);i.post(xe,s,.447,.66,.023,.487),n%2&&i.dome(xe,s,.46,.659,.048)}i.box(9461828,0,.741,.66,t-.075,.055,.093)}function Lo(i,t,e,n,s){const r=Math.round(n/.29),o=n/r,a=e/s;i.box(t.joint,0,n/2,-.095,e,n,.16);for(let c=0;c<r;c++){const l=c%2*.5;for(let h=0;h<s+l;h++){const u=Math.max(0,h-l),d=Math.min(s,h+1-l);i.box((h+3*c)%5===1?t.light:t.wall,((u+d)/2-s/2)*a,(c+.5)*o,-.039,(d-u)*a-.014,o-.014,.127+(h+c)%3*.006)}}}function iu(i,t,e,n=!0){i.box(t.sash,0,e-.17,0,4.59,.123,3.77),i.box(Wt,0,e,0,4.72,.15,3.97),i.box(Be,0,e+.156,0,4.89,.112,4.078);for(const s of oe){for(let r=-6;r<=6;r++){const o=r*.354;i.box(Wt,o,e-.116,s*1.902,.182,.22,.215),n&&i.stud(Wt,o,e+.212,s*1.87,.098,.083)}for(let r=-4;r<=4;r++)i.box(Wt,s*2.314,e-.116,r*.359,.203,.204,.18),n&&i.stud(Wt,s*2.281,e+.212,r*.359,.099,.083)}}const su=[14243397,15904576,6919030,4359587,11297140,16029810];function v0(i,t){i.post(Be,0,0,0,.168,.03),i.post(t,0,.114,0,.118,.191),i.post(_l,0,.21,0,.096,.016),i.hoop(t,.136,.12,0,.084)}function M0(i,t){i.box(t,0,.112,0,.263,.228,.22),i.box(t,0,.23,0,.291,.057,.24),i.box(Wt,0,.13,.007,.053,.268,.239);for(const e of oe)i.at(e*.047,.294,0,0,e*-.49).hoop(de,0,0,0,.059)}function hv(i){i.dome(13070633,0,.074,0,.19,.109,.131);for(let t=-1;t<=1;t++)i.at(t*.09,.145,.046,-.28).dome(16762725,0,0,0,.019,.024,.074)}function uv(i){i.post(15241507,0,.125,0,.112,.244),i.post(16767841,0,.247,0,.092,.057),i.post(13394755,0,.286,0,.118,.05),i.box(Wt,0,.12,.105,.14,.107,.024),i.disc(de,0,.12,.125,.04,.016)}function fv(i,t){i.post(13134920,0,.079,0,.11,.16);for(let e=-1;e<=1;e++){const n=i.at(0,.14,0,0,e*.53);n.post(5083203,0,.09,0,.016,.189),n.dome(e===0?16761677:t,0,.186,0,.078,.085,.068),n.disc(16770939,0,.184,.061,.029,.032)}}function dv(i,t,e){i.box(t,0,e/2,0,.114,e,.222);for(const n of[e*.21,e*.82])i.box(de,0,n,.115,.109,.019,.013)}function pv(i,t){for(let e=0;e<2;e++){const n=.713+e*.59;i.box(_l,0,n-.055,.02,2.32,.105,.38),i.box(de,0,n-.05,.207,2.32,.025,.025);for(let s=-2;s<=2;s++){const r=i.at(s*.443,n,.021),o=su[s+2+e];if(t==="book")for(let a=-1;a<=1;a++)dv(r.at(a*.135,0,0),su[(s+3+a+e)%6],.26+(s+e+3+a)%3*.056);else t==="flower"?fv(r,o):t==="bread"?hv(r):t==="coffee"?v0(r,e?Be:o):t==="bee"?uv(r):M0(r,o)}}for(const e of oe){const n=.599*e;i.post(xe,n,2.205,.023,.016,.304),i.dome(16768379,n,2.003,.023,.097,.12,.095),i.spire(de,n,2.104,.023,.151,.122)}}function y0(i,t){if(t==="flower"){for(let e=0;e<7;e++)i.at(0,0,0,0,e*2*Me/7).dome(16748972,0,.165,0,.094,.148,.068);i.disc(16761398,0,0,.058,.126,.098)}else if(t==="bread"){for(const e of oe)i.at(e*.114,.048,0,0,e*.53).hoop(16361019,0,0,0,.169),i.at(0,-.074,.023,0,e*.512).box(16759632,0,0,0,.438,.079,.056);i.dome(de,0,-.159,0,.242,.061,.055)}else if(t==="book"){for(const e of oe){const n=i.at(e*.131,0,0,0,e*.21);n.box(15838518,0,-.029,0,.276,.357,.042),n.box(Be,0,.001,.03,.234,.309,.032);for(const s of[0,.055,.11])n.box(9924696,0,s-.022,.049,.144,.015,.012)}i.box(14635060,.081,-.131,.072,.044,.158,.014)}else if(t==="bee"){for(const e of oe)i.dome(Be,e*.073,.129,0,.087,.125,.054);i.dome(16760618,0,-.065,.044,.222,.14,.086);for(const e of[-.075,.02])i.dome(3680041,e,-.063,.083,.033,.132,.071);i.disc(3549475,.138,-.034,.119,.027,.033)}else if(t==="coffee"){v0(i.at(-.027,-.132,0),Wt);for(const e of[-.095,.024])i.at(e,.159,0,0,-.3).box(Wt,0,0,0,.035,.125,.04)}else M0(i.at(0,-.18,0),15162705)}function mv(i,t,e){const n=document.createElement("canvas");n.width=768,n.height=128;const s=n.getContext("2d"),r="#"+t.sash.toString(16).padStart(6,"0");s.fillStyle="#fff2d5",s.fillRect(0,0,768,128),s.strokeStyle="#ce9652",s.lineWidth=4,s.strokeRect(8,8,752,112),s.textAlign="center",s.textBaseline="middle",s.font='900 82px "PingFang TC",sans-serif',s.fillStyle=r,s.fillText(e,384,68);for(const c of[66,702])s.save(),s.translate(c,64),s.rotate(Math.PI/4),s.fillStyle="#d89842",s.fillRect(-10,-10,20,20),s.restore();const o=new As(n);o.colorSpace=Ge,o.anisotropy=8;const a=ce(i,new ki(2.73,.461),new xi({map:o}),0,3.111,2.008);a.name="shop-name",a.castShadow=!1}function xv(i){i.disc(xe,0,0,0,.135,.124),i.box(xe,0,0,.177,.054,.059,.389),i.post(xe,0,-.033,.368,.073,.184),i.spire(xe,0,-.147,.368,.182,.14),i.post(16765555,0,-.342,.368,.123,.271),i.post(de,0,-.469,.368,.153,.052),i.dome(xe,0,-.518,.368,.061);for(const t of oe)for(const e of oe)i.post(xe,t*.094,-.338,.368+e*.087,.014,.264)}function gv(i,t){i.box(xe,0,.323,.554,.066,.075,1.38),i.box(xe,0,.242,0,.133,.46,.154),i.at(0,.204,.249,0,0,-Me/6).box(xe,0,0,0,.051,.057,.621),i.dome(de,0,.323,1.249,.071);for(const e of[.556,1.009])i.post(de,0,.189,e,.022,.267);for(const e of oe){const n=i.at(0,-.241,.787,e*Me/2);n.disc(de,0,0,.027,.405,.079),n.disc(t.sash,0,0,.079,.359,.048),y0(n.at(0,0,.107),t.motif)}}function _v(i,t){const e=t.roofline==="tower"?9:11,n=3.75/e;for(let s=0;s<e;s++){const r=i.at((s-(e-1)/2)*n,2.824,1.891),o=s%2?Be:t.stripe;r.at(0,-.092,.263,0,0,.323).box(o,0,0,0,n-.007,.102,.637),r.at(0,-.252,.627,0,0,.73).box(o,0,0,0,n-.007,.102,.301),r.box(o,0,-.443,.726,n-.007,.231,.123),r.at(0,-.535,.726,0,Me).fan(o,0,0,0,n*.487,.124),r.stud(o,0,-.032,.182,.059,.048)}for(const s of oe)i.at(s*1.75,2.309,2.154,0,0,-.58).box(xe,0,0,0,.047,.052,.786),i.disc(de,s*1.76,2.582,2.495,.059,.1)}function vv(i,t,e,n){i.box(e.sash,0,1.496,1.49,4.225,2.995,.129),i.glass(5477024,-.71,1.547,1.578,2.419,1.91),i.box(e.trim,-.718,.394,1.751,2.579,.514,.374),pv(i.at(-.706,0,1.767),e.motif);for(let r=-1;r<=1;r++){const o=-.708+r*.797;i.box(e.sash,o,.394,1.947,.7,.354,.064),i.box(e.trim,o,.394,1.994,.612,.27,.045),i.disc(de,o,.394,2.025,.04,.03)}for(let r=0;r<=3;r++)i.box(r===0||r===3?e.sash:Wt,-1.897+r*.794,1.584,1.97,.075,1.917,.093);i.box(Wt,-.714,1.862,1.97,2.396,.062,.115),i.box(Zn,-.714,.609,1.987,2.61,.116,.294),i.box(Be,-.714,.681,1.993,2.68,.07,.343);const s=i.at(1.242,0,1.783);s.box(e.sash,0,1.389,0,1.325,2.641,.197),s.box(e.trim,0,1.345,.121,1.127,2.465,.082),s.box(e.sash,0,1.62,.171,.965,1.583,.039),s.glass(6594225,0,1.62,.201,.826,1.451),s.box(Wt,0,1.952,.231,.874,.049,.052),s.box(Wt,0,1.627,.227,.043,1.461,.051);for(const r of oe)s.box(e.sash,r*.228,.471,.183,.391,.405,.048),s.box(e.trim,r*.228,.477,.216,.315,.321,.058);s.box(de,0,.745,.233,.4,.081,.095),s.box(_l,0,.753,.289,.31,.023,.017),s.box(de,-.459,1.104,.232,.097,.339,.082),s.dome(de,-.46,1.093,.305,.079),s.box(Zn,0,.085,.265,1.532,.131,.735),s.box(Wt,0,.148,.252,1.47,.06,.593);for(const r of[-2.058,.577,2.044]){i.box(e.trim,r,1.412,1.836,.237,2.636,.309),i.box(e.sash,r,1.458,1.987,.123,2.166,.074);for(const o of[.26,2.558])i.box(Wt,r,o,1.87,.33,.264,.364),i.box(de,r,o+.08,1.896,.345,.042,.392)}i.box(e.trim,0,2.963,1.798,4.53,.821,.262),i.box(e.sash,0,3.1,1.908,3.127,.579,.176);for(const r of oe)i.disc(de,r*1.446,3.108,2,.052,.051),xv(i.at(r*2.049,2.225,2.02));mv(t,e,n),_v(i,e),gv(i.at(-2.056,3.076,1.901),e)}function Nc(i){i.box(8406581,0,.407,0,.568,.833,.543);for(let t=0;t<4;t++){const e=t%2?12083009:13465169;i.box(e,0,.12+t*.214,0,.609,.206,.584);const n=t%2?1:-1;i.box(14520416,n*.152,.12+t*.214,.301,.286,.203,.033)}i.box(Wt,0,.912,0,.737,.14,.744);for(const t of[-.161,.161])i.post(11622711,t,1.079,0,.128,.224),i.post(7551528,t,1.2,0,.149,.083),i.post(xe,t,1.243,0,.093,.017)}function ru(i,t){i.disc(t.ridge,0,0,0,.439,.232),i.disc(de,0,0,.133,.389,.096),i.disc(Wt,0,0,.201,.342,.059);for(let e=0;e<12;e++)i.at(0,0,0,0,e*Me/6).box(xe,0,.283,.237,.023,.058,.026);i.at(0,0,0,0,-.86).box(xe,0,.118,.262,.033,.249,.048),i.at(0,0,0,0,1.24).box(xe,0,.075,.263,.046,.167,.048),i.disc(12010798,0,0,.302,.049,.06)}function Mv(i,t){i.post(Wt,0,.085,0,.948,.187),i.post(t.wall,0,.718,0,.858,1.234);for(let e=0;e<8;e++){const n=i.at(0,0,0,e*Me/4);n.post(Be,.347,.692,.792,.078,1.131),n.box(t.sash,0,.699,.838,.514,.873,.095),n.glass(5737122,0,.708,.925,.38,.762),n.box(Wt,0,.704,.949,.039,.813,.046),n.box(Wt,0,.815,.95,.4,.049,.056)}ru(i.at(0,.729,1.012),t),ru(i.at(-1.012,.729,0,-Me/2),t),i.post(Zn,0,1.319,0,.941,.125),i.post(Wt,0,1.411,0,1.01,.12),i.post(t.ridge,0,1.507,0,1.034,.133),i.spire(t.roof,0,2.326,0,1.115,1.643);for(let e=1;e<5;e++){const n=1.174-e*.164;i.post(t.ridge,0,1.49+e*.337,0,n,.062)}i.post(de,0,3.157,0,.313,.083),i.spire(t.roof,0,3.365,0,.319,.381),i.post(xe,0,3.671,0,.044,.391),i.dome(de,0,3.877,0,.104),i.box(13323320,.212,3.709,0,.38,.172,.06)}function ls(i,t){i.box(xe,0,.088,0,t,.075,.102),i.box(xe,0,.473,0,t,.072,.092);const e=Math.ceil(t/.57);for(let n=0;n<e;n++){const s=i.at(t*((n+.5)/e-.5),.272,0);for(const r of oe)s.at(0,0,0,0,r*.694).box(xe,0,0,0,t/e*1.17,.043,.058);s.post(xe,-t/(2*e),0,0,.038,.39)}for(const n of oe)i.box(Wt,n*t/2,.262,0,.228,.534,.226),i.box(Be,n*t/2,.557,0,.282,.1,.28),i.stud(de,n*t/2,.619,0,.087)}function yv(i,t,e){const n=e?1.424:1.057,s=e?2.06:.847,r=Math.atan2(n,s),o=Math.hypot(s,n),a=e?0:2.039-s;e||i.box(t.ridge,0,n*.5,0,4.54,n,a*2);for(const c of oe){const l=i.at(0,n,c*a,c<0?Me:0,0,r);l.box(t.ridge,0,.006,o/2,4.728,.127,o);const h=e?6:4;for(let d=0;d<h;d++){const f=(d+.5)*o/h;for(let x=-5;x<=5;x++){const g=l.at(x*.434,.102,f,0,0,-.076);g.box((x+d)%7?t.roof:t.ridge,0,0,0,.431,.106,o/h+.043),(d===0||d===h-1)&&g.stud(t.roof,0,.06,0,.076,.048)}}for(const d of oe)l.box(Wt,d*2.366,.01,o*.5,.126,.21,o+.08);const u=i.at(c*2.271,0,0,c*Me/2);for(let d=0;d<6;d++)u.box(d%2?t.light:t.wall,0,(d+.425)*n/6,0,2*(a+s*(1-d/6)),n/6-.011,.154);u.disc(t.trim,0,.471,.097,.367,.136),u.disc(4620435,0,.471,.177,.278,.062),u.box(Wt,0,.471,.218,.555,.045,.058),u.box(Wt,0,.471,.218,.045,.555,.058)}if(i.box(t.ridge,0,n+.112,0,4.89,.162,Math.max(.264,a*2+.174)),!e)for(let c=-6;c<=6;c++){i.box(t.roof,c*.353,n+.208,0,.343,.055,2.142);for(const l of[-.783,.783])i.stud(t.roof,c*.353,n+.236,l,.085,.065)}if(e)for(let c=-6;c<=6;c++)i.stud(t.roof,c*.371,n+.184,0,.095);else{for(const c of oe)ls(i.at(0,n+.184,c*1.016),4.32);i.box(t.ridge,-.474,n+.27,0,1.742,.097,.99);for(let c=-1;c<=1;c++)i.glass(8039863,-.474+c*.527,n+.348,0,.481,.088,.824)}Nc(i.at(1.464,e?.953:.823,-.55))}function bv(i,t){i.box(Wt,0,.318,0,1.038,.72,.69),i.fan(Wt,0,.63,0,.526,.689),i.disc(t.trim,0,.52,.344,.393,.111),i.disc(5736603,0,.52,.411,.318,.071),i.box(Wt,0,.52,.46,.047,.66,.056),i.box(Wt,0,.52,.46,.652,.045,.056),i.box(Be,0,.04,.222,1.167,.105,.57);for(let e=-4;e<=4;e++)i.at(0,.63,0,0,e*Me/9).box(t.ridge,0,.528,0,.19,.113,.822)}function Sv(i,t){if(i.box(t.ridge,0,.03,0,4.51,.147,3.592),t.roofline==="gable"||t.roofline==="mansard"){yv(i,t,t.roofline==="gable");for(const e of[-1.1,1.1])bv(i.at(e,.016,1.723),t);return}for(let e=-4;e<=4;e++){i.box(t.roof,0,.115,e*.364,4.398,.115,.359);for(let n=-5;n<=5;n++)(Math.abs(e)===4||Math.abs(n)===5)&&i.stud(t.roof,n*.392,.182,e*.364,.117,.072)}if(t.roofline==="greenhouse"){for(let e=-4;e<=4;e++){const n=i.at(0,.124,0,0,0,e*Me/9);n.glass(9297879,0,1.129,0,3.604,.083,.401);for(let s=-3;s<=3;s++)n.box(t.ridge,s*.6,1.193,0,.071,.072,.419)}for(const e of oe){const n=i.at(1.8*e,.122,0,e*Me/2);n.fan(6397610,0,0,0,1.131,.085);for(let s=-2;s<=2;s++)n.at(0,0,.058,0,s*Me/5).box(t.ridge,0,.565,0,.062,1.121,.053);n.fan(t.ridge,0,0,.098,.243,.061)}}else if(t.roofline==="tower")Mv(i.at(-1.227,0,.898),t),ls(i.at(1.007,.189,1.574),2.24),Nc(i.at(1.359,.181,-.79)),ls(i.at(0,.203,-1.482),4.017);else{ls(i.at(0,.17,-1.529),4.134);for(const e of oe)ls(i.at(e*2.07,.17,0,Me/2),3.018);if(Nc(i.at(-1.393,.186,-.756)),t.roofline==="crown")for(const e of[.18,1.16]){const n=i.at(e,.191,-.493);for(let s=0;s<4;s++)n.post(s%2?16103490:14785064,0,.065+.119*s,0,.353-s*.019,.123);n.disc(4533020,0,.175,.327,.062,.029),n.post(Wt,0,.501,0,.373,.093),n.stud(de,0,.566,0,.137,.113)}if(t.roofline==="terrace"){ls(i.at(0,.181,1.531),4.132),i.box(t.ridge,.5,.467,-.47,1.44,.543,1.07);for(const e of oe)i.at(.5,.776,-.47,0,0,e*.253).glass(8959682,0,0,e*.331,1.587,.087,.695);return}}if(t.roofline==="greenhouse"||t.roofline==="crown"){const e=i.at(0,0,1.769);e.box(Wt,0,.18,0,4.4,.36,.207),e.box(Wt,0,.401,0,2.289,.242,.211),e.box(Zn,0,.548,0,2.378,.099,.292),e.fan(Wt,0,.414,0,.796,.333),e.disc(t.trim,0,.615,.18,.492,.131),e.disc(de,0,.615,.25,.422,.052),e.disc(t.sash,0,.615,.28,.368,.042),y0(e.at(0,.614,.316),t.motif);for(const n of oe)e.box(Be,n*1.739,.415,0,.49,.127,.323),e.post(t.trim,n*1.739,.56,0,.124,.235),e.dome(de,n*1.739,.745,0,.136)}}function wv(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.translate(128,128),t.scale(35,35),t.fillStyle="#37212010";for(let n=0;n<9;n++){const s=.064*n;t.beginPath(),t.roundRect(-2.31-s,-1.98-s,4.62+s*2,3.96+s*2,.13+s),t.fill()}for(let n=0;n<8;n++)t.beginPath(),t.ellipse(-.74,2.29,.96+n*.046,.21+n*.062,0,0,Math.PI*2),t.fill();const e=new De(new ki(256/35,256/35),new xi({map:new As(i),transparent:!0,depthWrite:!1}));return e.rotation.x=-Me/2,e.position.y=.005,e.name="shop-shadow",e}const Ev=wv();function Tv(i,t){i.box(8614500,0,.009,0,4.785,.024,3.996);for(let n=-5;n<=5;n++)i.box(n%2?Zn:15191982,n*.432,.013,2.217,.422,.021,.735),i.box(n%3?13609349:12621170,n*.432,.018,2.639,.422,.029,.113);i.box(t.sash,0,.234,0,4.569,.374,3.628),i.box(Zn,0,.104,0,4.683,.141,3.771),i.box(Wt,0,.455,0,4.596,.133,3.741);for(const n of oe){const s=i.at(2.231*n,.411,0,n*Me/2);Lo(s,t,3.516,2.927,5),Po(s.at(0,.328,0),t,!0,!0,!0)}const e=i.at(0,.411,-1.77,Me);Lo(e,t,4.438,2.927,6);for(const n of oe)Po(e.at(n*.978,.332,0),t,!1,n<0,!0);i.box(t.joint,0,1.788,-.122,4.319,3.188,3.245);for(const n of oe)for(const s of oe)for(let r=0;r<9;r++)i.box(r%2?Wt:Be,n*2.14,.679+r*.303,s*1.628,r%2?.291:.384,.295,r%2?.401:.314)}function Av(i,t){i.box(t.joint,0,1.025,0,4.278,2.049,3.39);for(const e of oe){const n=i.at(0,0,1.763*e,e<0?Me:0);Lo(n,t,4.443,2.104,6);const s=i.at(2.231*e,0,0,e*Me/2);Lo(s,t,3.524,2.104,5);for(const r of oe){const o=t.roofline!=="tower"||e<0,a=n.at(.96*r,.068,0);if(Po(a,t,o,e<0||r<0,t.roofline==="terrace"&&e>0),e>0&&!o){const c=a.at(0,1.764,.443,0,0,.59);for(let l=-1;l<=1;l++)c.box(l?12403508:13324608,l*.399,0,0,.395,.097,.654)}Po(s.at(r*.769,.036,0),t,!1,r===e);for(let c=0;c<7;c++)i.box(c%2?Be:Wt,e*2.121,.145+c*.302,r*1.655,c%2?.311:.422,.292,c%2?.439:.307)}e>0&&(t.roofline==="crown"?nu(n.at(0,.021,0),3.526):nu(n.at(.96,.017,0),1.508))}}function Cv(i,t){const e=jt(i,t.x,0,t.z);e.rotation.y=t.z<pr.z?0:Me,e.name="building",e.userData.shop=t.style;const n=new vl,s=l0[t.style],r=Ev.clone();r.raycast=()=>{},e.add(r),Tv(n,s),vv(n,e,s,t.name),iu(n,s,3.528);const o=t.floors===2;o&&(Av(n.at(0,3.739,0),s),iu(n,s,5.881));const a=o?6.092:3.739;Sv(n.at(0,a,0),s),n.finish(e),nv(e,wr.indexOf(t)),e.updateMatrix();function c(h,u,d,f,x,g){return new jn(new P(h-d,x,u-f),new P(h+d,g,u+f)).applyMatrix4(e.matrix)}const l=[c(0,0,2.46,2.04,0,a),c(0,2.31,2.16,.42,2.05,2.88),c(0,0,2.31,1.8,a,a+(s.roofline==="gable"?1.55:s.roofline==="tower"?.65:1.25))];s.roofline==="tower"&&l.push(c(-1.227,.898,1,1,a,a+3.6)),e.userData.occluder={volumes:l}}function Rv(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Re;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let x=0;x<f.count;++x)u.push(f.getX(x)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=ou(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let g=0;g<o[h].length;++g)f.push(o[h][g][d]);const x=ou(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function ou(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new ze(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,f=h.count;d<f;d++)for(let x=0;x<e;x++){const g=h.getComponent(d,x);a.setComponent(d+u,x,g)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Fc=16773587,qs=10051653;function Vn(i,t,e,n,s,r,o,a,c=.035){return ce(i,new Ps(r,o,a,1,c),t,e,n,s)}function oi(i,t,e,n,s,r,o,a){return ce(i,new ln(r,o,a,20),t,e,n,s)}function ir(i){const t=[];for(const e of[...i.children]){if(!(e instanceof De)||e.material.map)continue;e.updateMatrix();const n=e.geometry.index?e.geometry.toNonIndexed():e.geometry;n.applyMatrix4(e.matrix);const s=new Float32Array(n.attributes.position.count*3);for(let r=0;r<s.length;r+=3)e.material.color.toArray(s,r);n.setAttribute("color",new ze(s,3)),t.push(n),i.remove(e)}ce(i,Rv(t),new Ue({vertexColors:!0,roughness:.83}))}function Pv(i){const{x:t,z:e}=Eo,n=jt(i,t,Le(t,e),e);n.name="building",n.rotation.y=1.15,n.userData.occluder={radius:1.84,top:6.98},oi(n,16773070,0,1.89,0,.88,1.34,4.35),oi(n,13271129,0,.27,0,1.32,1.44,.82),oi(n,14248273,0,4.67,0,.11,1.23,1.47),oi(n,qs,0,4,0,1.25,1.25,.18),Vn(n,qs,0,.85,1.23,.94,1.74,.24,.12),Vn(n,6658469,0,2.37,1.09,.55,.68,.08,.04);const s=jt(n,0,3.7,1.56);for(let r=0;r<4;r++){const o=jt(s);o.rotation.z=r*Math.PI/2,Vn(o,qs,0,1.42,0,.105,2.84,.095),Vn(o,Fc,.27,1.86,0,.49,1.88,.07),Vn(o,16164686,.27,2.64,0,.49,.2,.11);for(let a=0;a<5;a++)Vn(o,qs,.27,1+a*.41,.04,.52,.04,.05);ir(o)}return oi(s,15166788,0,0,.09,.24,.24,.31).rotation.x=Math.PI/2,ir(n),s}function Lv(i){for(const{x:s,z:r,color:o}of ul){const a=jt(i,s,Le(s,r),r);a.rotation.y=Math.atan2(-s,-r),a.name="parasol",a.userData.occluder={radius:2.05,base:2.64,trunk:.5,top:4},oi(a,qs,0,1.68,0,.052,.073,3.38);for(let c=0;c<12;c++){const l=c*Math.PI/6,h=c%2?o:Fc;ce(a,new ln(.09,1.85,.86,4,1,!0,l,Math.PI/6),new Ue({color:h,side:pn}),0,3.41,0),ce(a,new ln(1.85,1.87,.17,4,1,!0,l,Math.PI/6),h,0,2.9,0)}oi(a,16757572,0,3.9,0,.11,.14,.19),Vn(a,Fc,1.1,.018,.51,1.42,.035,2.67);for(let c=-2;c<=2;c++)Vn(a,o,1.1,.043,.51+c*.53,1.4,.011,.23);ir(a);for(const c of a.children)c instanceof De&&(c.material.side=pn)}const t=jt(i),e=Vt.seededRandom;for(let s=0;s<79;s++){const r=e()*1.62-.81,o=21.5+e()*5.2,a=Math.sin(r)*o,c=-Math.cos(r)*o,l=Le(a,c);if(s%5===0)for(let h=0;h<5;h++){const u=h*Math.PI*.4+s;Vn(t,16418389,a+Math.sin(u)*.115,l+.035,c+Math.cos(u)*.115,.12,.085,.28).rotation.y=u}else{const h=oi(t,s%2?16775644:16760729,a,l+.018,c,.04,.135,.081);h.scale.z=.8}}ir(t);const n=jt(i,0,-.648,0);for(let s=0;s<96;s++){const r=s*Math.PI/48;ce(n,new Cs(Pe-.26,Pe+.28+e()*.47,8,1,r,.052+e()*.023),13893624).rotation.x=-Math.PI/2}return ir(n),n}function Dv(i){wr.forEach(n=>Cv(i,n));const t=Pv(i),e=Lv(i);return n=>{t.rotation.z=-n*.46,e.scale.setScalar(1+.009*Math.sin(n*1.4)),e.rotation.y=Math.sin(n*.21)*.03}}const Iv=new Yn(1,20,14),Uv=new Yn(1,8,4),on=Vt.seededRandom;function Ti(i,t,e,n,s,r,o,a){return ce(i,new ln(r,o,a,48),t,e,n,s)}function Nv(i){on(18);const t=Ti(i,6015699,0,-1.08,0,165,165,.8);t.receiveShadow=!1;const{grass:e,isMeadow:n,shade:s}=sv(i);on(18);const r=ce(i,new Yn(145,40,30),new Ln({side:$e,depthWrite:!1,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;void main(){float h=normalize(v).y;gl_FragColor=vec4(mix(vec3(.99,.91,.69),vec3(.23,.71,1.),smoothstep(-.09,.24,h)),1.);
 #include <colorspace_fragment>
 }`}));r.castShadow=!1;const o=jt(i);for(let f=0;f<26;f++){const x=f*2.4,g=jt(o,89*Math.sin(x),6+on()*19,89*Math.cos(x));g.rotation.y=x;for(let m=-2;m<=2;m++)xt(g,16776690,m*3,0,0,4,1+on()*3,3).castShadow=!1}for(let f=0;f<22;f++){const x=f*.87,g=58+on()*36;xt(i,f%2?7781031:7581104,Math.sin(x)*g,-3,Math.cos(x)*g,9+on()*13,4+on()*9,11)}const a=jt(i);for(let f=0;f<500;f++){const x=on()*6.28,g=29+on()*46;xt(a,12188142,Math.sin(x)*g,-.673,Math.cos(x)*g,.3+on()*1.5,.012,.09).rotation.y=x}for(const[f,x]of[[-10,-42],[33,15],[-37,5]]){const g=jt(i,f,0,x);g.name="lighthouse",g.scale.setScalar(.855),xt(g,9223798,0,-1,0,5,2,4),Ti(g,16774875,0,4,0,1,1.6,7),Ti(g,15163724,0,5,0,1.18,1.31,1.36),Ti(g,4348257,0,7.5,0,1.44,1.44,.26),Ti(g,16768129,0,8.23,0,.88,.88,1.3);for(let m=0;m<8;m++)Ti(g,4543843,Math.sin(m*.785)*.9,8.23,Math.cos(m*.785)*.9,.055,.055,1.3);Ti(g,14636092,0,9.34,0,.13,1.33,1),xt(g,16100150,0,9.94,0,.2);for(let m=0;m<3;m++)l_(g,4613492,0,2.1+m*2,1.49-m*.175,.41,.73,.13,.06)}Q_(i),iv(i,n,s),k_(i,n);const c=new Ce;i.traverse(f=>{f instanceof De&&f.geometry.type==="SphereGeometry"&&f!==r&&!(f instanceof pi)&&(f.geometry=f.parent===a?Uv:Iv,(f.parent===a||f.position.length()>35)&&(f.castShadow=!1))});const l=new pi(new Yn(1,5,3),new Ue({color:16760267,roughness:.8}),130);l.receiveShadow=!0,i.add(l);const h=Array.from({length:130},()=>[on()*28-14,on()*9,on()*28-14]),u=Dv(i);return{animateWorld:f=>{u(f),o.rotation.y=f*.002,a.rotation.y=f*.006,h.forEach(([x,g,m],p)=>{c.position.set(x+Math.sin(p+f)*.8,(g+9-f*.45%9)%9,m+Math.cos(f+p)),c.rotation.set(f+p,f*2,p),c.scale.set(.068,.034,.012),c.updateMatrix(),l.setMatrixAt(p,c.matrix)}),l.instanceMatrix.needsUpdate=!0},grass:e}}function Fv(i){const t=new Ue({color:6763045,roughness:.31}),e=jt(i);e.name="bite";for(const[n,s,r]of[[e,1.01,1.12],[i,2.13,Math.PI*2-1.12]]){ce(n,new $n(.187,.108,18,48,r),15307581).rotation.z=s,ce(n,new $n(.187,.103,18,48,r),t,0,0,.033).rotation.z=s;const o=Math.ceil(r*4.4);for(let a=0;a<o;a++){const c=s+(a+.5)*r/o,l=.19+.047*Math.sin(7.42*a),h=.034+Math.sqrt(.103**2-(l-.187)**2),u=[16772778,16158382,9494476,16775920][a%4];xt(n,u,l*Math.cos(c),l*Math.sin(c),h,.011,.03,.011).rotation.z=a*1.73}}for(const n of[1.01,2.13])xt(i,16764282,.187*Math.cos(n),.187*Math.sin(n),.005,.103,.012,.102).rotation.z=n;return{width:.295,height:.295}}function Ov(i){xt(i,15111477,-.045,0,0,.285,.187,.104);for(const s of[-1,1])xt(i,15111477,.265,s*.063,0,.114,.061,.061).rotation.z=s*.74,xt(i,15111477,.06,s*.16,0,.099,.049,.051).rotation.z=-s*.35,Sn(i,16760660,.01,[.182,0,.05],[.24,s*.041,.068],[.313,s*.099,.055]);Sn(i,11359779,.012,[-.15,.151,.041],[-.091,0,.104],[-.151,-.145,.046]);for(let s=0;s<3;s++){const r=-.068+s*.081;for(const o of s===1?[-.048,.048]:[-.092,0,.092]){const a=.105*Math.sqrt(1-((r+.07)/.285)**2-(o/.187)**2);Sn(i,16760660,.011,[r,o+.038,a-.008],[r+.041,o,a],[r,o-.038,a-.008])}}return xt(i,11359779,-.219,.044,.085,.035,.035,.015),xt(i,16773824,-.226,.054,.1,.009),{width:.315,height:.193}}function zv(i){xt(i,14190393,0,0,0,.294,.294,.079);for(let n=0;n<16;n++){const s=n*Math.PI/8,r=Math.cos(s),o=Math.sin(s);xt(i,14190393,r*.248,o*.248,0,.058,.058,.052),xt(i,11560236,r*.22,o*.22,.051,.013)}ce(i,new $n(.192,.012,8,40),16759395,0,0,.06),xt(i,16773076,0,-.053,.078,.106,.074,.022);for(const n of[-1,1])xt(i,16773076,n*.046,.092,.077,.035,.047,.018).rotation.z=-n*.25,xt(i,16773076,n*.122,.041,.072,.03,.042,.016).rotation.z=-n*.52;return{width:.294,height:.294}}function Bv(i){const t=jt(i);t.rotation.z=-.58;const e=16772040;xt(t,e,0,-.234,0,.055,.17,.055);for(const r of[-1,1])xt(t,e,r*.046,-.354,0,.067,.067,.065);xt(t,12407841,0,.093,0,.224,.245,.183),xt(t,14054944,0,-.065,0,.133,.156,.115);const n=new pi(new sl(1),new Ue({roughness:.87}),95);n.castShadow=n.receiveShadow=!0,t.add(n);const s=new Ce;for(let r=0;r<n.count;r++){const o=1-2*(r+.5)/n.count,a=2.4*r,c=Math.sqrt(1-o*o),l=.046+.022*Math.sin(r*4.53);n.setColorAt(r,new zt([15237674,16099131,13132571,16758861][r%4])),s.position.set(Math.sin(a)*c*.211,.09+o*.243,Math.cos(a)*c*.176),s.rotation.set(a,r,a*.53),s.scale.set(l,l*1.13,l*.93),s.updateMatrix(),n.setMatrixAt(r,s.matrix)}return{width:.243,height:.332}}function b0(i,t,e,n,s){const r=jt(i,t,e,n);r.scale.setScalar(s),xt(r,16005190,0,0,0,.094,.108,.087);for(let o=0;o<7;o++){const a=(o%3-1)*.045;xt(r,16773035,a,Math.floor(o/3)*.047-.04,.083-Math.abs(a)*.29,.005,.009,.005)}for(const o of[-1,0,1])xt(r,4954949,.038*o,.088,.019,.025,.05,.022).rotation.z=-o*1.13;return r}function kv(i){const t=new Bo;t.moveTo(-.322,.118),t.quadraticCurveTo(-.366,.13,-.328,.093),t.lineTo(.19,-.25),t.bezierCurveTo(.31,-.279,.352,.106,.275,.196),t.lineTo(-.322,.118);for(const[e,n,s]of[[-.206,.086,16101203],[-.115,.037,16773850],[-.073,.022,16274540],[-.046,.034,16774888],[-.007,.093,16762220],[.091,.057,16775146]]){const r=new yr(t,{depth:n,bevelSize:.009,bevelThickness:.006,bevelSegments:3});r.rotateX(Math.PI/2),ce(i,r,s,0,e+n,0)}for(let e=0;e<5;e++)xt(i,16775405,-.209+.108*e,.16,.07+e*.014,.062,.048,.069);return b0(i,.061,.234,.02,1.05),{width:.294,height:.328}}function Vv(i){const t=ce(i,new ln(.21,.158,.456,48),16752560);t.name="cup";for(const[n,s,r]of[[.21,.154,16773343],[.215,.208,16773343],[.163,-.218,16773343]])ce(i,new $n(n,.012,8,48),r,0,s,0).rotation.x=Math.PI/2;ce(i,new ln(.215,.226,.048,48),16774875,0,.238,0),ce(i,new ln(.153,.191,.041,48),16771536,0,.276,0),xt(i,16775917,0,-.022,.18,.119,.127,.022),b0(i,0,-.023,.203,.77).scale.z=.24;const e=jt(i,0,.294,0);e.rotation.x=-.39;for(let n=0;n<7;n++)ce(e,new ln(.023,.023,.034,16),n%2?16774893:14632291,0,.017+n*.033,0);return{width:.186,height:.509,depth:.089}}const Ml={chicken:{name:"炸雞",motion:"bite",build:Bv},cake:{name:"草莓蛋糕",motion:"bite",build:kv},drink:{name:"草莓牛奶",motion:"sip",build:Vv},donut:{name:"甜甜圈",motion:"bite",build:Fv},taiyaki:{name:"鯛魚燒",motion:"bite",build:Ov},biscuit:{name:"掌印餅乾",motion:"bite",build:zv}},Ys=Object.keys(Ml),au=new Map;function S0(i){const t=Ml[i];let e=au.get(i);if(!e){const s=new ci;s.name=i,e={food:s,...t.build(s)},au.set(i,e)}const n=e.food.clone();return{...e,food:n,motion:t.motion,bite:n.getObjectByName("bite")}}function w0(i){i.removeFromParent(),i.traverse(t=>{t instanceof pi&&t.dispose()})}function Gv(i){const t=jt(i);t.name="snack-props";const e=Array.from({length:7},(r,o)=>ce(t,new cl(.019+.006*(o%3)),o%2?16765316:14582842)),n=new Bo;n.moveTo(0,-.14),n.bezierCurveTo(-.33,.085,-.085,.217,0,.077),n.bezierCurveTo(.085,.217,.33,.085,0,-.14),e.forEach(r=>r.name="crumb");const s=jt(t);return s.name="heart",ce(s,new yr(n,{depth:.025,bevelSize:.018,bevelThickness:.018,bevelSegments:4}),new Ue({color:16732270,roughness:.35,emissive:6492969})),xt(s,16772063,-.085,.075,.049,.028,.017,.009).rotation.z=.6,{props:t,heart:s,crumbs:e}}const Hv=new P(0,-1,0),{smoothstep:cu,lerp:so}=Vt,ii=1.06,Do=ii+.25,E0=.68,T0=3,Ua=Do+E0*T0;function Wv(i){const t=Vt.clamp((i-Do)/E0,0,T0);return .5*(1-Math.cos(2*Math.PI*t))}function Xv(i){const[t,e]=i.spec.snack.mouth,n=jt(i.head,0,t,e);return n.name="eating-mouth",xt(n,6823720,0,0,0,.08,.066,.018),xt(n,16747406,0,-.031,.012,.047,.027,.009),{mouth:n,...Gv(i.body)}}class qv{constructor(t){this.f=t}props;serving;target=new P;direction=new P;rotation=new cn;elapsed=0;kind;facing=0;start(t,e){this.stop(),this.facing=e,this.props??=Xv(this.f),this.serving=S0(t),this.props.props.add(this.serving.food),this.props.props.visible=!0,this.kind=t,this.elapsed=0,this.update(0)}stop(){if(!(!this.kind||!this.props)){this.serving&&w0(this.serving.food),this.serving=void 0,this.f.restingMouth&&(this.f.restingMouth.visible=!0),this.props.props.visible=this.props.mouth.visible=!1;for(let t=0;t<2;t++)this.f.arms[t].scale.y=this.f.paws[t].scale.y=1;this.kind=void 0}}update(t){if(!this.kind||!this.serving||!this.props)return;const e=this.elapsed+=t,n=this.serving.motion==="sip",s=n?2.49:Ua,r=s+1.06;if(e>=r)return this.stop();const o=this.f,{food:a,width:c,height:l}=this.serving,{mouth:h,heart:u,crumbs:d}=this.props,f=(b,L)=>cu(e,b,L),x=s+.07,g=f(0,.37)*(1-f(x,x+.46)),m=n?f(.56,1.03)*(1-f(2.29,2.68)):f(.58,1.03)*(1-f(1.16,1.61)),p=f(s,s+.41)*(1-f(r-.4,r)),v=n?(1-Math.cos((e-ii)*15))*.5*m:Wv(e),_=n?1:1-.32*f(ii,1.34),S=f(.13,.38)*(1-f(x,x+.3)),C=_*S,M=this.serving.bite;M&&(M.visible=e<ii),a.visible=C>.002,a.scale.setScalar(C),o.head.rotation.x+=g*.095+m*.105+.048*v-.13*p,o.head.rotation.y*=1-g,o.head.rotation.z=o.head.rotation.z*(1-.85*g)+.13*p,o.head.position.y-=.024*v,o.head.updateMatrix(),this.target.copy(h.position).applyMatrix4(o.head.matrix);const R=this.serving.depth??.068,D=n?l:l*C*.73;if(a.position.set(m*this.target.x,so(.77+.044*g,this.target.y-D,m),so(.69,this.target.z+R,m)),a.rotation.set(n?0:-.14*(1-m),0,n?0:.045*Math.sin(e*5)),n)h.visible=m>.63||v>.04,h.scale.set(.63,.47+.57*v,1);else{const b=f(.79,ii)*(1-f(ii,Do)),L=f(ii,Do)*(1-f(Ua-.1,Ua)),U=b+L*(.12+.43*v);h.visible=U>.01,h.scale.set(.78+.22*b,U,1)}o.restingMouth&&(o.restingMouth.visible=!h.visible);for(let b=0;b<2;b++){const L=b*2-1,U=o.arms[b],z=o.paws[b];U.position.z=so(U.position.z,.235+m*.105,g),this.direction.set(a.position.x+L*Math.max(.18,c*C*.87+.115),a.position.y-.049-(1-S)*.075,a.position.z-.026).sub(U.position);const V=Vt.clamp(this.direction.length()/-z.position.y,.93,1.43);U.scale.y=so(1,V,g),z.scale.y=1/U.scale.y,this.rotation.setFromUnitVectors(Hv,this.direction.normalize()),U.quaternion.slerp(this.rotation,g),(m>.92&&(!n||v>.34)||p>.28)&&(o.eyes[b].visible=!1,o.lids[b].visible=!0),o.ears[b].rotation.z+=L*(.058*v+.097*p)}const w=e-ii;d.forEach((b,L)=>{if(b.visible=!n&&w>=0&&w<.46,!b.visible)return;const U=L%2?1:-1;b.position.set(U*(.045+(.56+L*.175)*w),this.target.y+(1.1-.29*L)*w-4.905*w*w,this.target.z+.13+w*(.32+L*.093)),b.scale.setScalar(1-cu(w,.21,.46)),b.rotation.x=w*14+L}),u.visible=p>0,u.scale.setScalar(p),u.position.set(.85+.067*Math.sin(7*e),2.29+.59*(e-s),.62),u.rotation.z=.17*Math.sin(e*8)}}const as={distance:9,minZoom:.32,maxZoom:2.1,wideStart:.72,wideLift:.39},Io={gravity:9.81,takeoffSpeed:4,fallGravityScale:2.25,airSteering:3.5,airDrag:.45};class Na{value=0;speed=0;step(t,e,n,s){const r=Math.ceil(e*120);for(let o=0;o<r;o++){const a=e/r;this.speed+=((t-this.value)*n*n-2*s*n*this.speed)*a,this.value+=this.speed*a}return this.value}}class Yv{compression=new Na;nod=new Na;tilt=new Na;previousSpeed=0;stroke=0;side=0;held=!1;affection=0;press(t){this.side=Vt.clamp(t*1.8,-1,1),this.stroke=.81,this.compression.speed=Math.min(2,this.compression.speed+1.24),this.nod.speed+=1.1}land(t){const e=Math.min(t/Math.sqrt(Io.fallGravityScale),5.3);this.compression.speed=e*.97,this.nod.speed=e*.57}update(t,e,n){this.nod.speed+=(this.previousSpeed-e)*.39,this.previousSpeed=e,this.stroke=this.held?.38:Math.max(0,this.stroke-t),this.affection=Vt.damp(this.affection,Math.min(1,this.stroke*4),13,t);const s=this.compression.step((this.held?.128:.045)*this.affection+.019*Math.abs(n),t,18,.47),r=this.nod.step(-.1*this.affection+.045*Math.abs(n),t,13,.53),o=this.tilt.step(-this.side*.22*this.affection-.075*n,t,12,.59);return{pressure:s,pitch:r,roll:o,pet:this.affection}}}class $v{stuffing=new Yv;phase=0;stride=0;sit=0;wave=0;air=0;update(t,e,n,s,r,o,a,c){const l=(M,R)=>Vt.damp(M,R,12,n);this.phase+=n*(6+s*1.37),this.stride=l(this.stride,Math.min(s/3,1.34)),this.sit=l(this.sit,+r),this.air=Vt.smoothstep(a,0,.32),this.wave=l(this.wave,+o);const{phase:h,sit:u,wave:d,air:f}=this,x=f*Vt.smoothstep(c,-3.2,-.45),g=this.stride*(1-f),m=Math.sin(e*2.6),p=Math.sin(h)*g,{pressure:v,pitch:_,roll:S,pet:C}=this.stuffing.update(n,s,p);t.body.scale.set(1+v*.43,1-v,1+v*.43),t.head.position.y=t.spec.headHeight-v*.18,t.body.position.y=.005+.006*m+.032*g*Math.cos(h*2)-u*.285,t.body.rotation.z=.059*p+.012*Math.sin(e*1.7),t.body.rotation.x=.072*g-.07*u,t.head.rotation.set(_-.035+.018*m-.12*x+.1*(f-x),t.spec.look*(1-Math.min(1,g))-.042*Math.sin(e*1.6),S+.037*Math.sin(e*1.9)+d*.08);for(let M=0;M<2;M++){const R=M*2-1,D=M===0?d:0;t.legs[M].position.z=u*(t.spec.sitOffset??.23);const w=R*.71*p,b=.122*g*Math.max(0,-R*Math.cos(h));t.legs[M].position.y=.482+.07*x+(1-u)*(1-f)*(b-.216*(1-Math.cos(w))-.032*g*Math.cos(h*2)),t.legs[M].rotation.x=w-u*1.49-x*(.34+.3*R),t.arms[M].position.z=.17*D,t.paws[M].rotation.x=D*(.76+.3*u),t.paws[M].rotation.y=R*Math.PI*(.5+.5*D),t.arms[M].rotation.set(-R*.65*p-.3*u-.76*D-.45*C,0,R*(.29+.035*m+.53*f+.27*x+D*(1.91+.31*Math.sin(e*14))),"ZXY"),t.ears[M].rotation.z=R*t.spec.earAngle+S*.23+R*v*.78+p*.088,t.ears[M].rotation.x=-_*.7-.15*g+.08*p;const L=(1-.76*C)*(1-.96*Math.pow(Math.max(0,Math.cos(e*1.7)),180)),U=C>=.58||L<(t.spec.blinkThreshold??0);t.eyes[M].visible=!U,t.lids[M].visible=U,t.eyes[M].scale.y=L}t.spec.animate?.(t,{time:e,phase:h,stride:g,step:p,pet:C,air:f,wave:d,pressure:v})}}const{gravity:ro,takeoffSpeed:Zv,fallGravityScale:jv}=Io;class Jv{height=0;speed=0;get airborne(){return this.height>0||this.speed>0}launch(t){this.airborne||(this.speed=Math.hypot(Zv,Math.max(0,t)))}step(t,e,n){if(!this.airborne||t<=0)return 0;const s=(n-(e-this.height))/t,r=this.speed/ro;if(r>0&&r<t){const a=this.advance(r,s,ro);if(!this.airborne)return a;this.speed=0,t-=r}const o=this.speed>0?ro:ro*jv;return this.advance(t,s,o)}advance(t,e,n){const s=this.speed-e,r=this.height+(s-.5*n*t)*t;if(r>0)return this.height=r,this.speed-=n*t,0;const o=Math.sqrt(s**2+2*n*this.height);return this.height=this.speed=0,o}}class Kv{constructor(t){this.model=t,this.eating=new qv(t);const e=document.createElement("canvas");e.width=e.height=128;const n=e.getContext("2d"),s=n.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"#462c12aa"),s.addColorStop(.52,"#50341765"),s.addColorStop(1,"#593a1100"),n.fillStyle=s,n.fillRect(0,0,128,128),this.shadow=new De(new ki(1.71,1.08),new xi({map:new As(e),transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,t.root.add(this.shadow),this.contacts=t.legs.map(()=>{const r=this.shadow.clone();return r.material=this.shadow.material.clone(),r.scale.set(.46,.65,1),t.root.add(r),r})}pose=new $v;eating;velocity=new P;flight=new Jv;wave=0;sitting=!1;shadow;contacts;get pos(){return this.model.root.position}get h(){return this.flight.height}get up(){return this.flight.speed}get airborne(){return this.flight.airborne}jump(){this.eating.stop();const t=Dc(this.pos.x,this.pos.z);this.flight.launch(-t.dot(this.velocity)/t.y)}tick(t,e,n,s){if(n){const d=this.flight.airborne?n.lengthSq()>0?Io.airSteering:Io.airDrag:11;this.velocity.lerp(n,1-Math.exp(-e*d))}const r=this.velocity.length(),o=this.model.root;if(r>.14){const d=Math.atan2(this.velocity.x,this.velocity.z)-o.rotation.y;o.rotation.y+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-e*14))}const a=this.pos.y;n&&dl(this.pos,this.velocity.clone().multiplyScalar(e),s);const c=Le(this.pos.x,this.pos.z),l=this.flight.step(e,a,c);this.pos.y=c+this.h,l>0&&this.pose.stuffing.land(l);const h=Dc(this.pos.x,this.pos.z).applyAxisAngle(new P(0,1,0),-o.rotation.y);this.shadow.quaternion.setFromUnitVectors(new P(0,0,1),h);const u=this.h/o.scale.y;this.shadow.position.y=.009-u,this.shadow.material.opacity=.85/(1+1.35*this.h),this.wave-=e,this.pose.update(this.model,t,e,r,this.sitting&&!this.flight.airborne,this.wave>0,this.h,this.up),this.eating.update(e),this.model.body.updateMatrix(),this.model.legs.forEach((d,f)=>{const x=this.contacts[f];d.updateMatrix(),x.position.set(0,-.216,.027).applyMatrix4(d.matrix).applyMatrix4(this.model.body.matrix),x.material.opacity=Math.max(0,.75-(Math.max(0,x.position.y-.26)+this.h)*3),x.quaternion.copy(this.shadow.quaternion);const{x:g,z:m}=x.position;x.position.y=.012-u-(h.x*g+h.z*m)/h.y})}}const cs=new tl,lu=new P;function Qv(i,t,e){cs.origin.copy(t);for(const n of[.38,1.94]){cs.direction.copy(e).sub(t),cs.direction.y+=n;const s=cs.direction.lengthSq();if(cs.direction.normalize(),cs.intersectBox(i,lu)&&lu.distanceToSquared(t)<s)return!0}return i.containsPoint(t)}function t3(i,t,e,n){const s=e.clone().sub(t);s.y=0;for(const r of i){const{radius:o,top:a,base:c,trunk:l,volumes:h}=r.userData.occluder;if(h){r.visible=!h.some(g=>Qv(g,t,n));continue}const u=r.position.clone().sub(t);u.y=0;const d=Vt.clamp(u.dot(s)/s.lengthSq(),0,1),f=t.y*(1-d)+e.y*d-r.position.y,x=u.distanceTo(s.clone().multiplyScalar(d));r.visible=d===1||f>a||x>(f<c?l:o)}}class e3{camera=new an(31,1,.05,210);center=new P(0,1.47,0);yaw=0;pitch=.131;zoom=1;distance=9;groupWidth=4.8;lift=0;vista;framePlace(t){this.vista=t}approach(t,e){if(!this.vista||t>7)return;const{yaw:n,pitch:s,zoom:r}=this.vista,o=n-this.yaw;this.yaw+=Math.atan2(Math.sin(o),Math.cos(o))*(1-Math.exp(-e*2.15)),this.pitch=Vt.damp(this.pitch,s,2.3,e),this.zoom=Vt.damp(this.zoom,r,2.3,e),t===0&&(this.vista=void 0)}cancelDrag;constructor(t){const e=new Map;this.cancelDrag=()=>{for(const n of e.keys())t.hasPointerCapture(n)&&t.releasePointerCapture(n);e.clear()},t.onpointerdown=n=>{t.setPointerCapture(n.pointerId),e.set(n.pointerId,[n.clientX,n.clientY])},t.onlostpointercapture=n=>e.delete(n.pointerId),t.onpointermove=n=>{const s=e.get(n.pointerId);if(s){if(this.vista=void 0,e.size===1)this.yaw-=(n.clientX-s[0])*.006,this.pitch=Vt.clamp(this.pitch+(n.clientY-s[1])*.004,-.035-this.lift,1.14-this.lift);else{const r=[...e.values()].find(o=>o!==s);this.scale(Math.hypot(n.clientX-r[0],n.clientY-r[1])/Math.max(1,Math.hypot(s[0]-r[0],s[1]-r[1])))}e.set(n.pointerId,[n.clientX,n.clientY])}},t.onwheel=n=>{n.preventDefault();const s=n.deltaMode===1?16:n.deltaMode===2?t.clientHeight:1;this.scale(Math.exp(-n.deltaY*s*G0()*.001))}}scale(t){this.vista=void 0,this.zoom=Vt.clamp(this.zoom*t,as.minZoom,as.maxZoom)}update(t,e,n,s){const r=this.camera,o=1-Vt.smoothstep(this.zoom,as.minZoom,as.wideStart),a=o*(1-Vt.smoothstep(Math.hypot(t.x-pr.x,t.z-pr.z),6,12))*2.28,c=.55*(1-Vt.smoothstep(this.zoom,1,1.6)),l=Math.max(0,s-c),h=Le(t.x,t.z)+(n&&!s?1.17:1.49)+a+l;this.center.lerp(new P(t.x,h,t.z),1-Math.exp(-e*6)),s>0&&this.center.y>h&&(this.center.y=Vt.damp(this.center.y,h,6,e)),this.center.y=Math.max(this.center.y,Le(this.center.x,this.center.z)+.92),this.lift=Vt.damp(this.lift,o*as.wideLift,9,e);const u=Vt.clamp(this.pitch+this.lift,-.035,1.14);this.pitch=Math.max(this.pitch,-.035-this.lift);const d=new P().setFromSphericalCoords(1,Math.PI/2-u,this.yaw),f=this.groupWidth/(2*r.aspect*Math.tan(Vt.degToRad(r.fov/2))),x=Math.max(as.distance,f)/this.zoom;let g=x;for(const[p,v]of Fi){const _=new P(p,0,v).sub(this.center);_.y=0;const S=_.dot(d);S>0&&S<g+1&&_.lengthSq()-S*S<1.1&&(g=Math.min(g,Math.max(6.6,f/this.zoom,S-1)))}g=Vt.lerp(g,x,o),this.distance=Vt.damp(this.distance,g,9,e),r.position.copy(this.center).addScaledVector(d,this.distance);const m=r.position;for(let p=1;p<=16;p++){const v=p/16,_=Vt.lerp(this.center.x,m.x,v),S=Vt.lerp(this.center.z,m.z,v),C=Le(_,S)+.45;m.y=Math.max(m.y,this.center.y+(C-this.center.y)/v)}r.lookAt(this.center)}}const Ii=new Set,ds=new P,n3=new P(0,1,0),Oc=[["ArrowUp","KeyW","前進"],["ArrowLeft","KeyA","向左"],["ArrowDown","KeyS","後退"],["ArrowRight","KeyD","向右"]],mo=new Map,si=new Map,$s=new Map;function i3(i,t){return Ii.has(i)||($s.get(i)??0)>t||si.size>0&&Array.from(si.values()).includes(i)}function s3(i,t){window.onkeydown=c=>{if(c.key==="Escape"){c.preventDefault(),c.repeat||i("Escape");return}if(t()||c.metaKey||c.ctrlKey||c.altKey||((c.code==="Space"||c.code==="Tab"||mo.has(c.code))&&c.preventDefault(),c.repeat))return;const l=t_(c.code);if(l!==c.code){i(l);return}Ii.add(c.code);const h=Oc.find(([u,d])=>c.code===u||Cn.id==="wasd"&&c.code===d);h&&$s.set(h[0],performance.now()+60),i(c.code)},window.onkeyup=c=>Ii.delete(c.code);const e=()=>{Ii.clear(),$s.clear(),a(),mo.forEach(c=>c.classList.remove("down")),document.querySelectorAll("button, #pad").forEach(c=>{for(const l of si.keys())c.hasPointerCapture(l)&&c.releasePointerCapture(l)}),si.clear()};window.onblur=e;const n=document.querySelector("#arrows");for(const[c,,l]of Oc){const h=document.createElement("button");h.id=c,h.title=l,h.setAttribute("aria-label",l),h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4M5 11l7-7 7 7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',h.onpointerdown=u=>{u.button===0&&(h.setPointerCapture(u.pointerId),si.set(u.pointerId,c),$s.set(c,performance.now()+110))},h.onlostpointercapture=u=>si.delete(u.pointerId),h.onclick=u=>{u.detail===0&&$s.set(c,performance.now()+110)},n.append(h),mo.set(c,h)}const s=document.querySelector("#pad"),r=s.firstElementChild;s.onpointerdown=c=>{si.set(c.pointerId,"pad"),s.setPointerCapture(c.pointerId),o(c)};function o(c){if(!s.hasPointerCapture(c.pointerId))return;const l=s.getBoundingClientRect();ds.set(c.clientX-l.x-l.width/2,0,c.clientY-l.y-l.height/2).multiplyScalar(1/36).clampLength(0,1),r.style.transform="translate("+ds.x*31+"px,"+ds.z*31+"px)"}function a(){ds.setScalar(0),r.style.transform=""}return s.onpointermove=o,s.onlostpointercapture=c=>{si.delete(c.pointerId),a()},e}function r3(i){const t=performance.now(),[e,n,s,r]=Oc.map(([c,l])=>{const h=i3(c,t)||Cn.id==="wasd"&&Ii.has(l),u=mo.get(c);return u.classList.contains("down")!==h&&u.classList.toggle("down",h),Number(h)}),o=new P(r-n,0,s-e).add(ds).clampLength(0,1),a=Ii.has("ShiftLeft")||Ii.has("ShiftRight")||ds.length()>.9;return o.applyAxisAngle(n3,i).multiplyScalar(a?6:3)}function o3(i,t){const n=new Du,s=new hl(16773598,2.55);s.position.set(-3,5,4),n.add(s,new qu(16776179,16770254,1.88));const r=new ll(-.47,.47,.47,-.47,.1,10);r.position.set(0,0,3);const o=new di(176,176,{samples:4,colorSpace:Ge}),a=new Uint8Array(176*176*4),c=i.getRenderTarget(),l=i.getClearColor(new zt),h=i.getClearAlpha();try{i.setClearColor(0,0),Ys.forEach((u,d)=>{const{food:f}=S0(u);f.rotation.set(.22,-.22,0);const x=new jn().setFromObject(f);f.position.sub(x.getCenter(new P)),n.add(f),i.setRenderTarget(o),i.render(n,r),i.readRenderTargetPixels(o,0,0,176,176,a),w0(f);const g=t[d];g.width=g.height=176;const m=g.getContext("2d"),p=m.createImageData(176,176),v=176*4;for(let _=0;_<176;_++)p.data.set(a.subarray(_*v,(_+1)*v),(176-_-1)*v);m.putImageData(p,0,0)})}finally{i.setRenderTarget(c),i.setClearColor(l,h),o.dispose()}}function a3(i,t){const e=document.createElement("dialog");e.id="snack-tray",e.setAttribute("aria-labelledby","snack-title"),e.innerHTML=`<section>
    <div class="shortcut-title"><h2 id="snack-title"></h2>
      <button type="button" aria-label="收起點心盤"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    </div>
    <div class="snack-grid">${Ys.map(o=>`<button type="button" data-food="${o}">
      <canvas aria-hidden="true"></canvas><span>${Ml[o].name}</span>
      <svg class="favorite" aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M12 21C9 18 1 13 1 7.6A5.8 5.8 0 0 1 12 5a5.8 5.8 0 0 1 11 2.6C23 13 15 18 12 21Z"/></svg>
    </button>`).join("")}</div>
  </section>`,document.body.append(e);const n=[...e.querySelectorAll("[data-food]")],s=()=>e.close();e.querySelector("button").onclick=s,e.onclick=o=>{o.target===e&&s()},n.forEach((o,a)=>{o.onclick=()=>{s(),t(Ys[a])}}),e.onkeydown=o=>{o.stopPropagation();const c={ArrowRight:1,ArrowLeft:-1,ArrowUp:-3,ArrowDown:3}[o.code];if(c){o.preventDefault();const l=n.findIndex(h=>h===document.activeElement);n[(Math.max(l,0)+c+n.length)%n.length].focus()}o.code==="KeyB"&&!o.repeat&&s()};let r=!1;return{get open(){return e.open},show(o){r||(o3(i,[...e.querySelectorAll("canvas")]),r=!0),e.querySelector("h2").textContent=o.name+"的點心盤",n.forEach((a,c)=>a.classList.toggle("preferred",Ys[c]===o.snack.favorite)),e.showModal(),n[Ys.indexOf(o.snack.favorite)].focus({preventScroll:!0})}}}function Fa(i){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+i+"</svg>"}function c3(i){const t=document.querySelector("#views");t.innerHTML=mi.map(({name:o,portrait:a},c)=>`<button aria-label="操控${o}" title="操控${o} (${c<9?c+1:"Tab"})"><svg viewBox="0 0 40 40">${a}</svg></button>`).join(""),t.addEventListener("wheel",o=>{t.scrollWidth<=t.clientWidth||Math.abs(o.deltaX)>Math.abs(o.deltaY)||(o.preventDefault(),t.scrollLeft+=o.deltaY)},{passive:!1});const e=o=>{[...t.children].forEach((c,l)=>c.setAttribute("aria-pressed",String(o===l)));const a=t.children[o];(a.offsetLeft<t.scrollLeft||a.offsetLeft+a.offsetWidth>t.clientWidth+t.scrollLeft)&&(t.scrollLeft=a.offsetLeft-(t.clientWidth-a.offsetWidth)/2)};e(0),[...t.children].forEach((o,a)=>o.addEventListener("click",()=>i("Digit"+(a+1))));const n=document.querySelector("#spin"),s=document.querySelector("#full");n.innerHTML=Fa('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/><circle cx="12" cy="12" r="2"/>'),n.onclick=()=>i("KeyC"),s.innerHTML=Fa('<path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5"/>'),s.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{document.body.classList.toggle("clean")}};const r=document.querySelector("#actions");for(const[o,a,c]of[["jump","跳躍","M12 16V3m-6 6 6-6 6 6M6 17q-8 4 6 4t6-4"],["sit","坐下","M5 6h14v6H5zM3 15h18v2H3zM6 17v4m12-4v4M8 6V4m8 2V4M8 12v3m8-3v3"],["wave","揮手","M6 13 4 9a1.4 1.4 0 0 1 2.5-1.3l2.3 4.1-3-7a1.4 1.4 0 0 1 2.6-1l3.2 6.8L9.4 4a1.4 1.4 0 0 1 2.7-.9l2.4 6.8-1-4a1.4 1.4 0 1 1 2.7-.7l2.4 8 1-2a1.6 1.6 0 0 1 2.8 1.5L20 18q-6 9-14-5M2 16q1 4 5 6M19 2l2 3"],["eat","吃東西","M13 2a4 4 0 0 0 4.7 5A4 4 0 0 0 22 11a10 10 0 1 1-9-9ZM8 8h.1M7 14h.1M14 15h.1M12 11h.1M20 3h.1"]]){const l=document.createElement("button");l.dataset.action=o,l.setAttribute("aria-label",a),l.innerHTML=Fa('<path d="'+c+'"/>')+a+"<kbd></kbd>",l.onclick=()=>i(o),r.append(l)}return e}const oo=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
  <rect x="1.5" y="4.5" width="21" height="15" rx="3.5"/>
  <path d="M5.5 9h.2m4.1 0h.2m4 0h.2m4.1 0h.2M5.5 12.2h.2m4.1 0h.2m4 0h.2m4.1 0h.2M8 15.5h8"/>
</svg>`;function l3(i,t){const e=document.querySelector("#keyboard");e.innerHTML=oo;const n=document.createElement("dialog");n.id="shortcuts",n.setAttribute("aria-labelledby","shortcuts-title"),n.innerHTML=`<section>
    <div class="shortcut-title"><h2 id="shortcuts-title">${oo}鍵盤配置</h2>
    <button type="button" aria-label="關閉鍵盤配置">
      <svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
    </button></div>
    <div class="system-options">
      ${Oa.map(c=>`<div class="preference" role="group" aria-label="${js[c].label}">
        <span>${js[c].label}</span>
        ${js[c].choices.map((l,h)=>`<label>
        <input type="radio" name="${c}" value="${h}" ${h===V0(c)?"checked":""}>
        <span>${l}</span></label>`).join("")}
      </div>`).join("")}
      <h3>${oo}鍵盤配置</h3>
    </div>
    <div class="shortcut-row" aria-hidden="true"><span></span><span>移動</span><span>跳躍</span><span>坐下</span><span>揮手</span><span>吃東西</span></div>
    ${er.map(({id:c,move:l,jump:h,sit:u,wave:d,eat:f})=>{const[x,g,m,p]=[h,u,d,f].map(us);return`<button type="button" class="shortcut-row" data-layout="${c}"
        aria-label="${l}移動，${x} 跳躍，${g} 坐下，${m} 揮手，${p} 吃東西">
        <span class="choice-mark"></span><span>${l}</span>
        <kbd>${x}</kbd><kbd>${g}</kbd><kbd>${m}</kbd><kbd>${p}</kbd></button>`}).join("")}
    <button class="settings-done" type="button">完成</button>
  </section>`,document.body.append(n);for(const c of Oa)n.querySelectorAll(`input[name="${c}"]`).forEach((h,u)=>{h.onchange=()=>{k0(c,u),c==="quality"&&t()}});const s=n.querySelectorAll("[data-layout]");function r(){s.forEach(c=>c.setAttribute("aria-pressed",String(c.dataset.layout===Cn.id)));for(const c of["jump","sit","wave","eat"]){const l=document.querySelector(`#actions [data-action="${c}"]`),h=us(Cn[c]);l.querySelector("kbd").textContent=h,l.setAttribute("aria-keyshortcuts",h)}}r(),s.forEach((c,l)=>{c.onclick=()=>{Q1(er[l]),r(),n.classList.contains("system")||n.close()}});const o=n.querySelector(".shortcut-title button"),a=c=>{i(),n.classList.toggle("system",c);const l=n.querySelector("h2");if(l.innerHTML=c?"系統設定":oo+"鍵盤配置",o.setAttribute("aria-label",c?"關閉系統設定":"關閉鍵盤配置"),n.showModal(),c){n.scrollTop=0,o.focus({preventScroll:!0});return}n.querySelector('[aria-pressed="true"]').focus({preventScroll:!0})};return o.onclick=()=>n.close(),n.querySelector(".settings-done").onclick=()=>n.close(),n.onclick=c=>{c.target===n&&n.close()},n.onkeydown=c=>c.stopPropagation(),e.onclick=()=>a(!1),{showSystem:()=>a(!0),get open(){return n.open}}}await vr.modulesReady();const yl=document.querySelector("#stage"),ui=new J1({canvas:yl,antialias:!0});ui.shadowMap.enabled=!0;ui.shadowMap.type=mu;const xn=new Du,ie=new e3(yl);xn.fog=new nl(16774879,.013);const gi=new hl(16772821,3.03);gi.position.set(-11,12,6.5);gi.castShadow=!0;gi.shadow.mapSize.set(2048,2048);Object.assign(gi.shadow.camera,{left:-28,right:28,top:28,bottom:-28,far:68});gi.shadow.normalBias=.012;gi.shadow.bias=-12e-5;gi.position.multiplyScalar(2);xn.add(gi,new qu(14019071,16771798,1.46));const A0=new hl(16773081,.69);A0.position.set(2,3,-5);xn.add(A0);await vr.rendererReady();const{animateWorld:hu,grass:h3}=Nv(xn);await vr.islandReady();const Oi=new N_(xn),C0=xn.children.filter(i=>i.userData.occluder),pe=[];for(const i of mi)pe.push(new Kv(m_(xn,i))),await vr.friendsReady(pe.length,mi.length);let _e=0,Ai=0,uu=performance.now();function bl(){return pe.filter((i,t)=>t!==_e).map(i=>i.pos)}let Tr=bl();function R0(){const i=pe[_e].pos,t=i.clone();let e=1,n=0;const s=1-Vt.smoothstep(ie.zoom,1,1.62);for(const r of Tr){const o=i.x-r.x,a=i.z-r.z,c=o*Math.sin(ie.yaw)+a*Math.cos(ie.yaw),l=Math.hypot(o,a,Math.max(0,c)*1.25),h=s*(1-Vt.smoothstep(l,4.25,6.25));t.addScaledVector(r,h),e+=h,n+=h}return ie.groupWidth=4.8+2.28*Vt.smoothstep(n,1,2),t.multiplyScalar(1/e)}const u3=F_(xn);window.addEventListener("pagehide",()=>{qn.open||s_(pe,_e)});function zc(i){if(Oi.cancel(),i!==_e){const t=pe[_e];t.velocity.setScalar(0),t.wave=0,t.eating.stop(),t.pose.stuffing.held=!1,_e=i,Tr=bl()}L0(_e)}function P0(i,t){ie.framePlace(t),Oi.start(pe[_e],i,Tr)}const Zs=L_(()=>Sl("Escape"),P0);function Bc(){d3(),ie.cancelDrag(),f3(),pe[_e].velocity.setScalar(0)}const kc=a3(ui,i=>{Oi.cancel();const t=pe[_e];t.wave=0,t.eating.start(i,ie.yaw)});function Sl(i){if(!(qn.open||kc.open)){if(i==="Escape"){Zs.open?Zs.close():(Oi.cancel(),Bc(),Zs.show(pe.map(t=>t.pos),_e));return}if(!Zs.open){if(i==="Tab"&&zc((_e+1)%pe.length),i.startsWith("Digit")){const t=Number(i.slice(5))-1;Number.isInteger(t)&&t>=0&&t<pe.length&&zc(t)}i==="eat"&&!pe[_e].airborne&&(Bc(),kc.show(pe[_e].model.spec)),i==="sit"&&(Oi.cancel(),pe[_e].sitting=!pe[_e].sitting),i==="wave"&&(pe[_e].eating.stop(),pe[_e].wave=1.85),i==="jump"&&(pe[_e].sitting=!1,pe[_e].jump()),i==="KeyC"&&(ie.framePlace(),ie.yaw=0,ie.pitch=.131,ie.zoom=1)}}}const L0=c3(Sl),D0=l3(Bc,El),qn=o_(pe,xn.children,D0.showSystem,()=>{_e=r_(pe),Tr=bl(),L0(_e),ie.center.copy(R0()),ie.center.y=Le(ie.center.x,ie.center.z)+1.49}),wl=()=>qn.open||Zs.open||D0.open||kc.open,f3=s3(Sl,wl),d3=D_(yl,ie.camera,pe,h3,C0,zc,P0);function El(){ui.setPixelRatio(H0(devicePixelRatio)),ui.setSize(innerWidth,innerHeight),ie.camera.aspect=innerWidth/innerHeight,ie.camera.fov=Vt.clamp(Vt.radToDeg(2*Math.atan(.367/ie.camera.aspect)),31,81),ie.camera.updateProjectionMatrix(),qn.open?qn.resize(ie.camera.aspect):wl()&&ui.render(xn,ie.camera)}window.addEventListener("resize",El);El();function xo(i){const t=Vt.clamp((i-uu)/1e3,0,.05);if(uu=i,qn.open){Ai+=t,qn.animate(Ai,t),hu(Ai),ui.render(xn,qn.camera),requestAnimationFrame(xo);return}if(wl()){requestAnimationFrame(xo);return}Ai+=t;const e=pe[_e],n=r3(ie.yaw);Oi.steer(e,n,Ai,ie.camera);const s=Oi.target;if(s?ie.approach(Math.hypot(e.pos.x-s.x,e.pos.z-s.z),t):ie.framePlace(),n.lengthSq()>.001&&(e.sitting=!1,e.eating.stop()),pe.forEach((o,a)=>{const c=Ai+a*.56;a===_e?o.tick(c,t,n,Tr):o.tick(c,t)}),(e.sitting||e.wave>0||e.eating.kind)&&n.lengthSq()===0){const o=e.model.root,c=(e.eating.kind?e.eating.facing:ie.yaw)-o.rotation.y;o.rotation.y+=Math.atan2(Math.sin(c),Math.cos(c))*(1-Math.exp(-t*9))}u3(e.pos.x,e.pos.z),ie.update(R0(),t,e.sitting,e.h),hu(Ai);const r=ie.camera.position;for(const o of pe){const a=r.distanceToSquared(o.pos)<361;for(const c of o.model.pile)c.visible=a}t3(C0,r,ie.center,e.pos),ui.render(xn,ie.camera),requestAnimationFrame(xo)}requestAnimationFrame(i=>{xo(i),vr.firstFrameReady(qn.ready)});
